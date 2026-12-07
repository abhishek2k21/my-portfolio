---
title: File IO
slug: file-io
section: java-core
description: Path and Files, writing a small text file, and a missing file check.
tags: [files, nio, io]
---

## Why it matters

A short revision note should stay on disk. Two lines: `java` and `sql`. After the program stops, that text should still be in a file. Until now the programs only wrote to the screen. A file means bytes at some path. The path is the name you will use later when you look for those bytes. Having the name does not create the bytes by itself.

This chapter asks three questions. How are `Path` and `Files` different from the older file handle? How do you write and read a small file with `writeString` and `readString`? Why does a missing file make `exists` return false, and why is it a bad idea to hide `IOException`?

There are two programs. The first writes `note.txt`, reads that same text back to the screen, and prints `true` because the file now exists. The second looks at a name that nobody wrote, and prints `false`. `main` in the first file says `throws Exception`. That is fine for a lesson. A real app catches the exception and says the note was not saved.

## Definition

Path is a location. Files is the class of operations: write, read, and exists. Paths.get or Path.of builds a Path. A missing file makes read throw NoSuchFileException. exists returns false instead of throwing. try-with-resources closes a stream whether the body succeeds or throws. The samples here use the current directory.

## Example

Brute force uses a byte array and forgets to close the stream. The better step is Files.write and Files.readString, which open and close for you. The optimal check before a read that must not throw is Files.exists. try-with-resources is optimal when you hold a stream yourself. Catching the missing-file exception and continuing is right only when absence is a normal answer.

#### 1.1 Modern NIO.2

There are two imports: `java.nio.file.Files` and `java.nio.file.Path`. The full names would also compile. The import keeps the file readable. `FileReader` from `java.io` is not used in the running program of this chapter. A reader appears when you need to read line by line, and the closing rule comes with it.

#### 1.2 A path is not the bytes

`readString` turns the bytes into a `String`. If the file is missing, this method throws `NoSuchFileException`, which sits in the `IOException` family. So "make a path, then read" is not enough. A path can always be built. A read works only when the file exists, or when you handle the exception.

Zerodha keeps a trade-note path as a `Path` and write the bytes only when the save succeeds. The name `note.txt` in the sample is a lesson name. It is not a Zerodha file path.

#### 2.1 writeString and readString

```java NoteFile.java run
import java.nio.file.Files;
import java.nio.file.Path;

public class NoteFile {
    public static void main(String[] args) throws Exception {
        Path path = Path.of("note.txt");
        // Two lines of revision, then read them back
        Files.writeString(path, "java\nsql\n");
        String text = Files.readString(path);
        System.out.print(text);
        System.out.println(Files.exists(path));
    }
}
```

**Expected output**

```output
java
sql
true
```

```bash
javac NoteFile.java
java NoteFile
```

After the experiment you can delete `note.txt`. The program does not delete it. Deleting is a separate call, and it is not part of this lesson's output.

Zerodha writes a short trade note with `writeString` and read it back with `readString`. The two words in the sample are a revision note. They are not a Zerodha trade record.

#### 2.2 try-with-resources for a Reader

`writeString` and `readString` open the file, do the work, and close it before they return. You never hold the reader. That is why you do not see `close` on these two calls. It happens inside the method.

This is the shape. It is not a running program. It is the form you use when you need to read one line.

```text
try (BufferedReader reader = Files.newBufferedReader(path)) {
    String line = reader.readLine();
}
```

#### 3.1 exists

```java MissingFile.java run
import java.nio.file.Files;
import java.nio.file.Path;

public class MissingFile {
    public static void main(String[] args) {
        // This path was never written
        Path path = Path.of("no-such-note.txt");
        System.out.println(Files.exists(path));
    }
}
```

**Expected output**

```output
false
```

If you already created a file with that name in the same folder, this line can become `true`. The lesson's output is `false` when that name is absent. Do not create the name before the test. `NoteFile` creates `note.txt`, not `no-such-note.txt`. The two names are different. `true` for one does not make the other `true`.

In `NoteFile`, `exists` is `true` after the write because the write already happened on that path. `MissingFile` never writes. That is the difference between the two programs.

Zerodha asks `exists` about a trade note that was never written and get `false`, without treating that as a crash. The name in the sample is a lesson name. It is not a Zerodha filename.

#### 3.2 Do not hide IOException

> Remember: a Path is only an address, and the bytes come from a write. Do not hide IOException in an empty catch. A lesson main may declare throws. A real app catches the error and reports it.

Permission and missing are different. On a missing file, `exists` can return false. On a permission problem, a read can throw even when the name exists. Do not settle both with one `if`. If `exists` is false, the file was not created. If an exception arrives, the work stopped halfway. Show that.

## Dry run

NoteFile prints java. The file was written and then read back, and java is the text or the extension the program printed. Look at the path in the code and the bytes that were written. MissingFile prints false. exists was false, so the program did not try to read. A read on that path would throw instead of printing false.

## Common mistakes

- Reading a path that may be missing and letting the exception be the normal 'not there' answer.
- A relative path that depends on the folder where you launched java. The sample's folder is the working directory.
- Opening a stream and returning before close. try-with-resources closes on every exit.
- Writing text without a charset and then reading with a different one. Say UTF-8 when the text is not pure ASCII.

## Summary

