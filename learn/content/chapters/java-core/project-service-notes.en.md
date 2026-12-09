---
title: "Project: Service notes"
slug: project-service-notes
section: java-core
description: A record is written to a file and read back. Two threads add to one locked counter, and the print waits until both have finished.
tags: [project, records, files, threads]
template: concept
---

## Why it matters

A service note is a value, a file, and a count that more than one thread may update. Each of those had a chapter. This project puts them in one place without a race and without a path that only exists on one laptop. Interviewers want the record's `toString`, the round trip through `Files`, and `synchronized` plus `join` before the total. Where you'll see this in a real job: Meera's note of 40 is stored and printed, and two adds finish at 2.

## Definition

A service note is a record with a name and a fee. The program writes the name to a file and reads it back, then prints the record. A desk counts notes with a synchronized method. Two threads call that method, both are joined, and the total is printed once.

Think of the mess counter's book and the tally beside it. The book keeps Meera's line. The tally moves only when one person holds the pencil. You read the tally after both people have put the pencil down.

Tiny example: the file prints Meera, and the record prints `Note[name=Meera, fee=40]`.

## How it works

### The note and the file

`record Note(String name, int fee)` is the carrier from the records chapter. `new Note("Meera", 40)` stores both components. `name()` is Meera. `toString` is `Note[name=Meera, fee=40]`. There is no setter. A different fee would be a new record.

`Files.writeString` stores `note.name()` plus a newline at `Path.of("notes.txt")`. `Files.readString` returns that text, including the newline. `System.out.print` writes it, so the line is Meera and the cursor is on the next line. `System.out.println(note)` then prints the record's text. The two lines are the name from disk and the record from memory. They agree because the file was filled from `name()`.

The path is relative. The run's temp directory holds the file. `main` throws `Exception` because the file methods throw the checked `IOException`. The reader is not needed here. The note is one short string, which is the `readString` case from the file chapter. A long log would use a `BufferedReader`. This note is one line.

### The locked tally

`Desk.add` does `total = total + 1` inside `synchronized`. Two threads are `new Thread(desk::add)`. The method reference is the bound form. Both threads share one desk, so they share one lock. `start` schedules them. `join` on each waits until that `add` has returned. The print is after both joins, so it is 2. Without `synchronized`, both threads can read 0 and both can write 1. Without `join`, the print can run before either add. The sample uses both.

This is not a pool. The concurrency chapter's pool returns a `Future`. Here each thread is the add itself, and the result is the field, read once on main. A `ConcurrentHashMap` is the wrong tool for a single integer. The lock around the increment is the tool from the multithreading chapter.

The two programs are separate. The file program does not start a thread. The tally program does not touch the disk. A real service would do both in one process. Splitting them keeps each output stable: no interleaving of "Meera" with the count. The final line of the tally is a single number.

`final` on the note's components is the record's rule, not `finally`, and not `finalize`. Nothing in this project calls `finalize`. The file is closed by `writeString` and `readString` themselves. There is no reader left open.

| | record | file | synchronized desk |
| --- | --- | --- | --- |
| What it is | Name and fee, immutable | The name on disk | A counter two threads update |
| Syntax | `record Note(String name, int fee)` | `Files.writeString` and `readString` | `synchronized void add()` |
| When to use | The note you print and compare | The line that must survive the method | Two adds that must both count |
| Performance or memory | One small object | The bytes of one line | One lock, the desk |
| Common pitfall | Looking for a setter | An absolute path | Printing the total before join |

Which piece should you reach for? The shape of the note is the record. The durable line is the file. The shared tally is the synchronized method, and the print waits on `join`. A sealed pass or a text-block query is not required to store one name. Those tools stay available. This project uses the three that the note actually needs.

The record's `equals` would treat two `Note("Meera", 40)` values as equal. The sample prints `toString` instead, which is stable and shows both components. It does not print a map.

## Example

The file and the record, then the tally. Guess the lines.

```java ServiceNotes.java run
import java.nio.file.Files;
import java.nio.file.Path;

public class ServiceNotes {
    public static void main(String[] args) throws Exception {
        // the name goes to disk, the record stays in memory
        Note note = new Note("Meera", 40);
        Path path = Path.of("notes.txt");
        Files.writeString(path, note.name() + "\n");
        System.out.print(Files.readString(path));
        System.out.println(note);
    }
}

record Note(String name, int fee) {}
```

**Expected output**

```output
Meera
Note[name=Meera, fee=40]
```

