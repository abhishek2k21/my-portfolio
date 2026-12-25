---
title: File I/O
slug: file-io
section: java-core
description: Path references a file location, Files reads and writes small text files, and BufferedReader streams large files line by line.
tags: [path, files, bufferedreader]
template: concept
---

## Why it matters

In-memory variables vanish when a process exits; disk files persist logs, configs, and exports across restarts. Modern Java uses `java.nio.file.Path` and `Files` rather than legacy `java.io.File` or verbose `FileInputStream` boilerplate.

Where you'll see this in a real job: writing audit logs or CSV exports, reading configuration files with `Files.readString`, and streaming multi-gigabyte logs line by line with `BufferedReader`.

## Definition

**`java.nio.file`** handles file operations cleanly:
- **`Path`:** A reference to a file or directory path (`Path.of("note.txt")`)—it does not open the file or hold bytes.
- **`Files.writeString` / `Files.readString`:** Writes or reads an entire small UTF-8 text file in one call.
- **`BufferedReader`:** Streams a file one line at a time (`readLine()`) inside try-with-resources so the OS handle closes automatically.

## How it works

### 1. `Path` and Whole-File Operations

`Path.of("note.txt")` creates a relative path against the working directory. `Files.writeString(note, "hello")` creates or overwrites the file, and `Files.readString(note)` returns its exact contents.

Both throw the checked `IOException`—use try-with-resources and catch/log `IOException` in production services.

### 2. Streaming Line by Line with `BufferedReader`

For large logs, loading the whole file into one `String` wastes memory. Use `Files.newBufferedReader(note)` inside try-with-resources:

```text
try (BufferedReader reader = Files.newBufferedReader(note)) {
    String line;
    while ((line = reader.readLine()) != null) {
        // process one line at a time without loading whole file
    }
} // reader.close() runs automatically
```

`readLine()` strips the trailing newline and returns `null` at end-of-file (EOF).

### 3. `Path` vs `Files.readString` vs `BufferedReader`

| | `Path` | `writeString` / `readString` | `BufferedReader` |
| --- | --- | --- | --- |
| What it is | File/directory location | Whole UTF-8 text in one call | Line-by-line buffered stream |
| Syntax | `Path.of("note.txt")` | `Files.readString(note)` | `Files.newBufferedReader(note)` |
| When to use | Every file operation | Small configs or notes | Large logs or early-exit scans |
| Common pitfall | Thinking `Path.of` opens the file | Using `readString` on huge files | Forgetting try-with-resources or printing EOF `null` |

Which one should you pick? Use `readString`/`writeString` for small text files and `BufferedReader` inside try-with-resources for large or line-oriented files.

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

- **Using legacy `java.io.File`:** Prefer `java.nio.file.Path` and `Files` in modern Java.
- **Skipping try-with-resources:** Leaving `BufferedReader` unclosed leaks OS file handles under load.
- **Using `Files.readString` on huge files:** Loads the entire file into heap memory; stream with `BufferedReader` instead.
- **Printing `readLine()` without `null` check:** Calling `readLine()` past EOF returns `null`.
- **Hardcoding machine-specific absolute paths:** Use relative paths or configurable base directories.

## Summary

- `Path.of(...)` represents a file path without opening the file or reading bytes.
- `Files.writeString` and `Files.readString` read/write small UTF-8 text files in one call.
- `Files.newBufferedReader` streams large files line by line via `readLine()` (returning `null` at EOF).
- Always wrap `BufferedReader` in try-with-resources so `close()` runs automatically.
- `Files` methods throw checked `IOException`, so handle or declare them explicitly.

Next, `Date & Time` covers `LocalDate`, `LocalTime`, and `Period` for clean, immutable calendar and time handling.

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
`Path` is an immutable reference to a file system location (it doesn't touch the disk). `Files` provides static utility methods (`readString`, `writeString`, `newBufferedReader`) that perform actual disk I/O.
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
