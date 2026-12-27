---
title: Reading Input
slug: reading-input
section: java-core
description: Scanner reads lines and numbers from standard input, with care around the leftover newline after nextInt().
tags: [scanner, input]
template: concept
---

## Why it matters

Hardcoding values in your code only ever tests one scenario. The moment you start reading live input from the terminal, though, almost everyone hits the same weird bug: you call `nextInt()` to read a number, call `nextLine()` right after to read a name, and Java skips straight past the prompt with an empty string `""`.

`Scanner` is mostly used in CLI utilities, coding-practice problems, and quick internal scripts—backend web APIs don't read `System.in`, they receive HTTP and JSON requests over the network. Still, understanding how `Scanner` buffers input saves you hours of confusion early on.

## Definition

**`Scanner`** (`java.util.Scanner`) is a standard-library helper that parses text and numbers from an input source such as the keyboard (`System.in`).

When you create `new Scanner(System.in)`, it simply wraps standard input; your program only blocks on the first read call (such as `nextLine()` or `nextInt()`) until the user types input and presses Enter. You then store whatever it returns in a matching variable—a `String` for `nextLine()`, or an `int` for `nextInt()`.

## How it works

### Stick to one Scanner and leave it open

Because `Scanner` lives in `java.util`, you have to import `java.util.Scanner;` at the top of your file. Keep **one** `Scanner` instance on `System.in` for your program—creating two separate scanners on the same `System.in` stream causes them to buffer ahead independently and steal input from each other.

Also, do **not** call `scanner.close()` on `System.in` in small programs. Closing a `Scanner` also closes the underlying `System.in` stream for the entire JVM process, and you cannot reopen it later.

### The newline trap between `nextInt()` and `nextLine()`

Here is what actually happens when you mix `nextInt()` and `nextLine()`. When the user types `17` and presses Enter, the input stream contains `17\n`. `nextInt()` reads only the digits `17` and stops right before the `\n`, leaving that newline sitting in the buffer. The very next `nextLine()` sees that leftover `\n` and immediately returns `""` (or if the user typed `17 Rahul` on the same line, `nextLine()` reads `" Rahul"`—the rest of that line).

You can fix this cleanly by calling an extra `scanner.nextLine()` right after `nextInt()` to throw away the leftover newline. Another common habit is to read every line with `nextLine()` and parse numbers afterward.

| | `nextInt()` | `nextLine()` |
| --- | --- | --- |
| What it reads | One whole number (stops at whitespace) | Entire remaining line including spaces |
| Syntax | `int marks = scanner.nextInt();` | `String name = scanner.nextLine();` |
| Buffer behavior | Leaves trailing newline in stream | Consumes and discards the newline |
| Common pitfall | Non-digits throw `InputMismatchException` | Consumes leftover `\n` (`""`) or rest of same line after `nextInt()` |

## Example

First, read a full line of text with `nextLine()` (`stdin: Meera`).

```java GreetStudent.java run stdin:Meera
import java.util.Scanner;

public class GreetStudent {
    public static void main(String[] args) {
        // nextLine reads until the user presses Enter
        Scanner scanner = new Scanner(System.in);
        String name = scanner.nextLine();
        System.out.println("Hello, " + name);
    }
}
```

**Expected output**

```output
Hello, Meera
```

`nextLine()` reads `"Meera"` and consumes the newline at the end.

Next, read an `int` followed by a `String` without losing the name to the leftover newline (`stdin: 17`, then `Rahul`).

```java NameAfterAge.java run stdin:17|Rahul
import java.util.Scanner;

public class NameAfterAge {
    public static void main(String[] args) {
        // nextInt leaves the newline; the next nextLine eats it
        Scanner scanner = new Scanner(System.in);
        int age = scanner.nextInt();
        scanner.nextLine();
        String name = scanner.nextLine();
        System.out.println("Hello, " + name);
        System.out.println(age);
    }
}
```

**Expected output**

```output
Hello, Rahul
17
```

That extra `scanner.nextLine()` clears the leftover newline from `nextInt()`, so `name` gets `"Rahul"` instead of `""`.

### Try it yourself

You call `scanner.nextInt()` and the user types `84 marks`. What does `marks` hold?

:::answer
`marks` holds `84`. `nextInt()` stops at the space after `84`, leaving `marks` in the buffer for a subsequent `next()` or `nextLine()` call.
:::

## Common mistakes

- Forgetting `import java.util.Scanner;`—unlike `java.lang`, `java.util` is not imported automatically.
- Calling `nextLine()` directly after `nextInt()` without clearing the buffer, which reads the leftover `\n` as `""` (or the rest of that same line if more text followed the number).
- Passing letters or symbols to `nextInt()`, which crashes with `InputMismatchException` at runtime.
- Calling `scanner.close()` on `System.in` mid-program and accidentally shutting down standard input for everything else.

## Summary

- `Scanner(System.in)` wraps standard input and blocks on read calls (like `nextLine()` or `nextInt()`) until input arrives.
- `nextLine()` reads an entire line as a `String` and consumes the newline.
- `nextInt()` parses a whole number and leaves the trailing newline in the buffer.
- Clear the leftover newline with an extra `scanner.nextLine()` before calling `nextLine()` after `nextInt()`.
- Keep one `Scanner` on `System.in` and avoid calling `close()` on it while the process still needs stdin.

## Practice

1. A CLI program reads an `int` ID with `nextInt()`, then calls `nextLine()` for a customer name, and the name is always blank. Why, and how do you fix it?

:::answer
`nextInt()` left the trailing newline in the input buffer, so `nextLine()` immediately consumed it and returned `""`. Call an extra `scanner.nextLine()` right after `nextInt()` to discard that newline before reading the name.
:::

## Interview Q&A

:::qa
Why does nextLine() often return an empty string after nextInt()?
---
`nextInt()` reads only the digits and leaves the trailing characters (usually `\n` when the user pressed Enter) in the buffer. The next `nextLine()` consumes that leftover `\n` and returns `""` (or returns the rest of the same line if the user typed extra text after the number). Consume the leftover line with an extra `scanner.nextLine()` first.
:::

:::qa
Should you close a Scanner wrapped around System.in?
---
No, not while the process still needs standard input—closing it closes `System.in` for the entire JVM and it cannot be reopened. (Do close scanners opened on files.)
:::

:::qa
What happens if nextInt() receives letters instead of digits?
---
It throws `InputMismatchException` at runtime because the token cannot be parsed as an `int`. Use `hasNextInt()` or read with `nextLine()` and parse safely.
:::

:::qa
Do backend web services use Scanner to read user requests?
---
No. `Scanner` is for CLI/stream input; web frameworks like Spring Boot read HTTP requests over the network and deserialize JSON payloads into Java objects.
:::

### Say this in the interview:

- "`Scanner` token methods like `nextInt()` stop before the delimiter, so a follow-up `nextLine()` reads the leftover newline unless consumed."
- "`Scanner` blocks waiting for input until its delimiter—whitespace by default—or stream end arrives."
- "In production or defensive CLI tools, check `hasNextInt()` before calling `nextInt()` to avoid `InputMismatchException`."
