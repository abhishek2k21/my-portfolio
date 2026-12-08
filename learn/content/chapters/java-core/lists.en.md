---
title: Lists
slug: lists
section: java-core
description: ArrayList grows. LinkedList trades random access for cheap ends. Iterator.remove is the safe delete. asList does not grow.
tags: [arraylist, linkedlist, iterator]
template: concept
---

## Why it matters

The library card held three titles because an array cannot grow. A real desk does not know the count at morning. `ArrayList` adds a slot when `add` is called. `get` by index stays cheap. `LinkedList` is the other shape: cheap at the ends, slow if you count to the middle. Interviewers want that trade, the 1.5 growth, `Arrays.asList` and its fixed size, and why `list.remove` inside a walk throws `ConcurrentModificationException`. Where you'll see this in a real job: a roll of names that starts empty and gains a student without a new array.

## Definition

A list is an ordered sequence that can grow. `ArrayList` stores the elements in an array inside. `LinkedList` stores each element in a node that points at the next. Both are a `List` of one element type.

Think of a classroom roll. `ArrayList` is a sheet you can add a row to. You jump to row 5. `LinkedList` is a chain of chits. The first and the last chit are in your hand. The fifth chit means walking the chain.

Tiny example: add Meera, Rahul, and Aman, then `set(1, "Ravi")`. The list prints `[Meera, Ravi]` after Aman is removed.

## How it works

### The element type

`ArrayList<String>` means the list holds strings. The angle brackets name the element type. The compiler rejects `add` of an int. A raw `ArrayList` with no brackets turns that check off. Do not write one. The generics chapter explains erasure and bounds. Here the brackets are the promise: this list is strings, or `ArrayList<Integer>` when the marks are objects. `Integer` is the wrapper you just learned, because a list does not hold a bare `int`.

`add` puts the element at the end and returns true for these lists. `get(index)` reads one slot. Index 0 is the first, the same rule as an array. `set(index, value)` replaces and does not change the size. `remove(index)` deletes and shifts the tail left, so later indexes move. `size` is how many elements are in, not the hidden room. `contains` and `indexOf` walk the elements and use `equals`. `isEmpty` is size 0.

### Why add is usually cheap

An `ArrayList` starts with room for 10 elements if you use the empty constructor. When `size` would pass that room, it allocates a bigger array and copies. The growth is about one and a half times the old room: the new length is `old + (old >> 1)`, which is 1.5 times, with a minimum bump. You do not print the room. There is no public getter for it. What you see is `size`. A copy of 10 elements is cheap. A copy on every single `add`, with no spare room, would be the `String` loop problem again. The spare room is why `add` at the end is the common case. `add` at index 0 shifts every element and is the slow case. Do that in a loop and you pay for the shift every time.

`LinkedList` does not shift. Each node points at the next and the previous. `addFirst` and `addLast` hook a node at an end. `get(i)` walks from the nearer end, so the middle of a long list is slow. A classroom roll that jumps to row 40 wants `ArrayList`. A queue that only touches the ends can want `LinkedList`. Most rolls are `ArrayList`.

| | ArrayList | LinkedList |
| --- | --- | --- |
| What it is | A growable array | A chain of nodes |
| Syntax | `new ArrayList<String>()` and `get(i)` | `addFirst`, `addLast`, `get(i)` walks |
| When to use | Index reads, add at the end | Add or remove only at the ends |
| Performance or memory | `get` is a jump. Insert in the middle shifts. Growth copies about 1.5 times | Ends are cheap. `get(i)` walks. Extra pointers per element |
| Common pitfall | `add(0, x)` in a loop | Using it because the name sounds advanced |

Which one should you pick? `ArrayList` unless you measured a real end-only workload. The programs show both so the difference is visible. The roll uses `ArrayList`.

### Iterator and asList

A walk that deletes with `names.remove` while a for-each is running throws `ConcurrentModificationException`. The for-each uses an iterator. The iterator notices the list changed under it. That crash is not run here. The fix is `Iterator.remove`, which the iterator itself performs, so it stays consistent.

`Arrays.asList(row)` wraps the array. `set` writes through to the array. `add` and `remove` throw `UnsupportedOperationException` because the size is the array's length. That throw is not run. Copy into a new `ArrayList` when the row must grow: `new ArrayList<String>(Arrays.asList(row))`.

## Example

A roll. Guess the five lines.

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

Three adds, then `set` replaces Rahul with Ravi and the size stays 3. `get(0)` is Meera. Aman is still at index 2, so `contains` is true and `indexOf` is 2. `remove(2)` drops Aman. The print is the list's own text, `[Meera, Ravi]`. `get` past `size` would throw. That call is not run.

A chain. Guess the three lines.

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

