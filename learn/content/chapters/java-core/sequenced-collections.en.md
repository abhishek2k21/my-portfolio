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

`list.get(0)` and `list.get(list.size() - 1)` force you to do index math just to read the first or last item, and on an empty list `size() - 1` evaluates to `-1`. Java 21 replaced that boilerplate with explicit `getFirst()`, `getLast()`, and `reversed()` methods.

Where you'll see this in a real job: reading the oldest and newest audit events, inspecting the head/tail of a job queue, or iterating recent logs in reverse without copying the list.

## Definition

A **`SequencedCollection`** (Java 21+) is a collection with a defined encounter order and uniform operations at both ends.
- `List`, `Deque`, and `LinkedHashSet` implement `SequencedCollection`.
- `getFirst()` and `getLast()` return the first and last elements, or throw `NoSuchElementException` if empty.
- `reversed()` returns a **live reverse-ordered view** backed by the original collection—no copy is allocated.

## How it works

### 1. Explicit Endpoints Instead of Index Math

Before Java 21, fetching the last element meant `list.get(list.size() - 1)`, which is easy to get off-by-one and throws `IndexOutOfBoundsException` (`get(-1)`) when empty. Named methods remove the arithmetic and signal missing elements cleanly:

```text
List<String> events = List.of("CREATED", "PAID", "SHIPPED");
String first = events.getFirst(); // "CREATED"
String last = events.getLast();   // "SHIPPED"
```

- On an `ArrayList`, `getFirst()` and `getLast()` are O(1) direct index reads.
- On a `LinkedList`, `getLast()` jumps straight to the tail node instead of walking from index `0`.
- On an empty collection, `getFirst()` / `getLast()` throw `NoSuchElementException` instead of returning `null` or `-1`.

### 2. `reversed()` Is a Live View, Not a Copy

Calling `names.reversed()` does not allocate a second list. It returns a reverse-ordered view backed by `names`:

```text
List<String> rev = names.reversed();
String tail = rev.getFirst(); // reads names.getLast()
```

- **Zero extra allocation:** Iterating `names.reversed()` reads from the back in O(1) extra space.
- **Writes propagate:** Because it's a live view, calling `rev.add(...)` or `rev.removeLast()` mutates the original `names` list (at the opposite end).

| | `getFirst`, `getLast`, `reversed()` | `get(0)`, `get(size() - 1)`, manual copy |
| --- | --- | --- |
| What it is | Uniform Java 21+ endpoint and reverse-view API | Index arithmetic and manual list copying |
| Empty behavior | Throws `NoSuchElementException` | `get(-1)` throws `IndexOutOfBoundsException` |
| Memory | `reversed()` is a zero-copy live view | Copying allocates a second list in memory |
| `LinkedList` tail | `getLast()` accesses tail node directly | `get(size() - 1)` may walk nodes |
| Common pitfall | Mutating through `reversed()` changes original | Off-by-one bugs or `IndexOutOfBoundsException` |

Which one should you pick? On Java 21+, always use `getFirst()`, `getLast()`, and `reversed()` for clarity and zero-copy reverse iteration. Stay on index access only if targeting older JDKs like Java 11 or 17.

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

- `getFirst()` returns `"Meera"`, `getLast()` returns `"Asha"`, and `reversed().getFirst()` also returns `"Asha"` without reordering `names`.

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

- In the reversed view (`Asha`, `Meera`), `getLast()` returns `"Meera"`—the original first element—without allocating a new list.

### Try it yourself

Which exception does `getFirst()` throw on an empty `ArrayList`, and which does `get(0)` throw?

:::answer
`getFirst()` throws `NoSuchElementException` (no element exists), whereas `get(0)` throws `IndexOutOfBoundsException` (invalid index).
:::

## Common mistakes

- **Treating `reversed()` as a copy:** It is a live view, so `add` or `remove` through it mutates the original list.
- **Expecting `null` on an empty list:** `getFirst()` and `getLast()` throw `NoSuchElementException`.
- **Thinking `reversed()` reorders the original list:** `names` stays in its original order (`Meera`, `Asha`).
- **Assuming Java 11/17 support:** `SequencedCollection` was introduced in Java 21.

## Summary

- Java 21's `SequencedCollection` gives `List`, `Deque`, and `LinkedHashSet` unified `getFirst()`, `getLast()`, and `reversed()` methods.
- On `["Meera", "Asha"]`, `getFirst()` returns `Meera`, `getLast()` returns `Asha`, and `reversed().getFirst()` returns `Asha`.
- `reversed()` is a zero-copy live view; `reversed().getLast()` returns the original first element (`Meera`).
- On an empty collection, `getFirst()` throws `NoSuchElementException` instead of `IndexOutOfBoundsException`.
- Each implementation uses its fastest path (e.g., direct tail access on `LinkedList`, O(1) index access on `ArrayList`).

Next, `Maven and Gradle` covers how `pom.xml` and `build.gradle` manage dependencies and run tests.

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
Java 21. It introduced `SequencedCollection`, `SequencedSet`, and `SequencedMap`, adding `getFirst()`, `getLast()`, `addFirst()`, `addLast()`, and `reversed()` across ordered collections.
:::

:::qa
What happens when you call getFirst() on an empty list?
---
It throws `NoSuchElementException` rather than returning `null`, matching `Deque.getFirst()` semantics.
:::
