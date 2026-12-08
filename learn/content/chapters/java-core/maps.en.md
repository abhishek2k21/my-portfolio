---
title: Maps
slug: maps
section: java-core
description: A map goes from a key to a value. HashMap hashes the key. LinkedHashMap keeps insertion. TreeMap sorts keys. Put of the same key replaces the value.
tags: [hashmap, treemap, buckets]
template: concept
---

## Why it matters

A list of "Meera 86" forces a walk to find Meera. A map answers `get("Meera")` from the key. The second `put` of Meera does not add a row. It replaces 86 with 90. Interviewers want buckets, what a collision is, why the load factor is 0.75, and which map keeps order. Where you'll see this in a real job: a fee table from a code to an amount, where the code is the key and typing it again must update the amount, not duplicate it.

## Definition

A map stores a value under a key. `get` returns the value for that key, or null when the key is absent. `put` of a key that is already there replaces the value.

Think of a hostel pigeonhole. The room number is the key. The letter is the value. Two letters for room 12 do not create room 12 again. The new letter replaces the old one in that hole.

Tiny example: put Meera 86, then Meera 90. `get("Meera")` is 90, and `size` is still 1 if she was the only key. With Rahul as well, `size` is 2.

## How it works

### The key and the value

`HashMap<String, Integer>` holds a string key and an `Integer` value. The brackets name both. `put("Meera", 86)` boxes 86. `get` returns the `Integer`, and printing it prints 90 after the replace. `containsKey` asks about the key. `getOrDefault("Aman", 0)` returns 0 when Aman was never put, so you do not unbox a null. `size` counts keys, not how many times you called `put`.

The key uses the same contract as a set. `equals` and `hashCode` must agree, because the map finds the bucket from the hash and then checks `equals`. Do not change a key's fields after it is in the map. The value may change. `put` of the same key is how you change it. A null value is allowed in `HashMap`. A missing key and a stored null both make `get` return null. `containsKey` tells those apart. These programs do not store null.

### Buckets, load, and trees

`HashMap` keeps an array of buckets. The key's `hashCode` picks a bucket. Two different keys can pick the same bucket. That is a collision. The bucket then holds both, and `get` uses `equals` to choose. When a bucket's chain gets long, modern Java turns that chain into a tree so the lookup does not become a walk of every colliding key. You do not see the tree. You see that `get` stays honest.

The default load factor is 0.75. When `size` passes about three quarters of the bucket array, the map allocates a bigger array and rehashes. That is the same idea as `ArrayList` growth: pay for a copy rarely, so ordinary `put` stays cheap. 0.75 is the balance the library picked between empty buckets and long chains. You do not set it in these programs. Knowing the number is the interview answer.

### Which map

`HashMap` does not promise iteration order. Do not print it as the expected line. `LinkedHashMap` iterates in insertion order. `TreeMap` iterates in key order. `Hashtable` is the old synchronized map. One thread does not need the lock, and it refuses null keys and null values. `ConcurrentHashMap` is the map two threads can share. Threads are a later chapter. The table names it so you do not pick `Hashtable` out of habit.

| | HashMap | LinkedHashMap | TreeMap | Hashtable | ConcurrentHashMap |
| --- | --- | --- | --- | --- | --- |
| What it is | Hash table | Hash table plus insertion order | Sorted keys | Old locked map | Map for concurrent use |
| Syntax | `new HashMap<String, Integer>()` | `new LinkedHashMap<String, Integer>()` | `new TreeMap<String, Integer>()` | `new Hashtable<String, Integer>()` | later, with threads |
| When to use | Key to value, order irrelevant | You will print pairs in put order | You will read keys A to Z | Almost never in new code | Shared by threads, later |
| Performance or memory | Expected constant get | A bit more, for the links | Log of the size | Constant, plus the lock | Built for concurrent gets |
| Common pitfall | Printing it as if order were stable | Using it when you never read order | A key that cannot be sorted | Null key, which it rejects | Using it before you have threads |

Which one should you pick? `HashMap` for a lookup. `LinkedHashMap` when the print order is the put order. `TreeMap` when keys must be sorted. Leave `Hashtable` and `ConcurrentHashMap` until a real lock or real threads. One desk thread uses `HashMap`.

## Example

Replace Meera's mark. Guess four lines. The map itself is not printed.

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

Meera's first value is 86. The third `put` uses the same key, so the value becomes 90 and `size` does not become 3. Rahul is the second key. Aman was never put, so `containsKey` is false and the default is 0. `get("Aman")` would be null. Adding that null as an int would throw. `getOrDefault` is the fix when absence should be a number.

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

