---
title: JVM memory and GC
slug: jvm-memory
section: java-core
description: A local int lives with the call. The object lives on the heap. final blocks a second assignment, finally still runs, and finalize is not a tool.
tags: [stack, heap, final, gc]
template: concept
---

## Why it matters

A local `int` and a `Box` on the heap are not the same storage, and mixing the three words `final`, `finally`, and `finalize` is a classic interview trap. `final` is a rule about assignment. `finally` is a block that still runs. `finalize` is a method the garbage collector might call, and you do not use it. Where you'll see this in a real job: a pass mark that must not be reassigned, a log line that must print after the try, and an object the collector can reclaim once no variable points at it.

## Definition

The stack holds the current call's locals. The heap holds objects. Garbage collection reclaims heap objects that no live reference can reach. `final` means one assignment. `finally` means a block after `try`. `finalize` is not a close method and not a tool this chapter teaches you to call.

Think of the stack as the slip in your hand and the heap as the shelf. When the method returns, the slip is gone. The box on the shelf stays until nobody's slip names it, and then the collector may take it. You do not stand at the shelf and shout `finalize`.

Tiny example: a local `3` and a `Box` whose field is `3` both print `3`. One is the local. One is the field.

## How it works

### Stack and heap

`int local = 3` stores 3 in the frame of `main`. `new Box(3)` allocates the object on the heap and stores a reference in the local variable `box`. `box.n` reads the field. Both prints are 3. They are not the same 3. Changing a field would not change the local, and the sample does not change either.

When `main` returns, the frame is popped. The local `int` is gone with it. The `Box` becomes unreachable if nothing else points at it. The collector reclaims unreachable objects. It does not run at a line you choose, and this sample does not call `System.gc`. A test that expects a print from the collector is a test that flakes.

A stack overflow is a different failure from an out-of-memory error. Unbounded recursion fills frames until `StackOverflowError`. A huge number of live objects fills the heap until `OutOfMemoryError`. This chapter does not run either. Recursion that never returns is not a demo. It is a crash. The fix is a base case, which belongs with the methods you already know, not with a program that is meant to die.

References live in the frame. The object lives on the heap. An `ArrayList` is an object. The list variable is a reference. Clearing the variable does not mean the collector has run. It means you dropped your reference.

### final, finally, finalize

`final int pass = 40` allows one assignment. A second `pass = 0` does not compile. The sample prints 40 and does not assign again. `final` on a variable is not `finally`. `final` on a class means no subclass, which the inheritance chapter already used as a word you might see. Here the sample is the local.

`try { System.out.println("try"); } finally { System.out.println("finally"); }` prints try, then finally. There is no catch because nothing throws. `finally` still runs. The exceptions chapter taught this for a gate that must close. The same block prints a line you need either way. Do not return from `finally`. A return there replaces the value the try meant to give back.

`finalize` is a method on `Object` that the collector may call before it reclaims an object. It is deprecated. It may never run. It may run after you needed the close. It is not a substitute for try-with-resources, and it is not a method you call to free a file. The file chapter closed a reader with try-with-resources. That is the tool. `finalize` is the word you must not confuse with the other two. This chapter does not override it and does not call it.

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

Which one should you pick? A local number is on the stack. The object is on the heap. A value that must not change is `final`. A block that must run is `finally`. Closing a file is try-with-resources. `finalize` is the one you leave unused.

The collector's roots are the stack frames and static fields that still point at objects. From those, it follows fields. What it cannot reach, it may reclaim. You do not need that trace to read `WhereLives`. You need it to answer why dropping the last reference matters and why `finalize` is the wrong place to close a gate.

## Example

A local and a field, then `final` and `finally`. Guess the lines.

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

`local` is the frame. `box` is a reference. `box.n` is the field on the heap. Both values are 3. `pass` is final, so the print is 40 and a second assignment would not compile. The try prints try. The finally prints finally, with no exception and no catch. `finalize` is not in either program.

Try it yourself. `final int pass = 40`. What is printed, and what happens if the next line is `pass = 0`?

:::answer
40 is printed. pass = 0 does not compile. final allows one assignment. finally is a different word: the block after try still runs and prints finally. finalize is the third word, and you do not call it to free the Box.
:::

## Common mistakes

- Saying the `Box` lives inside the local variable. The local holds a reference.
- Calling `System.gc` and expecting a line of output from the collector.
- Running unbounded recursion to "show" a stack overflow.
- Treating `finalize` as the way to close a file.
- Returning from `finally` and hiding the try's value.
- A second assignment to a `final` local.

## Summary

- **Local.** `int local = 3` lives in the frame. The print is 3.
- **Heap.** `new Box(3)` is the object. `box.n` is also 3.
- **final.** `pass` is 40. A second assignment does not compile.
- **finally.** The block prints finally after try, even with no catch.
- **finalize.** Deprecated, not a close method, not called in this chapter.

Next, `var` lets the compiler write the type of a local, and only a local.

## Practice

1. `int local = 3` and `new Box(3)` with field `n`. What are the two printed lines, and where does the object live?

:::answer
3, then 3. The local int is in main's frame. The Box is on the heap, and box holds a reference. The two 3s are separate values. When main returns, the frame goes away. The Box can be reclaimed only after nothing reachable points at it. The sample does not call the collector.
:::

2. `final int pass = 40`, then a try that prints try and a finally that prints finally. What are the three lines, and why is finalize not one of them?

:::answer
40, try, finally. final stops a second assignment. finally runs on the way out of the try. finalize is a deprecated method the collector might call, and this program does not override it or call it. A file is closed with try-with-resources, which the file chapter already used.
:::

## Interview Q&A

:::qa
Where does the local int live, and where does the Box live?
---
The int lives in the stack frame of main. new Box allocates the object on the heap, and the local variable box stores a reference to it. Printing local and box.n prints 3 and 3. They are not the same storage. When main returns, the frame is discarded. The object remains only while some reachable reference points at it. The collector reclaims what it cannot reach, on its own schedule.
:::

:::qa
What is the difference between final, finally, and finalize?
---
final on a local allows one assignment. final int pass = 40 prints 40, and pass = 0 does not compile. finally is a block that runs when the try ends, so the sample prints try and then finally. finalize is a deprecated Object method the collector may call before reclaiming an object. It is not a close method, it may never run, and this chapter does not call it. Close a reader with try-with-resources.
:::

:::qa
What is a GC root?
---
A root is a place the collector treats as live: a stack frame's references, and static fields. From those it follows fields to other objects. An object with no path from a root is unreachable and may be reclaimed. Dropping the last variable that pointed at a Box makes the Box unreachable. It does not mean the memory is free on that line. System.gc is a hint, not a print statement, and this sample does not call it.
:::

:::qa
Why not demo StackOverflowError with recursion?
---
A method that calls itself with no base case fills stack frames until the thread dies with StackOverflowError. That is a crash, not an example with stable output. OutOfMemoryError is the heap filling with objects that are still reachable. The two errors are different, and neither belongs in a program this site runs. Show the local and the heap object. Explain the crash in words.
:::

:::qa
Why is finalize the wrong place to close a file?
---
The collector calls it if it calls it at all, and not at the moment you finished reading. A process can exit with the file still open. finalize is deprecated for that reason. try-with-resources runs close when the block ends, on the success path and on a throw. The file chapter used that form for a BufferedReader. final and finally are the words you use. finalize is the word you recognise and leave alone.
:::
