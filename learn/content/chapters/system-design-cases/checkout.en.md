---
title: "Checkout"
slug: checkout
section: system-design-cases
description: "Two hundred orders times three items is six hundred item rows. The last unit is a conditional update."
tags: ["checkout","inventory","outbox"]
code: none
---

## Why it matters

Two shoppers can click "Buy now" on the very last unit of a popular item at the exact same millisecond. If both application servers read `stock = 1`, compute `1 - 1 = 0`, and write `0` back, you have just oversold your inventory—meaning one customer's order cannot be fulfilled, or worse, you have promised the same physical unit to two people.

Inventory enforcement has to happen inside the database with an atomic conditional update, never in the browser or via a read-then-write in application memory. At the same time, checkout must coordinate payment capture and warehouse fulfillment without holding database row locks across slow external network calls and without losing a fulfillment notification if a server crashes right after commit.

## Requirements

The checkout service must place an order for all items in a shopper's cart, confirming an item only if its stock can be reserved. Payment is authorized or captured after the inventory reservation succeeds, and if payment fails, the reserved units must be released back to available stock.

Once an order commits, the warehouse must be notified reliably—ideally once, and safely deduplicated if delivered more than once. Repeated clicks or network retries on the checkout button must be idempotent so the same attempt never creates a duplicate order or charges the customer twice.

## Estimates

Assume peak load of 200 orders per second with an average of 3 item lines per order, which produces 600 item-row writes per second in addition to 200 order header writes. While 600 writes per second is straightforward for a relational database to sustain across a catalog, the true bottleneck is contention on a single hot row—specifically, a flash-sale item with `stock = 1` touched by many concurrent transactions.

| Assumption | Value |
| --- | --- |
| Orders per second | 200 |
| Items per order | 3 |
| Item rows per second | 600 |
| Last unit | update where stock is at least 1 |

Notice that payment gateway latency (often 300–1,000 ms) is excluded from those 600 database writes per second because you must never hold a database row lock across a third-party HTTP call. The outbox publishes roughly one fulfillment event per committed order—200 messages per second, not 600—since the warehouse fulfills by order.

## High-level design

During checkout, the service executes a single database transaction that conditionally decrements stock for each requested SKU, inserts the order and order-line rows, and writes a fulfillment event into an outbox table. An asynchronous worker tails or polls the outbox table and publishes events to the warehouse service.

:::diagram
title: Reserve, then pay, then tell the warehouse
caption: Checkout decrements stock only if a unit remains, writes the order, and commits an outbox row in that transaction. A worker tells the warehouse. The browser does not decrement stock.
lane: client | checkout | stock condition | order row
lane: order row | outbox | warehouse
:::

Payment runs as a separate step protected by a client-generated idempotency key, either authorizing before final capture or triggering a compensating release if payment fails after reservation.

## Deep dive

The critical concurrency primitive is an atomic conditional update: `UPDATE inventory SET stock = stock - 1 WHERE sku = ? AND stock >= 1`, followed by checking the affected row count. If the database reports 1 row updated, the reservation succeeded; if it reports 0 rows updated, the item is out of stock and the transaction must abort or exclude that item before confirming the order. Performing this check-and-decrement inside a single SQL statement prevents the classic lost-update race where two application threads both read `stock = 1` and both overwrite it to `0`.

Equally important is keeping slow external calls out of the database transaction. If checkout holds a row lock on a popular SKU while waiting 800 ms for a payment provider, every other shopper trying to buy that SKU queues up behind the lock and exhausts the connection pool. Instead, reserve the inventory with a short-lived reservation record (or `reserved` state) and commit the transaction quickly. Next, call the payment gateway using a deterministic idempotency key tied to the checkout attempt. If payment succeeds, mark the order `CONFIRMED` and insert the outbox row; if payment fails or times out, execute a compensating update to return the reserved units to available stock.

To guarantee the warehouse is notified without distributed two-phase commit, write the warehouse event into an `outbox` table in the exact same local transaction that confirms the order. If the checkout process crashes immediately after `COMMIT`, the outbox row is still durably saved. A background relay worker reads unpublished outbox rows, pushes them to the queue or warehouse API, and marks them published. Because the relay can crash after sending but before marking published, the warehouse consumer must deduplicate on `order_id` or `event_id`.

