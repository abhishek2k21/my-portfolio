---
title: File IO
slug: file-io
section: java-core
description: Path and Files, writing a small text file, and a missing file check.
tags: [files, nio, io]
---

## Introduction

A short revision note should stay on disk. Two lines: `java` and `sql`. After the program stops, that text should still be in a file. Until now the programs only wrote to the screen. A file means bytes at some path. The path is the name you will use later when you look for those bytes. Having the name does not create the bytes by itself.

This chapter asks three questions. How are `Path` and `Files` different from the older file handle? How do you write and read a small file with `writeString` and `readString`? Why does a missing file make `exists` return false, and why is it a bad idea to hide `IOException`?

There are two programs. The first writes `note.txt`, reads that same text back to the screen, and prints `true` because the file now exists. The second looks at a name that nobody wrote, and prints `false`. `main` in the first file says `throws Exception`. That is fine for a lesson. A real app catches the exception and says the note was not saved.

Exports, logs, and config files in a backend come from this same area. A small file works with the direct methods. A large file has to be read line by line, and an open reader has to be closed. Both habits are here: first the small file, then the rule for closing.

Zerodha writes a trade note to a file this way: a path for the name, then bytes for the text. The samples are lessons about `java.nio.file`. They are not Zerodha's private file layout, log format, or error policy.

## 1. Path and Files

:::company
name: Swiggy
hi: Swiggy yeh khule mein karta hai: customer khana order karta hai, restaurant accept karta hai, aur delivery partner wahi order le jaata hai. Diagram yahi dikhata hai: trade note ka path alag rakhe aur bytes tab likhe jab save sach mein ho.
en: Swiggy keeps a trade-note path separate from the bytes and write those bytes only when the save succeeds. In public, a customer places a food order, the restaurant accepts it, and a delivery partner carries that order.
:::

:::steps
title: Path then bytes
subtitle: Like Swiggy keeping a trade-note path apart from the bytes
nodes: Path | Write | Bytes
captions: note.txt | save | text on disk
pill: ok | path is not the file
step: 1. Make the name | Path.of does not create the file itself | focus: 0
step: 2. Write the bytes | The note is on disk only after a successful write | focus: 1
step: 3. Bytes | In "Path then bytes", Bytes is the last stop, after Write. The note "text on disk" is what you check on this stop: Bytes means text on disk at this moment. | focus: 2
:::

### 1.1 Modern NIO.2

:::steps
title: Modern NIO.2
subtitle: Like a worked trace of Modern NIO.2
nodes: java.nio.file | Path | Files | java.io.File
captions: start | check | result | edge
pill: ok | trace
step: 1. java.nio.file | The package is called NIO.2. | focus: 0
step: 2. Path | holds the static methods that work on that location: write, read, and ask whether it is there. | focus: 1
step: 3. Files | The old is still in the language. | focus: 2
step: 4. java.io.File | Old code will keep meeting it. | focus: 3
:::

The package `java.nio.file` is called NIO.2. `Path` is a location. `Files` holds the static methods that work on that location: write, read, and ask whether it is there. The old `java.io.File` is still in the language. Old code will keep meeting it. Write new code with `Path` and `Files`. `File` mixed the name and many operations into one type. The newer design keeps the name on `Path` and the work on `Files`.

`Path.of("note.txt")` builds a path. That call does not create a file. That call writes nothing to disk. It is only an object that holds the relative name. Relative means the name is joined to the current working directory. That directory is the folder from which you run `java NoteFile`. The file is not guaranteed to appear in the folder that holds the source. If you run the command from home, `note.txt` is created in home. Run it from the folder where you want to see the file.

Methods on `Files` often throw `IOException`. That is a checked exception. The compiler tells you to catch it, or to pass it on with `throws`. `main` in `NoteFile` says `throws Exception`. `Exception` covers that `IOException`. For a small file this is fine. If the program fails, the stack appears in the terminal. A real app does not carry this `throws` all the way to the user. That discussion is in section 3.

