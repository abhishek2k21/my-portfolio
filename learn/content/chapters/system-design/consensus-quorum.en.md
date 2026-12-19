---
title: "Consensus and quorum"
slug: consensus-quorum
section: system-design
description: "Raft leader election, majority quorum math, term fencing tokens, and odd cluster sizing (3 vs 5 nodes)."
tags: ["consensus","quorum"]
code: none
---

## Why it matters

Distributed databases, lock services (etcd, ZooKeeper), and metadata stores must agree on one truth: "Who is the current primary leader?" If a network partition causes two nodes to both believe they are leader (split-brain), both accept conflicting writes and corrupt state. Consensus protocols (Raft, Paxos) use majority quorums (`floor(N/2) + 1`) and monotonic `term` numbers to guarantee at most one leader per term and zero lost committed writes.

## Definition

Consensus is the protocol by which a cluster of distributed nodes agrees on a single value, log order, or leader despite crashes and network partitions.

A **majority quorum** is `floor(N/2) + 1` nodes. Because no two distinct majorities can exist in an `N`-node cluster, every quorum decision intersects with the previous one on at least one node. **Raft** splits consensus into three parts: (1) **Leader Election** (randomized election timeouts + majority votes), (2) **Log Replication** (leader sends `AppendEntries` and commits once a majority ACKs), and (3) **Safety / Term Fencing** (`term` increments on every election; any stale leader seeing a higher `term` steps down immediately).

A **fencing token** is a monotonically increasing number (such as Raft `term` + `logIndex`) passed to storage so a zombie leader waking from a pause cannot overwrite newer state.

The requirement is clear: maintain at most one active leader during any split or crash, and never roll back committed log entries.

## Example

Brute means the first naive approach. In a brute design, a 2-node cluster promotes a standby based on a simple heartbeat timeout without a quorum vote. When the link between them drops, both nodes declare each other dead and both become primary—classic split-brain.

Better means an improved step that still leaves a flaw. In a better design, a `4`-node cluster is deployed or storage skips checking `term` fencing tokens. A `4`-node cluster costs more than `3` nodes yet still tolerates only `1` failure, and a stale leader waking from a GC pause can overwrite newer data.

Optimal means an odd-sized Raft cluster (`N = 5`) + majority quorum (`3`) + monotonic `term` fencing. The diagram below shows Raft log replication and majority commit.

:::diagram
title: Raft leader commits on majority quorum
caption: Client writes to Leader (Term 7). Leader replicates AppendEntries to Followers; once 2 followers ACK (3/5 quorum), the entry commits.
lane: Client Write | Leader (Term 7) | 2 Followers ACK (3 of 5) | Committed State
:::

Below is a realistic etcd / Raft cluster configuration and leader lease contract:

```yaml
consensus_cluster:
  protocol: raft
  nodes: 5
  quorum_size: 3
  heartbeat_interval_ms: 100
  election_timeout_min_ms: 1000
  election_timeout_max_ms: 2000
  leader_lease_check: true
```

When the leader replicates a log entry to followers, the `AppendEntries` RPC contract carries `term`, `prevLogIndex`, and `leaderCommit`:

```json
{
  "rpc": "AppendEntries",
  "term": 7,
  "leaderId": "node-1",
  "prevLogIndex": 41,
  "prevLogTerm": 7,
  "entries": [{"index": 42, "cmd": "SET lock:order-99 node-1"}],
  "leaderCommit": 41
}
```

Now check the cluster sizing (`N`), fault tolerance, and split behavior math:

| Metric | Assumption | Result |
| --- | --- | --- |
| `N = 3` cluster | Quorum = `floor(3/2)+1 = 2` | Tolerates `1` failure; split `2 vs 1` -> 1 leader |
| `N = 4` cluster | Quorum = `floor(4/2)+1 = 3` | Tolerates `1` failure (same as 3, worse on `2 vs 2` split: 0 leaders!) |
| `N = 5` cluster | Quorum = `floor(5/2)+1 = 3` | Tolerates `2` failures; split `3 vs 2` -> 1 leader, 0 on minority |
| `N = 7` cluster | Quorum = `floor(7/2)+1 = 4` | Tolerates `3` failures; higher write RTT (4 ACKs needed) |
| Randomized election timeout | `1000–2000 ms` across nodes | Prevents split-vote loops; elects new leader in ~1.5s |

The trade-off has two sides. A `5`-node cluster survives `2` simultaneous failures (e.g., 1 node down for maintenance plus 1 unexpected crash), which a `3`-node cluster cannot. Moving to `7` nodes increases write latency because the leader must wait for 4 follower ACKs instead of 3. That is why etcd, Consul, and ZooKeeper almost always run `3` or `5` nodes in production.

## Dry run

