---
title: Delivery guarantees
slug: delivery-guarantees
section: system-design
description: At least once can produce 2 deliveries from one send and one retry, at most once stays 1 attempt with no retry, and an idempotent consumer keeps the side effect at 1.
tags: [delivery, retry, idempotency]
code: none
---

## Why it matters

A timeout does not tell you whether a message arrived or vanished on the way. If you retry, the consumer can see it twice. If you never retry, a lost send is gone forever. An interviewer asks for three guarantees: the message may arrive twice, the message may be lost, or the side effect happens once. In a real system, moving money must never run twice, while dropping a sample metric can be acceptable. In this lesson, 1 send plus 1 retry yields up to 2 deliveries, whereas 0 retries stays at 1 attempt.

## Definition

At-most-once means a message may be lost because retries are set to 0. At-least-once means a message may arrive more than once because the sender retries after a timeout, so the handler must be safe to run twice. Effectively-once (exactly-once in practice) means the transport may still deliver twice, but the consumer stores a deduplication key and executes the side effect only once.

If the consumer acknowledges before doing the work and crashes, the work is lost — that behaves like at-most-once. If it acknowledges after committing the work and crashes before the ack reaches the broker, the broker redelivers — that is at-least-once. In a queue, one worker among competing consumers takes each message. In pub/sub, each subscription receives a copy and must handle its own retries. Across Kafka, RabbitMQ, and SQS, the same two questions apply: can retries duplicate a message, and does the consumer skip duplicates?

| Guarantee | Mechanism | Duplicate risk | Loss risk | Best fit |
| --- | --- | --- | --- | --- |
| At-most-once | Ack before work, retry = 0 | None (1 attempt) | Yes, on crash/drop | Telemetry, sample metrics |
| At-least-once | Ack after work, retry >= 1 | Yes (2+ deliveries) | No (until DLQ/TTL) | Emails, indexing, logs |
| Effectively-once | At-least-once + dedup key | Absorbed by store | No | Payments, inventory, ledger |

## Example

Brute is the simplest option: at-most-once, where the producer sends once (retry 0) and the consumer acks before processing. A message can be lost on a network drop or crash, though it is never duplicated.

Better is at-least-once: the consumer acks after committing work and the producer retries on timeout. One send plus one retry can produce 2 deliveries. Nothing is silently lost, but without deduplication a payment or debit can run twice.

Optimal pairs at-least-once delivery with a consumer-side idempotency store. The transport can still deliver the message twice, but the consumer checks `message_id` inside the same database transaction so the side effect commits exactly once.

:::diagram
title: At-least-once delivery with idempotent consumer
caption: Producer retries on timeout, delivering msg_42 twice to the broker, while the consumer deduplication ledger ensures only one side effect runs.
node: producer | Producer (retry=1)
node: broker | Broker Queue (ack-after-work) | producer
node: consumer | Consumer Handler | broker
node: ledger | Dedup Ledger (msg_42) | consumer
link: producer | broker | 1 send + 1 retry
link: broker | consumer | 2 deliveries
link: consumer | ledger | 1 committed effect
:::

The consumer and broker reliability policy is defined in YAML:

```yaml
consumer_policy:
  topic: payment-events
  ack_mode: manual_after_commit
  max_retries: 3
  retry_backoff_ms: 500
  dead_letter_topic: payment-events-dlq
  dedup_store: postgres_unique_key
```

The consumer inserts into a `processed_messages` table inside the same atomic database transaction:

```sql illustrative
BEGIN;
INSERT INTO processed_messages (message_id, processed_at)
VALUES ('msg_42', NOW())
ON CONFLICT (message_id) DO NOTHING;
-- Proceed with ledger debit only if 1 row was inserted
COMMIT;
```

| Metric | Assumption | Result |
| --- | --- | --- |
| At-most-once attempts | 1 send + 0 retries | 1 attempt (0 duplicates, loss possible) |
| At-least-once deliveries | 1 send + 1 retry on timeout | Up to 2 deliveries per message |
| Effectively-once side effects | 2 deliveries + `ON CONFLICT DO NOTHING` | 1 committed effect |
| Dedup lookup overhead | 1 primary-key index check per event | +1 to +3 ms per message |
| Dedup storage (30 days) | 1M events/day × 64 B/key × 30 days | 1.92 GB |

## Dry run

