---
title: "Caching"
slug: caching
section: system-design
description: "A menu with a TTL of 3 ticks prints 1 hit and 3 misses, and invalidation then prints 2 and 2."
tags: ["cache","ttl","invalidation"]
code: java
---

## Why it matters

The database is the source. Computing the same menu again on every ask is slow. Keep a copy and the next ask does not compute it again. If you never delete or expire that copy, the user sees the old menu after the source has changed. A clock is one way. A direct delete is the other way, when the source changes. The first program counts the clock. The second program counts the delete. Where you'll see this in a real job is a fast screen that still shows old data.

## Definition

A cache is a small fast copy of an answer you just computed, so the next ask does not recompute it.

A hit returns the copy. A hit does not touch the source. A miss reads the source. A miss fills the cache. TTL is the clock for how long the copy stays fresh. Invalidation is a direct delete when the source changes.

The first program keeps a map from a key to the last tick when the entry is fresh. The TTL is 3. At tick 1 the menu is missing. That is a miss. The expiry becomes 4. At tick 2, 2 is still inside 4. That is a hit. At tick 5, 5 is after 4. The menu misses again. The expiry becomes 8. At tick 5 the fare is seen for the first time. That is a miss. The print is 1 hit and 3 misses.

The second program does not use the clock. It misses, hits, deletes, misses, and hits. Two hits and two misses. The print is 2 2. The first value is v1. The value after the delete is v2.

A stampede is many misses of the same key at the same moment. All of them read the database. A single-flight lock, or a short stale-while-revalidate policy, is the usual damper. The program does not show a stampede. It shows expiry and delete.

The requirement is concrete. A repeated read of a fresh menu should leave the database alone. A changed menu should not stay forever. The estimate is a TTL of 3 ticks. There are four lookups. This is not a company's traffic.

## Example

Brute means the first simple try. Here the brute try is a database read on every ask. You hope the source will always stay fast. That hope fails under load.

Better means a step that improves the try and still leaves a problem. The better step keeps a copy and never deletes it. The next ask is fast. The user sees the old menu after the source has changed.

Optimal means the way you can recompute from the lesson numbers. The optimal step is the diagram plus the programs. One program prints 1 3. The other program prints 2 2.

:::diagram
title: A hit never touches the database
caption: A hit never reaches the database. A miss reads the database and stores the result in the cache with a TTL.
lane: request | cache hit | return
lane: request | cache miss | database | fill cache
:::

The keys are menu, menu, menu, and fare. The ticks are 1, 2, 5, and 5. The TTL is 3.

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

The map keeps the menu, gives one hit, deletes the key, and stores it again.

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

The arithmetic in CacheTtl is tick against expiry. Tick 1, the menu is missing. Miss. The expiry is 1 plus 3, which is 4. Tick 2, menu, 2 is still less than or equal to 4. Hit. Tick 5, menu, 5 is after 4. Miss. The new expiry is 5 plus 3, which is 8. Tick 5, fare, first time. Miss. Hits are 1. Misses are 3. The print is 1 3.

The arithmetic in CacheInvalidate is the delete. The first read finds the menu missing. Miss. Store v1. The second read finds the key. Hit. Then remove. The third read finds it missing. Miss. Store v2. The fourth read finds the key. Hit. Hits are 2. Misses are 2. The print is 2 2.

Read the diagram. The upper lane goes from request to cache hit to return. The database is not on that lane. The lower lane goes from request to cache miss to database to fill cache. A hit does not touch the source. A miss reads the source and fills the copy.

The trade-off has two sides. A long TTL saves database reads. It also serves old data. Invalidation is fresh. It needs a reliable signal from the writer. If you name only the speed, the design is unfinished. Name the old menu too.

Say the design in this order. The requirement comes first. A repeated fresh read leaves the database alone. A changed menu does not stay. Then the assumptions. TTL 3. Ticks 1, 2, 5, and 5. Keys menu and fare. Then the print. 1 3 is the clock. 2 2 is the delete. Then the diagram. Put a finger on the hit lane. Put a finger on the miss lane.

