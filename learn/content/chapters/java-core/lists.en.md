---
title: Lists
slug: lists
section: java-core
description: An ArrayList is a row of slots that can grow, and a LinkedList is slow when you walk to the middle.
tags: [arraylist, linkedlist, iterator]
template: concept
---

## Why it matters

An array cannot grow once you create it, and in the morning you rarely know how many names will arrive by evening. `ArrayList` solves this by adding new slots as `add` runs, while `get(index)` jumps straight to any slot in constant time. `LinkedList` takes the opposite trade-off: adding at either end is cheap, but reaching the middle means walking node by node, which is slow. Interviewers ask about this performance trade-off, the roughly `1.5x` growth rule, `Arrays.asList` and its fixed size, and why calling `list.remove` during a for-each loop throws `ConcurrentModificationException` (meaning the list was modified while something was iterating over it). Where you'll see this in a real job: an attendance roll that starts empty and grows as students arrive without rebuilding an array by hand.

## Definition

A list keeps elements in insertion order and lets you append more at the end. `ArrayList` stores items in a resizable row of slots, whereas `LinkedList` stores each item in a node linked to the next node; both implement `List` for a chosen element type.

Tiny example: add Meera, Rahul, and Aman, call `set(1, "Ravi")`, and remove Aman—the list prints `[Meera, Ravi]`.

## How it works

### The element type

Writing `ArrayList<String>` tells the compiler this list holds strings only, so trying to `add` an `int` fails at compile time. Leaving off the angle brackets creates a raw `ArrayList` that disables that check—never write raw lists. While erasure and bounds are covered in the generics chapter, here the brackets simply name the element type. For numbers, write `ArrayList<Integer>` using the `Integer` wrapper you learned earlier, because lists store objects rather than bare `int` primitives.

`add` appends an element to the end and returns `true`, while `get(index)` reads a slot using zero-based indexing just like an array. `set(index, value)` replaces an existing slot without changing `size`, whereas `remove(index)` deletes that slot and shifts every later element one step left, changing their indexes. `size()` reports how many elements are currently stored (not the hidden spare capacity), `contains` and `indexOf` scan elements using `equals`, and `isEmpty()` returns `true` when `size` is `0`.

### Why add is usually cheap

With the no-argument constructor, an `ArrayList` starts with internal room for 10 elements. When `size` is about to exceed that capacity, Java allocates a larger array and copies the old elements over, growing to `old + (old >> 1)`—roughly 1.5 times the old capacity (with a small minimum bump). There is no public getter for that spare capacity; you only observe `size()`. Copying 10 elements occasionally is cheap, whereas copying on every single `add` would be as slow as building a `String` with `+` inside a loop. That spare room exists because appending at the end is the common case; by contrast, calling `add(0, x)` shifts every existing element right, so doing it in a loop is slow.

`LinkedList` never shifts elements in an array because each node points to both the next and previous nodes. `addFirst` and `addLast` link a new node at either end, while `get(i)` walks from whichever end is closer, making middle lookups slow on long lists. If your code jumps straight to row 40, use `ArrayList`; if it behaves like a queue touching only the ends, `LinkedList` works, though most lists in Java are `ArrayList`.

| | ArrayList | LinkedList |
| --- | --- | --- |
| What it is | A growable array | A chain of nodes |
| Syntax | `new ArrayList<String>()` and `get(i)` | `addFirst`, `addLast`, `get(i)` walks |
| When to use | Index reads, add at the end | Add or remove only at the ends |
| Performance or memory | `get` is a jump. Insert in the middle shifts. Growth copies about 1.5 times | Ends are cheap. `get(i)` walks. Extra pointers per element |
| Common pitfall | `add(0, x)` in a loop | Using it because the name sounds advanced |

Which one should you pick? Default to `ArrayList` unless you have measured a true end-only workload. Both are shown below so you can see the difference, and the roll uses `ArrayList`.

### Iterator and asList

Calling `names.remove` inside a for-each loop throws `ConcurrentModificationException` (not run here) because a for-each loop uses an `Iterator` under the hood, and that iterator detects that the list was modified behind its back. The safe fix is to call `Iterator.remove()` directly so the iterator performs the deletion itself and keeps the walk consistent.

`Arrays.asList(row)` wraps an existing array in a fixed-size `List` view. Calling `set` writes straight through to that array, while `add` and `remove` throw `UnsupportedOperationException` (not run here) because the list's length is locked to the array's length. Whenever you need a list that can grow, copy it into a new `ArrayList` with `new ArrayList<String>(Arrays.asList(row))`.

## Example

Here is a roll call example. Guess the five lines before running it.