Bus was put first, so it prints first. A `HashMap` print might swap them. This program uses `LinkedHashMap` because the line is part of the expected output.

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

`bus` sorts before `lab`. The put order does not matter. String keys already compare. A key type with no comparison does not belong here yet.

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

`get` returns 2000. The methods look like `HashMap`. The difference is the lock on each call, and the refusal of a null key. This program has one thread, so the lock buys nothing. New code uses `HashMap`. `fee.put(null, 1)` would throw. That call is not run.

Try it yourself. Put Meera 86, then Meera 91, and never put Rahul. What do `get("Meera")`, `size`, and `getOrDefault("Rahul", 0)` return?

:::answer
get returns 91, because the second put replaced 86. size is 1, because there is one key. getOrDefault returns 0, because Rahul is absent and 0 is the value you passed for that case. get("Rahul") would be null.
:::

## Common mistakes

- Printing a `HashMap` and expecting put order.
- Thinking a second `put` of the same key adds a row. It replaces the value.
- Unboxing `get` of a missing key. Use `containsKey` or `getOrDefault`.
- Changing the key object after `put`. The bucket is then wrong.
- Choosing `Hashtable` because it sounds safer. The lock is not safety you need on one thread.
- Using `TreeMap` for a key type that cannot be sorted yet.

## Summary

- **Key to value.** `put` stores. The same key replaces. `size` counts keys.
- **HashMap.** Buckets from `hashCode`, `equals` inside a collision, load factor 0.75, a long chain can become a tree.
- **Order.** `LinkedHashMap` is insertion. `TreeMap` is sorted keys. `HashMap` promises neither.
- **Absence.** `getOrDefault` avoids unboxing null. `containsKey` separates a missing key from a stored null.
- **Old maps.** `Hashtable` is locked and rejects null. `ConcurrentHashMap` waits for threads.

Next, `Collections` sorts, reverses, and searches a list you already built. It does not replace the list.

## Practice

1. Put Meera 86, Rahul 71, then Meera 90. What do `get("Meera")` and `size` return?

:::answer
get returns 90. The third put used the key Meera and replaced 86. size is 2, Meera and Rahul. A list of pairs would have kept both Meera rows. A map keeps one value per key.
:::

2. A `TreeMap` puts lab then bus. What is the printed order of the keys, and why is it not put order?

:::answer
bus then lab, as {bus=2000, lab=500} when those are the amounts. TreeMap orders keys by their sort, and bus comes before lab in dictionary order. LinkedHashMap would have printed lab first, because that was the first put. HashMap would not promise either line.
:::

## Interview Q&A

:::qa
What happens when you put the same key twice?
---
The value is replaced and size stays the same. MarkBook puts Meera 86 and later Meera 90. get returns 90. size is 2 only because Rahul is a second key. A list would store both Meera rows and make you search. The map's job is one value per key. put returns the old value, which these programs ignore. The new value is what get sees.
:::

:::qa
What is a bucket, a collision, and the load factor?
---
HashMap stores an array of buckets. hashCode picks the bucket. Two keys with the same bucket are a collision, and equals chooses between them. A long chain in one bucket is turned into a tree so lookup does not walk every colliding key. The load factor 0.75 means the map grows the bucket array when size is about three quarters of that array, then rehashes. That copy is rare, so ordinary put stays cheap. You do not tune 0.75 in this chapter. You should be able to say the number.
:::

:::qa
Why not print a HashMap to show the entries?
---
Iteration order is not part of the contract. Two runs, or two JDKs, may print bus before lab or the other way. Tests that expect one of those lines are wrong even when they pass today. LinkedHashMap prints in insertion order. TreeMap prints in key order. Use those when the line is the point. Use HashMap when only get and containsKey matter, and print those.
:::

:::qa
How is Hashtable different from HashMap?
---
Hashtable synchronizes each call and rejects null keys and null values. HashMap does not lock and allows one null key. On one thread the lock is only cost, which is why OldTable is a demonstration and not the type to copy. ConcurrentHashMap is the later map for threads that really share it. New code that is one thread uses HashMap, or LinkedHashMap or TreeMap when order matters.
:::

:::qa
Why can get of a missing key be dangerous?
---
get returns null when the key was never put, and also when the stored value is null. Unboxing that null in an int total throws NullPointerException. containsKey tells you the key exists. getOrDefault("Aman", 0) returns 0 without a null. MarkBook prints false and 0 for Aman. Use the default when absence should become a number. Use containsKey when null is a real stored value you must not confuse with absence.
:::
