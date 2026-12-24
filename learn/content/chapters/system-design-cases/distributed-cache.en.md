---
title: "Distributed cache"
slug: distributed-cache
section: system-design-cases
description: "Fifty thousand gets of 1000 bytes are 50 MB/s. Key 42 with 4 nodes lands on node 2."
tags: ["distributed-cache","hash","replica"]
code: none
---

## Why it matters

A single cache machine is both a single point of failure and a single network interface that saturates under heavy read traffic. Partitioning keys across multiple cache nodes scales memory capacity and network bandwidth, while immediately raising two core questions: how does a client know which node owns a given key, and what happens when that node crashes?

The answer relies on deterministic key routing combined with slot replication rather than broadcasting requests to every node in the cluster. By hashing the key to a specific primary node and maintaining a replica on a separate failure domain, reads stay single-hop in the common case and survive single-node failures without wiping out the cache.

## Requirements

The system must support `get(key)` and `set(key, value)` operations with low, predictable latency. A `get` must locate the owning node directly without querying every machine in the cluster.

Losing one cache node must not lose the only copy of its cached entries, and replacing a dead node must not leave clients routing to an unreachable host indefinitely. Designing the underlying database or cache-fill pipeline is out of scope here; this case focuses on the distributed cache tier itself.

## Estimates

Assume steady-state read traffic of 50,000 `get` requests per second with an average value size of 1,000 bytes. That equals 50,000,000 bytes per second, or 50 MB/s of outbound cache bandwidth. Split evenly across 4 nodes, each machine serves roughly 12.5 MB/s—though real workloads are rarely uniform when a single viral key attracts disproportionate traffic.

| Assumption | Value |
| --- | --- |
| Gets per second | 50000 |
| Bytes per value | 1000 |
| Bytes per second | 50000000 |
| Nodes | 4 |
| Key | 42 |
| Node for key 42 | 2 |

For key placement, consider a simple 4-node cluster: `42 % 4 = 2`, so key `42` lands on node 2. Keep in mind that 50 MB/s measures steady-state cache hits; database traffic from cache misses and background refills sits outside this figure.

## High-level design

Clients (or a thin routing proxy) hash the key, look up the owning node in a published cluster map, and send the request directly to that node. Each hash slot or partition also has a replica on a different physical machine so the replica can take over reads if the primary node fails.

:::diagram
title: The key picks a node, a replica keeps a copy
caption: Clients hash the key to a node. Key 42 modulo 4 is node 2. A replica of that slot answers if node 2 is down, and it can be slightly behind.
lane: client | hash key | node 2
lane: node 2 | replica slot
:::

When a node leaves or joins the cluster, a cluster coordinator updates and publishes the ring or slot map so clients stop sending traffic to dead hosts.

## Deep dive

Modulo hashing (`hash(key) % N`) is the simplest way to map key `42` to node `2` across `4` nodes, and it works cleanly as long as `N` never changes. The moment you add a fifth node (`N = 5`), `key % 5` changes the remainder for almost every key in the cluster, triggering a massive storm of cache misses and key migrations. Consistent hashing solves this by placing both nodes and keys onto a hash ring (often with virtual nodes to smooth out uneven slices). Adding or removing a node only moves the keys in the adjacent ring segments—roughly `1/N` of the dataset—while leaving the rest untouched.

To survive node crashes, each partition's primary node asynchronously replicates writes to a secondary replica on another rack or availability zone. Writes always go to the primary first and then stream to the replica. If a client reads from a replica immediately after a primary write—or during failover before the last few writes arrive—it may observe a stale value or a cache miss, which is the exact same replication-lag behavior seen in database read replicas, just in memory.

Finally, replication does not solve the hot-key problem. A single famous key (like a breaking news banner or celebrity profile) still hashes to one primary node, and its writes still serialize there. To cool down a hot key, add a small in-process local cache on the application servers with a short TTL (a few seconds), or explicitly suffix-shard the key across multiple cache keys (`key#1` through `key#k`) for read-heavy hotspots.

