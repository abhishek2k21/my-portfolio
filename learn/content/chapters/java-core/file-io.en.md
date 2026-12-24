---
title: File I/O
slug: file-io
section: java-core
description: A Path names a file, Files reads and writes the whole text, and a BufferedReader reads one line at a time.
tags: [path, files, bufferedreader]
template: concept
---

## Why it matters

Data that lives only in a variable disappears the moment the program ends, whereas a log stored on disk stays available for the next run. `java.nio.file` is the modern way to work with files in Java: a `Path` names the location, and `Files` reads and writes the data. Interviewers expect you to reach for `Path` and `Files` for small text files—rather than hand-building a `FileInputStream`—and to make sure every reader is closed properly. Where you'll see this in a real job: writing a short slip to `note.txt` and reading a list of student names back one line at a time.

## Definition

A `Path` is a reference to a file or directory location, not the bytes inside it. `Files.writeString` and `Files.readString` write or read an entire small text file in a single call, while `Files.newBufferedReader` opens a `BufferedReader` that returns one line per `readLine` call. Wrapping that reader in try-with-resources ensures `close` runs automatically when the block finishes. Together, these operations are file I/O.

Tiny example: write `hello` to `note.txt` and read it back, printing `hello`.

## How it works

### A path and the whole text

`Path.of("note.txt")` creates a path relative to the current working directory. Because this site runs each program in its own temporary folder, the file is created there without touching your project. Calling `Files.writeString(note, "hello")` creates the file if it does not exist or overwrites its contents if it does, and `Files.readString(note)` returns that exact text with no extra newline added.

These `Files` methods throw `IOException`, which is a checked exception. In our examples, `main` declares `throws Exception` so we can focus on the file operations rather than adding a `try-catch` block, whereas a real service would catch and log the failure. You already saw how `throw`, `throws`, and try-with-resources work in the exceptions chapter.

Keep in mind that `Path` replaces the older `java.io.File` class for new code. A `Path` can be absolute or relative, and our samples stick to relative paths so they work inside any temporary directory without hard-coding a machine-specific folder.

### One line at a time

Calling `Files.writeString` with `"Meera\nRahul\n"` writes two lines to disk, and `Files.newBufferedReader(note)` opens a reader for that path. Inside `try (BufferedReader reader = ...)`, each `readLine()` call returns one line without its trailing newline: the first call returns `"Meera"`, the second returns `"Rahul"`, and a third call would return `null` to signal the end of the file. Our sample stops after two calls so it never prints `null`.

The try-with-resources block comes straight from the exceptions chapter: `BufferedReader` implements `AutoCloseable`, so `close()` runs automatically when the block exits and closes the underlying file handle—no manual `finally` block required. Forgetting to close readers inside a long-running loop is a classic way for a service to run out of file handles.

Choose between `readString` and `BufferedReader` based on the file size and how you process it: `readString` is ideal for a short note, while `BufferedReader` fits long logs or cases where you want to stop after a few lines. `Files.lines` also returns a stream of lines (covered in the streams chapter), but we use `BufferedReader` here so the resource closing is explicit.

Avoid reading and writing the same file in a way that depends on half-written lines. Here we finish writing first and then read, which is plenty for a teaching program; production logs also think about flushing and concurrent writers, which are beyond this chapter.

| | Path | writeString / readString | BufferedReader |
| --- | --- | --- | --- |
| What it is | A file name | The whole text in one call | One line per readLine |
| Syntax | `Path.of("note.txt")` | `Files.writeString(note, "hello")` | `try (BufferedReader reader = Files.newBufferedReader(note))` |
| When to use | Every file operation | A short note | A list of names, a long log |
| Performance or memory | Tiny, just the name | The whole file in one string | A buffer, one line at a time |
| Common pitfall | Thinking the Path holds the bytes | Using it for a huge log | Forgetting to close, or printing the null after the last line |

Name the file with `Path`, use `writeString` and `readString` for short slips, and use a `BufferedReader` inside try-with-resources for line-by-line reading.

By default, these `Files` methods use UTF-8 encoding, which matches plain English text cleanly without needing an explicit charset argument.

## Example

First, writing and reading a whole text file in one call; second, reading two lines one at a time with `BufferedReader`. Predict the output of both programs.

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

