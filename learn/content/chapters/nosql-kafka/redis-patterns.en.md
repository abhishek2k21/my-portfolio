---
title: "Cache, lock, and rate"
slug: redis-patterns
section: nosql-kafka
description: "Cache-aside misses the first time, a lock tells the second request busy, and a rate stops after 2."
tags: [redis, cache-aside, lock, rate-limit]
---

## Introduction

After Redis types, three patterns show up every day. Cache-aside means the app looks at the cache first, reads the store on a miss, and fills the cache. A lock means one owner of one key, and the second request is busy. A rate limit means how many requests are allowed in one window. Here the window is 2. This code is not a gateway from Razorpay. Both programs are concept models. A Redis server is not running.

The first program misses menu:1 the first time and fills idli from the store. The second time is hit menu:1=idli. The second program takes a lock on seat:A1 for req-1, req-2 hears busy, then unlock. After that, allowed 1/2, allowed 2/2, and rate limited. It is a fixed window, not a sliding window. It is one process map, not a shared Redis across machines. Say this limit first.

## 1. Cache-aside

:::company
name: Razorpay
url: https://razorpay.com
hi: Razorpay ki public site https://razorpay.com/ payment links aur orders ka public description deti hai. Is chapter ke numbers lesson values hain, Razorpay ka private data nahi.
en: Razorpay's public site at https://razorpay.com/ describes payment links and orders a business can create. The numbers in this chapter are lesson values, not private data from Razorpay.
:::

:::steps
title: Cache-aside
subtitle: Like Razorpay showing menu:1 becoming a hit after a miss
nodes: Look | Miss | Fill
captions: cache | store | put
pill: ok | focus
step: 1. Look | Look searches the cache for the key. | focus: 0
step: 2. Miss | On a miss, idli comes from the store. | focus: 1
step: 3. Fill | Fill puts that value into the cache. | focus: 2
:::

### 1.1 Cache first, then the store

:::steps
title: Cache first, then the store
subtitle: Like Razorpay and Cache first, then the store
nodes: Look | Miss | Fill
captions: cache | store | put
pill: ok | focus
step: 1. Look | Look searches the cache for the key. | focus: 0
step: 2. Miss | On a miss, idli comes from the store. | focus: 1
step: 3. Fill | Fill puts that value into the cache. | focus: 2
:::

In cache-aside the cache itself does not know the store. The application does. That is why the name is aside, the app beside the cache. The LRU chapter's get only looked inside and did not insert on a miss. Here a miss fills from the store. They differ. LRU decides who leaves. Cache-aside decides what happens on a miss. One class can hold both. Understand them apart first. The first print line is miss menu:1 fill=idli.

The second call is a hit because the first one filled the cache. The store was not read again. That is the benefit. The cost is that the store can change and the cache can show the old value. A TTL or a delete of the cache on update stops this. This program has no TTL and the store does not change. The hit is always idli. In an interview, say: aside reads fast and can be stale. Stale means an old truth. How long stale is acceptable is a product decision. There is no number here.

The first read misses and fills idli. The second read is a hit.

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

**Expected output**

```output
miss menu:1 fill=idli
hit menu:1=idli
```

### 1.2 Write is not cache-aside

:::steps
title: Write is not cache-aside
subtitle: Like Razorpay and Write is not cache-aside
nodes: Read | Write | Delete
captions: fill | store first | drop key
pill: ok | focus
step: 1. Read | A read fills aside on a miss. | focus: 0
step: 2. Write | A write should hit the store first. | focus: 1
step: 3. Delete | Delete the cache key so the next read brings the new truth. | focus: 2
:::

If you write the cache and forget the store, a restart loses the data. The cache-aside rule for a write is the opposite of a read: store first, then delete the cache key, or update the cache after the store. Delete is safe because the next read will fill from the store. If you update the cache yourself, two writers can write two values. There is no write in this program. Only a read. Say this limit. Write-through is a different pattern where the cache itself writes the store. We are not showing that.

A stampede happens when many requests miss together and all go to the store. A lock or a single flight stops it. We have one thread, so a stampede will not show. Remember the name. When there is load, only one reader should touch the store on a miss. The rest should wait. This connects to the lock in the next section, on the menu key. There is no code yet.

## 2. Lock

:::company
name: Razorpay
url: https://razorpay.com
hi: Razorpay ki public site https://razorpay.com/ payment links aur orders ka public description deti hai. Is chapter ke numbers lesson values hain, Razorpay ka private data nahi.
en: Razorpay's public site at https://razorpay.com/ describes payment links and orders a business can create. The numbers in this chapter are lesson values, not private data from Razorpay.
:::