```java NoteCount.java run
public class NoteCount {
    public static void main(String[] args) throws Exception {
        // both adds finish before the print
        Desk desk = new Desk();
        Thread a = new Thread(desk::add);
        Thread b = new Thread(desk::add);
        a.start();
        b.start();
        a.join();
        b.join();
        System.out.println(desk.total());
    }
}

class Desk {
    private int total;
    synchronized void add() { total = total + 1; }
    int total() { return total; }
}
```

**Expected output**

```output
2
```

`writeString` stores Meera and a newline. `readString` returns that text. `print` shows Meera and stays on the next line because the newline was in the file. `println(note)` shows the record text, with the fee still 40. The tally starts at 0. Each `add` contributes one under the desk's lock. Both joins complete, then the print is 2.

Try it yourself. Two threads call `synchronized add` on one desk, then both are joined. What is `total()`?

:::answer
2. Each add increases the field by one, and the lock stops the two updates from collapsing into a single write. join waits so the print cannot run early. A desk without synchronized can lose a count. This one does not. The file program is separate and does not change this number.
:::

## Common mistakes

- A setter on the note. Construct a new record.
- Printing the total before `join`.
- Sharing an `int` with no `synchronized`.
- An absolute path for `notes.txt`.
- Expecting `readString` to strip the newline you wrote. `print` keeps it.
- Calling `finalize` to close the file. The `Files` methods finish the write.

## Summary

- **Record.** `Note[name=Meera, fee=40]` is the printed value. `name()` is Meera.
- **File.** The disk line is Meera. `readString` brings it back.
- **Lock.** `add` is synchronized on the one desk both threads share.
- **Join.** Both threads finish before the print. The total is 2.
- **Split.** The file program and the tally program each have a stable output.

That is the end of the Java Core track: the note, the file, and the count, each using a tool from an earlier chapter.

## Practice

1. `new Note("Meera", 40)` is written as the name plus a newline, read back with `readString`, and printed with `print`, then the record is printed. What are the two lines?

:::answer
Meera, then Note[name=Meera, fee=40]. writeString stores the name and a newline. print writes that text, so the newline ends the first line. println on the record uses the generated toString, which includes the fee. There is no setter. The path is notes.txt in the working directory.
:::

2. Two threads call `desk::add`, both are started and joined, and `total()` is printed. What is the number, and why is the method synchronized?

:::answer
2. Each call adds one. synchronized holds the desk lock for the whole increment so the two reads and writes cannot collapse. join on both threads runs before the print, so the number is not a race. Without the lock the total can be 1. Without join it can be printed too early.
:::

## Interview Q&A

:::qa
Why is the note a record?
---
It carries a name and a fee and does not need setters. The compiler writes the constructor, name(), fee(), equals, hashCode, and toString. The printed form Note[name=Meera, fee=40] is that toString, so a test can lock it. A bean with setFee could change a note that had already been written to disk and leave memory and the file disagreeing. A new fee is a new Note. The file stores the name, which is the part the next read needs as a line.
:::

:::qa
What does the file prove?
---
That the name survived a write and a read. readString returns the characters writeString stored, including the newline. print shows Meera. The record print shows the in-memory value, fee included. The path is relative, so the temp directory of the run holds the file. An absolute path would fail on a machine that does not have that folder. The note is short, so readString is the right call. A long log would use a BufferedReader and try-with-resources.
:::

:::qa
Why are the threads joined before the print?
---
start returns when the thread is scheduled, not when add has finished. A print on main without join can see 0 or 1. join blocks until that thread's run returns. Two joins, then one println, make 2 a fact. The same wait was used for the gate counter. The method reference desk::add selects the synchronized method. The reference does not take the lock. The method does.
:::

:::qa
Why synchronized and not a ConcurrentHashMap?
---
The shared state is one integer, not a set of keys. ConcurrentHashMap is for concurrent puts of entries, which the concurrency chapter used for bus and lab fees. An increment of one field is a read and a write that must happen together. synchronized on add is that pair. A map would still need a decision about the key, and printing the map would bring back the order problem. The print here is one number.
:::

:::qa
What did this project refuse to mix into one output?
---
The file lines and the thread tally. Two threads printing Meera while main prints the count would interleave in an order a test cannot lock. One program writes and reads the note on main. The other starts two threads, joins them, and prints 2. A production service can do both, and it would still join or otherwise wait before it published the total. finalize is not used to close anything. final on the record components is the immutability rule, and finally is not required because the Files methods complete the I/O.
:::
