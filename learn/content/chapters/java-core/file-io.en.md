---
title: File I/O
slug: file-io
section: java-core
description: Path names a file. Files.writeString and Files.readString move the whole text. A BufferedReader reads one line at a time and try-with-resources closes it.
tags: [path, files, bufferedreader]
template: concept
---

## Why it matters

A note that lives only in a variable dies when the program ends. A gate log has to sit on disk so the next run can read it. `java.nio.file` is the modern way: a `Path` names the file, and `Files` reads and writes it. Interviewers want `Path` and `Files`, not a hand-built `FileInputStream` for a short text file, and they want the reader closed. Where you'll see this in a real job: a one-line slip written to `note.txt`, then two student names read back one line at a time.

## Definition

A `Path` is a name for a file or a directory. It is not the file's bytes. `Files.writeString` and `Files.readString` copy a whole small text in one call. `Files.newBufferedReader` opens a `BufferedReader` that returns one line per `readLine`. The reader goes in try-with-resources so `close` runs when the block ends.

Think of a labelled folder in the mess office. The label is the `Path`. The paper inside is the text. You either replace the whole sheet, or you read the names line by line. You put the folder back when you are done. The label is not the paper.

Tiny example: write `hello` to `note.txt` and read it back. The print is `hello`.

## How it works

### A path and the whole text

`Path.of("note.txt")` is a path relative to the working directory. The site runs each program in its own temp directory, so this file is created there and does not touch your project. `Files.writeString(note, "hello")` creates the file if it is missing and replaces the contents if it exists. `Files.readString(note)` returns the whole text. Printing it prints `hello`. There is no extra newline in that string, so the line you see is exactly the word you wrote.

These methods throw `IOException`, which is checked. `main` declares `throws Exception`. That is allowed here because the sample's job is the file, not a new catch. A real gate service would catch and record the failure. The exceptions chapter already taught `throw`, `throws`, and try-with-resources.

`Path` is not `java.io.File`. `File` is the older type. New code uses `Path`. A path can be absolute, but this sample stays relative so the temp directory is the only place that changes. Do not hard-code a machine-specific folder in a program whose output must match.

### One line at a time

`Files.writeString` with `"Meera\nRahul\n"` stores two lines. `Files.newBufferedReader(note)` opens a reader for that path. Inside `try (BufferedReader reader = ...)`, `readLine` returns the text of one line without the newline. The first call is Meera. The second is Rahul. A third call would return null, which means no more lines. The sample stops at two, so it does not print null.

The try-with-resources form is the one from the exceptions chapter. When the block ends, `close` runs. You do not write a `finally` that only closes. `BufferedReader` implements `AutoCloseable`. Closing also closes the file channel under it. Leaving a reader open in a loop that runs all day is how a service runs out of handles.

`readLine` is not `Files.readString`. The whole-string call is right for a short note. The reader is right when the file may be long or you want to stop after a few lines. `Files.lines` returns a stream of lines. Streams already have a chapter. This chapter uses the reader so the close is visible in the code you read.

Do not read and write the same path in a way that depends on a half-written line. This sample writes first, then reads. The write method returns when the bytes are handed to the file. For a teaching program that is enough. A production log would also think about flush and about two processes writing at once. That is beyond this chapter.

| | Path | writeString / readString | BufferedReader |
| --- | --- | --- | --- |
| What it is | A file name | The whole text in one call | One line per readLine |
| Syntax | `Path.of("note.txt")` | `Files.writeString(note, "hello")` | `try (BufferedReader reader = Files.newBufferedReader(note))` |
| When to use | Every file operation | A short note | A list of names, a long log |
| Performance or memory | Tiny, just the name | The whole file in one string | A buffer, one line at a time |
| Common pitfall | Thinking the Path holds the bytes | Using it for a huge log | Forgetting to close, or printing the null after the last line |

Which one should you pick? Name the file with `Path`. A short slip is `writeString` and `readString`. A line-oriented list is a `BufferedReader` in try-with-resources.

The charset defaults to UTF-8 for these `Files` methods. The sample is plain English names, so the bytes and the text match. You do not pass a charset until you must read a file that is not UTF-8.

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

`note.txt` and `lines.txt` are different names, each in the temp directory of its own program. `writeString` replaces the file. `readString` returns `hello` with no added newline. In the second program the two `\n` characters split the text into lines, and `readLine` strips them. The try block closes the reader even though nothing throws. `main` throws `Exception` so the checked `IOException` has a place to go.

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
Path.of builds a name. It does not open the file and it does not hold the bytes. Files.writeString and Files.readString are the calls that touch the disk. A path can point at a file that does not exist yet. writeString creates it. readString on a missing file throws NoSuchElementException? No: it throws IOException, specifically NoSuchFileException, which is an IOException. The sample writes first, so the read finds the text.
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
Path.of("note.txt") is resolved against the working directory. Each program on this site runs in its own temp directory, so the file appears there and disappears with it. An absolute path such as a home folder would fail on the build machine, where that folder does not exist. Relative names also keep the sample honest: the path is a name you chose, not a machine you happen to be logged into.
:::
