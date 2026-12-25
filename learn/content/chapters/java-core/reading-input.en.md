---
title: Reading Input
slug: reading-input
section: java-core
description: Scanner reads lines and numbers from standard input, with care around the leftover newline after nextInt().
tags: [scanner, input]
template: concept
---

## Why it matters

Hardcoded values only test one fixed case. When reading CLI input, calling `nextLine()` right after `nextInt()` silently returns `""` because `nextInt()` leaves the trailing newline in the buffer.

Where you'll see this in a real job: internal CLI utilities use `Scanner` to read operator input, whereas backend web APIs read HTTP/JSON requests over the network instead of `System.in`.

## Definition

**`Scanner`** (`java.util.Scanner`) is a utility class that parses text and numbers from an input source—such as the keyboard (`System.in`).

- `new Scanner(System.in)` connects to standard input and blocks until the user presses Enter.
- Store the returned value in a matching variable (`String` for `nextLine()`, `int` for `nextInt()`).

## How it works

### 1. One Scanner, Never Closed on `System.in`

Import `java.util.Scanner;` and keep **one** `Scanner` on `System.in`—creating multiple scanners on `System.in` causes unpredictable buffering. Do **not** call `scanner.close()` on `System.in` in small programs, because closing it shuts down `System.in` for the entire JVM process.

### 2. `nextInt()` vs `nextLine()` & The Leftover Newline

`nextInt()` reads only digits and stops right before whitespace/newline, leaving that newline in the stream. The very next `nextLine()` consumes that leftover newline and returns an empty string `""`.

Fix it by calling an extra `scanner.nextLine()` to discard the leftover newline before reading text, or read everything with `nextLine()` and parse numbers later.

| | `nextInt()` | `nextLine()` |
| --- | --- | --- |
| What it reads | One whole number (stops at whitespace) | Entire remaining line including spaces |
| Syntax | `int marks = scanner.nextInt();` | `String name = scanner.nextLine();` |
| Buffer behavior | Leaves trailing newline in stream | Consumes and discards the newline |
| Common pitfall | Non-digits throw `InputMismatchException` | Returns `""` if called right after `nextInt()` |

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

- `nextLine()` reads `"Meera"` and consumes the newline.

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

- The extra `scanner.nextLine()` clears the leftover newline from `nextInt()`, so `name` receives `"Rahul"` instead of `""`.

### Try it yourself

You call `scanner.nextInt()` and the user types `84 marks`. What does `marks` hold?

:::answer
`marks` holds `84`. `nextInt()` stops at the space after `84`, leaving `marks` in the buffer for a subsequent `next()` or `nextLine()` call.
:::

## Common mistakes

- **Forgetting `import java.util.Scanner;`:** `java.util` is not imported automatically like `java.lang`.
- **Calling `nextLine()` directly after `nextInt()`:** Consumes the leftover newline and returns `""`.
- **Passing non-digits to `nextInt()`:** Throws `InputMismatchException` at runtime.
- **Closing `Scanner(System.in)` mid-program:** Permanently closes `System.in` for the rest of the JVM process.

## Summary

- `Scanner(System.in)` reads keyboard/standard input and blocks until Enter is pressed.
- `nextLine()` reads an entire line as a `String` and consumes the newline.
- `nextInt()` parses a whole number and leaves the trailing newline in the buffer.
- Clear the leftover newline with an extra `scanner.nextLine()` before calling `nextLine()` after `nextInt()`.
- Keep one `Scanner` on `System.in` and avoid calling `close()` on it while the process still needs stdin.

Next, you will use values read from input to branch execution with **conditionals** (`if`, `else`, and `switch`).

## Practice

1. A CLI program reads an `int` ID with `nextInt()`, then calls `nextLine()` for a customer name, and the name is always blank. Why, and how do you fix it?

:::answer
`nextInt()` left the trailing newline in the input buffer, so `nextLine()` immediately consumed it and returned `""`. Call an extra `scanner.nextLine()` right after `nextInt()` to discard that newline before reading the name.
:::

## Interview Q&A

:::qa
Why does nextLine() return an empty string after nextInt()?
---
`nextInt()` reads only the digits and leaves the newline character in the buffer. The next `nextLine()` sees that newline immediately and returns `""`. Consume it with an extra `scanner.nextLine()` first.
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