:::steps
title: Lock
subtitle: Like Razorpay showing seat:A1 given to one owner
nodes: First | Second | Free
captions: req-1 | busy | unlock
pill: ok | focus
step: 1. First | First, req-1 takes the lock. | focus: 0
step: 2. Second | Second, req-2 hears busy. | focus: 1
step: 3. Free | Free unlocks only when the owner matches. | focus: 2
:::

### 2.1 One owner

:::steps
title: One owner
subtitle: Like Razorpay and One owner
nodes: First | Second | Free
captions: req-1 | busy | unlock
pill: ok | focus
step: 1. First | First, req-1 takes the lock. | focus: 0
step: 2. Second | Second, req-2 hears busy. | focus: 1
step: 3. Free | Free unlocks only when the owner matches. | focus: 2
:::

A lock is a key whose value is the owner. On seat:A1, req-1 is ok the first time. The second time the key exists, so busy. Unlock deletes the key only when the owner is req-1. Someone else unlocking is denied, in our code. The print is lock ok, lock busy, unlock. This stops the seat-booking race inside one process. Across two machines this map is not enough, because the other machine has another map. Shared Redis becomes the lock when everyone looks at the same key. Here there is one map. Say that.

A lock needs a TTL when the owner crashes and never unlocks. Without a TTL the seat stays busy forever. TTL is not in this program, because of the clock. In an interview, say: the lock key should expire. After expiry a second owner can take it, even if the first is still working. That is a second risk. Keep the TTL short and the work idempotent, so a second run does no harm. Idempotent means the same work twice is safe. A later payment section will touch this.

### 2.2 Compare and delete

:::steps
title: Compare and delete
subtitle: Like Razorpay and Compare and delete
nodes: Check | Owner | Deny
captions: same | req-1 | other
pill: ok | focus
step: 1. Check | Check reads the owner before unlock. | focus: 0
step: 2. Owner | Delete the key only when the owner matches. | focus: 1
step: 3. Deny | Deny when someone else tries to delete. | focus: 2
:::

A wrong unlock happens when you DEL without looking at the owner. The first lock expired, a second owner arrived, and the first process wakes and DELs, dropping the second lock. So the value should be the owner and the delete should compare. Our unlock does this. In Redis this is a Lua script or an atomic command so nobody runs in the middle. In our one thread there is no middle. The compare is still there so the rule shows. Atomic means together, with no middle state visible outside.

Do not mix a business lock and a thread lock. synchronized stays inside one process. A Redis lock is for many processes. Here we show the shape of a Redis lock with one map. There are not many processes. Say the name: this is a model of a distributed lock, not a distributed system. Two JVMs did not run. One class ran. In an interview, draw two boxes only when you are really talking about two processes.

## 3. Rate limit

:::company
name: Razorpay
url: https://razorpay.com
hi: Razorpay ki public site https://razorpay.com/ payment links aur orders ka public description deti hai. Is chapter ke numbers lesson values hain, Razorpay ka private data nahi.
en: Razorpay's public site at https://razorpay.com/ describes payment links and orders a business can create. The numbers in this chapter are lesson values, not private data from Razorpay.
:::

:::steps
title: Rate limit
subtitle: Like Razorpay showing a third request stopped after two allows
nodes: One | Two | Stop
captions: 1/2 | 2/2 | limited
pill: ok | focus
step: 1. One | One, the first request is allowed. | focus: 0
step: 2. Two | Two, the second is allowed too. | focus: 1
step: 3. Stop | Stop, the third is rate limited. | focus: 2
:::

### 3.1 A fixed window of 2

:::steps
title: A fixed window of 2
subtitle: Like Razorpay and A fixed window of 2
nodes: One | Two | Stop
captions: 1/2 | 2/2 | limited
pill: ok | focus
step: 1. One | One, the first request is allowed. | focus: 0
step: 2. Two | Two, the second is allowed too. | focus: 1
step: 3. Stop | Stop, the third is rate limited. | focus: 2
:::

A fixed window is a count that is zero at the start of the window and grows up to the limit. The limit is 2. The first hit is allowed 1/2, the second is allowed 2/2, and the third is rate limited and the count does not grow. That is the print, after the lock. The window's time is not in this program. We only show the count. A real window is one second or one minute and then the count resets. There is no clock here. Say: this is the count, not a simulation of the time window.

A burst sits on the edge of a window. Two requests in the last millisecond of a window and two in the first millisecond of the next can pass even when the limit is 2, so four get through. That is a known cost of a fixed window. A sliding window reduces it by keeping the time of each request. We did not write sliding. Say the name and say the cost. Do not only say allowed 2. We are not writing their limit number. Our 2 is for study.

The lock goes to req-1 first and req-2 is busy. Then the third request stops after a rate of 2.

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

**Expected output**

```output
lock ok seat:A1 owner=req-1
lock busy seat:A1
unlock seat:A1
allowed 1/2
allowed 2/2
rate limited
```

### 3.2 Which key

