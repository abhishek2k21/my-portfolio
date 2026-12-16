---
title: "Project: Service notes"
slug: project-service-notes
section: java-core
description: A record is written to a file and read back. Two threads add to one locked counter. The print waits until both have finished.
tags: [project, records, files, threads]
template: concept
---

## Why it matters

A service note is a value, a file, and a count that more than one thread can update. Each of those had a chapter. This project puts them in one place. There is no race. There is no path that exists on only one laptop. Interviewers want the record's `toString`. They want a round trip through `Files`. They want `synchronized` and `join` before the total. Where you'll see this in a real job: Meera's note with fee 40 is stored and printed. Two adds finish at 2.

## Definition

A service note is a record with a name and a fee. The program writes the name to a file and reads it back. Then it prints the record. The file keeps Meera's line. The counter changes only while one thread holds the lock. You read the counter after both threads have finished.

Tiny example: the file prints Meera. The record prints `Note[name=Meera, fee=40]`.

## How it works

### The note and the file

`record Note(String name, int fee)` is the carrier from the records chapter. `new Note("Meera", 40)` stores both components. `name()` is Meera. `toString` is `Note[name=Meera, fee=40]`. There is no setter. A different fee is a new record.

`Files.writeString` stores `note.name()` and a newline at `Path.of("notes.txt")`. `Files.readString` returns that text, newline included. `System.out.print` writes it. The line is Meera. The cursor is on the next line. `System.out.println(note)` then prints the record text. There are two lines. One is the name from disk. One is the record from memory. They match because the file was filled from `name()`.

The path is relative. The run's temp directory holds the file. `main` says `throws Exception` because the file methods throw checked `IOException`. A reader is not needed here. The note is one small string. This is the `readString` case from the file chapter. A long log uses a `BufferedReader`. This note is one line.

### The locked tally

The tally here is the counter. `Desk.add` does `total = total + 1` inside `synchronized`. The two threads are `new Thread(desk::add)`. The method reference is the bound form. Both threads share one desk. They share one lock. `start` schedules them. `join` on each waits until that `add` returns. The print is after both joins. That is why it is 2. Without `synchronized`, both threads can read 0 and both can write 1. Without `join`, the print can run before either add. The sample uses both.

This is not a pool. The pool in the concurrency chapter returns a `Future`. Here each thread is the add itself. The result is a field, read once on main. A `ConcurrentHashMap` is the wrong tool for one integer. The lock around the increment is the tool from the multithreading chapter.

The two programs are separate. The file program does not start a thread. The counter program does not touch the disk. A real service would do both in one process. Splitting them keeps each output stable. "Meera" does not interleave with the count. The final line of the counter is a single number.

`final` on the note's components is the record rule. It is not `finally`. It is not `finalize`. Nothing in this project calls `finalize`. `writeString` and `readString` close the file themselves. No reader is left open.

| | record | file | synchronized desk |
| --- | --- | --- | --- |
| What it is | Name and fee, immutable | The name on disk | A counter two threads update |
| Syntax | `record Note(String name, int fee)` | `Files.writeString` and `readString` | `synchronized void add()` |
| When to use | The note you print and compare | The line that must survive the method | Two adds that must both count |
| Performance or memory | One small object | The bytes of one line | One lock, the desk |
| Common pitfall | Looking for a setter | An absolute path | Printing the total before join |

Which piece should you reach for? The shape of the note is the record. The line that lasts is the file. The shared counter is the synchronized method, and the print waits on `join`. A sealed pass or a text-block query is not required to store one name. Those tools stay available. This project uses the three the note actually needs.

`equals` on the record treats two `Note("Meera", 40)` values as equal. The sample prints `toString`. That text is stable and shows both components. It does not print a map.

## Example

The file and the record, then the counter. Guess the lines.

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

