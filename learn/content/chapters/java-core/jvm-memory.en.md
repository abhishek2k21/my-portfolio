---
title: JVM memory and GC
slug: jvm-memory
section: java-core
description: Local variables live on the stack, objects live on the heap (unless JIT escape analysis optimizes them), final locks assignment, finally runs on exit unless the JVM halts, and finalize is deprecated.
tags: [stack, heap, final, gc]
template: concept
---

## Why it matters

When a production Java service crashes with `StackOverflowError` or `OutOfMemoryError`, you cannot fix it by guessing—you have to know which region of JVM memory ran out and why. On top of that, `final`, `finally`, and `finalize` look like siblings by name, yet they belong to three completely different parts of Java.

Once you picture how a method's stack frame points across to objects on the heap—and how the Garbage Collector decides what is still alive—both memory errors and that classic interview trio become crystal clear.

## Definition

The JVM divides runtime memory between the **stack** (one per thread, holding method call frames) and the **heap** (shared across all threads, holding objects):
- The stack stores local primitives and object references for the currently running method; when the method returns, its frame pops immediately.
- The heap stores objects created with `new` (except when JIT escape analysis keeps a non-escaping object on the stack or in registers); **Garbage Collection (GC)** reclaims objects once no **GC root** (such as an active stack frame or static field) can reach them.
- `final` locks a variable against reassignment (or prevents method overriding and class inheritance).
- `finally` is a cleanup block attached to `try` that executes whenever control leaves the `try` block (unless `System.exit(...)` is called or the JVM crashes).
- `finalize` is a deprecated `Object` method that should never be used for cleanup—use `try-with-resources` or `finally` instead.

## How it works

### Tracing the stack frame, the heap, and GC roots

Picture calling `main` with two lines:

```java
int local = 3;         // value 3 sits directly inside main's stack frame
Box box = new Box(3);  // "box" reference sits on the stack; Box(3) object sits on the heap
```

Here is what happens in memory. The JVM pushes a stack frame for `main`. Inside that frame, `local` holds the raw number `3`. When `new Box(3)` runs, the JVM carves out space for the `Box` object on the shared **heap**, stores `n = 3` inside it, and puts only the memory address (reference) into `box` on `main`'s stack frame.

The Garbage Collector starts from **GC roots**—active stack variables, static fields, and running threads—and follows every reference into the heap. Anything it can reach stays alive. The moment `box` goes out of scope (or `main` returns and its stack frame pops), `Box(3)` has no incoming arrow from any GC root, so GC is free to reclaim it. Notice why `System.gc()` is discouraged in production: it is merely a polite hint to the JVM, not a command, and can trigger heavy stop-the-world pauses.

That split also explains the two famous errors: infinite recursion keeps pushing stack frames until the thread's stack overflows (`StackOverflowError`), whereas holding onto too many reachable objects (like an unbounded cache) fills the heap until GC cannot free enough room (`OutOfMemoryError: Java heap space`—though `OutOfMemoryError` can also happen outside the heap, such as `OutOfMemoryError: Metaspace` if too many classes are loaded).

### Heap generations, Metaspace, and sizing flags

