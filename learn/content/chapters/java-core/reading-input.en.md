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

The program asks for a name. Guess the output if the person types Meera and presses Enter.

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

`import` makes `Scanner` visible. `new Scanner(System.in)` attaches it to the keyboard. `nextLine` returns `Meera`. The `+` joins the fixed greeting and the name into one `String`, which `println` writes. If the person types `Arjun`, the line is `Hello, Arjun`. The class file did not change.

Now the program asks for marks. Guess the output if the person types 84.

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

`nextInt` parses the digits into an `int` and stores them in `marks`. The print shows the number, not the word "marks." If the person types `eighty`, `nextInt` cannot parse it and the program fails with an input mismatch. The type of the slot and the shape of the typing have to agree.

### Try it yourself

You need the age first and then the name, and you call `nextInt` for the age, then `nextLine` for the name. The name comes back empty. Why?

:::answer
`nextInt` leaves the newline sitting in the stream. The following `nextLine` reads that leftover empty piece and returns an empty string. Read the name with `nextLine` first, or after `nextInt` call `nextLine` once to discard the leftover line and then call `nextLine` again for the real name.
:::

Type the age, press Enter, then the name. `nextInt` reads 17 and leaves the newline. The extra `nextLine` eats that newline. The next `nextLine` reads Rahul. `+` joins the greeting, which you met with operators.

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

Skip the extra `nextLine` and the name comes back empty, because that call consumes only the leftover newline. The fix is the extra call, shown above, not a second scanner.

## Common mistakes

- Forgetting `import java.util.Scanner;`. The name `Scanner` is not in the default names.
- Calling `nextInt` when the person typed a word. The parse fails. The slot is an `int`, so the text must be digits.
- Opening two scanners on `System.in` and handing half the line to the other one.
- Closing the scanner and then reading `System.in` again in the same process. Closing this scanner closes standard input.

## Summary

- **Pause.** A `Scanner` on `System.in` waits until the person types and presses Enter.
- **Line.** `nextLine` returns the whole line as a `String`, without the newline character.
- **Number.** `nextInt` returns a whole number and leaves the rest of the line, including the newline.
- **Store.** Put the result in a variable of the matching type, then print or calculate.
- **One scanner.** Keep one scanner on `System.in`, and do not close it in a short program just to be tidy.

Next, a typed age can decide a path: vote, or not yet. Input fills the slot. A conditional chooses the line.

## Practice

1. The program should greet whatever name is typed. Why is `System.out.println("Hello, Meera");` the wrong fix?

:::answer
That line always greets Meera, even when Arjun is at the desk. Read with `nextLine` into a `String`, then join that variable to the greeting. Recompiling a new literal for each student is not input.
:::

2. `nextInt` runs and the person types `84 marks`. What does `marks` hold if the variable is the `nextInt` result?

:::answer
It holds 84. `nextInt` stops at the space and parses the digits. The word `marks` is still waiting in the stream. A later `nextLine` or `next` would see it. The `int` variable never contains the word.
:::

## Interview Q&A

:::qa
What does Scanner read from in a terminal program?
---
From the source you pass to the constructor. `new Scanner(System.in)` reads the keyboard, standard input. The program blocks on `nextLine` or `nextInt` until input arrives. A file or a network request is a different source and usually a different set of calls. You will meet those calls later.
:::

:::qa
Why does nextLine sometimes return an empty string after nextInt?
---
`nextInt` reads the number and stops before the newline. The newline remains. The next `nextLine` consumes that empty remainder and returns "". Discard that leftover with an extra `nextLine`, or read lines only and parse the number from the line.
:::

:::qa
Should you close a Scanner on System.in?
---
Not in a short teaching program, and not if anything else in the process still needs standard input. `close` on that scanner closes `System.in`. Ending `main` is enough. Close scanners you opened on files in a later chapter, because those are not the process-wide keyboard.
:::

:::qa
What exception do you see if nextInt receives letters?
---
An input mismatch. The token is not a whole number, so it cannot be stored in an `int`. The program stops unless you catch that failure, which you have not learned yet. Validate by reading a line and checking the text, or tell the person to type digits.
:::

:::qa
Is Scanner how a Spring service reads a JSON body?
---
No. `Scanner` is a convenient reader for a stream, usually the terminal in this course. A web service reads the HTTP request through the framework. HTTP is the way the request arrives. JSON is one text shape for the data. The framework is the library that reads the request for you. Spring is a later toolkit. The shared idea is only that bytes come in and become a value. The class you call is not `Scanner`.
:::
