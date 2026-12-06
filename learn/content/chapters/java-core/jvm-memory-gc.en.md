---
title: JVM Memory and GC
slug: jvm-memory-gc
section: java-core
description: Stack versus heap, garbage collection, and the errors that mean memory trouble.
tags: [jvm, heap, gc]
---

## Introduction

A running program means the JVM is using memory. Some values live a short life inside a method. Some objects stay shared across methods. When nobody needs an object, the garbage collector can remove it. You do not write `free`. You drop the reference, and the collector does the work.

This chapter asks three questions. Why are the stack and the heap different? How does the collector find an unreachable object, and what do young and old mean in simple words? How does memory trouble become `OutOfMemoryError` and `StackOverflowError`, and why is a list that only grows called a leak?

Both programs finish. There is no infinite recursion. No list is filled until the process crashes. `System.gc` is a hint, not a command. We do not call it. First decide which line has a short life, then look at the output.

In a backend this difference becomes clear when a server slowly eats memory. The request has ended, but the object is still sitting in a static list. The heap fills up. On the other side, a method that calls itself without stopping fills the stack. The two errors are different. The two cures are different. Remembering the name is not enough. You have to remember the place.

Flipkart keeps order objects on the heap and method calls on the stack. The samples are that lesson. They are not Flipkart's private memory layout, GC settings, or a claim about a Flipkart bug.

## 1. Stack and heap

:::company
name: IRCTC
hi: IRCTC yeh khule mein karta hai: passenger train book karta hai aur site us booking ka PNR dikhati hai. Diagram yahi dikhata hai: order object heap pe rakhe aur method calls stack pe.
en: IRCTC keeps order objects on the heap and method calls on the stack. In public, a passenger books a train and the site shows that booking's PNR.
:::

:::steps
title: Stack and heap
subtitle: Like IRCTC keeping an order on the heap and a call on the stack
nodes: Call | Stack | Heap
captions: method | frame | order object
pill: ok | two places
step: 1. A call arrives | A frame is pushed on the stack | focus: 0
step: 2. An order is created | The object stays on the heap | focus: 1
step: 3. Heap | In "Stack and heap", Heap is the last stop, after Stack. The note "order object" is what you check on this stop: Heap means order object at this moment. | focus: 2
:::

### 1.1 Local variables

:::steps
title: Local variables
subtitle: Like a worked trace of Local variables
nodes: depth | depth(4) | left | 4
captions: start | check | result | edge
pill: ok | trace
step: 1. depth | Each thread has its own stack. | focus: 0
step: 2. depth(4) | A method call pushes a frame. | focus: 1
step: 3. left | Parameters and local variables live inside the frame. | focus: 2
step: 4. 4 | When the method returns, the frame is popped. | focus: 3
:::

Each thread has its own stack. A method call pushes a frame. Parameters and local variables live inside the frame. When the method returns, the frame is popped. The next call brings a new frame. Picture a stack of plates. The plate on top is the method running now. When the work ends, take the plate away.

`depth` shows that stack with a small count. `depth(4)` builds a frame whose `left` is `4`. It calls `depth(3)`. Then `2`, then `1`, then `0`. When `left == 0`, the method returns `0`. Each caller adds `1` to that result. Four calls together make `4`. The base case is the stop. Without a stop the stack keeps growing.

Each call has its own `left`. The frame for `depth(4)` holds `4` while the frame below holds `3`. They do not share one variable. After the return, the lower frame goes away, and the upper one adds its `1` and returns itself. While you study recursion, do not think "one `left` is changing". Each frame has its own copy.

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

The first line is the result of the recursion. The second line is the text of the local variable. The comment in the file says this is not an infinite recursion. `left` is one smaller on every call and stops at zero. If you remove the base case, this same method will fill the stack. That version will not run here. We do not show a crash. We show the stop.

The stack is small compared with the heap. It is fine for frames. It is not the place to store a thousand objects. Objects go on the heap. A local variable keeps only their address, or a primitive value, inside the frame. The value of `int left` is in the frame. The address of `name` is in the frame. The characters are in the object.

Flipkart keeps a method call's frame on the stack while an order object lives on the heap. `StackDemo` is that picture with a small recursion and a name. It is not Flipkart's private memory layout.

### 1.2 Objects

The heap is the shared area where objects are created. `new` asks for memory there. An `ArrayList`, a `String`, and your order object all live on the heap. All threads see one heap. Each thread has its own stack. That is why one thread cannot read another thread's local variable directly, unless you store the reference in a shared place.

