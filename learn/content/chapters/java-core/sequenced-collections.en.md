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

The list is `Meera` then `Asha`. Before you look at the output, guess the three lines.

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

`getFirst` returns `Meera`, because that is the first element of the list. `getLast` returns `Asha`, because that is the last. The first of the `reversed()` view is the last of the original, so the third line is `Asha` too. The original order stays `Meera` then `Asha`.

The second program reads the last of the view. Before you look at the output, guess whether the line is `Meera` or `Asha`.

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

The view shows `Asha` then `Meera`. Its last element is `Meera`, which is the original first. `getLast` on that view returns it. No new list was built. The original still starts with `Meera`.

Try it yourself. Which exception does `getFirst` throw on an empty `ArrayList`, and which does `get(0)` throw?

:::answer
`getFirst` throws `NoSuchElementException`, because the element is not there. `get(0)` throws `IndexOutOfBoundsException`. Both fail on an empty list. The sequenced name does not build an index of `-1`. `NameEnds` is not empty, so its lines are `Meera`, `Asha`, and `Asha`.
:::

## Common mistakes

- Treating `reversed` as a copied list. It is a view, and a write through it changes the original.
- Treating `getFirst` on an empty list as `null`. It throws `NoSuchElementException`.
- Treating `get(size() - 1)` as a cheap last element every time. On a LinkedList it walks.
- Reading the three lines as proof that the original order changed. The original stays `Meera` then `Asha`.
- Calling `getFirst` a Java 11 method. It is Java 21.

## Summary

- **Shared names.** A Java 21 sequenced collection gives the first, the last, and the reversed order in one way.
- **Three lines.** On `Meera` then `Asha`, `getFirst` is `Meera`, `getLast` is `Asha`, and the first of the reversed view is `Asha` too.
- **View.** `reversed` does not copy. The last of the view is the first of the original, so `Meera` comes back.
- **Empty list.** `getFirst` throws `NoSuchElementException`. `get(0)` throws `IndexOutOfBoundsException`.
- **ArrayList.** On this list both ends are direct. The view does not take the memory of a second list.

The next chapter is Maven and Gradle, where `pom.xml` and `build.gradle` bring in libraries and run tests.

## Practice

1. What are the three lines of `NameEnds`, and why is the third line the original last element?

:::answer
The lines are `Meera`, `Asha`, and `Asha`. `getFirst` returns the first name. `getLast` returns the last name. `reversed().getFirst()` reads the first of the view, and the first of the view is the last of the original. The original list's order did not change.
:::

2. Why does `ReversedLast` print `Meera`, and what does an `add` through the view do to the original?

:::answer
The view shows `Asha` then `Meera`, so `getLast` returns `Meera`. This is not a new list. An add written through the view changes the original list, because the elements are the same ones. The program on this page does not write through the view. It only reads.
:::

## Interview Q&A

:::qa
What does getFirst say that get(0) does not?
---
get(0) returns the first element when the list is not empty, but 0 does not say that you wanted the first. getFirst asks for that end by name. On an empty list getFirst throws NoSuchElementException. get(0) throws IndexOutOfBoundsException. On Meera then Asha, getFirst is Meera and getLast is Asha.
:::

:::qa
Is reversed a copy or a view?
---
reversed is a view. It does not copy the elements into a new list. On Meera then Asha, the first of the view is Asha, so the third line of NameEnds is Asha. The last of the view is Meera, so ReversedLast prints Meera. A write through the view changes the original. The programs on this page only read.
:::

:::qa
Why are getLast and get(size() - 1) not the same on a LinkedList?
---
getLast on a LinkedList uses the tail, so the last element is direct. get(size() - 1) walks the list. The sequenced name lets the list use the end it already has. On an ArrayList both ends are direct indexes. The program on this page is an ArrayList. A reverse that copies spends the memory of a second list. The view does not.
:::

:::qa
Which release do these methods belong to?
---
getFirst, getLast, and reversed are the Java 21 sequenced collections. List gets them from SequencedCollection. Those names are not in Java 11. An empty list throws, it does not return null. The list in this chapter is not empty. It holds Meera and then Asha.
:::
