---
title: "Sequenced collections"
slug: sequenced-collections
section: java-core
description: "Java 21 gives a list getFirst, getLast, and reversed. On Meera then Asha, the first, the last, and the first of the reversed view are Meera, Asha, and Asha."
tags: ["sequenced", "list", "java-21"]
code: java
template: concept
---

## Why it matters

Calling `get(0)` fetches the first element, but the number `0` does not immediately communicate that you meant "first." Similarly, `get(size() - 1)` fetches the last element, and on an empty list `size() - 1` evaluates to `-1`. Java 21 gave both ends explicit method names and added `reversed()` to view a collection in reverse order without copying it. Where you'll see this in a real job: a list of names starts with Meera and ends with Asha, and reading the first, the last, and the first of the reversed view becomes three clear, direct calls.

## Definition

A sequenced collection is a collection that provides one consistent way to access its first element, its last element, and a reversed view of its elements. The English term is sequenced collection. `List` extends this `SequencedCollection` interface, which became final in Java 21. On an empty list, `getFirst()` throws an exception rather than returning `null`. Tiny example: when a list holds `Meera` followed by `Asha`, `getFirst()` returns `Meera`, `getLast()` returns `Asha`, and `reversed().getFirst()` also returns `Asha`.

## How it works

### The name is more direct than the index

On an `ArrayList`, `get(0)` returns the first element because indexes start at zero, so the reader has to translate `0` as "first." `getFirst()` asks for that same element directly by name, and `getLast()` asks for the last element without manual arithmetic. With `get(size() - 1)`, an empty list produces `-1`, so `get(-1)` throws `IndexOutOfBoundsException`. By contrast, `getFirst()` and `getLast()` throw `NoSuchElementException` on an empty list, signaling that no element exists instead of reporting an out-of-range index.

The list in our example is not empty—it holds `Meera` and then `Asha`. The first printed line is `Meera`, the second is `Asha`, and the third is also `Asha` because it is the first element of the reversed view. The original list's order does not change; the view simply reads it from the back.

### reversed is not a copy

`reversed()` does not allocate a new list or copy elements; it returns a view backed by the original list. The first element of that view is the last element of the original list (`Asha`), and the last element of the view is the first element of the original (`Meera`), which is what the second program prints. The original list remains `Meera` followed by `Asha`.

Because it is a view, writing through it modifies the original list—for example, calling `add` on the reversed view inserts at the opposite end of the original list. That is a common pitfall to watch for. The programs on this page only read from the view, so the outputs remain `Meera`, `Asha`, and `Asha` in the first program and `Meera` in the second.

On an `ArrayList`, `getFirst()` reads index `0` directly and `getLast()` reads the last index directly in one step, while `reversed()` avoids allocating a second list in memory (unlike a loop that copies every element into a new list). On a `LinkedList`, `get(size() - 1)` has to walk from the start or end, whereas `getLast()` can jump straight to the tail node. Having a named method lets each list implementation use its fastest access path. Our example uses `ArrayList`, so both ends are direct index lookups.

| | `getFirst`, `getLast`, `reversed` | `get(0)`, `get(size() - 1)`, a copy |
| --- | --- | --- |
| What it is | Shared names for the first, the last, and the reversed order | An index and a new list |
| Syntax | `getFirst()`, `getLast()`, `reversed().getFirst()` | `get(0)`, `get(size() - 1)`, a loop that copies |
| When you use it | You want the end by name, on Java 21 | Older code that is still on indexes |
| Speed or memory | Both ends are direct on an ArrayList. The view does not copy. `getLast` on a LinkedList is the tail | `size() - 1` walks a LinkedList. A copy is a second list |
| Common pitfall | `NoSuchElementException` on an empty list, or a write through the view changing the original | `get(-1)` on an empty list, or treating a copy as a view |

Which one should you pick? On Java 21, pick the sequenced names, because first and last do not ask for index arithmetic and `reversed` does not copy. On an older JDK, pick the index, because `getFirst` is not there.

## Example

The list holds `Meera` followed by `Asha`. Before checking the output, predict the three printed lines.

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

`getFirst()` returns `Meera` as the first element, and `getLast()` returns `Asha` as the last. Because the first element of `reversed()` is the last element of the original list, the third line is `Asha` as well, while the original list stays in the order `Meera` then `Asha`.