A string literal is a little special. The JVM can reuse the same text from the string pool. The pool is still in the world of the heap. So `name` disappears when the method ends, but it is not always right to call the literal `"Abhishek"` garbage at once, because of the pool. For learning, a clear object is one you build with `new` and that no static place is holding.

When `main` returns, its frame goes away. Local references go with it. If no other reference remains, the object becomes unreachable. The collector can remove it later. "Later" matters. Memory does not come back the instant the reference drops. The collector arrives on its own time. You do not control that time from business code.

Two threads can see the same object on the heap. The counter in the concurrency chapter was careful for that reason. The object is shared. The stack is not. When you think "this variable is private", ask: is the variable local, or is the object in a static field or in another thread's hand? Being local and the object being private are different facts.

## 2. Garbage collection

:::company
name: Uber
hi: Uber yeh khule mein karta hai: rider trip maangta hai aur paas ka driver accept karta hai. Diagram yahi dikhata hai: un order objects ko chhod de jo kisi reference se nahi milte, aur collector baad mein unhe hata sake.
en: Uber drops order objects that no reference can reach, and a collector reclaims them later. In public, a rider requests a trip and a nearby driver accepts it.
:::

:::steps
title: Unreachable order
subtitle: Like Uber letting a dropped order be reclaimed later
nodes: Root | Chain | Object
captions: live ref | reachable | or gone
pill: ok | unreachable can go
step: 1. Drop the reference | The order cannot be reached from a root | focus: 0
step: 2. The collector arrives | The memory can be reused later | focus: 1
step: 3. Object | In "Unreachable order", Object is the last stop, after Chain. The note "or gone" is what you check on this stop: Object means or gone at this moment. | focus: 2
:::

### 2.1 Unreachable objects

:::steps
title: Unreachable objects
subtitle: Like a worked trace of Unreachable objects
nodes: remove | clear | null | System.gc
captions: start | check | result | edge
pill: ok | trace
step: 1. remove | The rule of garbage collection is direct. | focus: 0
step: 2. clear | An object the collector can remove is one that cannot be reached from a live reference. | focus: 1
step: 3. null | A live start comes from some roots. | focus: 2
step: 4. System.gc | Local variables of a method are roots, while the frame is alive. | focus: 3
:::

The rule of garbage collection is direct. An object the collector can remove is one that cannot be reached from a live reference. A live start comes from some roots. Local variables of a method are roots, while the frame is alive. Static fields are roots too, while the class is loaded. Objects on a chain from those roots are reachable. The rest are unreachable.

You do not free an object. You remove a reference. A local variable goes away by itself at the end of the method. `remove` or `clear` on a list removes the references inside. Assigning `null` also breaks a reference. When the last reference is gone, the object is unreachable. The collector can take that memory back for later objects.

`System.gc` is only a hint. You can ask the JVM to consider a collection. The JVM may accept that request or ignore it. It is not a button that brings memory back. Writing `System.gc` at the end of a business method is a bad habit. The timing can be slow, and a leak is still a leak if you are holding the reference yourself. No program in this chapter calls that hint.

A small picture: three objects are created, the method keeps them in a local list, the method ends, and the list was local. The frame is gone, the list is gone, and the three objects can be unreachable. The collector takes them when it needs space, or when its policy says so. Your `println` should not wait for the collector. The program is correct when the references are correct, not when you have called out to the collector.

Flipkart drops order objects that no live reference can reach, and a collector could reclaim them later. That is the rule. It is not Flipkart's private GC setting.

### 2.2 Young and old in simple words

Most objects live a short life. A request arrives, a little calculation happens, the response leaves, and nobody needs the objects in between. The JVM respects that habit and thinks of the heap in generations. New objects arrive in the young area. A small cleanup there is fast, because most new objects are already dead. People call that small cleanup a minor collection.

An object that is still reachable from some root after several small cleanups is promoted toward the old area. Promotion means this: the object looks long-lived, so take it out of the young room and keep it in the old room. The old area is cleaned less often. When it is cleaned, the pause can be longer, because the objects you have carefully kept live there.

This picture is enough for learning. A real collector, such as today's default G1, works in regions, but the idea of young and old is still inside it. There is no rush to memorize names and flags. The rush is this: short-lived objects are cheap, and long-lived objects are your responsibility. Something you put in a static list forever does not stay in the young room. It moves toward old and sits on the heap.

## 3. Leaks and errors

