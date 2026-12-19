---
title: "Consistent hashing"
slug: consistent-hashing
section: system-design
description: "Using a hash ring and virtual nodes (vnodes) to cap key movement at 1/N when scaling caches or databases."
tags: ["hash","ring"]
code: none
---

## Why it matters

When you shard a 4-node Redis cache with `hash(key) % 4` and one node crashes or you scale to 5 nodes (`N = 4 -> 3` or `5`), nearly every key maps to a different bucket. Suddenly 75–80% of cached keys miss at once, triggering a massive stampede on the database. Consistent hashing maps both keys and nodes onto a circular hash ring (`0` to `2^32 - 1`) so adding or removing a node moves only `~1/N` of keys while preserving 75–80% of cache hits.

## Definition

Consistent hashing is a partitioning scheme that maps keys and storage nodes onto a circular hash space (`0` to `2^32 - 1`), assigning each key to the first node encountered walking clockwise.

In naive modulo hashing (`hash(key) % N`), changing `N` changes the remainder for almost every key. On a consistent hash ring, removing a node only shifts the keys between its predecessor and itself to the next clockwise node (`~1/N` of keys).

**Virtual nodes (vnodes)** assign each physical server 100–200 positions around the ring instead of 1. Without vnodes, 4 physical nodes can land unevenly on the ring (one node owning 50% of keys, another 10%). Vnodes smooth distribution and spread a failed node's load evenly across all surviving servers instead of dumping it onto one neighbor.

The requirement is clear: bound key movement to `~1/N` during cluster membership changes while keeping load skew across physical servers under 5%.

## Example

Brute means the first naive approach. In a brute design, the router uses `hash(key) % N`. Scaling a 1,000,000-key cache from 4 to 5 nodes invalidates ~800,000 keys at once, crashing the cache hit ratio from 95% to 20% and overwhelming the origin DB.

Better means an improved step that still leaves a flaw. In a better design, a consistent hash ring is used, but each physical server gets only 1 point on the ring (no vnodes). With a small cluster, one server can end up owning 2x–3x more keys than another, and a node crash dumps 100% of its traffic onto a single neighbor.

Optimal means a consistent hash ring + 150 virtual nodes (vnodes) per physical server + distinct-host replication (`RF = 3` clockwise). The diagram below shows the ring lookup path.

:::diagram
title: Hash ring routes keys clockwise with vnodes
caption: Client hashes the key onto the 32-bit ring and walks clockwise to the first vnode. Removing one server moves only its 1/N slice of keys.
lane: Key Hash (0..2^32-1) | Hash Ring (150 Vnodes/Node) | First Clockwise Node | Minimal Rebalance (1/N)
:::

Below is a realistic distributed cache / shard ring policy contract:

```yaml
hash_ring_policy:
  hash_function: murmur3_32
  ring_space: "0..4294967295"
  virtual_nodes_per_server: 150
  replication_factor: 3
  health_check_interval_ms: 1000
  rebalance_rate_limit_mbps: 50
```

When the client router resolves primary and replica shards for a key, the routing metadata contract looks like this:

```json
{
  "key": "session:usr_88412",
  "keyHash": 2910448120,
  "primaryVnode": "cache-02#v47",
  "primaryHost": "10.0.2.14:6379",
  "replicaHosts": ["10.0.3.21:6379", "10.0.1.09:6379"],
  "lookupComplexity": "O(log(N * V))"
}
```

Now check the key movement and load-skew math for `1,000,000` keys across `N = 4 -> 5` scale-out (or `4 -> 3` node failure):

| Metric | Assumption | Result |
| --- | --- | --- |
| Modulo `hash % N` (`4 -> 5` nodes) | 1M keys rehashed across 5 buckets | ~800,000 keys move (80% cache miss storm!) |
| Consistent ring (`4 -> 5` nodes) | 1M keys, only `1/5` slice moves to new node | ~200,000 keys move (80% cache hits preserved) |
| Consistent ring (`4 -> 3` failure) | 1 node dies, its `1/4` slice shifts clockwise | ~250,000 keys move (75% hits preserved) |
| Skew without vnodes (1 point/node) | 4 random hashes on 32-bit ring | Up to ~2x–3x uneven shard load |
| Skew with 150 vnodes/node | 600 vnodes total on ring | < 5% load variance; `O(log 600)` binary search |

The trade-off has two sides. Vnodes increase the ring metadata table (`4 * 150 = 600` entries), which fits in ~50 KB of RAM and takes `O(log 600)` (~10 comparisons). That tiny cost keeps load skew under 5% and naturally supports heterogeneous hardware (e.g., 300 vnodes for a 64 GB node, 150 for a 32 GB node).

## Dry run

