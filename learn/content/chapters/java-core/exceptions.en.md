---
title: Exceptions
slug: exceptions
section: java-core
description: Exceptions signal failures cleanly with throw, try/catch, finally, and try-with-resources. Checked exceptions must be declared; unchecked ones do not.
tags: [exceptions, try, checked]
template: concept
---

## Why it matters

Suppose a payment helper returns `-1` whenever someone passes a negative fee. Every caller now has to remember that `-1` means "invalid"—and the day someone forgets that `if (fee == -1)` check, `-1` gets added straight into the invoice total. Worse, you have no idea *why* it failed.

Throwing a named exception aborts the broken path immediately and unwinds the call stack until a handler catches it. Once you see how Java splits exceptions into checked vs. unchecked and how `finally` and try-with-resources guarantee cleanup even when a method blows up mid-way, error handling stops feeling like boilerplate.

## Definition

An **exception** is a Java object that represents a failure and immediately interrupts normal execution when thrown. Using `throw` exits the current method right away, `try` / `catch` runs risky code and handles matching failure types, `finally` executes cleanup code whether an error occurred or not (unless the JVM halts abruptly, e.g. `System.exit(...)`, a crash, or a kill signal), and **try-with-resources** (`try (Gate g = new Gate())`) automatically closes any `AutoCloseable` resource when the block ends.

## How it works

### Checked vs. unchecked exceptions on the call stack

When a method hits `throw new BadFee("negative")`, the JVM stops executing that method on the spot and walks backward up the call stack looking for a matching `catch` block. Every exception class sits under `Throwable`, which has two branches: `Error` (JVM-level failures such as `OutOfMemoryError`) and `Exception`. By the Java Language Specification (JLS), **unchecked** exceptions are `RuntimeException` and `Error` (plus all of their subclasses), while **checked** exceptions are every other `Throwable` type—that includes `Throwable` itself, `Exception` itself, and all `Exception` subclasses outside `RuntimeException`:

| | Checked (`Throwable`, `Exception`, and `Exception` subclasses outside `RuntimeException`) | Unchecked (`RuntimeException`, `Error`, and all their subclasses) |
| --- | --- | --- |
| Compiler enforcement | Must declare `throws` or `catch` | No `throws` or `catch` required |
| When to use | Recoverable caller/input failures (`BadFee`) | Programming bugs and broken method contracts (`BadSlot`, `NullPointerException`, `IllegalArgumentException`) |
| Common pitfall | Declaring `throws Exception` everywhere | Empty `catch` block that swallows errors |

Why does the compiler force you to handle checked exceptions? Because they model recoverable conditions—like a bad user input or a missing file—where the caller *should* decide what to do next. Unchecked exceptions (`RuntimeException`) represent bugs like reading past the end of an array, where forcing `try/catch` around every array lookup would clutter all your code. "Programming bug" includes a caller breaking a method's contract: `IllegalArgumentException` is unchecked and is the standard way to reject an invalid argument (the `MultiCatchDemo` below uses it for a negative count). The caller is expected to pass valid values, not to wrap every call in `try/catch`.

### Why `finally` and try-with-resources matter

Suppose you open a file or database gate inside `try`, and the next line throws an exception. Any manual `gate.close()` sitting after the failing line is skipped, leaking that resource. Putting cleanup in `finally` makes it run on both the normal path and the exception path (the only exceptions are an abrupt JVM halt: `System.exit(...)`, a JVM crash, or the process being killed)—just never put a `return` inside `finally`, because a `return` there silently swallows any exception or return value from `try` and `catch`.

For `AutoCloseable` resources, **try-with-resources** is even cleaner:

```java
try (Gate gate = new Gate()) {
    System.out.println(gate.pass());
} // gate.close() runs automatically, even if pass() throws
```

Notice there is no manual `finally` block needed here—Java generates the close call for you when execution leaves `try`.

## Example

First, `pay(-5)` throws a checked `BadFee` exception, handled by `catch`, followed by `finally`.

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

- `pay(-5)` throws before returning, so `catch` prints `"negative"` and `finally` prints `"done"`.

Next, `at(2)` throws an unchecked `RuntimeException` (`BadSlot`) with no `throws` clause required.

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

- Callers *may* catch `RuntimeException`s, but should fix the root bug (passing index `2` to a 2-slot shelf).

In the `Throwable` hierarchy, **`Error`** (like `OutOfMemoryError` or `StackOverflowError`) represents unrecoverable JVM failures you do not catch in normal code, while **`Exception`** splits into checked exceptions and unchecked `RuntimeException`s. When two exceptions share the exact same recovery logic, **multi-catch** (`catch (IllegalArgumentException | IllegalStateException e)`) handles both cleanly:

```java MultiCatchDemo.java run
public class MultiCatchDemo {
    public static void main(String[] args) {
        // Multi-catch handles unrelated exceptions with one handler
        try {
            validate(-1);
        } catch (IllegalArgumentException | IllegalStateException e) {
            System.out.println("Handled: " + e.getMessage());
        }
    }

    static void validate(int count) {
        if (count < 0) throw new IllegalArgumentException("negative count");
        if (count == 0) throw new IllegalStateException("empty batch");
    }
}
```

