---
title: Redis
slug: redis
section: sql
description: A cache, key-value types, TTL, eviction, RDB, AOF, and cache-aside.
tags: [sql, redis, cache, ttl, eviction]
---

## Introduction

A cache is a fast copy. It lives in RAM. RAM (random access memory) is the fast memory of the process, not the database disk. A read can come from memory instead of disk, so it is fast. The copy can be wrong, because the database changed and the cache still holds the old value. The copy can also be empty, because the key was never stored, it expired, or a restart cleared the memory. A wrong copy is stale. An empty read is a miss. A present value that you accept is a hit.

Redis is an in-memory data structure store. People use it as a cache. Key-value means a name (the key) and the data stored under that name (the value). `menu:1` is a key. The colon is not a folder. It is a naming habit. `dosa` is the string value of that key.

The numbers in this chapter are lesson numbers. They are not a company's private counts. After `SET menu:1 dosa`, `GET` returns dosa. `INCR views` returns 1, then 2. `EXPIRE menu:1 30` gives that key a life of 30 seconds. `TTL` on a missing key is `-2`. `HSET user:1 city Delhi` sets the field city to Delhi. The Java programs print these numbers. They are not a Redis server. This environment has no Redis server requirement for the build. The shell is illustrative and was not executed here. The Java output is what the build checks.

This chapter answers five questions. Why does a cache live in RAM, and why can it be wrong or empty? What do `GET`, `SET`, `INCR`, `EXPIRE`, `TTL`, `LPUSH`, `HSET`, `SADD`, and `ZADD` do on a string, a list, a hash, a set, and a sorted set? What do `TTL` `-1` and `-2` mean, and which eviction policy removes which key when memory is full? Why do RDB and AOF differ after a crash? What does the app itself do in cache-aside, in a stampede, and in invalidation?

## 1. Why a cache is a key-value store

:::company
name: Swiggy
hi: Swiggy yeh khule mein karta hai: customer khana order karta hai, restaurant accept karta hai, aur delivery partner wahi order le jaata hai. Diagram yahi dikhata hai: dish ka naam ek chhoti key par memory mein rakhe.
en: Swiggy stores a dish name under a short key in memory. In public, a customer places a food order, the restaurant accepts it, and a delivery partner carries that order.
:::

:::steps
title: A fast copy
subtitle: Like Swiggy storing dosa under the key menu:1
nodes: app | cache | database
captions: read | RAM | source
pill: ok | can be empty
step: 1. Key | menu:1 names the value | focus: 0
step: 2. Hit or miss | RAM can be wrong or empty | focus: 1
step: 3. Database | The source of truth stays on disk | focus: 2
:::

### 1.1 RAM, key, and value

:::steps
title: RAM, key, and value
subtitle: Like a worked trace of RAM, key, and value
nodes: menu:1 | dosa | SET | RAM
captions: start | check | result | edge
pill: ok | trace
step: 1. menu:1 | The app wants a dish name. | focus: 0
step: 2. dosa | The database on disk is the source of truth. | focus: 1
step: 3. SET | The source of truth is the store you trust when the cache is wrong or empty. | focus: 2
step: 4. RAM | If every read goes to disk, the read is slow. | focus: 3
:::

The app wants a dish name. The database on disk is the source of truth. The source of truth is the store you trust when the cache is wrong or empty. If every read goes to disk, the read is slow. A cache keeps that name in RAM. The key is `menu:1`. The value is `dosa`. The next read can take `dosa` from the cache, for as long as the copy is right.

In a key-value store the key is a unique name. A second `SET` on the same key removes the old value and stores the new one. The value can have several shapes. Redis keeps five common types: string, list, hash, set, and sorted set. A string is text or a counter. A list is an ordered sequence. A hash is a map of small fields inside one key. A set is a group of unique members, with no promise of order. A sorted set keeps members with a numeric score, and the score builds the order. The next section opens the commands on these types.

### 1.2 Empty and wrong

Edge case: on the first read the key is not in the cache. That is a miss. A miss is not an error. The app reads the database. If the database has no row either, the app must not `SET` a guessed value. The lesson database does contain Delhi, so the later program stores Delhi. A guess is not allowed here.

