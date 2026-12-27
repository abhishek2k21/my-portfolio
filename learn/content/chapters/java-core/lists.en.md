---
title: Lists
slug: lists
section: java-core
description: An ArrayList grows dynamically for O(1) index reads, while a LinkedList chains nodes for cheap end operations.
tags: [arraylist, linkedlist, iterator]
template: concept
---

## Why it matters

Fixed-size arrays break down the moment you do not know upfront how many items are coming back from a database query or user form. `ArrayList` solves that by growing automatically on `add` while still giving you O(1) direct index reads with `get(index)`.

Two things still catch almost everyone off guard when moving from arrays to `List`: calling `list.remove(...)` inside a for-each loop crashes with `ConcurrentModificationException`, and `Arrays.asList(...)` looks like a normal list until `add` throws `UnsupportedOperationException`. Once you see how `ArrayList` and `LinkedList` lay out memory and how an `Iterator` tracks changes, both behaviors make complete sense.

## Definition

A **`List<E>`** is an ordered collection that preserves insertion order, allows duplicate elements, and supports 0-based index access. `ArrayList` stores elements in a resizable backing array with O(1) `get(index)`, whereas `LinkedList` chains elements as doubly-linked nodes with O(1) end operations (`addFirst`, `addLast`) and O(n) index reads; `size()` always returns the count of elements currently stored, not the internal array capacity.

## How it works

### Type safety and how `ArrayList` grows under the hood

Always put the element type inside angle brackets (`ArrayList<String>` or `ArrayList<Integer>`) so the compiler blocks wrong types before your code ever runs—never use raw `ArrayList`.

Behind the scenes, `new ArrayList<>()` starts with a shared empty backing array and allocates default capacity `10` on the **first `add`**. As you call `add(x)`, elements go into the next free slot in O(1). When that array fills up, `ArrayList` does not grow by just 1 slot (which would copy the entire array on every `add`); instead, it allocates a new array of size `old + (old >> 1)` (~`1.5x`) and copies elements over once, keeping `add` O(1) amortized. Calling `remove(i)` deletes slot `i` and shifts every element to its right one step left.

### `ArrayList` vs. `LinkedList` in memory

`LinkedList` avoids array resizing by allocating a separate node object for each element, with `prev` and `next` pointers. That makes `addFirst` and `addLast` O(1), but `get(i)` has to walk node by node from the nearest end in O(n) time:

| | ArrayList | LinkedList |
| --- | --- | --- |
| What it is | Resizable array | Doubly-linked node chain |
| Syntax | `new ArrayList<String>()` | `new LinkedList<String>()` |
| Random read `get(i)` | O(1) direct jump | O(n) node walk |
| End `add` / `remove` | O(1) amortized | O(1) |
| Common pitfall | `add(0, x)` in a loop (O(n) shifts) | Using it for index-heavy reads |

Unless you specifically need a queue or deque touching only the ends, `ArrayList` is the better default—it uses less memory per element and hits CPU cache lines cleanly.

### Safe removal with `Iterator` and the `Arrays.asList` trap

A for-each loop (`for (String s : names)`) secretly creates an `Iterator` that records the list's modification count. If you call `names.remove(...)` directly inside the loop, the list changes behind the iterator's back, so on the next step it usually throws `ConcurrentModificationException` (note: fail-fast detection is **best-effort**, not guaranteed—for instance removing the second-to-last element can sometimes finish without throwing). Use an explicit `Iterator` and call `it.remove()` instead:

```java
Iterator<String> it = names.iterator();
while (it.hasNext()) {
    if (it.next().equals("skip")) {
        it.remove(); // safe: keeps iterator cursor in sync
    }
}
```

Watch out for `Arrays.asList(array)` too: it does **not** copy the array into a growable `ArrayList`. It wraps the original array in a fixed-size `List` view—`set` mutates the underlying array, while `add` or `remove` throws `UnsupportedOperationException`. Wrap it in `new ArrayList<>(Arrays.asList(array))` whenever you need to resize it. (If you pass a lambda to `removeIf` or `sort`, lambdas are covered in detail in ch40—just recognize the name for now.)

## Example

First, see how `ArrayList` handles `add`, `set`, `contains`, `indexOf`, and `remove`.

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

- `set(1, "Ravi")` replaced `"Rahul"` in place without changing `size()`. `remove(2)` deleted `"Aman"`, leaving `[Meera, Ravi]`.

Next, see `LinkedList` end operations (`addFirst`, `addLast`).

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

Here is how to safely delete elements during iteration with `Iterator.remove()`.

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

Finally, see how `Arrays.asList` shares storage with the backing array.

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