## Trade-offs

Using a short-lived reservation with an expiration window frees database locks immediately during payment, allowing high concurrency on hot SKUs. The trade-off is complexity and edge-case UX: a shopper who takes too long on a 3DSecure bank prompt might see their reservation expire and lose the last unit to someone else, requiring a clean refund or retry flow.

Holding a pessimistic database lock until payment completes avoids mid-checkout expiration surprises, but it serializes all buyers of a popular item behind external payment latency and risks cascading connection-pool exhaustion during a flash sale. Similarly, skipping the conditional `WHERE stock >= 1` check in favor of an optimistic application-level read is simpler to write, but it guarantees overselling whenever two requests overlap.

Finally, using the transactional outbox pattern adds an extra table and a relay worker compared to firing an HTTP call or queue publish directly after `COMMIT`. That extra moving part is worth it because direct publishing risks a split-brain failure where the order is committed and paid, yet the warehouse never hears about it after a process crash.

## Summary

- 200 orders per second times 3 items yields 600 item-row writes per second, while concurrency risk concentrates on single hot rows at `stock = 1`.
- Enforce the last unit in the database with a conditional update (`WHERE stock >= 1`) and inspect the affected row count.
- Zero affected rows means the unit is gone; never rely on a read-then-write in application memory or the browser.
- Keep slow payment gateway calls outside database row locks by reserving stock first and compensating if payment fails.
- Commit an outbox row in the same transaction as the order so the warehouse is reliably notified at least once and deduplicates by ID.

## Practice

1. What is 200 orders per second times 3 items, and why is it not the whole concurrency story?

:::answer
600 item-row writes per second, plus the order header rows. It measures aggregate throughput, whereas the concurrency bottleneck is contention on a single hot row when `stock = 1`.
:::

2. In a conditional stock update, what does an affected row count of 1 versus 0 tell the checkout service?

:::answer
1 means the unit was atomically reserved; 0 means another transaction already claimed the last unit and this item cannot be confirmed.
:::

3. Why must the payment provider call stay outside the database stock lock?

:::answer
Payment calls take hundreds of milliseconds over the network; holding a row lock that long blocks every concurrent buyer of the same SKU and exhausts database connections.
:::

## Interview Q&A

:::qa
Why can't we check stock in the browser or application memory before writing `stock = 0`?
---
Two concurrent shoppers will both read `stock = 1` before either writes, and both will believe they won the last unit. Only the database serializes the conditional update on that row.
:::

:::qa
How does the conditional update prevent overselling?
---
`UPDATE inventory SET stock = stock - 1 WHERE sku = ? AND stock >= 1` checks and decrements atomically under the row lock. Checking the returned row count (1 vs. 0) gives an unambiguous reservation decision.
:::

:::qa
What happens if the reservation succeeds but the payment call fails?
---
Run a compensating transaction (or conditional release) that increments available stock back and marks the reservation or order as failed, rather than leaving inventory stranded.
:::

:::qa
What does the transactional outbox guarantee that a direct API call after commit does not?
---
The outbox row commits atomically with the order. Even if the server crashes right after `COMMIT`, the relay worker will still pick up the row and notify the warehouse, which deduplicates by message ID.
:::

:::qa
How do you prevent double orders when a user clicks the checkout button twice?
---
Require a client-generated idempotency key per checkout attempt, enforced by a unique constraint on the order table so the second request returns the original order instead of creating a new one.
:::

## Problems

Review these reference docs for the load balancers, caches, queues, and storage primitives used across this design.

1. [Elastic Load Balancing](https://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/how-elastic-load-balancing-works.html)
2. [CloudFront](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Introduction.html)
3. [SQS](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/welcome.html)
4. [DynamoDB partitions](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.Partitions.html)
5. [PostgreSQL high availability](https://www.postgresql.org/docs/current/high-availability.html)
6. [HTTP semantics](https://www.rfc-editor.org/rfc/rfc9110.html)
7. [HTTP status codes](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status)
8. [Redis client-side caching](https://redis.io/docs/latest/develop/use/client-side-caching/)
