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

`local` is in the frame. `box` is a reference. `box.n` is a field on the heap. Both values are 3. `pass` is final. The print is 40. A second assignment does not compile. Try prints try. Finally prints finally. There is no exception and no catch. `finalize` is in none of the programs.

Try it yourself. `final int pass = 40`. What is printed? What happens if the next line is `pass = 0`?

:::answer
40 is printed. pass = 0 does not compile. final allows one assignment. finally is a different word. The block after try still runs and prints finally. finalize is the third word. You do not call it to free the Box.
:::

## Common mistakes

- Saying the `Box` lives inside the local variable. The local holds a reference.
- Calling `System.gc` and expecting a line of output from the collector.
- Running unbounded recursion to "show" a stack overflow.
- Treating `finalize` as the way to close a file.
- Returning from `finally` and hiding the value from try.
- Assigning a `final` local a second time.

## Summary

- **Local.** `int local = 3` lives in the frame. The print is 3.
- **Heap.** `new Box(3)` is an object. `box.n` is also 3.
- **final.** `pass` is 40. A second assignment does not compile.
- **finally.** The block prints finally after try, even with no catch.
- **finalize.** It is deprecated. It is not a close method. This chapter does not call it.

Next, `var` asks the compiler to read a local's type from the first value. The type stays fixed after that.

## Practice

1. `int local = 3` and `new Box(3)` with field `n`. What are the two printed lines? Where does the object live?

:::answer
3, then 3. The local int is in main's frame. The Box is on the heap, and box holds the reference. The two 3s are different values. When main returns, the frame goes. The Box can be taken back once nothing reachable points at it. The sample does not call the collector.
:::

2. `final int pass = 40`, then a try that prints try and a finally that prints finally. What are the three lines? Why is finalize not one of them?

:::answer
40, try, finally. final blocks a second assignment. finally runs on the way out of try. finalize is a deprecated method the collector might call. This program does not override it and does not call it. A file is closed with try-with-resources. The file chapter already used that form.
:::

## Interview Q&A

:::qa
Where does a local int live, and where does the Box live?
---
The int lives in main's stack frame. new Box allocates the object on the heap, and the local variable box holds the reference. Printing local and box.n gives 3 and 3. They are not the same storage. When main returns, the frame is removed. The object stays until no reachable reference points at it. The collector takes back what it cannot reach, on its own schedule.
:::

:::qa
What is the difference between final, finally, and finalize?
---
final on a local allows one assignment. final int pass = 40 prints 40, and pass = 0 does not compile. finally is the block that runs when try finishes, so the sample prints try and then finally. finalize is a deprecated method on Object that the collector may call before taking the object back. It is not a close method. It may never run. This chapter does not call it. Close a reader with try-with-resources.
:::

:::qa
What is a GC root?
---
A root is a place the collector treats as live: references in a stack frame, and static fields. From those it follows fields to other objects. An object with no path from a root is unreachable and may be taken back. Dropping the last variable that pointed at the Box makes the Box unreachable. That does not mean the memory was freed on that line. System.gc is a hint, not a print statement, and this sample does not call it.
:::

:::qa
Why not demo StackOverflowError with recursion?
---
A method that calls itself with no base case fills stack frames until the thread dies with StackOverflowError. That is a crash, not an example with stable output. OutOfMemoryError is the heap filling with objects that are still reachable. The two errors are different, and neither appears in a program this site runs. Show the local and the heap object. Explain the crash in words.
:::

:::qa
Why is finalize the wrong place to close a file?
---
The collector calls it if it calls it, and not at the moment you have finished reading. The process can exit with the file still open. That is why finalize is deprecated. try-with-resources runs close when the block ends, on success and on a throw. The file chapter used that form for a BufferedReader. final and finally are the words you use. finalize is the word you recognize and leave alone.
:::
