---
title: Collections class
slug: collections-class
section: java-core
description: The Collections class sorts, reverses, and searches a list, and it is not a list itself.
tags: [collections, sort, binarysearch]
template: concept
---

## Why it matters

You can write a sorting loop by hand, but when a list already exists and its elements know their order, there is no reason to do it manually. `Collections.sort` sorts a `List` of strings in one call, and `binarySearch` can then find `"Meera"` without walking from the start. However, `binarySearch` is reliable only while the list stays sorted—running it on a reversed list returns a negative number that many beginners misread as "missing." In interviews, expect questions on sorting, the sorted-list rule for `binarySearch`, `min` and `max`, and how `Collections` differs from `Arrays`. Where you'll see this in a real job: sorting a fee list once before printing names on a receipt.

## Definition

`Collections` is a utility class made up of static methods—meaning you call them directly on the class name without creating an object. These methods operate on lists and other collections, even though `Collections` is not a list itself. The main methods a fresher is expected to know are `sort`, `reverse`, `min`, `max`, `frequency`, and `binarySearch`.

Tiny example: `Rahul`, `Aman`, and `Meera` become `[Aman, Meera, Rahul]` after sorting, and `binarySearch` for `"Meera"` returns `1`.

## How it works

### Sort, then search

`Collections.sort(names)` sorts the list in place, modifying the same list object you passed in. Strings are sorted alphabetically by their characters, just like `TreeSet` does, so you do not have to write the comparisons yourself. A custom class like `Card` needs `Comparable` or `Comparator` (covered in the next chapter), whereas `String` and `Integer` already know how to compare themselves.

`binarySearch` assumes the list is already sorted in that same ascending order. When the value is present, it returns its index—for example, in `[Aman, Meera, Rahul]`, `"Meera"` is at index `1`. When the value is missing, it returns a negative number indicating where the value would be inserted. Never treat a negative result as a list index, and never call `binarySearch` on a list you just reversed—the search will return a wrong result even though no exception is thrown. Always sort first, then search, and do not break the order in between.

`reverse` flips the list order in place, turning `[Aman, Meera, Rahul]` into `[Rahul, Meera, Aman]`. Unlike `binarySearch`, `min` and `max` do not require a sorted list because they simply walk through every element. `frequency` counts how many elements match the target using `equals`. Note that `shuffle` randomizes the list order, so our example programs avoid it because a test cannot assert a single predictable output.

### Not Arrays, and not a new list

Use the utility class that matches your container: `Arrays.sort` is for arrays, while `Collections.sort` is for a `List`. Earlier we saw `Arrays.asList` as a bridge between an array and a list, whereas `Collections` never resizes a list or chooses between `ArrayList` and `LinkedList`—it simply reads or modifies the list you hand it.

`unmodifiableList` returns a read-only view that rejects `add` calls. A view is just another window into the same underlying list, not a separate copy, so the list can still change if someone holds the original reference and modifies it there. We do not need `unmodifiableList` in the examples below, but it is worth knowing so you do not think `Collections` is only for sorting.

| | Collections.sort | Arrays.sort |
| --- | --- | --- |
| What it is | Sorts a List in place | Sorts an array in place |
| Syntax | `Collections.sort(names)` | `Arrays.sort(row)` |
| When to use | The roll is an ArrayList | The shelf is still a String[] |
| Performance or memory | The list's own storage | The array's own storage |
| Common pitfall | binarySearch after reverse | Forgetting the list and the array are different holders |

Which one should you pick? When the variable is a `List`, use `Collections`. When it is an array, use `Arrays`. Do not copy into the other type only to sort, unless you already needed that type.

Calling `min` on an empty list throws an exception, so always check `isEmpty()` first if the list might have no elements. The example programs below use non-empty lists.

## Example

First, sort, search, and reverse a list of names. Guess the six output lines.

```java SortNames.java run
import java.util.ArrayList;
import java.util.Collections;

public class SortNames {
    public static void main(String[] args) {
        // binarySearch is valid only while the list stays sorted
        ArrayList<String> names = new ArrayList<String>();
        names.add("Rahul");
        names.add("Aman");
        names.add("Meera");
        Collections.sort(names);
        System.out.println(names);
        System.out.println(Collections.binarySearch(names, "Meera"));
        Collections.reverse(names);
        System.out.println(names);
        System.out.println(Collections.frequency(names, "Aman"));
        System.out.println(Collections.min(names));
        System.out.println(Collections.max(names));
    }
}
```

**Expected output**

```output
[Aman, Meera, Rahul]
1
[Rahul, Meera, Aman]
1
Aman
Rahul
```

`Collections.sort(names)` puts `"Aman"` first, `"Meera"` at index `1`, and `"Rahul"` last, so `binarySearch` finds `"Meera"` at `1`. Next, `reverse` flips the list to `[Rahul, Meera, Aman]`. `frequency` counts `1` occurrence of `"Aman"`, and `min` and `max` still return `"Aman"` and `"Rahul"` by alphabetical order because they scan the whole list rather than relying on sort order. Notice we do not call `binarySearch` after `reverse` because the list is no longer sorted ascending.

