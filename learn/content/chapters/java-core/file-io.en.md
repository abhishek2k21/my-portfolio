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

A one-word file, then two lines. Guess the prints.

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

`note.txt` and `lines.txt` are different names. Each program has its own temp directory. `writeString` replaces the file. `readString` returns `hello` with no added newline. In the second program the two `\n` characters split the text into lines. `readLine` strips them. The try block closes the reader even though nothing throws. `main` throws `Exception` so the checked `IOException` has a place to go.

Try it yourself. After the two `readLine` calls, what would a third call return, and does the sample print it?

:::answer
null. readLine returns null when there is no next line. The sample does not call it a third time, so null is not printed. Printing that null would add a line the expected output does not have. Stop when you have read the lines you wrote.
:::

## Common mistakes

- Using `java.io.File` for new code when `Path` is the type this chapter teaches.
- Assuming `Path.of` reads the file. It only builds the name.
- Calling `readLine` past the end and printing null.
- Opening a `BufferedReader` and never closing it.
- `readString` on a multi-gigabyte log. Use the reader.
- An absolute path that exists on one laptop and not in the temp directory.

## Summary

- **Path.** `Path.of("note.txt")` names a file in the working directory.
- **Whole text.** `writeString` stores `hello`. `readString` prints it.
- **Lines.** `Meera\nRahul\n` comes back as two `readLine` calls.
- **Close.** try-with-resources closes the `BufferedReader`.
- **Checked.** `IOException` is checked. This `main` declares `throws Exception`.

Next, a small project keeps a reading log: titles on disk, one line each, read back in order.

## Practice

1. `Files.writeString(Path.of("note.txt"), "hello")` then `Files.readString` on the same path. What is printed?

:::answer
hello. writeString creates or replaces the file with that exact text. readString returns the same characters. There is no extra newline in the argument, so the printed line is the single word. The path is relative to the working directory, which for this run is a temp directory.
:::

2. The file contains `Meera\nRahul\n`. Two `readLine` calls inside try-with-resources. What is printed, and when does the reader close?

:::answer
Meera, then Rahul. readLine drops the newline. The reader closes when the try block ends, because try-with-resources calls close. You do not need a finally that only closes. A third readLine would return null and is not part of this print.
:::

## Interview Q&A

:::qa
What is the difference between Path and the file contents?
---
Path.of builds a name. It does not open the file and it does not hold the bytes. Files.writeString and Files.readString are the calls that touch the disk. A path can point at a file that does not exist yet. writeString creates it. readString on a missing file throws IOException, specifically NoSuchFileException, which is an IOException. The sample writes first, so the read finds the text.
:::

:::qa
When do you use readString, and when a BufferedReader?
---
readString is for a short note you want as one string. The hello file is that case. A BufferedReader is for line-oriented text, or a file you should not load all at once. readLine returns one line without the line break, and null at the end. Files.lines is a stream of lines and belongs with the stream chapter. This chapter shows the reader so the close is on the page.
:::

:::qa
Why is the reader in try-with-resources?
---
The exceptions chapter taught that form for any AutoCloseable. BufferedReader is one. The close runs when the block ends, on the normal path and on a throw. A finally that only calls close is the older spelling of the same idea. An unclosed reader holds a file handle. A service that opens one per request and forgets close eventually fails. The sample's block is small and still uses the form, so the habit is visible.
:::

:::qa
Why does main throw Exception?
---
writeString, readString, and newBufferedReader throw the checked IOException. Something must catch it or declare it. The sample declares throws Exception on main so the chapter can focus on the path and the lines. A service would catch, log, and decide whether to retry. Swallowing the exception with an empty catch would hide a missing file. The exceptions chapter already covered that mistake.
:::

:::qa
Why is the path relative?
---
Path.of("note.txt") is resolved against the working directory. Each program on this site runs in its own temp directory, so the file appears there and disappears with it. An absolute path such as a home folder would fail on the build machine, where that folder does not exist. Relative names also keep the sample direct. The path is a name you chose, not a machine you happen to be logged into.
:::