:::company
name: Google Maps
hi: Google Maps yeh khule mein karta hai: koi jagah search karta hai aur map route dikhata hai. Diagram yahi dikhata hai: static list mein har order hamesha add kare to woh leak banata hai.
en: Google Maps leaks memory if a static list only adds order objects and never drops them. In public, a person searches a place and the map draws a route.
:::

:::steps
title: Growing order list
subtitle: Like Google Maps filling the heap if a list only grows
nodes: Static | Add | Heap
captions: always live | no remove | stays full
pill: bad | leak if only add
step: 1. Every order is added | A static list still holds it after the request | focus: 0
step: 2. Clear drops them | A local list releases references with clear | focus: 1
step: 3. Heap | In "Growing order list", Heap is the last stop, after Add. The note "stays full" is what you check on this stop: Heap means stays full at this moment. | focus: 2
:::

### 3.1 A static list that only grows

:::steps
title: A static list that only grows
subtitle: Like a worked trace of A static list that only grows
nodes: free | static | add | remove
captions: start | check | result | edge
pill: ok | trace
step: 1. free | A leak in Java does not mean a forgotten the way it does in C. | focus: 0
step: 2. static | Here a leak means: you are holding a reference you no longer need. | focus: 1
step: 3. add | The collector cannot touch the object, because your chain still reaches it. | focus: 2
step: 4. remove | The simplest story is a static list that only calls add. | focus: 3
:::

A leak in Java does not mean a forgotten `free` the way it does in C. Here a leak means: you are holding a reference you no longer need. The collector cannot touch the object, because your chain still reaches it. The simplest story is a `static` list that only calls `add`. A static field stays alive with the class. The class stays alive while the program runs. Every order goes into that list. There is no `remove`. The list keeps growing. The heap keeps filling.

```text
static List<String> orders = new ArrayList<>();
orders.add("order-1");
orders.add("order-2");
```

This sketch is for reading. It is not a running file. It has no `clear`. If every request puts a new id into this list, and the list is static, the objects stay reachable after the request ends. That is the leak. The server crashes when the heap cannot grow any further. We do not take it to that limit here.

The program below shows the opposite habit, and it finishes. The list is local, not static. Two strings are added. The size prints as `2`. `clear` removes the references inside. The size prints as `0`. The list object itself stays reachable from `main`'s frame while the method runs. After `clear`, `"order-1"` and `"order-2"` are no longer tied to the list. At the end of the method the list can also drop, because it is local.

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

The first line says two things are inside. The second line says the count is zero after `clear`. This program does not fill memory and fall over. It shows that removing a reference is in your hands. The collector can help once you have broken the chain. A static list that only grows does not break the chain. A local list that is cleared does.

When you write a cache, ask the same question. Is there a way to take an old entry out of this map? Will the key still sit there after the request? If the answer is "always add, never remove", you are writing a leak, even if the class is named `Cache`. Memory is not released by a name. It is released by a reference.

Flipkart leaks memory if a static list only adds order objects and never drops them. `LeakSketch` does the opposite with a local list. This is not a claim about a Flipkart bug. The strings `order-1` and `order-2` are lesson names.

### 3.2 OutOfMemoryError versus StackOverflowError

:::steps
title: OutOfMemoryError versus StackOverflowError
subtitle: Like a worked trace of OutOfMemoryError versus StackOverflowError
nodes: OutOfMemoryError | StackOverflowError | depth | left == 0
captions: start | check | result | edge
pill: ok | trace
step: 1. OutOfMemoryError | arrives when the JVM cannot give out new memory. | focus: 0
step: 2. StackOverflowError | The common heap shape is this: so many objects are reachable, or one allocation is so large, that young and old together cannot make space. | focus: 1
step: 3. depth | The message often mentions Java heap space. | focus: 2
step: 4. left == 0 | A static list that only grows is the story of this error, on a long run. | focus: 3
:::

`OutOfMemoryError` arrives when the JVM cannot give out new memory. The common heap shape is this: so many objects are reachable, or one allocation is so large, that young and old together cannot make space. The message often mentions Java heap space. A static list that only grows is the story of this error, on a long run. On this page we do not fill a list to that limit. Learn the name of the error. Do not produce it on purpose.

`StackOverflowError` is not a heap story. It is the story of that one thread's stack. So many frames are piled up that a new frame cannot be created. The most common cause is recursion with no base case, or so many calls that the base case is too far away. `depth` is safe on this page because it returns when `left == 0`. After four frames the pile shrinks. If that `if` were missing, this same method would go on to a stack error.

