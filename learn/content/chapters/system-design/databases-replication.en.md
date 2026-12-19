---
title: "Database replication"
slug: databases-replication
section: system-design
description: "Primary-replica WAL streaming, async vs sync replication, lag-aware read routing, and failover RPO trade-offs."
tags: ["replication","replica","lag"]
code: none
---

## Why it matters

A single database is a single point of failure. Replication maintains multiple copies of the data so both the service and its records survive a machine or availability-zone outage. The primary database accepts writes and streams Write-Ahead Log (WAL) changes to replicas. Under asynchronous replication, a replica can trail by tens of milliseconds—known as replication lag. Reading from a lagging replica right after a write can miss the change you just committed. In production, product catalog reads offload to replicas while payment confirmations and read-your-writes stay on the primary.

## Definition

Database replication is the continuous copying of data from a primary node to one or more replica nodes for fault tolerance and read scaling.

The primary is the leader node that accepts writes and generates WAL (Write-Ahead Log) records. A read replica is a follower node that replays those WAL records to stay in sync. Replication lag is the time or LSN (Log Sequence Number) distance a replica trails behind the primary.

Asynchronous replication acknowledges a write as soon as the primary flushes its local WAL; replicas apply it afterward. Synchronous replication waits for at least one standby replica to flush the WAL before returning `COMMIT`. Failover promotes a replica to become the new primary: if the promoted replica trailed under async lag, unapplied transactions are lost (measured as RPO — Recovery Point Objective).

The requirement is clear: scale read throughput and bound data loss on primary failure without exposing stale data to lag-sensitive reads.

## Example

Brute means the first naive approach. In a brute design, there is only a single primary database with no replicas. As read traffic grows, CPU hits 100%, and a host or disk failure takes the entire application down.

Better means an improved step that still leaves a flaw. In a better design, an async read replica is added and all `SELECT` queries are sent to it blindly. Read load drops on the primary, but users see their newly placed orders vanish on refresh, and a sudden primary crash loses recent commits.

Optimal means a production-ready replication topology: 1 primary + 1 synchronous standby (for zero-RPO failover) + N asynchronous read replicas (for read scaling), paired with lag-aware routing and post-write primary pinning. The diagram below shows the write and replication flow.

:::diagram
title: The write lands on the primary first
caption: The write lands on the primary first. The replica applies the same change afterwards. A read on the replica can be a moment behind.
lane: Client Write | Primary (WAL Commit) | Async Replica (Applies WAL) | Read Query
:::

Below is a realistic PostgreSQL monitoring query that inspects WAL byte lag and replay delay across replicas:

```sql illustrative
SELECT client_addr,
       state,
       sync_state,
       pg_wal_lsn_diff(pg_current_wal_lsn(), replay_lsn) AS lag_bytes,
       replay_lag
FROM pg_stat_replication;
```

Application-side DB routing configuration enforces a lag threshold and short-lived primary pinning after writes:

```yaml
db_routing:
  primary: "pg-primary.internal:5432"
  sync_standby: "pg-standby-az2.internal:5432"
  read_replicas:
    - "pg-read-1.internal:5432"
    - "pg-read-2.internal:5432"
  max_replica_lag_ms: 100
  pin_reads_to_primary_after_write_ms: 2000
```

Now check the capacity, latency, and failover RPO math for a workload of 5,000 writes/s and 25,000 reads/s:

| Metric | Assumption | Result |
| --- | --- | --- |
| Read scaling | 25,000 reads/s across 1 primary + 4 replicas | 5,000 reads/s per node (80% offloaded) |
| Async replication write p99 | Local WAL flush only (1.5 ms) | 1.5 ms write p99; ~40 ms typical lag |
| Async crash RPO | 5,000 writes/s * 40 ms unshipped WAL | Up to ~200 committed writes lost |
| Sync standby write p99 | Local flush (1.5 ms) + cross-AZ RTT (2.5 ms) | 4.0 ms write p99; RPO = 0 (0 writes lost) |
| Lag-aware circuit breaker | `max_replica_lag_ms: 100` | Replicas > 100 ms lag auto-drained from pool |

The trade-off has two sides. Async replicas give fast writes and high read throughput, but leave RPO > 0 on sudden failover and a staleness window for reads. Synchronous replication guarantees zero data loss (RPO = 0), but every commit waits for a cross-AZ round-trip (+2.5 ms) and writes can stall if the sync standby goes down without a fallback.

## Dry run

