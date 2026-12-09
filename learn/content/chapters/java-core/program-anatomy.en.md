---
title: The Shape of a Program
slug: program-anatomy
section: java-core
description: A Java program that you run starts in main, inside a class, and System.out.println writes one line from there.
tags: [class, main, println]
template: concept
---

## Why it matters

Right words in the wrong order mean the file never starts. The JVM looks up one exact `main` header. It ignores a method named `Main`.

If a log uses `print` instead of `println`, two events stick on one row. The person reading it cannot see where one request ended. A log is the list a program writes while it runs.

An interviewer wants `public`, `static`, `void`, `main`, and `String[] args` as separate reasons. One memorised line is not enough. They also want `print` versus `println`.

## Definition

A Java program you run starts in a method named `main`. That method sits inside a class. The class is the named box that holds the program. The JVM looks for `main` and calls it.

`System.out.println` writes one line of text from that method to the terminal. Then it moves to the next line. The terminal is the screen where the text shows up.

Tiny example: `System.out.println("Order: paneer roll");` inside `main` prints that line and stops at the end of the line.

## How it works

### The class is the named container

`public class OrderSlip` declares a public class. The file must be `OrderSlip.java`. `public` means the JVM is allowed to see this class. The JVM comes from outside the file.

Keep one public class in the file while you are learning. A class is the box for the method. The fuller idea, a blueprint for many objects, waits until the classes chapter. Here the class is the required wrapper around `main`. A wrapper is the outer box. Without it, the method does not run on its own.

### The main header, one word at a time

The JVM looks for this header: `public static void main(String[] args)`.

`public` lets the JVM call the method from outside the class.

`static` means the method belongs to the class. It can run before you learn `new`. You have not built objects yet, so `static` is what makes `main` reachable on day one. Objects are a later chapter.

`void` means `main` does not hand a value back to the JVM. It does work, such as printing, and then ends.

The name `main` is the one the JVM searches for.

`String[] args` is a list of extra words from the command line. You can ignore the words today. You cannot delete the parameter. A different header is a different method. The JVM will not treat it as the start.

### println and print

`System` is a class in the standard library. `out` is the stream connected to your terminal. A stream is the path the text takes on its way out.

`println` writes the text and then a newline. `print` writes the text and leaves the cursor on the same line. `println()` with empty parentheses writes only the newline.

Use `println` until you mean to stay on one line.

Where you'll see this in a real job: a service log is a sequence of lines. A service is a program that keeps answering requests. A missing newline glues two events into one unreadable row.

### print, println, and printf

| | print | println | printf |
| --- | --- | --- | --- |
| What it is | Writes text and stays on the line | Writes text and ends the line | Writes a format string with slots |
| Syntax | `System.out.print("Gate ")` | `System.out.println("Walk in")` | `System.out.printf("Marks: %d%n", 86)` |
| When to use | Building one line from pieces | Logs, slips, and normal output | A number that needs a fixed shape |
| Performance or memory | Tiny; no extra object beyond the text | Same, plus a newline | Parses a format; fine for a log line |
| Common pitfall | The next log sticks to this one | A blank line if you call it twice | `%d` with a `double`, or forgetting `%n` |

Which one should I pick? Use `println` until you mean to stay on the line. Use `print` to glue words. Use `printf` when the shape of a number matters, such as two digits after the point. `%n` is the newline. Do not assume `\n` is the same on every operating system.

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