The second program reads the last element of the reversed view. Before checking the output, predict whether it prints `Meera` or `Asha`.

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

The reversed view presents `Asha` followed by `Meera`, so `getLast()` on that view returns `Meera`—the original first element—without building a new list.

Try it yourself: which exception does `getFirst()` throw on an empty `ArrayList`, and which does `get(0)` throw?

:::answer
`getFirst()` throws `NoSuchElementException` because no element exists, whereas `get(0)` throws `IndexOutOfBoundsException`. Both fail on an empty list, but the sequenced method reports a missing element rather than an invalid index. Because `NameEnds` is not empty, it prints `Meera`, `Asha`, and `Asha`.
:::

## Common mistakes

- Treating `reversed()` as a copied list; it is a live view, so writing through it mutates the original list.
- Expecting `getFirst()` on an empty list to return `null`; it throws `NoSuchElementException`.
- Assuming `get(size() - 1)` is always fast; on a `LinkedList`, it traverses the list, whereas `getLast()` uses the tail directly.
- Thinking the three output lines prove the original list was reordered; `names` remains `Meera` followed by `Asha`.
- Thinking `getFirst()` was introduced in Java 11; it is a Java 21 sequenced collection method.

## Summary

- **Consistent endpoints.** Java 21's `SequencedCollection` gives lists and other sequenced collections unified `getFirst()`, `getLast()`, and `reversed()` methods.
- **Three lines.** On `Meera` then `Asha`, `getFirst()` returns `Meera`, `getLast()` returns `Asha`, and `reversed().getFirst()` also returns `Asha`.
- **Live view.** `reversed()` does not copy elements; calling `getLast()` on the reversed view returns the original first element (`Meera`).
- **Empty list behavior.** `getFirst()` throws `NoSuchElementException`, whereas `get(0)` throws `IndexOutOfBoundsException`.
- **Implementation efficiency.** On `ArrayList`, both ends are direct index lookups and `reversed()` avoids allocating a second list.

The next chapter is Maven and Gradle, where `pom.xml` and `build.gradle` bring in libraries and run tests.

## Practice

1. What are the three lines printed by `NameEnds`, and why is the third line the original last element?

:::answer
The program prints `Meera`, `Asha`, and `Asha`. `getFirst()` returns the first name, `getLast()` returns the last name, and `reversed().getFirst()` reads the first element of the reversed view, which corresponds to the last element of the original list without changing the list's order.
:::

2. Why does `ReversedLast` print `Meera`, and what happens if you call `add` through the reversed view?

:::answer
The reversed view presents `Asha` then `Meera`, so `getLast()` returns `Meera`. Because `reversed()` returns a view backed by the original list rather than a copy, calling `add` through the view modifies the original list. The programs on this page only read from the view.
:::

## Interview Q&A

:::qa
What does getFirst() communicate that get(0) does not?
---
`get(0)` returns the first element when a list is non-empty, but the number `0` forces the reader to infer that you meant "first." `getFirst()` states the intent directly by name. On an empty list, `getFirst()` throws `NoSuchElementException` while `get(0)` throws `IndexOutOfBoundsException`. On `Meera` then `Asha`, `getFirst()` returns `Meera` and `getLast()` returns `Asha`.
:::

:::qa
Is reversed() a copy or a view?
---
`reversed()` returns a view backed by the original list, not a copy. On `Meera` then `Asha`, the first element of the view is `Asha` (matching the third line of `NameEnds`) and the last element is `Meera` (matching `ReversedLast`). Writing through the view modifies the original list, though the examples here only read from it.
:::

:::qa
Why are getLast() and get(size() - 1) different on a LinkedList?
---
On a `LinkedList`, `getLast()` accesses the tail node directly, whereas `get(size() - 1)` has to walk the nodes. Naming the operation lets each list implementation use its fastest access path. On an `ArrayList` (used in this chapter), both ends are direct index lookups, and `reversed()` avoids the memory cost of copying into a second list.
:::

:::qa
Which Java release introduced these methods?
---
`getFirst()`, `getLast()`, and `reversed()` were introduced in Java 21 as part of sequenced collections, which `List` inherits from `SequencedCollection`. They do not exist in Java 11, and on an empty list `getFirst()` and `getLast()` throw `NoSuchElementException` instead of returning `null`.
:::
