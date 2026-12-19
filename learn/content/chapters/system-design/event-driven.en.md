---
title: "Event-driven architecture"
slug: event-driven
section: system-design
description: "The outbox pattern keeps the order row and event in one transaction, and schema versioning protects consumers from unknown v3 payloads."
tags: ["events","outbox","schema"]
code: none
---

## Why it matters

A service can save its own row and fail to tell anyone else, or broadcast an event and then roll the row back. An interviewer asks who decides the next step, and how the database row and the event stay consistent. In production, an order must not exist without its event, and a downstream listener must not act on an order that rolled back. In this lesson, outbox flags `1, 1, 0, 1` leave 1 gap, and an event at version 3 is rejected by a consumer that only knows versions 1 and 2.

## Definition

In an event-driven architecture, a service completes its local write and publishes an event recording that something happened, and other services react. Choreography has no central conductor: each service knows which events it subscribes to and what action to take. New listeners can join without modifying existing services, though missed events are quiet and the end-to-end flow is harder to trace. Orchestration puts one conductor service in charge of telling each participant the next step in order. The workflow is easy to read in one place, but the conductor can become a bottleneck and a single point of change.

The transactional outbox pattern closes the dual-write split. The order row and the outbox row are written inside the same database transaction: either both commit or neither does. A relay publisher reads the outbox and sends events to the broker. An event schema defines the payload shape and carries a version number so a consumer knowing versions 1 and 2 rejects version 3 rather than guessing new fields.

| | Choreography | Orchestration |
| --- | --- | --- |
| What it is | Each service reacts to events | One conductor service directs each step |
| Who decides next | The subscribing service | The conductor service |
| Failure mode | Missed events stay silent | Conductor can become a bottleneck |
| When to use | Loose coupling, easy new listeners | Strict step order, central visibility |

## Example

Brute is a naive dual write: the service commits the order to the database and then makes a separate network call to publish the event. A crash between those two steps produces flags `1, 1, 0, 1` across 4 orders — leaving 1 order without an event (gap = 1).

Better adds an outbox table so the row and event commit together, but sends unversioned payloads. Nothing is lost on commit, yet when a producer emits a breaking version 3 field, an older consumer guesses the shape and corrupts downstream state.

Optimal combines the transactional outbox with a versioned JSON event envelope and a strict consumer schema check (`schema_version <= known_version`).

:::diagram
title: Order and notice commit together
caption: The order row and outbox row commit in a single transaction, and the relay publisher forwards the versioned event to the listener.
lane: order row | outbox row | publisher | listener
:::

Both the order and the outbox record are written in one atomic SQL transaction:

```sql illustrative
BEGIN;
INSERT INTO orders (order_id, user_id, total_paise)
VALUES ('ord_501', 'usr_88', 45000);

INSERT INTO outbox_events (event_id, aggregate_id, event_type, schema_version, payload)
VALUES ('evt_901', 'ord_501', 'OrderPlaced', 2, '{"order_id":"ord_501","total_paise":45000}');
COMMIT;
```

The relay publisher emits this versioned JSON event envelope to the broker:

```json
{
  "event_id": "evt_901",
  "event_type": "OrderPlaced",
  "schema_version": 2,
  "occurred_at": "2026-04-01T10:15:00Z",
  "payload": {
    "order_id": "ord_501",
    "total_paise": 45000
  }
}
```

| Metric | Assumption | Result |
| --- | --- | --- |
| Dual-write gap (brute) | Outbox flags `[1, 1, 0, 1]` | 1 missing event out of 4 |
| Outbox gap (optimal) | Atomic `orders` + `outbox_events` commit | 0 missing events |
| Event payload size | 512 B JSON envelope per order | 512 MB per 1M events |
| Relay polling lag | Poll interval = 100 ms (or CDC tail) | <= 100 ms publish delay |
| Schema check | Event v3 vs consumer known v2 | Rejected to DLQ (no guessing) |

## Dry run