Edge case: the city in the database changes from Delhi to Pune, and the cache still holds Delhi. The read is a hit, and the value is wrong. A hit only means "the key is present", not "the value is true". That is why a cache never becomes the source of truth. A TTL can remove this copy later. Waiting on TTL alone is not the plan. That part sits in the invalidation section.

Edge case: Redis restarts with persistence turned off, and RAM can be empty. Every read becomes a miss. The database still holds the truth. An empty cache is data loss only when you treated the cache as the real register.

## 2. Data types and commands

:::company
name: Netflix
hi: Netflix yeh khule mein karta hai: viewer play dabata hai aur woh title stream hona shuru hota hai. Diagram yahi dikhata hai: views ko INCR se badhaye aur key par EXPIRE laga de.
en: Netflix raises a view count with INCR and put an EXPIRE on the key. In public, a viewer presses play and that title starts streaming.
:::

:::steps
title: Five types
subtitle: Like Netflix counting views with INCR and setting a TTL
nodes: string | hash | TTL
captions: dosa | Delhi | -2
pill: ok | dosa
step: 1. SET and GET | menu:1 returns dosa | focus: 0
step: 2. INCR | views goes 1, then 2 | focus: 1
step: 3. HSET | user:1 city Delhi | focus: 2
:::

### 2.1 String, list, hash, set, sorted set

:::steps
title: String, list, hash, set, sorted set
subtitle: Like a worked trace of String, list, hash, set, sorted set
nodes: SET menu:1 dosa | GET menu:1 | GET | INCR views
captions: start | check | result | edge
pill: ok | trace
step: 1. SET menu:1 dosa | On a string, writes the value. | focus: 0
step: 2. GET menu:1 | on a missing key shows nil in the CLI, which means empty. | focus: 1
step: 3. GET | The app should treat that empty read as a miss, not as a city named "nil". | focus: 2
step: 4. INCR views | If the key is missing, Redis treats it as 0 and the result is 1. | focus: 3
:::

On a string, `SET menu:1 dosa` writes the value. `GET menu:1` returns dosa. `GET` on a missing key shows nil in the CLI, which means empty. The app should treat that empty read as a miss, not as a city named "nil".

`INCR views` adds 1 to a counter. If the key is missing, Redis treats it as 0 and the result is 1. The second `INCR` returns 2. Java prints `incr|2`, the value after two increments. The shell shows both steps: 1, then 2.

`EXPIRE menu:1 30` gives that key a life of 30 seconds. `TTL` reports the seconds left. `-1` means the key exists and has no expiry. `-2` means the key is missing. Java prints the missing case: `ttl-missing|-2`. It does not print `-1`, and you still need to know `-1`.

On a list, `LPUSH recent dosa` pushes dosa onto the head (the left). A second `LPUSH` puts the new item in front. A list allows duplicates. A set does not.

On a hash, `HSET user:1 city Delhi` sets the field `city` inside the key `user:1` to Delhi. `HGET user:1 city` returns Delhi. The first `HSET` of a new field returns 1. A second `HSET` of the same field returns 0, because the field was already there and nothing new was added.

On a set, `SADD tags veg` adds the member `veg`. A second `SADD tags veg` does not create a second copy. The set stays unique.

On a sorted set, `ZADD price 80 dosa` gives the member dosa the score 80. `ZADD price 90 dosa` updates the score. It does not insert a second dosa.

| TTL | Meaning |
| --- | --- |
| -1 | the key exists, no expiry |
| -2 | the key is missing |
| 30 or less | seconds left after EXPIRE menu:1 30 |

### 2.2 The shell, the model, and type edges

The next shell shows these commands with the lesson numbers. The Java program below prints the same numbers.

Illustrative. This shell was not executed by the site build. The Java program below prints the same lesson numbers.

```text
SET menu:1 dosa
GET menu:1 -> dosa
INCR views -> 1
INCR views -> 2
EXPIRE menu:1 30
TTL missing-key -> -2
HSET user:1 city Delhi
HGET user:1 city -> Delhi
```

`TypesTtl` prints the string `dosa`, `2` after two increments, the hash city `Delhi`, the missing TTL `-2`, and one policy name, `allkeys-lru`. This is not a Redis server. The eight eviction policies are in the next section. The program prints one name from that list, not the whole list. This environment has no Redis server requirement for the build. The shell was not executed here. The build checks the Java output.