| Error | Place | Common cause |
| --- | --- | --- |
| OutOfMemoryError | heap | reachable objects that are never released, or a very large allocation |
| StackOverflowError | one thread's stack | recursion that does not stop |

Both are `Error`s. Catching them and ignoring them is not a cure. After `OutOfMemoryError` the process is often still sick. `StackOverflowError` tells you about that thread's stack. It does not empty the heap. Read the stack trace in the log. On a heap error, ask which collection is growing. On a stack error, ask which method is calling itself.

Printing a maximum heap number is not the way to learn this chapter. That number will differ on your machine, and it does not state the GC rule. The rule is this: keep a short life in a stack frame and a young object, keep a long life only when you truly need it, and give recursion a stop that is certain to arrive.

> Remember: local variables live in a stack frame, and objects live on the heap. The collector can remove an unreachable object. System.gc is only a hint. OutOfMemoryError is heap trouble. StackOverflowError is stack trouble. The code on this page stops before either error.

## Summary

- **1. Stack and heap.** Parameters and local variables live inside the frame.
- **2. Garbage collection.** The rule of garbage collection is direct.
- **3. Leaks and errors.** A leak in Java does not mean a forgotten `free` the way it does in C.
- local variables live in a stack frame, and objects live on the heap. The collector can remove an unreachable object. System.gc is only a hint. OutOfMemoryError is heap trouble. StackOverflowError is stack trouble. The code on this page stops before either error.
- Read the trace again, including the empty input and the one-item case.
## Practice Questions

1. Why does `depth(4)` return four, and why is each call's `left` separate?

:::answer
**Answer:** `depth(4)` returns 4 because each call returns 1 plus `depth(left - 1)`, and `depth(0)` returns 0. Four additions of 1 make 4. Each call's `left` is separate because each call has its own stack frame, and the parameter lives in that frame.

A stack frame is the private slice of one call. It holds that call's parameters and locals. `left` is not one shared variable on the heap.

Walk the prints. `depth(4)` sees 4, so it calls `depth(3)`. That frame's `left` is 3, then 2, then 1, then `depth(0)`, which returns 0 and stops. The frame with 1 returns `1 + 0`. The frame with 2 returns `1 + 1`. Then `1 + 2`, then `1 + 3`, which is 4. The first line is `4`. `depth(0)` prints `0`. `depth(1)` prints `1`.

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

**Edges:** Zero is the stop: one frame returns 0 and makes no further call. One step, `depth(1)`, returns 1. `left` is an `int`, so a `null` argument is not possible. The limit is deleting `left == 0`. The frames never stop, and that thread's stack throws `StackOverflowError`. This program keeps the stop.
:::

2. Where does the variable `String name` live, and where does the `String` object live?

:::answer
**Answer:** The variable `String name` lives in `main`'s stack frame and holds a reference. The `String` object, the characters of `"Abhishek"`, lives on the heap.

A reference is a small value that says where the object is. The frame goes away when `main` returns. The object stays while some reference can still reach it. A string literal may also be kept by the pool, which is still part of the heap's world.

Walk the prints. `name` is set to `"Abhishek"`. The first line is that text. `length()` reads the heap object and prints `8`. The empty string `""` is still an object, and its length prints `0`. Then `name` is assigned `null`: the variable remains in the frame and points at no object. The last line is `true`.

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

**Edges:** `null` means the variable is there and the object is not, so `length` must not be called on it. An empty string is one object of length 0, not null. One character would still be a heap object with a reference in the frame. The limit is thinking the characters sit inside the local variable. Only the reference does.
:::

3. What does unreachable mean, and why does `System.gc` not turn it into a guarantee?

:::answer
**Answer:** Unreachable means no root can follow references to the object. Roots include live stack locals and static fields. `System.gc` does not turn that into a guarantee. It is a hint, and the runtime may ignore it.

The collector reclaims unreachable objects later, on its own schedule. Dropping the last reference does not mean the bytes came back on the next line.

Walk the prints. `new String("order-1")` allocates an object, and the local `order` is a root pointing at it. The first line is `order-1`. `order = null` drops that root. If nothing else points at the object, it is unreachable. `System.gc()` asks for a collection and does not promise one. The last line is `true` because the variable is null, whether or not a collection ran.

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

**Edges:** One extra reference, such as a list that still holds the string, keeps the object reachable. An empty local that was never assigned is just null, with no object to collect. `System.gc` on an object you still reference changes nothing about reachability. The limit is reading the call as "memory returned on this line." It did not.
:::

4. What is the difference between the young area and the old area, in simple words?

