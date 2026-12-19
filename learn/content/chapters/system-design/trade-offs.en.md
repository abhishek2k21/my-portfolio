---
title: Trade-offs
slug: trade-offs
section: system-design
description: "80 cache hits (2 ms) + 20 misses (40 ms) total 960 ms vs 4,000 ms uncached, trading 3,040 ms savings against stale reads inside a 30s TTL."
tags: [trade-off, cache, latency]
code: none
---

## Why it matters

Every architecture choice improves one property while degrading another. In a system design interview, naming only the upside ("caching makes it faster") signals an incomplete answer—you must quantify both the **gain** and the **loss**, and state the condition under which each side wins. Under this lesson's baseline—`100` sequential read units where an origin call takes `40 ms` and a cache hit takes `2 ms`—an `80%` hit rate (`80` hits, `20` misses) drops total time from `4,000 ms` to `960 ms`, at the cost of serving potentially stale data while a read at `age = 10 s` sits inside a `30 s` TTL.

## Definition

A trade-off pairs a measurable gain with an explicit failure or staleness cost:

- **Latency vs. freshness (caching):** Serving from a cache cuts read time (`2 ms` vs. `40 ms`), but any read with `age < ttl` (`10 s < 30 s`) can return stale data if the origin changed after the cache filled.
- **Read scaling vs. replication lag:** Adding read replicas increases read throughput, while asynchronous replication introduces replica lag where a user may not immediately see their own write.
- **Write scaling vs. cross-shard queries:** Sharding shrinks per-node data, while queries lacking the shard key must scatter-gather across shards.
- **Burst absorption vs. queue wait:** Queuing absorbs spikes without dropping requests, while tail requests wait in the buffer.

## Example

In an interview, walk through **brute**, **better**, and **optimal**:

- **Brute:** Route `100%` of reads directly to the origin database (`100 × 40 ms = 4,000 ms` total read work). Every response is `100%` fresh, but the origin melts under read-heavy traffic such as product catalogs or menus.
- **Better:** Add a cache with a long static TTL (`300 s`) on every endpoint without distinguishing staleness tolerance. Latency drops dramatically, but placing a seat lock or fee balance behind a `300 s` cache causes double-selling and wrong charges.
- **Optimal:** Apply **selective caching with bounded TTLs and explicit invalidation**—cache stale-tolerant reads (menus, profiles) with a `30 s` TTL (`80` hits × `2 ms` + `20` misses × `40 ms` = `960 ms`, saving `3,040 ms`), while routing freshness-critical reads (seat locks, payment balances) straight to the authoritative origin.

:::diagram
title: Cache hits skip the origin shelf while misses pay the origin cost
caption: Readers check the fast counter list first (2 ms). An 80% hit rate skips the 40 ms origin shelf, trading 3,040 ms in total latency savings for potential staleness inside the 30s TTL.
lane: reader | cache counter (2 ms) | origin shelf (40 ms)
:::

Here is the HTTP `Cache-Control` contract, JSON freshness telemetry, and cache policy YAML:

```http
HTTP/1.1 200 OK
Content-Type: application/json
Cache-Control: public, max-age=30, stale-while-revalidate=5
Age: 10
X-Cache: HIT
```

```json
{
  "resource": "campus_menu",
  "ttl_sec": 30,
  "age_sec": 10,
  "is_within_ttl": true,
  "may_be_stale": true,
  "latency_ms": 2
}
```

```yaml
caching_tradeoff_policy:
  menu_catalog:
    mode: cache_aside
    ttl_sec: 30 # 10s age is valid (stale-tolerant)
    expected_hit_rate: 0.80
  seat_lock_and_fee:
    mode: bypass_cache
    ttl_sec: 0 # must read authoritative origin (40 ms)
```

| Metric | Assumption | Result |
| --- | --- | --- |
| Uncached origin baseline | `100` reads × `40 ms` origin | `4,000 ms` total, `0 s` staleness |
| 80% cache hit workload | `80 × 2 ms` + `20 × 40 ms` | `960 ms` total (`3,040 ms` saved) |
| 50% cache hit workload | `50 × 2 ms` + `50 × 40 ms` | `2,100 ms` total (`1,900 ms` saved) |
| Freshness window (`age = 10 s`) | `ttl = 30 s`, `age < ttl` (`10 < 30`) | Cache HIT (`1` = potentially stale) |
| Expired entry (`age = 30 s`) | `ttl = 30 s`, `age < ttl` (`30 < 30` false) | Cache MISS (`0` = re-fetch origin) |

## Dry run

Trace `100` sequential read requests and a single `Age: 10` check under a `30`-second TTL. Without a cache, all `100` requests hit the origin at `40 ms` each (`100 × 40 = 4,000 ms`). With caching at an `80%` hit rate, `80` requests hit the cache (`80 × 2 = 160 ms`) and `20` miss and hit the origin (`20 × 40 = 800 ms`), summing to `160 + 800 = 960 ms`—a `3,040 ms` reduction. (If the hit rate drops to `50%`, `50 × 2 + 50 × 40 = 2,100 ms`.) Now inspect a single hit arriving `10` seconds after the key was cached (`ttl = 30 s`). Since `10 < 30` is true (`1`), the cache serves the value in `2 ms` without calling the origin, meaning the caller accepts up to `30` seconds of staleness. Once `age` reaches `30` or `31`, `age < ttl` is false (`0`), so the cache treats it as a miss and refreshes from the origin in `40 ms`.