```java TypesTtl.java run
public class TypesTtl {
    public static void main(String[] args) {
        // concept-model
        // Model of a string, a counter, a hash, a missing-key TTL, and one eviction policy. This is not a Redis server.
        String menu = "dosa";
        int views = 0;
        views = views + 1;
        views = views + 1;
        String city = "Delhi";
        int ttlMissing = -2;
        String policy = "allkeys-lru";
        System.out.println("string|" + menu);
        System.out.println("incr|" + views);
        System.out.println("hash|" + city);
        System.out.println("ttl-missing|" + ttlMissing);
        System.out.println("evict|" + policy);
    }
}
```

**Expected output**

```output
string|dosa
incr|2
hash|Delhi
ttl-missing|-2
evict|allkeys-lru
```

Edge case: `INCR` on the string `dosa` fails, because dosa is not an integer. That is why the counter is a different key, `views`, not `menu:1`. Edge case: `GET` on a hash or a list is a wrong-type error. Use the command that matches the type. `HGET` is for a hash. Edge case: `SET` also replaces the type. `SET` on a hash key turns it into a string, and the old fields are gone. Edge case: `EXPIRE` on a missing key returns 0 and does not create the key. `TTL` stays `-2`. Right after `EXPIRE`, `TTL` on a key that exists is 30 or less, and it counts down. We do not print a live countdown, because the shell was not executed.

Edge case: a hash key can exist while a field is missing. `HGET` on that field comes back empty. The `TTL` of the key is for the whole key, not for one field.

## 3. TTL and eviction

:::company
name: IRCTC
hi: IRCTC yeh khule mein karta hai: passenger train book karta hai aur site us booking ka PNR dikhati hai. Diagram yahi dikhata hai: mory bharne par ek eviction policy se keys hata hai.
en: IRCTC drops keys with an eviction policy when memory is full. In public, a passenger books a train and the site shows that booking's PNR.
:::

:::steps
title: Full memory
subtitle: Like IRCTC choosing which key to drop when memory is full
nodes: LRU | LFU | volatile
captions: least recent | least often | has TTL
pill: warn | eight policies
step: 1. -1 and -2 | no expiry, or a missing key | focus: 0
step: 2. allkeys-lru | any key, least recently used | focus: 1
step: 3. volatile | only keys that have a TTL | focus: 2
:::

### 3.1 Eight policies

:::steps
title: Eight policies
subtitle: Like a worked trace of Eight policies
nodes: noeviction | allkeys-lru | allkeys-lfu | volatile-lru
captions: start | check | result | edge
pill: ok | trace
step: 1. noeviction | When memory is full, Redis applies an eviction policy. | focus: 0
step: 2. allkeys-lru | Eviction means removing keys to make room. | focus: 1
step: 3. allkeys-lfu | The operator sets the memory limit. | focus: 2
step: 4. volatile-lru | We are not giving a company's byte count. | focus: 3
:::

When memory is full, Redis applies an eviction policy. Eviction means removing keys to make room. The operator sets the memory limit. We are not giving a company's byte count. The policy names are `noeviction`, `allkeys-lru`, `allkeys-lfu`, `volatile-lru`, `volatile-lfu`, `allkeys-random`, `volatile-random`, and `volatile-ttl`.

LRU (least recently used) means the key whose last read or write was longest ago. LFU (least frequently used) means the key that has been touched the fewest times. Volatile means only keys that have a TTL. A key whose TTL is `-1` has no expiry, so a volatile policy will not choose it.

`noeviction` does not delete keys. The write that needs more memory fails. Reads of keys that are already there still work. `allkeys-lru` can remove any key, with or without a TTL, and it chooses the least recently used key in its sample. `allkeys-lfu` uses the same pool, but it chooses the key touched the fewest times. `volatile-lru` and `volatile-lfu` look only at keys that have a TTL. `allkeys-random` removes a random key from all keys. `volatile-random` removes a random key from keys that have a TTL. `volatile-ttl` removes, from keys that have a TTL, the key with the shortest time left.

| Policy | Pool | Choice |
| --- | --- | --- |
| noeviction | none | the write fails |
| allkeys-lru | every key | least recently used |
| allkeys-lfu | every key | least frequently used |
| volatile-lru | keys with a TTL | least recently used |
| volatile-lfu | keys with a TTL | least frequently used |
| allkeys-random | every key | random |
| volatile-random | keys with a TTL | random |
| volatile-ttl | keys with a TTL | shortest time left |