Inside the heap, modern generational GCs split objects by age: newly allocated objects start in the **Young Generation** (**Eden** + **Survivor** spaces `S0`/`S1`), where minor GCs are fast and frequent; objects that survive several collections get promoted to the **Old (Tenured) Generation**. Class metadata itself lives outside the heap in native memory called **Metaspace** (replacing Java 7's `PermGen`). On startup, you tune these regions with `-Xms` (initial heap), `-Xmx` (max heap, e.g. `-Xmx512m`), and `-Xss` (per-thread stack size).

:::diagram
title: Stack frame pointing to Heap object
caption: Local primitives and the reference variable live in the thread's stack frame; the Box object itself lives on the shared heap until GC collects it.
lane: Stack (main) -> int local = 3 | ref box -> | Heap -> Box(3) | GC when unreachable
:::

### Untangling `final`, `finally`, and `finalize`

These three keywords only share their first five letters—their jobs have nothing to do with one another. `final` is a compile-time restriction: `final int pass = 40;` means `pass` can only be assigned once. Be careful with object variables: `final` does **not** make an object immutable—it only stops you from reassigning the reference variable, while the object on the heap can still mutate (for example, a `final List<String>` cannot point to a new list, yet it still accepts `.add("Java")`). `finally` is a runtime control-flow guarantee: after `try`, the `finally` block runs whether `try` succeeded, threw an exception, or returned early—skipping only if `System.exit(...)` halts the JVM or the process crashes (and never put a `return` inside `finally`, because it silently swallows exceptions from `try`). And `finalize()` was an old `Object` hook that GC *might* run before collecting an object—it is deprecated because there is no guarantee *when* or *if* it will ever run.

| | `final` | `finally` | `finalize` |
| --- | --- | --- | --- |
| What it is | Single-assignment / non-overridable modifier | Cleanup block after `try` | Deprecated `Object` GC hook |
| Syntax | `final int pass = 40;` | `try { } finally { }` | Do not use |
| When to use | Constants, non-reassignable variables (heap object can still mutate) | Guaranteed cleanup (or `try-with-resources`) | Never in new code |
| Common pitfall | Assuming `final` makes a heap object immutable | Returning from `finally` (swallows exceptions) | Using it to close files or sockets |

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

- Assuming `Box box = new Box(3)` puts the `Box` object on the stack—only the reference variable `box` lives in the stack frame, while the object itself is on the heap.
- Calling `System.gc()` in application code expecting immediate cleanup, which only hints the JVM and can cause costly stop-the-world pauses.
- Writing a `return` statement inside `finally`, which silently overrides exceptions or return values coming out of `try`.
- Overriding `finalize()` to close files or database connections—it is deprecated and non-deterministic, so always use `try-with-resources`.

## Summary

- Local primitives (`int local = 3`) live directly in the thread's stack frame and vanish when the method returns.
- Objects (`new Box(3)`) normally live on the shared heap (unless JIT escape analysis eliminates the allocation) and become eligible for GC once unreachable from any GC root.
- `final` prevents reassigning a variable (`pass = 40`), though a `final` reference's heap object (such as a `final List<String>`) can still mutate.
- `finally` runs when leaving `try`—even without a `catch` block—unless `System.exit(...)` is called or the JVM crashes.
- `finalize` is deprecated and must never be used for resource cleanup.

## Practice

1. Given `int local = 3` and `Box box = new Box(3)`, what prints and where does each live?

:::answer
`3` and `3`. `local` lives in `main`'s stack frame, while the `Box` object lives on the heap with `box` holding its reference on the stack.
:::

2. Given `final int pass = 40`, a `try` block printing `try`, and a `finally` block printing `finally`, what prints?

:::answer
`40`, `try`, and `finally`. `final` locks `pass` to `40`, and `finally` runs when leaving `try` (unless `System.exit(...)` is called or the JVM crashes).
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
`final` is a modifier preventing reassignment/overriding/subclassing; `finally` is a `try` cleanup block that runs on exit (unless `System.exit(...)` is called or the JVM crashes); `finalize` is a deprecated `Object` method that GC might call before reclaiming an object (never use it—use `try-with-resources`).
:::

:::qa
What is a GC root?
---
A GC root is a starting point the collector treats as live—such as active stack frame references, static fields, and JNI references. Any heap object unreachable from all GC roots is eligible for garbage collection.
:::

:::qa
How do StackOverflowError and OutOfMemoryError differ?
---
`StackOverflowError` happens when a thread's call stack fills up (e.g., infinite recursion without a base case), whereas `OutOfMemoryError` happens when a memory region runs out of space—most commonly the heap filling with reachable objects GC cannot reclaim, though native regions like **Metaspace** can also throw `OutOfMemoryError`.
:::

### Say this in the interview:

- "Each thread has its own call stack for frames and local primitives, while objects live in the shared heap (subject to JIT register allocation and escape analysis)."
- "`final` on a reference variable locks the variable from being reassigned to another object; it does NOT make the pointed-to heap object immutable."
- "Garbage collectors reclaim unreachable objects, yet memory leaks still happen in Java when static maps, caches, or unclosed listeners retain stale references."
