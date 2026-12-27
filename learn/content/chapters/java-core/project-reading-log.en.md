---
title: "Project: Reading log"
slug: project-reading-log
section: java-core
description: Titles are written one per line and read back into a list. The search says yes when the title is there and no when it is not.
tags: [project, files, list]
template: concept
---

## Why it matters

An `ArrayList` that disappears the moment `main` returns isn't much of a reading log. To make those book titles survive across runs, you have to persist them to a file, read them back cleanly into memory, and search them without crashing when a title isn't found.

This mini-project pulls together four core pieces you've already learned—`ArrayList`, `StringBuilder`, `Path`/`Files`, and `BufferedReader` with try-with-resources—and tests two things interviewers always watch for: do you close your reader on an early return, and do you handle a missing entry without throwing an unnecessary exception?

## Definition

A reading log is simply a plain-text file with one book title per line. Our program builds the text from a list using `StringBuilder`, writes it to `books.txt` with `Files.writeString`, reads those lines back into a fresh list with `BufferedReader`, and searches the file line by line—returning `"yes"` if a title matches and `"no"` if we reach the end without a match.

## How it works

### Writing the list to disk, then reading it back

Start with an `ArrayList<String>` holding `"Java"` and `"Mess"` in that exact order. Before calling `Files.writeString`, we loop over the titles, skip any `null` or blank entries so `"null"` or empty lines never pollute `books.txt`, and join the valid ones in a `StringBuilder`, appending `'\n'` after each one. Why `StringBuilder` instead of `+=` on a `String`? Because string concatenation inside a loop allocates a new `String` copy on every iteration, whereas `StringBuilder` grows one buffer and hands `Files.writeString` a single finished string: `"Java\nMess\n"`.

Notice the relative path `Path.of("books.txt")`. Because there is no hardcoded `/Users/...` prefix, it resolves cleanly in whatever working directory the program runs in (including temporary sandbox directories).

When reading back, we wrap `Files.newBufferedReader(note)` in try-with-resources. Each `readLine()` call strips the trailing `'\n'` and gives us the raw title—`"Java"`, then `"Mess"`, and finally `null` at end-of-file. The `while (line != null)` loop stops right before `null` so `null` never sneaks into our `back` list. After the loop, `back.get(0)` is `"Java"` and `back.size()` is `2`, matching the original list in both order and count.

### Searching without crashing or leaking handles

Now trace `find(Path note, String want)`. First it validates `want`: if `want == null || want.isBlank()`, it returns `"no"` immediately instead of scanning or matching blank lines. Otherwise it opens a `BufferedReader` inside try-with-resources and checks each non-null line with `line.equals(want)`. Remember from the strings chapter: always use `.equals()` for content comparison, never `==`, because `readLine()` creates brand-new `String` objects on the heap whose references won't match string literals.

Here is the subtle part: when `find(note, "Mess")` hits `"Mess"` on the second line, it executes `return "yes";` right in the middle of the `while` loop. Does that leak the open file handle? No—because `reader` is declared in the `try (...)` header, Java automatically calls `reader.close()` on the way out of the `try` block, even on an early `return`. And when `find(note, "Lab")` finds no match, `readLine()` eventually returns `null`, the loop exits normally, and the method returns `"no"`. A missing book title is a normal lookup result, not an error worth throwing an exception over.

| | The file | The list | The search |
| --- | --- | --- | --- |
| What it is | One title per line on disk | Working copy in memory | Line scan returning `yes` or `no` |
| Key call | `Files.writeString(note, body)` | `back.add(line)` | `line.equals(want)` |
| Lifecycle | Outlives the program run | Lives only in RAM | Stops at first match or EOF |
| Common pitfall | Hardcoding a machine-specific path | Forgetting `'\n'` between titles | Using `==` instead of `.equals()` |

## Example

