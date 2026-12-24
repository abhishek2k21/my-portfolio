---
title: "Cache, lock, and rate"
slug: redis-patterns
section: nosql-kafka
description: "The first GET is a miss, then SET EX fills the cache. NX PX is a lock. INCR and EXPIRE are a rate limit."
tags: ["redis", "cache", "lock", "rate-limit"]
code: none
template: concept
---

## Why it matters

Card fees live in the database, and hitting that row on every request quickly overloads it—so a cache holds a copy after the first miss. When two requests update the same card concurrently, one write can overwrite the other unless a distributed lock lets only one proceed at a time. And when login requests spike to a hundred per second, a rate limit caps the burst. Interviewers ask about cache misses, `NX`, and rate windows, and in production these three patterns sit right beside session storage.

## Definition

*Cache-aside* reads the cache first, queries the database on a miss, and populates the cache for subsequent reads. A *lock* is a key set only when it does not already exist, ensuring mutual exclusion across processes. A *rate limit* caps how many requests are allowed within a time window.

For example, `GET card:1` returns `nil`, the database returns `Meera` and `40`, `SET card:1 Meera|40 EX 30` caches the entry, and the second `GET` serves that cached copy.

## How it works

### Miss, then a copy

The first `GET card:1` returns `nil` (a cache miss), so you read the row from the database and store it with `SET card:1 Meera|40 EX 30`. Setting `EX 30` gives the cached copy a 30-second TTL so the next `GET` skips the database, and once those 30 seconds pass, the key expires so stale fees never linger indefinitely.

Remember that the database is the source of truth, not the cache. Whenever the fee changes, either `DEL` the key or keep `EX` short; otherwise, users continue seeing the old fee.

### A lock with NX and PX

Running `SET lock:card:1 token NX PX 5000` succeeds with `OK` only if the key does not already exist (`NX`) and sets a 5000-millisecond expiry (`PX 5000`). A competing request running the same command gets `nil`, meaning the lock is busy. Once the first request finishes, it calls `DEL lock:card:1`—only after verifying its own token—and if it crashes, the `PX` timeout releases the lock automatically so it never stays stuck forever.

Because this lives in a shared Redis key, multiple app instances coordinate through it, whereas a local in-memory variable is invisible across processes.

### A rate window

`INCR rate:user:7` increments the request counter, and on the first call `EXPIRE rate:user:7 60` starts a 60-second window. Once the counter exceeds `2`, further requests are rejected until the key expires after 60 seconds and a fresh window begins. This is a fixed window (unlike a sliding window, it can allow bursts across a minute boundary), which is plenty to start with.

From Java, Jedis sends these exact same commands—`setex` combines `SET` and `EX`, and `get` runs `GET` against the same Redis server.

| | Cache-aside | Lock | Rate limit |
| --- | --- | --- | --- |
| What it is | A copy, database is the source | One writer | A cap in a window |
| Syntax | `GET` then `SET EX` | `SET NX PX` | `INCR` and `EXPIRE` |
| When to use | A daily read | Writing one card | Login or a public API |
| Speed or memory | The second read is cheap | One key | One counter |
| Common pitfall | Leaving an old fee | Forgetting the token check | EXPIRE on every INCR |

Which one should you pick? Use cache-aside for frequent reads, a lock for coordinating a single writer, and a rate limit for capping request bursts.

All three patterns can share one Redis instance under distinct key prefixes—`card:1` for cache, `lock:card:1` for the lock, and `rate:user:7` for the counter—without colliding. Storing `Meera|40` as a string works when you always read the whole value, whereas updating individual profile fields calls for a hash (covered in the previous chapter). Always use a unique token rather than `1` as the lock value so you only delete your own lock, and scope rate-limit keys per user rather than globally so one noisy client cannot lock out everyone else.

## Example

Guess first: is the first GET nil or a value?

```sh
GET card:1
SET card:1 Meera|40 EX 30
GET card:1
SET lock:card:1 token NX PX 5000
SET lock:card:1 other NX PX 5000
INCR rate:user:7
EXPIRE rate:user:7 60
INCR rate:user:7
```

Sample:

```output
(nil)
OK
Meera|40
OK
(nil)
(integer) 1
(integer) 1
(integer) 2
```

The first GET is nil, a miss. SET fills the copy. The second GET is Meera|40, a hit. The first lock is OK. The second is nil, busy. The rate is 1, then 2.

The Java client makes the same two calls.

```java
try (Jedis jedis = new Jedis("localhost", 6379)) {
    jedis.setex("card:1", 30, "Meera|40");
    String value = jedis.get("card:1");
}
```

The 30 in `setex` is the same `EX 30`. `get` is the second read.

Try it yourself. The fee in the database is now 50, and the cache still holds `Meera|40`. What does the screen show, and what is the fix?

:::answer
The screen shows 40, because GET reads the cache and does not touch the database. The fix is DEL card:1, or a short EX so the copy dies soon. The next GET is a miss and the new fee 50 lands in the cache.
:::

## Common mistakes

- Treating the cache as the source and skipping `DEL` after a database update.
- Setting `EXPIRE` on every `INCR`, so the window never ends.
- Forgetting `NX` on the lock, so the second request also gets OK.
- Calling `DEL` without checking the token, so you remove someone else's lock.
- Calling a local `HashMap` a lock. The other process does not see it.

## Summary

- **Miss.** The first `GET card:1` is nil. The database returns Meera and 40.
- **Hit.** After `SET ... EX 30`, the second GET returns that copy.
- **Lock.** `SET key token NX PX 5000` returns OK only for the first request.
- **Rate.** `INCR` is the count. `EXPIRE` is a 60 second window.
- **Client.** Jedis `setex` and `get` are the commands the CLI runs.

The next chapter is A topic is a log, where a read does not delete the message and the offset starts at 0.

## Practice

1. Two `SET lock:card:1 token NX PX 5000` commands run. What is the second answer?

:::answer
nil. The first command creates the key and returns OK. The second NX fails, because the key exists. nil means busy. After PX 5000 the key deletes itself.
:::

2. Why do you not set EXPIRE on every INCR of the rate key?

:::answer
Every INCR would reset the window to 60 seconds. The count would keep growing and the key would never die. Set EXPIRE only on the first call, when the key is new. Then the window really ends.
:::

## Interview Q&A

:::qa
What is the order of cache-aside?
---
GET first. On nil, read the database, then SET with EX. The second GET returns the copy and does not touch the database. The database stays the source. When the fee changes, DEL the key, or the screen shows the old fee until EX ends.
:::

:::qa
What do NX and PX mean?
---
NX sets the key only when it is absent. The second request hears nil. PX is the life in milliseconds. 5000 means five seconds. After a crash the lock opens by itself. DEL only when the value is still your token.
:::

:::qa
How does a fixed-window rate limit work?
---
INCR rate:user:7 grows the count. The first call sets EXPIRE 60. When the count passes the cap, the request stops. After 60 seconds the key dies. Across the boundary of two windows you can allow twice as much. A sliding window is not in this chapter.
:::

:::qa
How are Jedis and redis-cli related?
---
They talk to the same server. setex("card:1", 30, "Meera|40") is SET card:1 Meera|40 EX 30. get is GET. Learn the command in the CLI, then write that same command in the client.
:::