**Expected output**

```output
Handled: negative count
```

Finally, try-with-resources automatically calls `gate.close()` when the `try` block exits.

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

- `gate.close()` runs automatically even if `gate.pass()` throws an exception.

### Try it yourself

If `pay(40)` is called inside the same `try / catch / finally` block as `FeeCheck`, what prints, and does `finally` still run?

:::answer
It prints `40` followed by `done`. `pay(40)` succeeds so `catch` is skipped, and `finally` runs on both normal and exception exits (except on `System.exit(...)`, a JVM crash, or the process being killed).
:::

## Common mistakes

- Writing an empty `catch (Exception e) {}` block that silently swallows the failure and lets corrupted state keep running.
- Returning magic error codes like `-1` instead of throwing, which lets callers forget to check and add `-1` into totals.
- Putting a `return` statement inside `finally`, which silently overrides the return value or exception from `try` and `catch`.
- Catching or declaring broad `throws Exception` everywhere instead of specific exception types, which hides what can actually fail.
- Calling `close()` manually at the end of a `try` block instead of using try-with-resources, so an earlier exception skips the close.
- Catching `Throwable` or `Error` in normal code, or listing a subclass and its parent in one multi-catch (`catch (RuntimeException | IllegalArgumentException e)` is a compile error); multi-catch alternatives must be unrelated types.

## Summary

- `throw` exits a method immediately with an exception object instead of a magic return code.
- `Throwable` splits into `Error` and `Exception`; **unchecked** exceptions are `RuntimeException`, `Error`, and their subclasses (no `throws` or `catch` required), while **checked** exceptions are all other `Throwable` types (including `Throwable` itself, `Exception`, and `Exception` subclasses outside `RuntimeException`), which require `throws` or `catch`.
- `finally` runs after `try`/`catch` on normal and exception exits (not on `System.exit(...)`, a JVM crash, or a kill); never `return` from `finally`. Use multi-catch (`A | B`) when unrelated exceptions share one handler.
- **Try-with-resources** automatically closes `AutoCloseable` resources when the `try` block finishes.
- Never write empty `catch` blocks—log, handle, or rethrow.

## Practice

1. `pay(-5)` throws `BadFee("negative")` inside `FeeCheck`'s `try / catch / finally`. What are the two lines printed?

:::answer
`negative` followed by `done`. `catch (BadFee e)` prints `e.getMessage()` and `finally` prints `done`.
:::

2. `at(2)` throws `BadSlot`, which extends `RuntimeException`. Why can `at` omit `throws`, and what does `SlotCheck` print?

:::answer
`RuntimeException` is unchecked, so the compiler doesn't require `throws`. `SlotCheck` catches `BadSlot` and prints `past end`.
:::

## Interview Q&A

:::qa
What is the difference between checked and unchecked exceptions?
---
Under the JLS, **unchecked** exceptions are `RuntimeException` and `Error` (and all their subclasses)—they have no compiler enforcement and typically represent programming bugs, broken contracts (such as `IllegalArgumentException`), or JVM-level failures. **Checked** exceptions are every other `Throwable` type—including `Throwable` itself, `Exception` itself, and `Exception` subclasses other than `RuntimeException`—and the compiler requires methods to declare `throws` or callers to `catch` them.
:::

:::qa
What is the `Throwable` hierarchy, and when do you use multi-catch?
---
`Throwable` has two branches: `Error` (unrecoverable JVM failures like `OutOfMemoryError`, not caught in normal code) and `Exception` (checked exceptions plus unchecked `RuntimeException`s). Multi-catch (`catch (IllegalArgumentException | IllegalStateException e)`) lets unrelated exception types share one handler; the types must not be subclass and parent of each other.
:::

:::qa
When does `finally` run, and why shouldn't you `return` from it?
---
`finally` runs after `try` (and `catch`, if triggered), whether an exception occurred or not—except when the JVM exits abruptly via `System.exit(...)`, a fatal crash, or an OS kill signal. Putting `return` in `finally` silently swallows exceptions and overwrites return values from `try` or `catch`.
:::

:::qa
How does try-with-resources work?
---
Any resource implementing `AutoCloseable` declared inside `try (...)` has its `close()` method invoked automatically when the `try` block exits, even if an exception is thrown.
:::

:::qa
Why is an empty `catch` block dangerous?
---
It silently discards the error and lets execution continue in an invalid state, making production bugs nearly impossible to diagnose.
:::

### Say this in the interview:

- "By the JLS, unchecked exceptions are `RuntimeException`, `Error`, and their subclasses; checked exceptions are all other `Throwable` types (including `Throwable` itself, `Exception`, and `Exception` subclasses outside `RuntimeException`)."
- "Unchecked exceptions signal bugs or contract violations, which is why `IllegalArgumentException` is the standard way to reject a bad argument."
- "Prefer `try-with-resources` for `AutoCloseable` handles so resources close deterministically and secondary close errors attach as suppressed exceptions."
- "`finally` runs on normal and exception exits, except when the JVM halts abruptly via `System.exit(...)`, a fatal crash, or an OS kill signal."
