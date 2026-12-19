---
title: "CRDTs"
slug: crdts
section: system-design
description: "Conflict-free Replicated Data Types: G-Counter, PN-Counter, OR-Set, and lock-free multi-region convergence."
tags: ["crdt","merge","replica"]
code: none
---

## Why it matters

Multi-region applications and offline-first mobile clients (such as collaborative notes, shopping carts, or global like counters) cannot wait for a cross-region lock or Raft consensus on every write—150 ms cross-ocean RTTs and network partitions break the user experience. Yet if two regions update a plain scalar counter without locks, Last-Write-Wins (LWW) silently overwrites one update. CRDTs (Conflict-free Replicated Data Types) allow lock-free local writes that mathematically converge to the exact same state regardless of merge order.

## Definition

A CRDT (Conflict-free Replicated Data Type) is a replicated data structure that multiple replicas can update independently and merge deterministically without central coordination.

A state-based CRDT (CvRDT) defines a `merge(A, B)` function satisfying three algebraic properties: **Commutative** (`merge(A, B) = merge(B, A)`), **Associative** (`merge(merge(A, B), C) = merge(A, merge(B, C))`), and **Idempotent** (`merge(A, A) = A`). Because of this, duplicate or out-of-order gossip messages still converge to the identical final state.

Common CRDTs include **G-Counter** (per-replica slots merged by `max(A[i], B[i])`), **PN-Counter** (two G-Counters: increments `P` and decrements `N`, value = `sum(P) - sum(N)`), and **OR-Set** (Observed-Remove Set, tagging each add uniquely so removes only tombstone observed tags).

The requirement is clear: accept multi-region or offline writes at local speed (~1 ms) and merge concurrent updates without losing operations.

## Example

Brute means the first naive approach. In a brute design, all regions acquire a distributed lock in one primary region (`us-east-1`) for every counter increment or cart edit. Users in Europe and Asia pay 120–180 ms RTT per click, and network partitions stall writes.

Better means an improved step that still leaves a flaw. In a better design, each region writes locally to a plain scalar (`likes = 5`) and resolves conflicts with Last-Write-Wins timestamps. If the US and India both increment `2` by `+1` simultaneously, both write `3`, and after sync the count is `3` instead of `4`—one increment is permanently lost.

Optimal means CRDT state vectors: a PN-Counter tracks per-replica counts and an OR-Set tracks unique element tags, preserving 100% of concurrent updates on `merge()`. The diagram below shows local writes and deterministic convergence.

:::diagram
title: Replicas write locally and merge deterministically
caption: Replica A and Replica B accept local updates without locks, then exchange state via gossip and merge with element-wise max or set union.
lane: Replica A (Local Write) | Gossip Sync | Replica B (Local Write) | Converged State (Max / Union)
:::

Below is a realistic PN-Counter and OR-Set CRDT state payload synced across 3 regions (`us`, `eu`, `ap`):

```json
{
  "key": "cart:usr_42",
  "pnCounter": {
    "P": { "us": 3, "eu": 2, "ap": 0 },
    "N": { "us": 1, "eu": 0, "ap": 0 },
    "computedValue": 4
  },
  "orSet": {
    "adds": { "sku-9": ["tag_us_101", "tag_eu_204"] },
    "tombstones": ["tag_us_101"]
  }
}
```

A CRDT gossip and garbage-collection policy looks like this:

```yaml
crdt_sync:
  gossip_interval_ms: 500
  merge_semantics: "state_based_aci"
  tombstone_gc_ttl_days: 7
  max_replicas_in_vector: 16
```

Now check the latency, lost-update, and payload overhead math across a 5-region deployment:

| Metric | Assumption | Result |
| --- | --- | --- |
| Cross-region lock write | 120 ms cross-ocean RTT to primary | 120 ms write p99; 0 writes during partition |
| Scalar LWW write | Local write (1 ms), timestamp overwrite | 1 ms write p99; concurrent increments lost! |
| PN-Counter CRDT write | Local write (1 ms), per-region map (`5 * 8` B) | 1 ms write p99; 0 lost increments; ~80 B payload |
| Duplicate gossip packet | Same state received twice (`idempotent`) | `merge(A, A) = A` -> 0 double counting |
| OR-Set metadata growth | 10,000 cart edits/day with tombstones | Needs 7-day tombstone GC to bound memory |

The trade-off has two sides. CRDTs provide local-first availability and lock-free convergence, at the cost of metadata overhead (`O(R)` per counter for `R` replicas, plus OR-Set tombstones). Moreover, CRDTs cannot enforce global hard invariants like `balance >= 0`, because two partitioned regions can each spend the last 500 INR independently.

## Dry run

