---
title: Reading Input
slug: reading-input
section: java-core
description: Scanner reads a line or a whole number from the keyboard and stores it in a variable you already know how to use.
tags: [scanner, input]
template: concept
---

## Why it matters

A greeting baked into the file cannot greet the next person. `nextInt` followed by `nextLine` often returns an empty name, because the newline was left in the stream. The stream is the line of characters waiting to be read.

A command-line tool that reads an order id hits this. A web handler does not use `Scanner` at all. A web handler is the part that reads a request from another computer, not from the keyboard.

An interviewer wants `nextLine` versus `nextInt`. They want that leftover newline. They also want why closing a `Scanner` on `System.in` closes input for the whole process.

## Definition

`Scanner` reads text from a source. In this chapter the source is the keyboard, `System.in`. You ask it for the next line, or for the next whole number. You store the answer in a variable.

The program pauses at that ask until the person presses Enter. You did not write the name into the file ahead of time. You read it.

Tiny example: `String name = scanner.nextLine();` waits for one line and stores it in `name`.

## How it works

### Constructing a Scanner

`import java.util.Scanner;` tells the compiler where the class lives. `Scanner scanner = new Scanner(System.in);` builds a scanner tied to the keyboard.

`new` asks for an object. You have not studied objects as a topic yet. Here it only means make one scanner attached to input.

One scanner for `System.in` is enough in `main`. Do not construct a second one on the same stream while you are learning. They share the stream and steal pieces of the line from each other.

### nextLine and nextInt

`nextLine` reads until Enter. It returns the whole line as a `String`, without the newline. `nextInt` reads a whole number and stops at the next whitespace. It does not consume the rest of the line.

That leftover newline is why `nextInt` followed immediately by `nextLine` often looks like an empty name. This chapter uses one call per program so you see each method alone. When you mix them, call an extra `nextLine` to finish the leftover line. Or read everything with `nextLine` and convert later.

The program blocks. If nobody types, it sits there. In these examples the input is supplied as Meera or 84 so the output is fixed. On your machine you type the same text and press Enter. Do not blame the program for a mistyped age. First type the same digits the example names.

Do not close a `Scanner` wrapped around `System.in` in these small programs. Closing it closes the standard input for the rest of the process. Let the program end. The operating system reclaims it.

Where you'll see this in a real job: a command-line tool reads an order id from the operator. A web service does not use `Scanner` on a keyboard. A web service is a program that reads a request from another program. It reads that request another way. Learn `Scanner` for the terminal. Do not drag it into a server handler. A server handler is the part that reads that request. Its code is a later chapter.

### nextInt and nextLine

| | nextInt | nextLine |
| --- | --- | --- |
| What it is | Reads one whole number | Reads the rest of the line, including spaces |
| Syntax | `int marks = scanner.nextInt();` | `String name = scanner.nextLine();` |
| When to use | A single age or mark, digits only | A name, or any text that may contain spaces |
| Performance or memory | Stops at whitespace; leaves the newline | Consumes through the newline |
| Common pitfall | Letters throw an input mismatch | After `nextInt`, the next `nextLine` is often empty |

Which one should I pick? Read a name with `nextLine`. Read a lone number with `nextInt`. If you need both, call `nextLine` once after `nextInt` to drop the leftover newline, then `nextLine` again for the real text. The leftover exists because `nextInt` stops at the newline and does not eat it.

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
