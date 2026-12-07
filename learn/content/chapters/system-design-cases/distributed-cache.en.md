---
title: "Distributed cache"
slug: distributed-cache
section: system-design-cases
description: "Fifty thousand gets of 1000 bytes are 50 MB/s. Key 42 with 4 nodes lands on node 2."
tags: ["distributed-cache","hash","replica"]
code: none
---

## Why it matters

One cache machine is a single place to lose and a single network card to fill. Splitting keys across machines raises capacity and creates a new question: which machine owns this key, and what happens when that machine dies. The answer is a function of the key plus a copy, not a phone call to every node.

Every number below is a lesson assumption. It is not measured traffic from a company. Write the unit beside the number. If a listener changes one input, multiply again before you defend the old total. A box in the diagram is a process or a store. An arrow is a request or a message. The deep dive names the component that fails first: the cache key, the shard key, the queue, the CDN, or the conditional write. The trade-off names what got worse. A design that only lists boxes is unfinished.

## Requirements

Get and set by key. A get finds the value without asking every node. Losing one node does not have to lose the only copy. A replaced node must not leave clients guessing forever. Do not design the database behind the cache in this case. The cache is the system.

## Estimates

50000 gets a second times 1000 bytes is 50000000 bytes a second, which is 50 MB/s. Spread across 4 nodes that is about 12.5 MB/s each if the keys are even, which they will not be if one key is famous. The placement lesson is small: 42 divided by 4 leaves remainder 2, so key 42 lives on node 2.

| Assumption | Value |
| --- | --- |
| Gets per second | 50000 |
| Bytes per value | 1000 |
| Bytes per second | 50000000 |
| Nodes | 4 |
| Key | 42 |
| Node for key 42 | 2 |

50 MB/s is the steady get traffic. A miss that refills from a database is extra and is not in this 50. Say so if you add a database later.

## High-level design

Clients compute the node from the key and talk to that node. Each slot has a replica. A dead primary is served by the replica until the ring moves.

:::diagram
title: The key picks a node, a replica keeps a copy
caption: Clients hash the key to a node. Key 42 modulo 4 is node 2. A replica of that slot answers if node 2 is down, and it can be slightly behind.
lane: client | hash key | node 2
lane: node 2 | replica slot
:::

## Deep dive

Modulo 4 is the lesson function: key 42 goes to node 2. It is easy to explain and painful when you add a fifth node, because almost every key moves. Consistent hashing moves only the keys that lived on the new boundary. Either way, publish the map so clients and servers agree. Store a replica of node 2's slots on another node. Reads can accept the replica and must tolerate it being a write behind. Writes go to the primary and then to the replica. If you read the replica immediately after a write to the primary, you can miss the value. That is the same lag story as a database replica, in memory. A hot key still sits on one node. Replication does not split a single famous key. You would need an application change, such as caching that one key in front, to cool it.

## Trade-offs

Modulo is obvious and reshuffles on every new node. Consistent hashing is harder to explain and moves less data. Reading replicas adds capacity and can serve a stale value. Refusing replica reads keeps the value fresh and leaves you with one node's network card.

Walk the case out loud in the same order every time, because a listener who is lost cannot check your arithmetic. Start with the jobs a person can finish, including the failure they must not see, such as a double charge, a missing redirect, or a sold unit you do not have. Then write the assumptions in a column with units. Multiply once. Read the product back with the unit still attached. A rate per second is not a count of users, and a byte total is not a request rate. If the listener changes one factor, cross out the old product and compute the new one before you defend a machine count. The picture comes next. Name every box as a process or a store, and every arrow as a request or a message. If you cannot say what the arrow carries, delete it. The deep dive is one component, not a tour of every box. Pick the one that breaks first under the estimate you just did: the cache key, the shard key, the queue retry, the conditional row update, or the CDN in front of large bytes. Say how a retry behaves. A second delivery of the same id should not do the work twice. Say what is stale on purpose. A replica, a feed cache, and an edge copy can all be behind the source, and that is acceptable only when you named it. Close with the loss. Every design above makes something worse: a faster read that can be old, a shard that forces another query to ask every machine, a direct upload that means the API never saw the bytes, a shared limiter that adds a hop to every call. If you stop at the boxes, you have not finished. None of the rates in these lessons are a measurement of a live company. They exist so you can recompute. When you are unsure which box is the deep dive, follow the biggest number. If the number is redirects, talk about the cache key and the shard. If the number is bytes on the wire, talk about the CDN or object storage and keep the API off that path. If the number is a single hot row, talk about the conditional update and do not hide it inside an average. If the number is a retry, talk about the id that makes the second attempt boring. Draw that path and stop adding boxes. Say the failure the person must not see, then the component that prevents it, then the number that justified that component.

## Summary

- 50000 gets of 1000 bytes are 50 MB/s.
- Key 42 modulo 4 is node 2.
- A replica holds that slot so one death is not a total loss.
- A replica can be behind the primary. A read there can miss a new write.
- A famous key is still one node. Replication does not split it.

## Practice

1. What is 50000 times 1000?

:::answer
50000000 bytes per second, or 50 MB/s.
:::

2. Which node owns key 42 when there are 4 nodes?

:::answer
Node 2, because 42 modulo 4 leaves 2.
:::

3. What does a replica not fix?

:::answer
A single hot key. Both copies still represent one key's traffic piled on the primary's write path.
:::

## Interview Q&A

:::qa
Why not ask every node?
---
The get rate is 50000 a second. A broadcast multiplies that by the node count and still has to merge answers.
:::

:::qa
Why is modulo painful?
---
Adding a node changes the remainder for most keys. They all move. Consistent hashing limits the move to one boundary.
:::

:::qa
Can the replica serve a get?
---
Yes, if you accept lag. No, if this cache must reflect the latest set. Say which. Recompute it if the lesson assumption changes.
:::

:::qa
Where do writes go?
---
The primary, then the replica. A client that reads the replica in between can miss the write.
:::

:::qa
What is outside this case?
---
The database that fills a miss. This design is the cache tier itself. Recompute it if the lesson assumption changes.
:::

## Problems

Read these next. They are the AWS, PostgreSQL, HTTP, MDN, and Redis pages for the components in these cases.

1. [Elastic Load Balancing](https://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/how-elastic-load-balancing-works.html)
2. [CloudFront](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Introduction.html)
3. [SQS](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/welcome.html)
4. [DynamoDB partitions](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.Partitions.html)
5. [PostgreSQL high availability](https://www.postgresql.org/docs/current/high-availability.html)
6. [HTTP semantics](https://www.rfc-editor.org/rfc/rfc9110.html)
7. [HTTP status codes](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status)
8. [Redis client-side caching](https://redis.io/docs/latest/develop/use/client-side-caching/)