:::answer
**Answer:** The young area is where new objects are allocated, and most of them die at the next minor collection. The old area holds objects that survived several collections, and it is collected less often.

A minor collection looks through young objects. Promotion moves a survivor into the old area. This program cannot print a generation number. It shows a new local next to a static root that can keep an object for a long time.

Walk the prints. `new String("ticket")` is a fresh allocation, the kind that starts in the young area. The first line is `ticket`. When `main` returns, that local stops being a root. `kept` is static, so it is a root for as long as the class stays loaded. `kept.add("kept")` stores one string on that chain. The second line is `1`.

```java YoungOldAnswer.java run
import java.util.ArrayList;
import java.util.List;

public class YoungOldAnswer {
    static List<String> kept = new ArrayList<>();

    public static void main(String[] args) {
        String ticket = new String("ticket");
        System.out.println(ticket);
        // A static list is a long-lived root. The local name dies with main.
        kept.add("kept");
        System.out.println(kept.size());
    }
}
```

```output
ticket
1
```

**Edges:** A brand-new object starts young. One static reference can keep it long enough for a later collection to promote it. An object with no root is not promoted; it can be reclaimed from young space. The limit of this printout is that `1` is a list size, not a report of which area the runtime chose. `System.gc` still does not promise a promotion.
:::

5. Why does the collector not take the objects in a static list that only calls `add`?

:::answer
**Answer:** The collector does not take those objects because the static list is a root and `add` only lengthens the chain. An object a root can reach is reachable, so it is not garbage.

A leak here is not a forgotten `free`. It is a reference you still hold after the request that needed the object is over.

Walk the prints. `held` is static, so it lives as long as the class is loaded. `add("order-1")` stores one string. Nothing calls `remove` or `clear`. The lines are `1` and `order-1`. The collector can see the static field, then the list, then the string. It leaves the string in place.

```java StaticHoldAnswer.java run
import java.util.ArrayList;
import java.util.List;

public class StaticHoldAnswer {
    static List<String> held = new ArrayList<>();

    public static void main(String[] args) {
        held.add("order-1");
        // The static list is a root, so the collector must leave the string alone
        System.out.println(held.size());
        System.out.println(held.get(0));
    }
}
```

```output
1
order-1
```

**Edges:** An empty static list holds no elements, and the list object itself stays reachable. One added string is enough to remain if you never remove it. Assigning the static field to `null` would drop the whole chain. The limit is a cache that only calls `add`. The class name does not make the objects unreachable.
:::

6. Why does `LeakSketch` print two numbers, `2` then `0`?

:::answer
**Answer:** `LeakSketch` prints `2` then `0` because two strings are added to a local list, the size is printed, `clear` drops the inner references, and the size is printed again.

`clear` empties the list. It does not destroy the list object. The list stays reachable from `main` until `main` returns. The strings become unreachable if no other root points at them.

Walk the prints. `local` is a new `ArrayList` in `main`, not a static field. Two `add` calls store `"order-1"` and `"order-2"`. The first line is `2`. `clear` removes both slots. The second line is `0`. This run does not fill the heap. It shows the inner references leaving.

```java LeakClearAnswer.java run
import java.util.ArrayList;
import java.util.List;

public class LeakClearAnswer {
    public static void main(String[] args) {
        List<String> local = new ArrayList<>();
        local.add("order-1");
        local.add("order-2");
        System.out.println(local.size());
        local.clear();
        // clear drops the inner references. The list object itself is still local.
        System.out.println(local.size());
    }
}
```

```output
2
0
```

**Edges:** One `add` then `clear` would print `1` then `0`. An empty list prints `0` and `0`. A `null` list cannot be cleared. The limit is making that list static and only calling `add`: the second number would stay above 0, and the collector would not take the strings.
:::

7. Why do `OutOfMemoryError` and `StackOverflowError` fill different places?

:::answer
**Answer:** `OutOfMemoryError` and `StackOverflowError` fill different places. The first means the heap could not satisfy an allocation, often because too many objects are still reachable or one array is huge. The second means one thread could not push another stack frame, often because recursion has no stop.

The heap is the shared object area. Each thread has its own stack. Filling one does not mean the other is full. Both types are `Error`. Catching them and carrying on is not a repair.

Walk the prints. `depth(4)` still stops when `left` is 0, so it returns 4 and the first line is `4`. The program then prints the two place names, `heap` and `stack`, and returns. It does not allocate until the heap fails, and it does not recurse until the stack fails.