Suppose `us` and `ap` replicas are synced on a PN-Counter at `P: {us: 2, ap: 0}, N: {us: 0, ap: 0}` (value = `2`). During a network partition, `us` receives 2 increments (`P.us` becomes `4`), while `ap` receives 3 increments and 1 decrement (`P.ap = 3, N.ap = 1`). Both writes succeed locally in `1 ms`.

When the partition heals, the two replicas exchange state. `merge()` takes the element-wise `max`: `P = {us: max(4,2)=4, ap: max(0,3)=3}` and `N = {us: max(0,0)=0, ap: max(0,1)=1}`. Both replicas compute `(4 + 3) - (0 + 1) = 6`. If a duplicate gossip packet arrives later, `max(4, 4) = 4` leaves the value unchanged at `6`.

## Common mistakes

- Using CRDTs for bank balances or seat inventory where `balance >= 0` or "no oversell" invariants are required; CRDTs merge deterministically but cannot enforce global hard limits.
- Confusing Last-Write-Wins (LWW) on a plain scalar with a true CRDT; LWW drops concurrent increments and breaks under clock skew.
- Never garbage-collecting OR-Set tombstones, causing deleted items to grow metadata memory indefinitely.
- Keying counter vectors by millions of individual client device IDs instead of `5–16` server/region replica IDs, blowing up payload size.

## Summary

- **Lock-free convergence.** CRDTs let replicas accept local writes in `1 ms` without locks and converge deterministically later.
- **ACI merge rules.** Commutative, Associative, and Idempotent `merge()` prevents double-counting even on duplicate or reordered gossip messages.
- **G-Counter & PN-Counter.** Taking per-replica `max()` preserves all concurrent increments and decrements, unlike scalar LWW.
- **OR-Set & tombstones.** Unique add-tags and tombstones resolve concurrent add/remove conflicts; periodic tombstone GC keeps memory bounded.
- **Invariant limit.** CRDTs fit AP workloads (carts, counters, collaborative editing); hard constraints (bank balances, ticket seats) require CP consensus.

The next chapter brings CRDTs and replication topologies together in multi-region active-active architectures.

## Practice

1. If replica `us` holds `P: {us: 4, eu: 1}` and replica `eu` holds `P: {us: 2, eu: 5}`, what are the merged vector `P` and total G-Counter value?

:::answer
`merge()` takes the element-wise `max`: `P = {us: max(4,2)=4, eu: max(1,5)=5}`. The total count is `4 + 5 = 9`.
:::

2. Why does receiving a duplicate gossip message not cause double-counting in a G-Counter?

:::answer
Because `merge()` is idempotent (`max(x, x) = x`). Merging the same state map twice leaves every slot unchanged, unlike replaying `+1` delta operations.
:::

3. Why is a PN-Counter CRDT the wrong choice for enforcing `balance >= 0` on a bank account?

:::answer
Two partitioned regions could both read `balance = 100` and each accept `-80` locally. Merging them produces `-60` because CRDTs cannot coordinate cross-replica hard invariants.
:::

4. Why must OR-Set tombstones be garbage-collected periodically?

:::answer
Every delete stores the removed tag in the tombstone set so stale adds from other replicas cannot resurrect it. Without periodic GC, metadata grows forever even if the active cart has only 2 items.
:::

## Interview Q&A

:::qa
What is the difference between a state-based CRDT (CvRDT) and an operation-based CRDT (CmRDT)?
---
A state-based CRDT ships the full state object (e.g., vector map) and relies on an ACI `merge()` function, making duplicate or out-of-order packets harmless. An operation-based CRDT ships smaller operations (`+1`), saving bandwidth at the cost of requiring exactly-once causal delivery from the transport.
:::

:::qa
What is the main risk of a Last-Write-Wins (LWW) Register?
---
LWW relies on physical wall-clock timestamps. If Node A's clock is 500 ms ahead (NTP drift), Node A's older write will silently overwrite Node B's newer write, and concurrent increments are lost.
:::

:::qa
How does an OR-Set (Observed-Remove Set) resolve concurrent add and remove in a shopping cart?
---
Adding `sku-9` attaches a unique tag (`tag_1`). Removing `sku-9` only tombstones the tags observed by that replica (`tag_1`). If an offline device concurrently added `sku-9` with `tag_2`, `tag_2` survives the merge so the item is not lost.
:::

:::qa
How do you keep PN-Counter vector sizes small in a large-scale system?
---
Key the vector by server/region replica IDs (`5–16` data centers) rather than millions of end-user device IDs. That keeps each counter payload around 40–80 bytes regardless of user count.
:::

:::qa
Where are CRDTs used in real-world production systems?
---
Redis Enterprise active-active geo-replication (CRDT counters and sets), Riak distributed data types, collaborative editors (Figma, Automerge, Yjs), and global telemetry/like counters.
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
