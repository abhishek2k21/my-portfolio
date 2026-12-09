---
title: Lists
slug: lists
section: java-core
description: An ArrayList is a row of slots that can grow, and a LinkedList is slow when you walk to the middle.
tags: [arraylist, linkedlist, iterator]
template: concept
---

## Why it matters

An array does not grow after you create it. In the morning you do not know how many names will arrive. `ArrayList` adds a slot when `add` runs. `get` by index jumps straight to that slot, so it stays fast. `LinkedList` is the other shape. Adding at the ends is cheap. Reaching the middle means counting nodes, so that walk is slow. An interviewer asks for this trade. They also ask about the 1.5 growth. They ask about `Arrays.asList` and its fixed size. They ask why `list.remove` during a walk throws `ConcurrentModificationException`. That exception means the list changed while something was walking it. Where you'll see this in a real job: a roll of names that starts empty and gains a student without a new array.

## Definition

A list keeps items in order, and you can add more at the end. `ArrayList` stores those items in a row of slots, and that row can grow. `LinkedList` stores each item in a node that points at the next node. Both are a `List` of one element type.

Tiny example: add Meera, Rahul, and Aman, then `set(1, "Ravi")`. After Aman is removed, the list prints `[Meera, Ravi]`.

## How it works

### The element type

`ArrayList<String>` means this list holds strings. The angle brackets name the element type. The compiler rejects `add` of an int. A raw `ArrayList` with no brackets turns that check off. Do not write one. Erasure and bounds belong to the generics chapter. Here the brackets mean one thing. This list holds strings. When the marks are objects, write `ArrayList<Integer>`. `Integer` is the wrapper you already learned, because a list does not hold a bare `int`.

`add` puts the element at the end. On these lists it returns true. `get(index)` reads one slot. Index 0 is the first, the same rule as an array. `set(index, value)` replaces the value. It does not change the size. `remove(index)` deletes the element and shifts the tail left. Later indexes move because of that shift. `size` tells you how many elements are in. The hidden spare room is not `size`. `contains` and `indexOf` walk the elements. They use `equals`. `isEmpty` is true when the size is 0.

### Why add is usually cheap

With the empty constructor, an `ArrayList` starts with room for 10 elements. When `size` would pass that room, it builds a bigger array. The old elements are copied. The new length is `old + (old >> 1)`. That is about 1.5 times, with a small minimum bump. You do not print the spare room. There is no public getter for it. What you see is `size`. A copy of 10 elements is cheap. A copy on every `add`, with no spare room, is the same problem as building a `String` with plus inside a loop. The spare room exists because `add` at the end is the common case. `add` at index 0 shifts every element. That is the slow case. Do it in a loop and you pay for the shift every time.

`LinkedList` does not shift. Each node points at the next node and the previous node. `addFirst` and `addLast` hook a new node at an end. `get(i)` walks from the nearer end. The middle of a long list is slow because of that walk. A list that jumps to row 40 wants `ArrayList`. A queue that only touches the ends can use `LinkedList`. Most lists are `ArrayList`.

| | ArrayList | LinkedList |
| --- | --- | --- |
| What it is | A growable array | A chain of nodes |
| Syntax | `new ArrayList<String>()` and `get(i)` | `addFirst`, `addLast`, `get(i)` walks |
| When to use | Index reads, add at the end | Add or remove only at the ends |
| Performance or memory | `get` is a jump. Insert in the middle shifts. Growth copies about 1.5 times | Ends are cheap. `get(i)` walks. Extra pointers per element |
| Common pitfall | `add(0, x)` in a loop | Using it because the name sounds advanced |

Which one should you pick? `ArrayList`, until you have measured a real end-only workload. The programs show both so the difference is visible. The roll uses `ArrayList`.

### Iterator and asList

`names.remove` during a for-each throws `ConcurrentModificationException`. A for-each uses an iterator. An iterator is the object that walks the list one element at a time. It notices that the list changed under it. That crash is not run here. The fix is `Iterator.remove`. The iterator itself performs that delete, so the walk stays consistent.

`Arrays.asList(row)` puts a list on top of the array. `set` writes into that same array. `add` and `remove` throw `UnsupportedOperationException`. That exception means this list will not change its size. The size is the array's length. That throw is not run. When the row must grow, copy into a new `ArrayList`. Write `new ArrayList<String>(Arrays.asList(row))`.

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
