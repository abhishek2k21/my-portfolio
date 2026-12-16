---
title: "Redis types"
slug: redis-types
section: nosql-kafka
description: "String, list, hash, set, and sorted set each answer a different question. These are Java collections. No Redis process is running."
tags: ["redis", "string", "list", "hash", "set"]
code: java
template: concept
---

## Why it matters

The value of a key is not always one blob. Visits is a number, a queue is a line, a user's fields are a small map, and tags do not keep duplicates. The wrong type makes you migrate all the data later. An interviewer asks for the five types and one wrong example. Where you'll see this in a real job, a session, a cart, and a leaderboard sit on different keys with different types, and the command matches the type.

## Definition

Redis is a key-value store whose value has a type. The five common English names are string, list, hash, set, and sorted set. A sorted set is also called a zset. A string is text or a number. A list works at both ends. A hash is flat fields under one key. A set is unique membership. A zset keeps a unique member with a score.

A small example: `visits` 3 is a string. Adding `veg` twice leaves the set size at 1. `idli` at score 10 is one zset member.

## How it works

### A string is the whole value, and a list lives at the ends

A string works with `GET` and `SET`. `INCR` works when the value is an integer. On visits 3, `INCR` would make 4. In the first print, visits is set straight to 3. In the second program it grows from 0 twice and becomes 2. The two numbers are different examples. Do not mix them. A string is right when you want the whole value at once. A field inside is not a query. A whole session value can live in a string. For ten separate fields of a user, a hash is the direct fit.

A TTL, time to live, can sit on a string. The key disappears after some seconds. That is useful for a session. This program has no TTL, because a clock moves the test. When you write a TTL, pass the expiry as an argument. Do not read the system clock inside. Here the value stays while the process runs. The process ends, the map ends. Redis can also keep data on disk. Not here.

A list pushes and pops at both ends. `LPUSH` adds on the left. `LPOP` removes from the left. `RPUSH` and `RPOP` are for the right. Our deque pushes left with `addFirst`. First `a`, then `b`. `b` is on the left. `LPOP` returns `b`. Peek shows `a`. Use both ends the same way and it is a stack. Push one end and pop the other and it is a queue. Say the name. An index in the middle can be expensive on a long list. A Redis list is built for the head and the tail, not for random access. If you search the middle every day, a list is the wrong type. A job queue is a list, because you only want the next item.

### A hash changes one field, and a set drops the duplicate

A hash keeps many fields under one key. `HGET` of name brings only Asha, without touching city. `HSET` of city changes it and the name stays. In a string you replace the whole JSON. In a hash you change one field. This is direct when fields update separately. Hash fields are flat. A nested menu is not a hash's job. That is a document or a JSON string. Finding every city Pune will read every key. There is no secondary index in this simple model. If that city query is daily, a Redis hash is the wrong primary store. A hash is for when you already know the user id.

A set does not keep duplicates. Add `veg` twice and the size is 1. Tags, unique visitors, and processed ids sit here. A list keeps duplicates. A set does not. A simple set does not promise order. Our `LinkedHashSet` can keep print order. A Redis set does not give order. In an interview, do not promise order. The question is membership: is `veg` present. `SADD`, `SISMEMBER`, and `SREM` are command names. An intersection of two sets is not in this program. When you need order, take a zset. When you need a history of duplicates, take a list.

### The score gives the order

A zset keeps a member with one score. `ZADD` idli 10. The same member again updates the score. It does not become a second copy. A leaderboard, a delay by time, and top items sit here. With two members the smaller score or the larger comes first, depending on how you ask `ZRANGE`. We did not run a range. A set is unique without order. A zset is unique with score order. You can treat the score as time. A smaller score fires first. There is no clock here. The score 10 is fixed. Do not use a random score. When two members share a score, Redis can give lexicographic order. We have one member, so there is no tie.

Streams and bitmaps also exist. They are not in this chapter. Take them when the question is an ordered log of events or bits. A key prefix can say the type, such as `user:7` for a hash and `queue:orders` for a list. This is a convention. Redis does not force it. A wrong command, such as `GET` on a list, will error. The comment says `concept-model`. No Redis process is running. Persistence, a cluster, and a password are not in this file. When memory runs out, Redis can evict keys, by a maxmemory policy. That can be like LRU. No capacity is set here. There is no eviction print.

| | List | Set | Zset |
| --- | --- | --- | --- |
| What it is | An ordered line at both ends | Unique membership, no order | A unique member plus a score |
| Syntax | `LPUSH` then `LPOP` | `SADD`, the second veg is ignored | `ZADD` idli 10 |
| When to use | A queue or a stack, only the next item | Tags and processed ids | A leaderboard or time order |
| Speed or memory | A middle index is expensive on a long list | Membership is one check | Rank comes from the score |
| Common pitfall | A daily search of the middle | Promising an order | A random score moves the test |

Which one should you pick? If you only need the next item, pick a list. If you only need to know whether the item is present, pick a set. If you need rank or time, pick a zset. If the whole value moves together, pick a string, and if the fields update apart, pick a hash.

## Example

`INCR` runs twice and the list is built from the left. Will `LPOP` return `a` or `b`? Guess.

