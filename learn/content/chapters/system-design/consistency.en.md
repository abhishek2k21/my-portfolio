---
title: "Consistency models"
slug: consistency
section: system-design
description: "Strong vs eventual consistency, the quorum overlap rule (R + W > N), read-your-writes, and latency trade-offs."
tags: ["consistency","quorum","stale"]
code: none
---

## Why it matters

In a distributed database, a reader sometimes sees the newest write and sometimes sees an older value. Replicas catch up asynchronously, so reads during that gap can return stale data. An interviewer asks which consistency guarantee you are promising, and how many copies must agree before an operation is considered committed. In production, an account balance or inventory check cannot read a stale replica, whereas a social feed or view counter can lag briefly. That decision directly governs p99 latency and availability.

## Definition

A consistency model is the contract defining which values readers may observe after concurrent writes.

Strong consistency (linearizability) means every read observes the most recent committed write, regardless of which node serves it. Eventual consistency means replicas converge over time, so reads during the replication gap may return stale data. Read-your-writes consistency guarantees that a user never sees an older version after their own write, even if other users see it slightly later.

The quorum overlap rule governs read/write intersection: with `N` replicas, a write acknowledging from `W` nodes, and a read querying `R` nodes for the highest version, whenever `R + W > N`, the read set and write set overlap on at least one node guaranteed to hold the latest write.

The requirement is clear: decide per endpoint whether stale reads are acceptable or whether `R + W > N` quorums or primary pinning are required.

## Example

Brute means the first naive approach. In a brute design, reads hit any random replica and writes return after hitting a single local node (`W = 1, R = 1`). Users refresh their profile right after editing it and see their changes disappear.

Better means an improved step that still leaves a flaw. In a better design, writes go to 2 nodes while reads hit 1 random node (`N = 5, W = 2, R = 1`, where `2 + 1 <= 5`). "Usually latest" is not a real model—whenever a replica lags, stale reads still leak through.

Optimal means explicit quorum rules and session consistency: `R + W > N` (such as `N = 5, W = 3, R = 3`) for strong reads, and `W = 1, R = 1` paired with `X-Min-Version` / read-your-writes tokens on critical user flows. The diagram below shows the replication lag window.

:::diagram
title: The replica can still show v1
caption: The write v2 is on the primary. The replica can still return v1 until replication catches up. That gap is the consistency window.
lane: Write v2 | Primary (v2) | Replica (still v1) | Replica catches up (v2)
:::

Below is a realistic distributed store policy contract defining quorum settings and a strong read request:

```json
{
  "cluster": {
    "replicationFactorN": 5,
    "writeQuorumW": 3,
    "readQuorumR": 3,
    "overlapGuarantee": "R + W > N (6 > 5)"
  },
  "clientRequest": {
    "key": "account:8812:balance",
    "consistentRead": true,
    "minVersion": 10
  }
}
```

When reading from an eventual replica, a client can enforce read-your-writes by passing its last written version:

```http
GET /users/42/profile HTTP/1.1
Host: api.example.com
X-Min-Version: 10

HTTP/1.1 200 OK
X-Served-By: replica-2
X-Data-Version: 10
```

Now check the capacity, latency, and consistency math on a 5-node cluster (`N = 5`):

| Metric | Assumption | Result |
| --- | --- | --- |
| Strong quorum (`W=3, R=3`) | `3 + 3 = 6 > 5` (cross-AZ RTT 10 ms) | 0 stale reads; ~12 ms p99 latency |
| Asymmetric quorum (`W=5, R=1`) | Fast local reads, all-node writes | 2 ms read p99; writes fail if 1 node down |
| Eventual (`W=1, R=1`) | `1 + 1 = 2 <= 5` (async lag 50 ms) | 2 ms p99 latency; stale reads possible for 50 ms |
| Quorum fault tolerance | `N = 5, W = 3, R = 3` | Tolerates up to 2 node failures |

The trade-off has two sides. `R + W > N` guarantees overlap and eliminates stale reads, but every read and write pays multi-node RTT and lower throughput. `W = 1, R = 1` is fast and highly available, yet can return version `8` or `9` while the primary is already at version `10`.

## Dry run

