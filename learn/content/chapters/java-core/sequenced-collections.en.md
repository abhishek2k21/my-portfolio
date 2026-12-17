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

`get(0)` asks for the first element, but `0` does not say that you wanted the first. `get(size() - 1)` asks for the last, and on an empty list `size() - 1` becomes minus one. Java 21 gave both ends a name, and `reversed` shows the opposite order through a view. Where you'll see this in a real job: a name list starts at Meera and ends at Asha, and the first, the last, and the reversed first are three direct calls.

## Definition

A sequenced collection is a collection whose first element, last element, and reversed order come through one shared way. The English name is sequenced collection. `List` extends this interface, and it is a final tool in Java 21. On an empty list, `getFirst` throws, and it does not return null. Tiny example: the list holds `Meera` first and then `Asha`. `getFirst` returns `Meera`, `getLast` returns `Asha`, and `reversed().getFirst()` returns `Asha` as well.

## How it works

### The name is more direct than the index

`get(0)` is the first element on an ArrayList, because indexes start at zero. The reader has to remember that zero means first. `getFirst` asks for that same element and the name says first. `getLast` asks for the last element. `get(size() - 1)` returns that element when the list is not empty. On an empty list `size() - 1` is `-1`, and `get(-1)` throws `IndexOutOfBoundsException`. `getFirst` and `getLast` throw `NoSuchElementException` on an empty list. Both fail. The difference is that the sequenced name does not write an empty list as an out-of-range index. It says the element is not there.

The list on this page is not empty. It holds `Meera`, then `Asha`. The first line is `Meera`. The second line is `Asha`. The third line is `Asha` too, because that is the first element of the reversed view. The original list's order did not change. The view reads it from the back.

### reversed is not a copy

`reversed` does not build a new list that copies the elements. It is a view. The first of the view is the last of the original, so `Asha` comes back. The last of the view is the first of the original, so the second program prints `Meera`. The original list is still `Meera` then `Asha`. The view shows the same elements backwards.

A write through the view changes the original list, because the elements are the same ones. An `add` on the view lands on the other end of the original. That is the pitfall. The programs on this page do not write through the view. They only read, so the three lines stay `Meera`, `Asha`, and `Asha`, and the second program stays `Meera`.

On an ArrayList, `getFirst` is a direct index zero and `getLast` is a direct last index. Both are one step. `reversed` does not copy, so it does not spend the memory of a second list. A loop that fills a new list copies every element. On a LinkedList, `get(size() - 1)` walks to the last element, while `getLast` uses the tail. The sequenced name lets the list use the cheap end it already has. The cheap end here is against a walk of indexes, not against some other method call. The program uses an ArrayList, so both ends are direct.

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
