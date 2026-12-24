---
title: Reading Input
slug: reading-input
section: java-core
description: Scanner reads a line or a whole number from the keyboard and stores it in a variable you already know how to use.
tags: [scanner, input]
template: concept
---

## Why it matters

A hardcoded greeting can only greet one fixed name. And when beginners read input with `nextInt()` followed by `nextLine()`, `nextLine()` often returns an empty string because the leftover newline was still sitting in the input stream.

Command-line tools run into this classic trap, whereas web servers don't use `Scanner` on a keyboard at all (they read network requests differently).

In interviews, you are expected to explain `nextLine()` vs `nextInt()`, why that leftover newline happens, and why calling `scanner.close()` on `System.in` shuts down keyboard input for the entire process.

## Definition

`Scanner` is a utility class that reads text or numbers from an input source—in this chapter, the keyboard (`System.in`). You ask it for the next line or the next whole number and store the result in a variable.

When the program reaches a `Scanner` call, it pauses until the user types something and presses Enter.

Tiny example: `String name = scanner.nextLine();` waits for one line of input and stores it in `name`.

## How it works

### Constructing a Scanner

`import java.util.Scanner;` tells the compiler where `Scanner` lives, and `Scanner scanner = new Scanner(System.in);` creates one connected to the keyboard. (You'll learn `new` and objects properly in a later chapter; for now, it just creates a ready-to-use `Scanner`.)

Keep **one** `Scanner` for `System.in` inside `main`. Creating two scanners on `System.in` causes them to share and buffer the same input stream unpredictably.

### nextLine and nextInt

`nextLine()` reads everything up to Enter and returns it as a `String` (consuming and discarding the newline). `nextInt()`, on the other hand, reads digits for a whole number and stops right before the next whitespace or newline—leaving that newline in the buffer.

That leftover newline is why calling `nextLine()` immediately after `nextInt()` often returns an empty `String`. To avoid this when mixing both, either call an extra `scanner.nextLine()` to consume the leftover newline, or read everything with `nextLine()` and parse numbers later.

While waiting for input, the program blocks until Enter is pressed. In the runnable examples below, input (`Meera` or `84`) is pre-supplied so the output is deterministic; on your own machine, type the input and press Enter.

Also, **do not close** a `Scanner` wrapped around `System.in` in small programs—closing it closes `System.in` for the rest of the JVM process, and you won't be able to reopen it. Let the OS reclaim it when the program exits.

Where you'll see this in a real job: internal CLI tools use `Scanner` to read operator input, while backend web services never read `System.in`—they receive HTTP requests over the network (covered in Spring Boot later).

### nextInt and nextLine

| | nextInt | nextLine |
| --- | --- | --- |
| What it is | Reads one whole number | Reads the rest of the line, including spaces |
| Syntax | `int marks = scanner.nextInt();` | `String name = scanner.nextLine();` |
| When to use | A single age or mark, digits only | A full name, or any text with spaces |
| Performance or memory | Stops at whitespace; leaves the newline | Consumes through the newline |
| Common pitfall | Non-digits throw `InputMismatchException` | After `nextInt()`, the next `nextLine()` reads empty |

Which one should I pick? Use `nextLine()` for names or sentences and `nextInt()` for a standalone whole number. When mixing them, add one extra `scanner.nextLine()` after `nextInt()` to clear the leftover newline before reading text.

## Example

This program asks for a name and greets the user. Guess the output if the user types `Meera` and presses Enter.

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

`import` makes `Scanner` visible, `new Scanner(System.in)` connects it to the keyboard, and `nextLine()` returns `"Meera"`. The `+` operator joins `"Hello, "` and `name` into a single `String` for `println`. If someone else types `Arjun`, the same compiled class prints `Hello, Arjun`.

Now the program reads marks as an integer. Guess the output when the user types `84`.

```java ReadMarks.java run stdin:84
import java.util.Scanner;

public class ReadMarks {
    public static void main(String[] args) {
        // nextInt reads a whole number and stops at the next space
        Scanner scanner = new Scanner(System.in);
        int marks = scanner.nextInt();
        System.out.println(marks);
    }
}
```

**Expected output**

```output
84
```

`nextInt()` parses the digits into an `int` and stores `84` in `marks`. If the user types `"eighty"` instead of digits, `nextInt()` throws an `InputMismatchException` because the input doesn't match the `int` type.

### Try it yourself

You need to read an age first with `nextInt()`, then a name with `nextLine()`, and the name comes back empty. Why?

:::answer
`nextInt()` reads the digits and leaves the newline character in the input stream. The very next `nextLine()` consumes that leftover newline and returns an empty string `""`. Fix it by calling an extra `scanner.nextLine()` to discard the leftover newline before reading the real name.
:::

Type the age, press Enter, and then type the name. `nextInt()` reads `17` and leaves the newline, the extra `scanner.nextLine()` consumes that newline, and the second `nextLine()` reads `Rahul`.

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

Without that extra `scanner.nextLine()`, `name` would be `""` because it would only read the leftover newline.

## Common mistakes

- Forgetting `import java.util.Scanner;`: `Scanner` is in `java.util`, not imported automatically like `String` or `System`.
- Calling `nextInt()` when the user types words: `nextInt()` expects whole-number digits and crashes with `InputMismatchException` on text.
- Opening two `Scanner` instances on `System.in`: they buffer independently and steal input from each other.
- Closing a `Scanner(System.in)` and then trying to read from `System.in` again in the same program: closing it shuts down `System.in` for the rest of the process.

## Summary

- **Wait for input:** A `Scanner` on `System.in` pauses the program until the user types and presses Enter.
- **Line:** `nextLine()` reads the entire line as a `String` and consumes the newline.
- **Number:** `nextInt()` reads a whole number and leaves the trailing newline in the buffer.
- **Store:** Save the returned value in a matching variable type before printing or computing with it.
- **One scanner:** Keep one `Scanner` on `System.in` and don't close it in small programs.

Next, you will use the values you read—like an age—to choose which code path runs using **conditionals**.

## Practice

1. A program should greet whatever name is typed. Why is `System.out.println("Hello, Meera");` the wrong approach?

:::answer
Hardcoding `"Meera"` greets only Meera even when someone else uses the program. Instead, read the name into a `String` with `scanner.nextLine()` and concatenate it with `"Hello, "` so the same compiled class works for any user.
:::

2. `nextInt()` runs and the user types `84 marks`. What does `marks` hold?

:::answer
`marks` holds `84`. `nextInt()` stops at the space after `84`, leaving `marks` in the stream for a later `next()` or `nextLine()` call—the `int` variable never receives the word.
:::

## Interview Q&A

:::qa
What does Scanner read from in a terminal program?
---
It reads from whatever input source you pass to its constructor—`new Scanner(System.in)` reads standard input (the keyboard) and blocks on `nextLine()` or `nextInt()` until input arrives. Files or network requests use different sources and APIs.
:::

:::qa
Why does nextLine sometimes return an empty string after nextInt?
---
`nextInt()` reads only the integer digits and leaves the trailing newline in the buffer. The next `nextLine()` immediately sees that newline and returns `""`. Clear it with an extra `scanner.nextLine()`, or read everything with `nextLine()` and parse numbers separately.
:::

:::qa
Should you close a Scanner on System.in?
---
Not in short programs or when anything else in the process still needs standard input, because calling `close()` on a `Scanner(System.in)` closes `System.in` for the entire JVM. (You *do* close scanners opened on files, which we cover later.)
:::

:::qa
What exception occurs if nextInt receives letters?
---
`InputMismatchException`—the input token isn't a valid whole number for `int`, so the program stops unless you handle it. You can validate input by reading a line with `nextLine()` first or checking `hasNextInt()`.
:::

:::qa
Is Scanner how a Spring service reads a JSON request body?
---
No. `Scanner` is for simple stream/terminal input, whereas a web framework like Spring Boot reads HTTP requests over the network and deserializes JSON into Java objects automatically.
:::