Save two titles and print the recovered first title and count, then run one hit (`"Mess"`) and one miss (`"Lab"`).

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
            if (title == null || title.isBlank()) {
                continue; // skip null/blank titles so "null" is never written
            }
            body.append(title);
            body.append('\n');
        }
        Files.writeString(note, body.toString());
        ArrayList<String> back = new ArrayList<String>();
        try (BufferedReader reader = Files.newBufferedReader(note)) {
            String line = reader.readLine();
            while (line != null) {
                if (!line.isBlank()) {
                    back.add(line);
                }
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
import java.util.ArrayList;

public class FindTitle {
    public static void main(String[] args) throws Exception {
        // build the file from the list, then search with null/blank validation
        Path note = Path.of("books.txt");
        ArrayList<String> titles = new ArrayList<String>();
        titles.add("Java");
        titles.add("Mess");
        StringBuilder body = new StringBuilder();
        for (String title : titles) {
            if (title != null && !title.isBlank()) {
                body.append(title).append('\n');
            }
        }
        Files.writeString(note, body.toString());
        System.out.println(find(note, "Mess"));
        System.out.println(find(note, "Lab"));
    }

    static String find(Path note, String want) throws Exception {
        if (want == null || want.isBlank()) {
            return "no";
        }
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

Notice how `ReadingLog` writes `"Java\nMess\n"` and `readLine()` strips each `'\n'`, leaving `back.get(0)` as `"Java"` and `back.size()` as `2`. In `FindTitle`, `"Mess"` matches on the second line and returns `"yes"` immediately while closing the reader, and `"Lab"` reaches `null` and returns `"no"`.

### Try it yourself

The file holds `"Java\nMess\n"`. What does `find(note, "Mess")` return, and what does `find(note, "Lab")` return?

:::answer
`"yes"`, then `"no"`. `equals` matches `"Mess"` on the second line and returns immediately. `"Lab"` matches no line, so the loop ends on `null` and the method returns `"no"`. A missing title is not an exception, and the reader closes in both cases because try-with-resources runs `close()` on the way out.
:::

## Common mistakes

- Trying to read `books.txt` before it has been written, which fails with `NoSuchFileException`.
- Forgetting to append `'\n'` after each title in `StringBuilder`, which merges `"Java"` and `"Mess"` into a single line `"JavaMess"` and drops `back.size()` to `1`.
- Adding or printing the final `null` returned by `readLine()` instead of stopping the loop on `line != null`.
- Comparing titles with `==` instead of `.equals()`, which checks object identity rather than text content.
- Opening `BufferedReader` without try-with-resources, which leaves the file handle open when `find` returns `"yes"` early.
- Hardcoding an absolute path that only exists on your own laptop instead of a relative `Path.of("books.txt")`.

## Summary

- `StringBuilder` joins `"Java"` and `"Mess"` with `'\n'` separators into one string written to `books.txt`.
- Reading back with `BufferedReader` inside try-with-resources strips newlines and recovers `"Java"` at index `0` with size `2`.
- Using an `ArrayList` preserves the exact insertion and file order of the titles.
- Searching with `line.equals(want)` returns `"yes"` on `"Mess"` while still closing the reader on early return.
- Returning `"no"` on `"Lab"` treats a missing title as a normal result rather than throwing an exception.

## Practice

1. Titles `"Java"` and `"Mess"` are written with a newline after each and read back into a list. What is `get(0)`? What is the size?

:::answer
`"Java"`, and `2`. The builder appends each title and a newline. `readLine` strips the newline and the loop stops on `null`, so there is no `null` element. The order matches the order of the adds.
:::

2. The file holds `"Java"` and `"Mess"`. `find` looks for `"Mess"`, then `"Lab"`. What are the two results?

:::answer
`"yes"`, then `"no"`. `"Mess"` equals the second line, so the method returns `"yes"`. `"Lab"` equals no line, so after the loop the method returns `"no"`. The reader closes on both paths, and a missing title does not throw.
:::

## Interview Q&A

:::qa
Why write a file instead of keeping the list in memory?
---
When `main` returns, the `ArrayList` in RAM is gone. Writing to `books.txt` persists the titles on disk so a later run can read them back with `newBufferedReader` and `readLine`, recovering `"Java"` and count `2`.
:::

:::qa
Why does `find` return `"no"` instead of throwing an exception?
---
A title not being in the log is a normal lookup outcome, not an I/O failure. When `readLine()` hits `null`, returning `"no"` keeps callers clean instead of forcing them to catch exceptions for everyday misses.
:::

:::qa
Why use a `StringBuilder` for the file body?
---
Each `append` writes into one reusable buffer. Concatenating `String` with `+` inside a loop allocates a new copy on every step. Also, appending `'\n'` after each title is essential—without it, `readLine()` would see one combined line and `size()` would be `1`.
:::

:::qa
Why is the path relative?
---
`Path.of("books.txt")` resolves against the current working directory. Each run (including temporary test sandboxes) creates and reads the file locally without breaking on hardcoded home-directory paths.
:::

:::qa
Who closes the reader when `find` returns early?
---
Try-with-resources. Because `reader` is declared in the `try (...)` header, Java guarantees `close()` runs when leaving the block—even on an early `return "yes";` inside the loop—so no file handle leaks.
:::

### Say this in the interview:

- "Separate file persistence from in-memory lookup logic so each concern stays easy to test and maintain."
- "Normalize lines with `.strip()` and skip blank lines when reading back text records."
- "Clean up temporary files or use `Files.createTempFile` in demos and tests so runs stay repeatable."
