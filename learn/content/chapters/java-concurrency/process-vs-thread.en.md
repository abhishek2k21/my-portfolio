---
title: "Process and thread"
slug: process-vs-thread
section: java-concurrency
description: "Threads in one JVM share the heap. Each thread keeps its own stack."
tags: ["process","thread","heap","stack"]
code: java
---

## Why it matters

A kitchen has one fridge and several cooks. The fridge is the heap. Each cook's cutting board is that thread's stack. If you treat a new Thread as a new operating-system process, you will expect a private plates and you will be wrong. The JVM is one process. Every thread you start lives inside it and can read the same static field. That is why a counter on a class is visible to every request thread, and why a local int is not. This chapter is the picture you need before any lock. Without it, synchronized looks like a spell instead of a rule about shared memory.

## Definition

A process has its own address space. The operating system does not let one process read another process's memory unless they set up shared memory on purpose. A Java Thread is not that. Thread.start does not call fork. It creates a thread of execution inside the JVM process. Threads in that process share the heap. Static fields live with the class, on that shared heap, so SharedPlates.plates is one int for every thread. Each thread has its own stack. A local variable such as mine is created when that method runs on that thread. The worker's mine and main's mine share a name and nothing else. A lambda that mentions a local captures a copy of a value that is effectively final. It does not hand the other thread your stack slot. The program counter is also per thread, which is why two threads can be in different lines of the same method.

Read main from the top. start asks the runtime to schedule a new thread. join waits until that thread has finished, and the actions inside the thread happen-before the line after a successful join. The counter in these files is named plates. It starts at 0 unless the file sets another number. Two adds of 50 are the usual story. The build compiles each file with javac for release 21 and runs it once. The output fence is that run. A program whose next run could print a different line is not used here. A deadlock waits forever, so the lesson describes it and does not execute it. A stuck process would fail the build.

## Example

Brute force is hoping a second run prints the same line. The better step writes the interleaving on paper, including the lost update that stays at 50. The optimal step is the program the build runs, with join or one lock so the printed number is the one you can recompute.

One static field. The first thread stores 40 and is joined. The second thread adds 60. Both threads used the same plates.

```java SharedPlates.java run
// The build checks this run.
public class SharedPlates {
    static int plates = 0;
    public static void main(String[] args) throws Exception {
        Thread first = new Thread(() -> plates = 40);
        first.start();
        first.join();
        Thread second = new Thread(() -> plates = plates + 60);
        second.start();
        second.join();
        System.out.println(plates);
    }
}
```

**Expected output**

```output
100
```

shared is one field. mine inside the worker is a different local from mine in main.

```java TwoStacks.java run
// The build checks this run.
public class TwoStacks {
    static int shared = 1;
    public static void main(String[] args) throws Exception {
        Thread worker = new Thread(() -> {
            int mine = 2;
            System.out.println(shared + mine);
        });
        worker.start();
        worker.join();
        int mine = 3;
        System.out.println(shared + mine);
    }
}
```

**Expected output**

```output
3
4
```

SharedPlates prints 100. The first thread assigns 40, and main joins it, so the assignment happens-before the second thread starts. The second thread reads that 40 and writes 100. Join is the reason the number is stable. TwoStacks prints 3 and then 4. The worker adds shared 1 and its own 2. main adds the same shared 1 and a different local 3. If plates had been a local inside main and the worker never received it, the worker could not have updated main's stack. The static field is the shared fridge. The locals are the cutting boards.

Say the printed number before you say the class name. That number is what the build wrote, and a pencil should reach it. Start at the first assignment and write the value down. Treat start and join as a fence. Code after a successful join may use the worker's writes, and it may not use a write that has not happened yet. Treat a lock as a door. One thread is inside, the other waits, and the door is one object, not the type of the variable. Treat wait as a chair. The thread sits only while the flag is false, and it looks at the flag again when it stands up. Treat an atomic update as one step that either lands or does not. A false compare-and-set is a result. It is not a crash, and it did not store the new number. Treat a pool as a worker you do not hold in your hand. shutdown is how that worker is allowed to leave. get is how the caller receives the value. If you cannot point at the line that prints the output, the chapter is still unfinished. Add the class name after the trace. A label without the trace invites a second run that would not match the fence. Speak the trace once, end on the printed line, and the tool stays tied to a number you computed yourself.

## Dry run

Start with plates equal to 0. Thread one runs plates = 40 and then ends. main returns from join. Thread two runs plates = plates + 60, which is 40 + 60, and ends. main joins it and prints 100. In the second file, shared is 1. The worker's mine is 2, so the first line is 3. main's mine is 3, so the second line is 4. Nothing in the worker changes main's mine.

## Common mistakes

- Calling new Thread a new process. It is another thread in the same JVM.
- Expecting a local int to be visible to a second thread. That local lives on the caller's stack.
- Reading a static field from two threads with no join and no lock, then trusting one lucky 100.
- Thinking a lambda shares the stack slot. It captures a value, and that value must be effectively final.

## Summary

- The JVM is one process. Thread.start does not create an operating-system process.
- Static fields are on the shared heap. Every thread can see SharedPlates.plates.
- Each thread has its own stack. Two locals named mine are two variables.
- A successful join makes the worker's writes visible to the code after join.
- A lambda captures a value. It does not publish your stack slot.

## Practice

1. What does SharedPlates print, and why is it not 40?

:::answer
It prints 100. The first thread stores 40, main joins, and the second thread adds 60. Both threads used the one static field.
:::

2. Why does TwoStacks print two different sums?

:::answer
shared is 1 for both lines. The worker's local mine is 2, so the line is 3. main's local mine is 3, so the line is 4.
:::

3. What would go wrong if you removed both joins and still expected 100?

:::answer
The print could run before either write. Join is what makes this run stable. Without it the lesson would be a race, and the build could not trust one output.
:::

## Interview Q&A

:::qa
Does Thread.start create a process?
---
No. The JVM is already one process. start schedules another thread inside that process. The new thread shares the heap and keeps its own stack.
:::

:::qa
Where does a static int live?
---
It lives with the class, on the heap the threads share. SharedPlates.plates is one int. That is why the second thread can add 60 to the first thread's 40.
:::

:::qa
Where does a local int live?
---
It lives on the stack of the thread that is running that method. The worker's mine and main's mine are different variables that happen to use the same name.
:::

:::qa
What does a successful join promise?
---
Every action in the joined thread happens-before the caller continues. That is why main can print 100 after the second join and the build sees that same line.
:::

:::qa
What does a lambda capture?
---
It captures the value of a local that is effectively final. It does not let the other thread write into your stack slot. If you need a shared counter, use a field.
:::

## Problems

Read these next. They are the Java 21 pages for Thread, wait, happens-before, locks, atomics, pools, concurrent maps, and virtual threads.

1. [Thread](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Thread.html)
2. [Object.wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html)
3. [Happens-before](https://docs.oracle.com/javase/specs/jls/se21/html/jls-17.html)
4. [ReentrantLock](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/concurrent/locks/ReentrantLock.html)
5. [AtomicInteger](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/concurrent/atomic/AtomicInteger.html)
6. [ExecutorService](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/concurrent/ExecutorService.html)
7. [ConcurrentHashMap](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/concurrent/ConcurrentHashMap.html)
8. [Virtual threads](https://docs.oracle.com/en/java/javase/21/core/virtual-threads.html)
