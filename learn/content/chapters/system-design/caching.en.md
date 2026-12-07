---
title: "Caching"
slug: caching
section: system-design
description: "A menu with a TTL of 3 ticks prints 1 hit and 3 misses. Invalidation then prints 2 and 2."
tags: ["cache","ttl","invalidation"]
code: java
---

## Why it matters

The database is the source. A cache is a small fast copy with an expiry. A hit returns the copy and does not touch the source. A miss reads the source and fills the cache. If you never delete or expire the copy, the user sees yesterday's menu after the kitchen changed it. TTL is a clock. Invalidation is an explicit delete when the source changes. This chapter counts both.

## Definition

CacheTtl uses a map from key to the last tick the entry is fresh. TTL is 3. At tick 1, menu is missing, so it is a miss and the expiry becomes 4. At tick 2, 2 is still within 4, so it is a hit. At tick 5, 5 is past 4, so menu misses again and the expiry becomes 8. Fare at tick 5 is a first sight, a miss. The print is 1 hit and 3 misses. CacheInvalidate does not use a clock. It misses, hits, deletes, misses, and hits. Two hits and two misses. A stampede is many misses at once for the same key, all reading the database. A single-flight lock or a short stale-while-revalidate policy is the usual damper. The program does not simulate a stampede. It shows expiry and delete.

Use the same four moves on every design in this course. Requirements come first: who calls, what must succeed, and what is allowed to wait. The estimate comes second, and every input that is not a definition is a lesson assumption. It is not a company's traffic. Write the assumption beside the multiply so a reader can change it and run the arithmetic again. The high-level design is the diagram. One box is one machine or one store. One arrow is one hop. There is no circle of anonymous steps. The deep dive is the program the build runs. If it prints 7, the lesson is the division that produced 7. The trade-off is the sentence after the number: name what got faster and what got worse. A cache is faster and staler. A replica serves more reads and can lag. A shard shrinks the hot set and makes a join harder. If you cannot name the loss, the drawing is unfinished.

## Example

Brute force is one bigger box and a hope that it keeps up. The better step splits the work and still leaves one hot spot, one stale copy, or one retry that does the work twice. The optimal step is the diagram plus the program: boxes and arrows for the shape, and a number you can recompute from the lesson assumptions.

:::diagram
title: A hit never touches the database
caption: A hit never reaches the database. A miss reads the database and stores the result in the cache with a TTL.
lane: request | cache hit | return
lane: request | cache miss | database | fill cache
:::

Keys and ticks are menu, menu, menu, fare at times 1, 2, 5, 5. The TTL is 3.

```java CacheTtl.java run
public class CacheTtl {
    public static void main(String[] args) {
        // TTL is the tick when a stored menu stops being fresh
        java.util.HashMap<String, Integer> expiry = new java.util.HashMap<String, Integer>();
        int hits = 0;
        int misses = 0;
        String[] keys = {"menu", "menu", "menu", "fare"};
        int[] ticks = {1, 2, 5, 5};
        int ttl = 3;
        for (int i = 0; i < keys.length; i++) {
            Integer exp = expiry.get(keys[i]);
            if (exp != null && ticks[i] <= exp) {
                hits++;
            } else {
                misses++;
                expiry.put(keys[i], ticks[i] + ttl);
            }
        }
        System.out.println(hits + " " + misses);
    }
}
```

**Expected output**

```output
1 3
```

The map stores menu, serves one hit, deletes the key, and stores it again.

```java CacheInvalidate.java run
public class CacheInvalidate {
    public static void main(String[] args) {
        // invalidation deletes the entry so the next read misses
        java.util.HashMap<String, String> cache = new java.util.HashMap<String, String>();
        int hits = 0;
        int misses = 0;
        if (!cache.containsKey("menu")) { misses++; cache.put("menu", "v1"); }
        if (cache.containsKey("menu")) hits++; else { misses++; cache.put("menu", "v1"); }
        cache.remove("menu");
        if (!cache.containsKey("menu")) { misses++; cache.put("menu", "v2"); }
        if (cache.containsKey("menu")) hits++; else misses++;
        System.out.println(hits + " " + misses);
    }
}
```

**Expected output**

```output
2 2
```

