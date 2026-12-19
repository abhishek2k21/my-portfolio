---
title: "Multi-region and active-active"
slug: multi-region
section: system-design
description: "Among distances 20, 80, and 150 ms, the geo-router picks nearest index 0 (20 ms), while concurrent writes across both regions raise conflict flag 1."
tags: ["multi-region", "active-active", "conflict"]
code: none
---

## Why it matters

Running infrastructure in multiple cities lets users connect to the nearest cluster, but keeping a single source of truth for writes becomes much harder. An interviewer asks which value survives when two regions write concurrently. In production, a far user in an active-passive setup pays the `150 ms` round-trip distance to the single writer even while a standby sits only `20 ms` away, and concurrent active-active writes raise conflict flag `1`.

## Definition

A region is an independent set of machines in a distinct geographic location. In active-passive, only one primary region accepts writes while the standby holds a replicated copy; failover promotes the standby if the primary fails, pausing writes during promotion with zero write conflicts.

In active-active, both regions accept writes and geo-routing sends each user to the lowest-latency region (`20 ms` vs `80 ms` vs `150 ms`). Cross-region replication is slower than intra-region replication because packets must cross long-haul fiber links, so never promise an instant local read in Region B for a write just committed in Region A. When both regions write the same key before replication arrives, a write conflict (`1`) occurs, requiring Last-Write-Wins (with Hybrid Logical Clocks) or CRDT merge rules so neither update is silently lost.

| | Active-passive | Active-active |
| --- | --- | --- |
| What it is | One region writes, the other waits | Both regions accept writes |
| Write latency | Far user pays `150 ms` | User writes to nearest region (`20 ms`) |
| Conflict | Zero, because there is one writer | Concurrent writes raise conflict (`1`) |
| When to use | Strict single-writer order required | Low-latency local writes with conflict rules |

## Example

Brute is sending all writes in an active-passive setup to a distant primary region (`150 ms`) while a standby `20 ms` away sits idle for writes. Ordering stays simple, but distant users suffer high write latency.

Better is enabling active-active geo-routing so users hit `index 0` (`20 ms`), but omitting a conflict-resolution rule — causing concurrent writes to silently overwrite one another.

Optimal pairs geo-routing with Hybrid Logical Clocks (HLC) or CRDT-based conflict resolution plus session pinning so users immediately see their own writes (read-your-own-writes).

:::diagram
title: The user goes to the nearest region
caption: The geo router sends the user to the nearest region, both regions accept writes, and replication carries the update to the other region afterward.
lane: user | geo router | region A | region B
:::

The geo-routing and multi-region conflict policy contract in YAML:

```yaml
multi_region_policy:
  mode: active_active
  regions:
    - id: ap-south-1
      rtt_ms: 20
    - id: eu-west-1
      rtt_ms: 80
    - id: us-east-1
      rtt_ms: 150
  conflict_resolution: last_write_wins_hlc
  read_consistency: session_pin_after_write
```

A JSON conflict event when both regions write the same key before replication completes:

```json
{
  "key": "cart:usr_42",
  "nearest_region_index": 0,
  "nearest_rtt_ms": 20,
  "wrote_region_a": true,
  "wrote_region_b": true,
  "conflict_detected": true
}
```

| Metric | Assumption | Result |
| --- | --- | --- |
| Nearest region RTT | Distances `[20, 80, 150]` ms | `20 ms` (region index `0`) |
| Active-passive far RTT | Writer at index `2` | `150 ms` per write |
| Cross-region replication lag | Region A <-> Region B | `80–150 ms` async window |
| Concurrent write conflict | Both `wroteA` and `wroteB` in 80 ms | Conflict flag `1` (resolution needed) |
| Active-passive failover RTO | Health check + DNS promotion | ~30 seconds write pause |

## Dry run

Suppose the region latencies are `[20, 80, 150]` ms. The geo-router starts at `best = 0` and selects Region A (`index 0`, `20 ms`) as nearest because neither `80` nor `150` is smaller than `20`. User `usr_42` updates `cart:usr_42` in Region A, and within the `80 ms` replication window a second device updates the same key in Region B. Because both `wroteA = 1` and `wroteB = 1` occurred before replication converged, conflict flag `1` is raised. The system reconciles the values via HLC timestamp or CRDT merge and pins the user's session to Region A briefly to prevent stale reads. If only Region A had written (`wroteB = 0`), the conflict flag would remain `0` and async replication would propagate cleanly.

