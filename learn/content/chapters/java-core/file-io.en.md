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

A system like Zerodha could write a trade note to a file this way: a path for the name, then bytes for the text. The samples are lessons about `java.nio.file`. They are not Zerodha's private file layout, log format, or error policy.

## 1. Path and Files

:::company
name: Zerodha
hi: Ek system jaise Zerodha trade note ka path alag rakhe aur bytes tab likhe jab save sach mein ho. Yeh Zerodha ka private file layout nahi hai.
en: A system like Zerodha could keep a trade-note path separate from the bytes and write those bytes only when the save succeeds. This is not Zerodha's private file layout.
:::

:::steps
title: Path then bytes
subtitle: Like Zerodha keeping a trade-note path apart from the bytes
nodes: Path | Write | Bytes
captions: note.txt | save | text on disk
pill: ok | path is not the file
step: 1. Make the name | Path.of does not create the file itself | focus: 0
step: 2. Write the bytes | The note is on disk only after a successful write | focus: 1
step: 3. Bytes | This node is Bytes. Its role in the picture is text on disk. | focus: 2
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

A system like Zerodha could keep a trade-note path as a `Path` and write the bytes only when the save succeeds. The name `note.txt` in the sample is a lesson name. It is not a Zerodha file path.

## 2. Write and read

:::company
name: Zerodha
hi: Ek system jaise Zerodha chhota trade note writeString se likhe aur wahi text readString se wapas padhe. Yeh Zerodha ka private log format nahi hai.
en: A system like Zerodha could write a short trade note with writeString and read the same text back with readString. This is not Zerodha's private log format.
:::

:::steps
title: Save a trade note
subtitle: Like Zerodha writing a note into a file
nodes: Note | File | Read
captions: two lines | note.txt | same text
pill: ok | written
step: 1. Write the note | The two lines go to disk | focus: 0
step: 2. Read it back | The screen shows the same text and exists is true | focus: 2
step: 3. File | This node is File. Its role in the picture is note.txt. | focus: 1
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

A system like Zerodha could write a short trade note with `writeString` and read it back with `readString`. The two words in the sample are a revision note. They are not a Zerodha trade record.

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
name: Zerodha
hi: Ek system jaise Zerodha missing trade note pe exists se false dekhe aur IOException ko chhupaye nahi. Yeh Zerodha ka private error policy nahi hai.
en: A system like Zerodha could treat a missing trade note as exists false and still surface an IOException instead of hiding it. This is not Zerodha's private error policy.
:::

:::steps
title: Missing note
subtitle: Like Zerodha treating a missing note as false
nodes: Name | Exists | Result
captions: never written | check | false
pill: warn | file missing
step: 1. Ask about the name | A path can exist without a file | focus: 0
step: 2. The answer is false | exists does not throw for a missing file | focus: 1
step: 3. Result | This node is Result. Its role in the picture is false. | focus: 2
:::

### 3.1 exists

:::steps
title: exists
subtitle: Like a worked trace of exists
nodes: Files.exists(path) | no-such-note.txt | false | main
captions: start | check | result | edge
pill: ok | trace
step: 1. Files.exists(path) | asks whether this path is an existing file right now. | focus: 0
step: 2. no-such-note.txt | This program never wrote . | focus: 1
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

A system like Zerodha could ask `exists` about a trade note that was never written and get `false`, without treating that as a crash. The name in the sample is a lesson name. It is not a Zerodha filename.

### 3.2 Do not hide IOException

:::steps
title: Do not hide IOException
subtitle: Like a worked trace of Do not hide IOException
nodes: writeString | readString | IOException | catch
captions: start | check | result | edge
pill: ok | trace
step: 1. writeString | The disk can be full, a folder can refuse permission, the path can be a directory instead of a file, or the file can disappear in the middle. | focus: 0
step: 2. readString | Do not drop it into an empty . | focus: 1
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
Start from `Path.of("note.txt")`. It is only an object that holds the relative name. Relative means the name is joined to the current working directory. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

2. How does `writeString` keep new text when an old file is already there? What does the trailing newline in the string do in the output?

:::answer
Start from `writeString`. `Files.writeString(path, "java\nsql\n")` writes the whole string to disk. If the file already exists, it removes the old text and keeps this new text. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

3. Why do `print(text)` and `println(text)` give different screens for this note? Does `true` get written inside the file, or on the screen?

:::answer
Start from `print(text)`, `println(text)`, `true`. Use a read, when you need the text and the file must exist. The missing-file program asks only the first question. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

4. Why does `writeString` not ask you for a reader, and why does `BufferedReader` ask for `try-with-resources`?

:::answer
Start from `writeString`, `BufferedReader`, `try-with-resources`. When you want to read line by line, you ask for a `BufferedReader`. `Files.newBufferedReader(path)` returns a reader. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

5. Why does `MissingFile` not throw? What will `readString` do on that same missing path?

:::answer
Start from `MissingFile`, `readString`. `Files.exists(path)` asks whether this path is an existing file right now. This program never wrote `no-such-note.txt`. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

6. How does an empty `catch` turn a note save into a lie? Why is `throws Exception` fine on a lesson `main`, and why does a service method need more care?

:::answer
Start from `catch`, `throws Exception`, `main`. Every checked exception can hide in it, not only `IOException`. On a small `main` that is fine, because the whole program is that method. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

## Assignment

Write a short note, two lines, with the names of two topics of your own. Give a relative name with `Path.of`, write it with `writeString`, read it with `readString`, and send that same text to the screen with `print` so an extra blank line does not appear. After that, print `exists`. You may keep `throws Exception` on `main`. Look for the file in the folder from which the `java` command ran. Run it a second time and see that the text is overwritten, while the screen stays the same.

In a second file, pick a name you did not create. Print only `exists`. You should see `false`. Call `readString` on that missing name only when you want to see the exception. Do not leave that call in the final assignment file if you want the line that says `false`. Try `try-with-resources` in a separate trial: read one line with `readLine` and keep the reader in the `try` parentheses. Do not keep a trial that changes the output in the final file until you have written the expected lines yourself.

Do not write an empty `catch`. If you write a `catch`, at least print the exception's message. Bonus: in a comment, write one line about what you would show the user in a service when the disk cannot save the note. `java.util.Date` does not belong here. Keep the path and the bytes apart.

A system like Zerodha could save a trade note with this same shape. Your assignment uses your own two topic names. It does not invent a Zerodha file.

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

A lesson `main` may keep `throws Exception`. On failure the stack is shown, not hidden. A real app should not put that wide `throws` on every method. Catch `IOException` where you answer the user, or tell the truth with `throws IOException`. Hiding is different from declaring. A system like Zerodha could surface that failure instead of pretending a trade note was saved.
:::