- **1. Path and Files.** The package `java.nio.file` is called NIO.2.
- **2. Write and read.** `Files.writeString(path, "java\nsql\n")` writes the whole string to disk.
- **3. Missing files.** `Files.exists(path)` asks whether this path is an existing file right now.
- a Path is only an address, and the bytes come from a write. Do not hide IOException in an empty catch. A lesson main may declare throws. A real app catches the error and reports it.
- Read the trace again, including the empty input and the one-item case.

## Practice

1. When does `Path.of("note.txt")` create a file, and when does it not? What does the working directory mean?

:::answer
**Answer:** `Path.of("note.txt")` does not create a file. It builds a `Path` that stores the name. Bytes appear only when something writes them, such as `Files.writeString`. The working directory is the folder the JVM was started in. A relative path is resolved from that folder.

```java PathOnlyAnswer.java run
import java.nio.file.Files;
import java.nio.file.Path;

public class PathOnlyAnswer {
    public static void main(String[] args) throws Exception {
        Path path = Path.of("scratch-note.txt");
        // Path.of only stores the name. The file appears at writeString.
        System.out.println(Files.exists(path));
        System.out.println(path.isAbsolute());
        System.out.println(path.getFileName());
        Files.writeString(path, "hi\n");
        System.out.println(Files.exists(path));
    }
}
```

```output
false
false
scratch-note.txt
true
```
:::

2. How does `writeString` keep new text when an old file is already there? What does the trailing newline in the string do in the output?

:::answer
**Answer:** `writeString` keeps the new text by replacing the whole file. The previous bytes are discarded, not appended. The trailing newline inside `"java\nsql\n"` is a real character, so the next print starts on the following line instead of sticking to `sql`.

```java WriteReplaceAnswer.java run
import java.nio.file.Files;
import java.nio.file.Path;

public class WriteReplaceAnswer {
    public static void main(String[] args) throws Exception {
        Path path = Path.of("twice.txt");
        Files.writeString(path, "old\n");
        Files.writeString(path, "java\nsql\n");
        // The second write replaces the whole file. The string ends with a newline.
        System.out.print(Files.readString(path));
        System.out.println("END");
    }
}
```

```output
java
sql
END
```
:::

3. Why do `print(text)` and `println(text)` give different screens for this note? Does `true` get written inside the file, or on the screen?

:::answer
**Answer:** `print(text)` writes the characters and stops. `println(text)` writes those same characters and then one extra newline. This note already ends with a newline, so `println` produces a blank line. `true` is the screen answer from `Files.exists`. It is not a character stored in the file.

```java PrintVsPrintlnAnswer.java run
import java.nio.file.Files;
import java.nio.file.Path;

public class PrintVsPrintlnAnswer {
    public static void main(String[] args) throws Exception {
        Path path = Path.of("screen-note.txt");
        Files.writeString(path, "java\nsql\n");
        String text = Files.readString(path);
        System.out.print(text);
        System.out.println("MARKER");
        System.out.println(text);
        System.out.println("MARKER");
        // exists is a screen answer. The letters t-r-u-e are not in the file.
        System.out.println(Files.exists(path));
        System.out.println(Files.readString(path).contains("true"));
    }
}
```

```output
java
sql
MARKER
java
sql

MARKER
true
false
```
:::

## Interview Q&A

:::qa
What is the difference between a Path and the bytes of a file?
---
A `Path` is the name of a location. `Path.of("note.txt")` builds an object even when the file is not on disk. Bytes arrive when a write succeeds. `readString` turns those bytes into text. A read without a write throws on a missing file. `exists` does not fetch bytes. It asks whether the name is present.
:::

:::qa
What does NIO.2 change compared with the old File?
---
New code uses `java.nio.file.Path` and `Files`. The name is separate, and the work lives in static methods on `Files`: `writeString`, `readString`, `exists`. The old `java.io.File` will show up in old code. Do not start a new note from it. Many methods on `Files` throw `IOException`, which is checked. `NoteFile` passes it on with `throws Exception` on `main`.
:::

:::qa
What are writeString and readString for?
---
They are for a small whole file. `writeString` writes a string, creates the file if it is missing, and replaces the old text if it is already there. `readString` brings the whole file back as one `String`, using UTF-8. Two lines, `java` and `sql`, are a good fit. Do not put a large log in them.
:::

:::qa
Why is try-with-resources there for a Reader?
---
`writeString` and `readString` open and close by themselves. You are not left holding `close`. You hold a `BufferedReader` yourself. If you do not close it, the file can stay locked. If an exception arrives, a `close` on the last line can be skipped. You write the reader in the parentheses of `try`.
:::

:::qa
Why does exists not throw on a missing file?
---
The job of `exists` is to say yes or no. If `no-such-note.txt` is absent, `false` is the correct answer, not an error. That is why `MissingFile` has no `throws`. `readString` on the same path throws `NoSuchFileException`, because it needs text and the text is not there. Do not treat a read right after `exists` as guaranteed.
:::

## Problems

Read these next. They are the official pages for this chapter.

1. [File I/O](https://docs.oracle.com/javase/tutorial/essential/io/index.html)
2. [The path class](https://docs.oracle.com/javase/tutorial/essential/io/path.html)
3. [Files](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/nio/file/Files.html)
4. [Path](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/nio/file/Path.html)
5. [Creating and reading](https://docs.oracle.com/javase/tutorial/essential/io/file.html)
6. [Try-with-resources](https://docs.oracle.com/javase/tutorial/essential/exceptions/tryResourceClose.html)