The last Java line is `evict|allkeys-lru`. That is one name from this list. The whole list is here.

### 3.2 What the choice gets wrong

Key A was touched 100 times yesterday and not today. Key B was touched once today. LRU removes A first, because A is less recent. LFU removes B first, because B is less frequent. The two policies pick different victims. The names sound close. The meaning is different.

Edge case: Redis does not keep a perfect clock of every key. It takes a sample. The victim is the least used key in the sample, not a perfect sort of the whole database. A brand new key can be unlucky. Choose the policy for the idea: recent, frequent, random, or soonest expiry. Do not expect a perfect global order.

Edge case: if the policy is `volatile-lru`, `volatile-lfu`, `volatile-random`, or `volatile-ttl`, and no key has a TTL, Redis cannot remove anything. The write fails, in the same spirit as `noeviction`. `allkeys-lru` can also remove a key whose TTL is `-1`. You might still need that key. Volatile policies will not touch it.

Edge case: after `EXPIRE` the key dies, `GET` is empty, and `TTL` is `-2`, even when the database row is still there. That is why TTL alone is not the invalidation plan. It is the backstop.

## 4. Persistence: RDB and AOF

:::company
name: Uber
hi: Uber yeh khule mein karta hai: rider trip maangta hai aur paas ka driver accept karta hai. Diagram yahi dikhata hai: cache ka snapshot ya write log rakhe, aur database ko source of truth maane.
en: Uber keeps a cache snapshot or a write log, and still treat the database as the source of truth. In public, a rider requests a trip and a nearby driver accepts it.
:::

:::steps
title: Snapshot or log
subtitle: Like Uber keeping a snapshot and a write log as two different tools
nodes: RDB | AOF | restart
captions: snapshot | write log | replay or gap
pill: warn | crash gap
step: 1. RDB | A point-in-time snapshot | focus: 0
step: 2. AOF | A log of writes | focus: 1
step: 3. Cache only | A restart can mean an empty cache | focus: 2
:::

### 4.1 Two ways to survive a restart

:::steps
title: Two ways to survive a restart
subtitle: Like a worked trace of Two ways to survive a restart
nodes: Two | ways | survive | restart
captions: start | check | result | edge
pill: ok | trace
step: 1. Two | Persistence means writing data to disk so a restart can load it again. | focus: 0
step: 2. ways | RDB is a point-in-time snapshot. | focus: 1
step: 3. survive | Redis writes a compact dump of that moment. | focus: 2
step: 4. restart | AOF (append-only file) is a log of writes. | focus: 3
:::

Persistence means writing data to disk so a restart can load it again. Redis has two modes. RDB is a point-in-time snapshot. Redis writes a compact dump of that moment. AOF (append-only file) is a log of writes. On restart Redis replays the log.

Both can run together. A cache can also turn both off. With persistence off, a restart means an empty cache, and every read is a miss. That is acceptable when the database is the source of truth. Do not make the cache the ledger.

RDB is smaller and faster to load. AOF can lose less, and it costs more disk and a longer replay. Neither one replaces a backup you have tested. A snapshot you have never restored is not a recovery plan.

### 4.2 The gap after a crash

Edge case: writes after the RDB snapshot and before a crash are missing on restart. The snapshot is the truth of that moment, not of what came after.

Edge case: an AOF is complete only for writes that were flushed to disk. When the flush is once a second, a crash can lose the writes that had not been flushed yet, often around that last second. The file grows. Redis can rewrite it into a shorter form. A rewrite shortens the old log. It does not remove the database from the role of source of truth.

Edge case: write-behind, which the next section only names, may not have reached the database before a crash. RDB or AOF can save the cache process. They cannot stand in for a later database write that never ran.

## 5. Cache-aside, stampede, and invalidation

:::company
name: Google Maps
hi: Google Maps yeh khule mein karta hai: koi jagah search karta hai aur map route dikhata hai. Diagram yahi dikhata hai: hle cache padhe aur miss par database se city laaye.
en: Google Maps reads the cache first and load the city from the database on a miss. In public, a person searches a place and the map draws a route.
:::

