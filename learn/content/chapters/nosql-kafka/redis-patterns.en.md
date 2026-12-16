---
title: "Cache, lock, and rate"
slug: redis-patterns
section: nosql-kafka
description: "Cache-aside misses the first time, a lock tells the second request busy, and a rate stops after 2. No Redis process is running."
tags: ["redis", "cache-aside", "lock", "rate-limit"]
code: java
template: concept
---

## Why it matters

If you read the menu from the store on every request, the store starts to hurt. If two people take one seat together, the booking is created twice. If one user sends a third request, the limit means nothing. Three helpers show up every day, and none of them is the business row. An interviewer asks for the miss, the owner, and the burst of a fixed window. Where you'll see this in a real job, a screen reads from a cache, a seat takes one owner lock, and a pay route keeps its own count.

## Definition

Cache-aside, a lock, and a rate limit are three patterns. Cache-aside means the app looks at the cache first, reads the store on a miss, and fills the cache. A lock means one owner of one key, and the second request is busy. A rate limit means how many requests are allowed in one window. The English names are cache-aside, lock, and fixed window.

A small example: `menu:1` is a `miss` the first time and fills `idli`. The second time is a `hit`. On `seat:A1`, `req-2` hears busy. The third hit is `rate limited`.

## How it works

### Cache first, then the store

In cache-aside the cache itself does not know the store. The application does. That is why the name is aside, the app beside the cache. An LRU get only looked inside and did not insert on a miss. Here a miss fills from the store. LRU decides who leaves. Cache-aside decides what happens on a miss. One class can hold both. Understand them apart first. The first line is `miss menu:1 fill=idli`. The second call is a hit because the first one filled the cache. The store was not read again. That is the benefit.

The cost is that the store can change and the cache can show the old value. Stale means an old truth. A TTL or a delete of the cache on update stops this. This program has no TTL and the store does not change. The hit is always `idli`. How long stale is acceptable is a product decision. There is no number here.

If you write the cache and forget the store, a restart loses the data. Write the store first, then delete the cache key, so the next read fills from the store. Two writers can store two values if you update the cache yourself. This program only reads. Write-through, where the cache itself writes the store, is a different pattern and is not shown here.

A stampede is many requests missing together and all hitting the store. One reader should touch the store. The rest should wait. We have one thread, so that code is not here.

### The lock value is the owner

A lock is a key whose value is the owner. On `seat:A1`, `req-1` is ok the first time. The second time the key exists, so busy. Unlock deletes the key only when the owner is `req-1`. Someone else unlocking is denied. This stops the seat-booking race inside one process. Across two machines this map is not enough, because the other machine has another map. Shared Redis becomes the lock when everyone looks at the same key. Here there is one map.

A lock needs a TTL when the owner crashes and never unlocks. Without a TTL the seat stays busy forever. TTL is not in this program, because of the clock. After expiry a second owner can take it, even if the first is still working. That is a second risk. Keep the TTL short and keep the work safe to run twice. The same work twice being safe is called idempotent.

A wrong unlock is a `DEL` that does not look at the owner. The first lock expired, a second owner arrived, and the old process deletes the new lock. The value should be the owner and the delete should compare. In Redis that compare is a Lua script or an atomic command. Our one thread has no middle, and the compare is still there so the rule shows. `synchronized` stays inside one process. This is a model of a distributed lock, not a distributed system. Two JVMs did not run.

### A fixed window counts to 2

A fixed window is a count that starts at zero and grows up to the limit. The limit is 2. The lines are `allowed 1/2`, `allowed 2/2`, then `rate limited`, and the count stops. There is no clock here. A real window of one second or one minute would reset the count. This print is only the count.

A burst sits on the edge. Two requests at the end of one window and two at the start of the next can pass even when the limit is 2, so four get through. A sliding window keeps each request time and reduces that burst. We did not write sliding.

Build the rate key on purpose. `user:7` is different from `user:8`, or one user limits another. Our demo is one counter, with no user id. A format such as `rate:user:7:pay` can also hold the minute, so a reset is a new key. A 429, a queue, or a drop is a separate decision. Our print says `rate limited`, not an HTTP status. Retry seconds need a clock, and this program has none.

| | Cache-aside | Lock | Fixed window |
| --- | --- | --- | --- |
| What it is | On a miss, fill from the store | One key, one owner | One count, up to a limit |
| Syntax | `miss` then `hit menu:1=idli` | `lock ok` then `lock busy` | `allowed 1/2` then `rate limited` |
| When to use | The same read, again and again | One seat, one owner | A count of one user's requests |
| Speed or memory | The second read does not touch the store | One map, not many machines | Only the count, not the time |
| Common pitfall | A stale value, the cache is not the source | `DEL` without the owner | Four requests at the edge |

Which one should you pick? For a fast repeated read, pick cache-aside and keep the store as the source. For one shared seat, pick a lock whose value is the owner. For a count inside one window, pick a fixed window, and say the burst cost.

Remember three results: `menu:1` miss then hit, `seat:A1` ok then busy then unlock, and allowed twice then limited. Behind them is one Java map, not Redis across many servers. The cache is a copy and the store is the source of truth. A lock is not the booking row. A rate is not the payment row. 2 is a study limit.

## Example

The first read will touch the store. Will the second line be a hit or another miss? Guess.

