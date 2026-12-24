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

A negative fee. Guess both lines, including `finally`.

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

`pay(-5)` throws before it can return. `println(pay(-5))` does not run, so `-5` is not printed and is not added to anything. The catch matches `BadFee` because that is the type that was thrown. `getMessage()` is the string passed to `super`. `finally` prints `done` after the catch. If you deleted the catch, this file would not compile, because `BadFee` is checked. The fix is this catch, not a return of `-1`.

An index past the end is unchecked. Guess the line.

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

`at` does not declare `throws`. The compiler allows `main` to call it with no try. This `main` still catches, so the program prints the message instead of stopping. That catch is a choice. The shelf of two slots (indexes 0 and 1) makes index 2 a bug in the caller. Fixing the caller is better than catching forever. The message is how you see the bug while you learn.

The gate closes by itself. Guess both lines.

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

`pass` prints first. Leaving the block calls `close`, so `closed` is second. You did not write `finally`. The parentheses after `try` are the resource. If `pass` threw, `close` would still run, and then the exception would continue. This `pass` does not throw. An empty catch around this try would be the swallow. There is no catch here because success needs no handler.

Try it yourself. `pay(40)` is called inside the same try and catch as `FeeCheck`. What prints? Does `finally` still run?

:::answer
pay returns 40, so the try prints 40. BadFee is not thrown, so the catch does not run. finally still prints done. The two lines are 40 and done. finally is not only for the failure path.
:::

## Common mistakes

- Returning `-1` for a bad fee and letting the next line add it.
- Catching and doing nothing, so the failure disappears.
- Declaring `throws Exception` on every method so the compiler stays quiet. Name the type you actually throw.
- Using a checked exception for an index bug. That is unchecked.
- Putting `return` inside `finally`, which hides the try's result.
- Calling `close` only on the success path and skipping it when the try throws. Try-with-resources closes either way.

## Summary

- **throw.** It leaves the method with a failure object. The caller does not receive a normal return.
- **checked.** `extends Exception` forces `throws` and a catch or another `throws`.
- **unchecked.** `extends RuntimeException` does not force that. Use it for a broken call.
- **finally.** It runs after try and after catch. Do not return from it.
- **close.** Try-with-resources calls `close` on an `AutoCloseable` when the block ends.

Next, `int` gets an object form. `Integer` can be null. `==` on two boxed values is not the same question as `==` on two ints. That cache is the wrapper chapter.

## Practice

1. `pay(-5)` throws `BadFee` with message `negative`. The caller has the try, catch, and finally from the first program. What are the lines?

:::answer
negative, then done. pay does not return, so -5 is not printed. The catch prints getMessage. finally runs after the catch. Deleting the catch would not compile, because BadFee is checked. An empty catch would compile and would hide the word negative. That is the swallow.
:::

2. `at(2)` throws `BadSlot`, which extends `RuntimeException`. Why can `at` omit `throws`? What does the catch in `SlotCheck` print?

:::answer
RuntimeException is unchecked, so the compiler does not force throws or a catch. The catch is optional and this program uses it. It prints past end. The better long-term fix is not to call at(2) on a shelf whose last index is 1. The message is how you notice that call.
:::

## Interview Q&A

:::qa
What is the difference between checked and unchecked?
---
A checked exception extends Exception and not RuntimeException. The method that throws it must declare throws, and the caller must catch it or declare throws too. The compiler enforces that. An unchecked exception extends RuntimeException. The compiler does not force a catch. Use checked when the caller must face bad input, such as a negative fee. Use unchecked when the call itself is a bug, such as an index past the end.
:::

:::qa
Why not return -1 for a bad fee?
---
-1 is a normal int. The next line can add it into a total and the bug looks like a small number, not a failure. throw new BadFee leaves the method with no return, so println never adds the bad amount. The catch prints the message. A caller that forgets the catch does not compile when the type is checked. A magic return value compiles and then lies.
:::

:::qa
When does finally run?
---
After the try, and after the catch if a catch ran. FeeCheck prints negative from the catch and done from finally. If pay(40) succeeds, the try prints 40 and finally still prints done. Do not return from finally. That return replaces the value the try or catch meant to give back. A step that must happen either way, such as a note in a log, belongs in finally. Closing a resource belongs in try-with-resources.
:::

:::qa
What does try-with-resources add?
---
try (Gate gate = new Gate()) calls close when the block ends, on success and on failure. Gate implements AutoCloseable, the interface whose close method is the hook. You do not write a finally that only closes. CloseGate prints in and then closed. If close itself throws a checked exception you must handle that. This close does not throw, so the try has no catch. Real files use the same shape in a later chapter.
:::

:::qa
What is wrong with an empty catch?
---
The exception is created, thrown, and then discarded. The program continues as if pay had worked. The reason in the message is gone, so the next bug is harder. Print the message, or let the exception leave, or fix the call. Do not catch Exception at the top of main just to keep the program quiet. FeeCheck catches BadFee, the type it understands, and prints negative.
:::