There are two imports: `java.nio.file.Files` and `java.nio.file.Path`. The full names would also compile. The import keeps the file readable. `FileReader` from `java.io` is not used in the running program of this chapter. A reader appears when you need to read line by line, and the closing rule comes with it.

### 1.2 A path is not the bytes

A path is an address. The text inside that address is not there automatically. `Path.of("no-such-note.txt")` is a perfectly valid path. The path object is created even when no file has that name. Bytes arrive when someone calls `writeString` or some other write. Bytes are absent until the write succeeds. `exists` asks a question about the address: is there a file there right now? It does not fetch the bytes.

`readString` turns the bytes into a `String`. If the file is missing, this method throws `NoSuchFileException`, which sits in the `IOException` family. So "make a path, then read" is not enough. A path can always be built. A read works only when the file exists, or when you handle the exception.

Those are two separate questions. Does the name exist on disk? Use `exists` for that. What is the text inside? Use a read, when you need the text and the file must exist. The missing-file program asks only the first question. The note program writes, then reads, then asks the first question. After the write, the answer is `true`.

The encoding for `writeString` and `readString` is UTF-8, unless you pass a different charset. `java` and `sql` are ASCII, and UTF-8 keeps them as they are. Letters outside ASCII will stay correct on this same encoding later. Right now there are two English words. Do not give the two methods different charsets, or the text can come back damaged. The sample stays on the default, UTF-8 on both sides.

Zerodha keeps a trade-note path as a `Path` and write the bytes only when the save succeeds. The name `note.txt` in the sample is a lesson name. It is not a Zerodha file path.

## 2. Write and read

:::company
name: Netflix
hi: Netflix yeh khule mein karta hai: viewer play dabata hai aur woh title stream hona shuru hota hai. Diagram yahi dikhata hai: chhota trade note writeString se likhe aur wahi text readString se wapas padhe.
en: Netflix writes a short trade note with writeString and read the same text back with readString. In public, a viewer presses play and that title starts streaming.
:::

:::steps
title: Save a trade note
subtitle: Like Netflix writing a note into a file
nodes: Note | File | Read
captions: two lines | note.txt | same text
pill: ok | written
step: 1. Write the note | The two lines go to disk | focus: 0
step: 3. Read it back | The screen shows the same text and exists is true | focus: 2
step: 2. File | In "Save a trade note", File sits between Note and Read. The note "note.txt" is what you check on this stop: File means note.txt at this moment. | focus: 1
:::

### 2.1 writeString and readString