## Common mistakes

- Assuming conflict is `0` after both regions wrote the same key concurrently.
- Promising an instant local read in Region B right after a write in Region A.
- Treating a standby region as an active writer in an active-passive deployment.
- Relying on raw wall-clock Last-Write-Wins without accounting for NTP clock skew.
- Treating the `[20, 80, 150]` ms lesson list as a fixed cloud latency map.

## Summary

- **Nearest region.** Among `20, 80, 150` ms, the geo-router selects `index 0` (`20 ms`).
- **Active-passive.** One region writes and the standby waits; conflicts are zero, but failover pauses writes.
- **Active-active.** Both regions accept local writes, lowering latency for global users.
- **Write conflict.** Writing the same key in both regions before replication raises conflict `1`, requiring LWW/HLC or CRDT resolution.
- **Replication lag.** Cross-region copies lag behind local writes, so session pinning protects read-your-own-writes.

## Practice

1. If three regions have latencies `[90, 40, 150]` ms, which region index does the geo-router select?

:::answer
Index `1` (`40 ms`), because `40` is the smallest latency. In the lesson's `[20, 80, 150]` array, `20` was smallest so index `0` was chosen.
:::

2. Why are write conflicts impossible in active-passive, and what is the trade-off?

:::answer
Only one primary region accepts writes while the standby only receives replicated copies. The trade-off is that distant users pay the full `150 ms` round-trip to the writer and writes pause during failover.
:::

3. Why is naive `Last-Write-Wins` risky when `wroteA = 1` and `wroteB = 1` in active-active?

:::answer
Physical clocks in two regions can drift apart (clock skew), making an older write appear newer and silently dropping a newer update. Hybrid Logical Clocks or CRDT merges avoid this.
:::

## Interview Q&A

:::qa
How does geo-routing reduce latency in an active-active architecture?
---
Geo-routing uses latency-based DNS or anycast to direct each user to the nearest healthy region (`index 0`, `20 ms`), avoiding a long `150 ms` cross-continent round-trip on every write.
:::

:::qa
When should you choose active-passive over active-active?
---
Choose active-passive for financial ledgers or strict single-writer ordering where brief failover pauses are acceptable. Choose active-active when global users need low-latency local writes and you have explicit conflict resolution rules.
:::

:::qa
How do you prevent stale reads caused by cross-region replication lag?
---
Pin the user's session to the region where they just wrote for a short window (read-your-own-writes), or route critical reads to a quorum/primary until replication catches up.
:::

:::qa
When does a write conflict occur and how do you resolve it?
---
A conflict occurs when two regions accept writes to the same key before replication converges. You resolve it using Last-Write-Wins with Hybrid Logical Clocks, CRDTs (such as shopping-cart set merges), or application-level conflict resolution.
:::

:::qa
How do you prevent split-brain during an active-passive failover?
---
Use fencing tokens or lease-based consensus to ensure the old primary steps down before promoting the standby, preventing both regions from accepting writes simultaneously.
:::

:::qa
How do you handle data residency and compliance in a multi-region system?
---
Many regulations require user data to remain inside a specific geographic boundary. You combine geo-routing with tenant-level shard pinning so EU customer records stay exclusively in `eu-west-1` replicas, while only non-sensitive global routing metadata replicates across regions.
:::

:::qa
What is the egress cost trade-off of active-active replication?
---
Every write in Region A must be replicated across the WAN to Region B (and vice versa), doubling cross-region network egress and storage IOPS compared to single-region writes. High-churn ephemeral keys such as rate-limit counters are often kept regional rather than globally replicated.
:::

## Problems

Read these next. They are the AWS, PostgreSQL, HTTP, MDN, and Redis pages behind this course.

1. [Amazon DynamoDB Global Tables](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/GlobalTables.html)
2. [Amazon Route 53 latency-based routing](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy-latency.html)
3. [PostgreSQL high availability and failover](https://www.postgresql.org/docs/current/high-availability.html)
4. [PostgreSQL replication](https://www.postgresql.org/docs/current/warm-standby.html)
5. [Redis Active-Active Geo-Distribution](https://redis.io/docs/latest/operate/rs/databases/active-active/)
6. [HTTP Cache-Control and stale responses (RFC 9111)](https://www.rfc-editor.org/rfc/rfc9111.html)