Requirements: a repeated read of a fresh menu should skip the database, and a changed menu must not stay forever. Estimate: TTL of 3 ticks, four lookups. High-level design: request, cache, database on a miss. Deep dive: one hit, three misses, then two and two after a delete. Trade-off: a longer TTL saves database reads and serves staler data. Invalidation is fresher and needs a reliable signal from the writer.

Speak the design in an order a listener can check. Start with the requirement in one sentence: what must succeed, and what may wait. Then read the assumption out loud, including the unit. A rate per second is not the same claim as a count per day. The program's print is the next sentence, and a pencil should reach it. If the print is a count of machines, say the division and the round-up. If it is a lag, say the subtraction. If it is a remainder, say the modulus. If it is a product, say each factor. The diagram comes after the number so the boxes explain a result. Point at one box and say what it stores. Point at one arrow and say what it carries. Then say the trade-off as a loss: name what got worse because something else got better. A cache is faster and can be stale. A replica adds reads and can lag. A shard shrinks a machine and forces some queries to ask every slice. Stop there. A vendor name does not make the number more real. If the listener changes one input, recompute before you defend the old print. The person who can recompute understood the chapter. The person who memorized 7, or 75, or 140, without the inputs, will miss as soon as the assumption moves. Keep the concept-model label when the file is a stand-in. A loop that refuses five writes is not a partitioned cluster. Calling it one is a worse mistake than the refusal. Write the unit beside the print before you move to the next box. Say whether that number is a count of machines, a duration in seconds, or a size in bytes, so two different units never get added.

## Dry run

Tick 1 menu: miss, fresh until 4. Tick 2 menu: hit. Tick 5 menu: miss, fresh until 8. Tick 5 fare: miss. Print 1 3. Second file: miss and store, hit, delete, miss and store, hit. Print 2 2. Read the print again and check each digit against that walk before you trust the diagram.

## Common mistakes

- Treating a hit as proof the value matches the database. It matches the copy until TTL or a delete.
- Forgetting that many misses at one expiry can stampede the database.
- Caching a value that is different for every user under one shared key.
- Deleting the database row and leaving the cache entry in place.

## Summary

- A hit returns the copy. A miss reads the source and fills the cache.
- With TTL 3, the four lookups print 1 hit and 3 misses.
- Invalidation deletes the key. The next read is a miss. The file prints 2 2.
- A long TTL saves reads and serves older data.
- A stampede is many misses for one key at the same moment.

## Practice

1. What does CacheTtl print?

:::answer
1 3. Only the menu lookup at tick 2 is inside the expiry. The other three lookups miss.
:::

2. What does CacheInvalidate print?

:::answer
2 2. Two reads find the key, and two reads find it missing, one of those after the delete.
:::

3. What is a cache stampede?

:::answer
Many requests miss the same key together and all read the database. One of them should fill the cache, not all of them.
:::

## Interview Q&A

:::qa
Why does tick 5 miss menu?
---
The entry stored at tick 1 is fresh until tick 4. Tick 5 is later, so the copy is stale and the lookup counts as a miss.
:::

:::qa
Who is allowed to delete the cache entry?
---
The writer that changed the source, or a TTL. A reader that only hits should not be the only path that learns about a change.
:::

:::qa
What does one shared key get wrong?
---
Two users with different menus would overwrite each other. The key has to include whatever makes the value different.
:::

:::qa
Does a cache replace the database?
---
No. The database remains the source. The cache is a copy you can drop. After a drop, the next read misses and fills again.
:::

:::qa
What is the trade-off of a longer TTL?
---
Fewer database reads, and a longer window where the copy disagrees with the source.
:::

## Problems

Read these next. They are the AWS, PostgreSQL, HTTP, MDN, and Redis pages behind this course.

1. [Elastic Load Balancing](https://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/how-elastic-load-balancing-works.html)
2. [CloudFront](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Introduction.html)
3. [SQS](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/welcome.html)
4. [DynamoDB partitions](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.Partitions.html)
5. [PostgreSQL high availability](https://www.postgresql.org/docs/current/high-availability.html)
6. [HTTP semantics](https://www.rfc-editor.org/rfc/rfc9110.html)
7. [HTTP status codes](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status)
8. [Redis client-side caching](https://redis.io/docs/latest/develop/use/client-side-caching/)
