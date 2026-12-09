---
title: JVM memory and GC
slug: jvm-memory
section: java-core
description: A local int lives with the call. The object lives on the heap. final blocks a second assignment, finally still runs, and finalize is not a tool.
tags: [stack, heap, final, gc]
template: concept
---

## Why it matters

A local `int` and a `Box` on the heap are not the same storage. Mixing `final`, `finally`, and `finalize` is a classic interview trap. `final` is a rule about assignment. `finally` is the block that still runs. `finalize` is a method the garbage collector might call. You do not use it. Where you'll see this in a real job: a pass mark that must not be assigned again. A log line that must print after try. And an object the collector can take once no variable points at it.

## Definition

The stack holds the current call's locals. The heap holds objects. A local int lives with the call. The object lives on the heap. When the method returns, the local is gone. The object stays until nothing points at it. Garbage collection takes back heap objects no live reference can reach. `final` means one assignment. `finally` means the block after `try`. `finalize` is not a close method. You do not call it to free the object.

Tiny example: a local `3` and a `Box` whose field is `3` both print `3`. One is a local. One is a field.

## How it works

### Stack and heap

`int local = 3` stores 3 in `main`'s frame. `new Box(3)` allocates the object on the heap. The local variable `box` holds the reference. `box.n` reads the field. Both prints are 3. They are not the same 3. Changing the field would not change the local. The sample changes neither.

When `main` returns, the frame is popped. The local `int` goes with it. The `Box` becomes unreachable if nothing else points at it. The collector takes unreachable objects back. It does not run on the line you choose. This sample does not call `System.gc`. A test that expects a print from the collector flakes.

A stack overflow is a different failure from an out-of-memory error. Recursion that never returns fills frames until `StackOverflowError`. Too many live objects fill the heap until `OutOfMemoryError`. This chapter runs neither. Recursion that does not return is not a demo. It is a crash. The fix is a base case. That belongs with your methods, not with a program built to die.

References live in the frame. The object lives on the heap. An `ArrayList` is an object. The list variable is a reference. Clearing the variable does not mean the collector ran. It means you dropped your reference.

### final, finally, finalize

`final int pass = 40` allows one assignment. A second `pass = 0` does not compile. The sample prints 40 and does not assign again. `final` on a variable is not `finally`. `final` on a class means no subclass. The inheritance chapter already showed that as one word. The sample here is a local.

`try` prints try. `finally` prints finally. There is no catch because nothing is thrown. `finally` still runs. The exceptions chapter taught this for a block that must close. The same block prints the line you need on both paths. Do not return from `finally`. A return there replaces the value try meant to give.

`finalize` is a method on `Object`. The collector may call it before taking the object back. It is deprecated. It may never run. It may run after you needed the close. It is not a substitute for try-with-resources. It is not a method you call to free a file. The file chapter closed the reader with try-with-resources. That is the tool. `finalize` is the word you must not mix with the other two. This chapter does not override it. It does not call it.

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
