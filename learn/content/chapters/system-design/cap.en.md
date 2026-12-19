---
title: "CAP"
slug: cap
section: system-design
description: "Trade-off between CP (consistency with rejections) and AP (availability with divergence) during a network partition, plus quorum math."
tags: ["cap","partition","availability"]
code: none
---

## Why it matters

When a network link between two data centers or availability zones breaks, the two sides cannot talk. During that split, a distributed system must choose: either answer only with the latest confirmed data and reject the minority side (CP), or keep answering on both sides and let copies temporarily diverge (AP). That choice is the CAP theorem. An interviewer does not want a healthy-network slogan; they want the concrete behavior during a split and how the cluster recovers. In production, this choice separates a payment ledger (CP) from a shopping cart or view counter (AP).

## Definition

CAP states that during a network partition (`P`), a distributed data store can guarantee either linearizable consistency (`C`) or full availability (`A`), but not both.

A partition (`P`) means nodes are split into isolated groups and packets between them are dropped. Consistency (`C`, specifically linearizability) means every read observes the most recent committed write, regardless of which node serves it. Availability (`A`) means every non-failing node returns a non-error response to every request, even if it has not seen the latest write.

When there is no partition, CAP does not force a choice, yet **PACELC** reminds us that you still trade off **L**atency versus **C**onsistency: synchronous replication adds cross-AZ latency, while asynchronous replication is fast but can serve stale reads.

The requirement is explicit: define whether a partitioned minority rejects writes with `503` or accepts them locally, and specify how conflicts reconcile when the link heals.

## Example

Brute means the first naive approach. In a brute design, a team assumes the network never splits and promises both 100% availability and strong consistency during an outage. In reality, that causes silent data corruption or split-brain double writes.

Better means an improved step that still leaves a flaw. A better design picks CP or AP on paper, but forgets fencing or quorum enforcement on the minority side, or picks AP without defining a conflict resolution rule (last-write-wins versus CRDTs).

Optimal means explicit quorum rules and partition behavior: a CP system requires a majority quorum (`N/2 + 1`) so the minority rejects writes; an AP system accepts local writes and reconciles them using timestamps or vector clocks. The diagram below shows both paths during a partition.

:::diagram
title: One choice during a partition
caption: During a partition, serving both sides lets the copies diverge. Refusing one side keeps the copies that still answer equal.
lane: Network Partition | Serve Both Sides (AP) | Copies Diverge
lane: Network Partition | Stop Minority Side (CP) | Quorum Stays Consistent
:::

Below is a CP cluster policy contract where writes require a majority quorum and the minority partition rejects writes with `503`:

```yaml
cluster_policy:
  nodes: 5
  mode: CP
  write_quorum: 3
  read_concern: linearizable
  minority_partition_behavior: reject_with_503
  heartbeat_timeout_ms: 1500
```

When a client sends a write to the minority side, the API contract returns a clear retryable error:

```http
POST /ledger/transfer HTTP/1.1
Host: payments.internal

HTTP/1.1 503 Service Unavailable
Retry-After: 2
Content-Type: application/json

{"error": "QUORUM_UNAVAILABLE", "reachableNodes": 2, "requiredQuorum": 3}
```

Now look at the capacity, latency, and partition math for a 5-node cluster (3 in AZ-A, 2 in AZ-B):

| Metric | Assumption | Result |
| --- | --- | --- |
| Cluster quorum | 5 nodes total (`floor(5/2) + 1`) | 3 nodes required for majority |
| Healthy CP write latency | 1 ms local + 11 ms cross-AZ quorum ACK | 12 ms p99 write latency |
| Healthy AP write latency | 1 ms local ACK, async replication | 1–2 ms p99 write latency |
| Split (3 vs 2): CP minority | 2 nodes in AZ-B receive 400 RPS writes | 400 RPS rejected (`503`), 0 divergence |
| Split (3 vs 2): AP minority | 2 nodes in AZ-B accept 400 RPS writes | 0 rejected, up to 400 writes/s diverge |

The trade-off has two sides. CP (`reject_with_503`) protects data integrity and invariants like account balances, but causes an outage for clients routed to the minority zone. AP (`accept_both_sides`) keeps serving every client, but requires merging concurrent writes once the partition heals. State both sides clearly.

## Dry run

Suppose a 5-node cluster has 3 nodes in AZ-A and 2 nodes in AZ-B. A fiber cut drops packets between AZ-A and AZ-B. A client sends `POST /ledger/transfer` to a node in AZ-B.