### Try it yourself

An `ArrayList` adds `"Meera"`, then `"Rahul"`, and then calls `remove(0)`. What is `size()`, and what does `get(0)` return?

:::answer
`size()` is `1`, and `get(0)` returns `"Rahul"`. Removing index `0` deletes `"Meera"` and shifts `"Rahul"` left into index `0`.
:::

Watch two more everyday traps: on `List<Integer>`, `remove(1)` removes **index 1** whereas `remove(Integer.valueOf(1))` removes **value 1**; and `List.of(...)` returns an unmodifiable list that rejects `null` elements and mutation.

```java ListRemoveTrap.java run
import java.util.ArrayList;
import java.util.List;

public class ListRemoveTrap {
    public static void main(String[] args) {
        // remove(1) hits index 1; remove(Integer.valueOf(1)) hits value 1
        List<Integer> nums = new ArrayList<>(List.of(10, 1, 20));
        nums.remove(Integer.valueOf(1));
        System.out.println(nums);
        List<String> fixed = List.of("Java", "SQL");
        System.out.println(fixed.size());
    }
}
```

**Expected output**

```output
[10, 20]
2
```

## Common mistakes

- Omitting `<Type>` and using a raw `ArrayList`, which disables compile-time type safety and pushes bugs to runtime.
- Calling `list.get(list.size())` instead of `list.size() - 1`, which throws `IndexOutOfBoundsException`.
- Calling `list.remove(...)` inside a `for (String s : list)` loop instead of using `Iterator.remove()`, which triggers `ConcurrentModificationException`.
- Calling `add` or `remove` on the view returned by `Arrays.asList(...)`, which throws `UnsupportedOperationException` because it is backed by a fixed-size array.
- Picking `LinkedList` by default for index-heavy lookups, paying O(n) node traversal on every `get(i)`.

## Summary

- `ArrayList` is a resizable array with O(1) `get(index)` and ~`1.5x` capacity growth when full.
- `LinkedList` is a doubly-linked node chain suited only for end-only operations, with O(n) middle lookups.
- Always parameterize lists (`ArrayList<String>`, `ArrayList<Integer>`) to keep compile-time type safety.
- Use `Iterator.remove()` when deleting items during iteration to avoid `ConcurrentModificationException`.
- `Arrays.asList` returns a fixed-size view backed by the original array where `set` mutates both.

## Practice

1. A list adds `"Meera"`, `"Rahul"`, and `"Aman"`, then calls `set(1, "Ravi")` and `remove(2)`. What does printing the list output?

:::answer
`[Meera, Ravi]`. `set(1, "Ravi")` replaces `"Rahul"` in place, and `remove(2)` deletes `"Aman"`.
:::

2. A for-each loop walks a list and calls `names.remove(...)` in the loop body. What exception is thrown, and how do you fix it?

:::answer
`ConcurrentModificationException`. Fix it by using `Iterator<String> it = names.iterator()` and calling `it.remove()` right after `it.next()`.
:::

## Interview Q&A

:::qa
Why does ArrayList grow by about 1.5x instead of one slot at a time?
---
Growing by one slot would force a full array allocation and copy on every `add`, making appends O(n). Growing by `old + (old >> 1)` (~`1.5x`) amortizes resize copies to O(1) per append while keeping wasted spare capacity bounded.
:::

:::qa
When is LinkedList the wrong default?
---
Whenever you read elements by index (`get(i)`), because `LinkedList` must walk nodes from the nearest end in O(n) time and carries extra pointer memory per node. Default to `ArrayList` unless you have a measured end-only queue workload.
:::

:::qa
What does Arrays.asList actually return?
---
It returns a fixed-size `List` view backed directly by the original array. `set` writes through to the array, while `add` and `remove` throw `UnsupportedOperationException`. Wrap it in `new ArrayList<>(Arrays.asList(arr))` if you need a resizable list.
:::

:::qa
Why does calling remove inside a for-each loop fail?
---
A for-each loop uses an `Iterator` internally. Calling `list.remove` modifies the list's structure outside the iterator, triggering `ConcurrentModificationException` on the next step. Use `Iterator.remove()` or `removeIf(...)` instead.
:::

### Interview me ye bolo:

- "`new ArrayList<>()` starts with a shared empty backing array and grows to default capacity `10` on the first `add`, giving `O(1)` index reads and amortized `O(1)` appends."
- "On `List<Integer>`, `remove(1)` removes index `1` whereas `remove(Integer.valueOf(1))` removes the value `1`."
- "`List.of(...)` creates an unmodifiable list that rejects `null` elements and throws `UnsupportedOperationException` on mutation."
