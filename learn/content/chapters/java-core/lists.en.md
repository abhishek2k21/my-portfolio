---
title: Lists
slug: lists
section: java-core
description: An ArrayList grows dynamically for O(1) index reads, while a LinkedList chains nodes for cheap end operations.
tags: [arraylist, linkedlist, iterator]
template: concept
---

## Why it matters

Fixed-size arrays break down when you don't know upfront how many records an API request or batch job will return. `ArrayList` grows automatically on `add` while keeping `get(index)` at O(1) constant time.

Where you'll see this in a real job: collecting paginated query results, building ordered response payloads, or buffering incoming events before flushing.

## Definition

A **`List<E>`** is an ordered collection that allows duplicate elements and index-based access.
- `ArrayList` stores elements in a resizable backing array—fast `get(index)`, slow middle inserts.
- `LinkedList` stores elements in a doubly-linked chain of nodes—fast `addFirst`/`addLast`, slow `get(index)`.
- `size()` returns the count of stored elements, not the hidden internal capacity.

## How it works

### 1. Type Safety & Core Operations

Always specify the element type in angle brackets (`ArrayList<String>` or `ArrayList<Integer>`) so the compiler catches wrong types at compile time. Never use raw `ArrayList` without type parameters.

- `add(x)` appends to the end in O(1) amortized time.
- `get(i)` and `set(i, x)` read or replace slot `i` in O(1) on `ArrayList`.
- `remove(i)` deletes slot `i` and shifts every later element one position left.

### 2. Capacity Growth vs. Node Chains

With the default constructor, `ArrayList` starts with capacity for 10 elements. When full, it allocates a new array at `old + (old >> 1)` (~`1.5x`) and copies elements over—keeping appends cheap while avoiding per-add allocations.

`LinkedList` skips array copies by linking nodes forward and backward. However, `get(i)` must walk node by node from the nearest end, making random reads O(n).

| | ArrayList | LinkedList |
| --- | --- | --- |
| What it is | Resizable array | Doubly-linked node chain |
| Syntax | `new ArrayList<String>()` | `new LinkedList<String>()` |
| Random read `get(i)` | O(1) direct jump | O(n) node walk |
| End `add` / `remove` | O(1) amortized | O(1) |
| Common pitfall | `add(0, x)` in a loop (O(n) shifts) | Using it for index-heavy reads |

Which one should you pick? Default to `ArrayList` for almost all workloads unless you have a measured end-only queue/deque use case.

### 3. Safe Iteration & `Arrays.asList`

Calling `list.remove(...)` inside a for-each loop throws `ConcurrentModificationException` because the hidden `Iterator` detects structural changes made outside its own API. Use an explicit `Iterator` and call `it.remove()` instead:

```text
Iterator<String> it = names.iterator();
while (it.hasNext()) {
    if (it.next().equals("skip")) {
        it.remove(); // safe: keeps iterator cursor in sync
    }
}
```

`Arrays.asList(array)` wraps an existing array in a **fixed-size** `List` view: `set` writes through to the array, while `add` or `remove` throws `UnsupportedOperationException`. Wrap it in `new ArrayList<>(Arrays.asList(array))` when you need a growable list.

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

## Common mistakes

- **Using raw `ArrayList`:** Omitting `<Type>` disables compile-time type checks.
- **Off-by-one `get(size)`:** Valid indexes run from `0` to `size() - 1`; `get(size)` throws `IndexOutOfBoundsException`.
- **Removing in a for-each loop:** Calling `list.remove(...)` inside `for (String s : list)` throws `ConcurrentModificationException`. Use `Iterator.remove()`.
- **Resizing `Arrays.asList`:** Calling `add` or `remove` on it throws `UnsupportedOperationException`. Copy into `new ArrayList<>(...)` first.
- **Defaulting to `LinkedList`:** Picking it for index-heavy workloads pays O(n) traversal on every `get(i)`.

## Summary

- `ArrayList` is a resizable array with O(1) `get(index)` and ~`1.5x` capacity growth when full.
- `LinkedList` is a doubly-linked node chain suited only for end-only operations, with O(n) middle lookups.
- Always parameterize lists (`ArrayList<String>`, `ArrayList<Integer>`) to keep compile-time type safety.
- Use `Iterator.remove()` when deleting items during iteration to avoid `ConcurrentModificationException`.
- `Arrays.asList` returns a fixed-size view backed by the original array where `set` mutates both.

Next, `Sets` shows how Java enforces uniqueness and how `equals` and `hashCode` work together.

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