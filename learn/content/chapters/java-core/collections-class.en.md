---
title: Collections class
slug: collections-class
section: java-core
description: The Collections utility class provides static methods to sort, reverse, search, and protect List instances.
tags: [collections, sort, binarysearch]
template: concept
---

## Why it matters

Writing custom sort or search loops for every service method wastes time and invites off-by-one bugs. `Collections` gives you battle-tested static helpers (`sort`, `binarySearch`, `reverse`, `min`, `max`, `unmodifiableList`) that operate directly on `List` and `Collection` types.

Where you'll see this in a real job: sorting query results before pagination, running `binarySearch` on sorted lookup tables, or returning read-only list views from service APIs.

## Definition

**`java.util.Collections`** is a utility class of static methods—it is not a container itself, and you never instantiate it.
- `sort(list)` and `reverse(list)` mutate the passed `List` in place.
- `binarySearch(list, key)` finds an element in O(log n), **only when `list` is sorted ascending**.
- `min`, `max`, and `frequency` scan all elements in O(n) without requiring sorted order.

## How it works

### 1. Sort Before `binarySearch`

`Collections.sort(list)` sorts elements in place using their natural order (`Comparable`—like `String` or `Integer`). Once sorted ascending, `binarySearch(list, key)` returns the matching index, or a negative insertion-point value if absent.

Never call `binarySearch` on an unsorted or reversed list: it does not throw an exception, it silently returns a wrong result. Never pass a negative `binarySearch` result to `list.get(i)`.

```text
Collections.sort(names);                    // ascending: [Aman, Meera, Rahul]
int idx = Collections.binarySearch(names, "Meera"); // 1
Collections.reverse(names);                 // now descending; do NOT binarySearch here
```

### 2. Full-Scan Helpers & Read-Only Views

- `min(coll)` and `max(coll)` scan every element, so they work on unsorted collections—but throw `NoSuchElementException` on an empty collection.
- `frequency(coll, target)` counts elements matching `target` via `equals()`.
- `unmodifiableList(list)` returns a read-only view that throws `UnsupportedOperationException` on `add`/`remove`, though mutations to the backing list still show through.

### 3. `Collections.sort` vs. `Arrays.sort`

| | Collections.sort | Arrays.sort |
| --- | --- | --- |
| What it sorts | `List<T>` in place | `T[]` or primitive arrays in place |
| Syntax | `Collections.sort(names)` | `Arrays.sort(row)` |
| When to use | Data is already in a `List` | Data is in an array (`String[]`, `int[]`) |
| Common pitfall | Calling `binarySearch` after `reverse` | Copying a `List` to an array just to sort |

Which one should you pick? Match the utility class to your container: `Collections` for `List`, `Arrays` for arrays.

## Example

First, sort, `binarySearch`, `reverse`, `frequency`, `min`, and `max` on a list of names.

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

- `binarySearch` ran while `names` was sorted ascending (`1`), before `reverse` flipped it. `min` and `max` still returned `"Aman"` and `"Rahul"` because they scan the whole list.

Next, run `max`, `min`, `frequency`, and `reverse` on integer marks.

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

### Try it yourself

Given the sorted list `[Aman, Meera, Rahul]`, you call `Collections.binarySearch(names, "Zara")`. Can you pass the return value to `names.get(...)`?

:::answer
No. `"Zara"` is absent, so `binarySearch` returns a negative number (`-(insertionPoint) - 1`). Only treat non-negative return values as valid indexes.
:::

## Common mistakes

- **Calling `binarySearch` on unsorted/reversed lists:** It silently returns an invalid index instead of throwing.
- **Passing negative `binarySearch` results to `get()`:** Throws `IndexOutOfBoundsException`.
- **Calling `min`/`max` on an empty collection:** Throws `NoSuchElementException`; check `isEmpty()` first.
- **Confusing `Collections` with `Collection`:** `Collection` is the root interface; `Collections` is a static utility class.

## Summary

- `Collections` is a static utility class (not a container) for operating on `List` and `Collection` objects.
- `sort` and `reverse` mutate the passed `List` in place.
- `binarySearch` runs in O(log n) but requires the list to be sorted in ascending order.
- `min`, `max`, and `frequency` scan all elements in O(n) without needing a prior sort.
- Match `Collections.sort` to `List` and `Arrays.sort` to arrays; use `unmodifiableList` for read-only views.

Next, `Comparable & Comparator` shows how to define sorting rules for your own custom domain objects.

## Practice

1. A list contains `Rahul`, `Aman`, `Meera`. What prints after `Collections.sort`, and what does `binarySearch` return for `"Meera"`?

:::answer
`[Aman, Meera, Rahul]`, and `binarySearch` returns `1`.
:::

2. Marks are `71`, `90`, and `40`. What are `max` and `min`, and what is the list after `reverse`?

:::answer
`max` is `90`, `min` is `40`, and `reverse` turns the list into `[40, 90, 71]`.
:::

## Interview Q&A

:::qa
Why must a list be sorted before calling binarySearch?
---
`binarySearch` halves the search space on each step by comparing against the midpoint, assuming smaller values are on the left and larger values are on the right. On an unsorted or reversed list, that assumption fails and `binarySearch` returns an incorrect result.
:::

:::qa
Do min and max require a sorted list?
---
No. Both scan every element linearly in O(n) time, so they work on unsorted collections. However, they throw `NoSuchElementException` if the collection is empty.
:::

:::qa
How does Collections.sort differ from Arrays.sort?
---
`Collections.sort` sorts a `List` in place, while `Arrays.sort` sorts an array (`int[]`, `String[]`, etc.) in place. Use whichever matches your data structure without copying between them just to sort.
:::

:::qa
What is the difference between Collection and Collections?
---
`Collection` is the root interface implemented by `List`, `Set`, and `Queue`. `Collections` is a utility class containing static helper methods (`sort`, `reverse`, `binarySearch`, `unmodifiableList`) that operate on collections.
:::