:::steps
title: Check the cache first
subtitle: Like Google Maps checking the cache before the database
nodes: miss | database | hit
captions: empty | Delhi | stored
pill: bad | herd
step: 1. Miss | The first read loads Delhi | focus: 0
step: 2. Set | The cache stores Delhi | focus: 1
step: 3. Lock | Three waiters, one rebuild | focus: 2
:::

### 5.1 The picture and the two reads

![Cache-aside: the app checks the cache, then the database on a miss](../../../assets/linkedin/redis-cache-aside.png)

The picture is cache-aside. The app checks the cache first. On a miss it reads the database, then writes the cache. On a hit it does not touch the database.

`CacheAside` is that model, not a Redis server. On the first read the cache is null, so it prints `miss`. The fake database holds Delhi, so it prints `Delhi`. It then stores the value: `set`, then the stored value `Delhi`. The second read is a hit, because the cache is no longer null. It prints `hit` and then `Delhi`. These are not two network calls. One program models two reads.

A stampede means many misses rebuild the same key at once. The model has three waiters. The lock is taken by the first waiter, `rebuilds` becomes 1, and the other two see the lock and do not rebuild. The print is `stampede` then `1`. Without the lock the same loop would increment three times and print 3. We print 1 because the lock is held.

```java CacheAside.java run
public class CacheAside {
    public static void main(String[] args) {
        // concept-model
        // Model of cache-aside with plain flags and ints, not a Redis server. First read misses, loads Delhi from the fake database, and stores it. Second read hits. A lock lets only one of three waiters rebuild.
        String cache = null;
        String database = "Delhi";
        boolean filled = cache != null;
        if (!filled) {
            System.out.println("miss");
            String loaded = database;
            System.out.println(loaded);
            cache = loaded;
            System.out.println("set");
            System.out.println(cache);
        }
        filled = cache != null;
        if (filled) {
            System.out.println("hit");
            System.out.println(cache);
        }
        boolean lockHeld = false;
        int rebuilds = 0;
        int waiters = 3;
        for (int i = 0; i < waiters; i++) {
            if (!lockHeld) {
                lockHeld = true;
                rebuilds = rebuilds + 1;
            }
        }
        System.out.println("stampede");
        System.out.println(rebuilds);
    }
}
```

**Expected output**

```output
miss
Delhi
set
Delhi
hit
Delhi
stampede
1
```

Edge case: if the process dies after the database read and before the cache write, the next read is a miss again. That is slow, and it is safe, because the database was not given a false value. The opposite order is the dangerous one: writing into the cache a value the database rejected.

### 5.2 Stampede, invalidation, and the other two names

![Cache-aside: on a miss read the database, then fill the cache](../../../assets/linkedin/redis-cache-aside.png)


A cache stampede (also called a thundering herd) is when a popular key expires, many requests miss together, and each request runs the same database query. There are three mitigations. First: a lock, or single flight. One request rebuilds, and the others wait or reuse that result. The Java `1` is that case. Second: early expiry with jitter. If the life is 30 seconds, refresh a few seconds before 30, and add a random offset of a second or two, so many keys do not die on the same second. Jitter is that random offset. Third: do not let every request rebuild. If a rebuild is already running, the others should not all go to the database.

Edge case: if the holder of the lock dies and the lock has no TTL, the others wait forever. Put an expiry on the lock too.

Invalidation means: when the database row changes, delete the cache key or overwrite it with the new value. If the city in the database becomes Pune and the cache still holds Delhi, readers keep getting stale Delhi until something removes the key. TTL will remove it later. That is the backstop, not the only plan.

Write the database first, then delete the cache key. Edge case: a reader may already have loaded old Delhi, you delete the key, and that reader `SET`s Delhi back. The wrong Delhi can return. A short TTL limits how long that bad copy lives. The delete does not make this race impossible.

Write-through and write-behind are names only. In write-through the app writes the cache and the database, then answers the caller. In write-behind the app writes the cache and answers. The database write happens later. A crash before that later write can lose the new value. Do not build them here.

> Remember this: a cache can be wrong or empty. `TTL` `-1` means no expiry, and `-2` means a missing key. `allkeys-lru` is one of eight policies. RDB is a snapshot, and AOF is a write log. The picture is cache-aside. On a stampede a lock brings three waiters down to 1 rebuild. TTL is the backstop for invalidation, not the only plan.

## Summary

