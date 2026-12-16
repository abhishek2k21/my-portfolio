---
title: "LRU cache"
slug: lru-cache
section: lld
description: "At capacity 2, get makes key 1 recent, so put 3 evicts key 2. A miss does not insert a new key."
tags: ["lru", "cache", "evict"]
code: java
template: concept
---

## Why it matters

A cache that drops an arbitrary key will drop the key the caller just read. Least recently used means a get is also a use, not only a put. The order is the design, and the map remembers that order. An interviewer asks which key leaves after a get. Where you'll see this in a real job: a full cache removes the oldest key, and a missing get does not grow the box.

## Definition

An LRU cache is a fixed-capacity box that drops the least recently used key. The English term is least recently used. A `get` that finds a key moves it to the recent end. A `get` that does not find a key says `miss` and does not insert.

Tiny example: at capacity `2`, `put 1`, `put 2`, `get 1`, then `put 3` drops key `2`. At capacity `1`, `get 9` is `miss` and the size stays `0`.

## How it works

### Access order treats get as a use

`RecentBox` builds a `LinkedHashMap`: `new LinkedHashMap<>(16, 0.75f, true)`. The first number is the starting capacity, not the size limit. `0.75f` is the load factor, for when the map grows. The third argument `true` is access order. The default `false` is insertion order. In access order, `get` and `put` move the entry to the end. The end is most recent. The first key in iteration is least recent.

`put` calls `map.put` first. When the size is less than or equal to `cap`, the return is `"put "` plus the key. When the size is greater, `keySet().iterator().next()` is the eldest key. `remove` drops it. The return is `"put "` plus the key plus `" evict "` plus the eldest. The new key was just put, so it is at the end, not the eldest. The check is after put so the new key enters first and the old one leaves. If you evict first, you can drop the key you were about to refresh.

Capacity is `2`. `put(1, "A")` makes size `1`. `put(2, "B")` makes size `2`. The order is `1` then `2`. `get(1)` returns `A` and moves key `1` to the end. The order is now `2` then `1`. `put(3, "C")` makes size `3`, which is greater than `2`. The eldest is `2`. The line is `put 3 evict 2`. `get(2)` is `miss`. `get(3)` is `C`.

If the third argument were `false`, `get(1)` would not change the order. The order would stay `1` then `2`. `put 3` would drop key `1`, the key that was just read. The sample drops key `2`. That is the proof that get counts as use. Insertion order is not LRU.

### A miss does not insert

`get` calls `map.get`. When the value is `null`, it returns `"miss"`. There is no `put` on that branch. The values in this sample are `A` through `E`, not `null`, so `null` means missing, not a stored null. `LruMiss` has capacity `1`. `get(9)` on an empty map is `miss`. The size stays `0`. A typo key does not fill the box.

`put(4, "D")` makes size `1`, equal to the cap, so there is no evict. `put(5, "E")` makes size `2`. The eldest is `4`. The line is `put 5 evict 4`. `get(4)` is `miss`. `get(5)` is `E`. Capacity `1` means one key stays alive in the box. The new key removes the old one, even if nobody called get on the old one.

The library has a hook named `removeEldestEntry` that drops the eldest when it returns true. This file does not override it. `put` takes `oldest` itself so the return string can contain the evicted number. The hook gives a boolean, not the printed key. This chapter needs that number on the line.

### An update does not grow the size

A `put` of a key that is already present changes the value and, in access order, moves it to the end. The size does not grow. Evict runs only when the size passes `cap`. The sample inserts only new keys, so every extra put is one eviction. In an interview, say the difference: a new key drops an old one from a full box. A second `put` of an old key only makes it recent.

`16` and `0.75f` are not the LRU rule. They are the map's growth numbers. The rule is the `cap` field, which is `2` or `1`. An inner capacity of `16` does not mean the box keeps `16` keys. `put` checks the size itself.

| | Access order | Insertion order |
| --- | --- | --- |
| What it is | `get` moves the key to the recent end | `get` does not change the order |
| Syntax | `LinkedHashMap<>(16, 0.75f, true)` | `new LinkedHashMap<>()` by default |
| When to use | A key that was read should survive | You only want insertion order |
| Speed or memory | `get` is expected constant time, plus one relink | `get` does not relink |
| Common pitfall | Thinking only `put` counts as use | A hot key is evicted because it was inserted first |

Pick access order for LRU, because `get(1)` saves key `1` and `put 3` drops key `2`. Insertion order drops that hot key instead.

## Example

Capacity `2`. `put 1`, `put 2`, `get 1`, `put 3`. Which key leaves? Guess the lines before the output.

```java LruTrace.java run
class RecentBox {
    private final int cap;
    private final java.util.LinkedHashMap<Integer, String> map;

    RecentBox(int cap) {
        this.cap = cap;
        this.map = new java.util.LinkedHashMap<>(16, 0.75f, true);
    }

    String get(int key) {
        String value = map.get(key);
        if (value == null) {
            return "miss";
        }
        return value;
    }

    String put(int key, String value) {
        map.put(key, value);
        if (map.size() <= cap) {
            return "put " + key;
        }
        Integer oldest = map.keySet().iterator().next();
        map.remove(oldest);
        return "put " + key + " evict " + oldest;
    }
}

public class LruTrace {
    public static void main(String[] args) {
        // Capacity 2. get(1) makes key 1 recent, so put(3) evicts key 2.
        RecentBox cache = new RecentBox(2);
        System.out.println(cache.put(1, "A"));
        System.out.println(cache.put(2, "B"));
        System.out.println("get 1 " + cache.get(1));
        System.out.println(cache.put(3, "C"));
        System.out.println("get 2 " + cache.get(2));
        System.out.println("get 3 " + cache.get(3));
    }
}
```

