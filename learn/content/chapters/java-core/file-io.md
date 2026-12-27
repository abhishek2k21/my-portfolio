---
title: File I/O
slug: file-io
section: java-core
description: Path file location reference karta hai, Files chhoti text files read/write karta hai, aur BufferedReader badi files line-by-line stream karta hai.
tags: [path, files, bufferedreader]
template: concept
---

## Why it matters

Jo bhi aap variables mein rakhte ho—chahe woh `ArrayList` ho, `HashMap` ho, ya user ka score—sab RAM mein rehta hai. Jaise hi Java program band hota hai ya server restart hota hai, RAM poori saaf ho jaati hai. Agar aapko logs, config, ya user data ek run ke baad bhi bachakar rakhna hai, to disk par likhna hi padega.

Shuruat mein zyada tar log ya to purane `java.io.File` ke boilerplate mein ulajh jaate hain, ya phir poori 2 GB ki log file ko ek `String` mein load karke `OutOfMemoryError` le aate hain. Modern Java (`java.nio.file`) dono kaam cleanly karta hai—bas yeh samajhna zaroori hai ki kab disk touch hoti hai aur kab sirf path banta hai.

## Definition

`java.nio.file` package file handling ko teen saaf hisson mein baantta hai:
- `Path` kisi file ya folder ki location ka immutable pointer hai, jaise `Path.of("note.txt")`. `Path` banane ya `resolve`/`normalize` jaise `Path` methods call karne se file open nahi hoti, disk par kuch check nahi hota, aur na hi `IOException` throw hota hai.
- `Files.writeString` aur `Files.readString` chhoti UTF-8 text files ke liye one-shot helpers hain—ek hi call mein file kholte hain, poora text transfer karte hain, aur band kar dete hain.
- `BufferedReader` (`Files.newBufferedReader` se milta hai) file ko chunks mein stream karta hai taaki aap `readLine()` se ek-ek line process kar sako.

## How it works

### `Path.of` disk ko touch kyun nahi karta, aur `Files` kaam kaise karta hai

`Path.of("note.txt")` (aur `resolve` ya `normalize` jaise `Path` methods) ko aise samjho jaise kisi lifafe par pata likhna ya adjust karna. Isse na ghar banta hai, na aapne darwaza khatkhataya hai, aur inmein se koi bhi method `IOException` throw nahi karta. Yeh aapke program ki current working directory ke hisaab se path resolve karta hai.

Asli disk I/O tab shuru hota hai jab aap yeh `Path` `Files` ko dete ho. `Files.writeString(note, "hello")` OS se kehta hai ki `note.txt` banao (ya pehle se ho to overwrite karo), `"hello"` ko UTF-8 bytes mein badal kar OS ko de do, aur file descriptor band kar do. Bytes OS ko dena aur disk par save hona ek baat nahi hai: OS unhein kuch der apne page cache mein rakh sakta hai, isliye `writeString` (ya `flush()`) ke turant baad bijli gayi to data phir bhi kho sakta hai. Jab durability sach mein zaroori ho, tab `FileChannel.force(true)` call karo ya file ko `StandardOpenOption.SYNC` / `DSYNC` ke saath kholo, taaki bytes storage device tak pahunchein. `Files.readString(note)` woh saare bytes wapas padh kar heap memory mein ek `String` bana deta hai. Kyunki disk operations fail ho sakte hain (permission nahi hai, storage full hai), dono methods checked `IOException` throw karte hain—isliye aapko ise handle ya declare karna padta hai. Har `Files` method aisa nahi karta: `Files.exists(path)` sirf `true` ya `false` return karta hai (permission error jaise case mein jab pata na chale to `false`) aur kabhi `IOException` throw nahi karta.

### `BufferedReader` se line-by-line streaming

50 line ki config file ke liye poora text ek `String` mein load karna bilkul theek hai, par socho agar 5 GB ki server log file ho. Us par `Files.readString` chalaya to JVM itni badi `String` heap mein rakhne ki koshish karegi aur service crash ho jayegi.