## Trade-offs

Modulo hashing is trivial to implement and debug, but it reshuffles nearly all keys whenever the cluster resizes. Consistent hashing with virtual nodes minimizes key movement during scaling or node replacement, at the cost of maintaining and distributing a ring-to-slot membership map across clients or proxies.

Allowing reads from replicas increases aggregate read throughput and keeps the cluster available during a primary failure, but it introduces eventual consistency where a `get` right after a `set` can return stale data. Restricting all reads to the primary guarantees read-your-writes freshness for a single key, at the cost of leaving replica bandwidth idle and pausing reads on that shard during failover.

Using client-side routing eliminates an extra proxy network hop on every `get`, though every application instance must stay synchronized with cluster topology changes. Routing through a stateless proxy layer centralizes topology updates and connection pooling, while adding one extra network hop to every cache lookup.

## Summary

- 50,000 `get` requests per second at 1,000 bytes each equals 50 MB/s of read bandwidth across the cache tier.
- Deterministic key routing (such as `42 % 4 = 2`, or consistent hashing in production) locates the owning node in one hop without broadcasting.
- Prefer consistent hashing over modulo hashing so adding or removing a node only moves `1/N` of the keys instead of reshuffling the entire cluster.
- Replicate each partition to another node for fault tolerance, accepting that asynchronous replicas can lag behind the primary.
- Replication does not split a single hot key; mitigate hotspots with short-TTL local caching or key salting.

## Practice

1. What is 50,000 gets per second times 1,000 bytes per value?

:::answer
50,000,000 bytes per second, or 50 MB/s of steady-state cache read bandwidth.
:::

2. Using modulo hashing across 4 nodes, which node owns key 42?

:::answer
Node 2, because `42 % 4` leaves a remainder of 2.
:::

3. Why does adding a replica not fix a single hot key?

:::answer
All writes still funnel through one primary, and unless reads are explicitly spread across replicas or cached locally in the application, a single hot key's traffic still overwhelms one slot.
:::

## Interview Q&A

:::qa
Why not broadcast a `get` to every node in the cache cluster?
---
At 50,000 gets per second, broadcasting multiplies network and CPU load by the number of nodes (`4x` or more) and forces the client to wait for and merge multiple responses.
:::

:::qa
Why is modulo hashing painful when scaling a cache cluster?
---
Changing `N` in `key % N` changes the destination for almost every key, causing a cluster-wide cache miss storm. Consistent hashing limits key movement to the boundaries of the added or removed node.
:::

:::qa
Should replicas serve `get` requests in normal operation?
---
Yes if you want higher read capacity and can tolerate slight replication lag; no if your workload requires strict read-after-write freshness on the cache tier.
:::

:::qa
In what order do writes flow between primary and replica, and what can go wrong?
---
Writes hit the primary first and replicate asynchronously to the replica. A client reading the replica immediately after a primary write can miss the new value or read stale data.
:::

:::qa
What is outside the scope of this distributed cache case?
---
The backing database and cache-miss refill strategy. If you add a database behind the cache, you must also account for miss-storm protection (such as single-flight coalescing) and TTL/invalidation policies.
:::

## Problems

Review these reference docs for the load balancers, caches, queues, and storage primitives used across this design.

1. [Elastic Load Balancing](https://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/how-elastic-load-balancing-works.html)
2. [CloudFront](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Introduction.html)
3. [SQS](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/welcome.html)
4. [DynamoDB partitions](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.Partitions.html)
5. [PostgreSQL high availability](https://www.postgresql.org/docs/current/high-availability.html)
6. [HTTP semantics](https://www.rfc-editor.org/rfc/rfc9110.html)
7. [HTTP status codes](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status)
8. [Redis client-side caching](https://redis.io/docs/latest/develop/use/client-side-caching/)
