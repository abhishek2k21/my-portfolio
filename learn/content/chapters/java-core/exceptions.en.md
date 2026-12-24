---
title: Exceptions
slug: exceptions
section: java-core
description: An exception is a failure you can catch. Checked failures must be declared. Unchecked ones need not. finally and close still run.
tags: [exceptions, try, checked]
template: concept
---

## Why it matters

A fee method that returns `-1` for a bad amount forces every caller to remember that magic number, and sooner or later someone will accidentally add `-1` into a total. A thrown failure cannot be added into a sum by mistake: the caller must either handle it explicitly, or the program stops at a named point. Interviewers expect you to know checked versus unchecked exceptions, `throw` and `throws`, custom exception classes, and `finally` or try-with-resources so resources still close. Where you'll see this in a real job: a payment method rejects a negative amount with a named failure instead of returning a sentinel value that the next line might sum.

## Definition

An exception is an object that signals an operation failed. `throw` sends that object, `try` watches a block of code, `catch` handles a specific exception type, and `finally` runs afterward whether the `try` succeeded or the `catch` ran.

Tiny example: `pay(-5)` throws `BadFee`, the `catch` block prints `negative`, and `finally` prints `done`.

## How it works

### throw and the two families

Executing `throw new BadFee("negative")` creates the exception object and exits the method immediately, skipping any remaining lines in that method. Because `BadFee extends Exception`, it is a checked exception: `pay` must declare `throws BadFee`, and every caller must either catch it or declare `throws` too. The compiler enforces that rule and refuses to compile if you forget it, because a checked exception represents a failure the caller is not allowed to ignore silently.

`BadSlot extends RuntimeException`, making it an unchecked exception. The `at` method does not need `throws`, and while a caller may still catch it, the compiler does not force a `catch`. Unchecked exceptions are meant for broken calls in your own code—such as passing an index past the end—where you should fix the bug rather than wrapping every line in `try`. Checked exceptions are meant for recoverable failures that a careful caller must handle, like bad input such as a negative fee.

Never catch `Exception` and leave the block empty. An empty `catch` swallows the reason for the failure and lets the program continue as if the fee were valid. Our examples print `getMessage()` as the smallest honest handler, while a real service would log or report that message instead of throwing it away.

| | checked | unchecked |
| --- | --- | --- |
| What it is | A failure the caller must face | A failure that usually means a bug |
| Syntax | `extends Exception`, and `throws` | `extends RuntimeException`, no `throws` required |
| When to use | Bad input the caller can correct | A broken index or a null you should not have passed |
| Performance or memory | An object, only on the failure path | An object, only on the failure path |
| Common pitfall | Declaring `throws Exception` on everything | An empty catch that hides it |

Which one should you pick? Use a checked exception for a negative fee because the caller must decide how to respond, and use an unchecked exception for an out-of-bounds index because the caller should never have asked for it. Do not use checked exceptions for programming mistakes, and stop using magic return codes once you have `throw`.

### finally and close

The `finally` block runs after `try` completes, and it also runs after `catch` if an exception was caught. In `FeeCheck`, it prints `negative` and then `done`. Use `finally` for cleanup or logging that must happen either way, never to return a second value—putting `return` inside `finally` silently overwrites the real result from `try` or `catch`.

Try-with-resources is the cleaner form for any resource that must be closed. Writing `try (Gate gate = new Gate())` automatically calls `gate.close()` when the block ends, even if the block throws an exception. `Gate` implements `AutoCloseable` (from the interfaces chapter), so Java handles closing it without you writing a `finally` block just for `close()`. While `AutoCloseable.close()` is allowed to throw a checked exception, this `Gate.close()` does not, so the `try` needs no `catch`. The file I/O chapter will close real files the exact same way; here we close a `Gate` so you can see the mechanism without touching a disk.

Remember that the library card returned `false` when a shelf was full, which is still the right choice when "no" is an ordinary answer. Use `throw` when continuing would be a lie—such as accepting a negative fee—and do not wrap every `if` in a `try` block. Returning `false` for a normal check is honest; swallowing an exception in an empty `catch` is not.

## Example

`pay(-5)` throws a checked `BadFee` exception, and `finally` runs afterward. Predict both output lines.

```java FeeCheck.java run
public class FeeCheck {
    public static void main(String[] args) {
        // the catch prints the reason; finally still runs
        try {
            System.out.println(pay(-5));
        } catch (BadFee e) {
            System.out.println(e.getMessage());
        } finally {
            System.out.println("done");
        }
    }

    static int pay(int rupees) throws BadFee {
        if (rupees < 0) {
            throw new BadFee("negative");
        }
        return rupees;
    }
}

class BadFee extends Exception {
    BadFee(String message) {
        super(message);
    }
}
```

**Expected output**

```output
negative
done
```

`pay(-5)` throws before it can return, so `println(pay(-5))` is skipped and `-5` is never printed or added to a total. The `catch (BadFee e)` block handles the failure and prints `e.getMessage()` (`"negative"`), and then `finally` prints `"done"`. Because `BadFee` extends `Exception`, it is checked—removing the `catch` block (without adding `throws BadFee` to `main`) would fail to compile.

In the next example, an out-of-bounds index throws an unchecked `RuntimeException`. Predict the output.

```java SlotCheck.java run
public class SlotCheck {
    public static void main(String[] args) {
        // unchecked: no throws on at, the catch is a choice
        try {
            System.out.println(at(2));
        } catch (BadSlot e) {
            System.out.println(e.getMessage());
        }
    }

    static int at(int index) {
        if (index > 1) {
            throw new BadSlot("past end");
        }
        return index;
    }
}

class BadSlot extends RuntimeException {
    BadSlot(String message) {
        super(message);
    }
}
```

