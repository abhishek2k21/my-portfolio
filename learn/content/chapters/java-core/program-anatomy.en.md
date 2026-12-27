---
title: The Shape of a Program
slug: program-anatomy
section: java-core
description: Every runnable Java program starts in main inside a class, and System.out writes lines to standard output.
tags: [class, main, println]
template: concept
---

## Why it matters

Everything in your `.java` file can be spelled right, and the JVM will still refuse to start if you write `Main` with a capital `M` or drop `String[] args`. Similarly, calling `print` instead of `println` in a service glues separate log entries onto one unreadable line.

CLI tools and backend services rely on `String[] args` for startup flags and standard output for structured logs, so knowing *why* each piece of the entry point exists saves you from memorizing it blindly.

## Definition

Every runnable Java program begins inside a method named **`main`**, wrapped inside a **`class`**. If that class is declared `public` (as ours are), its name must match the `.java` file name exactly; a non-public top-level class has no such rule.

`public static void main(String[] args)` is the standard entry-point signature the JVM looks for at startup, and `System.out.println(...)` is how you write a line of text to the terminal and move the cursor to the next line.

## How it works

### Why Java wraps everything in a class

If you've seen Python or C, you might wonder: why can't I just write `System.out.println("Hi")` at the top of a file? Java is strictly object-oriented at its structural level—it does not allow loose top-level functions floating outside a class. Every executable statement has to live inside a method, and every method has to live inside a `class`. When you declare `public class OrderSlip`, you're giving that container a name, which is why `javac` insists the file is named `OrderSlip.java`.

### Breaking down `public static void main(String[] args)` from first principles

Don't just memorize those five tokens—each one answers a specific question the JVM has when it loads your class:

- **`public`**: The JVM lives outside your class and package. If `main` isn't `public`, the JVM isn't allowed to call it.
- **`static`**: Think about startup—when you run `java OrderSlip`, no object of `OrderSlip` has been created with `new` yet! Making `main` `static` attaches it to the class itself so the JVM can call `OrderSlip.main(...)` without instantiating anything first.
- **`void`**: Once `main` finishes, the program is done. `main` doesn't hand a return value back to the JVM, so its return type is `void`.
- **`main`**: This is simply the exact lowercase method name the JVM is hardcoded to search for. Write `Main` and the JVM treats it as an ordinary method, not the entry point.
- **`String[] args`**: Any extra words you pass after the class name in the terminal (like `java SlipArgs Rahul 3`) get packed into this `String` array so your program can read startup arguments. If you omit `String[] args`, Java treats it as a completely different overloaded method and the JVM won't run it.

One detail interviewers love asking: swapping the two modifiers to `static public void main(String[] args)` is **not** a compile error—it compiles and runs normally (`public static` is simply the standard convention), whereas the return type `void` must stay right before `main`.

### `print` vs `println` vs `printf`

| | print | println | printf |
| --- | --- | --- | --- |
| What it is | Writes text, stays on same line | Writes text, adds newline | Writes formatted string with placeholders |
| Syntax | `System.out.print("Gate ")` | `System.out.println("Walk in")` | `System.out.printf("Marks: %d%n", 86)` |
| When to use | Stitching one line from pieces | Logs, slips, standard output | Fixed decimals (`%.2f`) or aligned tables |
| Common pitfall | Next log sticks to this line | Calling `println()` with no args prints a blank line (two `println("x")` calls do not) | Using `%d` for a `double` (also: `\n` works, but `%n` is preferred as the platform line separator) |

Default to `println` for normal output, reach for `print` when you're stitching one line together in pieces, and use `printf` with `%n` (the platform-specific line separator: `\n` on Linux/macOS and `\r\n` on Windows) whenever you need clean decimal formatting.

## Example

First, print two separate lines and see how `print` vs `println` controls line breaks.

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

Both `print` calls share the same line, the empty `println()` ends it, and `Walk in` starts on a fresh line.

Next, format numbers with `printf` (`%d` for `int`, `%.2f` for two decimal places, `%n` for newline).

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

`%.2f` pads `18.5` to `18.50`. Mismatching a specifier (for example, passing `18.5` to `%d`) throws an exception at runtime.

Finally, read startup arguments passed via `String[] args` (`java SlipArgs Rahul 3`).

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

`args.length` is `2`, with `"Rahul"` at `args[0]` and `"3"` at `args[1]`.

### Try it yourself

You want `Counter: 4` and `Order: paneer roll` on one line separated by a space. Which calls do you use?

:::answer
Use `System.out.print("Counter: 4");`, then `System.out.println(" Order: paneer roll");`. Using `println` on the first call would split them across two lines.
:::

## Common mistakes

- Writing `Main(String[] args)` with a capital `M`—the JVM only recognizes lowercase `main`.
- Dropping `String[] args` or changing the `void` return type (note that swapping modifiers to `static public void main(String[] args)` actually compiles and runs fine, whereas `void` must stay right before `main`).
- Using `print` for log lines so separate messages merge onto a single row.
- Putting executable statements directly inside the `class` body instead of inside `main` or another method.

## Summary

- A runnable Java program starts in `main` inside a `class`; only a `public` top-level class must match the `.java` file name.
- `public` lets the JVM access `main`, `static` lets it run without an object, and `void` returns nothing.
- `String[] args` receives command-line arguments and must remain in the `main` signature.
- `println` appends a newline, `print` stays on the same line, and `printf` formats values using `%d`, `%.2f`, and `%n`.
- Executable statements belong inside methods, not directly in the class body.

## Practice

1. `OrderSlip.java` compiles cleanly, but `java OrderSlip` says it cannot find `main`. The header is `public static void Main(String[] args)`. What is wrong?

:::answer
`Main` has a capital `M`. Java is case-sensitive and the JVM specifically looks for lowercase `main(String[] args)`. Rename `Main` to `main` and recompile.
:::

## Interview Q&A

:::qa
Why is main declared static?
---
The JVM invokes `main` at startup before any objects exist. Making `main` `static` binds it to the class itself so the JVM can call it without instantiating the class with `new`.
:::

:::qa
What does each keyword in public static void main(String[] args) mean?
---
`public` allows external access by the JVM, `static` lets it run without an object, `void` means no return value, `main` is the exact entry-point name, and `String[] args` holds command-line arguments.
:::

:::qa
What is the difference between print, println, and printf?
---
`print` leaves the cursor on the same line, `println` appends a newline, and `printf` formats values with placeholders like `%d`, `%.2f`, and `%n`.
:::

:::qa
What happens if a public class name doesn't match its .java filename?
---
`javac` rejects it with a compile error. A `public class` must be saved in a `.java` file with the exact same name, including capitalization.
:::

### Say this in the interview:

- "The JVM looks for `public static void main(String[] args)` as the standard entry point without creating an object first."
- "Modifier order on `main` is flexible—`static public void main(String[] args)` compiles and runs the same way."
- "`System.out.println` prints text and appends a newline, whereas `System.out.print` keeps the cursor on the same line."
