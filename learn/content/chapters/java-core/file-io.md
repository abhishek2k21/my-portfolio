---
title: File I/O
slug: file-io
section: java-core
description: Path file location reference karta hai, Files chhoti text files read/write karta hai, aur BufferedReader badi files line-by-line stream karta hai.
tags: [path, files, bufferedreader]
template: concept
---

## Why it matters

In-memory variables process band hote hi gayab ho jaate hain; disk files logs, configs, aur exports ko restarts ke paar persist rakhti hain. Modern Java legacy `java.io.File` ya lambe `FileInputStream` boilerplate ke bajay `java.nio.file.Path` aur `Files` use karta hai.

Asli job mein yeh yahan dikhega: audit logs ya CSV exports likhna, `Files.readString` se config files padhna, aur `BufferedReader` se multi-GB logs line-by-line stream karna.

## Definition

**`java.nio.file`** file operations ko cleanly handle karta hai:
- **`Path`:** File ya directory path ka reference (`Path.of("note.txt")`)—yeh file open nahi karta aur na hi bytes rakhta hai.
- **`Files.writeString` / `Files.readString`:** Poori chhoti UTF-8 text file ko ek call mein write ya read karta hai.
- **`BufferedReader`:** Try-with-resources ke andar file ko ek-ek line (`readLine()`) stream karta hai taaki OS handle apne aap band ho jaaye.

## How it works

### 1. `Path` aur Whole-File Operations

`Path.of("note.txt")` working directory ke hisaab se relative path banata hai. `Files.writeString(note, "hello")` file banata ya overwrite karta hai, aur `Files.readString(note)` uska exact content return karta hai.

Dono checked `IOException` throw karte hain—production services mein try-with-resources use karo aur `IOException` catch/log karo.

### 2. `BufferedReader` se Line-by-Line Streaming

Bade logs ke liye poori file ko ek `String` mein load karna memory waste karta hai. Try-with-resources ke andar `Files.newBufferedReader(note)` use karo:

```text
try (BufferedReader reader = Files.newBufferedReader(note)) {
    String line;
    while ((line = reader.readLine()) != null) {
        // poori file load kiye bina ek-ek line process karo
    }
} // reader.close() apne aap chalta hai
```

`readLine()` trailing newline hata deta hai aur end-of-file (EOF) par `null` return karta hai.

### 3. `Path` vs `Files.readString` vs `BufferedReader`

| | `Path` | `writeString` / `readString` | `BufferedReader` |
| --- | --- | --- | --- |
| Kya hai | File/directory location | Ek call mein poora UTF-8 text | Line-by-line buffered stream |
| Syntax | `Path.of("note.txt")` | `Files.readString(note)` | `Files.newBufferedReader(note)` |
| Kab use karo | Har file operation | Chhoti configs ya notes | Bade logs ya early-exit scans |
| Common pitfall | Maanna ki `Path.of` file open karta hai | Badi files par `readString` chalana | Try-with-resources bhoolna ya EOF `null` print karna |

Kaun sa chunein? Chhoti text files ke liye `readString`/`writeString` aur badi ya line-oriented files ke liye try-with-resources mein `BufferedReader` use karo.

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

- **Legacy `java.io.File` use karna:** Modern Java mein `java.nio.file.Path` aur `Files` prefer karo.
- **Try-with-resources chhod dena:** `BufferedReader` ko khula chhodne se load ke under OS file handles leak hote hain.
- **Badi files par `Files.readString`:** Poori file heap memory mein load ho jaati hai; `BufferedReader` se stream karo.
- **Bina `null` check ke `readLine()` print karna:** EOF ke baad `readLine()` `null` deta hai.
- **Machine-specific absolute paths hardcode karna:** Relative paths ya configurable base directories use karo.

## Summary

- `Path.of(...)` file open kiye ya bytes padhe bina file path represent karta hai.
- `Files.writeString` aur `Files.readString` chhoti UTF-8 text files ek call mein read/write karte hain.
- `Files.newBufferedReader` `readLine()` ke zariye badi files line-by-line stream karta hai (EOF par `null` deta hai).
- `BufferedReader` ko hamesha try-with-resources mein wrap karo taaki `close()` apne aap chale.
- `Files` methods checked `IOException` throw karte hain, isliye unhein explicitly handle ya declare karo.

Aage `Date & Time` clean, immutable calendar aur time handling ke liye `LocalDate`, `LocalTime`, aur `Period` cover karega.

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
`Path` ek file system location ka immutable reference hai (disk ko touch nahi karta). `Files` static utility methods (`readString`, `writeString`, `newBufferedReader`) deta hai jo actual disk I/O karte hain.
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
