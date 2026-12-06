---
title: "Redis types"
slug: redis-types
section: nosql-kafka
description: "See string, list, hash, set, and sorted set through Java collections. No Redis server is running."
tags: [redis, string, list, hash, set]
---

## Introduction

Redis is a key-value store whose value is not only a blob. The value has a type. A string is text or a number, such as visits 3. A list is an ordered line, such as a queue. A hash is a small map, such as a user's name and city. A set holds unique items, so adding veg twice leaves size 1. A sorted set, called a zset, keeps a member with a score, such as idli at score 10. This file is not a cache from PhonePe. The program is a concept model.

The second program shows INCR and a list. Visits grows from 0 twice and becomes 2. The list pushes a first, then b, from the left. LPOP removes b, because b arrived later and sits on the left. What remains is a. These are Redis command names, without a server. A Java ArrayDeque pushes on the left. When you run a real redis-cli, the names stay the same. Here the output is fixed.

## 1. String and list

:::company
name: PhonePe
url: https://www.phonepe.com
hi: PhonePe ki public site https://www.phonepe.com/ UPI payment ka public description deti hai. Is chapter ke numbers lesson values hain, PhonePe ka private data nahi.
en: PhonePe's public site at https://www.phonepe.com/ describes UPI payments a person sends from a phone. The numbers in this chapter are lesson values, not private data from PhonePe.
:::

:::steps
title: String and list
subtitle: Like PhonePe showing visits and a queue kept as different types
nodes: Key | Value | Incr
captions: visits | 3 | plus one
pill: ok | focus
step: 1. Key | The key is visits. | focus: 0
step: 2. Value | The value 3 can be stored as text. | focus: 1
step: 3. Incr | Incr treats it as a number and adds one. | focus: 2
:::

### 1.1 A string is one value

:::steps
title: A string is one value
subtitle: Like PhonePe and A string is one value
nodes: Key | Value | Incr
captions: visits | 3 | plus one
pill: ok | focus
step: 1. Key | The key is visits. | focus: 0
step: 2. Value | The value 3 can be stored as text. | focus: 1
step: 3. Incr | Incr treats it as a number and adds one. | focus: 2
:::

A Redis string works with GET and SET. INCR works when the value is an integer. On visits 3, INCR would make 4. In the first print, visits is set straight to 3. In the second program INCR reaches 2. Do not mix the two. A string is right when you want the whole value at once. A field inside is not a query. That key-value cost is here too. You can keep a whole session value in a string. For ten fields of a user, a hash is better.

A TTL, time to live, can sit on a string. The key disappears after some seconds. That is useful for a session. This program has no TTL, because a clock moves the test, as in the hold chapter. When you write a TTL, pass the expiry as an argument. Do not read the system clock inside. For now the value stays while the process runs. The process ends, the map ends. Redis can also keep data on disk. Not here.

### 1.2 List left and right

:::steps
title: List left and right
subtitle: Like PhonePe and List left and right
nodes: Push | Pop | Left
captions: b on left | lpop | a
pill: ok | focus
step: 1. Push | Push puts b on the left, after a. | focus: 0
step: 2. Pop | Pop removes b from the left. | focus: 1
step: 3. Left | a remains on the left. | focus: 2
:::

A Redis list pushes and pops at both ends. LPUSH adds on the left. LPOP removes from the left. RPUSH and RPOP are for the right. Our deque pushes left with addFirst. First a, then b. b is on the left. LPOP returns b. Peek shows a. The print is incr visits=2, lpop=b, left=a. This can be a queue or a stack, depending on which end you use. Use both ends the same way and it is a stack. Push one end and pop the other and it is a queue. Say the name.

Reading the middle of a list by index can be O of n on a long list. A Redis list is built for the head and the tail, not for random access. If you search the middle every day, a list is the wrong type. Think about a hash or a sorted set. A job queue is a list, because you only want the next item. Not a search of the middle. This is a question of choosing a type, not of memorizing a command.

INCR makes visits 2. LPOP removes b and a remains.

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

**Expected output**

```output
incr visits=2
lpop=b
left=a
```

## 2. Hash and set

:::company
name: PhonePe
url: https://www.phonepe.com
hi: PhonePe ki public site https://www.phonepe.com/ UPI payment ka public description deti hai. Is chapter ke numbers lesson values hain, PhonePe ka private data nahi.
en: PhonePe's public site at https://www.phonepe.com/ describes UPI payments a person sends from a phone. The numbers in this chapter are lesson values, not private data from PhonePe.
:::