Suppose 4 cache nodes (`cache-01` to `cache-04`) sit on the ring with 150 vnodes each (600 total vnodes) holding 1,000,000 keys (~250,000 keys per node). The client hashes `session:usr_88412` with MurmurHash3 to `2910448120`. Binary search on the sorted vnode array finds the next clockwise vnode `cache-02#v47` (`10.0.2.14`).

Now suppose `cache-02` crashes. Its 150 vnodes are removed from the ring. The 750,000 keys on `cache-01`, `cache-03`, and `cache-04` do not move at all. Only `cache-02`'s 250,000 keys shift clockwise to the remaining three nodes (~83,333 keys each), preventing any single neighbor from overloading.

## Common mistakes

- Using `hash(key) % N` in a distributed cache or sharded DB; adding or removing a node invalidates 75–80% of keys and triggers an origin stampede.
- Running consistent hashing without virtual nodes; small clusters suffer severe key skew and uneven failover traffic.
- Picking the next `RF` vnodes for replication without checking for distinct `physicalHost`s, which can place two replicas on the same physical machine.
- Expecting consistent hashing to solve a single viral hot key; one hot key always hashes to one node and requires local caching or key salting.

## Summary

- **1/N key movement.** Consistent hashing moves only `1/N` of keys (20–25%) on node changes, whereas `hash % N` moves 75–80% and causes cache storms.
- **Virtual nodes (vnodes).** Assigning 150 vnodes per server keeps load skew under 5% and spreads a failed node's traffic across all survivors.
- **Distinct physical replicas.** When walking clockwise for `RF = 3` replicas, skip duplicate vnodes belonging to the same physical host.
- **O(log(N*V)) lookup.** Binary search over 600 vnodes takes ~50 KB of RAM and ~10 comparisons.
- **Hot keys note.** Consistent hashing balances key count evenly, but breaking a single viral key's traffic requires local caching or key salting.

The next chapter covers CQRS and Event Sourcing, separating the append-only write event log from read projections.

## Practice

1. In a 4-node cache cluster holding 1,000,000 keys, how many keys move when scaling to 5 nodes (`4 -> 5`) under `hash(key) % N` vs consistent hashing?

:::answer
Under `hash(key) % N`, roughly 80% (`~800,000` keys) move. Under consistent hashing, only `1/5 = 20%` (`~200,000` keys) shift to the new node while 80% stay put.
:::

2. Why are virtual nodes (vnodes) added to a consistent hash ring?

:::answer
Vnodes solve two problems: (1) eliminating uneven ring arcs and load skew (< 5% variance) in small clusters, and (2) spreading a crashed node's traffic evenly across all surviving nodes instead of overloading one neighbor.
:::

3. When walking clockwise for `RF = 3` replicas, what should you do if the next two vnodes belong to the same physical server?

:::answer
Skip duplicate vnodes on the same physical host and keep walking clockwise until you collect `3` distinct physical servers, so a single host failure cannot wipe out multiple replicas.
:::

4. Can consistent hashing balance a single viral hot key receiving 50,000 RPS?

:::answer
No. A single key always hashes to one ring position and hits its single owner node. Hot keys require app-tier local caching, read replicas, or key salting (`key#0..9`).
:::

## Interview Q&A

:::qa
What is the key difference between modulo hashing (`hash % N`) and consistent hashing?
---
In modulo hashing, changing `N` changes the bucket index for nearly every key (80%+ cache misses). In consistent hashing, keys and nodes share a `0..2^32-1` ring, so adding or removing a node only moves `~1/N` of keys.
:::

:::qa
How do virtual nodes handle heterogeneous hardware (e.g., 32 GB vs 64 GB servers)?
---
Assign vnodes proportional to capacity: giving 150 vnodes to a 32 GB server and 300 vnodes to a 64 GB server automatically routes 2x the keys and traffic to the larger machine.
:::

:::qa
What is the lookup complexity of consistent hashing and where does the ring live?
---
Binary search on a sorted vnode array takes `O(log(N * V))`—for 20 nodes * 150 vnodes = 3,000 entries, that is ~12 comparisons in nanoseconds. The ring map is cached in client SDKs, proxies (Envoy/Twemproxy), or cluster gossip (Cassandra/DynamoDB).
:::

:::qa
In a stateful sharded database (like Cassandra/DynamoDB), what must happen after adding a node to the ring?
---
Updating the router is not enough; the new node must stream (bootstrap) its `1/N` key ranges from existing owners in the background, rate-limited so live traffic is not saturated.
:::

:::qa
How does Rendezvous hashing (Highest Random Weight) differ from consistent hashing?
---
Rendezvous hashing computes `hash(key, nodeId)` for every node and picks the maximum, requiring no ring or vnodes and giving zero skew. It is `O(N)` per lookup (great for small `N`), whereas consistent hashing scales at `O(log(N*V))`.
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
