---
title: JVM Memory and GC
slug: jvm-memory-gc
section: java-core
description: Stack versus heap, garbage collection, and the errors that mean memory trouble.
tags: [jvm, heap, gc]
---

## Why it matters

A running program means the JVM is using memory. Some values live a short life inside a method. Some objects stay shared across methods. When nobody needs an object, the garbage collector can remove it. You do not write `free`. You drop the reference, and the collector does the work.

This chapter asks three questions. Why are the stack and the heap different? How does the collector find an unreachable object, and what do young and old mean in simple words? How does memory trouble become `OutOfMemoryError` and `StackOverflowError`, and why is a list that only grows called a leak?

Both programs finish. There is no infinite recursion. No list is filled until the process crashes. `System.gc` is a hint, not a command. We do not call it. First decide which line has a short life, then look at the output.

In a backend this difference becomes clear when a server slowly eats memory. The request has ended, but the object is still sitting in a static list. The heap fills up. On the other side, a method that calls itself without stopping fills the stack. The two errors are different. The two cures are different. Remembering the name is not enough. You have to remember the place.

## Definition

A method call's local variables live in a stack frame. The frame goes away when the method returns. Objects created with new live on the heap. Garbage collection reclaims a heap object when no live reference can reach it. A static list that only adds objects keeps those objects reachable for the life of the class. That is a leak in practice: the collector cannot take them.

## Example

Brute force prints Runtime numbers and calls them the leak. The better picture is the stack frame versus the heap object. The optimal fix for a cache that only grows is a way out: remove, clear, or a bounded size. System.gc is a request, not a promise. The optimal habit is to drop the reference, not to beg the collector.

#### 1.1 Local variables

Each thread has its own stack. A method call pushes a frame. Parameters and local variables live inside the frame. When the method returns, the frame is popped. The next call brings a new frame. Picture a stack of plates. The plate on top is the method running now. When the work ends, take the plate away.

`depth` shows that stack with a small count. `depth(4)` builds a frame whose `left` is `4`. It calls `depth(3)`. Then `2`, then `1`, then `0`. When `left == 0`, the method returns `0`. Each caller adds `1` to that result. Four calls together make `4`. The base case is the stop. Without a stop the stack keeps growing.

Inside `main`, `String name` is also a local variable. The variable itself sits in the frame that belongs to `main`. `"Abhishek"` is a `String` object. The object lives on the heap. The variable points at that object. `println` writes `4` first, then the name. Both lines appear because the recursion stops and `main` moves forward.

```java StackDemo.java run
public class StackDemo {
    static int depth(int left) {
        if (left == 0) {
            return 0;
        }
        return 1 + depth(left - 1);
    }

    public static void main(String[] args) {
        // four calls, then stop. This is not an infinite recursion.
        System.out.println(depth(4));
        String name = "Abhishek";
        System.out.println(name);
    }
}
```

**Expected output**

```output
4
Abhishek
```

. `StackDemo` is that picture with a small recursion and a name..

#### 1.2 Objects

When `main` returns, its frame goes away. Local references go with it. If no other reference remains, the object becomes unreachable. The collector can remove it later. "Later" matters. Memory does not come back the instant the reference drops. The collector arrives on its own time. You do not control that time from business code.

#### 2.1 Unreachable objects

You do not free an object. You remove a reference. A local variable goes away by itself at the end of the method. `remove` or `clear` on a list removes the references inside. Assigning `null` also breaks a reference. When the last reference is gone, the object is unreachable. The collector can take that memory back for later objects.

. That is the rule..

#### 3.1 A static list that only grows

```text
static List<String> orders = new ArrayList<>();
orders.add("order-1");
orders.add("order-2");
```

```java LeakSketch.java run
import java.util.ArrayList;
import java.util.List;

public class LeakSketch {
    public static void main(String[] args) {
        // Local list: add two names, then drop them with clear.
        List<String> held = new ArrayList<>();
        held.add("order-1");
        held.add("order-2");
        System.out.println(held.size());
        held.clear();
        System.out.println(held.size());
    }
}
```

**Expected output**

```output
2
0
```

. `LeakSketch` does the opposite with a local list.. The strings `order-1` and `order-2` are lesson names.

#### 3.2 OutOfMemoryError versus StackOverflowError

| Error | Place | Common cause |
| --- | --- | --- |
| OutOfMemoryError | heap | reachable objects that are never released, or a very large allocation |
| StackOverflowError | one thread's stack | recursion that does not stop |

Both are `Error`s. Catching them and ignoring them is not a cure. After `OutOfMemoryError` the process is often still sick. `StackOverflowError` tells you about that thread's stack. It does not empty the heap. Read the stack trace in the log. On a heap error, ask which collection is growing. On a stack error, ask which method is calling itself.

> Remember: local variables live in a stack frame, and objects live on the heap. The collector can remove an unreachable object. System.gc is only a hint. OutOfMemoryError is heap trouble. StackOverflowError is stack trouble. The code on this page stops before either error.

## Dry run