```java TwoErrorsAnswer.java run
public class TwoErrorsAnswer {
    static int depth(int left) {
        if (left == 0) {
            return 0;
        }
        return 1 + depth(left - 1);
    }

    public static void main(String[] args) {
        // Stop while the stack and the heap still have room
        System.out.println(depth(4));
        System.out.println("heap");
        System.out.println("stack");
    }
}
```

```output
4
heap
stack
```

**Edges:** `depth(0)` uses one frame and returns 0. One more frame per call stays safe only while the stop can be reached. A `null` slot inside a giant list still occupies heap. The limit is producing either error on purpose. This page names the two places and returns before either one.
:::

## Assignment

Write `FrameNote.java`. Give it a method `steps` that takes `int left`. If `left` is zero, return `0`. Otherwise return `1 + steps(left - 1)`. In `main`, print `steps(3)`. After that, build a local `ArrayList`, put one string `"note"` in it, print the size, call `clear`, and print the size again.

Example shape:

```text
3
1
0
```

Rules:

- Do not remove the base case. The program should finish.
- Do not make the list static. Keep it local, and empty it with `clear`.
- Do not write a runtime call that asks for the heap size.
- Do not write `System.gc`. It is only a hint, and it is not part of this assignment's arithmetic.
- The public class name must match the file name.
- The three lines of output should match the shape above.

Bonus: in a comment, write that the frame of `steps` is on the stack and the list object is on the heap. A comment does not run. It is a reminder for you.

Flipkart places an order object on the heap and a method call on the stack. Your file prints `3`, then `1`, then `0`. It does not invent a Flipkart heap size.

## Q&A

:::qa
What is the difference between the stack and the heap?
---
Each thread has its own stack. A method call keeps a frame. Parameters and local variables live in that frame. When the method returns, the frame goes away. The value of an `int` sits here. The address of a reference variable sits here too.

The heap is shared. An object built with `new` lives there. All threads can see that object if they hold a reference. The stack is small and grows and shrinks with calls. The heap fills with objects. Do not call them one memory. Flipkart keeps order objects on the heap and method calls on the stack. That is the lesson, not a private layout.
:::

:::qa
When can the garbage collector remove an object?
---
When the object is outside the reach of any root. Roots include local variables of a live method and static fields. The chain built from those roots is the reachable objects. Objects whose chain has broken are unreachable. The collector can reuse their memory later.

You do not write `free`. You drop the reference. `clear`, `remove`, or the end of a method can all remove a reference. There is no promise that memory comes back in the same millisecond. The collector arrives on its own policy.
:::

:::qa
Why should you not treat System.gc as emptying memory?
---
`System.gc` gives the JVM a hint. The JVM may run that hint or skip it. It is not a button that fixes a leak. If you are holding the object in a static list, the collector cannot drop it, no matter how many times you give the hint.

No program in this chapter makes this call. Keep this habit: keep references correct, and give the collector its own time. Putting a hint at the end of a production method can be both slow and useless. The cure for a leak is a dropped reference, not a hint.
:::

:::qa
What do young and old generations mean in simple words?
---
New objects arrive in the young area. Most of them live a short life, so the cleanup there is fast and frequent. An object that is still tied to some root after several cleanups is promoted toward the old area.

The old area is cleaned less often. The data you hold for a long time lives there. A static collection that only grows sends those objects toward old and fills the heap. A short life is cheap. A long life is your responsibility.
:::

:::qa
How can Java leak memory when there is a GC?
---
The collector can remove only an unreachable object. If you keep holding the reference, the object stays reachable. A `static` list that calls `add` on every request and never calls `remove` is a direct sample of a leak. The objects stay alive after the request ends, because of the list.

`LeakSketch` does not make that leak. The list is local. After two items, `clear` makes the size zero. The output is `2` then `0`. The program does not crash. The real danger is the list that grows for the whole life of the program. If you write a cache, also write the way out. Flipkart leaks in that pattern. This page does not claim that Flipkart has that bug.
:::

:::qa
How are OutOfMemoryError and StackOverflowError different?
---
`OutOfMemoryError` arrives when there is no heap space for an allocation. Many reachable objects, or one very large allocation, are the common causes. A static list that only grows moves toward this error on a long run. We do not run a program to that limit.

`StackOverflowError` arrives when one thread's stack fills up. Recursion without a base case piles frames on. `StackDemo` is safe because it stops at zero and prints `4`. Do not catch either error and ignore it. On a heap error, look for a growing collection. On a stack error, look for the method that calls itself without a stop.
:::