:::steps
title: Which key
subtitle: Like Razorpay and Which key
nodes: User | Route | Share
captions: who | what | one counter
pill: ok | focus
step: 1. User | A different user means a different counter. | focus: 0
step: 2. Route | A different route means a different counter, if the rule differs. | focus: 1
step: 3. Share | Share one counter when one limit covers everyone. | focus: 2
:::

Build the rate key on purpose. user:7 is different from user:8. Otherwise one user limits another. The routes /pay and /menu can differ if their limits differ. Our demo is one counter, with no user id. It is small. In an interview, say the key format: rate:user:7:pay. A window id can also sit in the key, such as the minute number, so a reset is a new key. The old key disappears by TTL. TTL is a clock again, and it is not in the code.

What to do when the limit is crossed is a separate decision. A response like 429, or a queue, or a drop. Our print says rate limited. It is not an HTTP status. If the client needs a retry time, you need the seconds left in the window. That does not come out without a clock. So we only give the word. The algorithm is a fixed window. The behavior, what the client should do, belongs to the product. Do not stir both into one function.

## 4. Three patterns, one process

:::company
name: Razorpay
url: https://razorpay.com
hi: Razorpay ki public site https://razorpay.com/ payment links aur orders ka public description deti hai. Is chapter ke numbers lesson values hain, Razorpay ka private data nahi.
en: Razorpay's public site at https://razorpay.com/ describes payment links and orders a business can create. The numbers in this chapter are lesson values, not private data from Razorpay.
:::

:::steps
title: Three patterns, one process
subtitle: Like Razorpay showing the map not called a cluster
nodes: Aside | Lock | Rate
captions: hit | busy | 2
pill: ok | focus
step: 1. Aside | Aside does not touch the store on the second read. | focus: 0
step: 2. Lock | The lock tells the second owner busy. | focus: 1
step: 3. Rate | The rate stops the third request. | focus: 2
:::

### 4.1 What is true

:::steps
title: What is true
subtitle: Like Razorpay and What is true
nodes: Aside | Lock | Rate
captions: hit | busy | 2
pill: ok | focus
step: 1. Aside | Aside does not touch the store on the second read. | focus: 0
step: 2. Lock | The lock tells the second owner busy. | focus: 1
step: 3. Rate | The rate stops the third request. | focus: 2
:::

Remember three results. menu:1 miss then hit. seat:A1 ok then busy then unlock. allowed twice then limited. Behind them is one Java map. Not Redis across many servers. No stampede code. No sliding window code. No TTL code. Do not turn these names into a lie. Say the name and say what is in the code. That is what an interviewer wants.

Do not make the cache the source of truth. The store is the source. The cache is a copy. A lock is not the source of a booking. It is mutual exclusion. A rate is not the source of a payment. It is a count. All three are helpers. The business row lives somewhere else. We are not writing their traffic number. 2 is a study limit.

### 4.2 Next is a log

:::steps
title: Next is a log
subtitle: Like Razorpay and Next is a log
nodes: Topic | Keep | Go
captions: append | three | kafka
pill: ok | focus
step: 1. Topic | A topic in the next chapter is a list that only grows forward. | focus: 0
step: 2. Keep | Keep the three pattern numbers in mind. | focus: 1
step: 3. Go | Go with the shapes even without a Redis server. | focus: 2
:::

Redis patterns end here. Cache-aside is a read. A lock is one owner. A rate is a count. The next part is Kafka, which is a log, not a cache. A topic is append-only. A Redis list pops. A topic does not pop for consumers in that same way. That difference opens in the next chapter. Do not call a pop or a hit a topic here.

If you only need the latest value of one key, Redis is enough. If you need to read every old event again, you need a log. Choosing comes later. For now: the three patterns are correct inside one process. They are not proof of a cluster. The concept-model comment is in both files.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: Cache-aside misses once, fills idli, and the next read is a hit. | The store is not read twice.
line: The second lock request is busy. Only the owner unlocks. | seat:A1.
line: After two allows, the third request is rate limited. | Fixed window of 2.
line: A fixed window can let a burst through at the boundary. | Not a sliding window.
line: The cache is a copy. The store is the source of truth. | Write the store first.
line: This is one process map. It is not a Redis cluster. | Concept model.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Cache-aside.** In cache-aside the cache itself does not know the store. The application does. That is why the name is aside, the app beside the cache. The LRU chapter's get only looked inside and did not insert on a miss. Here a miss fills from the store. They differ. LRU decides who leaves. Cache-aside decides what happens on a miss. One class can hold both. Understand them apart first. The first print line is miss menu:1 fill=idli.
- **2. Lock.** A lock is a key whose value is the owner. On seat:A1, req-1 is ok the first time. The second time the key exists, so busy. Unlock deletes the key only when the owner is req-1. Someone else unlocking is denied, in our code. The print is lock ok, lock busy, unlock. This stops the seat-booking race inside one process. Across two machines this map is not enough, because the other machine has another map. Shared Redis becomes the lock when everyone looks at the same key. Here there is one map. Say that.
- **3. Rate limit.** A fixed window is a count that is zero at the start of the window and grows up to the limit. The limit is 2. The first hit is allowed 1/2, the second is allowed 2/2, and the third is rate limited and the count does not grow. That is the print, after the lock. The window's time is not in this program. We only show the count. A real window is one second or one minute and then the count resets. There is no clock here. Say: this is the count, not a simulation of the time window.
- **4. Three patterns, one process.** Remember three results. menu:1 miss then hit. seat:A1 ok then busy then unlock. allowed twice then limited. Behind them is one Java map. Not Redis across many servers. No stampede code. No sliding window code. No TTL code. Do not turn these names into a lie. Say the name and say what is in the code. That is what an interviewer wants.

