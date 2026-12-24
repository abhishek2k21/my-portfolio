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

The canteen wants a slip with the dish and the counter. Guess the output. Two lines, dish first.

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

The class name matches the file. `main` is the start. The first call writes the dish and ends the line. The second writes the counter and ends the line. There is no variable yet. The text in quotes is exactly the text on screen.

Now the gate display must show `Gate A` on one line and `Walk in` on the next. Guess where the line break falls.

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

The two `print` calls share a line, including the space after `Gate`. The empty `println` ends that line. The last `println` writes `Walk in` on its own line. Swap in `println` too early and `A` drops to the next line.

### Try it yourself

You want `Counter: 4` and `Order: paneer roll` on one line with a space between them. Which calls do you use?

:::answer
Use `print` for the counter, `print` for a space and the order, then `println` to finish the line. Two `println` calls would stack the facts. `print` alone never ends the line, so the next output would stick to this one.
:::

Guess the two lines. `%d` is the int. `%.2f` keeps two digits after the point. `%n` ends the line.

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

`86` is not printed as `86.00`, because `%d` is a whole number. `18.5` becomes `18.50` because `%.2f` asks for two places. Swap the specifiers and the program fails at run time. The format and the value have to agree.

The words after the class name arrive in `args`. This command is `java SlipArgs Rahul 3`. `args.length` is how many words arrived. `args[0]` is the first word.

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

`Rahul` is not a variable you declared. It is text the launcher put in the array. If you run `java SlipArgs` with no extra words, `args.length` is 0 and `args[0]` does not exist. That is the same bounds idea an array chapter will name. Here, pass the two words.

## Common mistakes

- Writing `static void public main`. The order of the header is part of the signature the JVM looks up. Follow `public static void main(String[] args)`.
- Naming the method `Main`. The JVM wants the lowercase name. A capital M is a method the JVM does not start.
- Using `print` and then wondering why the next log sits on the same line. `print` does not add a newline.
- Putting the print statements outside `main` and expecting them to run. The JVM calls `main`. Code left outside a method is not a script.

## Summary

- **Start.** A program you run begins in `main`, inside a class whose file name matches.
- **public.** The JVM can see and call a public method.
- **static and void.** `static` runs without an object. `void` means `main` does not return a value.
- **args.** `String[] args` must stay in the header even when you ignore the words.
- **Lines.** `println` ends the line. `print` does not.

Next you store the dish and the counter in named slots instead of typing them only inside quotes. Those slots are variables.

## Practice

1. The file compiles, and `java OrderSlip` says it cannot find `main`. The method is written `public static void Main(String[] args)`. What is wrong?

:::answer
The name is `Main` with a capital M. The JVM looks for `main` in lowercase, with the parameter `String[] args`. Rename the method. The class can still be `OrderSlip`. Only the method name was wrong.
:::

2. A log should read `OK` and then `saved` on the same line. The code uses two `println` calls. What do you change?

:::answer
Change the first call to `print` so it does not end the line, and keep `println` on the second call if you want the line to finish after `saved`. Two `println` calls always produce two lines.
:::

## Interview Q&A

:::qa
Why is main static?
---
The JVM must call a starting method before your program has created an object. `static` means the method is tied to the class, so the call does not need `new`. You will learn objects later. `main` stays static because it is the entry, not because every method should be static.
:::

:::qa
What does each word in public static void main(String[] args) do?
---
`public` lets the JVM call it. `static` lets the call happen without an object. `void` means no value is returned. `main` is the required name. `String[] args` holds extra command-line words. Drop or reorder those pieces and the JVM will not treat the method as the start.
:::

:::qa
What is the difference between print and println?
---
`print` writes text and leaves the cursor on that line. `println` writes text and then a newline. An empty `println()` writes only the newline. Logs and slips are easier to read with `println` until you deliberately build one line from several calls.
:::

:::qa
Why is the program wrapped in a class if we only wanted to print?
---
Java puts executable code in methods, and methods live in classes. There is no loose script at the top of the file that runs by itself. The class is the container. `main` is the method the JVM calls. The print is a statement inside that method.
:::

:::qa
What happens if the class is public and the file name differs?
---
`javac` rejects the file. A public class must sit in a file of the same name, capitals included. Either rename the file or rename the class so they match, then compile again. The JVM never sees a class file that the compiler refused to write.
:::