```java RollCall.java run
import java.util.ArrayList;

public class RollCall {
    public static void main(String[] args) {
        // set replaces; remove shifts the tail
        ArrayList<String> names = new ArrayList<String>();
        names.add("Meera");
        names.add("Rahul");
        names.add("Aman");
        names.set(1, "Ravi");
        System.out.println(names.size());
        System.out.println(names.get(0));
        System.out.println(names.contains("Aman"));
        System.out.println(names.indexOf("Aman"));
        names.remove(2);
        System.out.println(names);
    }
}
```

**Expected output**

```output
3
Meera
true
2
[Meera, Ravi]
```

Three `add` calls populate the list, and then `set(1, "Ravi")` replaces `"Rahul"` with `"Ravi"` without changing the size, which stays `3`. `get(0)` returns `"Meera"`, and since `"Aman"` is still at index `2`, `contains("Aman")` returns `true` and `indexOf("Aman")` returns `2`. Finally, `remove(2)` deletes `"Aman"`, leaving `[Meera, Ravi]` when printed. Calling `get` with an index at or past `size` would throw `IndexOutOfBoundsException`, so we keep indexes within bounds.

Next is a `LinkedList` example. Guess the three lines of output.

```java LineUp.java run
import java.util.LinkedList;

public class LineUp {
    public static void main(String[] args) {
        // the ends are the cheap operations
        LinkedList<String> line = new LinkedList<String>();
        line.add("idli");
        line.addFirst("chai");
        line.addLast("vada");
        System.out.println(line.get(0));
        System.out.println(line.get(2));
        System.out.println(line);
    }
}
```

**Expected output**

```output
chai
vada
[chai, idli, vada]
```

`add` appends `"idli"` first, `addFirst` links `"chai"` at the front, and `addLast` links `"vada"` at the end. On a three-node chain, `get(0)` and `get(2)` return quickly, whereas on a long `LinkedList`, calling `get` for a middle index has to walk node by node. Because this list is tiny, that traversal cost is not visible here, though the underlying structure is still a chain of nodes rather than a contiguous array.

Here is how to safely remove an item while iterating. Guess the output line.

```java DropSkip.java run
import java.util.ArrayList;
import java.util.Iterator;

public class DropSkip {
    public static void main(String[] args) {
        // iterator.remove is the delete the walk understands
        ArrayList<String> names = new ArrayList<String>();
        names.add("Meera");
        names.add("skip");
        names.add("Aman");
        Iterator<String> it = names.iterator();
        while (it.hasNext()) {
            if (it.next().equals("skip")) {
                it.remove();
            }
        }
        System.out.println(names);
    }
}
```

**Expected output**

```output
[Meera, Aman]
```

`hasNext` checks whether another element remains, `next` returns it and advances the cursor, and `it.remove()` deletes the element that `next` just returned. During iteration, only `Iterator.remove` keeps the iterator's internal state in sync—calling `names.remove` directly inside a for-each loop would throw `ConcurrentModificationException`. The remaining list holds `[Meera, Aman]`.

Finally, see how `Arrays.asList` shares storage with the backing array. Guess the three lines.

```java FixedRow.java run
import java.util.Arrays;
import java.util.List;

public class FixedRow {
    public static void main(String[] args) {
        // set writes the array; the size stays the array length
        String[] row = {"Java", "SQL"};
        List<String> fixed = Arrays.asList(row);
        fixed.set(1, "DSA");
        System.out.println(fixed.get(0));
        System.out.println(row[1]);
        System.out.println(fixed.size());
    }
}
```

**Expected output**

```output
Java
DSA
2
```

Calling `fixed.set(1, "DSA")` updates slot `1` of the list and writes straight through to `row[1]` in the underlying array, while `size()` remains `2`. Calling `fixed.add("OS")` would throw `UnsupportedOperationException` because a list backed by `Arrays.asList` cannot change length. If you need a growable list, copy it into a new `ArrayList` first, and remember that any later edit to `row` also shows up in `fixed`.

Try it yourself: an `ArrayList` adds `"Meera"`, then `"Rahul"`, and then you call `remove(0)`. What is `size()`, and what does `get(0)` return?

:::answer
`size()` is `1`, and `get(0)` returns `"Rahul"`. Calling `remove(0)` deletes `"Meera"` and shifts `"Rahul"` left into index `0` without leaving an empty gap. Index `1` is now past the end of the list, so calling `get(1)` would throw an exception.
:::

## Common mistakes

