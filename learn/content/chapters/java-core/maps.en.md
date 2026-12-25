---
title: Maps
slug: maps
section: java-core
description: A map stores key-value pairs for O(1) lookup, where putting an existing key replaces its value.
tags: [hashmap, treemap, buckets]
template: concept
---

## Why it matters

Scanning a `List` to find `"ORD-102"` takes O(n) time. A `Map` jumps straight to the value by key in O(1) average time, and updating `"ORD-102"` overwrites the old value instead of creating duplicates.

Where you'll see this in a real job: caching user sessions (`userId -> Session`), storing per-endpoint rate limits, or mapping status codes to handlers.

## Definition

A **`Map<K, V>`** stores unique keys mapped to values.
- `put(key, value)` inserts a pair—or **replaces** the old value if `key` already exists.
- `get(key)` returns the value in O(1) average time, or `null` if missing.
- `size()` counts **unique keys**, not total `put` calls.

## How it works

### 1. Safe Reads & Updates

Calling `get("missing")` returns `null`. If you unbox that `null` into a primitive `int`, Java throws a `NullPointerException`. Use `getOrDefault` or `containsKey`:

```text
Map<String, Integer> retries = new HashMap<>();
retries.put("ORD-101", 1);
retries.put("ORD-101", 2); // replaces 1 with 2; size() stays 1

int count = retries.getOrDefault("ORD-999", 0); // safe: returns 0
boolean exists = retries.containsKey("ORD-999"); // distinguishes missing vs stored null
```

### 2. How `HashMap` Works Under the Hood

- **Buckets:** Internally, `HashMap` keeps an array of buckets. `key.hashCode()` picks which bucket index to look in.
- **Collisions & Trees:** If two different keys land in the same bucket (a **collision**), `HashMap` stores them in a linked list and uses `equals()` to find the exact key. In Java 8+, if a bucket's chain grows past 8 entries (and capacity >= 64), it converts into a **balanced red-black tree** so worst-case lookup drops from O(n) to O(log n).
- **Load Factor (`0.75`):** When `size()` crosses `75%` of capacity, `HashMap` doubles the bucket array and **rehashes** all keys.
- **Key Immutability:** Never mutate a key's fields after `put`—changing its `hashCode()` strands it in the wrong bucket.

:::diagram
title: How HashMap finds a key
caption: hashCode() selects the bucket index, equals() matches the key inside a collision chain, and chains > 8 become a balanced tree.
lane: key "ORD-101" | hashCode() -> bucket[3] | equals() match | value "SHIPPED"
:::

### 3. Choosing the Right `Map`

| | HashMap | LinkedHashMap | TreeMap | ConcurrentHashMap |
| --- | --- | --- | --- | --- |
| What it is | Hash table | Hash table + doubly-linked list | Red-black tree (sorted) | Thread-safe hash table |
| Order | Unpredictable | Insertion order | Sorted by key (`Comparable`/`Comparator`) | Unpredictable |
| Null keys | Allows 1 `null` key | Allows 1 `null` key | Rejects `null` keys | Rejects `null` keys & values |
| Lookup | O(1) average | O(1) average | O(log n) | O(1) average |
| Common pitfall | Relying on iteration order | Extra memory for links | Unsortable key type | Using `Hashtable` instead |

Which one should you pick? Use `HashMap` by default, `LinkedHashMap` when insertion order matters (e.g., LRU caches), `TreeMap` when you need sorted keys or range queries, and `ConcurrentHashMap` when multiple threads read/write concurrently.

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

- `"ORD-101"` was updated in place, so `size()` stayed `2`.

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

- `LinkedHashMap` kept `{lab=500, bus=2000}` in insertion order, while `TreeMap` sorted keys alphabetically (`bus` before `lab`).

### Try it yourself

If you call `statusMap.put("ORD-103", null)` and then check `statusMap.get("ORD-103")`, how can you tell whether `"ORD-103"` is actually in the map or missing?

:::answer
Use `statusMap.containsKey("ORD-103")`. It returns `true` when `"ORD-103"` is stored with a `null` value, and `false` when the key is absent—whereas `get("ORD-103")` returns `null` in both cases.
:::

## Common mistakes

- **Unboxing `get(missingKey)`:** Assigning a `null` `Integer` to a primitive `int` throws `NullPointerException`. Use `getOrDefault`.
- **Expecting order from `HashMap`:** `HashMap` iteration order is not guaranteed; use `LinkedHashMap` or `TreeMap` when order matters.
- **Mutating a key after `put`:** Changing fields used in `hashCode()`/`equals()` makes the key unreachable.
- **Using `Hashtable`:** It locks the entire map on every call. Use `HashMap` for single-threaded code and `ConcurrentHashMap` for multi-threaded code.

## Summary

- `Map<K, V>` maps unique keys to values; `put` on an existing key overwrites the old value.
- `HashMap` uses `hashCode()` to pick a bucket, `equals()` to resolve collisions, and treeifies chains > 8 in Java 8+.
- Default load factor is `0.75` (resizes and rehashes when 75% full).
- Pick `LinkedHashMap` for insertion order, `TreeMap` for sorted keys, and `ConcurrentHashMap` for concurrency.
- Keep map keys immutable after insertion so their `hashCode()` never shifts to a different bucket.

Next, `Collections` gives you utility methods (`sort`, `reverse`, `unmodifiableList`) for working with lists and collections.

## Practice

1. You insert `"api-v1" -> 10`, `"api-v2" -> 20`, and `"api-v1" -> 35` into a `HashMap`. What are `get("api-v1")` and `size()`?

:::answer
`get("api-v1")` returns `35` (the third `put` overwrote `10`), and `size()` is `2` (`"api-v1"` and `"api-v2"`).
:::

## Interview Q&A

:::qa
How does HashMap work internally in Java 8+?
---
`HashMap` stores entries in an array of buckets. `key.hashCode()` (mixed via a spread function) picks the bucket index. When multiple keys collide in the same bucket, `HashMap` compares them with `equals()`. If a bucket's chain exceeds 8 entries (and array capacity is at least 64), it converts into a balanced red-black tree for O(log n) worst-case lookup instead of O(n).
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