:::steps
title: Hash and set
subtitle: Like PhonePe showing user fields and a unique tag
nodes: Key | Field | Get
captions: user | name | Asha
pill: ok | focus
step: 1. Key | The key is the user, like one Redis key. | focus: 0
step: 2. Field | Fields name and city are inside. | focus: 1
step: 3. Get | Get of name returns Asha, not the whole value. | focus: 2
:::

### 2.1 A hash is a small map

:::steps
title: A hash is a small map
subtitle: Like PhonePe and A hash is a small map
nodes: Key | Field | Get
captions: user | name | Asha
pill: ok | focus
step: 1. Key | The key is the user, like one Redis key. | focus: 0
step: 2. Field | Fields name and city are inside. | focus: 1
step: 3. Get | Get of name returns Asha, not the whole value. | focus: 2
:::

A hash keeps many fields under one key. HGET of name brings only Asha, without touching city. HSET of city changes it and the name stays. In a string you replace the whole JSON. In a hash you replace one field. This is better when fields update separately. The print hash name=Asha city=Pune shows this. The difference from a document: hash fields are flat, not a nested array. A menu list is not a hash's job. That is a document or a JSON string.

You do not get a query of one hash field across users. Finding every city Pune will read every key. There is no secondary index in this simple model. If that question is daily, a Redis hash is the wrong primary store. Use a table or a document with an index on city. A hash is for when you already know the user id and you want its fields. If you do not know the id, a hash does not help.

### 2.2 A set is unique

:::steps
title: A set is unique
subtitle: Like PhonePe and A set is unique
nodes: Add | Again | Size
captions: veg | veg | 1
pill: ok | focus
step: 1. Add | Add puts veg into the set the first time. | focus: 0
step: 2. Again | Again ignores the same veg the second time. | focus: 1
step: 3. Size | The size stays 1. | focus: 2
:::

A set does not keep duplicates. Add veg twice and the size is 1. Tags, unique visitors, and processed ids sit here. A list keeps duplicates. A set does not. A simple set does not promise order. Our LinkedHashSet can keep print order. A Redis set does not give order. In an interview, do not promise order. Ask membership: is veg present? Yes or no. That is the question.

SADD, SISMEMBER, and SREM are command names. An intersection finds what two sets share. There is no intersection in our program. The idea is the common part of veg and spicy. When you need order, take a sorted set, not a set. When you need a history of duplicates, take a list. If the type is wrong you migrate all the data later. First the question: do you need unique, or order, or fields?

## 3. Sorted set

:::company
name: PhonePe
url: https://www.phonepe.com
hi: PhonePe ki public site https://www.phonepe.com/ UPI payment ka public description deti hai. Is chapter ke numbers lesson values hain, PhonePe ka private data nahi.
en: PhonePe's public site at https://www.phonepe.com/ describes UPI payments a person sends from a phone. The numbers in this chapter are lesson values, not private data from PhonePe.
:::

:::steps
title: Sorted set
subtitle: Like PhonePe showing idli kept with score 10
nodes: Member | Score | Rank
captions: idli | 10 | by score
pill: ok | focus
step: 1. Member | The member is idli. | focus: 0
step: 2. Score | Score 10 is that member's number. | focus: 1
step: 3. Rank | Rank comes from the score, not from insert order. | focus: 2
:::

### 3.1 The score gives order

:::steps
title: The score gives order
subtitle: Like PhonePe and The score gives order
nodes: Member | Score | Rank
captions: idli | 10 | by score
pill: ok | focus
step: 1. Member | The member is idli. | focus: 0
step: 2. Score | Score 10 is that member's number. | focus: 1
step: 3. Rank | Rank comes from the score, not from insert order. | focus: 2
:::

A zset keeps a member with one score. ZADD idli 10. The same member again updates the score. It does not become a second copy. A leaderboard, a delay queue by time, and top items sit here. The print zset idli score=10 shows one member. With two members the smaller score or the larger comes first, depending on how you ask ZRANGE. We did not run a range. The name is enough: a set is unique without order, and a zset is unique with score order.

You can treat the score as time, in milliseconds. A smaller score fires first. That is the delay idea. There is no clock here. The score 10 is fixed. Do not use a random score. The test will move. When two members share a score, Redis can give lexicographic order. We have one member, so there is no tie. Read the tie guarantee when two scores are equal. One line is enough now.

### 3.2 Five types in one print

:::steps
title: Five types in one print
subtitle: Like PhonePe and Five types in one print
nodes: String | List | Hash
captions: visits | queue | user
pill: ok | focus
step: 1. String | The string visits is 3. | focus: 0
step: 2. List | The list queue is order-9. | focus: 1
step: 3. Hash | The hash shows name and city together. | focus: 2
:::