Suppose `N = 5` replicas exist: 3 nodes have committed version `10` (`W = 3`), while 2 replicas are still at versions `9` and `8` due to async lag. A client issues a strong read (`R = 3`). The coordinator queries 3 nodes and receives versions `[10, 9, 8]`. Because `3 + 3 = 6 > 5`, at least one node in the read set holds version `10`. The coordinator returns version `10` to the client and triggers background read-repair to bring the `9` and `8` replicas up to date.

By contrast, if the client issues an eventual read (`R = 1`) and lands on the node at version `8`, it receives `8`. That is not an error—it is the expected behavior of the chosen consistency contract.

## Common mistakes

- Calling `"usually latest"` a consistency model; systems require an explicit contract (linearizable, sequential, causal, read-your-writes, or eventual).
- Configuring `W = 2, R = 2, N = 5` and expecting strong consistency; `2 + 2 = 4 <= 5`, so the read and write sets can miss each other and return stale data.
- Forgetting read-your-writes under eventual consistency, causing users to see their own edits disappear on page refresh.
- Confusing a stale read with a failed read; a stale read returns `200 OK` with an older version.

## Summary

- **Strong vs eventual.** Strong consistency always returns the latest committed write; eventual consistency can return older versions during the replication window.
- **Quorum overlap (`R + W > N`).** With `N = 5`, setting `W = 3, R = 3` (`6 > 5`) guarantees that read and write sets share at least one up-to-date node.
- **Read-your-writes.** Using `X-Min-Version` or short-lived primary pinning prevents users from seeing stale data right after their own write.
- **Latency trade-off.** `W=3, R=3` takes ~12 ms cross-AZ and tolerates 2 node failures; `W=1, R=1` returns in 2 ms but can serve stale reads during lag.
- **Read repair.** When a quorum read observes `[10, 9, 8]`, the coordinator returns `10` and asynchronously repairs the lagging replicas.

The next chapter examines database replication lag and primary-replica failover failure modes in detail.

## Practice

1. With `N = 5` nodes and `W = 2`, what is the minimum value of `R` required to satisfy `R + W > N`?

:::answer
`R` must be at least `4`, because `4 + 2 = 6 > 5`. Setting `R = 3` gives `3 + 2 = 5`, which is not strictly greater than `N` and can miss the latest write.
:::

2. What is the main operational downside of `W = 5, R = 1, N = 5`?

:::answer
Reads are fast (`R = 1`) and strongly consistent, but if even a single node goes down or becomes partitioned, `W = 5` cannot be met and all writes fail.
:::

3. Why can a user see their old name after refreshing their profile, and how do you fix it?

:::answer
The write landed on the primary, but the refresh read hit a lagging replica. Fix it with read-your-writes: route that user's reads to the primary for a short window after a write, or enforce `X-Min-Version` on the replica.
:::

4. What is read repair?

:::answer
When a quorum read (`R = 3`) receives differing versions like `[10, 9, 8]`, the coordinator returns the newest version (`10`) to the client and asynchronously sends `10` to update the lagging replicas (`9` and `8`).
:::

## Interview Q&A

:::qa
How does `R + W > N` guarantee strong consistency?
---
By the pigeonhole principle, if a write is acknowledged by `W` of `N` nodes and a read queries `R` of `N` nodes where `R + W > N`, the two sets must intersect on at least one node. Picking the highest version among the `R` responses yields the latest write.
:::

:::qa
What is the difference between Read-Your-Writes and Monotonic Reads?
---
Read-your-writes guarantees a user never sees data older than their own most recent write. Monotonic Reads guarantees that once a user observes version `10`, subsequent reads will never go backward in time to version `8`, even if routed to another replica.
:::

:::qa
Can `W = 3, R = 3, N = 5` still have anomalies under clock skew or concurrent writes?
---
Yes, if conflict resolution relies on physical wall-clock timestamps (LWW) with clock skew, or if concurrent writes have no total order. True linearizability requires consensus (Raft/Paxos) or version vectors plus read-repair.
:::

:::qa
When would you choose an asymmetric quorum like `W = 4, R = 2, N = 5`?
---
When the workload is heavily read-dominated and you want reads to touch fewer nodes (`R = 2`) for lower read latency, while writes can tolerate higher latency and lower availability (`W = 4`).
:::

:::qa
Which real-world features fit eventual consistency well?
---
Social media like counts, product view counters, DNS propagation, and analytics dashboards where a few milliseconds or seconds of lag is acceptable in exchange for low latency and high availability.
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
