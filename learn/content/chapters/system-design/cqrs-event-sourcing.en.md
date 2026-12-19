---
title: "CQRS and event sourcing"
slug: cqrs-event-sourcing
section: system-design
description: "Append-only event log, materialized read projections, snapshots, and eventual projection lag math."
tags: ["cqrs","event-sourcing","projection"]
code: none
---

## Why it matters

Traditional CRUD apps overwrite rows in place (`UPDATE balance = 80`), losing audit history and forcing complex read joins onto the write database. Event Sourcing records every state change as an immutable append-only event (`+100`, `-30`, `+10`), while CQRS (Command Query Responsibility Segregation) separates the write path from fast, denormalized read projections. In production, this delivers full ledger auditability, time-travel debugging, and independent read/write scaling—provided you manage snapshots and projection lag properly.

## Definition

**Event Sourcing** stores state as an append-only log of immutable domain events rather than mutating current rows in place; current state is derived by folding (replaying) those events.

**CQRS** splits the write model (Commands that validate invariants and append events) from the read model (Queries against pre-computed, denormalized projections) into separate models or stores.

A **Projection** is an async consumer that reads the event log and updates query-optimized read tables (Postgres, Redis, or Elasticsearch). To avoid replaying long histories from index `0`, **Snapshots** persist aggregate state every `N` events (e.g., 500). The gap `event_log_head - last_applied_seq` is the **projection lag**.

The requirement is clear: preserve a complete immutable audit log for writes, serve reads in < 10 ms, and keep projectors idempotent and lag-monitored.

## Example

Brute means the first naive approach. In a brute design, one normalized SQL table handles both transactional `UPDATE` writes and heavy reporting `JOIN` queries. Read queries contend for locks with writes, and audit history requires fragile database triggers.

Better means an improved step that still leaves a flaw. In a better design, events are written to an append-only log, yet every read replays all events from index `0` (no CQRS read projection and no snapshots). Loading an account with 100,000 events takes 450 ms+.

Optimal means CQRS + Event Sourcing + periodic Snapshots + idempotent Projections. The diagram below separates the command and query paths.

:::diagram
title: CQRS separates command log from read projections
caption: Commands append immutable events to the Event Store. An async Projector updates the Read Projection DB with checkpoints, serving fast queries.
lane: Command API | Event Store (Append Log) | Async Projector | Read Projection DB
:::

Below is a realistic immutable domain event contract appended with optimistic concurrency (`version`):

```json
{
  "eventId": "evt_9012a",
  "aggregateId": "wallet:usr_42",
  "version": 10,
  "type": "WalletDebited",
  "amountInr": 30,
  "occurredAt": "2026-01-15T10:12:00Z"
}
```

The event store table enforces optimistic concurrency via a composite primary key `(aggregate_id, version)`:

```sql illustrative
CREATE TABLE domain_events (
  aggregate_id TEXT NOT NULL,
  version INT NOT NULL,
  event_type TEXT NOT NULL,
  payload JSONB NOT NULL,
  PRIMARY KEY (aggregate_id, version)
);
-- Projection tracks last_applied_version so replayed events are idempotent
```

Now check the replay latency, snapshot sizing, and projection lag math:

| Metric | Assumption | Result |
| --- | --- | --- |
| Full replay without snapshot | 100,000 events/aggregate (~4.5 us/event) | ~450 ms per read/command load! |
| Replay with snapshot (`N = 500`) | Load snapshot + replay max 500 events | ~2.2 ms load time (~200x faster) |
| Read projection query | Pre-materialized `wallet_summary` row | ~2 ms p99 `O(1)` lookup |
| Async projection lag | 5,000 events/s, 50 ms consumer delay | ~250 events lag between write & read DB |
| Storage growth | 1M events/day * 300 bytes/event | ~300 MB/day (~110 GB/year raw) |

The trade-off has two sides. CQRS + Event Sourcing provides a complete audit trail, zero read-write lock contention, and tailored read views (SQL + Search). However, read projections are **eventually consistent** (~50 ms lag), and evolving event schemas require upcasters (version adapters) when replaying older events.

## Dry run

Suppose `wallet:usr_42` has events `WalletCredited(+100)`, `WalletDebited(-30)`, and `WalletCredited(+10)`. A new command `Debit(20)` arrives. The command handler loads the latest snapshot plus recent events to verify balance `80 >= 20`, then appends `(wallet:usr_42, version=10, WalletDebited(-20))` to `domain_events`. The `PRIMARY KEY (aggregate_id, version)` rejects concurrent double-spends.

