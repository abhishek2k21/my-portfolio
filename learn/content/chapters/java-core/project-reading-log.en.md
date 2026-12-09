---
title: "Project: Reading log"
slug: project-reading-log
section: java-core
description: Titles are written one per line and read back into a list. The search says yes when the title is there and no when it is not.
tags: [project, files, list]
template: concept
---

## Why it matters

A list that dies with the program is not a log. The titles have to sit in a file so a later read sees the same lines. This project uses a list, a loop, and a `Path` together. Interviewers want the file written first. They want the reader closed. They want a missing title without a crash. Where you'll see this in a real job: two titles, Java and Mess. The count is 2. The search says yes for Mess and no for Lab.

## Definition

A reading log is a text file, one title per line. The program builds the lines, writes them with `Files.writeString`, and reads them back with a `BufferedReader`. The search walks those lines. It says yes when the title is in the file. It says no when the title is not there. It does not invent a line.

Tiny example: Java, then Mess, written and read back. The first title is Java. The count is 2.

## How it works

### Write, then read

An `ArrayList<String>` holds Java and Mess in that order. A `StringBuilder` appends each title. Then it appends a newline. `Files.writeString` stores that text at `Path.of("books.txt")`. The path is relative to the working directory. The site runs the program in a temp directory. The file does not touch the project.

The read uses try-with-resources. That is the form from the exceptions chapter. `readLine` returns the line without the newline. It returns null when the file ends. The loop adds each non-null line to a second list. The first element is Java. The size is 2. The source list and the disk list match. The write used that order. There was a newline after each title. `get(0)` does not walk the file again.

`StringBuilder` is the right tool for joining. Joining `String` in a loop copies more. The strings chapter already drew that line. The file receives one finished string.

### A search that can miss

`find` opens the same kind of reader. It walks lines until one `equals` the wanted title. `equals` is the value compare from the object chapter. It is not `==`. Mess matches the second line. The method returns yes without reading further. Lab matches no line. The loop ends on null. The method returns no. A missing title is a normal result. It is not an exception. The box from the optional chapter would also fit a missing name. This project uses the two words yes and no so the print is clear.

The reader closes when the try block ends. It also closes on a yes returned from inside. try-with-resources still runs `close` on the way out. An early hit does not leak the file.

Do not print the final null from `readLine`. The loops stop on null. Do not print a `HashSet` of titles. The list order is the file order. You wrote that order. That order is stable.

| | the file | the list | the search |
| --- | --- | --- | --- |
| What it is | One title per line on disk | The working copy in memory | A walk that returns yes or no |
| Syntax | `Files.writeString(note, body)` | `back.add(line)` | `line.equals(want)` |
| When to use | The log must outlive one list | Printing the first title and the count | Mess is there, Lab is not |
| Performance or memory | The bytes of the text | One string per line | Stops at the first match |
| Common pitfall | A path that only exists on one laptop | Forgetting the newline between titles | == on two different String objects |

Which piece should you reach for? The copy that lasts is the file. The count and the first title come from the list filled while reading. Yes or no comes from `equals` on each line. None of the three replaces another.

`main` says `throws Exception` because `IOException` is checked. A service would catch it and record the failure. This project keeps the path, the lines, and the count on the page.

## Example

Save two titles and a count, then one hit and one miss. Guess the lines.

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

The builder writes Java, then a newline, then Mess, then a newline. The reader strips each newline and keeps the word. Index 0 is Java. The size is 2. Mess equals the second line. `find` returns yes. The reader closes on the way out. Lab equals no line. `find` returns no. The file is not printed as a raw dump. The program prints the lines that matter.

Try it yourself. The file is `Java\nMess\n`. What does `find` return for Mess? What does it return for Lab?

:::answer
yes, then no. equals matches Mess on the second line and returns at once. Lab is no line, so the loop ends and the method returns no. A missing title is not an exception. The reader closes in both cases because try-with-resources runs close on the way out of the block.
:::

## Common mistakes

- Reading the file before the write, and failing on a missing path.
- Forgetting the newline, so two titles become one line.
- Printing the final null from `readLine`.
- Comparing titles with `==`.
- Leaving the reader open after an early return. try-with-resources is the close.
- An absolute path that exists on one machine and not in the temp directory.

## Summary

- **Write.** Java and Mess go into `books.txt`, one title per line.
- **Read.** Back again, the first line is Java. The size is 2.
- **Order.** The list follows the file. The file follows the adds.
- **Hit.** Mess returns yes. The compare is `equals`.
- **Miss.** Lab returns no. A missing title is not a throw.

Next, two threads can share one counter. `start` is not a call like `run`.

## Practice

1. Titles Java and Mess are written with a newline after each and read back into a list. What is `get(0)`? What is the size?

:::answer
Java, and 2. The builder appends each title and a newline. readLine strips the newline and the loop stops on null, so there is no null element. The order is the order of the adds. The file stays in this run's working directory, which is a temp directory.
:::

2. The file holds Java and Mess. `find` looks for Mess, then Lab. What are the two results?

:::answer
yes, then no. Mess equals the second line, so the method returns yes. Lab equals no line, so after the loop the method returns no. The reader closes on both paths. A missing title does not throw. == is the wrong compare for two different strings that were read.
:::

## Interview Q&A

:::qa
Why write a file instead of keeping the list?
---
When main returns, the list is gone. The file is the log a later read can open. writeString stores the characters. newBufferedReader and readLine bring them back one line at a time. The first recovered title is Java and the count is 2, which matches the two adds. A program that only prints the in-memory list does not show that the bytes survived a round trip. This project makes that round trip.
:::

:::qa
Why does find return no instead of throwing?
---
A title that is not in the log is a normal answer. Lab is not an I/O failure. The loop ends when readLine returns null, and the method returns no. The moment equals matches Mess, the method returns yes. try-with-resources closes the reader on that return too. Throwing on a missing title would force every caller to catch a case that is not exceptional. The optional chapter is another way to show a missing value. Here yes and no are enough.
:::

:::qa
Why a StringBuilder for the body?
---
Each append joins into one buffer. A loop of title plus a newline on a String copies a new string every time. The strings chapter already prefers the builder for that work. The finished toString is what writeString receives, including the newline after Mess. Without those newlines readLine would see one line and the size would be 1. The newlines are part of the format. They are not decoration.
:::

:::qa
Why is the path relative?
---
Path.of("books.txt") resolves against the working directory. Here each program runs in its own temp directory, so the file is created there and disappears with it. An absolute path into a home folder fails on the build machine. A relative name also keeps the sample straight. The path is the name you chose. readString and the reader use the same path after the write, so they see the bytes this program just stored.
:::

:::qa
Who closes the reader when find returns early?
---
try-with-resources. The reader is declared in the try header, so close runs when you leave the block, including a yes returned from inside the loop. You do not need a finally that only calls close. The exceptions chapter showed this form. This project uses it on a real file. An unclosed reader holds a handle. The early hit must not skip the close.
:::
