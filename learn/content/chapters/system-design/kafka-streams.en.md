---
title: "Kafka and event streams"
slug: kafka-streams
section: system-design
description: "Key 42 on 8 partitions routes to partition 2. A log end of 100 and consumer offset of 88 leave a lag of 12 records."
tags: ["kafka","partition","lag"]
code: none
---

## Why it matters

Work that vanishes after one reader acknowledges it cannot be replayed, and a slow reader gives no number for how far behind it sits. An interviewer asks where ordering lives and what consumer lag means. In production, one customer's updates must stay in order, and operators must measure how far behind a slow consumer is. In this lesson, key `42` across `8` partitions lands on partition `2` (`42 % 8 = 2`), and a log end of `100` minus offset `88` leaves a lag of `12`.

## Definition

An event stream is an append-only log where new records are added only at the end. A topic is the name of that log, and a partition is one ordered slice of the topic. Producers route by key modulo partitions, so the same key always lands on the same partition and keeps its order. Changing the partition count changes the modulo and can split future writes onto a different slice.

An offset is the position of a record within one partition. A consumer group is a set of readers sharing a topic: within one group, each partition is assigned to only one consumer so ordering is preserved. Another consumer group tracks its own offsets independently and can replay from an older offset until retention expires. Unlike a traditional queue that deletes messages on ack, a log keeps records for the retention window.

| | Traditional queue | Append-only event log |
| --- | --- | --- |
| What it is | A line of jobs | A partitioned log that grows only at the end |
| After ack | Message is deleted | Record stays until retention expires |
| Ordering | Single line; parallel workers can reorder | Strict order per partition (`key % partitions`) |
| Replay | Cannot re-read deleted messages | Can restart from any retained offset |

## Example

Brute is using a traditional queue with no partition key and no retention: once acknowledged, messages vanish so a second analytics service cannot replay them, and parallel workers can process one customer's events out of order.

Better is creating an 8-partition topic without a partition key (round-robin). Throughput scales horizontally, but events for key `42` scatter across partitions and lose per-key ordering.

Optimal combines keyed partitioning (`42 % 8 = 2`), consumer group isolation (1 partition -> 1 consumer per group), and offset/lag tracking within a defined retention window.

:::diagram
title: Key 42 stays on one slice
caption: Key 42 across 8 partitions routes to partition 2, and log end 100 minus consumer offset 88 leaves a lag of 12 records.
lane: producer | partition | consumer group
:::

The topic, consumer group, and retention policy contract in YAML:

```yaml
stream_topic:
  name: order-events
  partitions: 8
  replication_factor: 3
  retention_hours: 168   # 7 days replay window
consumer_group:
  name: billing-v1
  assignment: one_partition_per_consumer
  offset_commit: after_processing
```

A JSON telemetry snapshot of consumer lag on partition `2`:

```json
{
  "topic": "order-events",
  "partition": 2,
  "sample_key": 42,
  "log_end_offset": 100,
  "consumer_offset": 88,
  "lag_records": 12
}
```

| Metric | Assumption | Result |
| --- | --- | --- |
| Partition selection | Key `42` across `8` partitions (`42 % 8`) | Partition `2` (`8 * 5 + 2`) |
| Consumer lag | Log end `100` - consumer offset `88` | `12` records behind |
| Max parallel consumers | `8` partitions in topic | `8` active consumers per group |
| Daily log storage | 10,000 events/s × 500 B × 86,400 s | 432 GB/day (before compression) |
| Lag drain time | 12 queued records at 4 records/s | 3 seconds to catch up |

## Dry run

Suppose a producer emits an event with key `42` representing a customer billing update. Because `42 % 8 = 2`, the record appends to the end of partition `2` at offset `99`, advancing the log end to `100`. In consumer group `billing-v1`, partition `2` is assigned to a single worker currently at offset `88` — leaving a lag of `100 - 88 = 12` unread records. Meanwhile, a separate `analytics-v1` group can replay partition `2` from offset `0` because the 7-day retention policy still holds those records on disk.

## Common mistakes

