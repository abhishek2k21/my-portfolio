---
title: "Back-of-the-envelope estimation"
slug: estimation
section: system-design
description: "1000 users taking 20 actions print 20000 requests, and 20000 rows, 500 bytes, and 2 copies print 20000000 bytes."
tags: ["estimation","assumption","storage"]
code: java
---

## Why it matters

Without a number a design cannot choose a database, a copy, or a machine count. You have to show the multiply a listener can check. In this lesson 1000 users times 20 actions is 20000 requests. That is not a measurement. 20000 rows times 500 bytes times 2 copies is 20000000 bytes. Change an assumption and the product changes. That is the skill. Where you'll see this in a real job is the moment someone asks how much disk you need. A round number you cannot recompute is only a guess with a unit on it.

## Definition

Estimation is the multiply you show. Label every input as an assumption.

DailyRequests multiplies 1000 by 20 and prints 20000. Say the unit. These are the requests of the period you assumed. A day applies only when you said the 20 actions are per day. The file does not say per second. Do not divide by 86400 until you say that step out loud. 86400 is the number of seconds in one day. Without that sentence the division builds the wrong unit.

StorageBytes multiplies 20000 rows by 500 bytes and by 2 copies. The print is 20000000. The 2 is a primary plus one replica. A third copy changes the product. Remove the replica and the copies become 1. The bytes halve to 10000000. 20000 times 500 is 10000000 first. Then times 2.

Powers of ten keep the arithmetic checkable. Round after the multiply. Not before. Otherwise you hide the assumption inside the rounding. The earlier chapters used the same habit on 2500, on 75 ms, and on 5 tokens. Label the input. Run the operation. Read the print.

The requirement is this. You can defend a machine count or a disk size from inputs the listener can change. This is not a company's traffic.

## Example

Brute means the first simple try. Here the brute try is a round number with a unit pasted on. You cannot recompute it. The listener cannot check it.

Better means a step that improves the try and still leaves a problem. The better step multiplies. It still rounds each input before the multiply. The real product stays hidden.

Optimal means the way you can recompute from the lesson numbers. The optimal step is the diagram plus the programs. One program prints 20000. The other program prints 20000000.

:::diagram
title: Lesson numbers, not a company's traffic
caption: These are lesson assumptions. If 10 percent of 1 million accounts are active in a day, that is 100 thousand daily actives. The rest of the estimate starts from that number.
lane: 1 million users | 10 percent active | 100 thousand a day
:::

Lesson assumption: 1000 users, 20 actions each. The print is the product.

```java DailyRequests.java run
public class DailyRequests {
    public static void main(String[] args) {
        // lesson assumption, not a company's private traffic
        int users = 1000;
        int actions = 20;
        int requests = users * actions;
        System.out.println(requests);
    }
}
```

**Expected output**

```output
20000
```

Lesson assumption: 20000 rows, 500 bytes each, one primary and one replica.

```java StorageBytes.java run
public class StorageBytes {
    public static void main(String[] args) {
        // lesson assumption: 20000 rows, 500 bytes each, primary plus one replica
        long records = 20000L;
        int bytesEach = 500;
        int copies = 2;
        System.out.println(records * bytesEach * copies);
    }
}
```

**Expected output**

```output
20000000
```

The diagram shows a different assumption. 1 million accounts. 10 percent active. 100 thousand in a day. The rest of the estimate starts from that number. Do not add it to 20000. Those are two different lessons.

1000 times 20 is 20000. 20000 times 500 is 10000000. Times 2 is 20000000. The trade-off is this. A rough multiply is fast in a discussion. It is wrong when the assumption is wrong. Measuring later takes the place of the assumption. It does not take the place of the habit of writing the multiply.

If the listener changes 20, do not keep the old 20000. Multiply again. A person who memorizes 7, or 75, or 140, without the inputs, misses as soon as an assumption moves. A loop that refuses five writes is not a partitioned cluster. This program is not running a cluster. It is printing a product. Write the unit. 20000 is requests. 20000000 is bytes. Do not add those to a count of machines.

## Dry run

1000 times 20 is 20000. Print 20000. 20000 times 500 is 10000000. Times 2 is 20000000. Print 20000000. If the replica disappears, remove the 2. The bytes halve to 10000000. Divide by 86400 only when you ask for requests per second. Read the print again. Match each digit to this walk. The diagram's 100 thousand is a different assumption from this 20000.

## Common mistakes

- Calling 20000 traffic you saw. The program multiplied 1000 and 20. It is not a measurement.
- Dividing by 86400 without saying you wanted requests per second. The file prints a daily count.
- Rounding each input before the multiply. The real product stays hidden. Multiply first, then round.
- Forgetting the replica in the byte count. The two copies are the program's 2. Without it you are left with 10000000, not 20000000.