A user sends `POST /orders`. The Order Service commits an `INSERT` on the primary DB. The sync standby acknowledges the WAL flush in 2.5 ms, so the client receives `201 Created` in 4 ms and the router sets `pin_reads_to_primary_after_write_ms: 2000` for that user session.

Within the next 200 ms, the user refreshes `/orders`: because the 2-second pin is active, the `SELECT` routes to the primary and the new order appears immediately. Meanwhile, another user browses the product catalog; their `SELECT` routes to `pg-read-1`, whose `replay_lag` is 15 ms (`< 100 ms`). If a heavy batch job pushes `pg-read-1` lag to 350 ms, the router drains it from the read pool and shifts reads to `pg-read-2`.

## Common mistakes

- Assuming any read replica is safe to promote without checking lag; promoting a lagging async replica permanently drops unapplied transactions.
- Routing reads immediately after a write to an async replica, causing users to see their own new order or comment disappear.
- Adding read replicas expecting write throughput to increase; every replica must replay all WAL writes, so write scaling requires sharding.
- Omitting a `max_replica_lag_ms` health check in the read pool, allowing a stalled replica to serve increasingly stale data.

## Summary

- **Primary vs replica.** The primary accepts writes and streams WAL records; replicas replay WAL to offload read traffic.
- **Async vs sync.** Async replication yields 1.5 ms write p99 but can lose ~40 ms of writes (~200 at 5k/s) on crash; a sync standby takes 4 ms and keeps RPO = 0.
- **Read-your-writes.** Pin a user's reads to the primary for 2 seconds after a write to prevent stale-replica confusion.
- **Lag-aware routing.** Monitor `pg_stat_replication` and drain any replica whose lag exceeds 100 ms from the read pool.
- **Read vs write scaling.** Replicas scale reads only; scaling writes horizontally requires partitioning (sharding).

The next chapter explains how to partition data into shards once a single primary hits its write ceiling.

## Practice

1. If a system processes 5,000 writes/s and an async replica trails by 40 ms, roughly how many committed writes can be lost on a sudden primary crash?

:::answer
`5,000 writes/s * 0.04 s = 200` committed writes that were acknowledged on the primary but had not yet reached the replica could be lost on failover.
:::

2. Why does adding read replicas not increase write capacity?

:::answer
Every read replica must still replay the full WAL stream of writes onto its own storage and indexes. Replicas scale read capacity, not write capacity; scaling writes requires sharding.
:::

3. Why might a user's new order be missing on the order history page right after checkout, and how do you fix it?

:::answer
The write landed on the primary, while the subsequent `SELECT` hit an async replica lagging by 30–50 ms. Fix it by pinning that user's reads to the primary for a short window (`pin_reads_to_primary_after_write_ms`) after a write.
:::

4. How does synchronous replication affect primary write latency and availability?

:::answer
Every write must wait for a cross-AZ standby WAL flush ACK (adding ~2.5 ms latency). Additionally, if the sync standby fails and no secondary sync node is available, primary writes can block.
:::

## Interview Q&A

:::qa
What is the difference between asynchronous and synchronous replication?
---
In asynchronous replication, the primary returns commit success as soon as its local WAL is flushed, and replicas apply changes later (low latency, non-zero RPO). In synchronous replication, the primary waits for at least one standby to acknowledge the WAL flush before committing (zero RPO, higher write latency).
:::

:::qa
What is split-brain during failover and how is it prevented?
---
If the old primary stays alive across a network partition after a replica is promoted, both accept writes and diverge (split-brain). Prevent it with STONITH/fencing tokens, lease timeouts, and consensus-backed leader election (such as Patroni with etcd or Raft).
:::

:::qa
How can you achieve read-after-write consistency without routing all reads to the primary?
---
Two common patterns: (1) pin only the writing user's reads to the primary for 1–2 seconds after a write, or (2) return the primary's commit LSN to the client and have replicas serve the read only once their `replay_lsn >= client_lsn`.
:::

:::qa
What causes sudden spikes in replication lag?
---
Common causes include large bulk `UPDATE`/`DELETE` or `ALTER TABLE` statements on the primary, long-running analytical queries on a replica holding back WAL replay, or disk IOPS/CPU saturation on the replica.
:::

:::qa
How would you design a replication topology for an 80% read / 20% write workload?
---
Use 1 primary + 1 synchronous standby (for zero-RPO high availability) + 2–4 asynchronous read replicas (to absorb the 80% read traffic), with lag-threshold health checks to automatically drain lagging replicas.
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