Suppose the producer sends `msg_42` over an unreliable network. The broker persists it to the queue and delivers it to a consumer worker. The consumer opens a database transaction, inserts `msg_42` into `processed_messages`, debits the customer ledger, and commits. However, a network timeout drops the acknowledgment packet before it reaches the broker. Because no ack arrived within the visibility timeout, the broker redelivers `msg_42` (making 2 deliveries total). On the second delivery, the consumer starts a transaction and attempts to insert `msg_42` into `processed_messages`. `ON CONFLICT DO NOTHING` inserts 0 rows because `msg_42` is already committed. The consumer skips the second debit and immediately sends the ack to the broker, so the side effect ran only once.

## Common mistakes

- Treating 1 attempt in at-most-once as proof that the consumer received and processed the message.
- Re-running side effects on a retry while claiming the broker provides exactly-once delivery.
- Naming Kafka, RabbitMQ, or SQS as a guarantee without checking ack timing and consumer deduplication.
- Sending the ack before the work completes, then losing messages when a worker crashes.
- Assuming pub/sub fanout provides exactly-once semantics; every subscriber path can still retry and duplicate.

## Summary

- **At-most-once.** With 0 retries, only 1 attempt happens and a lost send is never repeated.
- **At-least-once.** Retrying on timeout (1 send + 1 retry = 2 possible deliveries) prevents silent loss, so handlers must be idempotent.
- **Effectively-once.** The transport remains at-least-once, while a consumer deduplication store blocks duplicate side effects.
- **Ack timing.** Acking before work risks data loss; acking after work risks duplicate delivery.
- **Broker vs consumer.** Queues and pub/sub govern transport; end-to-end once semantics come from the consumer's database transaction.

## Practice

1. If a producer makes 1 initial send and 2 retries after timeouts, how many deliveries are possible under at-least-once?

:::answer
3 deliveries. One initial send plus two retries equal 3 attempts. Without consumer-side deduplication, the side effect can execute up to 3 times.
:::

2. Why does 1 attempt under at-most-once not prove the consumer processed the message?

:::answer
At-most-once uses 0 retries, so only 1 send is attempted. If that packet drops on the network or the consumer crashes after an early ack, the broker never retries.
:::

3. How does a consumer prevent a double charge under at-least-once delivery?

:::answer
Inside the same database transaction as the business write, the consumer inserts the unique `message_id` into `processed_messages`. On conflict, it skips the debit and simply acknowledges the message.
:::

## Interview Q&A

:::qa
What is the difference between at-least-once and at-most-once?
---
At-most-once sets retries to 0: a message may be lost, but it is never duplicated. At-least-once retries on timeout or failure, so 1 send and 1 retry can yield 2 deliveries to the consumer, requiring an idempotent handler.
:::

:::qa
How is exactly-once achieved in practice?
---
Pure exactly-once delivery across a network is impossible because an ack can always be lost. In practice, systems combine at-least-once transport with a consumer-side idempotency key (`processed_messages` unique constraint) so duplicate deliveries produce zero extra side effects.
:::

:::qa
How does acking before work differ from acking after work?
---
Acking before work means a worker crash loses the message because the broker has already removed it (at-most-once). Acking after work means a crash before the ack triggers redelivery from the broker (at-least-once).
:::

:::qa
How do queues and pub/sub differ in delivery guarantees?
---
In a queue, one worker among competing consumers receives each message, whereas in pub/sub each subscription receives a copy. Both can drop or duplicate messages on a path, so every subscriber needs its own deduplication check for once-only effects.
:::

:::qa
When do you need a Dead Letter Queue (DLQ)?
---
When a poison message repeatedly fails processing and exceeds `max_retries`, an at-least-once queue can stall behind it. A DLQ isolates that message so healthy traffic continues flowing while operators inspect the failure.
:::

## Problems

Read these next. They are the AWS, PostgreSQL, HTTP, MDN, and Redis pages behind this course.

1. [Amazon SQS at-least-once delivery](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/standard-queues.html#standard-queues-at-least-once-delivery)
2. [Amazon SQS dead-letter queues](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-dead-letter-queues.html)
3. [PostgreSQL INSERT ON CONFLICT](https://www.postgresql.org/docs/current/sql-insert.html)
4. [HTTP idempotent methods (RFC 9110)](https://www.rfc-editor.org/rfc/rfc9110.html#name-idempotent-methods)
5. [Redis streams consumer groups](https://redis.io/docs/latest/develop/data-types/streams/)
6. [MDN HTTP retry and status codes](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status)