:::steps
title: writeString and readString
subtitle: Like a worked trace of writeString and readString
nodes: Files.writeString(path, "jav | \n | java | sql
captions: start | check | result | edge
pill: ok | trace
step: 1. Files.writeString(path, "jav | writes the whole string to disk. | focus: 0
step: 2. \n | If the file is missing, it creates it. | focus: 1
step: 3. java | If the file already exists, it removes the old text and keeps this new text. | focus: 2
step: 4. sql | There are two lines inside because is a newline. | focus: 3
:::

`Files.writeString(path, "java\nsql\n")` writes the whole string to disk. If the file is missing, it creates it. If the file already exists, it removes the old text and keeps this new text. There are two lines inside because `\n` is a newline. First `java`, then the line ends, then `sql`, then the line ends. The trailing newline is part of the string.

`Files.readString(path)` brings those same characters back as a `String`, including the trailing newline. This method is for a small file. The whole file comes into memory. A two-line revision note is fine. Do not read a large log, a hundred megabytes, this way. That needs a line loop, with a reader. The note here is small, so one string is enough.

`System.out.print(text)` does not add an extra newline. `println` does. The text already ends with a newline, so the cursor is on the next line after `sql`. Then `println(Files.exists(path))` writes `true` on that line. If you used `println(text)`, the newline already in the text plus the extra newline from `println` would leave a blank line, and `true` would come after that. The sample uses `print` so that `true` sits on the line right after `sql`.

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

On the screen the first line is `java`, the second is `sql`, and the third is `true`. `true` is not part of the file's text. It is the answer from `exists`, after the write. On disk, `note.txt` holds only `java`, a newline, `sql`, and a newline. The file appears in the folder from which you ran `java NoteFile`. Run it again and the same text is overwritten. The output is the same three lines again.

```bash
javac NoteFile.java
java NoteFile
```

After the experiment you can delete `note.txt`. The program does not delete it. Deleting is a separate call, and it is not part of this lesson's output.

Zerodha writes a short trade note with `writeString` and read it back with `readString`. The two words in the sample are a revision note. They are not a Zerodha trade record.

### 2.2 try-with-resources for a Reader

`writeString` and `readString` open the file, do the work, and close it before they return. You never hold the reader. That is why you do not see `close` on these two calls. It happens inside the method.

When you want to read line by line, you ask for a `BufferedReader`. `Files.newBufferedReader(path)` returns a reader. It keeps the file open until `close`. If you forget, the file can stay locked, and another program may be unable to overwrite it. If an exception happens in the middle, `close` still has to run. `try-with-resources` does that. You write the resource in the parentheses of `try`. When the block ends, or when an exception leaves, `close` runs.

This is the shape. It is not a running program. It is the form you use when you need to read one line.

```text
try (BufferedReader reader = Files.newBufferedReader(path)) {
    String line = reader.readLine();
}
```

`readLine` returns one line, with the trailing newline removed. When there is no further line, it returns `null`. A loop for the whole file runs until `null` arrives. The sample does not run that loop, because `readString` brings both lines at once. When the note is large, use a reader and this `try`. Opening a reader without the parentheses and leaving `close` on the last line is weak. If an exception leaves before that last line, `close` never runs. `try-with-resources` reduces that mistake through the structure the compiler sees.

The parentheses of `try` can hold several resources, separated by semicolons. Closing happens in reverse order: the last one opened is the first one closed. One reader is enough for this note. Remember that anything `Closeable` should be opened in this form when you hold it yourself. `writeString` opens and closes for you, so `try` does not appear in `NoteFile`.

## 3. Missing files

:::company
name: IRCTC
hi: IRCTC yeh khule mein karta hai: passenger train book karta hai aur site us booking ka PNR dikhati hai. Diagram yahi dikhata hai: missing trade note pe exists se false dekhe aur IOException ko chhupaye nahi.
en: IRCTC treats a missing trade note as exists false and still surface an IOException instead of hiding it. In public, a passenger books a train and the site shows that booking's PNR.
:::

:::steps
title: Missing note
subtitle: Like IRCTC treating a missing note as false
nodes: Name | Exists | Result
captions: never written | check | false
pill: warn | file missing
step: 1. Ask about the name | A path can exist without a file | focus: 0
step: 2. The answer is false | exists does not throw for a missing file | focus: 1
step: 3. Result | In "Missing note", Result is the last stop, after Exists. The note "false" is what you check on this stop: Result means false at this moment. | focus: 2
:::

### 3.1 exists

:::steps
title: exists
subtitle: Like a worked trace of exists
nodes: Files.exists(path) | no-such-note.txt | false | main
captions: start | check | result | edge
pill: ok | trace
step: 1. Files.exists(path) | asks whether this path is an existing file right now. | focus: 0
step: 2. no-such-note.txt | This program never wrote no-such-note.txt. | focus: 1
step: 3. false | This method treats missing as a normal answer, not as an error. | focus: 2
step: 4. main | does not throw a checked exception for a missing file. | focus: 3
:::

`Files.exists(path)` asks whether this path is an existing file right now. This program never wrote `no-such-note.txt`. The answer is `false`. No exception is thrown. This method treats missing as a normal answer, not as an error. That is why `main` in `MissingFile` has no `throws`. `exists` does not throw a checked exception for a missing file.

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

Calling `readString` immediately after `exists` leaves a race. If someone deletes the file in between, the read still fails. In a small script that is a distant concern. Even so, do not treat `exists` as "reading is now certainly safe". `exists` means: at this moment the name is present. The read is a separate call. If you only need a check, such as an optional config, `exists` is the right question. If you must have the text, read it and handle a missing file through the exception.

In `NoteFile`, `exists` is `true` after the write because the write already happened on that path. `MissingFile` never writes. That is the difference between the two programs.

Zerodha asks `exists` about a trade note that was never written and get `false`, without treating that as a crash. The name in the sample is a lesson name. It is not a Zerodha filename.

### 3.2 Do not hide IOException

:::steps
title: Do not hide IOException
subtitle: Like a worked trace of Do not hide IOException
nodes: writeString | readString | IOException | catch
captions: start | check | result | edge
pill: ok | trace
step: 1. writeString | The disk can be full, a folder can refuse permission, the path can be a directory instead of a file, or the file can disappear in the middle. | focus: 0
step: 2. readString | Do not drop it into an empty catch. | focus: 1
step: 3. IOException | An empty catch means: we saw the error and stayed quiet. | focus: 2
step: 4. catch | The caller thinks the note was saved. | focus: 3
:::

`writeString` and `readString` can fail. The disk can be full, a folder can refuse permission, the path can be a directory instead of a file, or the file can disappear in the middle. Then `IOException` arrives. Do not drop it into an empty `catch`. An empty catch means: we saw the error and stayed quiet. The caller thinks the note was saved. Nothing is on disk. That bug stays quiet and grows later.

The lesson's `main` keeps `throws Exception`. The compiler is satisfied, and if the program fails the JVM prints a stack trace. You are learning, and the stack shows you the line. This is not the shape of a real app. A real app catches `IOException`, writes the reason in a log, and tells the user the note was not saved. A success message is printed only after write has returned, with no exception. The body of `catch` should do work: a log, a message, or a further throw. An empty block is not work.

`throws Exception` is a very wide net. Every checked exception can hide in it, not only `IOException`. On a small `main` that is fine, because the whole program is that method. Do not leave `throws Exception` on a service method. There, `throws IOException` tells the truth more clearly, or the `catch` sits in the place where you answer the user. The sample shows the first path: declare it, do not hide it.

> Remember: a Path is only an address, and the bytes come from a write. Do not hide IOException in an empty catch. A lesson main may declare throws. A real app catches the error and reports it.

Permission and missing are different. On a missing file, `exists` can return false. On a permission problem, a read can throw even when the name exists. Do not settle both with one `if`. If `exists` is false, the file was not created. If an exception arrives, the work stopped halfway. Show that.

## Summary

- **1. Path and Files.** The package `java.nio.file` is called NIO.2.
- **2. Write and read.** `Files.writeString(path, "java\nsql\n")` writes the whole string to disk.
- **3. Missing files.** `Files.exists(path)` asks whether this path is an existing file right now.
- a Path is only an address, and the bytes come from a write. Do not hide IOException in an empty catch. A lesson main may declare throws. A real app catches the error and reports it.
- Read the trace again, including the empty input and the one-item case.
## Practice Questions

1. When does `Path.of("note.txt")` create a file, and when does it not? What does the working directory mean?

:::answer
**Answer:** `Path.of("note.txt")` does not create a file. It builds a `Path` that stores the name. Bytes appear only when something writes them, such as `Files.writeString`. The working directory is the folder the JVM was started in. A relative path is resolved from that folder.

A `Path` is an address. `Files.exists` asks whether a file sits at that address right now.

Walk the prints. `Path.of("scratch-note.txt")` stores a relative name and writes nothing. The first line is `false` from `exists`. The second line is `false` from `isAbsolute()`, so the name hangs off the working directory rather than a root. The third line is the file name `scratch-note.txt`. `writeString` then stores `hi` and a newline, and the fourth line is `true`.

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

**Edges:** Before the write, the path is a name with no bytes. One `writeString` creates one file. This call does not pass a `null` name; `Path.of` needs a real string. The limit of `exists` is the next instant: a later `readString` can still fail if something deletes the file in between.
:::

2. How does `writeString` keep new text when an old file is already there? What does the trailing newline in the string do in the output?

:::answer
**Answer:** `writeString` keeps the new text by replacing the whole file. The previous bytes are discarded, not appended. The trailing newline inside `"java\nsql\n"` is a real character, so the next print starts on the following line instead of sticking to `sql`.

Overwrite means the new string becomes the entire contents.

Walk the prints. The first `writeString` stores `old` plus a newline. The second `writeString` stores `java`, a newline, `sql`, and a newline. `readString` returns that second string only. `print` writes it, and because it already ends with a newline, `END` lands on its own line. The screen is `java`, then `sql`, then `END`. The file does not contain `END`.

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

**Edges:** A missing file is created by the first write. One existing file is replaced, not extended. An empty-string write would leave an empty file, and `END` would sit on the first line. The limit is that trailing newline: remove it and `END` would be glued to `sql`.
:::

3. Why do `print(text)` and `println(text)` give different screens for this note? Does `true` get written inside the file, or on the screen?

:::answer
**Answer:** `print(text)` writes the characters and stops. `println(text)` writes those same characters and then one extra newline. This note already ends with a newline, so `println` produces a blank line. `true` is the screen answer from `Files.exists`. It is not a character stored in the file.

`text` is the string read back from disk: `java`, newline, `sql`, newline.

Walk the prints. `print(text)` writes `java`, a newline, `sql`, and a newline, so the cursor is already on the next line when `println("MARKER")` writes the first `MARKER`. `println(text)` writes the note again and then another newline, so a blank line appears before the second `MARKER`. `exists` prints `true` because the write has happened. `contains("true")` prints `false` because the file bytes are only the note.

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

**Edges:** One trailing newline in the file is enough to put `MARKER` on its own line after `print`. An empty file would show no note lines and, after a write of `""`, `exists` would still be `true`. The word `true` on the screen is not file content. The limit is `println` on a string that already ends in a newline: you get a blank line.
:::

4. Why does `writeString` not ask you for a reader, and why does `BufferedReader` ask for `try-with-resources`?

:::answer
**Answer:** `writeString` does not ask you for a reader because it opens the file, writes, and closes before it returns. A `BufferedReader` from `newBufferedReader` stays open until `close`, so it belongs in `try-with-resources`. That form calls `close` when the block ends and also when an exception leaves the block.

`try-with-resources` means the resource is declared in the parentheses of `try`. `readLine` returns one line with the newline removed, or `null` when no line is left.

Walk the prints. `writeString` stores `java\nsql\n` and `main` never holds a reader for that call. Inside the `try`, the first `readLine` prints `java`, the second prints `sql`, and the third is `null`, so the third line is `true`. The reader closes as the block ends. A second file written as `""` has no line, its first `readLine` is `null`, and the last line is `true`.

```java ReaderCloseAnswer.java run
import java.io.BufferedReader;
import java.nio.file.Files;
import java.nio.file.Path;

public class ReaderCloseAnswer {
    public static void main(String[] args) throws Exception {
        Path path = Path.of("lines.txt");
        Files.writeString(path, "java\nsql\n");
        try (BufferedReader reader = Files.newBufferedReader(path)) {
            // readLine drops the newline and returns null when the file is finished
            System.out.println(reader.readLine());
            System.out.println(reader.readLine());
            System.out.println(reader.readLine() == null);
        }
        Path empty = Path.of("empty.txt");
        Files.writeString(empty, "");
        try (BufferedReader reader = Files.newBufferedReader(empty)) {
            System.out.println(reader.readLine() == null);
        }
    }
}
```

```output
java
sql
true
true
```

**Edges:** An empty file makes the first `readLine` return `null`. One line would print that line and then `null`. This run does not open a `null` reader. The limit is a bare `newBufferedReader` whose `close` sits on a later line: an exception before that line skips `close`. The `try` form does not skip it.
:::

5. Why does `MissingFile` not throw? What will `readString` do on that same missing path?

:::answer
**Answer:** `MissingFile` does not throw because `Files.exists` treats a missing path as the ordinary answer `false`. `readString` on that same path throws `NoSuchFileException`, a kind of `IOException`, because it was asked for bytes that are not there.

`exists` is a yes-or-no question. `readString` is a demand for the text. A missing name can answer "no" and still be unable to supply bytes.

Walk the prints. `Path.of("no-such-note.txt")` stores the name. This program never writes it. `exists` prints `false` and does not throw. `readString` then fails, the `NoSuchFileException` catch runs, and the second line is `NoSuchFileException`. `read-ok` is not printed.

```java MissingExistsAnswer.java run
import java.nio.file.Files;
import java.nio.file.NoSuchFileException;
import java.nio.file.Path;

public class MissingExistsAnswer {
    public static void main(String[] args) {
        Path path = Path.of("no-such-note.txt");
        // exists treats a missing name as false. readString treats it as a failure.
        System.out.println(Files.exists(path));
        try {
            Files.readString(path);
            System.out.println("read-ok");
        } catch (NoSuchFileException ex) {
            System.out.println("NoSuchFileException");
        } catch (Exception ex) {
            System.out.println(ex.getClass().getSimpleName());
        }
    }
}
```

```output
false
NoSuchFileException
```

**Edges:** A missing path is `false` for `exists`, not an exception. One created file at that name would make `exists` print `true`. A `null` path is not passed here. The limit is `readString` when the text is required: absence becomes `NoSuchFileException`, and an empty `catch` must not hide that failure.
:::

6. How does an empty `catch` turn a note save into a lie? Why is `throws Exception` fine on a lesson `main`, and why does a service method need more care?

:::answer
**Answer:** An empty `catch` turns a failed save into a lie because the word `saved` stays in place after the write threw. The caller hears success. The disk has no note. `throws Exception` is acceptable on a lesson `main` because that method is the whole program and a failure still prints a stack trace. A service method needs more care: declare `throws IOException`, or catch it where you can log the reason and tell the user the save failed.

An empty `catch` is a handler that sees the exception and does nothing with it.

Walk the prints. `createDirectory` makes `not-a-file` a folder. `writeString` on a folder throws `IOException`. The first `catch` is empty, so `status` stays `"saved"`. The first two lines are `saved` and `false`, because `isRegularFile` is false for a directory. The second attempt sets `honest` to `not-saved` inside the `catch`, and the third line tells the truth.

```java EmptyCatchAnswer.java run
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;

public class EmptyCatchAnswer {
    public static void main(String[] args) throws Exception {
        Path path = Path.of("not-a-file");
        Files.createDirectory(path);
        String status = "saved";
        try {
            Files.writeString(path, "note");
        } catch (IOException ex) {
            // Empty catch keeps the success word even though the write failed
        }
        System.out.println(status);
        System.out.println(Files.isRegularFile(path));
        String honest = "saved";
        try {
            Files.writeString(path, "note");
        } catch (IOException ex) {
            honest = "not-saved";
        }
        System.out.println(honest);
    }
}
```

```output
saved
false
not-saved
```

**Edges:** One failed write must not report success. A file that really was written can say saved. A `null` log message inside the `catch` is still a lie if the next line says saved. The limit of `throws Exception` is a service method: it hides which checked failure the caller must handle. On a lesson `main`, that wide `throws` is only a shortcut so the stack trace stays visible.
:::

## Assignment

Write a short note, two lines, with the names of two topics of your own. Give a relative name with `Path.of`, write it with `writeString`, read it with `readString`, and send that same text to the screen with `print` so an extra blank line does not appear. After that, print `exists`. You may keep `throws Exception` on `main`. Look for the file in the folder from which the `java` command ran. Run it a second time and see that the text is overwritten, while the screen stays the same.

In a second file, pick a name you did not create. Print only `exists`. You should see `false`. Call `readString` on that missing name only when you want to see the exception. Do not leave that call in the final assignment file if you want the line that says `false`. Try `try-with-resources` in a separate trial: read one line with `readLine` and keep the reader in the `try` parentheses. Do not keep a trial that changes the output in the final file until you have written the expected lines yourself.

Do not write an empty `catch`. If you write a `catch`, at least print the exception's message. Bonus: in a comment, write one line about what you would show the user in a service when the disk cannot save the note. `java.util.Date` does not belong here. Keep the path and the bytes apart.

Zerodha saves a trade note with this same shape. Your assignment uses your own two topic names. It does not invent a Zerodha file.

## Q&A

:::qa
What is the difference between a Path and the bytes of a file?
---
A `Path` is the name of a location. `Path.of("note.txt")` builds an object even when the file is not on disk. Bytes arrive when a write succeeds. `readString` turns those bytes into text. A read without a write throws on a missing file.

`exists` does not fetch bytes. It asks whether the name is present. A missing name returns `false`, not an exception. Keep the two questions apart: is the file there, and what is written inside. A path can be built before either question.
:::

:::qa
What does NIO.2 change compared with the old File?
---
New code uses `java.nio.file.Path` and `Files`. The name is separate, and the work lives in static methods on `Files`: `writeString`, `readString`, `exists`. The old `java.io.File` will show up in old code. Do not start a new note from it.

Many methods on `Files` throw `IOException`, which is checked. `NoteFile` passes it on with `throws Exception` on `main`. That is fine for a lesson. The working directory is the folder from which the program runs, not always the source folder. `note.txt` is created there.
:::

:::qa
What are writeString and readString for?
---
They are for a small whole file. `writeString` writes a string, creates the file if it is missing, and replaces the old text if it is already there. `readString` brings the whole file back as one `String`, using UTF-8. Two lines, `java` and `sql`, are a good fit.

Do not put a large log in them. The whole file comes into memory. Read a large file line by line, with a reader. `print` is used because the string already ends with a newline. `println(text)` would add an extra blank line. `true` is on the screen, not inside the file text.
:::

:::qa
Why is try-with-resources there for a Reader?
---
`writeString` and `readString` open and close by themselves. You are not left holding `close`. You hold a `BufferedReader` yourself. If you do not close it, the file can stay locked. If an exception arrives, a `close` on the last line can be skipped.

You write the reader in the parentheses of `try`. `close` runs when the block ends or when an exception leaves. `readLine` returns one line and returns `null` at the end. The running program in this chapter does not run that loop, because the note arrives whole from `readString`. When you open a reader, use this `try`.
:::

:::qa
Why does exists not throw on a missing file?
---
The job of `exists` is to say yes or no. If `no-such-note.txt` is absent, `false` is the correct answer, not an error. That is why `MissingFile` has no `throws`. `readString` on the same path throws `NoSuchFileException`, because it needs text and the text is not there.

Do not treat a read right after `exists` as guaranteed. The file can disappear in between. If you only need a check, `exists` is enough. If the text is required, read it and handle the exception in the place where you can show it. `true` for `note.txt` does not make another name `true`.
:::

:::qa
Why should IOException not go into an empty catch?
---
An empty catch sees the error and stays quiet. You might print success when the note is not on disk at all. The bug shows up later. Inside the catch, write a log, tell the user the save failed, or throw the exception onward. An empty block does none of those.

A lesson `main` may keep `throws Exception`. On failure the stack is shown, not hidden. A real app should not put that wide `throws` on every method. Catch `IOException` where you answer the user, or tell the truth with `throws IOException`. Hiding is different from declaring. Zerodha surfaces that failure instead of pretending a trade note was saved.
:::
