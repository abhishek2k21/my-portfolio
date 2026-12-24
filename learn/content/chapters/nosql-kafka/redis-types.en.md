---
title: "Redis types"
slug: redis-types
section: nosql-kafka
description: "String, hash, list, and sorted set ask for different commands. INCR runs on a string. HSET runs on a hash."
tags: ["redis", "string", "hash", "sorted-set"]
code: none
template: concept
---

## Why it matters

Redis is a key-value store, yet the shape of the value determines which commands you can run. A counter uses `INCR`, a user profile uses `HSET`, a queue uses `LPUSH`, and a leaderboard score uses `ZADD`—running the wrong command, such as `GET` on a list, returns an error. Interviewers ask for the five core Redis types and a command for each, and in production you will see sessions as strings, profiles as hashes, and leaderboards as sorted sets.

## Definition

A Redis type defines the data structure stored under a key: *string*, *hash*, *list*, *set*, or *sorted set*. A string holds a single value such as a `visits` counter, a hash holds a small map of fields like `name` and `city` for `user:7`, a list pushes and pops from either end, and a sorted set orders unique members by a numeric score.

For example, `INCR visits` increments `1` to `2`, whereas `HGETALL user:7` returns both `name` and `city`—two completely different types.

## How it works

### A string counter and expiry

`SET visits 1` creates the key, and `INCR visits` bumps it to `2`. Because `INCR` is atomic, two clients calling it concurrently still increment cleanly without losing updates, and `GET visits` returns that number as a string (Redis stores numbers as strings and `INCR` parses them).

Calling `EXPIRE visits 60` gives the key a 60-second lifetime, and `TTL visits` reports the remaining seconds; once the timer hits zero, the key disappears, which is how sessions expire automatically. Without `EXPIRE`, a key remains until you `DEL` it or an eviction policy removes it.

### Hash, list, and sorted set

`HSET user:7 name Asha city Pune` writes two fields under one key, `HGET user:7 name` fetches only `Asha`, and `HGETALL` returns both. Use a hash when a key holds several fields and you want to update one field at a time instead of rewriting a whole JSON string with `SET`.

`LPUSH queue:orders fee` pushes onto the left of a list and `LPOP` pops from the left, deleting the item as it reads. Because `LPOP` removes the item, two consumers never read the same item—unlike a Kafka log (covered later), where reading leaves messages intact.

`ZADD scores 86 Meera` adds `Meera` with score `86`, and `ZRANGE scores 0 -1 WITHSCORES` returns every member sorted by score (`0` to `-1` spans the entire range). While a plain set tracks unique members without order, a sorted set powers leaderboards whenever ranking by score matters.

| | String | Hash | List | Sorted set |
| --- | --- | --- | --- | --- |
| What it is | One value | A map of fields | An ordered queue | Members ordered by score |
| Syntax | `INCR`, `GET` | `HSET`, `HGETALL` | `LPUSH`, `LPOP` | `ZADD`, `ZRANGE` |
| When to use | Counter, session | Profile fields | A queue that deletes | A leaderboard |
| Speed or memory | One key | Update one field | Cheap at the ends | Order by score |
| Common pitfall | `GET` on a list | SET of the whole string | Treating pop as a log | Forgetting the score |

Which one should you pick? Use a string for a counter, a hash for a profile, a list for a queue, and a sorted set for a leaderboard—and run `TYPE key` whenever you need to inspect a key's type.

Naming conventions like `visits`, `user:7`, `queue:orders`, and `scores` help you recognize each key's type, though Redis does not enforce types from key names—running `LPUSH` on a key created with `SET` still throws a wrong-type error until you `DEL` it. While Redis also offers streams and bitmaps for ordered event logs and bit arrays, these four types cover most daily screens. Note that `EXPIRE` removes keys on a schedule, whereas `maxmemory` eviction removes keys only when RAM fills up—use `EXPIRE` for sessions and configure eviction policies separately for caches, since mixing up the two leads to unexpected missing keys. In production, inspect keys incrementally with `SCAN` rather than running `KEYS *`, which blocks the single-threaded Redis event loop while scanning the entire keyspace and stalls other clients.