```java RedisListDemo.java run
public class RedisListDemo {
    public static void main(String[] args) {
        // concept-model: INCR and LPUSH/LPOP with plain Java. No Redis server.
        int visits = 0;
        visits += 1;
        visits += 1;
        java.util.ArrayDeque<String> queue = new java.util.ArrayDeque<>();
        queue.addFirst("a");
        queue.addFirst("b");
        String popped = queue.removeFirst();
        System.out.println("incr visits=" + visits);
        System.out.println("lpop=" + popped);
        System.out.println("left=" + queue.peekFirst());
    }
}
```

Who comes off the left first, `a` or `b`? Guess.
**Expected output**

```output
incr visits=2
lpop=b
left=a
```

Visits grew from 0 twice, so it is 2. This is not the example that sets visits to 3. `a` arrived on the left first, then `b` above it. `LPOP` removes `b`. `a` remains. Both ends are the same, so this is like a stack.

There are five lines. After adding `veg` twice, is the size 2 or 1? Guess.

```java RedisTypesDemo.java run
public class RedisTypesDemo {
    public static void main(String[] args) {
        // concept-model: Redis types shown with Java collections. Redis is not running.
        java.util.Map<String, String> strings = new java.util.LinkedHashMap<>();
        strings.put("visits", "3");
        java.util.List<String> list = new java.util.ArrayList<>();
        list.add("order-9");
        java.util.Map<String, String> hash = new java.util.LinkedHashMap<>();
        hash.put("name", "Asha");
        hash.put("city", "Pune");
        java.util.Set<String> tags = new java.util.LinkedHashSet<>();
        tags.add("veg");
        tags.add("veg");
        System.out.println("string visits=" + strings.get("visits"));
        System.out.println("list queue=" + list.get(0));
        System.out.println("hash name=" + hash.get("name") + " city=" + hash.get("city"));
        System.out.println("set size=" + tags.size());
        System.out.println("zset idli score=10");
    }
}
```

Is the set line 1 or 2? Guess.
**Expected output**

```output
string visits=3
list queue=order-9
hash name=Asha city=Pune
set size=1
zset idli score=10
```

The string visits is set straight to 3, not by `INCR`. The first list item is `order-9`. Hash name and city are separate fields. The set size is 1 because the second `veg` was ignored. The zset line shows the score. No Redis port opened.

Try it yourself. Set city to `Delhi` on the hash and do not touch the name. What does the name stay?

:::answer
The name stays `Asha`. `HSET` changes one field and does not replace the whole value. A string would make you write the whole JSON again. A city across users does not come from this hash. Use a hash when you already know the id.
:::

## Common mistakes

- Mixing the set of visits 3 with the `INCR` that reaches 2. They are different examples.
- Searching the middle of a long list every day. A list is for the head and the tail.
- Promising print order on a Redis set. A `LinkedHashSet` is not that promise.
- Putting a nested menu on a hash. A hash is flat fields.
- Reading a TTL from the clock in this program. The expiry should be an argument, not the system clock.

## Summary

- **String.** The whole value arrives at once. `INCR` grows an integer, and a field inside is not a query.
- **List.** After `LPUSH` of `a` then `b`, `LPOP` returns `b`, and a search of the middle is expensive.
- **Hash.** Updating one field does not erase the name. Use it when you know the id.
- **Set.** The second `veg` is ignored. The size stays 1, and there is no order promise.
- **Zset.** Idli stays at score 10. The same member is a new score, not a new copy.

The next chapter is Cache, lock, and rate, where the first read is a miss and the second request hears busy.

## Practice

1. What is the set size after adding `veg` twice?

:::answer
The size is 1. A set does not keep a duplicate. A list does. The question is membership, not order. A Redis set does not promise print order. If you need order, take a zset.
:::

2. After `LPUSH` of `a` then `b`, what does `LPOP` return?

:::answer
It returns `b`, because `b` is on the left. `a` remains. `addFirst` is a left push. If both ends are the same, it is a stack. For a queue, push and pop use different ends.
:::

## Interview Q&A

:::qa
When do you choose each of the five Redis types?
---
A string is for the whole value. A list is for the head and the tail, a queue or a stack. A hash is for fields when you know the id. A set is for unique membership. A zset is for unique plus score order. Do not put a search of the middle on a list. Do not put a nested menu on a hash. The wrong type is a migration later.
:::

:::qa
What is the difference between a hash and a document?
---
A hash is flat fields. Updating one field does not erase the whole value. A document can keep a nested array, such as a menu. A menu is not a hash's job. A hash does not find a city across users. Use it when you know the id. If a city query is daily, take a store with an index.
:::

:::qa
If both a set and a zset are unique, what is the difference?
---
A set only gives membership, not order. A zset keeps a score and ranks from that. The same member is a new score, not a second copy. A leaderboard is a zset. Tags are a set. A Redis set does not promise print order, even if a Java `LinkedHashSet` does. Do not change that guarantee.
:::

:::qa
Why are INCR and TTL not in one example?
---
`INCR` increases a number, without a clock. TTL asks for the system clock and moves the test. So TTL stays in words. When you write a TTL, pass the expiry as an argument. Do not read the clock inside. The program that reaches visits 2 is free of a clock. Setting visits straight to 3 is a different example.
:::
