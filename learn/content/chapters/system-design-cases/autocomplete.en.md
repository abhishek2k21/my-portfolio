---
title: "Autocomplete"
slug: autocomplete
section: system-design-cases
description: "Two thousand queries a second times five suggestions is ten thousand slots. Hot prefixes sit in memory."
tags: ["autocomplete","prefix","cache"]
code: none
---

## Why it matters

A keystroke will not wait for a table scan of every title you have ever seen. The suggestion has to be ready. The count of how often a phrase is typed can be old by a minute. The list the user sees cannot be a full scan.

Every number below is a lesson assumption. It is not measured traffic from a company. Write the unit beside the number. If a listener changes one input, multiply again before you defend the old total. A box in the diagram is a process or a store. An arrow is a request or a message. The deep dive names the component that fails first: the cache key, the shard key, the queue, the CDN, or the conditional write. The trade-off names what got worse. A design that only lists boxes is unfinished.

## Requirements

Given a prefix, return a short list of completions, highest frequency first. Updates to frequencies can lag. A query must stay fast as the log grows. Do not design spelling correction here.

## Estimates

2000 prefix queries a second times 5 suggestions is 10000 suggestion slots a second. That is the read rate of the serving structure. The frequency log is a write stream you batch. You do not look up the log on the keystroke.

| Assumption | Value |
| --- | --- |
| Queries per second | 2000 |
| Suggestions each | 5 |
| Slots per second | 10000 |

Five is a product choice. Ten suggestions doubles the slots to 20000 and does not change the fact that the structure must answer from memory.

## High-level design

Keystrokes hit a cache of hot prefixes or an in-memory prefix structure. A separate job folds the frequency log into that structure. The user path does not touch the log.

:::diagram
title: Keystroke hits memory, not the log
caption: A prefix query reads an in-memory structure or a hot cache. The frequency log is the source that rebuilds that structure. The keystroke does not scan the log.
lane: keystroke | prefix cache or memory | top suggestions
lane: frequency log | rebuild | memory
:::

## Deep dive

A trie, or a sorted prefix index, keeps completions under each prefix so the lookup is a walk, not a scan. Each node can hold the top few completions already ranked, which makes the 5-slot answer a read of one node. Rebuilding that ranking from a frequency log every minute is enough for this lesson. Doing it on every keystroke locks the whole tree. Cache the hottest prefixes, the ones that are one or two characters, because they are most of the traffic and they change slowly. A new rare phrase can wait for the next rebuild. Shard the memory by the first character if one machine cannot hold the tree, and accept that a prefix query hits one shard.

## Trade-offs

A fresher ranking means more rebuilds and a heavier write path. A staler ranking means a new meme is missing for a minute. Caching short prefixes saves the tree and serves a list that is slightly old. Scanning the log on each keystroke is simple and dies at 2000 queries a second.

Walk the case out loud in the same order every time, because a listener who is lost cannot check your arithmetic. Start with the jobs a person can finish, including the failure they must not see, such as a double charge, a missing redirect, or a sold unit you do not have. Then write the assumptions in a column with units. Multiply once. Read the product back with the unit still attached. A rate per second is not a count of users, and a byte total is not a request rate. If the listener changes one factor, cross out the old product and compute the new one before you defend a machine count. The picture comes next. Name every box as a process or a store, and every arrow as a request or a message. If you cannot say what the arrow carries, delete it. The deep dive is one component, not a tour of every box. Pick the one that breaks first under the estimate you just did: the cache key, the shard key, the queue retry, the conditional row update, or the CDN in front of large bytes. Say how a retry behaves. A second delivery of the same id should not do the work twice. Say what is stale on purpose. A replica, a feed cache, and an edge copy can all be behind the source, and that is acceptable only when you named it. Close with the loss. Every design above makes something worse: a faster read that can be old, a shard that forces another query to ask every machine, a direct upload that means the API never saw the bytes, a shared limiter that adds a hop to every call. If you stop at the boxes, you have not finished. None of the rates in these lessons are a measurement of a live company. They exist so you can recompute. When you are unsure which box is the deep dive, follow the biggest number. If the number is redirects, talk about the cache key and the shard. If the number is bytes on the wire, talk about the CDN or object storage and keep the API off that path. If the number is a single hot row, talk about the conditional update and do not hide it inside an average. If the number is a retry, talk about the id that makes the second attempt boring. Draw that path and stop adding boxes. Say the failure the person must not see, then the component that prevents it, then the number that justified that component.

## Summary

- 2000 queries times 5 suggestions is 10000 slots a second.
- Serve from memory. Do not scan the frequency log on the keystroke.
- Rank ahead of time. Rebuild on a schedule, not under a lock per keystroke.
- Cache the shortest prefixes. They are most of the traffic.
- A new rare phrase can wait for the next rebuild.

## Practice

1. What is 2000 times 5?

:::answer
10000 suggestion slots per second, the read rate of the serving path.
:::

2. What does the keystroke read?

:::answer
A memory structure or a hot prefix cache, not the raw frequency log.
:::

3. How fresh is a new phrase?

:::answer
It appears at the next rebuild. This lesson does not promise the same second.
:::

## Interview Q&A

:::qa
Why memory?
---
2000 lookups a second cannot each scan a growing log. The walk of a prefix structure is bounded.
:::

:::qa
Why precompute the top 5?
---
Ranking at read time walks every completion under that prefix. Storing the winners makes the read one node.
:::

:::qa
What is stale on purpose?
---
Frequencies. A minute-old count is acceptable. A minute-old keystroke answer that scans disk is not the trade you want.
:::

:::qa
How do you shard?
---
By the first character or the first few, so one prefix hits one machine. A query does not fan out.
:::

:::qa
What is out of scope?
---
Spelling correction. It is a second index and a second product. Recompute it if the lesson assumption changes.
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