Isliye badi files ke liye `Files.newBufferedReader(note)` use karo—yeh disk se chhote chunks (usually 8 KB) laata hai jaise-jaise aap maangte ho:

```java
try (BufferedReader reader = Files.newBufferedReader(note)) {
    String line;
    while ((line = reader.readLine()) != null) {
        // poori file load kiye bina ek-ek line process karo
    }
} // yahan reader.close() apne aap chal jaata hai
```

Yahan do baatein dhyan rakhna. Pehli, `readLine()` agli `\n` tak padhta hai, newline hataata hai, aur line return karta hai—jab file khatam hoti hai (EOF), tab yeh `null` deta hai. Isliye loop mein `!= null` check zaroori hai. Doosri, `try (...)` (try-with-resources) lagane se block ke bahar nikalte hi `reader.close()` apne aap chalta hai, chahe beech mein exception hi kyun na aa jaaye. Reader khula chhod diya to OS ke file handles leak hote rahenge aur ek time par naye files khulne band ho jayenge.

| | `Path` | `writeString` / `readString` | `BufferedReader` |
| --- | --- | --- | --- |
| Kya hai | File/directory ka address | Ek call mein poora UTF-8 text | Line-by-line buffered stream |
| Syntax | `Path.of("note.txt")` | `Files.readString(note)` | `Files.newBufferedReader(note)` |
| Kab use karo | Har file operation | Chhoti configs ya notes | Bade logs ya early-exit scans |
| Common pitfall | Maanna ki `Path.of` file kholta hai | Badi files par `readString` chalana | Try-with-resources bhoolna ya EOF `null` print karna |

## Example

Pehle, `NoteFile` `note.txt` mein `"hello"` likh kar ek call mein wapas padhta hai.

```java NoteFile.java run
import java.nio.file.Files;
import java.nio.file.Path;

public class NoteFile {
    public static void main(String[] args) throws Exception {
        // the file lives in this run's working directory
        Path note = Path.of("note.txt");
        Files.writeString(note, "hello");
        System.out.println(Files.readString(note));
    }
}
```

**Expected output**

```output
hello
```

- `Files.writeString` default mein UTF-8 use karta hai aur agar `note.txt` pehle se ho to use overwrite kar deta hai.

Agle example mein `LineRead` do lines likh kar `BufferedReader` se ek-ek karke padhta hai.

```java LineRead.java run
import java.io.BufferedReader;
import java.nio.file.Files;
import java.nio.file.Path;

public class LineRead {
    public static void main(String[] args) throws Exception {
        // two lines, read one at a time
        Path note = Path.of("lines.txt");
        Files.writeString(note, "Meera\nRahul\n");
        try (BufferedReader reader = Files.newBufferedReader(note)) {
            System.out.println(reader.readLine());
            System.out.println(reader.readLine());
        }
    }
}
```

**Expected output**

```output
Meera
Rahul
```

- `try (BufferedReader reader = ...)` block exit hote hi file handle automatically band kar deta hai.

### Khud try karo

`LineRead` mein un do `readLine()` calls ke baad teesri `readLine()` call kya return karegi?

:::answer
Yeh `null` return karegi, jo `BufferedReader.readLine()` ka end-of-file (EOF) signal hai.
:::

## Common mistakes

- Naye code mein purana `java.io.File` use karna, jabki `java.nio.file.Path` aur `Files` silent `boolean` failures ke bajay clear `IOException` dete hain.
- `BufferedReader` ko bina try-with-resources ke kholna, jisse exception ya early `return` par OS file handles leak ho jaate hain.
- Kai sau MB ki log file par `Files.readString` chalakar heap memory bhar dena, jabki wahan `BufferedReader` se line-by-line stream karna chahiye.
- `null` check kiye bina `reader.readLine()` print karna, jisse file khatam hone par `"null"` print ho jaata hai.
- Maan lena ki `flush()` (ya `writeString` return ho gaya) matlab data disk par safe hai; woh sirf OS tak pahuncha hai, isliye crash mein data bachana ho to `FileChannel.force(true)` ya `StandardOpenOption.SYNC` use karo.
- `/Users/rajnish/data.txt` jaise machine-specific absolute paths hardcode karna jo kisi aur ke laptop ya server par fail ho jaayein.