## Summary

- An estimate is a labeled multiply. The inputs are lesson assumptions, not a company's traffic.
- 1000 users times 20 actions prints 20000 requests. That is a daily count when you said the actions are per day.
- 20000 rows times 500 bytes times 2 copies prints 20000000 bytes. The 2 is a primary plus one replica.
- Do not turn a daily product into per second until you add the division by 86400. Say the unit out loud.
- Change one assumption and say the new product. Remove the replica and you get 10000000 bytes. That is the whole method.

The next chapter names speed and an old value together. 960 there is a different sum, not this multiply.

## Practice

1. What does DailyRequests print?

:::answer
20000. That is 1000 times 20, a lesson count of requests, not a measured peak. The unit is the period you assumed, here 20 actions per day.
:::

2. What does StorageBytes print?

:::answer
20000000. That is 20000 rows times 500 bytes times 2 copies. In the middle, 20000 times 500 is 10000000. Then the replica doubles it.
:::

3. What changes if you remove the replica?

:::answer
The copies input becomes 1, and the byte product halves to 10000000. Say the new assumption out loud. A third copy would raise the product the other way.
:::

## Interview Q&A

:::qa
What is an estimate in this course?
---
The multiply of the inputs you wrote down. 1000 times 20 prints 20000. The inputs are lesson assumptions, not a company's traffic. Say the unit, then the operation, then the print.
:::

:::qa
How many machines of 400 cover 2500?
---
7. Six machines cover 2400. 2500 minus 2400 is 100, which is left out. The program rounds up so the remainder also has a machine.
:::

:::qa
What is the latency of the sequential path?
---
75 ms. The hops are 20, 40, and 15, one after another. Parallel hops take the max, not the sum. This is a lesson number you can recompute from the inputs.
:::

:::qa
What does round robin print for 10 requests and 3 servers?
---
4 3 3. Ten does not divide evenly by three, so the first server takes one extra request. 3 plus 3 plus 4 is 10. That is the lesson split.
:::

:::qa
Which server does least connections choose?
---
Index 1. The open jobs are 2, 0, and 1, and 0 is the smallest. Index 0 has 2. Index 2 has 1. The lightest load is at index 1. This is a lesson number assumption.
:::

:::qa
What does the TTL cache print?
---
1 3. Only the menu lookup at tick 2 is fresh. The other three lookups miss. This is a lesson number you can recompute from the inputs. Change the clock or the key and the print changes.
:::

:::qa
How many lesson lookups reach the CDN origin?
---
2. Two of five edge flags are misses. Six hits on a 200 KB file save 1200 KB. 6 times 200 is 1200. A miss reaches the origin. A hit does not.
:::

:::qa
What is the replica lag in the lesson?
---
6 versions. The primary is at 40 and the replica is at 34. 40 minus 34 is 6. Seven of ten sample reads have lag zero. The other three are behind. This is a lesson assumption.
:::

:::qa
Where does user 42 live with 4 shards?
---
On shard 2, because 42 mod 4 is 2. Six sample users keep 3 keys on the hottest shard. Mod is the remainder. Change the user id and the shard changes.
:::

:::qa
What do the two CAP stand-ins print?
---
Both print 5. One refuses 5 writes. The other accepts 5 and calls that divergence. Those are concept models, not a cluster. A loop of five writes is not a partitioned cluster.
:::

:::qa
What is a majority of 5?
---
3. That is the floor of 5 over 2, plus 1. The extra overlap rule is R + W greater than N, and 3 + 3 is greater than 5. Floor first, then plus 1. Do not call 2 a majority without that.
:::

:::qa
How long does a backlog of 300 take to drain at 25 a second?
---
12 seconds. Divide 300 by 25. You get 12. A queue stores the overflow. It does not itself finish more jobs in one second. The speed of the workers is 25.
:::

:::qa
What does the token bucket print?
---
5 2. Five calls are allowed and two are rejected. The leaky bucket then prints 3 spilled and 4 held. Allowed and rejected are a separate count. Spill and held are separate too.
:::

:::qa
What does StatusClass print?
---
3 2 1. Three codes are success, two are client errors, and one is a server error. This is a lesson number you can recompute from the inputs. Change the codes and the count changes.
:::

:::qa
Why is the idempotent total 140?
---
The second 100 uses the same key and is not added. 100 plus 40 is 140. Without a key the same amounts print 240. 100 plus 100 plus 40 is 240. The difference is a skip versus an add.
:::

:::qa
What do you say after every number?
---
The assumption that made it, and the trade-off. A copy is fast and can be old. A replica reads more and can lag. A shard makes a machine smaller and spreads queries. A number without a unit is unfinished.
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
