---
title: File I/O
slug: file-io
section: java-core
description: Path references a file location, Files reads and writes small text files, and BufferedReader streams large files line by line.
tags: [path, files, bufferedreader]
template: concept
---

## Why it matters

Everything you store in variables—an `ArrayList`, a `HashMap`, a user's score—lives in RAM. The moment your Java program exits or the server restarts, RAM is wiped clean. If you want logs, configuration, or user data to survive beyond one run, you have to write it to disk.

Most beginners either get stuck in legacy `java.io.File` boilerplate or try to load a 2 GB server log into a single `String` and crash the JVM with an `OutOfMemoryError`. Modern Java (`java.nio.file`) gives you a clean, predictable way to handle both small files and huge streams—once you understand what actually touches the disk and what doesn't.

## Definition

The `java.nio.file` package splits file handling into three clear pieces:
- `Path` is an immutable pointer to a file or directory location, such as `Path.of("note.txt")`. Creating a `Path` or calling `Path` methods like `resolve` or `normalize` does **not** open any file, check the disk, allocate OS handles, or throw `IOException`.
- `Files.writeString` and `Files.readString` are one-shot helpers for small UTF-8 text files—they open the file, transfer all characters, and close it in a single call.
- `BufferedReader` (opened via `Files.newBufferedReader`) streams a file into memory chunk by chunk so you can process one line at a time with `readLine()`.

## How it works

### Why `Path.of` does nothing on disk, and how `Files` talks to the OS

Think of `Path.of("note.txt")` (and `Path` methods like `resolve` or `normalize`) as writing or adjusting an address on an envelope. The house doesn't have to exist yet, you haven't knocked on the door, and none of these methods throw `IOException`. It resolves relative to your program's current working directory.

