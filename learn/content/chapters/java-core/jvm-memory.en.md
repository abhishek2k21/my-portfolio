---
title: JVM memory and GC
slug: jvm-memory
section: java-core
description: Local variables live on the stack, objects live on the heap, final locks assignment, finally always runs, and finalize is deprecated.
tags: [stack, heap, final, gc]
template: concept
---

## Why it matters

Understanding where variables live prevents memory leaks and `OutOfMemoryError` in production services. Mixing up `final`, `finally`, and `finalize` is also one of the most common Java interview traps.

Where you'll see this in a real job: diagnosing heap exhaustion from retained caches, ensuring database connections or locks always close in `finally` / `try-with-resources`, and avoiding deprecated `finalize()` hooks.

## Definition

The JVM splits runtime data between the **stack** (per-thread method frames) and the **heap** (shared object storage):
- **Stack:** Stores local primitives and object references for the active method call; popped automatically when the method returns.
- **Heap:** Stores objects created with `new`; reclaimed by **Garbage Collection (GC)** once unreachable from any **GC root** (stack frames, static fields).
- **`final`:** Restricts reassignment (variable), overriding (method), or subclassing (class).
- **`finally`:** A block after `try` that always runs on exit.
- **`finalize`:** A deprecated `Object` hook—never use it for resource cleanup.

## How it works

### 1. Stack vs Heap

```text
int local = 3;         // stored directly in main's stack frame
Box box = new Box(3);  // "box" reference is on the stack; Box object is on the heap
```

- **GC Roots:** The garbage collector traces live objects starting from active stack references and static fields. Unreachable heap objects become eligible for GC—never rely on `System.gc()`, as it is only a hint.
- **Errors:** Unbounded recursion fills the call stack (`StackOverflowError`), while retaining too many live objects fills the heap (`OutOfMemoryError`).

:::diagram
title: Stack frame pointing to Heap object
caption: Local primitives and the reference variable live in the thread's stack frame; the Box object itself lives on the shared heap until GC collects it.
lane: Stack (main) -> int local = 3 | ref box -> | Heap -> Box(3) | GC when unreachable
:::

### 2. `final`, `finally`, `finalize`

| | `final` | `finally` | `finalize` |
| --- | --- | --- | --- |
| What it is | Single-assignment / non-overridable modifier | Cleanup block after `try` | Deprecated `Object` GC hook |
| Syntax | `final int pass = 40;` | `try { } finally { }` | Do not use |
| When to use | Constants, immutable references | Guaranteed cleanup (or use `try-with-resources`) | Never in new code |
| Common pitfall | Confusing with `finally` | Returning from `finally` (swallows exceptions) | Using it to close files/sockets |

Which one should you pick? Use `final` for values that shouldn't change, `finally` (or `try-with-resources`) for guaranteed cleanup, and leave `finalize` completely unused.

## Example

First, compare a stack local `int` against a heap-allocated `Box` object.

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

- `local` lives directly in `main`'s stack frame; `box` is a stack reference pointing to the `Box` object on the heap.

Next, see `final` and `finally` in action.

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

- `pass` cannot be reassigned after `40`, and `finally` runs after `try` even without a `catch` block.

### Try it yourself

With `final int pass = 40`, what is printed, and what happens if the next line tries `pass = 0`?

:::answer
`40` is printed, and `pass = 0` fails to compile because `final` permits only one assignment.
:::

## Common mistakes

- **Thinking objects live on the stack:** The stack frame only holds the reference; `new Box(3)` allocates on the heap.
- **Calling `System.gc()` in production:** It is only a hint to the JVM and can trigger expensive stop-the-world pauses.
- **Returning from `finally`:** A `return` inside `finally` silently overwrites exceptions or return values from `try`.
- **Closing resources in `finalize()`:** `finalize()` is deprecated and non-deterministic; always use `try-with-resources`.

## Summary

- Local primitives (`int local = 3`) live on the thread's stack frame and disappear when the method returns.
- Objects (`new Box(3)`) live on the heap and are reclaimed by GC once unreachable from GC roots.
- `final` prevents reassigning a variable (`pass = 40`) at compile time.
- `finally` always executes when exiting `try`, even without a `catch` block.
- `finalize` is deprecated and must never be used to close files or release resources.

Next, `var` explains local variable type inference introduced in Java 10.

## Practice

1. Given `int local = 3` and `Box box = new Box(3)`, what prints and where does each live?

:::answer
`3` and `3`. `local` lives in `main`'s stack frame, while the `Box` object lives on the heap with `box` holding its reference on the stack.
:::

2. Given `final int pass = 40`, a `try` block printing `try`, and a `finally` block printing `finally`, what prints?

:::answer
`40`, `try`, and `finally`. `final` locks `pass` to `40`, and `finally` runs unconditionally when leaving `try`.
:::

## Interview Q&A

:::qa
Where does a local int live vs a Box object?
---
A local primitive `int` lives directly in the method's stack frame. `new Box(3)` allocates the `Box` object on the heap, while the local variable `box` in the stack frame holds a reference to it.
:::

:::qa
What is the difference between final, finally, and finalize?
---
`final` is a modifier preventing reassignment/overriding/subclassing; `finally` is a `try` cleanup block that always runs on exit; `finalize` is a deprecated `Object` method that GC might call before reclaiming an object (never use it—use `try-with-resources`).
:::

:::qa
What is a GC root?
---
A GC root is a starting point the collector treats as live—such as active stack frame references, static fields, and JNI references. Any heap object unreachable from all GC roots is eligible for garbage collection.
:::

:::qa
How do StackOverflowError and OutOfMemoryError differ?
---
`StackOverflowError` happens when a thread's call stack fills up (e.g., infinite recursion without a base case), whereas `OutOfMemoryError` happens when the heap is full of reachable objects that GC cannot reclaim.
:::
