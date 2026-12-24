---
title: "Process and thread"
slug: process-vs-thread
section: java-concurrency
description: "A process has its own memory. Threads in that JVM share the heap and each keep a stack."
tags: ["process", "thread", "heap", "stack"]
code: java
template: concept
---

## Why it matters

In Java Core you started a thread and updated a shared counter inside one JVM process. A second operating-system process cannot read that number directly because its memory is isolated. Meanwhile, each thread keeps its own local variables, so two variables with the same name in different threads are separate slots. Interviewers often ask where a static field lives versus where a local variable lives. Where you'll see this in a real job: every request thread on a server reads the same configuration object on the heap, while each method's local variables stay private to that call.

## Definition

A process is a running program with its own memory that the operating system keeps separate from other processes. The English name for this boundary is an **address space**. A Java `Thread` is an execution path inside that same JVM process, so `Thread.start()` does not request a new address space. All threads in the same process share the heap, which is why a static field like `SharedScore.score` is a single `int` visible to both threads. Each thread also has its own stack, where a local variable like `mine` is created when a method runs on that thread, so the worker's `mine` and `main`'s `mine` share only their name.

## How it works

### A process keeps separate memory

When you run `java SharedScore`, the operating system creates one process with the JVM inside it. Having its own address space means memory addresses in this process do not map to addresses in any other process, so a bad pointer in one process cannot corrupt an object in another. That isolation keeps crashes, memory, and open files contained within a single process unless you share them on purpose. Calling `Thread.start()` does not cross this wall; it simply asks for another execution path inside the same process. If you want a separate program with its own memory, you use `ProcessBuilder` to launch a new process—which this chapter does not run because our focus is sharing inside one JVM.

Two processes can share a number only through operating-system channels such as shared memory, a file, or a pipe. A Java static field is not shared across processes; it is visible only inside the same JVM, so a second JVM process starts its own `score` at zero and never sees the `40` from your first JVM.

### One heap, a stack per thread

The heap is the shared memory area where objects and static fields live. When the class loads, `score` is created once, and both threads read and write that same slot. Assigning `score = 40` updates that `int` in place rather than making a copy, and the second thread computes `100` for `score + 60` once the `40` is visible to it. Because the program joins the first thread before starting the second, this order is fixed.

The stack is private because each thread tracks its own method calls. Whenever a method runs, a new frame is pushed onto that thread's stack to hold its local variables, and those locals disappear when the frame returns. The worker's `mine` sits on the worker's stack, while `main`'s `mine` sits on the main thread's stack—they share a name, but they occupy different slots, so assigning `2` to one never affects the other. Recursion deepens a thread's own stack, and a `StackOverflowError` on one thread does not fill another thread's stack. Each thread also has its own program counter, so two threads can pause on different lines of the same method.

An object always lives on the heap even when the reference pointing to it is local. In `Object box = new Object()`, `box` is a reference on the stack while the object itself sits on the heap. Another thread can see that object only if the reference is passed to it, such as through a static field; a purely local reference never crosses onto another stack on its own.

### A lambda does not hand over the stack slot

A lambda can read a local variable from `main` only when that local is effectively final, meaning it is assigned once and never reassigned. The compiler rejects a local that changes because the lambda captures a copy of the value rather than sharing your stack slot with the other thread. The worker can read that captured copy, but it cannot write back into `main`'s stack frame—which is why a shared counter must be a field rather than a local. A lambda can capture a reference to an array or object, and because the copied reference still points to the same heap object, both threads can modify that object's fields.

### start and join order memory

Any write the caller makes before `start()` is visible to the new thread's first action, a guarantee called **happens-before**. Because `shared = 1` happens when the class loads—before `start()`—the worker reads `1` and adds its `2`. A successful `join()` works in the other direction: every write in the worker happens-before `join()` returns. After `join()`, `main` reads `workerLine` and sees `3`, whereas reading it before `join()` might still see `0` because the write either has not happened yet or is not yet visible to the caller. That is why the print statement stays after `join()`.

In `SharedScore`, the first thread writes `40`, `main` joins it, and then the second thread adds `60` before the second `join()` and the print of `100`. Letting both threads run `score = score + 50` at the same time would be an overlapping write, which this chapter does not solve; here `join()` enforces a clean order so the result is `100` on every run.

Remember that `main` is a thread too, with its own stack and the same shared heap. When only `main` is running, static fields still sit on the heap and locals sit on `main`'s stack; starting a second thread simply adds another stack while keeping the same heap.

| | Process | Thread |
| --- | --- | --- |
| What it is | A running program with its own memory | A path inside that process |
| Syntax | `ProcessBuilder` | `new Thread(...).start()` |
| When to use | You need separate memory and a separate crash | You need to share these objects |
| Speed or memory | A new address space | A new stack, the same heap |
| Common pitfall | Looking for a static field in a second JVM | Expecting a local to show up on another thread |

