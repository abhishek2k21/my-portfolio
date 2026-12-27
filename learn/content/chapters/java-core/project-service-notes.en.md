---
title: "Project: Service notes"
slug: project-service-notes
section: java-core
description: A record is written to a file and read back. Two threads add to one locked counter. The print waits until both have finished.
tags: [project, records, files, threads]
template: concept
---

## Why it matters

Real backend services rarely use just one Java feature in isolation. A single request might wrap incoming data in an immutable `record`, persist a line to disk with `Files`, and bump a shared counter accessed by multiple threads—without losing updates to a race condition or hardcoding a laptop-specific file path. Putting all three pieces together here shows how they fit cleanly without stepping on each other.

## Definition

This mini-project combines three building blocks into one service story across small, focused programs: an immutable `Note` record (`name` and `fee`) validated by a compact constructor, a relative file round-trip (`Path.of("notes.txt")`) that writes `note.name() + "," + note.fee()` and reads it back, and a `Desk` counter incremented concurrently by two threads as each note is processed under a `synchronized` lock. The main thread calls `join()` on both worker threads before reading `desk.total()` so the final note count is always `2`.

## How it works

### Writing the record to a relative file

`record Note(String name, int fee)` carries our immutable data. When we construct `new Note("Meera", 40)`, `note.name()` returns `"Meera"` and `note.toString()` formats it as `Note[name=Meera, fee=40]`. There are no setters—if the fee changes later, you build a new `Note` rather than mutating the old one in place.

To persist the note, `Files.writeString(Path.of("notes.txt"), note.name() + "," + note.fee() + "\n")` writes `"Meera,40\n"` to a relative path in the current working directory. Why relative instead of `/Users/...`? Because an absolute path breaks the moment the code runs on a teammate's machine or in CI. Both `writeString` and `readString` open and close the file handle internally, so you don't have to manage a `BufferedReader` or `close()` call for a single-line note—you just declare `throws Exception` on `main` for the checked `IOException`. Notice also that `System.out.print` prints `"Meera,40\n"` as-is without adding an extra blank line, and `System.out.println(note)` prints the record right underneath.

### Locking the shared counter and waiting with `join`

In the second program, two worker threads each record a processed `Note` on a shared `Desk` instance via `desk.record(...)`. Inside `Desk`, `synchronized void record(NoteCount.Note note)` performs `total = total + 1` to count processed notes. Why is `synchronized` non-negotiable here? Because `total = total + 1` is actually three steps in bytecode: read `total`, add `1`, write `total`. Without the intrinsic lock on `desk`, both threads can read `0` at the same time and both write `1`, silently losing an update.

Calling `a.start()` and `b.start()` only schedules the threads—`main` would race ahead and print `0` or `1` if it didn't wait. Calling `a.join()` and `b.join()` blocks `main` until both threads return from `record(...)`, guaranteeing `desk.total()` prints `2`. Keeping the file persistence step and the concurrent note counter in separate small programs keeps each responsibility clear and easy to follow.

| | record | file | synchronized desk |
| --- | --- | --- | --- |
| What it is | Name and fee, immutable | The name on disk | A counter two threads update |
| Syntax | `record Note(String name, int fee)` | `Files.writeString` and `readString` | `synchronized void record(...)` |
| When to use | The note you print and compare | The line that must survive the method | Two `record` calls that must both count |
| Performance or memory | One small object | The bytes of one line | One lock, the desk |
| Common pitfall | Looking for a setter | An absolute path | Printing the total before join |

Notice how each tool matches the job: `record` holds the immutable value, `Files` handles one-shot small I/O, and a `synchronized` method protects one shared `int` (whereas a `ConcurrentHashMap` would be overkill for a single integer).

## Example

### How the pieces form one service flow

Read the programs below as two layers of the same tiny backend service:
1. **Storage + data model (`ServiceNotes`):** models one note as an immutable `record` and writes/reads it on disk with `Files.writeString` and `Files.readString`.
2. **Concurrency guard (the counter):** wraps the shared request count in a `synchronized` method so two worker threads updating the same counter never lose a write.

The file and the record, then the counter. Trace each line before checking the output.

```java ServiceNotes.java run
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;

public class ServiceNotes {
    public static void main(String[] args) throws Exception {
        // the note (name and fee) goes to disk, the record stays in memory
        Note note = new Note("Meera", 40);
        Path path = Path.of("notes.txt");
        Files.writeString(path, note.name() + "," + note.fee() + "\n", StandardCharsets.UTF_8);
        System.out.print(Files.readString(path, StandardCharsets.UTF_8));
        System.out.println(note);
    }
}

record Note(String name, int fee) {
    Note {
        if (name == null || name.isBlank()) {
            throw new IllegalArgumentException("name cannot be blank");
        }
        if (fee < 0) {
            throw new IllegalArgumentException("fee cannot be negative");
        }
    }
}
```

**Expected output**

```output
Meera,40
Note[name=Meera, fee=40]
```

