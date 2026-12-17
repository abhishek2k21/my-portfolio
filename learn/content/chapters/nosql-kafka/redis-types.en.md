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

Redis is a key-value store, but the shape of the value changes the command. A counter asks for `INCR`. A user's name and city ask for `HSET`. A queue asks for `LPUSH`. A score asks for `ZADD`. The wrong command errors, such as `GET` on a list. An interviewer asks for the five types and one command each. Where you'll see this in a real job, a session is a string, a profile is a hash, and a leaderboard is a sorted set.

## Definition

A Redis type is the shape of the value under one key. In English they are string, hash, list, set, and sorted set. A string is one value, such as the count in `visits`. A hash is a small map of fields, such as the name and city of `user:7`. A list pushes and pops at the ends. A sorted set orders members by score.

A small example: `INCR visits` moves 1 to 2. `HGETALL user:7` returns both name and city. They are not the same type.

## How it works

### A string counter and expiry

`SET visits 1` creates the key. `INCR visits` makes it 2. `INCR` is atomic, which means two clients can call it together and the count still grows by one each time. One update is not lost. `GET visits` returns that number as a string. Redis stores numbers as strings too, and `INCR` reads them as numbers.

`EXPIRE visits 60` gives the key a life of 60 seconds. `TTL visits` shows the time left. When the time ends, the key is gone. A session dies this way. Without `EXPIRE` the key stays until you `DEL` it, or until a memory policy removes it.

### Hash, list, and sorted set

`HSET user:7 name Asha city Pune` writes two fields. `HGET user:7 name` returns only Asha. `HGETALL` returns both fields. Take a hash when one key holds a few fields and you want to change one field. Writing the whole string again with `SET` is expensive for that one field.

`LPUSH queue:orders fee` pushes on the left of the list. `LPOP` takes from the left. A queue pop deletes the item. Two clients do not both read the same item, because pop already removed it. This is not a log. A log comes after the next chapter, in Kafka, where reading does not delete the message.

`ZADD scores 86 Meera` gives member Meera the score 86. `ZRANGE scores 0 -1 WITHSCORES` returns every member in score order. `0` is the first and `-1` is the last. A leaderboard is this command. A set without scores only keeps unique members. Take a sorted set when the order comes from a score.

| | String | Hash | List | Sorted set |
| --- | --- | --- | --- | --- |
| What it is | One value | A map of fields | An ordered queue | Members ordered by score |
| Syntax | `INCR`, `GET` | `HSET`, `HGETALL` | `LPUSH`, `LPOP` | `ZADD`, `ZRANGE` |
| When to use | Counter, session | Profile fields | A queue that deletes | A leaderboard |
| Speed or memory | One key | Update one field | Cheap at the ends | Order by score |
| Common pitfall | `GET` on a list | SET of the whole string | Treating pop as a log | Forgetting the score |

Which one should you pick? A string for a counter, a hash for a profile, a list for a queue, and a sorted set for a leaderboard.

A key name can hint at the type, such as `visits` for a string, `user:7` for a hash, `queue:orders` for a list, and `scores` for a sorted set. That is your convention. Redis does not force the type from the name. The wrong command still errors. If you `SET` a key and later `LPUSH` on it, the type cannot change until you `DEL` it. So choose the name on purpose. Streams and bitmaps also exist. Take them when the question is an ordered log of events or bits. The four types in this chapter are enough for a daily screen. The memory policy, `maxmemory`, evicts keys when RAM is full. `EXPIRE` is different. Expiry dies by time. The policy dies under pressure.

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
