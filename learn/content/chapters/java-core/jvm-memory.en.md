---
title: JVM memory and GC
slug: jvm-memory
section: java-core
description: A local int lives with the call. The object lives on the heap. final blocks a second assignment, finally still runs, and finalize is not a tool.
tags: [stack, heap, final, gc]
template: concept
---

## Why it matters

A local `int` and a `Box` allocated on the heap do not live in the same kind of memory. Mixing up `final`, `finally`, and `finalize` is also a classic interview trap. `final` is a rule about assignment, `finally` is a block that always runs on the way out of `try`, and `finalize` is a deprecated method the garbage collector might call—one you should never use. Where you'll see this in a real job: a pass mark that must not be reassigned, a log line that must print after `try`, and an object the collector can reclaim once no variable points to it.

## Definition

The stack holds the current method call's local variables, while the heap holds objects created with `new`. When a method returns, its local variables disappear, whereas an object on the heap stays alive until nothing reachable points to it. Garbage collection reclaims heap objects that no live reference can reach. Separately, `final` means a variable can be assigned only once, `finally` is the cleanup block after `try`, and `finalize` is an old collector hook—not a close method you call to free memory.

Tiny example: a local `3` and a `Box` whose field is `3` both print `3`, even though one lives on the stack and the other lives on the heap.

## How it works

### Stack and heap

Writing `int local = 3` stores the value `3` directly inside `main`'s stack frame. Writing `new Box(3)` allocates the `Box` object on the heap, and the local variable `box` in `main`'s frame holds a reference to that object. Both `local` and `box.n` print `3`, but they are separate storage: changing `box.n` would not change `local`.

When `main` returns, its stack frame is popped and `local` disappears with it. If nothing else points to the `Box`, it becomes unreachable, and the garbage collector can reclaim it on its own schedule—not on a specific line you pick. This chapter's programs do not call `System.gc()`, because it is only a hint and tests that expect output from the collector are flaky.

A stack overflow and an out-of-memory error are different failures. Infinite recursion keeps pushing frames until the thread hits `StackOverflowError`, whereas keeping too many live objects fills the heap until `OutOfMemoryError`. Neither is shown as a runnable demo here, because unbounded recursion is a crash rather than a stable example; the fix is a proper base case in your recursive method.

Remember that references live in the stack frame while the actual objects live on the heap. An `ArrayList` is an object on the heap, and the list variable is just a reference to it. Clearing or nulling that variable does not immediately run the collector; it simply drops your reference to the object.

### final, finally, finalize

`final int pass = 40` allows only one assignment, so a second `pass = 0` fails to compile. On a class, `final` prevents subclassing, as seen in the inheritance chapter; here it locks a local variable.

In `try { ... } finally { ... }`, the `try` block prints `try` and the `finally` block prints `finally`. Even without a `catch` block—and even when nothing is thrown—`finally` still runs on the way out. Never `return` from a `finally` block, because that return value overwrites whatever `try` meant to return.

`finalize` is a method on `Object` that the collector may call before reclaiming an object, but it is deprecated because it might never run or might run far too late. It is never a substitute for `try-with-resources` when closing files or readers, so leave it unused.

| | stack | heap |
| --- | --- | --- |
| What it is | The current call's locals | Objects allocated with new |
| Syntax | `int local = 3` | `new Box(3)` |
| When to use | A number, a reference | The Box, the list, the map |
| Performance or memory | One frame per call | Lives until unreachable |
| Common pitfall | Thinking the object is inside the local | Calling the collector to force a print |

| | final | finally | finalize |
| --- | --- | --- | --- |
| What it is | One assignment | A block that still runs | A deprecated collector hook |
| Syntax | `final int pass = 40` | `try { } finally { }` | Do not call it |
| When to use | A mark that must stay 40 | A line that must print | Never, in new code |
| Performance or memory | A compile-time rule | Runs on the way out | Not a prompt free |
| Common pitfall | Confusing it with finally | Returning from it | Using it to close a file |

Which one should you pick? A local number is on the stack. An object is on the heap. A value that must not change is `final`. A block that must run is `finally`. Closing a file is try-with-resources. `finalize` is the one you leave unused.

The collector's roots are the stack frames and static fields that still point at objects. From those it follows fields to other objects. What it cannot reach, it may take back. You do not need that trace to read `WhereLives`. You need it to see why dropping the last reference matters, and why `finalize` is the wrong place to close a file.

## Example

First we compare a local primitive with a heap-allocated object, and then we check how `final` and `finally` behave. Predict the output before reading below.

```java WhereLives.java run
public class WhereLives {
    public static void main(String[] args) {
        // the int is local; the object is on the heap
        int local = 3;
        Box box = new Box(3);
        System.out.println(local);
        System.out.println(box.n);
    }
}

class Box { int n; Box(int n) { this.n = n; } }
```

**Expected output**

```output
3
3
```