```java CacheAsideDemo.java run
public class CacheAsideDemo {
    public static void main(String[] args) {
        // concept-model: cache-aside. Miss reads the store, then fills the cache.
        java.util.Map<String, String> cache = new java.util.HashMap<>();
        java.util.Map<String, String> store = new java.util.HashMap<>();
        store.put("menu:1", "idli");
        System.out.println(read(cache, store, "menu:1"));
        System.out.println(read(cache, store, "menu:1"));
    }

    static String read(java.util.Map<String, String> cache, java.util.Map<String, String> store, String key) {
        if (cache.containsKey(key)) return "hit " + key + "=" + cache.get(key);
        String value = store.get(key);
        cache.put(key, value);
        return "miss " + key + " fill=" + value;
    }
}
```

Is the second line a `hit` or a `miss`? Guess.
**Expected output**

```output
miss menu:1 fill=idli
hit menu:1=idli
```

The first call does not find the key in the cache, reads `idli` from the store, and fills the cache. The second call brings `idli` from the cache. The store is not touched again. The cache itself did not go to the store. The app did.

The lock goes to `req-1` first. Will `req-2` hear ok or busy? Guess.

```java RateLimitDemo.java run
public class RateLimitDemo {
    public static void main(String[] args) {
        // concept-model: a lock key, then a fixed window of 2 allows. No Redis server.
        java.util.Map<String, String> keys = new java.util.LinkedHashMap<>();
        System.out.println(lock(keys, "seat:A1", "req-1"));
        System.out.println(lock(keys, "seat:A1", "req-2"));
        System.out.println(unlock(keys, "seat:A1", "req-1"));
        int used = 0;
        used = hit(used, 2);
        used = hit(used, 2);
        hit(used, 2);
    }

    static String lock(java.util.Map<String, String> keys, String key, String owner) {
        if (keys.containsKey(key)) return "lock busy " + key;
        keys.put(key, owner);
        return "lock ok " + key + " owner=" + owner;
    }

    static String unlock(java.util.Map<String, String> keys, String key, String owner) {
        if (!owner.equals(keys.get(key))) return "unlock denied";
        keys.remove(key);
        return "unlock " + key;
    }

    static int hit(int used, int limit) {
        if (used >= limit) {
            System.out.println("rate limited");
            return used;
        }
        used += 1;
        System.out.println("allowed " + used + "/" + limit);
        return used;
    }
}
```

Will the third rate line be allowed or limited? Guess.
**Expected output**

```output
lock ok seat:A1 owner=req-1
lock busy seat:A1
unlock seat:A1
allowed 1/2
allowed 2/2
rate limited
```

`req-1` becomes the owner. `req-2` finds the key already there, so busy. Unlock is only `req-1`, with a compare. Then the count is 1, then 2, then it stops. The time window was not simulated. No Redis process ran.

Try it yourself. Let `req-2` unlock while the owner is `req-1`. What will print?

:::answer
It will print `unlock denied`. The value is the owner, not an empty flag. A `DEL` without the compare can drop the other lock after expiry. This demo does not print that wrong-owner call, but the method returns that same string.
:::

## Common mistakes

- Making the cache the source of truth. On restart the copy can be empty, and the store is the real data.
- Keeping the lock value as only `1`. A `DEL` without the owner drops the other lock.
- Forgetting the TTL. A crashed owner leaves the seat busy forever.
- Putting one rate key on every user, so one user stops another.
- Hiding the burst at the edge of a fixed window. Four requests can pass even when the limit is 2.

## Summary

- **Cache-aside.** The first read misses and fills `idli`. The second read is a hit and does not touch the store.
- **Stale.** If the store changes and the cache is not removed, the old truth shows. This program has no TTL.
- **Lock.** `req-1` is the owner, `req-2` is busy, and unlock compares before it deletes.
- **Rate.** After two allows the third line is `rate limited`. This is the count, not a clock.
- **Helpers.** The cache, the lock, and the rate are not the business row. The store, the booking, and the payment live somewhere else.

The next chapter is A topic is a log, where a read does not delete the message and the offset starts at 0.

## Practice

1. What do the two calls for `menu:1` print?

:::answer
The first is `miss menu:1 fill=idli`. The second is `hit menu:1=idli`. The store is read only on a miss. The app fills the cache. Stale happens when the store changes and the cache is not removed. TTL is not in this program.
:::

2. What is the third request at rate 2, and what is the second lock line?

:::answer
The third request is `rate limited`. The count stops at 2. The second lock line is `lock busy seat:A1`. Only `req-1` can unlock. The time window was not simulated. A burst can happen at the edge of a fixed window.
:::

## Interview Q&A

:::qa
What is the flow of cache-aside?
---
The app looks at the cache first. On a miss it reads the store and puts the value in the cache. The second time is a hit and the store is not touched. The cache itself does not know the store. The benefit is a fast read. The cost is a stale value when the store changes and the cache is not removed. This program has no TTL and the store does not change, so the hit is always idli.
:::

:::qa
Why should the lock value not be only 1?
---
The owner's name should be the value. Without an owner, `DEL` can drop someone else's lock after expiry. Delete with a compare. A TTL is needed so a crashed owner does not leave the seat busy forever. This code is one map, not many machines. Two JVMs did not run.
:::

:::qa
What is the burst of a fixed window?
---
Two at the last moment of a window and two at the first moment of the next can pass even when the limit is 2, so four get through. That is a known cost. A sliding window keeps the time of each request and reduces this burst. We only showed the count, not the time. 2 is a study limit.
:::

:::qa
Why is this not shared Redis?
---
It is one Java map. Another machine does not see it. The shape is a distributed lock. Two processes did not run. The comment says `concept-model`. A sliding window, a TTL, and HTTP 429 are not in the code. The cache is a copy and the store is the source. The business row is not in these helpers.
:::
