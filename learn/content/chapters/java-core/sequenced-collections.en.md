---
title: "Sequenced collections"
slug: sequenced-collections
section: java-core
description: "Java 21 gives sequenced collections getFirst, getLast, and reversed() as a live view without copying."
tags: ["sequenced", "list", "java-21"]
code: java
template: concept
---

## Why it matters

For years, grabbing the last element of a `List` in Java meant writing `list.get(list.size() - 1)`. Not only is that clunky to read when all you want is the newest audit event or the tail of a log, it is also an off-by-one trap—and on an empty list, `size() - 1` turns into `-1` and throws `IndexOutOfBoundsException`. Meanwhile, `Deque` had `getFirst()`/`getLast()`, `SortedSet` had `first()`/`last()`, and `LinkedHashSet` had no clean way to grab the last element at all.

Java 21 unified ordered collections under `SequencedCollection` / `SequencedSet` (giving you `getFirst()`, `getLast()`, and `reversed()`) and ordered maps under `SequencedMap` (giving you `firstEntry()`, `lastEntry()`, `putFirst()`, `putLast()`, and `reversed()`).

## Definition

A **`SequencedCollection`** (introduced in **Java 21**) is any collection with a well-defined encounter order and uniform operations at both ends.

`List`, `Deque`, and `LinkedHashSet` all implement `SequencedCollection`. Calling `getFirst()` or `getLast()` returns the first or last element—or throws `NoSuchElementException` if the collection is empty—and calling `reversed()` returns a **live reverse-ordered view** backed by the original collection with zero copying.

## How it works

### Named endpoints instead of index math

Instead of computing `size() - 1` every time you touch the end of a collection, you call `getFirst()` or `getLast()` directly:

```java
List<String> events = List.of("CREATED", "PAID", "SHIPPED");
String first = events.getFirst(); // "CREATED"
String last = events.getLast();   // "SHIPPED"
```

Under the hood, each collection uses its own fastest path. On an `ArrayList`, `getFirst()` and `getLast()` are O(1) array lookups. On a `LinkedList` (a doubly-linked list), `get(size() - 1)` is already O(1) because `get(index)` checks `index < size / 2` and starts from the tail when `index >= size / 2`—yet `getLast()` still reads more clearly and avoids manual `size() - 1` math. And if the collection is empty, you get a clear `NoSuchElementException` (meaning "there is no element") rather than `IndexOutOfBoundsException` for index `-1`.

### Why `reversed()` is a live view, not a copy

When you call `names.reversed()`, Java does **not** copy the elements into a second list. It allocates only a lightweight view wrapper backed by `names` whose front and back are flipped:

```java
List<String> rev = names.reversed();
String tail = rev.getFirst(); // reads names.getLast()
```

Think about what that gives you—and what to watch out for. Iterating `names.reversed()` walks backward through `names` in O(1) extra memory, which is great for scanning recent log entries. At the same time, because `rev` is a **live view**, calling `rev.add(...)` or `rev.removeLast()` actually mutates the original `names` list at the opposite end!

| | `getFirst`, `getLast`, `reversed()` | `get(0)`, `get(size() - 1)`, manual copy |
| --- | --- | --- |
| What it is | Uniform Java 21+ endpoint and reverse-view API | Index arithmetic and manual list copying |
| Empty behavior | Throws `NoSuchElementException` | `get(-1)` throws `IndexOutOfBoundsException` |
| Memory | `reversed()` is a zero-copy live view | Copying allocates a second list in memory |
| `LinkedList` tail | `getLast()` accesses tail node directly (`O(1)`) | `get(size() - 1)` is also `O(1)` (starts from tail) |
| Common pitfall | Mutating through `reversed()` changes original | Off-by-one bugs or `IndexOutOfBoundsException` |

On Java 21+, use `getFirst()`, `getLast()`, and `reversed()` by default; you only fall back to `get(size() - 1)` if your project still targets Java 11 or 17.

## Example

First, read the first element, last element, and first element of the reversed view on a `List`.

```java NameEnds.java run
import java.util.ArrayList;
import java.util.List;

public class NameEnds {
    public static void main(String[] args) {
        // Meera then Asha: first, last, and first of the reversed view
        List<String> names = new ArrayList<>();
        names.add("Meera");
        names.add("Asha");
        System.out.println(names.getFirst());
        System.out.println(names.getLast());
        System.out.println(names.reversed().getFirst());
    }
}
```

**Expected output**

```output
Meera
Asha
Asha
```