Which one should you pick? Use a thread when the work should share this JVM's objects. Start a process when the work needs its own memory.

## Example

The first program shows one static `score` to both threads. The first thread writes `40`. The second adds `60`. Guess the line after the joins.

```java SharedScore.java run
public class SharedScore {
    static int score = 0;
    public static void main(String[] args) throws Exception {
        // one static field is visible to both threads after each join
        Thread first = new Thread(() -> score = 40);
        first.start();
        first.join();
        Thread second = new Thread(() -> score = score + 60);
        second.start();
        second.join();
        System.out.println(score);
    }
}
```

**Expected output**

```output
100
```

`score` is one slot. The first assignment writes `40`. The first `join` makes that write visible before the second `start`. The second thread writes `40 + 60`. The second `join` is before the print. The line is `100`. If `score` were a local in `main`, the worker could not write it. The compiler blocks a shared local unless it is effectively final.

The second program keeps one shared `1`. The worker adds its local `2`. `main` adds its local `3`. Guess both lines.

```java TwoStacks.java run
public class TwoStacks {
    static int shared = 1;
    static int workerLine = 0;
    public static void main(String[] args) throws Exception {
        // the worker local is a different slot from the local in main
        Thread worker = new Thread(() -> {
            int mine = 2;
            workerLine = shared + mine;
        });
        worker.start();
        worker.join();
        int mine = 3;
        System.out.println(workerLine);
        System.out.println(shared + mine);
    }
}
```

**Expected output**

```output
3
4
```

`shared` is `1` for both. The worker's `mine` is `2` on its stack, so the first line is `3`. `main`'s `mine` is a second slot, value `3`, so the second line is `4`. The worker cannot touch `main`'s `mine`. `workerLine` is static, so `main` can read it after `join`. The print is not inside the worker. Both lines come after `join`.

Try it yourself. Remove the first `join` in `SharedScore`, and let the second thread compute `score + 60` before the first write is visible. Is `100` certain on every run?

:::answer
It is not certain. Without the first `join`, the second thread can read the old `0` and write `60`. `start` only promises that writes from before `start` are visible to the new thread. `join` is the wait for the other write. This program keeps both joins so the print is `100`.
:::

## Common mistakes

- Treating `new Thread` as a new operating-system process. It is a second stack in the same JVM.
- Expecting a local `int` to be visible to another thread. It lives in the caller's stack frame.
- Printing a shared field before `join`. The write may have happened and still be invisible to the caller.
- Treating a lambda as a shared stack slot. It captures an effectively final value.
- Looking for one static field across two JVM processes. Each process has its own copy of the class.

## Summary

- **Address space.** A process keeps its memory apart from other processes, and `Thread.start` does not ask for a new process.
- **Shared heap.** A static field is created once, so both threads read `SharedScore.score`.
- **Private stack.** Each thread's locals live in their own frame, even when the name is `mine`.
- **Join.** A successful `join` makes the worker's writes visible to the code after `join`.
- **Capture.** A lambda keeps a copy of a value, and a shared number needs a field.

The next chapter is Thread and Runnable. There `start`, `run`, and `join` are three different calls.

## Practice

1. What does `SharedScore` print, and where does the second thread read `40` from?

:::answer
The program prints `100`. `score` is one static field on the heap, one slot for both threads. The first thread writes `40`. The first `join` makes that write visible before the second thread runs. The second thread adds `60`. The second `join` happens before the print.
:::

2. Why does `TwoStacks` print two different lines when `shared` is `1` in both places?

:::answer
`shared` is one field. `mine` is two locals. The worker's local is `2`, so `workerLine` becomes `3`. The local in `main` is `3`, so the second line is `4`. The worker cannot write into `main`'s frame. `main` reads `workerLine` only after `join`.
:::

## Interview Q&A

:::qa
What does Thread.start create?
---
It schedules a thread inside the JVM process that is already running. A new address space is not created. The new thread shares the heap and keeps its own stack. A new process comes from `ProcessBuilder`, not from `Thread.start`.
:::

:::qa
Where does a static int live, and where does a local int live?
---
A static field lives with the class, on the heap. Threads in this process can read it. A local lives in the stack frame of the thread that is running the method. Two locals with the same name are two variables. The other thread does not see them until the value is stored in a shared field.
:::

:::qa
What does a successful join say about memory?
---
Every action in the joined thread happens-before the caller continues. That is why `main` can read the worker's write after `join`. The same read before `join` can still see the old value. Put a print after the threads whose writes the line depends on.
:::

:::qa
How does a lambda capture a local?
---
It captures the value of an effectively final local. It does not let the other thread write into your stack slot. The compiler rejects a capture of a local that changes later. Use a field when you need a shared counter. If the capture is a reference, both threads can see the same heap object.
:::