```java NoteCount.java run
public class NoteCount {
    public static void main(String[] args) throws Exception {
        // two threads each record one processed note; both finish before print
        Desk desk = new Desk();
        Thread a = new Thread(() -> desk.record(new Note("Meera", 40)));
        Thread b = new Thread(() -> desk.record(new Note("Raj", 60)));
        a.start();
        b.start();
        a.join();
        b.join();
        System.out.println(desk.total());
    }

    record Note(String name, int fee) {
        Note {
            if (name == null || name.isBlank()) {
                throw new IllegalArgumentException("name cannot be blank");
            }
            if (fee < 0) {
                throw new IllegalArgumentException("fee cannot be negative");
            }
        }
    }
}

class Desk {
    private int total;
    synchronized void record(NoteCount.Note note) { total = total + 1; }
    int total() { return total; }
}
```

**Expected output**

```output
2
```

Next, confirm the compact constructor rejects invalid inputs before a corrupt `Note` is ever saved to disk.

```java InvalidNoteDemo.java run
public class InvalidNoteDemo {
    public static void main(String[] args) {
        // compact constructor blocks null/blank name and negative fee
        try {
            new Note(null, -500);
        } catch (IllegalArgumentException e) {
            System.out.println("Rejected: " + e.getMessage());
        }
    }

    record Note(String name, int fee) {
        Note {
            if (name == null || name.isBlank()) {
                throw new IllegalArgumentException("name cannot be blank");
            }
            if (fee < 0) {
                throw new IllegalArgumentException("fee cannot be negative");
            }
        }
    }
}
```

**Expected output**

```output
Rejected: name cannot be blank
```

### Try it yourself

Two threads call `synchronized record` on one desk, then both join. What is `total()`?

:::answer
`2`. Each `record` call increases the field by one under the desk's lock, preventing lost updates, and `join` ensures `main` waits until both threads finish before printing.
:::

## Common mistakes

- Trying to add a setter to `Note`—records are immutable, so construct a new `Note` when values change.
- Printing `desk.total()` before calling `a.join()` and `b.join()`, which races with the worker threads and can print `0` or `1`.
- Incrementing a shared `int` across threads without `synchronized`, which allows two threads to read the same value and overwrite each other.
- Hardcoding an absolute path for `notes.txt` instead of using a relative `Path.of("notes.txt")`.
- Calling `println` on `Files.readString(path)` when the file already ends with `\n`, which prints an extra blank line.

## Summary

- `Note[name=Meera, fee=40]` is produced by the record's generated `toString()`, and `note.name()` returns `"Meera"`.
- `Files.writeString` and `Files.readString` handle relative file I/O cleanly without leaving streams open.
- `synchronized void record(...)` locks the shared `Desk` so two concurrent increments never collapse into one.
- `a.join()` and `b.join()` force `main` to wait until both threads finish, guaranteeing `2` is printed.
- Keeping the file round-trip and the threaded counter in separate small programs keeps each example focused on one responsibility: disk I/O vs. thread synchronization.

## Practice

1. `new Note("Meera", 40)` is written as `"Meera,40\n"`, read back with `readString`, printed with `print`, then the record is printed. What are the two lines?

:::answer
`Meera,40`, then `Note[name=Meera, fee=40]`. `writeString` stores the name, fee, and newline, `print` outputs it without adding an extra blank line, and `println(note)` uses the record's generated `toString()`.
:::

2. Two threads call `desk.record(...)` with two notes, both start and both join, and `total()` is printed. What is the number? Why is the method synchronized?

:::answer
`2`. Each call adds one, `synchronized` holds the desk's lock for the entire read-modify-write so updates aren't lost, and `join` ensures `main` prints only after both threads finish.
:::

## Interview Q&A

:::qa
Why is the note a record?
---
It carries a name and a fee and should not be mutated after creation. The compiler generates the constructor, `name()`, `fee()`, `equals`, `hashCode`, and `toString` (`Note[name=Meera, fee=40]`). A mutable bean could let memory and the disk file drift out of sync.
:::

:::qa
What does the file round-trip prove?
---
It proves the name survived writing to disk and reading back: `readString` returns the exact characters `writeString` stored, including `\n`, using a relative `Path` that works on any machine.
:::

:::qa
Why do the threads join before the print?
---
`start()` returns as soon as the thread is scheduled, not when `record()` finishes. Without `join()`, `main` could print `0` or `1` before the worker threads complete.
:::

:::qa
Why synchronized and not a ConcurrentHashMap?
---
The shared state is a single `int` counter, not a key-value map. Protecting a read-modify-write on one field is exactly what a `synchronized` method on `Desk` is built for.
:::

:::qa
Why keep file persistence and concurrent counting in separate small programs?
---
Not because `join()` would interleave output—`main` waits for both threads to finish before printing, so sequential output is already deterministic. Separating them keeps each runnable example focused on one responsibility: disk I/O vs. thread synchronization.
:::

### Say this in the interview:

- "Use records for immutable note payloads, `AtomicInteger` for thread-safe IDs/counters, and `switch` expressions for clean status routing."
- "Validate record invariants inside a compact constructor so invalid notes fail fast at creation time."
- "Persist and reload structured lines through `java.nio.file.Files` with explicit UTF-8 handling."
