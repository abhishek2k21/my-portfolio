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

Change Meera's marks. Guess the four lines. The map itself is not printed.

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

Meera's first value is 86. The third `put` uses the same key. The value becomes 90. `size` does not become 3. Rahul is the second key. Aman was never put. So `containsKey` is false. The default is 0. `get("Aman")` would be null. Adding that null as an int throws. `getOrDefault` is the fix when a missing key should be a number.

Insertion order. Guess the line.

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

Bus was put first, so it prints first. A `HashMap` print can flip them. This program uses `LinkedHashMap` because the line is part of the expected output.

Key order. Lab was put first. Guess the line.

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

`bus` sorts before `lab`. The put order does not matter. String keys already compare. A key type that cannot compare does not belong here yet.

One `Hashtable` get, so the old type is not only a name. Guess the line.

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

`get` returns 2000. The methods look like `HashMap`. The difference is a lock on every call, and a refusal of a null key. This program has one thread, so the lock buys nothing. New code uses `HashMap`. `fee.put(null, 1)` throws. That call is not run.

Try it yourself. Put Meera 86, then Meera 91, and never put Rahul. What do `get("Meera")`, `size`, and `getOrDefault("Rahul", 0)` return?

:::answer
get returns 91, because the second put replaced 86. size is 1, because there is one key. getOrDefault returns 0, because Rahul is missing and 0 is the value you gave for that case. get("Rahul") would be null.
:::

## Common mistakes

- Printing a `HashMap` and expecting put order.
- Thinking a second `put` of the same key adds a row. It replaces the value.
- Unboxing `get` of a missing key. Use `containsKey` or `getOrDefault`.
- Changing the key object after `put`. The bucket is then wrong.
- Choosing `Hashtable` because the name sounds safe. A lock on one thread is not the safety you need.
- A `TreeMap` for a key type that cannot sort yet.

## Summary

- **Key to value.** `put` stores it. The same key replaces the value. `size` counts keys.
- **HashMap.** Buckets from `hashCode`, `equals` inside a collision, load factor 0.75, and a long chain can become a tree.
- **Order.** `LinkedHashMap` is insertion. `TreeMap` is sorted keys. `HashMap` fixes neither.
- **Missing.** `getOrDefault` avoids unboxing null. `containsKey` separates a missing key from a stored null.
- **Old maps.** `Hashtable` is locked and rejects null. `ConcurrentHashMap` waits for threads.

Next, `Collections` sorts, reverses, and searches the list you already built. It does not take the list's place.

## Practice

1. Put Meera 86, Rahul 71, then Meera 90. What do `get("Meera")` and `size` return?

:::answer
get returns 90. The third put used the key Meera and replaced 86. size is 2, Meera and Rahul. A list of pairs would keep both Meera rows. A map keeps one value for each key.
:::

2. A `TreeMap` puts lab, then bus. What is the printed order of the keys, and why is that not the put order?

:::answer
bus then lab, {bus=2000, lab=500} when those are the amounts. TreeMap orders keys by their sort, and bus comes before lab in dictionary order. LinkedHashMap would print lab first, because that was the first put. HashMap fixes neither line.
:::

## Interview Q&A

:::qa
What happens when you put the same key twice?
---
The value is replaced and size stays the same. MarkBook puts Meera 86 and later puts Meera 90. get returns 90. size is 2 only because Rahul is the second key. A list would keep both Meera rows and you would have to search. The job of a map is one value for each key. put returns the old value, which these programs ignore. The new value is the one get sees.
:::

:::qa
What are a bucket, a collision, and the load factor?
---
HashMap keeps an array of buckets. hashCode picks the bucket. Two keys in the same bucket are a collision, and equals chooses between them. A long chain in one bucket becomes a tree so the lookup does not walk every colliding key. A load factor of 0.75 means the map grows the bucket array when size is about three quarters of that array, then it rehashes. That copy is rare, so an ordinary put stays cheap. This chapter does not tune 0.75. You should be able to say the number.
:::

:::qa
Why not show the entries by printing a HashMap?
---
Print order is not part of the contract. A contract here is the fixed rule. Two runs, or two JDKs, can print bus before lab or the other way. A test that expects one of those lines is wrong even if it passes today. LinkedHashMap prints insertion order. TreeMap prints key order. Use those when the line is the point. Use HashMap when only get and containsKey matter, and print those.
:::

:::qa
How is Hashtable different from HashMap?
---
Hashtable synchronizes every call and rejects null keys and null values. HashMap does not lock, and it allows one null key. A lock on one thread is only a cost, so OldTable is a sample, not a type to copy. ConcurrentHashMap is the later map for threads that really share it. New code with one thread uses HashMap, or LinkedHashMap or TreeMap when order matters.
:::

:::qa
Why can get of a missing key be dangerous?
---
get returns null when the key was never put, and also when the stored value is null. Unboxing that null into an int total throws NullPointerException. containsKey tells you the key is present. getOrDefault("Aman", 0) returns 0 with no null. MarkBook prints false and 0 for Aman. Use the default when missing should become a number. Use containsKey when null is a real stored value that must not be confused with missing.
:::
