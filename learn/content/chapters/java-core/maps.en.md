---
title: Maps
slug: maps
section: java-core
description: A map stores key-value pairs for fast lookup (O(1) average in HashMap), where putting an existing key replaces its value.
tags: [hashmap, treemap, buckets]
template: concept
---

## Why it matters

Imagine you have 50,000 orders in a `List` and you need the status of `"ORD-102"`. With a list, you have no choice except to walk through items one by one until you hit `"ORD-102"`, which takes O(n) time. Worse, if `"ORD-102"` gets updated and you `add` it again, your list now holds two conflicting records for the same order.

A `Map` solves both problems at once. Instead of searching by position, you look up directly by key in O(1) average time, and putting `"ORD-102"` a second time cleanly replaces the old value instead of creating a duplicate.

## Definition

A **`Map<K, V>`** is a collection of key-value pairs where every key is unique. Think of it like a dictionary or an index: you hand it a key, and it hands back the associated value.

Calling `put(key, value)` inserts a new pair if the key is absent, or overwrites the existing value if the key is already there. Calling `get(key)` returns the value in O(1) average time for `HashMap` and `LinkedHashMap` (or O(log n) for sorted `TreeMap`), or `null` if the key is missing. Because keys cannot repeat, `size()` counts unique keys, not how many times you called `put`.

## How it works

### Safe reads and why unboxing `null` crashes

When a key is missing, `get("ORD-999")` quietly returns `null`. That looks harmless until the value type is `Integer` and you assign the result to a primitive `int`—Java tries to unbox `null` into an `int` and immediately throws a `NullPointerException`.

To avoid that trap, use `getOrDefault` when you want a fallback value, and `containsKey` when you need to know whether a key exists at all (even if its stored value happens to be `null`).

```java
Map<String, Integer> retries = new HashMap<>();
retries.put("ORD-101", 1);
retries.put("ORD-101", 2); // replaces 1 with 2; size() stays 1

int count = retries.getOrDefault("ORD-999", 0); // safe: returns 0
boolean exists = retries.containsKey("ORD-999"); // distinguishes missing vs stored null
```

### Iterating with `entrySet()` and everyday `Map` helpers

When you need every key and value in a map, iterate over **`entrySet()`** (`for (Map.Entry<K, V> entry : map.entrySet())`) rather than looping over `keySet()` and calling `map.get(key)` on each pass. `entrySet()` hands you both `entry.getKey()` and `entry.getValue()` directly without extra hash lookups.

Modern `Map` code also replaces verbose `if (!map.containsKey(k))` blocks with four clean helpers:
- **`putIfAbsent(k, v)`**: inserts `v` only when `k` is missing (or mapped to `null`), keeping an existing value intact.
- **`computeIfAbsent(k, key -> new ArrayList<>())`**: creates and stores the value lazily on the first visit, then returns it—perfect for grouping items into a `Map<String, List<String>>`. (`k -> ...` and `Integer::sum` are short function helpers covered in full in the Lambdas and Method References chapters.)
- **`merge(k, 1, Integer::sum)`**: stores `1` the first time `k` appears and adds `1` to the old count on every repeat, making frequency counters a single line.
- **`Map.of("HTTP", 80, "HTTPS", 443)`**: creates a compact **unmodifiable** map. Calling `put` or `remove` throws `UnsupportedOperationException`, any `null` key or `null` value throws `NullPointerException`, and duplicate keys in `Map.of(...)` throw `IllegalArgumentException`.

### Tracing `HashMap` in memory: buckets, collisions, and trees

Let's trace what actually happens in memory when you call `map.put("ORD-101", "SHIPPED")`. Internally, `HashMap` keeps an array of slots called **buckets**. First, it calls `"ORD-101".hashCode()`, mixes the bits, and maps that integer to a bucket index—say `bucket[3]`. It drops the entry right there.

Now suppose another key, `"ORD-205"`, also lands on `bucket[3]`. That is a **collision**. `HashMap` does not overwrite `"ORD-101"`; instead, it links `"ORD-205"` into a chain inside `bucket[3]` and uses `equals()` to tell the keys apart during lookup. In Java 8+, on the **8th node** in a single bucket (when the table capacity is at least `64`; otherwise the table resizes first), `HashMap` converts that linked list into a **balanced red-black tree** so worst-case lookup stays O(log n) instead of degrading to O(n).

As the map fills up, collisions become more likely. That is why `HashMap` tracks a **load factor** of `0.75`: once `size()` crosses 75% of the bucket array's capacity, `HashMap` allocates a double-sized array and **rehashes** every existing key into its new bucket. One critical rule follows from this design: never mutate a key's fields after inserting it. If a key's `hashCode()` changes while it sits in the map, `get()` will compute the new hash, look in the wrong bucket, and miss the entry completely.

:::diagram
title: How HashMap finds a key
caption: hashCode() selects the bucket index, equals() matches the key inside a collision chain, and on the 8th node (when table capacity >= 64, else resize), a chain becomes a tree.
lane: key "ORD-101" | hashCode() -> bucket[3] | equals() match | value "SHIPPED"
:::