## Example

Guess first: what is visits after the second `INCR` in this script? The script below has one `INCR`.

```sh
SET visits 1
INCR visits
GET visits
EXPIRE visits 60
TTL visits
```

Sample:

```output
OK
(integer) 2
"2"
(integer) 1
(integer) 60
```

`TTL` in the sample is 60 when expire was just set. A moment later the number is smaller.

Hash, list, and sorted set.

```sh
HSET user:7 name Asha city Pune
HGETALL user:7
LPUSH queue:orders fee
LPUSH queue:orders tax
LPOP queue:orders
ZADD scores 86 Meera
ZADD scores 91 Asha
ZRANGE scores 0 -1 WITHSCORES
```

Sample:

```output
(integer) 2
name
Asha
city
Pune
(integer) 1
(integer) 2
tax
1) "Meera"
2) "86"
3) "Asha"
4) "91"
```

`LPUSH` pushes on the left, so the later item `tax` is popped first. `ZRANGE` shows Meera then Asha in score order. `HGETALL` returns the fields in pairs.

Try it yourself. Why is `GET queue:orders` wrong?

:::answer
queue:orders is a list. GET asks for a string. Redis returns a wrong-type error. Read a list with LPOP or LRANGE. GET is right on visits, because visits is a string.
:::

## Common mistakes

- Running `GET` on a list key.
- Treating `LPOP` as a log. Pop deletes the item.
- Using `SET` on a whole string when you only wanted to change one profile field.
- Forgetting the score on `ZADD` and using a set when you needed order.
- Skipping `EXPIRE` and leaving a session alive forever.

## Summary

- **String.** `INCR visits` turns 1 into 2. `EXPIRE` and `TTL` show the life.
- **Hash.** `HSET user:7` keeps name and city. `HGETALL` returns both.
- **List.** `LPUSH` pushes on the left. `LPOP` returns the item and deletes it.
- **Sorted set.** `ZADD` keeps a score. `ZRANGE` returns members in order.
- **Wrong type.** `GET` on a list is an error. The command has to match the shape.

The next chapter is Cache, lock, and rate, where the first read is a miss and the second request hears busy.

## Practice

1. After `SET visits 1`, two `INCR` calls run. What does `GET` return?

:::answer
"3". SET stores 1. The first INCR makes 2. The second INCR makes 3. GET returns that string. If two clients call INCR together, each call still adds one.
:::

2. After two `LPUSH` calls and one `LPOP`, which item comes back?

:::answer
The item pushed later comes back first, because LPUSH pushes on the left and LPOP pops from the left. Push fee, then tax, and pop returns tax. fee stays in the list.
:::

## Interview Q&A

:::qa
What are the five Redis types?
---
String, hash, list, set, and sorted set. A string is one value, and INCR runs on it. A hash holds fields, with HSET and HGETALL. A list becomes a queue with LPUSH and LPOP. A set keeps unique members. A sorted set keeps a score with ZADD and returns order with ZRANGE.
:::

:::qa
Why do people call INCR atomic?
---
Two clients can call INCR together and each call still adds one. One client does not read an old number and erase the other update. GET later shows that total. Do not read and write in two separate commands, because that is a race.
:::

:::qa
When is a hash a better choice than a string?
---
When one key holds a few fields and you want to change one field. HSET user:7 city Pune changes only the city. Writing the whole profile again with SET touches the other fields too. When there is only one value, a string is enough.
:::

:::qa
What is the difference between a list and a log?
---
LPOP deletes the item. The second client does not read that same item. A log, such as a Kafka topic, does not delete the message when you read it. You can read again from an offset. Use a list for a queue. Use a log when you need to read again.
:::
