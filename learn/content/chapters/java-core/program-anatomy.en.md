---
title: The Shape of a Program
slug: program-anatomy
section: java-core
description: A Java program that you run starts in main, inside a class, and System.out.println writes one line from there.
tags: [class, main, println]
template: concept
---

## Why it matters

Right words in the wrong order mean the file never starts—the JVM looks for one exact `main` header and completely ignores a method named `Main`.

Similarly, if a service log uses `print` instead of `println`, two separate events get glued onto a single row, making it hard to see where one request ended and the next began.

In interviews, you are expected to explain `public`, `static`, `void`, `main`, and `String[] args` individually rather than reciting the line from memory, as well as the practical difference between `print` and `println`.

## Definition

Every runnable Java program starts inside a method named `main`, which sits inside a **class**—the named container that holds your code. When you run the program, the JVM locates `main` and calls it first.

Inside `main`, `System.out.println` writes one line of text to the terminal and moves the cursor to the next line.

Tiny example: `System.out.println("Order: paneer roll");` inside `main` prints that exact text and ends the line.

## How it works

### The class is the named container

`public class OrderSlip` declares a public class, so the file must be named `OrderSlip.java`. The `public` keyword allows the JVM—which lives outside your file—to see and load this class.

Stick to one public class per file while you are learning. Later, in the classes chapter, you'll use classes as blueprints for objects; for now, think of the class as the required outer wrapper around `main`. Without it, a standalone method cannot run on its own.

### The main header, one word at a time

The JVM looks for this exact signature: `public static void main(String[] args)`.

