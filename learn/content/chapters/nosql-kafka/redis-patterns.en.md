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

The card fee lives in the database. If every request reads that row, the database gets tired. A cache keeps a copy after the first miss. If two requests write the card together, one update can be lost. A lock lets one of them in. If login arrives a hundred times a second, a rate limit stops it. An interviewer asks for the miss, NX, and the window. Where you'll see this in a real job, these three patterns sit next to the session.

## Definition

Cache-aside means you read the cache first, read the database on a miss, then fill the cache. A lock is a key that is set only when it does not already exist. A rate limit is how many calls are allowed in one window. In English these are cache-aside, a lock, and a rate limit.

A small example: `GET card:1` is nil. The database returns Meera and 40. `SET card:1 Meera|40 EX 30` keeps the copy. The second GET returns that copy.

## How it works

### Miss, then a copy

The first `GET card:1` returns nil. Nil means the key is absent. You read the row from the database. Then you write `SET card:1 Meera|40 EX 30`. `EX 30` gives the copy 30 seconds. The second GET does not touch the database. When the time ends, the key is gone and the next read is a miss again. That is on purpose. Do not keep an old fee in the cache forever.

The cache is not the source. The database is the source. When the fee changes, `DEL` the key, or keep `EX` short so the old copy dies soon. Do neither, and the screen shows the old fee.

### A lock with NX and PX

`SET lock:card:1 token NX PX 5000` returns OK only when the key is absent. `NX` means not exists. `PX 5000` is a life of 5000 milliseconds. The second request runs the same command and hears nil, because the key is already there. Nil means busy. The first request does the work and then `DEL lock:card:1`, but only when the value is still its token. When the time ends, the lock opens by itself, so a crash does not leave the key stuck.

This is one Redis key. Two app processes see that same key. A local variable is invisible to the other process.

### A rate window

`INCR rate:user:7` grows the count. On the first call, `EXPIRE rate:user:7 60` starts the window. When the count passes 2, the request stops. After 60 seconds the key dies and the window is new. This is a fixed window. A sliding window is not in this chapter. A fixed window can allow twice as much across the boundary of two minutes. For a start, this is enough.

Jedis sends these same commands from Java. `setex` is `SET` plus `EX`. `get` is `GET`. The CLI and the client talk to one server.

| | Cache-aside | Lock | Rate limit |
| --- | --- | --- | --- |
| What it is | A copy, database is the source | One writer | A cap in a window |
| Syntax | `GET` then `SET EX` | `SET NX PX` | `INCR` and `EXPIRE` |
| When to use | A daily read | Writing one card | Login or a public API |
| Speed or memory | The second read is cheap | One key | One counter |
| Common pitfall | Leaving an old fee | Forgetting the token check | EXPIRE on every INCR |

Which one should you pick? Cache-aside for a read, a lock for one writer, and a rate limit for a cap.

All three can run on one Redis, on different keys. `card:1` is the cache. `lock:card:1` is the lock. `rate:user:7` is the counter. Do not mix the names. The cache value `Meera|40` is one string, because this pattern only needs the whole copy. When profile fields change one at a time, use a hash. That was the previous chapter. The lock value should be a token, not `1`, so you can check your own value before `DEL`. The rate key should be per user. One global key closes every user in one window. Put the login cap on the user, not on the whole world.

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