- **1. Why a cache is a key-value store.** The database on disk is the source of truth.
- **2. Data types and commands.** On a string, `SET menu:1 dosa` writes the value.
- **3. TTL and eviction.** When memory is full, Redis applies an eviction policy.
- **4. Persistence: RDB and AOF.** Persistence means writing data to disk so a restart can load it again.
- **5. Cache-aside, stampede, and invalidation.** ![Cache-aside: the app checks the cache, then the database on a miss](../../../assets/linkedin/redis-cache-aside.png)
## Practice Questions

1. Why is a cache kept in RAM, and why can the value still be wrong after a hit?

:::answer
**Answer:** A cache is kept in RAM because a read from memory is faster than a read from disk. The value can still be wrong after a hit, because the cache can hold an old copy after the database has changed.

1. RAM is the memory next to the process. A cache keeps a copy of database data there so that every read does not go to disk.
2. A hit means the key was found in the cache. A miss means the key was absent and the database had to be read.
3. A hit only says a copy was found. It does not say the copy still equals the database. If the database city is already Pune and the cache holds Delhi, the hit returns Delhi.
4. Do not treat the cache as the source of truth. The database row is the fact. The cache is a fast read, and it can be old.

**Edges:** An empty cache makes every read a miss. A restart that clears memory turns every key into a miss, even when the database still has rows. Two processes with separate caches do not see each other's update until both read the database. A TTL can remove an old key later, not at the moment of the write.
:::

2. What does `GET` return after `SET menu:1 dosa`? What is the value after two `INCR views`, and why is the first INCR on a missing key equal to 1?

:::answer
**Answer:** After `SET menu:1 dosa`, `GET` returns `dosa`. After two `INCR views`, the value is `2`. The first `INCR` on a missing key is `1` because the missing counter is treated as `0` and then one is added.

1. `SET` stores the string `dosa` at key `menu:1`. `GET` returns that same string. It is not a number.
2. `INCR` increases an integer counter. Key `views` does not exist yet. Redis starts it as `0` and adds `1`, so the first call returns `1`.
3. The second `INCR` turns `1` into `2`. Two calls, value `2`.
4. `menu:1` and `views` are different keys. `INCR` will not run on the dosa string. The counter has its own name.

**Edges:** `GET` on a missing key is empty, not `0`. `INCR` on dosa raises a wrong-type error, because the value is not an integer. `DECR` on a missing key returns `-1`. `SET` of a string on the same key erases the old integer. Two clients running `INCR` at the same time end at `2`. One write does not cover the other, because `INCR` is atomic.
:::

3. What do `TTL` `-1` and `-2` mean? What does `EXPIRE` do on a missing key? Why does `INCR` fail on dosa?

:::answer
**Answer:** `TTL` `-1` means the key exists and has no expiry. `-2` means the key is missing. `EXPIRE` on a missing key returns `0` and does not create the key. `INCR` fails on dosa because `dosa` is not an integer.

1. `TTL` reports the remaining time in seconds. With no expiry, the result is `-1`. With no key at all, the result is `-2`.
2. `EXPIRE` puts a timer on a key that exists. On a missing key it returns `0`. `TTL` stays `-2` afterward.
3. The value at `menu:1` is the string `dosa`. `INCR` wants an integer. The command fails on the wrong type. The string does not become `1`.
4. Keep the counter on its own key, `views`. Do not mix the menu string and the count in one value.

**Edges:** After `EXPIRE` removes a key, `GET` is empty and `TTL` becomes `-2`. A key whose `TTL` is `-1` is not chosen by a volatile policy, because it has no timer. `GET` on a hash is also the wrong type. `HGET` is the command for a hash. `SET` on a hash key turns it into a string and erases the old fields.
:::

4. What are the eight eviction policy names? What do LRU, LFU, and volatile mean? If no key has a TTL and the policy is volatile-ttl, what does the write do?

:::answer
**Answer:** The eight names are `noeviction`, `allkeys-lru`, `allkeys-lfu`, `volatile-lru`, `volatile-lfu`, `allkeys-random`, `volatile-random`, and `volatile-ttl`. LRU is the key touched least recently, LFU is the key touched least often, and volatile means only keys that have a TTL. If no key has a TTL and the policy is `volatile-ttl`, the write fails.