**Expected output**

```output
past end
```

Because `BadSlot` extends `RuntimeException`, `at` does not need a `throws` clause and the compiler does not force `main` to catch it. Here, `main` catches `BadSlot` to print `"past end"` cleanly, though in practice you should fix the caller so it never passes an invalid index like `2` to a two-slot shelf.

In the third example, try-with-resources closes `Gate` automatically when the `try` block exits. Predict both lines.

```java CloseGate.java run
public class CloseGate {
    public static void main(String[] args) {
        // close runs when the try block ends
        try (Gate gate = new Gate()) {
            System.out.println(gate.pass());
        }
    }
}

class Gate implements AutoCloseable {
    String pass() {
        return "in";
    }

    public void close() {
        System.out.println("closed");
    }
}
```

**Expected output**

```output
in
closed
```

`gate.pass()` prints `"in"`, and as soon as the `try` block finishes, Java automatically calls `gate.close()`, printing `"closed"` without needing a `finally` block. Even if `pass()` threw an exception, `close()` would still run before the exception propagated. Because `Gate.close()` declares no checked exceptions, no `catch` block is needed here.

Try it yourself. Suppose `pay(40)` is called inside the same `try / catch / finally` block as `FeeCheck`. What gets printed, and does `finally` still run?

:::answer
It prints `40` followed by `done`. `pay(40)` returns `40` normally without throwing `BadFee`, so the `catch` block is skipped, and `finally` still runs afterward because `finally` executes on both success and failure paths.
:::

## Common mistakes

- Returning `-1` for an invalid amount instead of throwing an exception, letting callers accidentally add `-1` into totals.
- Writing an empty `catch` block that swallows the exception and hides why the operation failed.
- Declaring `throws Exception` on every method just to silence the compiler instead of naming the specific exception type.
- Using a checked exception for a programming bug like an out-of-bounds index instead of an unchecked `RuntimeException`.
- Putting a `return` statement inside `finally`, which silently overwrites the return value (or exception) from `try` or `catch`.
- Calling `close()` only at the end of the `try` block instead of using try-with-resources, which skips closing if an exception is thrown.

## Summary

- **`throw` exits immediately:** Throwing an exception aborts the method without returning a value.
- **Checked (`extends Exception`):** Must be declared with `throws` and handled or propagated by the caller.
- **Unchecked (`extends RuntimeException`):** Does not require `throws` or `catch`; suited for programming bugs like invalid indices.
- **`finally` always runs:** Executes after `try` (and after `catch` if an exception was caught); never `return` from `finally`.
- **Try-with-resources:** Automatically calls `close()` on any `AutoCloseable` resource when the `try` block ends.

Next, you will apply try-with-resources to real files in File I/O, where checked `IOException`s must be handled cleanly.

## Practice

1. `pay(-5)` throws `BadFee("negative")` inside the `try / catch / finally` block from `FeeCheck`. What are the two lines printed?

:::answer
It prints `negative` followed by `done`. `pay(-5)` throws before returning, so `-5` is never printed; the `catch (BadFee e)` block prints `e.getMessage()`, and `finally` runs afterward to print `done`. Removing `catch` would fail to compile because `BadFee` is checked.
:::

2. `at(2)` throws `BadSlot`, which extends `RuntimeException`. Why can `at` omit `throws`, and what does the `catch` block in `SlotCheck` print?

:::answer
Because `RuntimeException` is unchecked, the compiler does not require `at` to declare `throws` or callers to catch it. `SlotCheck` chooses to catch `BadSlot` and prints `past end`, though the long-term fix is ensuring callers don't pass index `2` to a two-slot shelf.
:::

## Interview Q&A

:::qa
What is the difference between checked and unchecked exceptions?
---
A checked exception extends `Exception` (but not `RuntimeException`): methods that throw it must declare `throws`, and callers must either catch it or declare `throws` themselves. An unchecked exception extends `RuntimeException` and requires no `throws` or `catch`. Use checked exceptions for recoverable caller/input failures (like a negative fee) and unchecked exceptions for programming bugs (like an out-of-bounds index).
:::

:::qa
Why throw an exception instead of returning `-1` for a bad fee?
---
`-1` is a valid `int`, so a caller that forgets to check for it can accidentally add `-1` into a total. Throwing `BadFee` exits the method immediately without returning a value, and because it is checked, the compiler forces callers to handle it rather than silently ignoring the failure.
:::

:::qa
When does `finally` run?
---
`finally` runs after the `try` block finishes—and after `catch` if an exception was caught—whether `try` succeeded or threw. Never put a `return` inside `finally`, because it overrides any return value or exception from `try` or `catch`. Use `finally` for cleanup or logging, and prefer try-with-resources for closing `AutoCloseable` resources.
:::

:::qa
What does try-with-resources do?
---
`try (Gate gate = new Gate())` automatically calls `gate.close()` when the `try` block exits, whether normally or due to an exception, as long as `Gate` implements `AutoCloseable`. This eliminates boilerplate `finally` blocks for closing resources like files and streams.
:::

:::qa
What is wrong with an empty `catch` block?
---
An empty `catch` block catches the exception and discards it, letting the program continue as if the operation succeeded while hiding the failure message. Always log/report the error, handle it meaningfully, or let the exception propagate rather than swallowing it.
:::