- Expecting global ordering across the entire topic; order holds only within a single partition (`key 42` -> partition `2`).
- Expecting a second read after ack in a traditional queue; queues remove acknowledged messages.
- Treating lag `12` as a live cluster benchmark; `100` and `88` are lesson assumptions.
- Changing partition counts and expecting existing keys to stay on their old slice; modulo remaps them.
- Assigning one partition to two consumers in the same group, which breaks per-key ordering.

## Summary

- **Partitioning.** Key `42` across `8` partitions yields remainder `2`, keeping all its events ordered on partition `2`.
- **Consumer lag.** Log end `100` minus consumer offset `88` equals `12` pending records.
- **Replay.** An append-only log retains records until the retention limit, letting groups re-read from older offsets.
- **Consumer groups.** Each partition maps to one consumer per group, while separate groups maintain independent offsets.
- **Partition count.** Changing the partition count alters `key % partitions` and can split key ordering.

## Practice

1. On an `8`-partition topic, which partitions receive key `42` and key `40`?

:::answer
Key `42` routes to partition `2` because `42 % 8 = 2`. Key `40` routes to partition `0` because `40 % 8 = 0`. A key always lands on its modulo partition.
:::

2. If the log end offset is `100` and the consumer offset is `88`, what is the lag, and why can the log still be replayed?

:::answer
The lag is `100 - 88 = 12` records. The log supports replay because an append-only log keeps records until the retention limit expires rather than deleting them on ack.
:::

3. If a consumer group runs 10 consumer instances on an 8-partition topic, how many instances actively read?

:::answer
Only 8 instances actively read and 2 sit idle, because within one consumer group each partition can be assigned to at most one consumer.
:::

## Interview Q&A

:::qa
Why does key 42 land on partition 2 and stay ordered?
---
Records inside each partition are strictly ordered by append position. The producer computes `key % partitions` (`42 % 8 = 2`), so every event for key `42` appends to partition `2` in sequence.
:::

:::qa
What is consumer lag and what does it signal?
---
Lag is `log_end_offset - consumer_offset` (`100 - 88 = 12`). It measures how many records a consumer group is behind; continuously growing lag signals under-provisioned consumers or a slow downstream dependency.
:::

:::qa
Why can an event log replay records when a queue cannot?
---
A traditional queue deletes messages once acknowledged by a consumer. An append-only event log retains messages on disk until the retention window (e.g., 7 days) expires, allowing any consumer group to rewind its offset and replay.
:::

:::qa
What happens to ordering if you increase the partition count?
---
Increasing partitions from `8` to `16` changes `42 % 16` to `10`. Older records remain on partition `2` while new ones land on partition `10`, temporarily splitting ordering for key `42` across two slices.
:::

:::qa
How do you handle a hot-key skew in a partitioned topic?
---
If one customer key generates 80% of traffic, its single partition becomes a bottleneck. You can mitigate skew by salting the key (e.g., `customer_id + bucket`) or routing high-volume tenants to dedicated topics.
:::

:::qa
What happens during a consumer group rebalance?
---
When a consumer instance joins, crashes, or misses its heartbeat, the broker revokes and reassigns partitions among the remaining healthy consumers in the group. Using cooperative incremental rebalancing and committing offsets after processing minimizes duplicate reprocessing during a rebalance.
:::

## Problems

Read these next. They are the AWS, PostgreSQL, HTTP, MDN, and Redis pages behind this course.

1. [Amazon MSK (Kafka) partitions and consumers](https://docs.aws.amazon.com/msk/latest/developerguide/what-is-msk.html)
2. [Amazon Kinesis Data Streams shards](https://docs.aws.amazon.com/streams/latest/dev/key-concepts.html)
3. [Redis Streams consumer groups](https://redis.io/docs/latest/develop/data-types/streams/)
4. [PostgreSQL write-ahead logging (WAL)](https://www.postgresql.org/docs/current/wal-intro.html)
5. [PostgreSQL logical decoding](https://www.postgresql.org/docs/current/logicaldecoding-explanation.html)
6. [JSON Media Type (RFC 8259)](https://www.rfc-editor.org/rfc/rfc8259.html)