Actual disk I/O only starts when you pass that `Path` to `Files`. Calling `Files.writeString(note, "hello")` asks the OS to create `note.txt` (or overwrite it if it's already there), encode `"hello"` in UTF-8 bytes, hand those bytes to the operating system, and close the file descriptor. Handing bytes to the OS is not the same as saving them on disk: the OS may keep them in its page cache for a while, so a power cut right after `writeString` (or after a `flush()`) can still lose them. When durability really matters, force the bytes onto the storage device with `FileChannel.force(true)` or open the file with `StandardOpenOption.SYNC` / `DSYNC`. Calling `Files.readString(note)` reads all those bytes back into a single `String` in heap memory. Because disks can fail—missing permissions, full storage, missing parent folders—both methods throw the checked `IOException`, forcing you to handle or declare it. Not every `Files` method does this: `Files.exists(path)` just returns `true` or `false` (it returns `false` when it cannot tell, for example on a permission error) and never throws `IOException`.

### Streaming line by line with `BufferedReader`

Reading the entire file into one `String` works great for a 50-line config file, but imagine a 5 GB application log. Calling `Files.readString` on that tries to allocate a multi-gigabyte `String` on the heap and crashes your service.

Instead, `Files.newBufferedReader(note)` opens a buffered stream that pulls small chunks (typically 8 KB) from disk as you ask for them:

```java
try (BufferedReader reader = Files.newBufferedReader(note)) {
    String line;
    while ((line = reader.readLine()) != null) {
        // process one line at a time without loading the whole file
    }
} // reader.close() runs automatically here
```

Notice two crucial details here. First, `readLine()` reads up to the next `\n` (or `\r\n`), strips the newline character, and returns the line—when it hits end-of-file (EOF), it returns `null`. That's why the loop checks `!= null` instead of printing blindly. Second, wrapping `reader` in `try (...)` (try-with-resources) guarantees `reader.close()` runs as soon as the block exits, even if an exception is thrown halfway through. Leaving readers unclosed leaks OS file descriptors until the process hits "Too many open files" and refuses to open anything else.

| | `Path` | `writeString` / `readString` | `BufferedReader` |
| --- | --- | --- | --- |
| What it is | File/directory address | Whole UTF-8 text in one call | Line-by-line buffered stream |
| Syntax | `Path.of("note.txt")` | `Files.readString(note)` | `Files.newBufferedReader(note)` |
| Best suited for | Every file operation | Small configs or notes | Large logs or early-exit scans |
| Common pitfall | Thinking `Path.of` opens the file | Using `readString` on huge files | Skipping try-with-resources or printing EOF `null` |

## Example

First, `NoteFile` writes `"hello"` to `note.txt` and reads it back in one call.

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

- `Files.writeString` defaults to UTF-8 and overwrites existing content if `note.txt` already exists.

Next, `LineRead` writes two lines and reads them back one at a time with `BufferedReader`.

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

- `try (BufferedReader reader = ...)` automatically closes the file handle when the block exits.

### Try it yourself

After those two `readLine()` calls in `LineRead`, what would a third `readLine()` call return?

:::answer
It would return `null`, which is how `BufferedReader.readLine()` signals end-of-file (EOF).
:::

## Common mistakes

- Reaching for legacy `java.io.File` in new code instead of `java.nio.file.Path` and `Files`, which give clearer `IOException` errors instead of silent `boolean` failures.
- Opening a `BufferedReader` without try-with-resources, leaking OS file descriptors whenever an error or early `return` happens.
- Calling `Files.readString` on multi-hundred-megabyte logs and blowing up the heap instead of streaming line by line.
- Printing `reader.readLine()` without checking for `null`, which prints `"null"` once you pass the last line.
- Assuming `flush()` (or a returned `writeString`) means the data is safely on disk; it only reaches the OS, so use `FileChannel.force(true)` or `StandardOpenOption.SYNC` when a crash must not lose it.
- Hardcoding machine-specific absolute paths like `/Users/alice/data.txt` that break on every teammate's laptop and in CI.

## Summary

- `Path.of(...)` and `Path` methods like `resolve` or `normalize` build or transform a file path reference without touching the disk, opening any stream, or throwing `IOException`.
- `Files.writeString` and `Files.readString` transfer small UTF-8 text files in a single call and close the handle for you.
- `Files.newBufferedReader` streams large files line by line via `readLine()`, returning `null` at EOF.
- Wrapping `BufferedReader` in try-with-resources guarantees `close()` runs even on exceptions or early returns.
- I/O methods like `readString`, `writeString`, and `newBufferedReader` throw checked `IOException`, while `Files.exists` only returns a `boolean`; `flush()` hands data to the OS, and `FileChannel.force` makes it durable.

## Practice

1. You run `Files.writeString(Path.of("note.txt"), "hello")` then `Files.readString` on the same `Path`. What prints?

:::answer
`hello`. `writeString` writes `"hello"` (UTF-8) and `readString` returns those exact characters without adding a newline.
:::

2. A file contains `"Meera\nRahul\n"`, and you make two `readLine()` calls inside try-with-resources. What prints, and when does the reader close?

:::answer
`Meera` then `Rahul` (`\n` stripped). The `BufferedReader` closes automatically as soon as the `try` block exits.
:::

## Interview Q&A

:::qa
What is the difference between `Path` and `Files`?
---
`Path` is an immutable reference to a file system location (it doesn't touch the disk, and methods like `Path.of`, `resolve`, and `normalize` never throw `IOException`). `Files` provides static utility methods (`readString`, `writeString`, `newBufferedReader`) that perform actual disk I/O and throw `IOException`.
:::

:::qa
When should you choose `BufferedReader` over `Files.readString`?
---
Use `Files.readString` for small files that fit easily in memory. Use `BufferedReader` for large files or when you want to process one line at a time without loading the whole file into heap.
:::

:::qa
Why must `BufferedReader` be wrapped in try-with-resources?
---
`BufferedReader` holds an OS file descriptor and implements `AutoCloseable`. Try-with-resources guarantees `close()` runs even if an exception occurs, preventing file-descriptor leaks.
:::

:::qa
Why prefer `java.nio.file.Path` over `java.io.File`?
---
`Path` and `Files` throw descriptive `IOException`s (instead of silent `boolean` failures), support symbolic links/attributes cleanly, and integrate with modern streaming and try-with-resources APIs.
:::

### Say this in the interview:

- "`Files.readString` and `Files.readAllLines` fit small UTF-8 files, whereas large files should be streamed line-by-line via `Files.newBufferedReader` inside `try-with-resources`."
- "A relative `Path.of("notes.txt")` resolves against the JVM's current working directory, not the directory of your `.java` source file."
- "Always close readers, writers, and `Files.lines(...)` directory/file streams with `try-with-resources` so OS file descriptors never leak."