1. When memory is full, eviction removes some keys to make room. `noeviction` removes nothing. A write that needs memory fails. Reads of the old keys still run.
2. LRU (least recently used) picks the key that has gone the longest without a read or a write. LFU (least frequently used) picks the key that has been touched the fewest times.
3. Volatile means the pool contains only keys that have a TTL. `allkeys-*` may remove any key. `volatile-*` does not touch a key that has no TTL.
4. `volatile-ttl` removes the TTL key with the smallest time left. If no key has a TTL, there is nothing to remove. The write fails in the same way as `noeviction`.

**Edges:** Key A was touched a hundred times yesterday and not today. Key B was touched once today. LRU removes A first. LFU removes B first. Redis does not keep a perfect global sort. It picks a victim from a sample. `allkeys-lru` can remove a key whose `TTL` is `-1`. On an empty database, the first write can still fail when memory is full and there is no key to remove.
:::

5. What can RDB and AOF each lose after a crash? If persistence is off, why are reads misses after a restart?

:::answer
**Answer:** RDB can lose the writes that happened after the last snapshot. AOF can lose a short tail from before the last flush. With persistence off, memory is empty after a restart, so reads are misses.

1. RDB is a point-in-time snapshot. A crash takes the writes that came after that snapshot. Data from before the snapshot can come back.
2. AOF is a log of writes. The sooner `appendfsync` reaches disk, the smaller the loss. The last piece still sitting in a buffer can still disappear in a crash.
3. Persistence off means no snapshot and no log. A restart clears the process RAM. Every cache key is gone.
4. After that, `GET` is a miss. The database row can still exist. The cache is empty, so the first read goes to the database.

**Edges:** A crash immediately after a snapshot keeps the loss small. With AOF on and RDB off, replay can bring back more writes, and the buffered tail can still disappear. An empty cache is a miss. If the database is empty too, the miss still finds no value. Do not treat the cache as a backup of the database.
:::

6. Why is the first cache-aside read a `miss` and the second a `hit`? Why is the stampede count `1` with three waiters and a lock, and what would it be without the lock?

:::answer
**Answer:** The first cache-aside read is a `miss`, because the key is not in the cache yet. The second is a `hit`, because the miss read the database and stored the key. With three waiters and a lock, the stampede count is `1`. Without the lock, three waiters do three database reads.

1. Cache-aside looks in the cache first. If the key is absent, read the database, `SET` the cache, then return the value.
2. The first read prints miss and Delhi comes from the database. After `SET`, the key exists. The second read is a hit and returns Delhi again.
3. A stampede happens when a key expires and many requests miss together. A lock, or single flight, lets one request rebuild. The others wait. Three waiters, one rebuild, count `1`.
4. Without the lock, every waiter reads the database. Three waiters, three reads. If the waiter that holds the lock has no TTL and dies, the others wait forever.

**Edges:** If the process dies after the database read and before the cache `SET`, the next read is a miss again. The reverse order is the dangerous one: the database rejected the value and the cache kept it. On an empty database, do not write an empty value into the cache after a miss, or the next hit lies. Put an expiry on the lock.
:::

7. If the database city becomes Pune and you only wait for TTL, why do readers keep seeing Delhi?

:::answer
**Answer:** Readers keep seeing Delhi because the cache is holding the old copy. The database is already Pune. Waiting only for the TTL keeps returning Delhi until the key expires.

1. Invalidation means deleting the cache key, or writing the new value, when the database changes.
2. A plan that uses only TTL leaves the key alive until its age runs out. Every hit before that age returns the old Delhi.
3. TTL is a backstop. It is not the whole plan, because the time in the middle shows the wrong city.
4. The right order is to write Pune in the database first, then remove the cache key. The next reader misses and loads Pune from the database.

**Edges:** A TTL of `0`, or a key that is already expired, is a miss at once and does not return Delhi. A reader can load old Delhi, you can delete the key, and that reader can `SET` Delhi back, so the wrong copy can return. A short TTL limits how long that wrong copy lives. An empty cache shows no Delhi at all. Two keys, with one updated and the other left behind, mean the second key keeps returning the old city.
:::

## Assignment

Write `AsideTrace.java`, or trace it on paper. Start with a null cache and a fake database that holds Delhi. The first read should print `miss`, then `Delhi`, then `set`, then `Delhi`. The second read should print `hit` and `Delhi`. Then put a boolean lock across three waiters so the rebuild runs only once, and print `1` after `stampede`. The public class name must match the file name. In a comment, say that this is a model, not a Redis server.