Suppose a 5-node Raft cluster (`node-1` through `node-5`) is running at `term = 7` with `node-1` as leader. A network partition isolates `node-1, node-2, node-3` in AZ-A from `node-4, node-5` in AZ-B. A client sends a write to `node-1`: `node-1` replicates entry `42` to `node-2` and `node-3`. Together they form a `3/5` majority quorum, so entry `42` commits.

Meanwhile in AZ-B, `node-4`'s election timeout expires and it sends `RequestVote` for `term = 8`. `node-5` votes for it, giving only `2` votes—short of the `3`-vote quorum. AZ-B elects `0` leaders and rejects writes, preventing split-brain.

## Common mistakes

- Sizing a consensus cluster with an even number of nodes (`2`, `4`, `6`); a `4`-node cluster freezes completely during a `2 vs 2` split (0 leaders) while offering no better fault tolerance than `3` nodes.
- Using a consensus cluster as a high-throughput data plane (such as 100k writes/s bulk storage); consensus is built for metadata, locks, and config, while bulk data belongs on sharded partitions.
- Ignoring fencing tokens (`term`); if an old leader wakes from a long GC pause and writes to storage without a `term` check, it can overwrite newer committed state.
- Setting `election_timeout` close to `heartbeat_interval`; `election_timeout` must be randomized and 5–10x larger than `heartbeat_interval` to avoid spurious elections.

## Summary

- **Majority quorum.** `floor(N/2) + 1` ensures at most one partition can hold a majority, preventing split-brain.
- **Odd sizes (`3` or `5`).** A `5`-node cluster tolerates `2` failures and keeps `1` leader in a `3 vs 2` split; a `4`-node cluster stalls in a `2 vs 2` split.
- **Raft safety.** Randomized election timeouts prevent split-vote loops, and monotonic `term` numbers force stale leaders to step down.
- **Fencing tokens.** Check monotonic `term`/`index` at the storage layer so zombie leaders cannot overwrite newer writes.
- **Control plane fit.** Consensus clusters (etcd, ZooKeeper, Raft) excel at coordination and metadata where correctness outweighs raw throughput.

The next chapter covers consistent hashing, which minimizes key movement when nodes are added or removed in sharded caches and databases.

## Practice

1. If a `5`-node Raft cluster splits into `3` nodes and `2` nodes, how many leaders exist and which side commits writes?

:::answer
Exactly `1` leader runs on the 3-node side because it holds the majority quorum `floor(5/2) + 1 = 3`. The 2-node minority side elects `0` leaders and rejects writes.
:::

2. Why are odd cluster sizes (`3` or `5`) preferred over `4` nodes?

:::answer
A `4`-node cluster has a quorum of `3`, so it still tolerates only `1` node failure (same as `3` nodes), yet in a `2 vs 2` partition neither side has a quorum and the entire cluster stalls.
:::

3. Why does Raft randomize election timeouts (e.g., `1000–2000 ms`)?

:::answer
If every follower had an identical `1000 ms` timeout, all followers would become candidates at once after a leader crash, vote for themselves (split vote), and fail to reach a majority. Randomization lets one candidate start first and win cleanly.
:::

4. What is a fencing token and how does it prevent corruption during a GC pause?

:::answer
A fencing token is a monotonically increasing number (like Raft `term`) issued with each leader lease. If an old leader wakes from a GC pause and sends a write with stale `term=6`, storage rejects it because it has already seen `term=7`.
:::

## Interview Q&A

:::qa
How do Raft and Paxos compare conceptually and practically?
---
Both achieve consensus using majority quorums (`N/2 + 1`) and monotonic term/proposal numbers. Paxos starts from single-decree consensus with Multi-Paxos optimizations left to implementers; Raft explicitly decomposes consensus into leader election, log replication, and safety so it is easier to understand and implement.
:::

:::qa
Why is a 5-node cluster often preferred over a 3-node cluster in production?
---
In a 3-node cluster, if 1 node is down for planned maintenance and a second node crashes, the cluster loses quorum (1/3 up). A 5-node cluster can have 1 node in maintenance and still survive another unexpected crash (3/5 up).
:::

:::qa
What is a "split vote" in Raft and how does it resolve?
---
If two candidates start an election in the same `term` and each receives 2 votes in a 5-node cluster, neither reaches the quorum of 3. Both wait out their randomized election timeouts and start a new term; whichever times out first wins the majority.
:::

:::qa
Can followers serve reads directly in Raft without contacting the leader?
---
For linearizable reads, reads must go through the leader (or use leader leases / `ReadIndex`) because a follower may lag behind the latest commit. If the application can tolerate slightly stale reads, follower reads can be enabled.
:::

:::qa
Why does cross-region Raft hurt write throughput?
---
Every committed write requires network round-trips and disk `fsync` from a majority of followers. At 50–100 ms cross-region RTT, write throughput drops sharply, so Raft nodes are typically placed across 3 availability zones within a single region.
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