Suppose the checkout service places `ord_501` for a customer. Within a single database transaction, it inserts the `orders` row and the `outbox_events` row (`schema_version: 2`, `event_id: evt_901`) and commits both atomically. The relay publisher polls `outbox_events`, reads `evt_901`, publishes it to the message broker, and updates `published_at`. If the relay crashes after publishing but before updating `published_at`, it will redeliver `evt_901` on restart, yet the outbox gap is never 1. Downstream, the consumer receives `evt_901`, checks that `schema_version` 2 is within its known version 2, deduplicates on `event_id`, and processes the order. If an unexpected version 3 arrives, the consumer routes it to the DLQ instead of guessing fields.

## Common mistakes

- Committing the order and publishing the event in a separate call; a crash in between leaves a row with no event.
- Publishing the event first and rolling back the order; listeners act on a ghost order.
- Guessing unknown fields on version 3 instead of rejecting incompatible schema versions.
- Looking for a central conductor in choreography; the flow lives across event subscriptions, not in one file.
- Treating the lesson's gap of 1 as a measured production miss rate.

## Summary

- **Choreography vs Orchestration.** Choreography keeps services loosely coupled; orchestration makes strict step ordering visible in one place.
- **Transactional outbox.** The order row and outbox row must commit in the same database transaction.
- **At-least-once relay.** A relay crash can cause a duplicate send, but an outbox row is never silently lost (gap = 0).
- **Schema versioning.** Consumers must reject payloads newer than their known version rather than guessing fields.
- **Idempotent consumers.** Consumers must deduplicate on `event_id` so relay retries never cause duplicate side effects.

## Practice

1. With outbox flags `[1, 1, 0, 1]` across 4 orders, how many orders are missing an event, and what does that count become with a transactional outbox?

:::answer
1 order is missing an event because the third flag is 0. With a transactional outbox, the order and event commit together in one transaction, so the gap becomes 0.
:::

2. When a consumer understands only schema versions 1 and 2 and receives version 3, what should it do?

:::answer
It should reject version 3 and route it to a dead-letter queue rather than guessing fields. Guessing can misinterpret new or changed fields and corrupt state.
:::

3. Why is adding a new listener easier in choreography than in orchestration?

:::answer
Choreography has no central conductor. A new listener simply subscribes to the event on the broker without editing the producer or other services.
:::

## Interview Q&A

:::qa
Which two failure modes does the outbox pattern eliminate?
---
First, committing the order and crashing before sending the event, which causes silent data divergence. Second, publishing the event and then rolling back the order, which creates ghost orders. Writing both rows in one database transaction ensures both commit or both roll back together.
:::

:::qa
Can an outbox relay produce duplicate events after a crash?
---
Yes. If the relay publishes an event to the broker and crashes before marking the `outbox_events` row as sent, it will resend that event on restart. Consumers must therefore be idempotent on `event_id`.
:::

:::qa
When should you choose choreography over orchestration?
---
Choose choreography when services should stay independent and new listeners need to subscribe without changing existing code. Choose orchestration when steps have strict ordering and require central visibility and retry state.
:::

:::qa
Why is backward compatibility important for event schemas?
---
Producers and consumers rarely deploy simultaneously. Adding optional fields and enforcing `schema_version` checks prevents older consumers from misreading breaking version 3 payloads.
:::

:::qa
What is an alternative to polling the outbox table?
---
Change Data Capture (CDC) via transaction log tailing, such as Debezium. CDC reads the database write-ahead log and streams new `outbox_events` rows to the broker in near real time without repeated polling queries.
:::

## Problems

Read these next. They are the AWS, PostgreSQL, HTTP, MDN, and Redis pages behind this course.

1. [Amazon EventBridge](https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-what-is.html)
2. [Amazon SNS fanout](https://docs.aws.amazon.com/sns/latest/dg/sns-common-scenarios.html)
3. [PostgreSQL transactions](https://www.postgresql.org/docs/current/tutorial-transactions.html)
4. [PostgreSQL logical decoding (CDC)](https://www.postgresql.org/docs/current/logicaldecoding-explanation.html)
5. [Redis Pub/Sub and Streams](https://redis.io/docs/latest/develop/data-types/streams/)
6. [JSON Media Type (RFC 8259)](https://www.rfc-editor.org/rfc/rfc8259.html)