`add` puts idli first. `addFirst` hooks chai in front. `addLast` hooks vada at the end. `get(0)` and `get(2)` are fine on three nodes. On a long chain, `get` in the middle walks. This list is short so the walk is invisible. The shape is still the chain, not the sheet.

Delete while walking. Guess the line.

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

`hasNext` asks if a node remains. `next` returns it and steps forward. `remove` deletes the element `next` just returned, and only that call is safe during the walk. `names.remove` here would throw `ConcurrentModificationException`. The fix is `it.remove()`. The list that remains is Meera and Aman.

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

`set(1, "DSA")` changes slot 1 of the list and of the array, so `row[1]` is DSA. The size stays 2. `fixed.add("OS")` would throw `UnsupportedOperationException`. Grow a copy instead. The shared array is the pitfall: a later edit of `row` shows up in `fixed`.

Try it yourself. An `ArrayList` adds Meera then Rahul. You `remove(0)`. What is `size`, and what does `get(0)` return?

:::answer
size is 1. get(0) is Rahul. remove(0) deleted Meera and shifted Rahul into index 0. The list did not leave a hole. get(1) would now be past the end and is not called.
:::

## Common mistakes

- Using a raw `ArrayList` with no `<String>`. The compiler stops checking the element.
- Calling `get` with the size as the index. The last index is `size - 1`.
- `names.remove` inside for-each. Use `Iterator.remove`.
- `asList` and then `add`. The size is fixed. Copy into an `ArrayList` first.
- Choosing `LinkedList` for a roll you read by index.
- Expecting `size` to be the hidden room. `size` is the element count. Growth is internal.

## Summary

- **ArrayList.** A growable array. `get` jumps. Add at the end is the common case. Growth is about 1.5 times.
- **LinkedList.** A chain. Ends are cheap. `get(i)` walks.
- **The brackets.** `ArrayList<String>` holds strings. Do not drop them.
- **Iterator.** `hasNext`, `next`, and `remove`. That `remove` is the safe delete.
- **asList.** It wraps the array. `set` writes through. `add` does not work.

Next, a set keeps each id once. Order is a choice: hash, arrival, or sorted. `equals` and `hashCode` travel together.

## Practice

1. The roll adds Meera, Rahul, and Aman, then `set(1, "Ravi")` and `remove(2)`. What is printed for the list?

:::answer
[Meera, Ravi]. set replaced Rahul and did not change the size. remove(2) deleted Aman, who was still at index 2. size before the remove was 3. The printed list uses the list's own format, with brackets and a comma.
:::

2. A for-each is walking a list and the body calls `names.remove`. What is thrown, and what is the fix that still deletes `"skip"`?

:::answer
ConcurrentModificationException. The for-each iterator sees a change it did not make. The fix is Iterator it = names.iterator(), and it.remove() after it.next() returns skip. That delete is the one the iterator allows. The remaining list is the other names, in order.
:::

## Interview Q&A

:::qa
Why does ArrayList grow by about 1.5, not by one slot?
---
Each add that finds no spare room allocates a new array and copies the old elements. Growing by one slot would copy on every add, which is the same cost as building a String with plus in a loop. Growing by old + (old >> 1) copies rarely and wastes only a fraction of empty slots. The empty constructor starts with room for 10. size is the count of elements, not that room. There is no need to print the room.
:::

:::qa
When is LinkedList the wrong default?
---
When you get by index. get(i) walks the chain from the nearer end. A roll that reads row 40 on every request pays that walk. ArrayList get is a jump. LinkedList wins when you add or remove at the ends and you do not index into the middle. add(0, name) on an ArrayList shifts every element, so a loop of those is the slow ArrayList case. Most lists in this course are ArrayList.
:::

:::qa
What does Arrays.asList actually return?
---
A list of fixed size backed by the array. set writes the array slot, which FixedRow shows: row[1] becomes DSA. add and remove throw UnsupportedOperationException because the length cannot change. The list and the array are the same storage. If the row must grow, copy it: new ArrayList<String>(Arrays.asList(row)). Do not treat asList as a normal ArrayList.
:::

:::qa
Why does remove inside for-each fail?
---
for-each uses an iterator. The iterator checks that the list has not changed since it was created, except through its own remove. names.remove changes the list and the next step of the iterator throws ConcurrentModificationException. Call it.remove() on the element next just returned. hasNext and next are the walk. remove without a next, or two removes, is also illegal. One next, then at most one remove.
:::

:::qa
What do the angle brackets mean?
---
ArrayList<String> is a list whose elements are strings. The compiler rejects an add of the wrong type. ArrayList<Integer> holds the wrapper, not a bare int, because a list stores objects. Dropping the brackets is a raw list and turns the check off. Do not. The generics chapter explains erasure and bounds. This chapter only needs the promise: the element type is written in the brackets, and you keep it.
:::
