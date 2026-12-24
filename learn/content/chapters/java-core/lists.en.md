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

One roll. Guess the five lines.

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

Three `add` calls run. Then `set` replaces Rahul with Ravi. The size stays 3. `get(0)` is Meera. Aman is still at index 2. So `contains` is true. `indexOf` is 2. `remove(2)` deletes Aman. The print is the list's own text, `[Meera, Ravi]`. `get` past `size` would throw. That call is not run.

One chain. Guess the three lines.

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

`add` stores idli first. `addFirst` hooks chai at the front. `addLast` hooks vada at the end. On three nodes, `get(0)` and `get(2)` are fine. On a long chain, `get` in the middle walks. This list is short, so that walk does not show. The shape is still a chain, not a sheet.

A delete during the walk. Guess the line.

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

`hasNext` asks whether an element is left. `next` returns it and steps forward. `remove` deletes the element that `next` just returned. During a walk, only that delete is safe. Here `names.remove` throws `ConcurrentModificationException`. The fix is `it.remove()`. The list that remains holds Meera and Aman.

`asList` shares the array. Guess the three lines.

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

`set(1, "DSA")` changes slot 1 of the list. It also changes slot 1 of the array. So `row[1]` is DSA. The size stays 2. `fixed.add("OS")` throws `UnsupportedOperationException`. When you must grow, make a copy first. The shared array is the trap. A later edit of `row` shows up in `fixed`.

Try it yourself. An `ArrayList` adds Meera, then Rahul. You call `remove(0)`. What is `size`, and what does `get(0)` return?

:::answer
size is 1. get(0) is Rahul. remove(0) deleted Meera and shifted Rahul into index 0. The list did not leave a hole. get(1) would now be past the end, so that call is not made.
:::

## Common mistakes

- A raw `ArrayList` with no `<String>`. The compiler stops checking the element type.
- Calling `get` with the size as the index. The last index is `size - 1`.
- `names.remove` inside a for-each. Use `Iterator.remove`.
- `asList` and then `add`. The size is fixed. Copy into an `ArrayList` first.
- Choosing `LinkedList` for a roll you read by index.
- Treating `size` as the hidden room. `size` is the element count. Growth stays inside.

## Summary

- **ArrayList.** A row of slots that grows. `get` jumps to the slot. Add at the end is the common case. Growth is about 1.5 times.
- **LinkedList.** A chain of nodes. The ends are cheap. `get(i)` walks.
- **The brackets.** `ArrayList<String>` holds strings. Do not drop the brackets.
- **Iterator.** `hasNext`, `next`, and `remove`. That `remove` is the safe delete.
- **asList.** It puts a list on the array. `set` writes through. `add` does not work.

Next, a set keeps each id once. Order is a choice: hash, arrival, or sorted. `equals` and `hashCode` travel together.

## Practice

1. The roll adds Meera, Rahul, and Aman, then `set(1, "Ravi")` and `remove(2)`. What is printed for the list?

:::answer
[Meera, Ravi]. set replaced Rahul and did not change the size. remove(2) deleted Aman, who was still at index 2. The size before the remove was 3. The printed list uses the list's own format, with brackets and a comma.
:::

2. A for-each is walking a list and the body calls `names.remove`. What is thrown, and what fix still deletes `"skip"`?

:::answer
ConcurrentModificationException. The for-each iterator sees a change it did not make. The fix is Iterator it = names.iterator(), then it.remove() when it.next() returns skip. That delete is the one the iterator allows. The list that remains holds the other names, in order.
:::

## Interview Q&A

:::qa
Why does ArrayList grow by about 1.5, not by one slot?
---
An add that finds no spare room builds a new array and copies the old elements. Growing by one slot would copy on every add. That is the same cost as building a String with plus inside a loop. Growing by old + (old >> 1) copies rarely. Only a fraction of the empty slots is spare. The empty constructor starts with room for 10. size is the count of elements, not that spare room. You do not need to print the room.
:::

:::qa
When is LinkedList the wrong default?
---
When you get by index. get(i) walks the chain from the nearer end. A roll that reads row 40 on every request pays for that walk. ArrayList get jumps to the slot. LinkedList wins when you add or remove at the ends and you do not index into the middle. add(0, name) on an ArrayList shifts every element, so a loop of those calls is the slow ArrayList case. Most lists in this course are ArrayList.
:::

:::qa
What does Arrays.asList actually return?
---
A fixed-size list that sits on the array. set writes the array slot. FixedRow shows this: row[1] becomes DSA. add and remove throw UnsupportedOperationException, because the length cannot change. The list and the array are the same storage. If the row must grow, copy it: new ArrayList<String>(Arrays.asList(row)). Do not treat asList as a normal ArrayList.
:::

:::qa
Why does remove inside for-each fail?
---
for-each uses an iterator. The iterator checks that the list has not changed since the iterator was created, except through its own remove. names.remove changes the list. The next step of the iterator throws ConcurrentModificationException. Call it.remove() on the element that next just returned. hasNext and next are the walk. remove without a next, or two removes, is also illegal. One next, then at most one remove.
:::

:::qa
What do the angle brackets mean?
---
ArrayList<String> is a list whose elements are strings. The compiler rejects an add of the wrong type. ArrayList<Integer> holds the wrapper, not a bare int, because a list stores objects. Dropping the brackets makes a raw list and turns the check off. Do not do that. The generics chapter explains erasure and bounds. This chapter only needs this: the element type is written in the brackets, and you keep it.
:::