- Using a raw `ArrayList` without `<String>`, which disables compile-time type checking on elements.
- Calling `get(size)` instead of `get(size - 1)`—valid indexes run from `0` to `size - 1`.
- Calling `names.remove(...)` inside a for-each loop instead of using `Iterator.remove()`.
- Calling `add` or `remove` on the fixed-size list returned by `Arrays.asList` instead of copying it into a new `ArrayList` first.
- Picking `LinkedList` for a list you primarily read by index.
- Confusing `size()` with internal capacity; `size()` returns only the count of stored elements, while spare room stays hidden inside `ArrayList`.

## Summary

- **ArrayList:** A resizable array where `get(index)` jumps directly to a slot, appending at the end is the common fast path, and capacity grows by roughly `1.5x` when full.
- **LinkedList:** A doubly linked chain of nodes where adding or removing at either end is cheap, while `get(i)` walks node by node.
- **Type parameters:** Writing `ArrayList<String>` lets the compiler enforce element types; avoid raw lists without angle brackets.
- **Iterator:** Use `hasNext()`, `next()`, and `it.remove()` when deleting elements during a loop.
- **Arrays.asList:** Wraps an array in a fixed-size `List` view where `set` writes through to the array and `add` or `remove` fails.

Next, you will see how a `Set` keeps each value only once, how order depends on whether you choose hash, arrival, or sorted order, and why `equals` and `hashCode` must agree.

## Practice

1. A list adds `"Meera"`, `"Rahul"`, and `"Aman"`, then calls `set(1, "Ravi")` and `remove(2)`. What does printing the list output?

:::answer
`[Meera, Ravi]`. `set(1, "Ravi")` replaces `"Rahul"` without changing the size, and `remove(2)` deletes `"Aman"`, who was still at index `2` (the size before removal was `3`). Printing the list outputs its standard bracketed, comma-separated format.
:::

2. A for-each loop walks a list and calls `names.remove(...)` in the loop body. What exception is thrown, and how do you fix the loop to safely delete `"skip"`?

:::answer
`ConcurrentModificationException` is thrown because the for-each loop's hidden `Iterator` detects that the list was modified outside of its own methods. To fix it, obtain an explicit `Iterator<String> it = names.iterator()` and call `it.remove()` when `it.next().equals("skip")`. The remaining elements stay in order.
:::

## Interview Q&A

:::qa
Why does ArrayList grow by about 1.5x instead of one slot at a time?
---
Whenever `add` runs out of spare capacity, `ArrayList` must allocate a new array and copy all existing elements into it. Growing by a single slot would force a full copy on every `add`, which is just as slow as concatenating a `String` with `+` inside a loop. Growing by `old + (old >> 1)` (about `1.5x`) keeps copies infrequent while wasting only a fraction of the array as spare room. The no-arg constructor starts with room for 10 elements, and `size()` reports only the active elements, not that hidden capacity.
:::

:::qa
When is LinkedList the wrong default?
---
`LinkedList` is the wrong choice whenever you read elements by index, because `get(i)` has to walk the node chain from whichever end is closer. A list that jumps straight to row 40 pays that traversal cost on every lookup, whereas `ArrayList.get` jumps directly to the slot. `LinkedList` only wins when you strictly add or remove at the ends and never index into the middle; conversely, calling `add(0, x)` in a loop is the slow case for `ArrayList` because every element shifts right. Most lists in Java codebases should default to `ArrayList`.
:::

:::qa
What does Arrays.asList actually return?
---
It returns a fixed-size `List` backed directly by the original array. Calling `set` writes through to the array—as shown in `FixedRow`, where `row[1]` becomes `"DSA"`—while `add` and `remove` throw `UnsupportedOperationException` because the array's length cannot change. Since the list and array share the same storage, if you need a resizable list, copy it with `new ArrayList<String>(Arrays.asList(row))`.
:::

:::qa
Why does calling remove inside a for-each loop fail?
---
A for-each loop uses an `Iterator` behind the scenes, and that iterator checks whether the list was structurally modified outside of its own `remove()` method. Calling `names.remove` changes the list behind the iterator's back, so the next step throws `ConcurrentModificationException`. The safe fix is to use `Iterator` directly and call `it.remove()` right after `it.next()` returns the item to delete (calling `remove` without `next`, or calling it twice in a row, is illegal).
:::

:::qa
What do the angle brackets in ArrayList<String> mean?
---
They specify the element type stored in the list so the compiler can reject invalid `add` calls at compile time. For numbers, you write `ArrayList<Integer>` using the wrapper class because lists hold objects rather than bare `int` primitives. Leaving off the brackets creates a raw `ArrayList` that turns off type checking, which you should never do. Type erasure and bounds are covered in the generics chapter; here, the key rule is to always keep the element type in brackets.
:::