`getFirst()` returns `"Meera"`, `getLast()` returns `"Asha"`, and `reversed().getFirst()` also returns `"Asha"` without changing the order inside `names`.

Next, read the last element of the reversed view.

```java ReversedLast.java run
import java.util.ArrayList;
import java.util.List;

public class ReversedLast {
    public static void main(String[] args) {
        // the last of the reversed view is the original first name
        List<String> names = new ArrayList<>();
        names.add("Meera");
        names.add("Asha");
        System.out.println(names.reversed().getLast());
    }
}
```

**Expected output**

```output
Meera
```

In the reversed view (`["Asha", "Meera"]`), `getLast()` points back to `"Meera"`—the original first element—without allocating a new list.

### Try it yourself

Which exception does `getFirst()` throw on an empty `ArrayList`, and which does `get(0)` throw?

:::answer
`getFirst()` throws `NoSuchElementException` (no element exists), whereas `get(0)` throws `IndexOutOfBoundsException` (invalid index).
:::

## Common mistakes

- Treating `reversed()` as an independent copy; because it is a live view, adding or removing through `reversed()` mutates the original list.
- Expecting `getFirst()` or `getLast()` to return `null` on an empty list—both throw `NoSuchElementException`.
- Assuming `names.reversed()` reorders `names` in place; `names` stays `["Meera", "Asha"]`.
- Trying to use `getFirst()` or `reversed()` on a Java 11 or 17 target, since `SequencedCollection` was added in Java 21.

## Summary

- Java 21's `SequencedCollection` gives `List`, `Deque`, and `LinkedHashSet` unified `getFirst()`, `getLast()`, and `reversed()` methods.
- On `["Meera", "Asha"]`, `getFirst()` returns `Meera`, `getLast()` returns `Asha`, and `reversed().getFirst()` returns `Asha`.
- `reversed()` is a zero-copy live view; `reversed().getLast()` returns the original first element (`Meera`).
- On an empty collection, `getFirst()` throws `NoSuchElementException` instead of `IndexOutOfBoundsException`.
- Each implementation uses its fastest path (e.g., direct tail access on `LinkedList`, O(1) index access on `ArrayList`).

## Practice

1. What are the three lines printed by `NameEnds`, and does `reversed()` change the original list?

:::answer
It prints `Meera`, `Asha`, and `Asha`. `reversed()` only returns a reverse-ordered view; the original list remains `["Meera", "Asha"]`.
:::

2. Why does `ReversedLast` print `Meera`, and what happens if you call `add` on `names.reversed()`?

:::answer
In the reversed view (`["Asha", "Meera"]`), the last element is `Meera`. Because `reversed()` is a live view backed by `names`, calling `add` on it inserts into `names` at the opposite end.
:::

## Interview Q&A

:::qa
What does getFirst() improve over get(0) and get(size() - 1)?
---
`getFirst()` and `getLast()` express intent directly without index arithmetic or off-by-one bugs. On an empty list, they throw `NoSuchElementException` instead of `IndexOutOfBoundsException`, and on `LinkedList` `getLast()` can jump directly to the tail node.
:::

:::qa
Is reversed() a copy or a live view?
---
`reversed()` returns a live view backed by the original collection, not a copy. Iterating it takes zero extra list memory, and any writes through the view modify the original collection.
:::

:::qa
Which Java release introduced SequencedCollection?
---
Java 21. It introduced `SequencedCollection` and `SequencedSet` (adding `getFirst()`, `getLast()`, `addFirst()`, `addLast()`, and `reversed()`), along with `SequencedMap` (adding `firstEntry()`, `lastEntry()`, `putFirst()`, `putLast()`, and `reversed()`).
:::

:::qa
What happens when you call getFirst() on an empty list?
---
It throws `NoSuchElementException` rather than returning `null`, matching `Deque.getFirst()` semantics.
:::

### Say this in the interview:

- "Java 21 introduced `SequencedCollection`/`SequencedSet` (`getFirst()`, `getLast()`, `addFirst()`, `addLast()`, `reversed()`) and `SequencedMap` (`firstEntry()`, `lastEntry()`, `putFirst()`, `putLast()`, `reversed()`)."
- "`.reversed()` allocates a lightweight live view backed by the original collection rather than copying elements."
- "Plain `HashSet` and `HashMap` do not implement `SequencedSet` or `SequencedMap` because they have no defined encounter order; `LinkedHashSet` and `LinkedHashMap` do."
