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

In Java Core you started a thread and updated a shared counter. That counter lived inside one JVM process. A second operating-system process cannot read that number directly. Each thread keeps its own locals, so two variables with the same name are two slots. An interviewer asks where a static field sits and where a local sits. Where you'll see this in a real job, every request thread on one server reads the same configuration object, and a method variable stays with that call.

## Definition

A process is a running program. It has its own memory. The operating system keeps that memory apart from other processes. The English name for this boundary is an address space. A Java `Thread` is a path inside that same JVM process. `Thread.start` does not ask for a new address space. Threads of that process share the heap. A static field lives on that shared heap. `SharedScore.score` is one `int` for both threads. Each thread has its own stack. A local such as `mine` is created when the method runs on that thread. The worker's `mine` and `main`'s `mine` share only the name.

## How it works

### A process keeps separate memory

When you run `java SharedScore`, the operating system creates one process. The JVM lives inside it. An address space means the addresses in this process are not the addresses of another process. A bad pointer in one process does not corrupt an object in another. That is why isolation exists. A crash, the memory, and the open files stay with that process unless you share on purpose. `Thread.start` does not break this wall. It asks for another execution path in the same process. A new process is built with `ProcessBuilder`. That is a separate program, with its own memory. This chapter does not run it, because the question here is sharing inside one JVM.

Two processes share a number only when the operating system gives them shared memory, a file, or a pipe. A Java static field is not that path. The field is visible in the same process. A second JVM starts its own `score` at zero. Your first JVM's `40` does not arrive there.

### One heap, a stack per thread

The heap is the memory where objects and static fields live. When the class loads, `score` is created once. Both threads read and write that slot. The assignment `score = 40` does not make a fresh copy. It changes that int. The second thread writes `100` for `score + 60` once it can see `40`. The program joins the first thread, then starts the second, so this order is fixed.

The stack is separate because each thread has its own calls. A frame appears when a method runs. Local variables live in that frame. When the frame ends, the locals go away. The worker's `mine` sits on the worker stack. `main`'s `mine` sits on the main thread's stack. Both names are `mine`. The slots are different. Assigning `2` to one does not create `3` in the other. Recursion deepens that same stack. A `StackOverflowError` on one thread does not fill the other thread's stack. The program counter belongs to each thread too. Two threads can stand on different lines of the same method.

An object is on the heap even when the reference is local. In `Object box = new Object()`, `box` is a reference on the stack. The object itself is on the heap. Another thread sees that object only when the reference reaches it. A static field can share that reference. A purely local reference does not walk onto the other stack by itself.

### A lambda does not hand over the stack slot

A lambda can read a local from `main` when that local is effectively final. That means one assignment, and no second assignment after the lambda. The compiler rejects a local that changes. The value the lambda keeps is a capture. It does not give your stack slot to the other thread. The worker reads the copy. It cannot write into `main`'s frame. A shared number has to be a field, not a local. A reference to an array or an object can be captured. The copied reference still points at one heap object. Both threads can touch that object's fields. That is why a shared counter is a field.

### start and join order memory

A write the caller made before `start` is visible to the new thread's first action. The English name for this rule is happens-before. `shared = 1` happened when the class loaded, before `start`. The worker reads `1` and adds its `2`. A successful `join` is the other direction. Every action in the worker happens-before `join` returns. After `join`, `main` reads `workerLine` and sees `3`. The same read before `join` can still see `0`, because the write has not happened yet, or it happened and is not yet visible to the caller. The print stays after `join` for this reason.

The first thread writes `40`. `main` joins it. Then the second thread adds `60`. The second `join` is before the print. The line is `100`. Letting both threads run `score = score + 50` at the same time is an overlapping write. This chapter does not fix that result. That rule belongs to a later chapter. Here `join` builds the order, so the sharing is visible and the number is the same on every run.

`main` is a thread as well. Its stack is separate. Its heap is the same heap. While only `main` is running, a static field is still on the heap and a local is still on the stack. When a second thread arrives, the process does not receive a whole new memory. A new stack appears, and the heap stays the one heap.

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
