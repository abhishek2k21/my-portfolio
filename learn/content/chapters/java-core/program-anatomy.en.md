---
title: The Shape of a Program
slug: program-anatomy
section: java-core
description: Every runnable Java program starts in main inside a class, and System.out writes lines to standard output.
tags: [class, main, println]
template: concept
---

## Why it matters

Right words in the wrong signature mean the JVM refuses to start—it looks for lowercase `main(String[] args)` and ignores `Main`. Similarly, using `print` instead of `println` glues separate log lines onto one row, making production logs unreadable.

Where you'll see this in a real job: CLI tools and services read startup flags from `String[] args` and emit structured log lines via standard output.

## Definition

Every runnable Java program starts in a method named **`main`**, wrapped inside a **`class`** whose name matches the `.java` file.

- `public static void main(String[] args)` is the exact entry point the JVM calls first.
- `System.out.println(...)` prints text to the terminal and ends the line.

## How it works

### 1. The Class Wrapper

`public class OrderSlip` declares a public container, so the file must be `OrderSlip.java`. Java does not allow loose top-level functions—every executable statement lives inside a method, and every method lives inside a class.

### 2. Breaking Down `public static void main(String[] args)`

- **`public`:** Lets the JVM call `main` from outside your class.
- **`static`:** Allows the JVM to run `main` on the class itself before any objects are created.
- **`void`:** Means `main` returns no value back to the JVM.
- **`main`:** Exact lowercase entry-point name the JVM searches for.
- **`String[] args`:** Array of command-line arguments passed at startup. Removing it creates a different method that the JVM won't run.

### 3. `print` vs `println` vs `printf`

| | print | println | printf |
| --- | --- | --- | --- |
| What it is | Writes text, stays on same line | Writes text, adds newline | Writes formatted string with placeholders |
| Syntax | `System.out.print("Gate ")` | `System.out.println("Walk in")` | `System.out.printf("Marks: %d%n", 86)` |
| When to use | Stitching one line from pieces | Logs, slips, standard output | Fixed decimals (`%.2f`) or aligned tables |
| Common pitfall | Next log sticks to this line | Extra blank line if called twice | Using `%d` for `double` or `\n` instead of `%n` |

Which one should you pick? Default to `println` for normal lines, use `print` when building a single line in pieces, and use `printf` with `%n` (OS-independent newline) for formatted numbers.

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

- Both `print` calls share the same line, the empty `println()` ends it, and `Walk in` starts on a fresh line.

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

- `%.2f` pads `18.5` to `18.50`. Mismatching a specifier (e.g., `%d` with `18.5`) throws an exception at runtime.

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

- `args.length` is `2`, with `"Rahul"` at `args[0]` and `"3"` at `args[1]`.

### Try it yourself

You want `Counter: 4` and `Order: paneer roll` on one line separated by a space. Which calls do you use?

:::answer
Use `System.out.print("Counter: 4");`, then `System.out.println(" Order: paneer roll");`. Using `println` on the first call would split them across two lines.
:::

## Common mistakes

- **Capitalizing `Main`:** The JVM only recognizes lowercase `main(String[] args)`.
- **Swapping modifier order carelessly:** Stick to `public static void main(String[] args)`.
- **Using `print` for logs:** Missing newlines merge separate log entries onto one line.
- **Writing statements outside a method:** Executable code must sit inside `main` (or another method), never directly inside the class body.

## Summary

- A runnable Java program starts in `main` inside a `class` whose name matches the `.java` file.
- `public` lets the JVM access `main`, `static` lets it run without an object, and `void` returns nothing.
- `String[] args` receives command-line arguments and must remain in the `main` signature.
- `println` appends a newline, `print` stays on the same line, and `printf` formats values using `%d`, `%.2f`, and `%n`.
- Executable statements belong inside methods, not directly in the class body.

Next, you will store values like prices and counts in **variables** instead of hardcoding literals.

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
