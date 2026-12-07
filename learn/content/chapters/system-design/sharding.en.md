---
title: "Sharding"
slug: sharding
section: system-design
description: "User 42 on 4 shards lands on shard 2. The hottest of these keys holds 3."
tags: ["shard","shard-key","hot-shard"]
code: java
---

## Why it matters

A single database eventually holds more rows than one machine wants. A shard is one slice, on its own machine. The shard key picks the slice. A key that sends every celebrity to the same slice creates a hot shard, and the other machines sit idle. A query that does not include the shard key has to ask every shard. That is the bill you pay for the split.

## Definition

ShardIndex prints 42 modulo 4, which is 2. User 42 lives on shard 2 in this lesson. HotShard sends users 1, 2, 3, 4, 5, and 9 through the same remainder. The counts are not even. The busiest shard holds 3 of those 6 keys, and the program prints 3. A hash key spreads leftovers better than a range of sequential ids, and a hash still creates a hot shard when one key is wildly popular. Moving shards later means copying rows and a window where a key could be on two machines. The program does not move anything. It shows the index and the pile.

Use the same four moves on every design in this course. Requirements come first: who calls, what must succeed, and what is allowed to wait. The estimate comes second, and every input that is not a definition is a lesson assumption. It is not a company's traffic. Write the assumption beside the multiply so a reader can change it and run the arithmetic again. The high-level design is the diagram. One box is one machine or one store. One arrow is one hop. There is no circle of anonymous steps. The deep dive is the program the build runs. If it prints 7, the lesson is the division that produced 7. The trade-off is the sentence after the number: name what got faster and what got worse. A cache is faster and staler. A replica serves more reads and can lag. A shard shrinks the hot set and makes a join harder. If you cannot name the loss, the drawing is unfinished.

## Example

Brute force is one bigger box and a hope that it keeps up. The better step splits the work and still leaves one hot spot, one stale copy, or one retry that does the work twice. The optimal step is the diagram plus the program: boxes and arrows for the shape, and a number you can recompute from the lesson assumptions.

:::diagram
title: Id 1 and id 2 live on different shards
caption: Each shard holds one slice of the rows. In this split id 1 and id 2 do not live on the same shard. A query for both has to ask both shards.
lane: user id 1 | shard A
lane: user id 2 | shard B
:::

User id 42 and 4 shards. The index is the remainder.

```java ShardIndex.java run
public class ShardIndex {
    public static void main(String[] args) {
        // a shard is one slice; the user id picks the slice
        int userId = 42;
        int shards = 4;
        System.out.println(userId % shards);
    }
}
```

**Expected output**

```output
2
```

Users 1, 2, 3, 4, 5, and 9 across 4 shards. The print is the busiest count.

```java HotShard.java run
public class HotShard {
    public static void main(String[] args) {
        // a hot shard is the slice that receives the most keys
        int[] users = {1, 2, 3, 4, 5, 9};
        int shards = 4;
        int[] counts = new int[shards];
        for (int user : users) counts[user % shards]++;
        int max = 0;
        for (int count : counts) if (count > max) max = count;
        System.out.println(max);
    }
}
```

**Expected output**

```output
3
```

Requirements: each row lives on one slice, and a lookup by user id touches one machine. Estimate: 4 shards, user 42, six sample users. High-level design: user id 1 to shard A, user id 2 to shard B. Deep dive: 42 mod 4 is 2. The hottest count is 3. Trade-off: shards shrink each machine's rows and make a query without the key ask every shard.

Speak the design in an order a listener can check. Start with the requirement in one sentence: what must succeed, and what may wait. Then read the assumption out loud, including the unit. A rate per second is not the same claim as a count per day. The program's print is the next sentence, and a pencil should reach it. If the print is a count of machines, say the division and the round-up. If it is a lag, say the subtraction. If it is a remainder, say the modulus. If it is a product, say each factor. The diagram comes after the number so the boxes explain a result. Point at one box and say what it stores. Point at one arrow and say what it carries. Then say the trade-off as a loss: name what got worse because something else got better. A cache is faster and can be stale. A replica adds reads and can lag. A shard shrinks a machine and forces some queries to ask every slice. Stop there. A vendor name does not make the number more real. If the listener changes one input, recompute before you defend the old print. The person who can recompute understood the chapter. The person who memorized 7, or 75, or 140, without the inputs, will miss as soon as the assumption moves. Keep the concept-model label when the file is a stand-in. A loop that refuses five writes is not a partitioned cluster. Calling it one is a worse mistake than the refusal. Write the unit beside the print before you move to the next box. Say whether that number is a count of machines, a duration in seconds, or a size in bytes, so two different units never get added.

## Dry run

42 divided by 4 is 10 remainder 2. Print 2. Users mod 4: 1, 2, 3, 0, 1, 1. Shard 1 holds three of them. Print 3. Read the print again and check each digit against that walk before you trust the diagram.

## Common mistakes

- Querying without the shard key and expecting one machine to answer.
- Using a key that puts all of today's signups on one shard.
- Assuming a hash removes hot keys. A famous id is still one shard.
- Resharding as a free rename. Rows have to move.

## Summary

- A shard is one slice of the rows on its own machine.
- User 42 with 4 shards prints index 2, because 42 mod 4 is 2.
- The six sample users pile 3 keys on the hottest shard.
- A query without the shard key has to ask every shard.
- A popular key stays hot under hashing. Resharding copies rows.

## Practice

1. What does ShardIndex print?

:::answer
2. The user id is 42 and there are 4 shards. 42 mod 4 is 2.
:::

2. What does HotShard print?

:::answer
3. That is the largest pile when the six users are spread with the same remainder.
:::

3. What query becomes expensive after you shard?

:::answer
A query that does not include the shard key. It cannot pick one machine, so it asks all of them.
:::

## Interview Q&A

:::qa
What does the shard key decide?
---
Which machine holds the row. A lookup that has the key goes to one shard. A lookup without it goes to every shard.
:::

:::qa
Why is shard 2 the home of user 42?
---
Because the lesson uses remainder. 42 divided by 4 leaves 2. A different function would place 42 somewhere else. Say which function you mean.
:::

:::qa
What is a hot shard?
---
The slice that receives more than its share. The sample's busiest slice holds 3 of 6 keys. The other machines do less work.
:::

:::qa
Does hashing guarantee balance?
---
It spreads sequential ids. It does not split one very popular id. That id is still one row on one shard.
:::

:::qa
Why is resharding costly?
---
Rows move from one machine to another. During the move a key can be in two places, and reads have to know which place is current.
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
