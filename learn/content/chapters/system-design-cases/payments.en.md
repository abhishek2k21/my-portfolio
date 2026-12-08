---
title: "Payments"
slug: payments
section: system-design-cases
description: "Three retries of one idempotency key still post one ledger line."
tags: ["payments","ledger","idempotency"]
code: none
---

## Why it matters

A payment request that times out will be sent again. If you insert a new charge every time, the customer pays three times for one click. The ledger is the memory. The key is how the retry finds that memory.

Every number below is a lesson assumption. It is not measured traffic from a company. Write the unit beside the number. If a listener changes one input, multiply again before you defend the old total. A box in the diagram is a process or a store. An arrow is a request or a message. The deep dive names the component that fails first: the cache key, the shard key, the queue, the CDN, or the conditional write. The trade-off names what got worse. A design that only lists boxes is unfinished.

## Requirements

Take a charge once for one customer action. A retry with the same key returns the first result and does not move money again. Record the movement in a ledger you do not edit in place. Tell the order service after the ledger line exists. Do not design a bank's card network here.

## Estimates

The lesson is not a giant QPS. It is three attempts and one line. The expensive bug is the extra line, not the request rate. After success, one outbox message notifies the order. Three HTTP retries must still produce that one message, not three.

| Assumption | Value |
| --- | --- |
| Charge attempts | 3 |
| Ledger lines for that key | 1 |
| Outbox messages after success | 1 |

If you later assume 50 charges a second, the ledger append rate is 50 lines a second, not 150, as long as the key collapses retries. Say that before you size the database.

## High-level design

The charge API checks the key, appends a ledger line on the first sight of that key, and returns the stored result after that. An outbox row is written in the same transaction as the ledger line. A worker publishes it.

:::diagram
title: One key, one ledger line
caption: The charge API looks up the idempotency key. The first call appends a ledger line. A retry returns that same result. An outbox message tells the order service after the line exists.
lane: client | charge API | key lookup | ledger
lane: ledger | outbox | order service
:::

## Deep dive

The ledger is append-only. A charge is a new line, not an update of a balance column that two requests can both read and both write. The idempotency key is unique. The insert of the line and the insert of the key succeed together or not at all. A retry selects the key, finds the line, and returns it. Do not call the card network again on that path. The outbox is in the same database transaction so you cannot commit the money and forget to tell the order service. The worker can send the outbox message more than once. The order service must treat that message id as idempotent too. Balances, if you keep them, are derived from the lines or updated in the same transaction as the append. A balance updated in a second request is how the double charge sneaks back in.

## Trade-offs

An append-only ledger is easy to audit and larger on disk than a single balance cell. A unique key adds a lookup on every retry and removes the double charge. Putting the outbox in the same transaction couples the payment database to a row you could have sent blindly, and it prevents the silent success.

Walk the case out loud in the same order every time, because a listener who is lost cannot check your arithmetic. Start with the jobs a person can finish, including the failure they must not see, such as a double charge, a missing redirect, or a sold unit you do not have. Then write the assumptions in a column with units. Multiply once. Read the product back with the unit still attached. A rate per second is not a count of users, and a byte total is not a request rate. If the listener changes one factor, cross out the old product and compute the new one before you defend a machine count. The picture comes next. Name every box as a process or a store, and every arrow as a request or a message. If you cannot say what the arrow carries, delete it. The deep dive is one component, not a tour of every box. Pick the one that breaks first under the estimate you just did: the cache key, the shard key, the queue retry, the conditional row update, or the CDN in front of large bytes. Say how a retry behaves. A second delivery of the same id should not do the work twice. Say what is stale on purpose. A replica, a feed cache, and an edge copy can all be behind the source, and that is acceptable only when you named it. Close with the loss. Every design above makes something worse: a faster read that can be old, a shard that forces another query to ask every machine, a direct upload that means the API never saw the bytes, a shared limiter that adds a hop to every call. If you stop at the boxes, you have not finished. None of the rates in these lessons are a measurement of a live company. They exist so you can recompute. When you are unsure which box is the deep dive, follow the biggest number. If the number is redirects, talk about the cache key and the shard. If the number is bytes on the wire, talk about the CDN or object storage and keep the API off that path. If the number is a single hot row, talk about the conditional update and do not hide it inside an average. If the number is a retry, talk about the id that makes the second attempt boring. Draw that path and stop adding boxes. Say the failure the person must not see, then the component that prevents it, then the number that justified that component.

## Summary

- Three attempts with one key post one ledger line.
- The ledger is append-only. Do not read-modify-write a balance from two requests.
- The key and the line commit together. A retry returns the line and does not charge again.
- The outbox sits in that same transaction.
- The order service must ignore a repeated outbox message id.

## Practice

1. How many ledger lines do three retries create?

:::answer
One, if they share an idempotency key.
:::

2. Why not update a balance in a second request?

:::answer
Two requests can both read the old balance and both write. One charge disappears or lands twice.
:::

3. Why is the outbox in the same transaction?

:::answer
So you cannot commit the money and fail before the notification row exists.
:::

## Interview Q&A

:::qa
What does the retry return?
---
The stored result of the first successful line. It does not call the card network again. Recompute it if the lesson assumption changes.
:::

:::qa
What is unique?
---
The idempotency key. A second insert of that key fails, and the handler reads the winner. Recompute it if the lesson assumption changes.
:::

:::qa
Why append-only?
---
History of money movement stays. An in-place balance has no story of how it got there unless you also kept the lines.
:::

:::qa
What if the outbox worker crashes?
---
It retries the message. The consumer dedupes on the message id. The money line is already committed.
:::

:::qa
What is out of scope?
---
The card network itself. This case is the record of the charge and the exactly-once effect on the order.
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