`NoteFile` creates or overwrites `note.txt` with `"hello"`, and `Files.readString(note)` reads that exact text back without adding an extra newline. In `LineRead`, the `\n` characters split `"Meera\nRahul\n"` into two lines, and each `reader.readLine()` returns one line with its trailing newline stripped. The try-with-resources block closes `reader` automatically when it exits, and `main` declares `throws Exception` to satisfy the checked `IOException`.

Try it yourself. After those two `readLine()` calls in `LineRead`, what would a third `readLine()` call return, and why doesn't the sample print it?

:::answer
It would return `null`, which is how `BufferedReader.readLine()` signals the end of the file. The sample stops after two calls because there are only two lines in the file; calling it a third time and printing the result would print an extra `null` line.
:::

## Common mistakes

- Using the legacy `java.io.File` class in new code instead of `java.nio.file.Path` and `Files`.
- Assuming `Path.of(...)` opens or reads the file—it only constructs a path reference.
- Calling `readLine()` past the end of the file without checking for `null`, and accidentally printing `null`.
- Opening a `BufferedReader` without try-with-resources or a `finally` close, leaking file handles.
- Calling `Files.readString` on huge log files instead of streaming line by line with `BufferedReader`.
- Hardcoding machine-specific absolute paths instead of relative paths or configured directories.

## Summary

- **`Path` names the location:** `Path.of("note.txt")` refers to a file in the working directory without opening it.
- **Whole-file helpers:** `Files.writeString` and `Files.readString` write and read small text files in a single call.
- **Line-by-line reading:** `BufferedReader.readLine()` returns one line at a time without the newline character, and `null` at EOF.
- **Automatic closing:** Always wrap `BufferedReader` in try-with-resources so `close()` runs automatically.
- **Checked `IOException`:** `Files` methods throw `IOException`, so callers must catch it or declare `throws`.

Next, you will work with Date & Time (`LocalDate`, `LocalTime`, and `LocalDateTime`) to represent calendar dates and timestamps cleanly.

## Practice

1. You run `Files.writeString(Path.of("note.txt"), "hello")` and then `Files.readString` on the same `Path`. What gets printed?

:::answer
It prints `hello`. `Files.writeString` creates or overwrites `note.txt` in the working directory with that exact text, and `Files.readString` returns the exact characters written without adding a newline.
:::

2. A file contains `"Meera\nRahul\n"`, and you make two `readLine()` calls inside a try-with-resources block. What is printed, and when does the reader close?

:::answer
It prints `Meera` on the first line and `Rahul` on the second, with `\n` stripped by `readLine()`. The `BufferedReader` closes automatically as soon as the `try` block exits, without needing a manual `finally` block.
:::

## Interview Q&A

:::qa
What is the difference between a `Path` and the file's contents?
---
`Path.of(...)` only creates a reference to a file or directory path—it does not open the file or hold its bytes, and the file does not even have to exist yet. `Files.writeString` and `Files.readString` are the operations that actually touch the disk (and `readString` throws `NoSuchFileException`, a subclass of `IOException`, if the file is missing).
:::

:::qa
When should you use `Files.readString` versus `BufferedReader`?
---
Use `Files.readString` for small text files (like a short note or config) that fit comfortably in a single `String`. Use `BufferedReader` for large files or line-by-line processing where you don't want to load the entire file into memory at once—`readLine()` reads one line at a time and returns `null` at the end of the file.
:::

:::qa
Why should `BufferedReader` be opened inside try-with-resources?
---
`BufferedReader` implements `AutoCloseable`, so placing it in `try (BufferedReader reader = ...)` guarantees `close()` runs when the block exits—whether normally or via an exception. Leaving readers unclosed leaks OS file handles, which eventually causes a long-running service to fail.
:::

:::qa
Why does `main` declare `throws Exception` in these examples?
---
`Files.writeString`, `Files.readString`, and `Files.newBufferedReader` all throw the checked `IOException`, which Java requires you to either catch or declare with `throws`. The examples declare `throws Exception` on `main` to keep the code concise, whereas a production service should catch `IOException` and log or recover from it.
:::

:::qa
Why do these examples use relative paths like `Path.of("note.txt")`?
---
A relative `Path` resolves against the current working directory, making the code portable across machines and isolated temporary directories. Hardcoded absolute paths (such as a personal home folder) break as soon as the code runs on another machine or build server.
:::