## Common mistakes

- Pitching caching as pure upside ("reduces latency from `4,000 ms` to `960 ms`") without mentioning the `30 s` staleness window.
- Reading `960 ms` as a single user's wall-clock wait rather than the cumulative read time across `100` requests in this model.
- Memorizing `960 ms` without remembering the inputs (`80` hits × `2 ms` + `20` misses × `40 ms`); changing hit rate to `50/50` changes the total to `2,100 ms`.
- Putting strong-consistency data (seat locks, account balances, fees) behind a `30 s` TTL cache just to chase higher hit rates.
- Shortening TTL to `1 s` without realizing misses rise, pushing total latency back toward `4,000 ms` and loading the origin.

## Summary

- **Quantify both sides:** An `80%` hit rate cuts `100`-request read time from `4,000 ms` to `960 ms` (`3,040 ms` saved), while reads at `age = 10 s < 30 s` TTL can be stale.
- **Inputs drive math:** At `50` hits and `50` misses, total time rises to `2,100 ms`; always state hit rate, hit latency, and miss latency.
- **TTL boundary:** At `age = 10 s` (`< 30 s`), the cache serves (`1`); at `age >= 30 s`, the entry expires (`0`) and fetches fresh origin data.
- **Workload fit:** Cache stale-tolerant reads like menus or catalogs (`2 ms`), and bypass cache for seat locks or fees (`40 ms`).
- **Universal pattern:** Every distributed choice—replicas (throughput vs. lag), shards (scale vs. joins), queues (bursts vs. wait)—carries an explicit trade-off.

## Practice

1. If a cache hit takes `2 ms`, an origin miss takes `40 ms`, and `100` requests have a `50%` hit rate (`50` hits, `50` misses), what is the total latency compared to uncached?

:::answer
Cached total is `50 × 2 + 50 × 40 = 100 + 2,000 = 2,100 ms`, compared to `4,000 ms` uncached—saving `1,900 ms` (less than the `3,040 ms` saved at an `80%` hit rate).
:::

2. With `TTL = 30` seconds, does a read at `age = 30` seconds count as a valid cache hit or a miss?

:::answer
A miss (`30 < 30` is false). Once age reaches or exceeds the `30`-second TTL, the cached copy is expired and the request falls back to the origin.
:::

3. Why shouldn't a ticket-booking seat lock use a `30`-second TTL cache?

:::answer
A seat lock requires real-time accuracy. Serving a `10`-second-old cached `AVAILABLE` status (`2 ms`) lets two buyers claim the same seat, causing a double-sell whose cost far outweighs `38 ms` of saved read latency.
:::

## Interview Q&A

:::qa
How should you state a trade-off clearly in a system design interview?
---
State what you gain, what you lose, and a concrete metric for each: "Adding a `30 s` cache cuts `100`-request read cost from `4,000 ms` to `960 ms` at an `80%` hit rate, at the cost of serving up to `30 s` stale data for reads inside the TTL."
:::

:::qa
What happens to origin load and total latency if you shrink the TTL from 30 seconds to 5 seconds?
---
Freshness improves (max staleness drops from `30 s` to `5 s`), but cache misses increase (say from `20` to `50` out of `100`), raising total latency from `960 ms` to `2,100 ms` and increasing origin database load.
:::

:::qa
How can you get both low latency and high freshness without waiting for a 30s TTL to expire?
---
Use active cache invalidation (delete or update the cache key on every origin write) alongside a safety TTL (`30 s`), or use `stale-while-revalidate` so callers get `2 ms` responses while a background fetch refreshes the key.
:::

:::qa
Give another example of a system design trade-off besides caching.
---
Asynchronous read replicas increase read throughput and isolate analytics from the primary, at the cost of replication lag where a user who just updated their profile might briefly read old data (mitigated by read-your-own-writes routing).
:::

:::qa
Why does `80 * 2 + 20 * 40 = 960 ms` not represent one user's single-request latency?
---
`960 ms` is the sum across `100` requests (`80` fast `2 ms` hits + `20` slower `40 ms` misses). An individual user sees either `2 ms` on a hit or `40 ms` on a miss—an average of `9.6 ms` per request.
:::

## Problems

Read these official references on HTTP caching, replication trade-offs, and Redis eviction/TTL policies:

1. [HTTP Caching (RFC 9111)](https://www.rfc-editor.org/rfc/rfc9111.html)
2. [HTTP Cache-Control Header (MDN)](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Cache-Control)
3. [Redis Client-Side Caching](https://redis.io/docs/latest/develop/use/client-side-caching/)
4. [Redis Key Expiration (EXPIRE)](https://redis.io/docs/latest/commands/expire/)
5. [PostgreSQL Streaming Replication](https://www.postgresql.org/docs/current/warm-standby.html#STREAMING-REPLICATION)
6. [CloudFront Cache Behavior](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Expiration.html)
