---
title: "Sharding"
slug: sharding
section: system-design
description: "User 42 on 4 shards lands on shard 2. The hottest of these keys holds 3."
tags: ["shard","shard-key","hot-shard"]
code: java
---

## Why it matters

A single database eventually holds more rows than one machine wants. Sharding means splitting rows across machines by a key. Each slice is a shard, on its own machine. The shard key picks the slice. A key that sends every popular id to the same slice creates a hot shard, and the other machines sit with less work. A query that does not include the shard key has to ask every shard. That is the cost of the split. Where you'll see this in a real job: a lookup by user id can hit one machine, and a report that has no user id has to ask all of them.

## Definition

Sharding is splitting rows across machines by a key. The key is the shard key. In this lesson the key is the user id, and the split uses remainder.

`ShardIndex` prints 42 modulo 4, which is 2. User 42 lives on shard 2. 42 divided by 4 is 10, and the remainder is 2. `HotShard` sends users 1, 2, 3, 4, 5, and 9 through the same remainder. The counts are not even. Remainders are 1, 2, 3, 0, 1, 1. Shard 1 holds three of those six keys, and the program prints 3.

A hash key spreads sequential ids better than a range of them, and a hash still creates a hot shard when one key is wildly popular. Moving shards later means copying rows, and a window where a key can sit on two machines. The program does not move anything. It shows the index and the pile.

The prints to recompute here are 2 and 3. A memorized 7, or 75, or 140, belongs to a different input. A loop that refuses five writes is a small check. It is a poor picture of these four shards.

## Example

Brute means the first plain try: one bigger database, and a hope that it keeps every row. Better means you split the rows, and a gap remains, such as one hot shard or a query that must ask every machine. Optimal means the diagram plus the two programs, and a number you can recompute: 42 modulo 4 is 2, and the busiest of these six keys holds 3.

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

Say the design in an order a listener can check. The requirement comes first. Each row lives on one slice, and a lookup by user id touches one machine. A query without the key may wait, because it has to ask every shard. The estimate comes next. 4 shards. User 42. Six sample users: 1, 2, 3, 4, 5, and 9.

The diagram shows id 1 on one shard and id 2 on another. A query for both asks both. In this remainder, 1 modulo 4 is 1 and 2 modulo 4 is 2, so they do not share a shard.

The deep dive is the program. `ShardIndex` prints 2, because 42 divided by 4 is 10 remainder 2. `HotShard` prints 3. Walk the six remainders: 1, 2, 3, 0, 1, 1. Shard 0 has one key, shard 1 has three, shard 2 has one, and shard 3 has one. The max is 3. If a listener changes the shard count, recompute both prints.

The trade-off is the loss that comes with the gain. Shards shrink the rows on each machine. A query without the shard key has to ask every shard. A popular id stays on one shard even under a hash. Resharding copies rows. Stop there. A vendor name does not make the 2 or the 3 more real.

## Dry run

Divide 42 by 4. 4 times 10 is 40, so the quotient is 10 and the remainder is 2. Print 2. That 2 is the shard index for user 42 when there are 4 shards. Then take users 1, 2, 3, 4, 5, and 9 modulo 4. The remainders are 1, 2, 3, 0, 1, and 1. Shard 0 receives user 4. Shard 1 receives users 1, 5, and 9, so its count is 3. Shard 2 receives user 2. Shard 3 receives user 3. The largest pile is 3. Print 3. Read both prints again and match each digit to this walk before you trust the diagram.

## Common mistakes

- Querying without the shard key and expecting one machine to answer.
- Using a key that puts all of today's signups on one shard.
- Assuming a hash removes hot keys. A famous id is still one row on one shard.
- Treating resharding as a free rename. Rows have to move, and during the move a key can sit on two machines.
- Memorizing 7, or 75, or 140, and then quoting that print for user 42.

## Summary

- Sharding splits rows across machines by a key. Each shard is one slice on its own machine.
- User 42 with 4 shards prints index 2, because 42 divided by 4 is 10 remainder 2.
- The six sample users, 1, 2, 3, 4, 5, and 9, pile 3 keys on the hottest shard.
- A query without the shard key has to ask every shard. Id 1 and id 2 do not share a shard in this split.
- A popular key stays hot under hashing. Resharding copies rows. The prints here are 2 and 3, not a memorized 75 or 140.

The next chapter is consistent hashing: a way to pick which machine holds a key so adding one machine moves only a small slice.

## Practice

1. What does ShardIndex print?

:::answer
2. The user id is 42 and there are 4 shards. 42 divided by 4 is 10 remainder 2, so 42 modulo 4 is 2.
:::

2. What does HotShard print?

:::answer
3. That is the largest pile when users 1, 2, 3, 4, 5, and 9 are spread by remainder. The remainders are 1, 2, 3, 0, 1, 1, and shard 1 holds three of them.
:::

3. What query becomes expensive after you shard?

:::answer
A query that does not include the shard key. It cannot pick one machine, so it asks all 4 shards. A lookup that has user 42 can go straight to shard 2.
:::

4. Where do id 1 and id 2 land with 4 shards?

:::answer
Id 1 lands on remainder 1. Id 2 lands on remainder 2. They do not share a shard, so a query for both asks both machines. The hottest count of 3 is a separate print from this pair.
:::

## Interview Q&A

:::qa
What does the shard key decide?
---
The shard key decides which machine holds the row. Sharding splits rows across machines by that key. A lookup that has the key goes to one shard. A lookup without it goes to every shard. In this lesson the key is the user id, there are 4 shards, and user 42 prints index 2.
:::

:::qa
Why is shard 2 the home of user 42?
---
Because the lesson uses remainder. 42 divided by 4 is 10, and the remainder is 2, so 42 modulo 4 is 2. A different function would place 42 somewhere else. Say which function you mean. The six sample users are a separate walk, and their busiest shard holds 3 keys.
:::

:::qa
What is a hot shard?
---
The slice that receives more than its share. The sample's busiest slice holds 3 of 6 keys. Users 1, 5, and 9 all leave remainder 1, so shard 1 holds those three. The other machines do less work: remainders 0, 2, and 3 each hold one of the six. A famous id stays on one shard even when you hash.
:::

:::qa
Does hashing guarantee balance?
---
It spreads sequential ids better than a range. It does not split one very popular id. That id is still one row on one shard. In this lesson the remainder already leaves an uneven pile: 3 keys on one shard out of users 1, 2, 3, 4, 5, and 9. Balance is something you measure on the counts, and the program prints the max, which is 3.
:::

:::qa
Why is resharding costly?
---
Rows move from one machine to another. During the move a key can be in two places, and reads have to know which place is current. The program does not move the rows. It only prints 2 for user 42 and 3 for the busiest sample shard. Changing the shard count from 4 means you recompute both numbers.
:::

:::qa
What should you say if someone quotes 75 or 140 for user 42?
---
Ask for the inputs. This lesson prints 2 because 42 modulo 4 is 2, and it prints 3 because that is the largest pile among six users. A memorized 7, or 75, or 140, belongs to a different assumption. A loop that refuses five writes is a small check, and it is a poor picture of these 4 shards. Recompute from 42, from 4, and from users 1, 2, 3, 4, 5, and 9.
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