## Practice Questions

1. What do the two calls for menu:1 print?

:::answer
**Answer:** The first is miss fill=idli. The second is hit menu:1=idli.

1. The store is read only on a miss.
2. The app fills the cache. The cache does not fill itself.
3. Stale happens when the store changes and the cache is not removed.

**Edges:** TTL is not in this program.
:::

2. What does the second lock request hear?

:::answer
**Answer:** lock busy seat:A1. Only req-1 can unlock.

1. The first line is lock ok owner=req-1.
2. The value is the owner, not an empty flag.
3. There is one map, not two machines.

**Edges:** Without a TTL a crashed owner leaves the seat busy.
:::

3. What is the third request at rate 2?

:::answer
**Answer:** rate limited. The count stops at 2.

1. The first is allowed 1/2.
2. The second is allowed 2/2.
3. The time window was not simulated.

**Edges:** A burst can happen at the edge of a fixed window.
:::

4. How are cache-aside and LRU different?

:::answer
**Answer:** LRU is who leaves. Aside is fill from the store on a miss.

1. The LRU get did not insert.
2. Here the first read inserts.
3. One class can be both. Apart first.

**Edges:** Write the store first. The cache is not the source.
:::

5. Why is unlock without the owner harmful?

:::answer
**Answer:** After expiry a second owner can arrive. An old DEL will drop that lock.

1. The value should be the owner.
2. Delete should compare.
3. The rule is shown even on one thread.

**Edges:** This is not a distributed system. It is one class.
:::

6. Why is 429 not in this print?

:::answer
**Answer:** The print says rate limited. An HTTP status is a product decision.

1. Retry seconds need a clock.
2. The algorithm and the client behavior are separate.
3. The limit 2 is for study.

**Edges:** User keys should differ so one does not stop another.
:::

## Assignment

Write cache-aside: the store has menu:1 = idli. The first read misses and fills, the second hits. Then a lock map: the first owner is ok, the second is busy, and the wrong owner unlock is denied. After a rate count of 2, the third line is rate limited. In a comment, say this is one process, not a sliding window, and not a TTL. Do not open a socket.

## Q&A

:::qa
What is the flow of cache-aside?
---
The app looks at the cache first. On a miss it reads the store and puts the value in the cache. The second time is a hit and the store is not touched. The cache itself does not know the store.

The benefit is a fast read. The cost is a stale value when the store changes and the cache is not removed. A TTL or a delete stops that. This program has no TTL and the store does not change. The hit is always idli.
:::

:::qa
Why should the lock value not be only 1?
---
The owner's name should be the value. Without an owner, DEL can drop someone else's lock after expiry. Delete with a compare.

A TTL is needed so a crashed owner does not leave the seat busy forever. After TTL the second run should be idempotent. This code is one map, not many machines.
:::

:::qa
What is the burst of a fixed window?
---
Two at the last moment of a window and two at the first moment of the next can pass even when the limit is 2, so four get through. That is a known cost.

A sliding window keeps the time of each request and reduces this burst. We only showed the count, not the time. 2 is a study limit, not a company's number.
:::

:::qa
What is a stampede?
---
Many requests miss together and all go to the store. One reader should touch the store and the rest should wait. This program has one thread, so a stampede does not show.

This connects to a lock, on the menu key. There is no code yet. Say the name when the talk is about load. In a one-user demo it stays hidden.
:::

:::qa
Why is the cache not the source of truth?
---
On restart the cache can be empty. The store is the real data. A write should go to the store first. Delete the cache key so the next read brings the new truth.

A lock is not the booking row. A rate is not the payment row. All three are helpers. Keep the business row somewhere else.
:::

:::qa
Why is this not shared Redis?
---
It is one Java map. Another machine does not see it. The shape is a distributed lock. Two processes did not run. The comment says concept-model.

A sliding window, a TTL, and HTTP 429 are not in the code. Say their names and also say there is no clock. A company's traffic number is not here.
:::

