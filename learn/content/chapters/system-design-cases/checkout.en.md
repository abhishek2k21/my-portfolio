---
title: "Checkout"
slug: checkout
section: system-design-cases
description: "Two hundred orders times three items is six hundred item rows. The last unit is a conditional update."
tags: ["checkout","inventory","outbox"]
code: none
---

## Why it matters

Two shoppers can click the last unit at the same moment. If both read 'one left' and both write zero, you have sold a unit you do not have, or you have sold it twice. The database has to decide. The browser is the wrong place for that decision.

Every number below is a lesson assumption. It is not measured traffic from a company. Write the unit beside the number. If a listener changes one input, multiply again before you defend the old total. A box in the diagram is a process or a store. An arrow is a request or a message. The deep dive names the component that fails first: the cache key, the shard key, the queue, the CDN, or the conditional write. The trade-off names what got worse. A design that only lists boxes is unfinished.

## Requirements

Place an order for the items in a cart. Do not confirm an item you cannot reserve. Take payment after the reserve, or be ready to release the reserve if payment fails. Tell the warehouse once. A repeated click must not create a second order for the same attempt.

## Estimates

200 orders a second times 3 item lines is 600 item-row writes a second, plus the order row itself. The hot statement is not the 600. It is the one row whose stock is 1, touched by two transactions. Size the database for 600 item writes and design the last unit separately.

| Assumption | Value |
| --- | --- |
| Orders per second | 200 |
| Items per order | 3 |
| Item rows per second | 600 |
| Last unit | update where stock is at least 1 |

Payment latency is not in the 600. It is a call you do not hold inside a long stock lock. The outbox rate is about one message per successful order, 200 a second in this lesson, not 600.

## High-level design

Checkout runs a conditional stock update, writes order lines, and writes an outbox row together. A worker publishes the outbox to the warehouse. Payment is a call with its own idempotency key.

:::diagram
title: Reserve, then pay, then tell the warehouse
caption: Checkout decrements stock only if a unit remains, writes the order, and commits an outbox row in that transaction. A worker tells the warehouse. The browser does not decrement stock.
lane: client | checkout | stock condition | order row
lane: order row | outbox | warehouse
:::

## Deep dive

The statement that matters is an update that subtracts one only where the stock is at least one, and that reports how many rows changed. One row changed means you reserved the unit. Zero means you did not, and the order must not include that item. Do this in the database, in one transaction with the order lines you did reserve. Do not read the stock in the application and then set it. Two checkouts will both see one. If payment fails, a compensating line or a second conditional update puts the unit back. Do not leave the decrement held while you wait for a slow payment provider. Reserve, pay with a key, capture or release. The warehouse message comes from the outbox so a crash after commit still tells them. The warehouse dedupes that message id.

## Trade-offs

A short reserve that expires returns units to the shelf and can cancel a shopper who was slow to pay. Holding the unit until payment finishes prevents that cancel and locks the row across a network call. Skipping the condition is faster to code and oversells the last unit.

Walk the case out loud in the same order every time, because a listener who is lost cannot check your arithmetic. Start with the jobs a person can finish, including the failure they must not see, such as a double charge, a missing redirect, or a sold unit you do not have. Then write the assumptions in a column with units. Multiply once. Read the product back with the unit still attached. A rate per second is not a count of users, and a byte total is not a request rate. If the listener changes one factor, cross out the old product and compute the new one before you defend a machine count. The picture comes next. Name every box as a process or a store, and every arrow as a request or a message. If you cannot say what the arrow carries, delete it. The deep dive is one component, not a tour of every box. Pick the one that breaks first under the estimate you just did: the cache key, the shard key, the queue retry, the conditional row update, or the CDN in front of large bytes. Say how a retry behaves. A second delivery of the same id should not do the work twice. Say what is stale on purpose. A replica, a feed cache, and an edge copy can all be behind the source, and that is acceptable only when you named it. Close with the loss. Every design above makes something worse: a faster read that can be old, a shard that forces another query to ask every machine, a direct upload that means the API never saw the bytes, a shared limiter that adds a hop to every call. If you stop at the boxes, you have not finished. None of the rates in these lessons are a measurement of a live company. They exist so you can recompute. When you are unsure which box is the deep dive, follow the biggest number. If the number is redirects, talk about the cache key and the shard. If the number is bytes on the wire, talk about the CDN or object storage and keep the API off that path. If the number is a single hot row, talk about the conditional update and do not hide it inside an average. If the number is a retry, talk about the id that makes the second attempt boring. Draw that path and stop adding boxes. Say the failure the person must not see, then the component that prevents it, then the number that justified that component.

## Summary

- 200 orders times 3 items is 600 item-row writes a second.
- The last unit is an update that changes a row only when stock is at least 1.
- Zero rows changed means do not sell that item.
- Do not hold the stock lock across the payment call.
- The warehouse hears about the order from an outbox, once.

## Practice

1. What is 200 times 3?

:::answer
600 item-row writes per second, plus the order rows.
:::

2. What does one changed row mean?

:::answer
The unit was reserved. Zero changed rows means it was already gone.
:::

3. Why is the payment call outside the stock lock?

:::answer
The provider is slow. Holding the row that long blocks everyone else who wants that item.
:::

## Interview Q&A

:::qa
Why not decrement in the browser?
---
Two browsers will both believe they took the last unit. The database sees the race. The browser does not.
:::

:::qa
What is the conditional update?
---
Subtract one where stock is at least one, and read the row count. That count is the decision.
:::

:::qa
What if payment fails?
---
Release the reserve with another conditional update or a compensating ledger line. Do not leave the unit missing.
:::

:::qa
What does the outbox guarantee?
---
The warehouse message is committed with the order. A worker retry is deduped. You do not rely on a call that might die after commit.
:::

:::qa
What is the 600 for?
---
Capacity of item-row writes. It is not the concurrency story. The concurrency story is the single row at stock 1.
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
