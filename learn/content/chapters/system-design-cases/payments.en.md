---
title: "Payments"
slug: payments
section: system-design-cases
description: "Three retries of one idempotency key still post one ledger line."
tags: ["payments","ledger","idempotency"]
code: none
---

## Why it matters

A payment request that times out over a mobile connection will almost certainly be retried by the client or gateway. If your backend inserts a new charge every time that HTTP request arrives, a customer can be charged three times for a single click of the "Pay" button.

Preventing double charges requires two guarantees working together: an idempotency key that collapses repeated attempts to the exact same stored outcome, and an append-only ledger that records money movement without race-prone in-place balance edits.

## Requirements

The system must execute a charge exactly once per customer payment action. Any retry carrying the same idempotency key must return the original result without calling the card network or moving money a second time.

Every financial movement must be recorded in an immutable, append-only ledger rather than overwriting a balance column in place. Once the ledger entry commits, the order service must be notified reliably. Designing the external card network or bank settlement rails is out of scope for this case.

## Estimates

The core challenge in payments is correctness under retries, not massive QPS. Consider three HTTP attempts for a single checkout action: all three share one idempotency key, so they must produce exactly one ledger line and one outbox notification to the order service.

| Assumption | Value |
| --- | --- |
| Charge attempts | 3 |
| Ledger lines for that key | 1 |
| Outbox messages after success | 1 |

If you later scale the system to 50 unique charges per second, the steady-state ledger append rate is 50 lines per second—not 150—because the idempotency layer absorbs all client retries before they touch the ledger. State that assumption clearly before sizing database IOPS.

## High-level design

The charge API inspects the client-supplied idempotency key first before contacting any external payment processor. On the first sighting, it coordinates the payment and atomically writes the idempotency record, an append-only ledger entry, and an outbox row in a single database transaction. On any subsequent retry with the exact same key, it skips the charge and returns the saved response.

:::diagram
title: One key, one ledger line
caption: The charge API looks up the idempotency key. The first call appends a ledger line. A retry returns that same result. An outbox message tells the order service after the line exists.
lane: client | charge API | key lookup | ledger
lane: ledger | outbox | order service
:::

A background outbox worker publishes the payment-succeeded event to the order service, which also deduplicates by message ID.

## Deep dive

The ledger is strictly append-only: a charge adds a new debit/credit entry rather than running `UPDATE accounts SET balance = balance - amount` after reading an old balance in application memory. Read-modify-write balance updates across concurrent requests are how money disappears or gets double-counted. If you maintain a materialized `balance` column for fast reads, derive it from ledger lines or update it inside the exact same serializable/row-locked transaction as the ledger insert.

To make retries safe, enforce a `UNIQUE` constraint on `idempotency_key` in the database. When the first request arrives, insert the key in an `IN_PROGRESS` state before calling the external payment processor, or lock on that key so two simultaneous retries cannot both reach the card network. If a second request arrives while the first is still awaiting the processor, return `409 Conflict` (or ask the client to retry after a short delay) rather than starting a parallel charge. Once the processor responds, commit the final status, the stored HTTP response payload, the append-only ledger row, and the outbox row in one atomic transaction. Any later retry selects the key, sees the completed response, and returns it immediately.

Putting the outbox row in the same database transaction prevents a classic split-brain failure: committing the customer's charge and then crashing before notifying the order service. Because the outbox relay delivers at-least-once, the order service must also store processed `outbox_event_id` values so a worker retry marks the order paid only once. Pair this with a daily reconciliation job comparing ledger totals against processor settlement files to catch any rare external discrepancy.

## Trade-offs

Using an append-only ledger consumes more disk space over time than overwriting a single `balance` cell, and computing a historical balance requires summing entries or maintaining periodic checkpoints. In return, you get a complete, auditable history of every cent moved and eliminate lost-update balance bugs.

Enforcing uniqueness on the idempotency key adds a database lookup (and lock/insert) on every charge request and requires storing response payloads for a retention window (e.g., 24–72 hours). That small overhead is non-negotiable because it completely eliminates duplicate charges on network timeouts.

Finally, committing the outbox row in the same transaction couples the payment database schema to an outbox table and requires a relay worker, rather than firing a best-effort HTTP webhook after commit. The extra moving part is essential because a missed webhook leaves a paid customer with an unpaid order.

## Summary

- Three retry attempts sharing one idempotency key must produce exactly one ledger line and one outbox event.
- Keep the ledger append-only; never read a balance in app memory and overwrite it in a separate request.
- Enforce a unique idempotency key so retries return the stored first result without re-calling the card network.
- Commit the ledger entry and the outbox row in the same database transaction so paid orders are never silently lost.
- Deduplicate outbox deliveries inside the order service by message ID.

## Practice

1. If a client sends three retries with the same idempotency key, how many ledger lines should exist?

:::answer
Exactly one ledger line, because the unique idempotency key collapses retries to the original stored outcome.
:::

2. Why is updating an account balance in a separate read-then-write request unsafe for payments?

:::answer
Two concurrent requests can both read the same starting balance and overwrite each other's changes, causing lost updates or double charges.
:::

3. Why must the outbox row commit in the same transaction as the ledger line?

:::answer
So a process crash right after committing the payment cannot leave the money taken while failing to notify the order service.
:::

## Interview Q&A

:::qa
What does a payment retry with the same idempotency key return?
---
It returns the exact stored response from the first completed attempt without calling the card network or appending a second ledger line.
:::

:::qa
How do you prevent two simultaneous retries from racing before the first one finishes?
---
Insert the `idempotency_key` with a `UNIQUE` constraint in an `IN_PROGRESS` state before calling the processor. The second concurrent request hits the constraint and either waits or receives a `409 Conflict` / retry-later signal.
:::

:::qa
Why use an append-only ledger instead of updating a single balance column?
---
An append-only ledger preserves a complete audit trail of every credit and debit and avoids race conditions from in-place balance overwrites.
:::

:::qa
What happens if the outbox relay worker crashes after sending the message to the order service?
---
The worker retries the unpublished outbox row, and the order service deduplicates on the outbox message ID so the order is marked paid only once.
:::

:::qa
What is out of scope in this payments case?
---
Designing the external card network, issuing banks, and inter-bank settlement clearing. This case focuses on idempotent charge recording and reliable downstream order notification.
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