The Async Projector picks up `version=10`, sees `wallet_summary.last_applied_version` is `9` (`10 > 9`), updates the balance to `80 - 20 = 60`, and saves `last_applied_version = 10`. If the projector crashes and redelivers event `10`, it sees `10 <= 10` and skips the duplicate cleanly.

## Common mistakes

- Applying CQRS + Event Sourcing to simple CRUD services where a standard SQL table suffices, adding needless operational and eventual-consistency complexity.
- Writing non-idempotent projectors (`balance = balance - 20` without checking `last_applied_version`), causing duplicate broker deliveries to double-apply updates.
- Replaying long aggregate histories without snapshots, pushing command load latency into hundreds of milliseconds or seconds.
- Ignoring eventual projection lag when users expect immediate read-your-writes after submitting a command.

## Summary

- **Immutable event log.** Event Sourcing stores every state change as an append-only event instead of overwriting rows in place.
- **CQRS split.** Commands write with optimistic concurrency (`PRIMARY KEY (aggregate_id, version)`); queries read fast denormalized projections.
- **Snapshots cut replay.** Taking a snapshot every 500 events cuts a 100k-event replay from ~450 ms down to ~2.2 ms.
- **Idempotent projectors.** Track `last_applied_version` so redelivered events never corrupt projection state.
- **Eventual read lag.** Read projections trail writes by async lag (~50 ms); return updated state from commands when immediate read-your-writes is needed.

The next chapter covers CRDTs, which let multi-leader replicas merge concurrent updates deterministically without central locks.

## Practice

1. If an aggregate has 100,000 events and replaying each event takes 4.5 microseconds, how long does loading take without a snapshot vs with a snapshot every 500 events?

:::answer
Without a snapshot, loading takes `100,000 * 4.5 us = 450 ms`. With a snapshot every 500 events, at most 500 events are replayed: `500 * 4.5 us ≈ 2.25 ms` (~200x faster).
:::

2. What concurrency bug does `PRIMARY KEY (aggregate_id, version)` prevent on `domain_events`?

:::answer
It enforces optimistic concurrency control: if two concurrent commands both read `version = 9` and try to append `version = 10`, the second insert fails on the primary key constraint, preventing double-spending.
:::

3. Why must a projector track `last_applied_version`?

:::answer
Message brokers provide at-least-once delivery, so the same event can be delivered twice. Checking `if event.version <= last_applied_version` makes the projector idempotent and skips duplicates safely.
:::

4. How are old events read when an event schema changes in an event-sourced system?

:::answer
Immutable historical events are never mutated; instead, **upcasters** (adapter functions) transform `v1` event payloads into `v2` format at replay/read time.
:::

## Interview Q&A

:::qa
Are CQRS and Event Sourcing the same thing, or can they be used independently?
---
They are distinct patterns often paired together. You can use CQRS without Event Sourcing (e.g., writes to a Postgres primary streamed via Debezium CDC to an Elasticsearch read store), and you can use Event Sourcing with direct aggregate replay, though CQRS projections are needed at scale.
:::

:::qa
If a user places an order and immediately loads `/orders` while the projection lags by 50 ms, how do you handle it?
---
Three common ways: (1) return the updated state directly in the Command API response for optimistic UI rendering, (2) pass `minVersion` in the query so the read endpoint waits briefly or falls back, or (3) design the UI around async confirmation.
:::

:::qa
How do you implement GDPR "Right to be Forgotten" in an immutable event store?
---
Encrypt PII fields (name, email) inside events using a per-user encryption key stored in a key vault (crypto-shredding). When a user requests deletion, delete their encryption key—the event log stays immutable while the PII becomes permanently unreadable.
:::

:::qa
How do you rebuild a projection for a new query requirement?
---
Because the event log holds the full history, spin up a new projection table/index, replay all events from offset `0`, and atomically swap read traffic to the new projection once caught up.
:::

:::qa
Should every microservice use CQRS + Event Sourcing?
---
No. It shines for financial ledgers, audit-critical workflows, and asymmetric read/write scaling. For simple CRUD services (user settings, preferences), it adds unnecessary operational overhead and eventual-consistency edge cases.
:::

## Problems

Read these next. They are the AWS, PostgreSQL, HTTP, MDN, and Redis docs behind this course.

1. [Elastic Load Balancing](https://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/how-elastic-load-balancing-works.html)
2. [CloudFront](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Introduction.html)
3. [SQS](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/welcome.html)
4. [DynamoDB partitions](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.Partitions.html)
5. [PostgreSQL high availability](https://www.postgresql.org/docs/current/high-availability.html)
6. [HTTP semantics](https://www.rfc-editor.org/rfc/rfc9110.html)
7. [HTTP status codes](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status)
8. [Redis client-side caching](https://redis.io/docs/latest/develop/use/client-side-caching/)