### `HashMap`, `LinkedHashMap`, `TreeMap`, and `ConcurrentHashMap`

| | HashMap | LinkedHashMap | TreeMap | ConcurrentHashMap |
| --- | --- | --- | --- | --- |
| What it is | Hash table | Hash table + doubly-linked list | Red-black tree (sorted) | Thread-safe hash table |
| Order | Unpredictable | Insertion order | Sorted by key (`Comparable`/`Comparator`) | Unpredictable |
| Null keys | Allows 1 `null` key | Allows 1 `null` key | Rejects `null` in natural order (`null`-allowing `Comparator` accepts 1 `null`) | Rejects `null` keys & values |
| Lookup | O(1) average | O(1) average | O(log n) | O(1) average |
| Common pitfall | Relying on iteration order | Extra memory for links | Unsortable key type | Using `Hashtable` instead |

Reach for `HashMap` as your everyday default when you just need fast lookup. If you need **insertion order**, use `LinkedHashMap`. By default `LinkedHashMap` keeps insertion order; to turn it into an **LRU cache**, pass `accessOrder = true` and override `removeEldestEntry`:

```java
Map<String, Integer> lru = new LinkedHashMap<>(16, 0.75f, true) {
    protected boolean removeEldestEntry(Map.Entry<String, Integer> eldest) {
        return size() > 2; // evict the least-recently-used entry once size exceeds 2
    }
};
```

If you need keys sorted or want range queries, `TreeMap` keeps them ordered at O(log n) cost. And whenever multiple threads read and write the same map, use `ConcurrentHashMap` instead of legacy `Hashtable`.

## Example

First, update an order status in a `HashMap` and safely read a missing key.

```java OrderCache.java run
import java.util.HashMap;
import java.util.Map;

public class OrderCache {
    public static void main(String[] args) {
        Map<String, String> statusMap = new HashMap<>();
        statusMap.put("ORD-101", "CREATED");
        statusMap.put("ORD-102", "PAID");
        statusMap.put("ORD-101", "SHIPPED"); // overwrites CREATED

        System.out.println(statusMap.get("ORD-101"));
        System.out.println(statusMap.size());
        System.out.println(statusMap.getOrDefault("ORD-999", "NOT_FOUND"));
    }
}
```

**Expected output**

```output
SHIPPED
2
NOT_FOUND
```

`"ORD-101"` was updated in place, so `size()` stayed `2`, and `getOrDefault` kept `"ORD-999"` from returning `null`.

Next, compare `LinkedHashMap` (insertion order) and `TreeMap` (sorted keys).

```java MapOrder.java run
import java.util.LinkedHashMap;
import java.util.Map;
import java.util.TreeMap;

public class MapOrder {
    public static void main(String[] args) {
        // LinkedHashMap keeps insertion order; TreeMap sorts by key
        Map<String, Integer> ordered = new LinkedHashMap<>();
        ordered.put("lab", 500);
        ordered.put("bus", 2000);
        System.out.println(ordered);

        Map<String, Integer> sorted = new TreeMap<>(ordered);
        System.out.println(sorted);
    }
}
```

**Expected output**

```output
{lab=500, bus=2000}
{bus=2000, lab=500}
```

`LinkedHashMap` preserved `{lab=500, bus=2000}` in the order we inserted them, while `TreeMap` sorted the keys alphabetically (`bus` before `lab`).

Finally, combine `putIfAbsent`, `entrySet()` iteration, `computeIfAbsent`, `merge`, and `Map.of` in one workflow.

```java MapHelpers.java run
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.TreeMap;

public class MapHelpers {
    public static void main(String[] args) {
        // putIfAbsent keeps existing value; entrySet iterates key-value pairs
        Map<String, String> roles = new LinkedHashMap<>();
        roles.put("meera", "EDITOR");
        roles.putIfAbsent("meera", "VIEWER");
        roles.putIfAbsent("aman", "VIEWER");
        for (Map.Entry<String, String> entry : roles.entrySet()) {
            System.out.println(entry.getKey() + " -> " + entry.getValue());
        }

        // computeIfAbsent creates the list lazily on first key visit
        Map<String, List<String>> byDept = new TreeMap<>();
        byDept.computeIfAbsent("eng", k -> new ArrayList<>()).add("Meera");
        byDept.computeIfAbsent("eng", k -> new ArrayList<>()).add("Rahul");
        byDept.computeIfAbsent("ops", k -> new ArrayList<>()).add("Aman");
        System.out.println(byDept);

        // merge counts frequencies cleanly without manual null checks
        String[] tags = {"java", "map", "java", "code", "map", "java"};
        Map<String, Integer> counts = new TreeMap<>();
        for (String tag : tags) {
            counts.merge(tag, 1, Integer::sum);
        }
        System.out.println(counts);

        // Map.of creates a compact immutable map
        Map<String, Integer> ports = Map.of("HTTP", 80, "HTTPS", 443);
        System.out.println(ports.get("HTTPS"));
    }
}
```

**Expected output**

