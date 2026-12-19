---
title: ID generation
slug: id-generation
section: system-design
description: Fixed time 1000, node 3, and sequence 7 produce ID 1024055. Keeping time in the high bits ensures later IDs always sort larger.
tags: [snowflake, uuid, ids]
code: none
---

## Why it matters

A single database auto-increment counter breaks down on a second writer — both hand out `1`. A random UUID avoids collisions, but it does not sort by time and scatters database B-tree index writes. Generating time-ordered IDs across many machines without a central lock requires three parts: time, node, and sequence. In this lesson's compact layout, time `1000`, node `3`, and sequence `7` produce `1024055`.

## Definition

An ID generator issues unique identifiers across distributed nodes without collisions. Auto-increment relies on a single counter, creating a write bottleneck or conflict across multiple writers. Random UUIDv4 requires no coordinator, but random keys cause scattered B-tree leaf writes and frequent page splits.

A Snowflake-style ID packs three fields into one integer: timestamp in the high bits, node ID in the middle, and a per-millisecond sequence in the low bits. Placing time in the high bits ensures later IDs sort larger than earlier ones, and each node generates IDs independently without talking to other nodes. Modern 128-bit formats like UUIDv7 and ULID apply the same principle by placing a 48-bit millisecond timestamp in the high bits followed by random bits, giving B-tree index locality without needing node-ID coordination.

| | Auto-increment | UUIDv4 | Snowflake-style |
| --- | --- | --- | --- |
| Ordering | Follows one counter | Random, no time order | Time in high bits, later is larger |
| Coordination | Single writer / DB lock | No coordinator | Unique node ID at startup only |
| Index locality | Sequential, cache-friendly | Random page splits | Mostly append-only B-tree writes |
| Common pitfall | Two DBs both issue `1` | 128-bit size, random index | Two nodes share the same node ID |

## Example

Brute is using a single database `SERIAL` or `AUTO_INCREMENT` column. It is simple on one writer, but two regions or shards can both issue `1`, and a single counter becomes a write bottleneck.

Better is generating random UUIDv4 values on each application server. There is zero coordination and collisions are negligible, yet 128-bit random keys insert at random B-tree positions and hurt buffer-pool cache hit rates.

Optimal is a time-ordered 64-bit Snowflake-style ID: timestamp in the high bits, a unique node ID in the middle, and a local sequence counter in the low bits.

:::diagram
title: Time-ordered distributed ID layout
caption: Timestamp sits in the high bits for chronological sorting, node ID isolates workers without locks, and sequence handles bursts within one tick.
lane: timestamp (high bits) | node ID (middle bits) | sequence (low bits)
:::

The lesson's compact bit layout compared with a production 64-bit Snowflake contract looks like this in YAML:

```yaml
id_generator:
  lesson_layout:
    formula: "(time << 10) | (node << 4) | seq"
    time_bits: 10
    node_bits: 6
    seq_bits: 4
  production_snowflake_64bit:
    sign_bit: 1        # always 0
    timestamp_bits: 41 # ms since custom epoch (~69 years)
    node_bits: 10      # up to 1,024 nodes
    sequence_bits: 12  # up to 4,096 IDs/ms per node
```

With fixed inputs `time = 1000`, `node = 3`, `seq = 7` and the next tick `1001`, the allocated IDs look like this:

```json
{
  "lesson_id": {
    "time": 1000,
    "node": 3,
    "sequence": 7,
    "computed_id": 1024055
  },
  "order_check": {
    "earlier_time_1000_seq_7": 1024007,
    "later_time_1001_seq_1": 1025025,
    "later_is_greater": true
  }
}
```

| Metric | Assumption | Result |
| --- | --- | --- |
| Lesson ID math | `(1000 << 10) \| (3 << 4) \| 7` | `1024000 + 48 + 7 = 1,024,055` |
| Time-order check | `(1000 << 10) \| 7` vs `(1001 << 10) \| 1` | `1,024,007 < 1,025,025` |
| Production timestamp range | 41 bits at 1 ms resolution | ~69.7 years from custom epoch |
| Per-node burst rate | 12-bit sequence per ms | 4,096 IDs/ms (~4.09M IDs/s/node) |
| Cluster capacity | 1,024 nodes × 4,096 IDs/ms | ~4.19M IDs/ms cluster-wide |

## Dry run

In the lesson formula `(time << 10) | (node << 4) | seq`, plug in `time = 1000`, `node = 3`, and `seq = 7`. `1000 * 1024 = 1024000`, `3 * 16 = 48`, and adding `7` yields `1024055` because the bit fields do not overlap. Now compare `time = 1000, seq = 7` (`1024007`) against the next tick `time = 1001, seq = 1` (`1025025`): even though the earlier ID has sequence `7` and the later ID has `1`, the later ID sorts larger because time sits in the high bits.