Separately, write the eight policy names: `noeviction`, `allkeys-lru`, `allkeys-lfu`, `volatile-lru`, `volatile-lfu`, `allkeys-random`, `volatile-random`, `volatile-ttl`. The line the program prints is `allkeys-lru`. In one line, call RDB a snapshot and AOF a write log. In one line, say that `TTL` `-2` is a missing key and `-1` is no expiry.

```text
miss
Delhi
set
Delhi
hit
Delhi
stampede
1
```

## Q&A

:::qa
Why is a cache fast, and why can it still be wrong or empty?
---
A cache is a copy in RAM. RAM is faster than disk, so a hit can skip the database. The key `menu:1` is the name. The value `dosa` is the data under that name. The source of truth is the database, not the cache.

The copy is empty when the key was never stored, it expired, or a restart cleared the memory. The copy is wrong when the database changes and the cache still hits the old value. A hit means present, not true. If the database has no row, do not `SET` a guess.
:::

:::qa
What is the difference between TTL -1 and -2?
---
`TTL` is the seconds left. `-1` means the key exists and has no expiry. `-2` means the key is missing. Java prints `ttl-missing|-2`. `EXPIRE menu:1 30` gives an existing key 30 seconds. After that, `GET` is empty and `TTL` becomes `-2`. Right after `EXPIRE`, `TTL` is 30 or less and it falls. The shell was not executed, so we do not show a measured countdown.

`EXPIRE` on a missing key returns 0 and does not create the key. `TTL` stays `-2`. `INCR` turns a missing counter into 1, then 2. `INCR` on dosa fails, because that value is not an integer. `SET` replaces the old type as well.
:::

:::qa
Which policies apply when memory is full, and how is LRU different from LFU?
---
The names are `noeviction`, `allkeys-lru`, `allkeys-lfu`, `volatile-lru`, `volatile-lfu`, `allkeys-random`, `volatile-random`, and `volatile-ttl`. LRU is least recently used. LFU is least frequently used. Volatile looks only at keys that have a TTL. `noeviction` does not delete, and the write fails. `allkeys-*` can remove any key. `volatile-*` can remove only keys that have a TTL.

Key A was touched 100 times yesterday and not today. Key B was touched once today. LRU removes A. LFU removes B. Java `evict|allkeys-lru` is only one name. If no key has a TTL and the policy is volatile, the write fails. Redis picks the victim from a sample, not from a perfect global sort.
:::

:::qa
What do RDB and AOF keep differently after a crash?
---
RDB is a point-in-time snapshot. Writes after the snapshot can be lost in a crash. AOF is a log of writes. On restart the log is replayed. When the flush is once a second, writes that were not flushed yet can be lost, often around that last second. The AOF file grows and can be rewritten.

Both can run together. A cache can turn both off. Then a restart leaves the cache empty and every read is a miss. That is acceptable when the database is the source of truth. Neither a snapshot nor a log replaces a backup you have tested.
:::

:::qa
How do the two Delhi reads and stampede 1 happen in cache-aside?
---
The picture is cache-aside: the app checks the cache, and on a miss it reads the database. In the program the cache is null, so the line is `miss`. The fake database returns Delhi, and that line is printed. After `set`, the stored `Delhi` is printed. The second read is `hit` and then `Delhi`. These are not two network calls. They are two reads in one model.

The stampede has three waiters. The lock is taken by the first, `rebuilds` stays 1, and the other two do not rebuild. Without the lock the count would be 3. The `1` is there because the lock is held. If the lock has no TTL and the holder dies, the others can stall.
:::

:::qa
Why is TTL alone not a full invalidation plan?
---
When the row changes, delete the key or overwrite it. If the database is Pune and the cache is Delhi, a hit keeps returning old Delhi until the key is removed. TTL removes it later. That is the backstop. Write the database first, then delete the cache.

A race remains: a reader may already have loaded old Delhi, you delete the key, and the reader writes Delhi back with `SET`. A short TTL keeps that window short. Write-through means write the cache and the database, then answer. Write-behind means write the cache and answer, and write the database later. A crash before that later write can lose the value.
:::