**Expected output**

```output
put 1
put 2
get 1 A
put 3 evict 2
get 2 miss
get 3 C
```

`get 1` is the value `A`, and key `1` became recent. The eldest is now `2`. `put 3` drops it. `get 2` is `miss`, because the key is gone. `get 3` is `C`. Key `1` was not evicted in this run.

Now capacity `1`. A missing get first, then two puts. Guess the lines before the output.

```java LruMiss.java run
class TinyRecent {
    private final int cap;
    private final java.util.LinkedHashMap<Integer, String> map;

    TinyRecent(int cap) {
        this.cap = cap;
        this.map = new java.util.LinkedHashMap<>(16, 0.75f, true);
    }

    String get(int key) {
        String value = map.get(key);
        if (value == null) {
            return "miss";
        }
        return value;
    }

    String put(int key, String value) {
        map.put(key, value);
        if (map.size() <= cap) {
            return "put " + key;
        }
        Integer oldest = map.keySet().iterator().next();
        map.remove(oldest);
        return "put " + key + " evict " + oldest;
    }
}

public class LruMiss {
    public static void main(String[] args) {
        // A miss does not insert. Capacity 1 evicts the older key on the next put.
        TinyRecent cache = new TinyRecent(1);
        System.out.println("get 9 " + cache.get(9));
        System.out.println(cache.put(4, "D"));
        System.out.println(cache.put(5, "E"));
        System.out.println("get 4 " + cache.get(4));
        System.out.println("get 5 " + cache.get(5));
    }
}
```

**Expected output**

```output
get 9 miss
put 4
put 5 evict 4
get 4 miss
get 5 E
```

`get 9` does not call `put`. The size stays `0`. `put 4` fills the box. `put 5` makes size `2` and drops `4`. `get 4` is `miss`. `get 5` is `E`. In one slot the new key removes the old one.

Try it yourself. At capacity `2`, `put 1`, `put 2`, then `put 3` with no `get`. Which key is evicted?

:::answer
Key `1`. There was no `get`, so the order is the insert order: `1` then `2`. `put 3` drops the eldest, key `1`. In the sample, `get 1` is why key `2` leaves. Without that get there is no hot key, and the first key goes.
:::

## Common mistakes

- Leaving access order `false`, so the first inserted key still leaves after a `get`.
- Inserting a key on a `get` miss. `get 9` leaves the size at `0`.
- Treating `16` as the capacity. The limit is `cap`, which is `2` or `1`.
- Evicting the eldest before put, so the key you are refreshing can be the one that leaves.
- Failing to keep a `null` value apart from a miss. The values in this sample are `A` through `E`, not `null`.

## Summary

- **Access order.** The third argument of `LinkedHashMap` is `true`. `get` moves the key to the recent end.
- **Capacity 2.** After `get 1`, `put 3` drops key `2`. `get 2` is `miss`. `get 3` is `C`.
- **Miss.** `get 9` does not insert. The size stays `0` until a `put`.
- **Capacity 1.** `put 5` drops key `4`. `get 4` is `miss`. `get 5` is `E`.
- **Eldest.** After put, when the size is past `cap`, the first key from the iterator is removed.

The next chapter is Snake and ladder, where a square either jumps or stays where it is.

## Practice

1. At capacity `2` the calls are `put 1`, `get 1`, `put 2`, `put 3`. Which key does `put 3` evict?

:::answer
Key `1`. After `put 1`, `get 1` makes it recent, then `put 2` brings key `2` to the end. The order is `1` then `2`. `put 3` drops the eldest, key `1`. The sample order was different: there `get 1` came after `put 2`, so key `2` left. The order is the order of the calls.
:::

2. If `get` called `put` on a missing key, what would the size be after `get 9`, and what does this file do?

:::answer
If a miss inserted, the size would become `1` and key `9` would enter the box without a decided value. This `get` returns `"miss"` and does not call `map.put`. The size stays `0`. `put 4` is the first real entry. A typo key does not fill the cache.
:::

## Interview Q&A

:::qa
Why does put 3 evict key 2 and not key 1?
---
The map is built with access order `true`. After `put 1` and `put 2` the eldest is `1`. `get(1)` returns `A` and moves key `1` to the recent end, so the order is `2` then `1`. `put(3, "C")` makes the size `3`, and `iterator().next()` is `2`. The line is `put 3 evict 2`. If access order were false, that get would not move key `1`, and key `1` would be the one evicted.
:::

:::qa
Why does a miss not insert?
---
`get` returns `"miss"` when `map.get` is `null`. There is no `put` on that branch. `get 9` on an empty box leaves the size at `0`. A typo key must not fill the cache. `put 4` is the first entry. The values in this sample are letters, not `null`, so a null from the map means the key is absent.
:::

:::qa
What is 16 doing in the constructor if the capacity is 2?
---
`16` is the map's starting inner capacity, and `0.75f` is the load factor for growth. Neither number is the LRU limit. The limit is the `cap` field. `put` checks `map.size()` against `cap` and removes the eldest when the size is greater. An inner capacity of `16` does not keep sixteen keys. The box in the first file keeps two.
:::

:::qa
Why remove the eldest inside put instead of only using removeEldestEntry?
---
`removeEldestEntry` returns a boolean and the library deletes the eldest. This `put` needs the key number in the string `"evict "` plus that number. Reading `iterator().next()` into `oldest`, then `remove`, makes that number available. The new key was just put, so it sits at the recent end and is not the one removed. The check runs after `put`, when the size can be `cap + 1`.
:::
