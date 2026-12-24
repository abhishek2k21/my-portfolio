---
title: File I/O
slug: file-io
section: java-core
description: Path file ka naam hai, Files poora text likhta aur padhta hai, aur BufferedReader ek line padhta hai.
tags: [path, files, bufferedreader]
template: concept
---

## Why it matters

Jo data sirf kisi variable mein rakha hota hai, woh program band hote hi khatam ho jata hai, jabki disk par save kiya gaya log agli baar program chalne par bhi mil jata hai. Java mein files ke saath kaam karne ka naya tareeka `java.nio.file` hai: `Path` file ka naam aur pata batata hai, aur `Files` use padhta aur likhta hai. Interview mein aapse chhoti text file ke liye `FileInputStream` ke bajaye `Path` aur `Files` ki ummeed ki jaati hai, aur yeh bhi ki aap reader ko sahi se band karein. Asli job mein aap `note.txt` mein ek chhoti slip likh kar, usme se student ke naam ek-ek line karke wapas padhenge.

## Definition

`Path` kisi file ya directory ke address ka naam hota hai, woh khud file ke bytes nahi hota. `Files.writeString` aur `Files.readString` ek hi call mein chhoti text file ko poora likh ya padh sakte hain, jabki `Files.newBufferedReader` ek `BufferedReader` kholta hai jo har `readLine` call par ek line deta hai. Is reader ko try-with-resources mein rakha jata hai taaki block khatam hote hi `close` apne aap chal jaaye. English mein ise file I/O kehte hain.

Chhota example: `note.txt` mein `hello` likhiye aur wapas padhiye, jisse `hello` print hota hai.

## How it works

### Path aur poora text

`Path.of("note.txt")` current working directory ke hisaab se ek relative path banata hai. Yeh site har program ko uski apni temporary directory mein chalati hai, isliye file wahin banti hai aur aapke project ko nahi chhuhti. `Files.writeString(note, "hello")` agar file nahi hai toh nayi bana deta hai aur agar pehle se hai toh uska content replace kar deta hai, aur `Files.readString(note)` poora text bina kisi extra newline ke wapas de deta hai.

Yeh `Files` methods `IOException` throw karte hain, jo ek checked exception hai. Yahan `main` par `throws Exception` likha gaya hai taaki example seedha file par focus kar sake, jabki ek asli service use catch karke log karti hai. `throw`, `throws`, aur try-with-resources aap exceptions chapter mein pehle hi padh chuke hain.

Dhyaan rakhein ki `Path` purane `java.io.File` ki jagah aaya hai, isliye naye code mein hamesha `Path` use karein. Path absolute bhi ho sakta hai, lekin hamare examples relative path use karte hain taaki kisi bhi machine ya temp directory par bina hard-coded folder ke output bilkul same aaye.

### Ek line ek baar

`"Meera\nRahul\n"` ke saath `Files.writeString` chalane par file mein do lines save hoti hain, aur `Files.newBufferedReader(note)` us path ke liye ek reader khol deta hai. `try (BufferedReader reader = ...)` ke andar `readLine()` har baar bina newline ke ek line deta hai: pehli call par `Meera`, doosri par `Rahul`, aur agar teesri call ki jaaye toh `null` milta hai jo batata hai ki file khatam ho gayi hai. Hamara sample do calls par ruk jata hai, isliye `null` print nahi hota.

Try-with-resources wahi pattern hai jo exceptions chapter mein tha: `BufferedReader` `AutoCloseable` ko implement karta hai, isliye block khatam hote hi `close()` apne aap chal jata hai aur neeche ka file handle bhi band ho jata hai—sirf band karne ke liye `finally` likhne ki zaroorat nahi. Agar koi service din bhar chalne wale loop mein readers khule chhod de, toh uske file handles khatam ho jaate hain.

Chhoti note ke liye `Files.readString` sahi rehta hai, jabki lambi log file ke liye ya kuch lines padh kar rukne ke liye `BufferedReader` behtar hai. `Files.lines` bhi lines ki ek stream deta hai (jo streams chapter mein aata hai), lekin yahan hum `BufferedReader` dikha rahe hain taaki reader ka band hona code mein saaf dikhe.

Ek hi file ko aise mat padhiye aur likhiye ki aadhi likhi line par depend karna pade. Yeh sample pehle likhna poora karta hai aur phir padhta hai, jo seekhne ke liye kaafi hai; production logs mein flush aur ek saath likhne wale do processes ka dhyaan rakhna padta hai, jo is chapter se aage ki baat hai.

| | Path | writeString / readString | BufferedReader |
| --- | --- | --- | --- |
| Kya hai | File ka naam | Ek call mein poora text | Har readLine pe ek line |
| Syntax | `Path.of("note.txt")` | `Files.writeString(note, "hello")` | `try (BufferedReader reader = Files.newBufferedReader(note))` |
| Kab use karo | Har file operation | Chhoti note | Naam ki list, lamba log |
| Speed ya memory | Chhota, sirf naam | Poori file ek string mein | Buffer, ek line ek baar |
| Common pitfall | Sochna ki Path bytes rakhta hai | Bade log pe use karna | Close bhoolna, ya aakhri line ke baad null print karna |

File ka naam `Path` se dein, chhoti slip ke liye `writeString` aur `readString` use karein, aur line-by-line padhne ke liye try-with-resources mein `BufferedReader` lagayein.

In `Files` methods ka default charset UTF-8 hota hai, isliye plain English text bina kisi alag charset argument ke bilkul sahi chalta hai.

## Example

Pehle example mein ek hi call se poori text file likhna aur padhna, aur doosre mein `BufferedReader` se ek-ek line padhna. Dono programs ka output guess karo.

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