`writeString` stores Meera and a newline. `readString` returns that text. `print` shows Meera and stays on the next line because the newline was in the file. `println(note)` shows the record text. The fee is still 40. The counter starts at 0. Each `add` contributes one under the desk's lock. Both joins complete. Then the print is 2.

Try it yourself. Two threads call `synchronized add` on one desk, then both join. What is `total()`?

:::answer
2. Each add increases the field by one, and the lock stops the two updates from collapsing into one write. join waits so the print does not run early. A desk without synchronized can lose the count. This one does not. The file program is separate and does not change this number.
:::

## Common mistakes

- A setter on the note. Build a new record.
- Printing the total before `join`.
- Sharing an `int` without `synchronized`.
- An absolute path for `notes.txt`.
- Expecting `readString` to strip the newline you wrote. `print` keeps it.
- Calling `finalize` to close the file. The `Files` methods finish the write.

## Summary

- **Record.** `Note[name=Meera, fee=40]` is the printed value. `name()` is Meera.
- **File.** The line on disk is Meera. `readString` brings it back.
- **Lock.** `add` is synchronized on the one desk both threads share.
- **Join.** Both threads finish before the print. The total is 2.
- **Split.** The file program and the counter program each have a stable output.

The next chapter is design patterns. The note, the file, and the count stop here. A pattern is a name for those classes.

## Practice

1. `new Note("Meera", 40)` is written as the name and a newline, read back with `readString`, printed with `print`, then the record is printed. What are the two lines?

:::answer
Meera, then Note[name=Meera, fee=40]. writeString stores the name and a newline. print writes that text, so the newline ends the first line. println on the record uses the generated toString, which includes the fee. There is no setter. The path is notes.txt in the working directory.
:::

2. Two threads call `desk::add`, both start and both join, and `total()` is printed. What is the number? Why is the method synchronized?

:::answer
2. Each call adds one. synchronized holds the desk's lock for the whole increment so two reads and writes do not collapse into one. join on both threads runs before the print, so the number is not a race. Without the lock the total can be 1. Without join it can print early.
:::

## Interview Q&A

:::qa
Why is the note a record?
---
It carries a name and a fee and does not want setters. The compiler writes the constructor, name(), fee(), equals, hashCode, and toString. The printed form Note[name=Meera, fee=40] is that toString, so a test can lock it. A bean with setFee could change a note that had already been written to disk and leave memory and the file apart. A new fee is a new Note. The file stores the name. That is the part a later read needs as a line.
:::

:::qa
What does the file prove?
---
That the name survived the write and the read. readString returns the characters writeString stored, including the newline. print shows Meera. The record print shows the value in memory, with the fee. The path is relative, so the run's temp directory holds the file. An absolute path fails on a machine that does not have that folder. The note is small, so readString is the right call. A long log uses a BufferedReader and try-with-resources.
:::

:::qa
Why do the threads join before the print?
---
start returns when the thread is scheduled, not when add has finished. A print on main without join can see 0 or 1. join blocks until that thread's run returns. Two joins, then one println, make 2 a fact. The multithreading chapter used the same wait for the counter. The method reference desk::add selects the synchronized method. The reference does not take the lock. The method does.
:::

:::qa
Why synchronized and not a ConcurrentHashMap?
---
The shared state is one integer, not a set of keys. ConcurrentHashMap is for concurrent puts of entries, which the concurrency chapter used for the bus and lab fees. An increment of one field is a read and a write that must happen together. synchronized on add is that pair. A map would still need a key decision, and printing a map brings the order problem back. Here the print is one number.
:::

:::qa
What did this project refuse to mix in one output?
---
The file lines and the thread counter. Two threads printing Meera while main prints the count would interleave in an order a test cannot lock. One program writes and reads the note on main. The other starts two threads, joins them, and prints 2. A production service can do both, and it would still join or otherwise wait before it published the total. finalize does not close anything. final on the record components is the immutability rule. finally is not required because the Files methods complete the I/O.
:::
