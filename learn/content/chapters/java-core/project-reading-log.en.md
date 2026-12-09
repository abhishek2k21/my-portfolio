---
title: "Project: Reading log"
slug: project-reading-log
section: java-core
description: Titles are written one per line and read back into a list. A second pass says yes when the title is there and no when it is not.
tags: [project, files, list]
template: concept
---

## Why it matters

A list that dies with the program is not a log. The titles have to sit in a file so a later read sees the same lines. This project uses the list, the loop, and `Path` together. Interviewers want the file written first, the reader closed, and a missing title reported without a crash. Where you'll see this in a real job: two titles, Java and Mess, counted as 2, and a search that says yes for Mess and no for Lab.

## Definition

A reading log is a text file with one title per line. The program builds the lines, writes them with `Files.writeString`, and reads them back with a `BufferedReader`. A search walks those lines and returns yes or no. The file is the memory. The list is the working copy.

Think of a hostel register. The names are written down, then read back from the page, not from the conversation. If the name is not on the page, you say no. You do not invent a line.

Tiny example: Java then Mess, written and read back. The first title is Java. The count is 2.

## How it works

### Write, then read

An `ArrayList<String>` holds Java and Mess in that order. A `StringBuilder` appends each title and a newline. `Files.writeString` stores that text at `Path.of("books.txt")`, relative to the working directory. The site runs the program in a temp directory, so the file does not touch the project.

The read uses try-with-resources, the form from the exceptions chapter. `readLine` returns a line without the newline, or null when the file is finished. The loop adds each non-null line to a second list. The first element is Java. The size is 2. The source list and the list from disk match because the write used the same order and a newline after each title. `get(0)` does not walk the file again.

`StringBuilder` is the right tool for the join. Concatenating `String` values in the loop would copy more, and the strings chapter already drew that line. The file receives one finished string.

### A search that can miss

`find` opens the same kind of reader and walks lines until one `equals` the wanted title. `equals` is the value compare from the object chapter, not `==`. Mess matches the second line, so the method returns yes without reading further. Lab matches nothing, so the loop ends on null and the method returns no. The missing title is a normal result. It is not an exception. The optional chapter's box would also fit a missing name. This project uses the two words yes and no so the print is obvious.

The reader closes when the try block ends, including when `return` happens inside it. try-with-resources still runs `close` on the way out. You do not leak the file because you found the title early.

Do not call `readLine` and print null. The loops stop at null. Do not print a `HashSet` of titles. The list order is the file order, which is the order you wrote. That order is stable.

| | the file | the list | the search |
| --- | --- | --- | --- |
| What it is | One title per line on disk | The working copy in memory | A walk that returns yes or no |
| Syntax | `Files.writeString(note, body)` | `back.add(line)` | `line.equals(want)` |
| When to use | The log must outlive one list | Printing the first title and the count | Mess is there, Lab is not |
| Performance or memory | The bytes of the text | One string per line | Stops at the first match |
| Common pitfall | A path that only exists on one laptop | Forgetting the newline between titles | == on two different String objects |

Which piece should you reach for? The durable copy is the file. The count and the first title come from the list you filled while reading. The yes or no comes from `equals` on each line. None of the three replaces the others.

The main method declares `throws Exception` because `IOException` is checked. A service would catch and record the failure. This project keeps the path, the lines, and the count on the page.

## Example

Two titles saved and counted, then a hit and a miss. Guess the lines.

```java ReadingLog.java run
import java.io.BufferedReader;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.ArrayList;

public class ReadingLog {
    public static void main(String[] args) throws Exception {
        // titles on disk, then a count
        Path note = Path.of("books.txt");
        ArrayList<String> titles = new ArrayList<String>();
        titles.add("Java");
        titles.add("Mess");
        StringBuilder body = new StringBuilder();
        for (String title : titles) {
            body.append(title);
            body.append('\n');
        }
        Files.writeString(note, body.toString());
        ArrayList<String> back = new ArrayList<String>();
        try (BufferedReader reader = Files.newBufferedReader(note)) {
            String line = reader.readLine();
            while (line != null) {
                back.add(line);
                line = reader.readLine();
            }
        }
        System.out.println(back.get(0));
        System.out.println(back.size());
    }
}
```

**Expected output**

```output
Java
2
```

