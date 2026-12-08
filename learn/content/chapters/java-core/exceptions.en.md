---
title: Exceptions
slug: exceptions
section: java-core
description: An exception is a failure you can catch. Checked failures must be declared. Unchecked ones need not. finally and close still run.
tags: [exceptions, try, checked]
template: concept
---

## Why it matters

A fee method that returns `-1` for a bad amount forces every caller to remember the magic number, and one caller will add that `-1` into a total. A thrown failure cannot be added by accident. The caller either handles it or the program stops at a named point. Interviewers want checked versus unchecked, `throw` and `throws`, a small type of your own, and `finally` or try-with-resources so a gate still closes. Where you'll see this in a real job: a payment call that refuses a negative amount with a named failure instead of a sentinel the next line might sum.

## Definition

An exception is an object that means this operation failed. `throw` sends it. `try` watches a block. `catch` handles one type. `finally` runs after, whether the try succeeded or the catch ran.

Think of the library desk. A full shelf used to return false. An exception is the clerk stopping the line and handing you a written reason, not a quiet false you might ignore. You still decide what to do with the note.

Tiny example: `pay(-5)` throws `BadFee`, the catch prints `negative`, and `finally` prints `done`.

## How it works

### throw and the two families

`throw new BadFee("negative")` creates the object and leaves the method immediately. Later lines in that method do not run. `BadFee extends Exception`, so it is checked. The method must say `throws BadFee`, and the caller must catch it or declare `throws` too. The compiler enforces that. Forgetting it does not compile. That is the point of checked: a failure the caller is not allowed to ignore by silence.

`BadSlot extends RuntimeException`, so it is unchecked. `at` does not say `throws`. The caller may catch it, and the compiler does not force the catch. Unchecked is for a broken use of your own method, such as an index past the end, where the bug should be fixed rather than handled on every line. Checked is for a failure a careful caller must face, such as a negative fee that is bad input, not a bug in the loop.

Do not catch `Exception` and do nothing. An empty catch swallows the reason and the program continues as if the fee were fine. The programs print `getMessage()`. That is the smallest honest handler. A real desk might record the message. It does not throw the message away.

| | checked | unchecked |
| --- | --- | --- |
| What it is | A failure the caller must face | A failure that usually means a bug |
| Syntax | `extends Exception`, and `throws` | `extends RuntimeException`, no `throws` required |
| When to use | Bad input the caller can correct | A broken index or a null you should not have passed |
| Performance or memory | An object, only on the failure path | An object, only on the failure path |
| Common pitfall | Declaring `throws Exception` on everything | An empty catch that hides it |

Which one should you pick? A negative fee is checked, because the caller must decide. An index past the shelf is unchecked, because the caller should not have asked. Do not use a checked exception for a programming mistake, and do not use a return code once you have `throw`.

### finally and close

`finally` runs after the try, and after the catch if there was one. `FeeCheck` prints `negative` and then `done`. Use it for a step that must happen either way. Do not use it to return a second answer. A `return` inside `finally` hides the real result. These programs do not return from `finally`.

Try-with-resources is the form for a value that must close. `try (Gate gate = new Gate())` calls `gate.close()` when the block ends, including when the block throws. `Gate implements AutoCloseable`, which is the interface from the interfaces chapter, and `close` prints `closed`. You do not write a `finally` that only calls `close`. The language does. `close` on `AutoCloseable` is allowed to throw a checked exception. This `close` does not, so the try needs no catch. A later file chapter will close real files this way. This chapter closes a gate so the idea is visible without a disk.

The library card returned `false` for a full shelf. That is still a fair choice when no is an ordinary answer. Use `throw` when continuing would be a lie, such as paying a negative fee. Do not wrap every `if` in try. A false return that the caller checks is not a swallowed exception. An empty catch is.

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

Try it yourself. `pay(40)` is called inside the same try and catch as `FeeCheck`. What prints, and does `finally` still run?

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

Next, `int` gets an object form. `Integer` can be null, and `==` on two boxed values is not the same question as `==` on two ints. That cache is the wrapper chapter.

## Practice

1. `pay(-5)` throws `BadFee` with message `negative`, and the caller has the try, catch, and finally from the first program. What are the lines?

:::answer
negative, then done. pay does not return, so -5 is not printed. The catch prints getMessage. finally runs after the catch. Deleting the catch would not compile, because BadFee is checked. An empty catch would compile and would hide the word negative. That is the swallow.
:::

2. `at(2)` throws `BadSlot`, which extends `RuntimeException`. Why can `at` omit `throws`, and what does the catch in `SlotCheck` print?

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