In CP mode, the AZ-B node checks quorum: only 2 nodes are reachable, which is below the required quorum of `3`. Without committing to disk, it returns `503 Service Unavailable` (`0` divergence). Meanwhile, the 3 nodes in AZ-A still form a quorum of `3` and continue accepting writes. If the same cluster were in AP mode, AZ-B would accept the write locally, and once the link healed, both sides would reconcile using timestamps or CRDT merge rules.

## Common mistakes

- Applying CAP to a healthy network; CAP only forces a choice during a partition (`P`), while normal operation trades off latency vs consistency (PACELC).
- Treating CAP Availability as a 99.99% uptime SLA; in CAP, `A` means every non-failing node returns a non-error response to every request.
- Promising both linearizable consistency and 100% availability during a network split, which is mathematically impossible.
- Choosing an AP design without specifying how conflicting writes are resolved after healing (LWW, vector clocks, or CRDTs).

## Summary

- **CAP choice.** During a network partition (`P`), a distributed store can guarantee linearizable consistency (`C`) or full availability (`A`), not both.
- **CP behavior.** A 5-node cluster needs a majority quorum of `3`; the 2-node minority returns `503` on writes, keeping divergence at `0`.
- **AP behavior.** Both partitioned sides accept writes (`0` rejections), requiring conflict reconciliation once the network heals.
- **PACELC.** Even without a partition (`E` = Else), systems trade off Latency (`L`) against Consistency (`C`).
- **Workload fit.** Payment ledgers and inventory locks demand CP; shopping carts, counters, and caches can use AP.

The next chapter explores consistency models (strong, causal, eventual) and how reads and writes behave under each.

## Practice

1. In a 5-node CP cluster split into 3 nodes on one side and 2 nodes on the other, which side accepts writes?

:::answer
The 3-node side accepts writes because it meets the majority quorum `floor(5/2) + 1 = 3`. The 2-node minority side rejects writes with `503 Service Unavailable`.
:::

2. What trade-off does PACELC describe during a healthy (non-partitioned) network?

:::answer
Under normal operation (`Else`), the system trades off Latency (`L`) versus Consistency (`C`): waiting for synchronous replica ACKs preserves strong consistency at higher write latency, while ACKing locally and replicating asynchronously lowers latency at the risk of stale reads.
:::

3. If a 2-node minority partition in AP mode accepts 400 RPS of writes for 10 seconds, how many writes can diverge?

:::answer
`400 * 10 = 4,000` writes are accepted locally on the minority side without the majority knowing; all of them must be reconciled when the partition heals.
:::

4. Why is CP preferred for a payment balance and AP for a shopping cart?

:::answer
Payment balances cannot tolerate stale reads or double-spending, so rejecting minority writes (CP) is safer. A shopping cart can merge items later (e.g., via a set-union CRDT) so users are never blocked from adding items (AP).
:::

## Interview Q&A

:::qa
What does "Availability" mean precisely in the CAP theorem?
---
In CAP, Availability does not mean a 99.9% uptime SLA. It formally means every request received by a non-failing node must receive a non-error response, without guaranteeing that the response contains the most recent write.
:::

:::qa
Can a distributed system be CA (Consistent and Available without Partition tolerance)?
---
Only a single-node database can be CA because it has no network partitions. In any multi-node distributed system, network partitions (switch failures, fiber cuts, long GC pauses) are inevitable, so real distributed systems choose between CP and AP.
:::

:::qa
How does PACELC extend the CAP theorem?
---
CAP only describes behavior during a partition (`P`), which is relatively rare. PACELC states: if there is a Partition, choose Availability or Consistency; Else (normal operation), choose Latency or Consistency. DynamoDB and Cassandra default to PA/EL, while Spanner is PC/EC.
:::

:::qa
What is split-brain and how does a CP cluster prevent it?
---
Split-brain occurs when both sides of a partition believe they are the leader and accept conflicting writes. A CP cluster prevents it using majority quorums (`N/2 + 1`) and fencing tokens, because at most one partition can hold a majority of nodes.
:::

:::qa
How do AP systems resolve conflicts after a partition heals?
---
Common mechanisms include Last-Write-Wins (LWW, which can drop concurrent updates under clock skew), vector clocks (detecting concurrent versions for application-level merge), and CRDTs (Conflict-free Replicated Data Types) that merge deterministically.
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