RedisTypesDemo prints five lines. The set size is 1 because veg was added twice. The zset line shows the score. These are five common Redis types. Streams and bitmaps also exist. They are not in this chapter. Take them when the question is an ordered log of events or bits. Five are enough for one interview. Choosing the wrong type is a migration later. Write the question first, then the type.

A key prefix can say the type, such as user:7 for a hash and queue:orders for a list. This is a convention. Redis does not force it. A wrong command, such as GET on a list, will error. Remember the type from the key name so the team does not mix them. In our print the prefix is simple. In production a team writes prefixes on one page. That page is not here.

Five types print. The set size is 1 because veg was added twice.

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

**Expected output**

```output
string visits=3
list queue=order-9
hash name=Asha city=Pune
set size=1
zset idli score=10
```

## 4. There is no server

:::company
name: PhonePe
url: https://www.phonepe.com
hi: PhonePe ki public site https://www.phonepe.com/ UPI payment ka public description deti hai. Is chapter ke numbers lesson values hain, PhonePe ka private data nahi.
en: PhonePe's public site at https://www.phonepe.com/ describes UPI payments a person sends from a phone. The numbers in this chapter are lesson values, not private data from PhonePe.
:::

:::steps
title: There is no server
subtitle: Like PhonePe showing collections not started as a Redis server
nodes: Map | Port | Name
captions: java | closed | commands
pill: ok | focus
step: 1. Map | The map is Java. | focus: 0
step: 2. Port | A Redis port did not open. | focus: 1
step: 3. Name | The names are the commands a cli would use. | focus: 2
:::

### 4.1 Concept model

:::steps
title: Concept model
subtitle: Like PhonePe and Concept model
nodes: Map | Port | Name
captions: java | closed | commands
pill: ok | focus
step: 1. Map | The map is Java. | focus: 0
step: 2. Port | A Redis port did not open. | focus: 1
step: 3. Name | The names are the commands a cli would use. | focus: 2
:::

The comment says concept-model. The page will not claim that redis-server ran. You are recognizing types. When you run Redis locally, INCR and LPUSH will do the same work these numbers show, if you give the same order. Persistence, a cluster, and a password are not in this file. Read them when you need the data after the process. For now the map is inside the process.

When memory runs out, Redis can evict keys, by a maxmemory policy. That can be like LRU. We did not set a capacity. The types chapter is not the eviction chapter. LRU already appeared, in its own cache. Redis policy is a separate setting. Do not turn them into one number. There is no eviction print here.

### 4.2 Next is a pattern

:::steps
title: Next is a pattern
subtitle: Like PhonePe and Next is a pattern
nodes: Aside | Lock | Limit
captions: miss fill | seat | two
pill: ok | focus
step: 1. Aside | Aside fills from the store on a cache miss. | focus: 0
step: 2. Lock | A lock gives one seat to one owner. | focus: 1
step: 3. Limit | A limit stops after two allows. | focus: 2
:::

After types, patterns arrive. Cache-aside, a lock, and a rate limit will be code in the next chapter, still without a Redis server. There menu:1 will miss the first time and hit the second. A seat lock will tell the second request busy. After 2 the rate will say limited. Types end here. String, list, hash, set, zset. INCR 2. LPOP b.

In an interview, when you choose a type, also say one wrong example. A search of the middle is not a list. Unique order is not a set. It is a zset. Fields are a hash. A whole JSON is a string. Refusing these three makes you strong. We are not writing their key list.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: A Redis string is one value. INCR adds one when it is an integer. | visits becomes 2.
line: LPUSH on the left, then LPOP, returns the latest push. | b then a remains.
line: A hash updates one field. A string replaces the whole value. | name and city.
line: A set ignores the second veg. The size stays one. | Unique.
line: A sorted set keeps idli with score ten. | Order by score.
line: These collections are a concept model. Redis is not running. | No port.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. String and list.** A Redis string works with GET and SET. INCR works when the value is an integer. On visits 3, INCR would make 4. In the first print, visits is set straight to 3. In the second program INCR reaches 2. Do not mix the two. A string is right when you want the whole value at once. A field inside is not a query. That key-value cost is here too. You can keep a whole session value in a string. For ten fields of a user, a hash is better.
- **2. Hash and set.** A hash keeps many fields under one key. HGET of name brings only Asha, without touching city. HSET of city changes it and the name stays. In a string you replace the whole JSON. In a hash you replace one field. This is better when fields update separately. The print hash name=Asha city=Pune shows this. The difference from a document: hash fields are flat, not a nested array. A menu list is not a hash's job. That is a document or a JSON string.
- **3. Sorted set.** A zset keeps a member with one score. ZADD idli 10. The same member again updates the score. It does not become a second copy. A leaderboard, a delay queue by time, and top items sit here. The print zset idli score=10 shows one member. With two members the smaller score or the larger comes first, depending on how you ask ZRANGE. We did not run a range. The name is enough: a set is unique without order, and a zset is unique with score order.
- **4. There is no server.** The comment says concept-model. The page will not claim that redis-server ran. You are recognizing types. When you run Redis locally, INCR and LPUSH will do the same work these numbers show, if you give the same order. Persistence, a cluster, and a password are not in this file. Read them when you need the data after the process. For now the map is inside the process.