`NoteFile` `note.txt` ko `"hello"` ke saath banata ya overwrite karta hai, aur `Files.readString(note)` bina koi extra newline jode wahi text wapas padhta hai. `LineRead` mein `\n` characters `"Meera\nRahul\n"` ko do lines mein baant dete hain, aur har `reader.readLine()` call bina trailing newline ke ek line deta hai. Try-with-resources block khatam hote hi `reader` apne aap band ho jata hai, aur checked `IOException` ko handle karne ke liye `main` par `throws Exception` likha hai.

Khud try karo. `LineRead` mein un do `readLine()` calls ke baad teesri `readLine()` call kya return karegi, aur sample use print kyun nahi karta?

:::answer
Teesri call `null` return karegi, jisse `BufferedReader.readLine()` file ke end hone ka signal deta hai. Sample do calls ke baad ruk jata hai kyunki file mein sirf do hi lines hain; teesri baar call karke print karne par ek extra `null` line print ho jayegi.
:::

## Common mistakes

- Naye code mein `java.nio.file.Path` aur `Files` ke bajay purana `java.io.File` use karna.
- Yeh maan lena ki `Path.of(...)` file ko open ya read karta hai—yeh sirf path ka reference banata hai.
- File ke end ke baad bhi `null` check kiye bina `readLine()` call karna aur galti se `null` print kar dena.
- `BufferedReader` ko try-with-resources ya `finally` close ke bina kholna, jisse file handles leak hote hain.
- Badi log files par `BufferedReader` se line-by-line padhne ke bajay `Files.readString` call kar dena.
- Relative paths ya configured directories ke bajay machine-specific absolute paths hardcode karna.

## Summary

- **`Path` location batata hai:** `Path.of("note.txt")` bina file khole working directory mein ek file ko refer karta hai.
- **Whole-file helpers:** `Files.writeString` aur `Files.readString` chhoti text files ko ek hi call mein likh aur padh lete hain.
- **Line-by-line reading:** `BufferedReader.readLine()` bina newline ke ek-ek line deta hai, aur file khatam hone par `null` return karta hai.
- **Automatic closing:** `BufferedReader` ko hamesha try-with-resources mein rakhein taaki `close()` apne aap chale.
- **Checked `IOException`:** `Files` methods `IOException` throw karte hain, isliye callers ko use catch karna ya `throws` declare karna padta hai.

Agle chapter mein aap Date & Time (`LocalDate`, `LocalTime`, aur `LocalDateTime`) seekhenge taaki calendar dates aur timestamps ko sahi se represent kar sakein.

## Practice

1. Aap `Files.writeString(Path.of("note.txt"), "hello")` chalate ho aur phir usi `Path` par `Files.readString` call karte ho. Kya print hoga?

:::answer
`hello` print hoga. `Files.writeString` working directory mein `note.txt` ko usi exact text ke saath banata ya overwrite karta hai, aur `Files.readString` bina koi newline jode wahi characters return karta hai.
:::

2. Ek file mein `"Meera\nRahul\n"` likha hai, aur aap try-with-resources block ke andar do `readLine()` calls karte ho. Kya print hoga, aur reader kab band hoga?

:::answer
Pehli line par `Meera` aur doosri par `Rahul` print hoga, kyunki `readLine()` `\n` hata deta hai. `try` block khatam hote hi `BufferedReader` apne aap band ho jata hai, bina kisi alag `finally` block ke.
:::

## Interview Q&A

:::qa
`Path` aur file ke contents mein kya farak hai?
---
`Path.of(...)` sirf ek file ya directory path ka reference banata hai—yeh file ko open nahi karta aur na hi uske bytes rakhta hai, aur file ka pehle se maujood hona bhi zaroori nahi hai. `Files.writeString` aur `Files.readString` disk ko chhoote hain (aur file na milne par `readString` `NoSuchFileException` throw karta hai, jo `IOException` ki subclass hai).
:::

:::qa
`Files.readString` aur `BufferedReader` mein se kab kaun sa use karein?
---
Chhoti text files (jaise chhota note ya config) ke liye `Files.readString` use karein jo ek `String` mein aaram se aa jaye. Badi files ya line-by-line processing ke liye `BufferedReader` use karein jahan aap poori file ek saath memory mein load nahi karna chahte—`readLine()` ek-ek line padhta hai aur end par `null` deta hai.
:::

:::qa
`BufferedReader` ko try-with-resources ke andar kyun kholna chahiye?
---
`BufferedReader` `AutoCloseable` implement karta hai, isliye `try (BufferedReader reader = ...)` likhne se block khatam hote hi `close()` zaroor chalta hai—chahe normal exit ho ya exception aaye. Readers ko khula chhodne se OS file handles leak hote hain aur lambi chalne wali service fail ho sakti hai.
:::

:::qa
In examples mein `main` `throws Exception` kyun declare karta hai?
---
`Files.writeString`, `Files.readString`, aur `Files.newBufferedReader` sab checked `IOException` throw karte hain, jise Java mein ya toh catch karna padta hai ya `throws` declare karna padta hai. Examples ko chhota rakhne ke liye `main` par `throws Exception` likha hai, jabki production service ko `IOException` catch karke log ya handle karna chahiye.
:::

:::qa
In examples mein `Path.of("note.txt")` jaise relative paths kyun use kiye gaye hain?
---
Relative `Path` current working directory ke hisaab se resolve hota hai, jisse code alag-alag machines aur temporary directories mein bina badlav ke chal jata hai. Machine-specific absolute paths (jaise personal home folder) doosri machine ya build server par chalate hi fail ho jate hain.
:::