```java FinalThree.java run
public class FinalThree {
    public static void main(String[] args) {
        // final blocks a second assignment; finally still runs
        final int pass = 40;
        System.out.println(pass);
        try {
            System.out.println("try");
        } finally {
            System.out.println("finally");
        }
    }
}
```

**Expected output**

```output
40
try
finally
```

In `WhereLives`, `local` lives directly in `main`'s stack frame, whereas `box` holds a reference to the `Box` object on the heap whose field `n` is `3`—so both print `3` from separate storage. In `FinalThree`, `pass` is marked `final`, so it prints `40` and any second assignment would fail to compile. The `try` block prints `try`, and `finally` always runs afterward to print `finally` even with no `catch` or exception. Neither program uses `finalize`.

Try it yourself: with `final int pass = 40`, what is printed, and what happens if the next line tries to assign `pass = 0`?

:::answer
`40` is printed, and `pass = 0` fails to compile because `final` allows only one assignment. `finally` is a completely different keyword—the block after `try` always runs and prints `finally`. `finalize` is the third keyword, a deprecated collector hook that you should never call to free objects like `Box`.
:::

## Common mistakes

- Saying the `Box` object itself lives inside the local variable; the stack frame holds only a reference to the heap object.
- Calling `System.gc()` and expecting deterministic output or immediate collection.
- Writing unbounded recursion to "demonstrate" `StackOverflowError`, which simply crashes the thread.
- Relying on `finalize` to close files or release resources instead of `try-with-resources`.
- Returning a value from a `finally` block, which silently overwrites the return value or exception from `try`.
- Attempting to reassign a `final` local variable after its initial assignment.

## Summary

- **Stack local.** `int local = 3` lives inside `main`'s stack frame and prints `3`.
- **Heap object.** `new Box(3)` allocates an object on the heap, and `box.n` also prints `3`.
- **`final`.** `pass` stays `40` because `final` rejects any second assignment at compile time.
- **`finally`.** The `finally` block runs after `try` and prints `finally`, even without a `catch` block.
- **`finalize`.** A deprecated `Object` method that is not a close mechanism and is never called here.

Next, `var` asks the compiler to infer a local variable's type from its initializer, keeping that type fixed afterward.

## Practice

1. Given `int local = 3` and `new Box(3)` with field `n`, what are the two printed lines and where does each live?

:::answer
`3`, followed by `3`. The local `int` lives inside `main`'s stack frame, whereas the `Box` object lives on the heap and `box` holds a reference to it. When `main` returns, the stack frame is popped and `Box` becomes eligible for garbage collection once no reachable reference points to it.
:::

2. Given `final int pass = 40`, followed by a `try` block printing `try` and a `finally` block printing `finally`, what are the three printed lines and why is `finalize` not involved?

:::answer
`40`, `try`, and `finally`. `final` prevents a second assignment to `pass`, and `finally` executes unconditionally when leaving `try`. `finalize` is a deprecated collector hook that this program neither overrides nor calls; files and readers are closed with `try-with-resources` instead.
:::

## Interview Q&A

:::qa
Where does a local int live, and where does a Box object live?
---
The primitive `int` lives directly in `main`'s stack frame, while `new Box(3)` allocates the `Box` object on the heap and `box` holds the reference to it in the stack frame. Printing `local` and `box.n` outputs `3` and `3` from separate memory areas. When `main` returns, the stack frame disappears, and the heap object remains until no reachable reference points to it and the garbage collector reclaims it.
:::

:::qa
What is the difference between final, finally, and finalize?
---
`final` restricts a local variable to a single assignment (`final int pass = 40` prints `40`, and `pass = 0` fails to compile). `finally` is a block that always executes when exiting `try` (printing `try` then `finally`). `finalize` is a deprecated `Object` method that the garbage collector might call before reclaiming an object, though it is not guaranteed to run promptly—never use it to close resources; use `try-with-resources` instead.
:::

:::qa
What is a GC root?
---
A GC root is a starting point the garbage collector considers live, such as references in active stack frames and static fields. The collector traces references outward from those roots, and any heap object unreachable from all roots is eligible for reclamation. Dropping the last reference to `Box` makes it unreachable, though collection happens on the JVM's schedule rather than immediately on that line.
:::

:::qa
How do StackOverflowError and OutOfMemoryError differ?
---
`StackOverflowError` occurs when a thread's call stack fills up—for example, from infinite recursion without a base case—whereas `OutOfMemoryError` occurs when the heap fills up with live, reachable objects that the collector cannot reclaim. Both crash the thread or application rather than producing stable demo output, so we explain them conceptually rather than running an infinite recursion.
:::

:::qa
Why is finalize the wrong place to close a file?
---
Garbage collection runs on its own schedule—or may not run at all before the JVM exits—so relying on `finalize` can leave files open indefinitely. That unpredictability is why `finalize` is deprecated. `try-with-resources` deterministically calls `close()` as soon as the block exits, whether normally or via an exception.
:::
