---
title: Exceptions
slug: exceptions
section: java-core
description: Exceptions signal failures cleanly with throw, try/catch, finally, and try-with-resources. Checked exceptions must be declared; unchecked ones do not.
tags: [exceptions, try, checked]
template: concept
---

## Why it matters

Returning `-1` on a bad fee forces every caller to remember a magic number—and someone will eventually add `-1` into a total. Throwing a named exception aborts the invalid path immediately so bad state never leaks downstream.

Where you'll see this in a real job: rejecting invalid requests with domain exceptions (`BadFee`), closing DB/file handles safely with try-with-resources, and mapping exceptions to HTTP 400/500 responses.

## Definition

An **exception** is an object representing an error or failure.
- **`throw`:** Signals failure and exits the current method immediately.
- **`try` / `catch`:** Runs protected code and handles matching exception types.
- **`finally`:** Always runs after `try` (and `catch`), ideal for cleanup—never put `return` inside `finally`.
- **Try-with-resources:** `try (Gate g = new Gate())` auto-closes any `AutoCloseable` resource when the block exits.

## How it works

### 1. Checked vs Unchecked Exceptions

| | Checked (`extends Exception`) | Unchecked (`extends RuntimeException`) |
| --- | --- | --- |
| Compiler enforcement | Must declare `throws` or `catch` | No `throws` or `catch` required |
| When to use | Recoverable caller/input failures (`BadFee`) | Programming bugs (`BadSlot`, `NullPointerException`) |
| Common pitfall | Declaring `throws Exception` everywhere | Empty `catch` block that swallows errors |

Which one should you pick? Use **checked** exceptions when the caller must handle a recoverable condition; use **unchecked** (`RuntimeException`) for bugs like out-of-bounds indices. Never write an empty `catch {}` block that hides failures.

### 2. `finally` and Try-with-Resources

`finally` runs whether `try` succeeds or throws—never put `return` in `finally` because it silently overwrites the return value or exception from `try`/`catch`.

For `AutoCloseable` resources (files, streams, connections), use **try-with-resources**:

```text
try (Gate gate = new Gate()) {
    System.out.println(gate.pass());
} // gate.close() runs automatically, even if pass() throws
```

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
It prints `40` followed by `done`. `pay(40)` succeeds so `catch` is skipped, and `finally` always runs on both success and failure paths.
:::

## Common mistakes

- **Swallowing exceptions (`catch (Exception e) {}`):** Silently hides failures and lets corrupted state continue.
- **Returning magic numbers (`-1`):** Callers can forget to check and add `-1` into totals.
- **`return` inside `finally`:** Silently overrides any return value or exception from `try`/`catch`.
- **Catching `Exception` or `throws Exception` everywhere:** Loses specific error context; catch/declare specific types.
- **Manual `close()` inside `try`:** Skipped if an exception is thrown before `close()`; use try-with-resources.

## Summary

- `throw` exits a method immediately with an exception object instead of a magic return code.
- **Checked exceptions** (`extends Exception`) require `throws` and caller handling; **unchecked** (`extends RuntimeException`) do not.
- `finally` runs after `try`/`catch` regardless of outcome; never `return` from `finally`.
- **Try-with-resources** automatically closes `AutoCloseable` resources when the `try` block finishes.
- Never write empty `catch` blocks—log, handle, or rethrow.

Next, `File I/O` applies try-with-resources to reading and writing real files while handling checked `IOException`s.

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
Checked exceptions (`extends Exception`, excluding `RuntimeException`) are enforced by the compiler—methods must declare `throws` and callers must catch or propagate them. Unchecked exceptions (`extends RuntimeException`) have no compiler enforcement and typically represent programming bugs.
:::

:::qa
When does `finally` run, and why shouldn't you `return` from it?
---
`finally` always runs after `try` (and `catch`, if triggered), whether an exception occurred or not. Putting `return` in `finally` silently swallows exceptions and overwrites return values from `try` or `catch`.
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