```output
meera -> EDITOR
aman -> VIEWER
{eng=[Meera, Rahul], ops=[Aman]}
{code=1, java=3, map=2}
443
```

`putIfAbsent` left `"meera"` as `"EDITOR"`, `computeIfAbsent` built each department's `ArrayList` on demand, `merge` counted tag frequencies in sorted `TreeMap` order, and `Map.of` provided a read-only lookup table.

### Try it yourself

If you call `statusMap.put("ORD-103", null)` and then check `statusMap.get("ORD-103")`, how can you tell whether `"ORD-103"` is actually in the map or missing?

:::answer
Use `statusMap.containsKey("ORD-103")`. It returns `true` when `"ORD-103"` is stored with a `null` value, and `false` when the key is absent—whereas `get("ORD-103")` returns `null` in both cases.
:::

## Common mistakes

- Assigning `get(missingKey)` to a primitive `int` or `long`, which throws `NullPointerException` when `get` returns `null`; use `getOrDefault` instead.
- Assuming `HashMap` remembers insertion order; use `LinkedHashMap` for insertion order or `TreeMap` for sorted keys.
- Mutating a key object's fields after calling `put`, which shifts its `hashCode()` and strands the entry in the wrong bucket.
- Reaching for `Hashtable` in multi-threaded code, which locks the entire map on every operation instead of using `ConcurrentHashMap`.
- Calling `put` on a `Map.of(...)` result or passing `null` or duplicate keys into `Map.of(...)`, which throws `UnsupportedOperationException`, `NullPointerException`, or `IllegalArgumentException`.

## Summary

- `Map<K, V>` stores unique keys mapped to values, and calling `put` on an existing key replaces its old value.
- `HashMap` uses `hashCode()` to locate a bucket, `equals()` to resolve collisions, and treeifies a bucket on the **8th node** when table capacity is at least `64` (otherwise resizes first).
- When `size()` crosses the `0.75` load factor, `HashMap` doubles its bucket array and rehashes all entries.
- Iterate pairs via `entrySet()`, build groups and counters cleanly with `putIfAbsent`, `computeIfAbsent`, and `merge`, and use `Map.of` for fixed unmodifiable maps.
- Choose `HashMap` for speed, `LinkedHashMap` for insertion order, `TreeMap` for sorted keys, and `ConcurrentHashMap` for thread safety, keeping keys immutable after insertion.

## Practice

1. You insert `"api-v1" -> 10`, `"api-v2" -> 20`, and `"api-v1" -> 35` into a `HashMap`. What are `get("api-v1")` and `size()`?

:::answer
`get("api-v1")` returns `35` (the third `put` overwrote `10`), and `size()` is `2` (`"api-v1"` and `"api-v2"`).
:::

## Interview Q&A

:::qa
How does HashMap work internally in Java 8+?
---
`HashMap` stores entries in an array of buckets. `key.hashCode()` (mixed via a spread function) picks the bucket index. When multiple keys collide in the same bucket, `HashMap` compares them with `equals()`. On the **8th node** in a bucket (when table capacity is at least `64`; otherwise the table resizes instead), it converts into a balanced red-black tree for O(log n) worst-case lookup instead of O(n).
:::

:::qa
Why is the default load factor 0.75, and what happens when it is exceeded?
---
`0.75` balances memory overhead against hash collisions. When `size > capacity * 0.75`, `HashMap` doubles the bucket array and rehashes all existing entries into the new buckets.
:::

:::qa
Why must Map keys satisfy the equals() and hashCode() contract?
---
`HashMap` uses `hashCode()` to find the bucket and `equals()` to match the exact key inside it. If two equal objects have different hash codes, `get()` checks the wrong bucket and returns `null`.
:::

:::qa
When would you use ConcurrentHashMap instead of Hashtable?
---
Always in multi-threaded code. `Hashtable` synchronizes the entire map on every call, creating a bottleneck, and rejects `null`. `ConcurrentHashMap` uses fine-grained bucket-level synchronization (CAS + `synchronized` per bin) for much higher throughput.
:::

:::qa
Why iterate with entrySet() instead of keySet(), and when do putIfAbsent, computeIfAbsent, merge, and Map.of shine?
---
`entrySet()` gives you each `Map.Entry<K, V>` directly, avoiding a repeated `map.get(key)` lookup on every iteration. Use `putIfAbsent` to insert a fallback only when a key is absent or mapped to `null`, `computeIfAbsent` to lazily initialize values like `List` buckets for grouping, `merge(k, 1, Integer::sum)` for frequency counters, and `Map.of` for small immutable lookup maps without `null`s or duplicate keys.
:::

### Say this in the interview:

- "A `HashMap` computes a mixed hash from `key.hashCode()`, maps it to a bucket index, compares keys with `equals()`, and treeifies a bucket on the 8th node once table capacity is at least `64`."
- "Iterate key-value pairs cleanly with `entrySet()`, and use `computeIfAbsent` or `merge` instead of verbose `get`-then-`put` checks."
- "`LinkedHashMap` is insertion-ordered by default, and turns into an LRU cache when constructed with `accessOrder = true` and `removeEldestEntry`."