- **`public`:** Lets the JVM call `main` from outside the class.
- **`static`:** Ties the method to the class itself so it can run *before* any objects are created (you haven't learned `new` or objects yet, so `static` makes `main` reachable on day one).
- **`void`:** Means `main` does not return a value back to the JVM—it runs its steps and finishes.
- **`main`:** The exact method name the JVM searches for as the entry point.
- **`String[] args`:** An array of extra command-line arguments passed when starting the program. You can ignore its contents for now, but you cannot remove it—changing the parameter list creates a different method, and the JVM won't treat it as the entry point.

### println and print

`System` is a built-in class from the standard library, and `out` is the output stream connected to your terminal.

- `println(...)` writes the text followed by a newline.
- `print(...)` writes the text and keeps the cursor on the same line.
- `println()` with empty parentheses prints just a blank newline.

Use `println` by default unless you intentionally want the next output to continue on the same line.

Where you'll see this in a real job: backend services write logs as a sequence of lines—missing a newline glues two separate request logs into one unreadable row.

### print, println, and printf

| | print | println | printf |
| --- | --- | --- | --- |
| What it is | Writes text and stays on the line | Writes text and ends the line | Writes a formatted string with placeholders |
| Syntax | `System.out.print("Gate ")` | `System.out.println("Walk in")` | `System.out.printf("Marks: %d%n", 86)` |
| When to use | Building one line from pieces | Logs, slips, and normal output | Numbers or tables needing fixed formatting |
| Performance or memory | Tiny; no extra object beyond the text | Same, plus a newline | Parses a format string; fine for log lines |
| Common pitfall | The next log sticks to this one | A blank line if called twice | Using `%d` with a `double`, or forgetting `%n` |

Which one should I pick? Use `println` for normal lines, `print` when stitching pieces onto one line, and `printf` when number formatting matters (like keeping two decimal places). Always use `%n` for newlines in `printf` rather than `\n`, since `%n` automatically adapts to the operating system.

## Example

Suppose the canteen needs a printed slip showing the dish and the counter. Guess the output before reading on: two lines, dish first.

```java OrderSlip.java run
public class OrderSlip {
    public static void main(String[] args) {
        // A canteen slip: one fact per line
        System.out.println("Order: paneer roll");
        System.out.println("Counter: 4");
    }
}
```

**Expected output**

```output
Order: paneer roll
Counter: 4
```

The class name matches the file (`OrderSlip.java`), and `main` is the entry point. The first `println` outputs the dish and ends the line, and the second outputs the counter on the next line—with no variables yet, the text inside quotes prints verbatim.

Now suppose the gate display must show `Gate A` on one line and `Walk in` on the next. Guess where the line break happens.

```java PrintVersusPrintln.java run
public class PrintVersusPrintln {
    public static void main(String[] args) {
        // print stays on the line; println ends it
        System.out.print("Gate ");
        System.out.print("A");
        System.out.println();
        System.out.println("Walk in");
    }
}
```

**Expected output**

```output
Gate A
Walk in
```

The two `print` calls share the same line, including the trailing space after `Gate`. The empty `println()` ends that line, and the final `println` writes `Walk in` on its own line. Switching to `println` too early would drop `A` onto a separate line.

### Try it yourself

You want `Counter: 4` and `Order: paneer roll` on one line separated by a space. Which calls do you use?

:::answer
Use `print` for the counter, `print` for the space and order, and then `println` to finish the line. Two `println` calls would stack them on separate lines, while using only `print` leaves the cursor hanging at the end of the line so the next output sticks to it.
:::

Next, guess these two lines: `%d` formats an `int`, `%.2f` keeps two digits after the decimal point, and `%n` ends the line.

```java PrintfDemo.java run
public class PrintfDemo {
    public static void main(String[] args) {
        // %d is an int, %.2f is a double with two decimals, %n ends the line
        System.out.printf("Marks: %d%n", 86);
        System.out.printf("Fee: %.2f%n", 18.5);
    }
}
```

**Expected output**

```output
Marks: 86
Fee: 18.50
```

`86` prints without decimals because `%d` is for whole numbers, while `18.5` becomes `18.50` because `%.2f` forces two decimal places. If you swap the specifiers, the program throws an exception at run time—the format specifier and the argument type must match.

Any extra words passed after the class name arrive in `args`. Here the command is `java SlipArgs Rahul 3`, so `args.length` tells you how many words arrived and `args[0]` holds the first one.

```java SlipArgs.java run args:Rahul|3
public class SlipArgs {
    public static void main(String[] args) {
        // args are the words after the class name
        System.out.println(args.length);
        System.out.println(args[0]);
        System.out.println(args[1]);
    }
}
```

**Expected output**

```output
2
Rahul
3
```

`Rahul` is not a hardcoded variable—it is command-line text the launcher placed into `args`. If you run `java SlipArgs` without those two extra words, `args.length` is `0` and reading `args[0]` crashes (we will cover array bounds in the Arrays chapter).

## Common mistakes

- Writing `static void public main`: the modifier order is part of the signature the JVM looks for, so stick to `public static void main(String[] args)`.
- Naming the method `Main`: Java is case-sensitive, and the JVM only treats lowercase `main` as the entry point.
- Using `print` and wondering why the next log appears on the same line: `print` never adds a newline.
- Placing print statements directly inside the class outside `main`: executable statements must live inside a method, and the JVM starts in `main`.

## Summary

- **Entry point:** A runnable Java program starts in `main`, inside a class whose name matches its `.java` file.
- **`public`:** Allows the JVM to see and call `main` from outside the class.
- **`static` and `void`:** `static` lets the JVM call `main` without creating an object first, and `void` means `main` returns nothing.
- **`args`:** `String[] args` must stay in the `main` signature even when your program does not read command-line arguments.
- **Lines:** `println` ends the current line, whereas `print` keeps the cursor on the same line.

Next, you will store values like the dish name and counter number in named memory slots—called **variables**—instead of hardcoding them inside quotes.

## Practice

1. The file compiles cleanly, but `java OrderSlip` says it cannot find `main`. The method is written `public static void Main(String[] args)`. What is wrong?

:::answer
The method is named `Main` with a capital `M`. The JVM specifically looks for lowercase `main` with a `String[] args` parameter, so renaming `Main` to `main` fixes it while keeping the class name `OrderSlip`.
:::

2. A log line should read `OK saved` on a single line, but the code uses two `println` calls. What do you change?

:::answer
Change the first call to `print("OK ")` so it stays on the same line, and keep `println("saved")` on the second call to finish the line afterward. Two `println` calls always produce two separate lines.
:::

## Interview Q&A

:::qa
Why is main static?
---
The JVM needs to call an entry-point method before your program has created any objects. Marking `main` as `static` ties it to the class itself so the JVM can invoke it without `new`. (Other methods you write later don't all need to be `static`—only `main` needs it as the entry point.)
:::

:::qa
What does each word in public static void main(String[] args) do?
---
`public` lets the JVM call it from outside the class, `static` lets it run without an object instance, `void` means it returns no value, `main` is the exact entry-point name the JVM searches for, and `String[] args` holds any command-line arguments passed at startup. Dropping or changing `String[] args` prevents the JVM from recognizing it as the entry point.
:::

:::qa
What is the difference between print and println?
---
`print` writes text and leaves the cursor on the same line, while `println` writes text followed by a newline (and an empty `println()` prints just a blank newline). Use `println` by default for logs and slips unless you are intentionally building one line from multiple calls.
:::

:::qa
Why is the program wrapped in a class if we only wanted to print one line?
---
In Java, executable statements live inside methods, and methods live inside classes—there are no loose top-level scripts. The class acts as the required container, `main` is the entry-point method the JVM calls, and `System.out.println` is the statement inside it.
:::

:::qa
What happens if the class is public and the file name differs?
---
`javac` rejects the file with a compile error. A `public class` must be saved in a `.java` file with the exact same name, including capitalization, so you must rename either the file or the class before compiling again.
:::