StackDemo prints 4. A recursive or nested call built frames, and 4 is the depth or the value left when the frames returned. The frames are gone after the method returns. The printed 4 is a value that was returned, not a frame you can still touch. LeakSketch prints 2. The local list held two items. clear, or the end of the method, drops them. A static list of those same items would still be reachable.

## Common mistakes

- Calling a local variable a heap leak. The frame dies with the method.
- A static collection that only adds.
- System.gc() as a fix in application code.
- Confusing an OutOfMemoryError with a slow collector. One means the heap could not satisfy a request. The other means the collector is working.

## Summary

- **1. Stack and heap.** Parameters and local variables live inside the frame.
- **2. Garbage collection.** The rule of garbage collection is direct.
- **3. Leaks and errors.** A leak in Java does not mean a forgotten `free` the way it does in C.
- local variables live in a stack frame, and objects live on the heap. The collector can remove an unreachable object. System.gc is only a hint. OutOfMemoryError is heap trouble. StackOverflowError is stack trouble. The code on this page stops before either error.
- Read the trace again, including the empty input and the one-item case.

## Practice

1. Why does `depth(4)` return four, and why is each call's `left` separate?

:::answer
**Answer:** `depth(4)` returns 4 because each call returns 1 plus `depth(left - 1)`, and `depth(0)` returns 0. Four additions of 1 make 4. Each call's `left` is separate because each call has its own stack frame, and the parameter lives in that frame.

```java StackDepthAnswer.java run
public class StackDepthAnswer {
    static int depth(int left) {
        if (left == 0) {
            return 0;
        }
        return 1 + depth(left - 1);
    }

    public static void main(String[] args) {
        // Each call keeps its own left. depth(4) adds one four times.
        System.out.println(depth(4));
        System.out.println(depth(0));
        System.out.println(depth(1));
    }
}
```

```output
4
0
1
```
:::

2. Where does the variable `String name` live, and where does the `String` object live?

:::answer
**Answer:** The variable `String name` lives in `main`'s stack frame and holds a reference. The `String` object, the characters of `"Abhishek"`, lives on the heap. A reference is a small value that says where the object is. The frame goes away when `main` returns.

```java NameHeapAnswer.java run
public class NameHeapAnswer {
    public static void main(String[] args) {
        String name = "Abhishek";
        // The variable sits in the frame. The characters sit on the heap.
        System.out.println(name);
        System.out.println(name.length());
        System.out.println("".length());
        name = null;
        System.out.println(name == null);
    }
}
```

```output
Abhishek
8
0
true
```
:::

3. What does unreachable mean, and why does `System.gc` not turn it into a guarantee?

:::answer
**Answer:** Unreachable means no root can follow references to the object. Roots include live stack locals and static fields. `System.gc` does not turn that into a guarantee. It is a hint, and the runtime may ignore it. The collector reclaims unreachable objects later, on its own schedule.

```java UnreachableHintAnswer.java run
public class UnreachableHintAnswer {
    public static void main(String[] args) {
        String order = new String("order-1");
        System.out.println(order);
        order = null;
        System.gc();
        // gc is a hint. The reference is already null either way.
        System.out.println(order == null);
    }
}
```

```output
order-1
true
```
:::

## Interview Q&A

:::qa
What is the difference between the stack and the heap?
---
Each thread has its own stack. A method call keeps a frame. Parameters and local variables live in that frame. When the method returns, the frame goes away. The value of an `int` sits here. The address of a reference variable sits here too. The heap is shared. An object built with `new` lives there.
:::

:::qa
When can the garbage collector remove an object?
---
When the object is outside the reach of any root. Roots include local variables of a live method and static fields. The chain built from those roots is the reachable objects. Objects whose chain has broken are unreachable. The collector can reuse their memory later. You do not write `free`. You drop the reference.
:::

:::qa
Why should you not treat System.gc as emptying memory?
---
`System.gc` gives the JVM a hint. The JVM may run that hint or skip it. It is not a button that fixes a leak. If you are holding the object in a static list, the collector cannot drop it, no matter how many times you give the hint. No program in this chapter makes this call.
:::

:::qa
What do young and old generations mean in simple words?
---
New objects arrive in the young area. Most of them live a short life, so the cleanup there is fast and frequent. An object that is still tied to some root after several cleanups is promoted toward the old area. The old area is cleaned less often. The data you hold for a long time lives there.
:::

:::qa
How can Java leak memory when there is a GC?
---
The collector can remove only an unreachable object. If you keep holding the reference, the object stays reachable. A `static` list that calls `add` on every request and never calls `remove` is a direct sample of a leak. The objects stay alive after the request ends, because of the list. `LeakSketch` does not make that leak.
:::

## Problems

Read these next. They are the official pages for this chapter.

1. [Garbage collection](https://docs.oracle.com/en/java/javase/21/gctuning/introduction-garbage-collection-tuning.html)
2. [The JVM](https://docs.oracle.com/javase/tutorial/getStarted/intro/definition.html)
3. [Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html)
4. [Getting started](https://docs.oracle.com/javase/tutorial/getStarted/index.html)
5. [Runtime](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Runtime.html)
6. [Stack and heap in the language tour](https://docs.oracle.com/javase/tutorial/java/javaOO/objects.html)