```java FindTitle.java run
import java.io.BufferedReader;
import java.nio.file.Files;
import java.nio.file.Path;

public class FindTitle {
    public static void main(String[] args) throws Exception {
        // yes when the line matches, no when it never does
        Path note = Path.of("books.txt");
        Files.writeString(note, "Java\nMess\n");
        System.out.println(find(note, "Mess"));
        System.out.println(find(note, "Lab"));
    }

    static String find(Path note, String want) throws Exception {
        try (BufferedReader reader = Files.newBufferedReader(note)) {
            String line = reader.readLine();
            while (line != null) {
                if (line.equals(want)) {
                    return "yes";
                }
                line = reader.readLine();
            }
        }
        return "no";
    }
}
```

**Expected output**

```output
yes
no
```

The builder writes Java, a newline, Mess, a newline. The reader strips each newline and keeps the words. Index 0 is Java. The size is 2. Mess equals the second line, so find returns yes and closes the reader on the way out. Lab never equals a line, so find returns no. The file is not printed as a raw dump. The lines you care about are the ones the program prints.

Try it yourself. The file is `Java\nMess\n`. What does `find` return for Mess, and what does it return for Lab?

:::answer
yes, then no. equals matches Mess on the second line and returns immediately. Lab is not a line, so the loop ends and the method returns no. The missing title is not an exception. The reader closes in both cases because try-with-resources runs close when the block exits.
:::

## Common mistakes

- Reading the file before the write, and failing on a missing path.
- Forgetting the newline, so two titles become one line.
- Printing the null that `readLine` returns at the end.
- Comparing titles with `==`.
- Leaving the reader open after an early return. try-with-resources is the close.
- An absolute path that exists on one machine and not in the temp directory.

## Summary

- **Write.** Java and Mess go to `books.txt`, one title per line.
- **Read.** The first line back is Java. The size is 2.
- **Order.** The list follows the file, which follows the adds.
- **Hit.** Mess returns yes. `equals` is the compare.
- **Miss.** Lab returns no. A missing title is not a throw.

Next, two threads can share a counter, and `start` is not the same call as `run`.

## Practice

1. Titles Java and Mess are written with a newline after each and read into a list. What is `get(0)`, and what is the size?

:::answer
Java, and 2. The builder appends each title and a newline. readLine strips the newline and the loop stops at null, so null is not an element. The order is the order of add. The file lives in the working directory of this run, which is a temp directory.
:::

2. The file contains Java and Mess. `find` looks for Mess, then for Lab. What are the two results?

:::answer
yes, then no. Mess equals the second line, so the method returns yes. Lab equals neither line, so the method returns no after the loop. The reader closes on both paths. A missing title does not throw. == would be the wrong compare for two separately read strings.
:::

## Interview Q&A

:::qa
Why write the file instead of keeping the list?
---
The list is gone when main returns. The file is the log the next read can open. writeString stores the characters. newBufferedReader and readLine bring them back one line at a time. The first recovered title is Java and the count is 2, which matches the two adds. A program that only prints the in-memory list never shows that the bytes survived a round trip. This project does that round trip.
:::

:::qa
Why does find return no instead of throwing?
---
A title that is not in the log is a normal answer. Lab is not an I/O failure. The loop ends when readLine returns null, and the method returns no. Mess returns yes as soon as equals matches, and try-with-resources still closes the reader on that return. Throwing for a missing title would force every caller to catch a case that is not exceptional. The optional chapter is the other way to represent a missing value. Here the words yes and no are enough.
:::

:::qa
Why StringBuilder for the body?
---
Each append adds to one buffer. A loop of title + "\n" on String would copy a new string every time. The strings chapter already preferred the builder for that job. The finished toString is what writeString receives, including the newline after Mess. Without those newlines, readLine would see one line and the size would be 1. The newlines are part of the format, not decoration.
:::

:::qa
Why is the path relative?
---
Path.of("books.txt") resolves against the working directory. Each program here runs in its own temp directory, so the file is created there and disappears with it. An absolute home-folder path would fail on the build machine. Relative names also keep the sample honest: the path is a name you chose. readString and the reader use that same path after the write, so they see the bytes this program just stored.
:::

:::qa
What closes the reader when find returns early?
---
try-with-resources. The reader is declared in the try header, so close runs when the block exits, including the return of yes from inside the loop. You do not need a finally that only calls close. The exceptions chapter showed the same form with a gate. This project uses it on a real file. An unclosed reader holds a handle. The early hit must not skip the close.
:::