If the listener changes the TTL of 3, do not keep the old 1 3. Run the ticks again. A person who memorizes 7, or 75, or 140, without the inputs, misses as soon as an assumption moves. A person who can recompute has understood the chapter.

Write the unit beside the print. 1 and 3 are counts of hits and misses. They are not milliseconds. They are not machines. Do not add two different units. A vendor name does not make the number more real.

If a file is only a small stand-in, label it concept-model. A loop that refuses five writes is not a partitioned cluster. This program is not running a cluster. It prints 1 3 and 2 2.

Remember one more failure. Many requests can miss the same key at the same moment and all read the database. That is a stampede. One of them should fill the cache. Not all of them. A shared key is also wrong when two users have different menus. The key must contain whatever makes the value different.

## Dry run

Tick 1, menu. Miss. Fresh until 4. Tick 2, menu. 2 is inside 4. Hit. Tick 5, menu. 5 is after 4. Miss. Fresh until 8. Tick 5, fare. Miss. Print 1 3. In the second file, miss and store v1. Then hit. Then delete. Then miss and store v2. Then hit. Print 2 2. Read the print again. Match each digit to this walk. Look at the diagram after the hit lane does not touch the database.

## Common mistakes

- Treating a hit as proof that the value came from the database. It came from the copy, until the TTL or the delete. The hit at tick 2 does not touch the source.
- Forgetting that many misses at one expiry can stampede the database. Letting all of them read is wrong.
- Caching a different value for each user under one shared key. Two menus will overwrite each other.
- Deleting the database row and leaving the cache entry in place. The next read serves the old copy until a delete happens.

## Summary

- A cache is a small fast copy. A hit returns the copy. A miss reads the source and fills the cache.
- Four lookups with a TTL of 3 print 1 hit and 3 misses. Only the menu at tick 2 is fresh.
- Invalidation deletes the key. The next read is a miss. The second file prints 2 2, with v2 after v1.
- A long TTL saves reads and serves old data. A delete is fresh and needs a signal from the writer.
- A stampede is many misses of one key at one moment. One of them should fill the copy, and the rest should not all read the database.

The next chapter looks at a copy kept at the edge. Here the copy is still a map in this process.

## Practice

1. What does CacheTtl print?

:::answer
1 3. Only the menu lookup at tick 2 is inside expiry 4. Tick 1, the menu at tick 5, and the fare at tick 5 all miss. That is three misses and one hit.
:::

2. What does CacheInvalidate print?

:::answer
2 2. Two reads find the key, and two reads find it missing. One miss is at the start. One miss is after the delete. The values are v1 and then v2.
:::

3. What is a cache stampede?

:::answer
Many requests miss the same key at the same time and all read the database. One of them should fill the cache, not all of them. A single-flight lock is that damper.
:::

## Interview Q&A

:::qa
Why does the menu at tick 5 miss?
---
The entry stored at tick 1 is fresh until tick 4. The TTL is 3, so 1 plus 3 is 4. Tick 5 is later. The copy is old and the lookup counts as a miss. The new expiry becomes 8, which is 5 plus 3.
:::

:::qa
Who can delete a cache entry?
---
The writer that changed the source, or the TTL. A reader that only hits should not be the only path that hears about a change. After remove, the next read in CacheInvalidate misses and stores v2.
:::

:::qa
What does one shared key get wrong?
---
Two users with different menus will overwrite each other. The key must contain whatever makes the value different. Writing only menu is not enough when two people have different menus. A different key keeps a different copy.
:::

:::qa
Is the cache a replacement for the database?
---
No. The database stays the source. The cache is a copy you can drop. After the drop, the next read misses and then fills again. A hit comes from the copy, not from the source, until the TTL or a delete.
:::

:::qa
What is the trade-off of a long TTL?
---
Fewer database reads, and a longer window where the copy differs from the source. A TTL of 3 is the clock in this lesson. Make it longer and the miss at tick 5 can become a hit, and the old menu stays. This is a lesson number you can recompute from the inputs.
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
