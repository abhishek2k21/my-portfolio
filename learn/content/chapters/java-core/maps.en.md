---
title: Maps
slug: maps
section: java-core
description: A map goes from a key to a value, and a second put on the same key replaces the old value.
tags: [hashmap, treemap, buckets]
template: concept
---

## Why it matters

Searching a list of `"Meera 86"` pairs means walking through every entry until you find Meera. A map looks up `get("Meera")` directly by key, and calling `put("Meera", 90)` replaces `86` with `90` instead of adding a duplicate row. In interviews, you will be asked how buckets work (slots in an internal array picked by the key's hash), what a collision is (two different keys landing in the same bucket), why the default load factor is `0.75` (how full the map gets before resizing), and which map implementation preserves order. Where you'll see this in a real job: a fee table mapping a fee code to an amount, where entering the same code again must update the amount rather than create a duplicate.

## Definition

A map stores key-value pairs, where `get(key)` returns the associated value or `null` if the key is missing. Calling `put` with a key that already exists does not add a second entry; it replaces the old value.

Tiny example: if you put `86` for Meera and then put `90` for Meera, `get("Meera")` returns `90` and `size()` stays `1`. Adding Rahul brings `size()` to `2`.

## How it works

### The key and the value

`HashMap<String, Integer>` holds `String` keys and `Integer` values, as shown in the angle brackets. Calling `put("Meera", 86)` automatically boxes the primitive `86` into an `Integer` object, and `get` returns that `Integer`. After replacing Meera's score, `get("Meera")` prints `90`. Use `containsKey` to check whether a key exists, and `getOrDefault("Aman", 0)` to safely return `0` when Aman is absent instead of unboxing a `null` into an `int` (which throws a `NullPointerException`). Note that `size()` counts distinct keys, not how many times `put` was called.

Map keys follow the same contract as `HashSet` elements: `equals` and `hashCode` must agree. The map locates the bucket using `hashCode` and then compares keys with `equals`, so you must never mutate a key's fields after inserting it. Values can change freely by calling `put` again on the same key. While `HashMap` allows `null` values, both a missing key and a stored `null` make `get` return `null`; `containsKey` distinguishes the two, though none of the examples here store `null`.

### Buckets, load, and trees

Internally, `HashMap` maintains an array of buckets, and each key's `hashCode` determines which bucket it lands in. When two different keys land in the same bucket, that is a collision, and the bucket holds both entries so `get` can pick the right one using `equals`. In modern Java, if a single bucket's chain grows too long, it converts into a balanced tree so lookups do not degrade into scanning every colliding key. You never interact with that tree directly—you simply observe that `get` stays fast and accurate.

The default load factor is `0.75`. Once `size()` crosses roughly three-quarters of the bucket array's capacity, the map allocates a larger array and rehashes all existing keys into their new buckets, much like `ArrayList` grows its backing array. Because resizing happens rarely, a typical `put` remains fast. The `0.75` threshold is the library's built-in balance between wasting memory on empty buckets and letting chains grow too long. You do not configure it here, but knowing `0.75` is a standard interview question.

### Which map

`HashMap` makes no guarantee about iteration order, so never print an entire `HashMap` in a test expecting a fixed line. `LinkedHashMap` iterates in insertion order, and `TreeMap` iterates in sorted key order. `Hashtable` is an older map that synchronizes every method call—adding lock overhead you do not need on a single thread—and rejects both `null` keys and `null` values. `ConcurrentHashMap` is the modern map built for multiple threads, which a later chapter covers; it is included in the table so you do not reach for `Hashtable` out of habit.

| | HashMap | LinkedHashMap | TreeMap | Hashtable | ConcurrentHashMap |
| --- | --- | --- | --- | --- | --- |
| What it is | Hash table | Hash table plus insertion order | Sorted keys | Old locked map | Map for concurrent use |
| Syntax | `new HashMap<String, Integer>()` | `new LinkedHashMap<String, Integer>()` | `new TreeMap<String, Integer>()` | `new Hashtable<String, Integer>()` | later, with threads |
| When to use | Key to value, order irrelevant | You will print pairs in put order | You will read keys A to Z | Almost never in new code | Shared by threads, later |
| Performance or memory | Expected constant get | A bit more, for the links | Log of the size | Constant, plus the lock | Built for concurrent gets |
| Common pitfall | Printing it as if order were stable | Using it when you never read order | A key that cannot be sorted | Null key, which it rejects | Using it before you have threads |

Which one should you pick? `HashMap` for a lookup. `LinkedHashMap` when the print order is the put order. `TreeMap` when the keys must be sorted. Leave `Hashtable` and `ConcurrentHashMap` until you have a real lock or real threads. One desk thread uses `HashMap`.

## Example

First, update Meera's marks in a `HashMap`. Guess the four output lines (the map itself is not printed).

```java MarkBook.java run
import java.util.HashMap;

public class MarkBook {
    public static void main(String[] args) {
        // the second put of Meera replaces 86
        HashMap<String, Integer> marks = new HashMap<String, Integer>();
        marks.put("Meera", 86);
        marks.put("Rahul", 71);
        marks.put("Meera", 90);
        System.out.println(marks.get("Meera"));
        System.out.println(marks.size());
        System.out.println(marks.containsKey("Aman"));
        System.out.println(marks.getOrDefault("Aman", 0));
    }
}
```

**Expected output**

```output
90
2
false
0
```

Meera's initial score is `86`, and the third `put` uses the same `"Meera"` key to replace `86` with `90`, keeping `size()` at `2` (for Meera and Rahul). Since `"Aman"` was never inserted, `containsKey("Aman")` returns `false` and `getOrDefault("Aman", 0)` safely returns `0`. Calling `get("Aman")` directly would return `null`, which throws a `NullPointerException` if unboxed into an `int`—so `getOrDefault` is the clean fix when a missing key should default to a number.

Next, `LinkedHashMap` preserves insertion order. Guess the output line.

```java FeeOrder.java run
import java.util.LinkedHashMap;

public class FeeOrder {
    public static void main(String[] args) {
        // iteration follows the first put of each key
        LinkedHashMap<String, Integer> fee = new LinkedHashMap<String, Integer>();
        fee.put("bus", 2000);
        fee.put("lab", 500);
        System.out.println(fee);
    }
}
```

**Expected output**

```output
{bus=2000, lab=500}
```

Because `"bus"` was put first, it prints first. A `HashMap` could print those two entries in either order, so this program uses `LinkedHashMap` to guarantee a predictable output line.

By contrast, `TreeMap` sorts by key even though `"lab"` was put first. Guess the output line.

```java FeeSort.java run
import java.util.TreeMap;

public class FeeSort {
    public static void main(String[] args) {
        // keys print in sort order, not put order
        TreeMap<String, Integer> fee = new TreeMap<String, Integer>();
        fee.put("lab", 500);
        fee.put("bus", 2000);
        System.out.println(fee);
    }
}
```

**Expected output**

```output
{bus=2000, lab=500}
```

`"bus"` sorts alphabetically before `"lab"` regardless of insertion order. `String` keys already know how to compare themselves, whereas a custom key type without a comparison rule cannot go into a `TreeMap` until you define how to compare it.

Finally, here is a quick look at the legacy `Hashtable`. Guess the output line.

```java OldTable.java run
import java.util.Hashtable;

public class OldTable {
    public static void main(String[] args) {
        // one thread does not need the lock; get still works
        Hashtable<String, Integer> fee = new Hashtable<String, Integer>();
        fee.put("bus", 2000);
        System.out.println(fee.get("bus"));
    }
}
```

**Expected output**

```output
2000
```

`get("bus")` returns `2000`, and its methods look similar to `HashMap`, except `Hashtable` locks every call and rejects `null` keys (calling `fee.put(null, 1)` would throw an exception). On a single thread, that lock adds pure overhead, so new single-threaded code should always use `HashMap`.

Try it yourself: put `"Meera"` with `86`, then `"Meera"` with `91`, and never put `"Rahul"`. What do `get("Meera")`, `size()`, and `getOrDefault("Rahul", 0)` return?

:::answer
`get("Meera")` returns `91` because the second `put` replaced `86`. `size()` is `1` because there is only one key, and `getOrDefault("Rahul", 0)` returns `0` because `"Rahul"` is absent (`get("Rahul")` would return `null`).
:::

## Common mistakes

- Printing a `HashMap` and expecting insertion order.
- Assuming a second `put` with the same key adds a second entry—it replaces the existing value.
- Unboxing `get` on a missing key into a primitive `int` instead of using `containsKey` or `getOrDefault`.
- Mutating a key object after `put`, which strands it in the wrong hash bucket.
- Choosing `Hashtable` because the name sounds thread-safe—its per-method lock wastes time on a single thread and is superseded by `ConcurrentHashMap` for multi-threaded code.
- Putting a key type with no comparison rule into a `TreeMap`.

## Summary

- **Key to value:** `put` stores an entry, a repeat key replaces the old value, and `size()` counts distinct keys.
- **HashMap:** Uses `hashCode` to pick a bucket, `equals` to resolve collisions, a `0.75` load factor before resizing, and balanced trees for long collision chains.
- **Order:** `LinkedHashMap` preserves insertion order, `TreeMap` sorts by key, and `HashMap` guarantees neither.
- **Missing keys:** `getOrDefault` prevents unboxing `null`, while `containsKey` distinguishes a missing key from a stored `null` value.
- **Legacy vs. concurrent:** `Hashtable` is synchronized on every method and forbids `null`; `ConcurrentHashMap` is the modern choice for shared multi-threaded access.

Next, `Collections` provides static helpers to sort, reverse, and search an existing `List`.

## Practice

1. You put `"Meera"` `86`, `"Rahul"` `71`, and then `"Meera"` `90`. What do `get("Meera")` and `size()` return?

:::answer
`get("Meera")` returns `90` because the third `put` overwrote `86` for the `"Meera"` key. `size()` is `2` (for `"Meera"` and `"Rahul"`). Unlike a list of pairs, a map stores only one value per key.
:::

2. A `TreeMap` puts `"lab"` first and then `"bus"`. What is the printed order of the keys, and why does it differ from insertion order?

:::answer
`"bus"` prints before `"lab"` (`{bus=2000, lab=500}` for those amounts) because `TreeMap` orders keys by their sorted natural order, and `"bus"` comes before `"lab"` alphabetically. `LinkedHashMap` would print `"lab"` first, while `HashMap` guarantees neither order.
:::

## Interview Q&A

:::qa
What happens when you put the same key twice?
---
The new value replaces the old value and `size()` stays the same. In `MarkBook`, putting `"Meera"` `86` and later `"Meera"` `90` updates the entry to `90`, while `size()` is `2` only because `"Rahul"` is a second key. `put` also returns the previous value (or `null` if none existed), and `get` sees only the latest value.
:::

:::qa
What are a bucket, a collision, and the load factor?
---
`HashMap` stores entries in an internal array of buckets, picking each key's bucket from its `hashCode`. A collision occurs when two distinct keys land in the same bucket; `equals` separates them, and in modern Java a long collision chain converts into a balanced tree to keep lookups fast. The default `0.75` load factor means `HashMap` allocates a larger bucket array and rehashes keys once `size()` exceeds roughly three-quarters of capacity, keeping resizing rare and average `put` calls fast.
:::

:::qa
Why shouldn't you rely on printing a HashMap to check its entries?
---
Iteration order is not part of `HashMap`'s contract, so different runs or JDK versions can print `"bus"` before `"lab"` or vice versa. Any test asserting a fixed `HashMap` print line is brittle even if it happens to pass once. Use `LinkedHashMap` for insertion order, `TreeMap` for sorted key order, or print specific `get` and `containsKey` checks on a `HashMap`.
:::

:::qa
How is Hashtable different from HashMap?
---
`Hashtable` synchronizes every method call and rejects both `null` keys and `null` values, whereas `HashMap` is unsynchronized and permits `null` values and one `null` key. Because locking on a single thread adds unnecessary overhead, `OldTable` is just for comparison—new single-threaded code should use `HashMap`, and multi-threaded code should use `ConcurrentHashMap`.
:::

:::qa
Why can calling get on a missing key be dangerous?
---
`get` returns `null` both when a key is missing and when its stored value is `null`, and unboxing that `null` into a primitive `int` throws `NullPointerException`. Use `getOrDefault("Aman", 0)` when a missing key should fall back to a default number, or `containsKey` when you need to distinguish a missing key from a stored `null`.
:::