Now try `max`, `min`, `frequency`, and `reverse` on integer marks. Guess the four output lines.

```java MarkStats.java run
import java.util.ArrayList;
import java.util.Collections;

public class MarkStats {
    public static void main(String[] args) {
        // min and max walk; they do not need a prior sort
        ArrayList<Integer> marks = new ArrayList<Integer>();
        marks.add(71);
        marks.add(90);
        marks.add(40);
        System.out.println(Collections.max(marks));
        System.out.println(Collections.min(marks));
        System.out.println(Collections.frequency(marks, 71));
        Collections.reverse(marks);
        System.out.println(marks);
    }
}
```

**Expected output**

```output
90
40
1
[40, 90, 71]
```

Even without sorting first, `max` returns `90` and `min` returns `40`, while `frequency(marks, 71)` returns `1`. Calling `reverse` flips the order to `[40, 90, 71]`. `Integer` values compare numerically using the wrapper's built-in `compareTo` implementation.

Try it yourself: the sorted list is `[Aman, Meera, Rahul]`, and you call `Collections.binarySearch(names, "Zara")`. Is the return value an index you can pass to `get`?

:::answer
No. Because `"Zara"` is not in the list, `binarySearch` returns a negative number, which is not a valid slot for `get`. Always sort first, then search, and only treat a non-negative return value as an index.
:::

## Common mistakes

- Trusting `binarySearch` on an unsorted or reversed list.
- Passing a negative `binarySearch` result directly to `get(index)`.
- Calling `min` or `max` on an empty list without checking `isEmpty()` first.
- Treating `Collections` as a container you instantiate or `add` into—its methods are `static`, and your list is passed as an argument.
- Calling `Arrays.sort` when your variable is an `ArrayList` instead of an array.
- Using `Collections.shuffle` in code where you expect a single deterministic output.

## Summary

- **In-place updates:** `sort` and `reverse` modify the list you pass in and return `void`.
- **Searching:** `binarySearch` requires ascending sort order, returning the element's index when found or a negative number when missing.
- **Full-list scans:** `min`, `max`, and `frequency` work on unsorted lists because they scan every element.
- **Match the container:** Use `Collections` for a `List` and `Arrays` for an array.
- **Deterministic tests:** Avoid `shuffle` when you need predictable output.

Next is a small gate register that combines lists for swipes, sets for unique names, maps for fees, and sorting before totals.

## Practice

1. The list holds `Rahul`, `Aman`, `Meera`. What prints after `Collections.sort`, and what does `binarySearch` return for `"Meera"`?

:::answer
`[Aman, Meera, Rahul]`, and `binarySearch` returns `1` because `"Meera"` is at index `1`. `sort` modifies the list in place; do not trust `binarySearch` before sorting or after calling `reverse` until you sort again.
:::

2. The marks are `71`, `90`, and `40`. What are `max` and `min`, and what does the list contain after `reverse`?

:::answer
`max` is `90` and `min` is `40` (neither requires sorting first), and `reverse` turns the list into `[40, 90, 71]`. `frequency` of `71` is `1`, and `Integer` values compare numerically.
:::

## Interview Q&A

:::qa
Why must a list be sorted before calling binarySearch?
---
`binarySearch` inspects the middle element and discards half of the list on each step, assuming smaller values lie to the left and larger values to the right. That assumption only holds when the list is sorted in ascending order; on an unsorted list like `[Rahul, Meera, Aman]`, the midpoint check misleads the search and returns an unreliable number. In `SortNames`, we sort first, find `"Meera"` at `1`, and only then call `reverse`—never search after `reverse`, and never pass a negative result to `get`.
:::

:::qa
Do min and max require a sorted list?
---
No, because both methods scan every element from start to finish. `MarkStats` prints `90` and `40` without sorting first; sorting is only needed for `binarySearch` or ordered output. Calling `min` or `max` on an empty list throws `NoSuchElementException`, so check `isEmpty()` when a list might be empty. `frequency` also scans the entire list using `equals`.
:::

:::qa
How does Collections.sort differ from Arrays.sort?
---
`Collections.sort` sorts a `List` in place, whereas `Arrays.sort` sorts an array in place. Use the method that matches your container—`ArrayList` uses `Collections.sort`, while `String[]` uses `Arrays.sort`—without copying into the other type just to sort. If you already have an array and need a fixed-size `List` view over it, `Arrays.asList` bridges the two.
:::

:::qa
What does calling reverse do to a later binarySearch?
---
`reverse` flips the list order in place, turning `[Aman, Meera, Rahul]` into `[Rahul, Meera, Aman]`. Because the list is no longer sorted ascending, a subsequent `binarySearch` will return a wrong result. Sort again before searching, though `min` and `max` still work fine after `reverse` (as shown in `SortNames`).
:::

:::qa
Is Collections itself a collection?
---
No. `Collections` is a utility class of static methods—you never write `new Collections()`, and you always pass your existing `List` as an argument. `List`, `Set`, and `Map` are the container interfaces, while `Collections` is the toolbox (which also includes helpers like `unmodifiableList`, returning a read-only view backed by the original list).
:::