## Practice Questions

1. What is the set size after adding veg twice?

:::answer
**Answer:** 1. A set does not keep a duplicate.

1. A list keeps duplicates.
2. A set's question is membership.
3. Do not promise order on a simple set.

**Edges:** If you need order, use a zset.
:::

2. After LPUSH a then b, what does LPOP return?

:::answer
**Answer:** b. b is on the left. a remains.

1. addFirst is a left push.
2. If both ends are the same, it is a stack.
3. For a queue, push and pop use different ends.

**Edges:** A search of the middle is expensive on a long list.
:::

3. When is a hash better than a string?

:::answer
**Answer:** When fields update separately. HSET of city does not erase the name.

1. A string replaces the whole JSON.
2. A hash is flat fields, not a nested menu.
3. A hash does not find a city across users.

**Edges:** Use a hash when you know the id.
:::

4. What is INCR of visits twice?

:::answer
**Answer:** 2. It started at 0.

1. The value should be an integer.
2. In the first print visits is set straight to 3.
3. The two numbers are different examples.

**Edges:** TTL is not in this program, because of the clock.
:::

5. How is a zset different from a set?

:::answer
**Answer:** Both are unique. A zset orders by score. A set does not give order.

1. idli has score 10.
2. The same member gets a new score, not a new copy.
3. A leaderboard sits here.

**Edges:** Do not use a random score.
:::

6. Why is this not redis-server?

:::answer
**Answer:** These are Java collections. No port opened. The comment says concept-model.

1. The command names are the same.
2. Persistence is not in this file.
3. Eviction does not print here.

**Edges:** A key prefix is a convention, not a force.
:::

## Assignment

Write a concept model: INCR a string visits twice, LPUSH a then b and LPOP on a list, a hash user with name Asha and city Pune, veg added twice to a set with size 1, and a zset idli at score 10. Keep the same output as the chapter programs. In a comment, say why a search of the middle is wrong on a list. Do not open a socket.

## Q&A

:::qa
When do you choose each of the five Redis types?
---
A string is for the whole value. A list is for the head and the tail, a queue or a stack. A hash is for fields when you know the id. A set is for unique membership. A zset is for unique plus score order.

Do not put a search of the middle on a list. Do not ask a set for order. Do not put a nested menu on a hash. The wrong type is a migration later. The question first, then the type.
:::

:::qa
What is the order of LPUSH and LPOP?
---
First a is on the left, then b is on the left above a. LPOP removes b. a remains. If both ends are the same, it is a stack. Different ends make a queue.

An index in the middle of a long list can be expensive. A job queue is fine because you only want the next item. Do not choose a list for random access.
:::

:::qa
What is the difference between a hash and a document?
---
A hash is flat fields. Updating one field does not erase the whole value. A document can keep a nested array, such as a menu. A menu is not a hash's job.

A hash does not find a city across users. Use it when you know the id. If a city query is daily, take a store with an index.
:::

:::qa
If both a set and a zset are unique, what is the difference?
---
A set only gives membership, not order. A zset keeps a score and ranks from that. The same member is a new score, not a second copy.

A leaderboard is a zset. Tags are a set. A Redis set does not promise print order, even if a Java LinkedHashSet does. Do not change that guarantee.
:::

:::qa
Why were INCR and TTL not mixed in one example?
---
INCR increases a number, without a clock. TTL asks for the system clock and moves the test. So TTL stays in words.

When you write a TTL, pass the expiry as an argument. Do not read the clock inside. The program that reaches visits 2 is free of a clock. Setting visits straight to 3 is a different example.
:::

:::qa
Why is this not a Redis server?
---
These are a Java map, list, and set. No port opened. The comment says concept-model. The command names are like a cli. The process is not Redis.

Persistence and a cluster are not in this file. Eviction is not either. LRU was a separate chapter. Types end here. The next chapter is cache-aside, a lock, and a rate limit.
:::