## Summary

- `Path.of(...)` aur `resolve`/`normalize` jaise `Path` methods disk ko touch kiye, stream khole, ya `IOException` throw kiye bina file path ka reference banate ya transform karte hain.
- `Files.writeString` aur `Files.readString` chhoti UTF-8 text files ko ek hi call mein read/write karke handle band kar dete hain.
- `Files.newBufferedReader` badi files ko `readLine()` se line-by-line stream karta hai aur EOF par `null` deta hai.
- `BufferedReader` ko try-with-resources mein rakhne se exception ya early return par bhi `close()` pakka chalta hai.
- `readString`, `writeString`, aur `newBufferedReader` jaise I/O methods checked `IOException` throw karte hain, jabki `Files.exists` sirf `boolean` deta hai; `flush()` data OS ko deta hai, aur `FileChannel.force` use durable banata hai.

## Practice

1. Aap `Files.writeString(Path.of("note.txt"), "hello")` aur phir usi `Path` par `Files.readString` chalate ho. Kya print hoga?

:::answer
`hello`. `writeString` `"hello"` (UTF-8) likhta hai aur `readString` bina koi newline jode wahi characters return karta hai.
:::

2. Ek file mein `"Meera\nRahul\n"` hai, aur aap try-with-resources mein do `readLine()` calls karte ho. Kya print hoga, aur reader kab close hoga?

:::answer
`Meera` phir `Rahul` (`\n` hat kar). `try` block exit hote hi `BufferedReader` apne aap close ho jaata hai.
:::

## Interview Q&A

:::qa
`Path` aur `Files` mein kya farak hai?
---
`Path` ek file system location ka immutable reference hai (disk ko touch nahi karta, aur `Path.of`, `resolve`, `normalize` jaise methods kabhi `IOException` throw nahi karte). `Files` static utility methods (`readString`, `writeString`, `newBufferedReader`) deta hai jo actual disk I/O karte hain aur `IOException` throw karte hain.
:::

:::qa
`Files.readString` ke bajay `BufferedReader` kab chunein?
---
Chhoti files ke liye `Files.readString` use karo jo memory mein aaram se aa jaaye. Badi files ke liye ya jab poori file heap mein load kiye bina ek-ek line process karni ho, tab `BufferedReader` use karo.
:::

:::qa
`BufferedReader` ko try-with-resources mein wrap karna kyun zaroori hai?
---
`BufferedReader` ek OS file descriptor hold karta hai aur `AutoCloseable` implement karta hai. Try-with-resources guarantee karta hai ki exception aane par bhi `close()` chale, jisse file-descriptor leaks rukte hain.
:::

:::qa
`java.io.File` ke bajay `java.nio.file.Path` kyun prefer karte hain?
---
`Path` aur `Files` silent `boolean` failures ke bajay descriptive `IOException`s throw karte hain, symbolic links/attributes cleanly handle karte hain, aur modern streaming wa try-with-resources APIs ke saath integrate hote hain.
:::

### Interview me ye bolo:

- "Chhoti files ke liye `Files.readString` theek hai, par badi files ko memory bachane ke liye `BufferedReader` se line-by-line `try-with-resources` mein padhte hain."
- "Relative `Path.of("data.txt")` source file ke folder se nahi, balki JVM ke current working directory (`user.dir`) se resolve hota hai."
- "Readers, writers, aur `Files.lines(...)` stream ko hamesha `try-with-resources` mein rakho taaki OS file handles leak na hon."