## Common mistakes

- Assigning the same node ID to two workers, causing duplicate IDs in the same millisecond and sequence.
- Placing the sequence above the timestamp, which breaks chronological sort order.
- Using random UUIDv4 as a clustered primary key without accounting for B-tree page splits.
- Ignoring NTP clock skew; if the wall clock jumps backward, duplicate IDs can be generated.
- Confusing the lesson's compact shifts (10, 4) with production 64-bit Snowflake widths (41, 10, 12).

## Summary

- **Auto-increment.** Simple on one database counter, but bottlenecks or collides across multiple writers.
- **UUIDv4.** Needs no coordinator, but random keys scatter B-tree index writes.
- **Snowflake layout.** Packing timestamp, node ID, and sequence into 64 bits gives lock-free, time-ordered IDs.
- **Time dominance.** `1024007 < 1025025` proves a smaller sequence on a later tick still sorts larger.
- **Clock safety.** Production generators require unique node IDs and protection against backward clock jumps.

## Practice

1. In the lesson layout `(time << 10) | (node << 4) | seq`, how do `time = 1000`, `node = 3`, and `seq = 7` combine into `1024055`?

:::answer
`1000 << 10` equals `1000 * 1024 = 1024000`. `3 << 4` equals `3 * 16 = 48`. Sequence `7` sits in the low bits. Because the fields do not overlap, `1024000 + 48 + 7 = 1024055`.
:::

2. Why does a later timestamp with sequence `1` still sort larger than an earlier timestamp with sequence `7`?

:::answer
Because time occupies the high bits (`<< 10`). `time = 1000, seq = 7` produces `1024007`, whereas `time = 1001, seq = 1` produces `1025025`. Advancing time by 1 adds `1024`, which a sequence of `7` cannot overtake.
:::

3. In a production 64-bit Snowflake generator, how many IDs can one node generate in a single millisecond?

:::answer
A 12-bit sequence field allows `2^12 = 4,096` IDs per millisecond per node. If demand exceeds 4,096 in one millisecond, the node waits until the next millisecond tick.
:::

## Interview Q&A

:::qa
What is the difference between auto-increment, UUIDv4, and Snowflake-style IDs?
---
Auto-increment relies on a single database counter and bottlenecks under multiple writers. UUIDv4 needs no coordination but scatters B-tree indexes with random keys. Snowflake-style IDs pack time, node ID, and sequence into a 64-bit integer for lock-free, time-ordered generation.
:::

:::qa
Why do Snowflake IDs sort chronologically?
---
The timestamp is placed in the most significant bits (right after the sign bit). Every new millisecond produces a larger integer than any previous millisecond, even when the sequence resets to `0` or `1`.
:::

:::qa
What happens if the system clock jumps backward due to NTP?
---
If the clock moves backward, a generator could reuse an earlier timestamp and sequence, creating duplicate IDs. Production systems wait out small backward drifts or refuse requests and alert if skew exceeds a threshold.
:::

:::qa
How does UUIDv4 hurt database index performance?
---
Because UUIDv4 is random, each insert lands on an arbitrary B-tree leaf page rather than the rightmost page. When the working set exceeds RAM, this causes extra disk I/O and frequent page splits.
:::

:::qa
How are 10-bit node IDs assigned safely in a cluster?
---
At startup, each worker acquires a unique `0..1023` node ID from a coordinator like ZooKeeper/etcd, a database lease table, or a StatefulSet pod ordinal so two nodes never collide.
:::

:::qa
When is UUIDv7 or ULID a better choice than Snowflake?
---
When you want standard 128-bit UUID compatibility without operating a coordinator like ZooKeeper or etcd to assign unique node IDs. UUIDv7 places a 48-bit Unix millisecond timestamp in the high bits and random bits below, preserving time-ordered B-tree inserts with zero node-ID setup.
:::

## Problems

Read these next. They are the AWS, PostgreSQL, HTTP, MDN, and Redis pages behind this course.

1. [DynamoDB auto-generated partition keys](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/bp-partition-key-design.html)
2. [PostgreSQL UUID and sequence types](https://www.postgresql.org/docs/current/datatype-uuid.html)
3. [UUID Specification (RFC 9562)](https://www.rfc-editor.org/rfc/rfc9562.html)
4. [MDN Crypto.randomUUID()](https://developer.mozilla.org/en-US/docs/Web/API/Crypto/randomUUID)
5. [Redis INCR atomic counters](https://redis.io/docs/latest/commands/incr/)
6. [PostgreSQL B-Tree indexes](https://www.postgresql.org/docs/current/btree.html)
