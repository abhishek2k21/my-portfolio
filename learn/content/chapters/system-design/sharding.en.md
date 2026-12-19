---
title: "Sharding"
slug: sharding
section: system-design
description: "Sharding splits rows across 4 nodes via shard_key % 4 (user 42 -> shard 2). Skewed keys create hot shards (3 of 6 keys on shard 1) and cross-shard fan-out."
tags: [shard, shard-key, hot-shard]
code: none
---

## Why it matters

Eventually, a single database primary hits its disk, IOPS, or write-throughput ceiling. **Sharding** (horizontal partitioning) splits rows across multiple independent database machines using a **shard key**. A lookup that includes the shard key routes directly to `1` machine; a query without the shard key must scatter-gather across every shard. Under this lesson's baseline—`4` shards using `user_id % 4`—`user_id = 42` lands on shard `2`, while keys `{1, 2, 3, 4, 5, 9}` pile `3` of `6` keys onto shard `1` (`1, 5, 9`), illustrating how uneven key distributions create a **hot shard**.

## Definition

Sharding distributes data and write load across independent database nodes:

- **Shard:** A self-contained database instance holding one disjoint slice of the table's rows.
- **Shard key:** The column (such as `user_id` or `tenant_id`) that determines which shard owns a row. In hash/modulo sharding (`user_id % 4`), `42 % 4 = 2` routes user `42` to shard `2`.
- **Hot shard:** A shard that receives disproportionate traffic or storage—either because key hashes cluster (`1, 5, 9` all map to shard `1` modulo `4`) or because one celebrity tenant generates `100x` more writes than everyone else.
- **Scatter-gather:** Queries lacking the shard key (such as searching by `email` when sharded by `user_id`) must fan out to all `4` shards and merge results, multiplying tail latency and read IOPS.

## Example

In an interview, walk through **brute**, **better**, and **optimal**:

- **Brute:** Keep all rows on one giant primary database and add read replicas. Read replicas help read traffic, but all writes still hit `1` primary, and multi-terabyte tables slow down backups, vacuuming, and index rebuilds.
- **Better:** Partition by `user_id % 4` across `4` shards. Point lookups like `WHERE user_id = 42` hit only shard `2` (`1/4` of writes/storage), but modulo sharding breaks during resharding (`% 4 -> % 8` moves ~75% of rows), and queries without `user_id` still fan out to all `4` shards.
- **Optimal:** Use **consistent hashing** (or directory-based logical-to-physical shard mapping) keyed by `user_id` (or `tenant_id`), maintain a **global secondary index / lookup table** (`email -> user_id`) to avoid scatter-gather on common alternate lookups, and mitigate hot keys with **key salting** or dedicated tenant isolation.

:::diagram
title: Shard router sends user 1 and user 2 to separate shards
caption: The routing layer hashes the shard key so user 1 lands on shard 1 and user 2 lands on shard 2. Queries with the shard key hit one shard; queries without it fan out to all shards.
lane: client query | shard router | shard 1 (ids 1,5,9)
lane: shard router | shard 2 (ids 2,42)
:::

Here is the shard routing config, logical-to-physical mapping schema, and shard-aware SQL query:

```yaml
sharding:
  strategy: consistent_hash
  shard_key: user_id
  logical_shards: 4
  shards:
    - id: shard-0
      host: db-shard-0.internal:5432
    - id: shard-1
      host: db-shard-1.internal:5432
    - id: shard-2
      host: db-shard-2.internal:5432
    - id: shard-3
      host: db-shard-3.internal:5432
```

```sql illustrative
-- Routed single-shard query (user_id = 42 -> 42 % 4 = 2 -> shard-2)
SELECT user_id, plan, updated_at
FROM accounts
WHERE user_id = 42;

-- Secondary lookup index to avoid 4-shard scatter-gather
SELECT user_id FROM email_to_user_lookup WHERE email = 'asha@example.com';
```

```json
{
  "user_id": 42,
  "shard_count": 4,
  "target_shard": "shard-2",
  "routed_shards": 1,
  "scatter_gather": false
}
```

| Metric | Assumption | Result |
| --- | --- | --- |
| Single-key routing | `user_id = 42`, `4` shards (`42 % 4`) | Shard `2` (`1` of `4` shards queried) |
| Skewed batch distribution | Keys `{1, 2, 3, 4, 5, 9}` mod `4` | Shard `1` holds `3` keys (`50%` of batch) |
| Scatter-gather fan-out | Query without `user_id` across `4` shards | `4` shards queried, p99 = max of `4` |
| Resharding data movement | Modulo `% 4 -> % 8` vs. consistent hash | `~75%` keys move vs. `~50%` (add 1: `~20%`) |
| Cross-shard transactions | Transfer between `user 1` and `user 2` | Needs Saga/2PC instead of local ACID |

## Dry run

Trace both single-key routing and hot-shard skew across `4` shards (`0, 1, 2, 3`). First, a request arrives for `user_id = 42`. The router computes `42 % 4` (`4 × 10 = 40`, remainder `2`) and sends the query exclusively to `shard-2`, touching `1` machine. Next, trace a batch of six users `{1, 2, 3, 4, 5, 9}` modulo `4`:
- `1 % 4 = 1` -> `shard-1`
- `2 % 4 = 2` -> `shard-2`
- `3 % 4 = 3` -> `shard-3`
- `4 % 4 = 0` -> `shard-0`
- `5 % 4 = 1` -> `shard-1`
- `9 % 4 = 1` -> `shard-1`

The counts are `[1, 3, 1, 1]`: `shard-1` holds `3` of the `6` keys (`50%`), while the other shards hold `1` each. If a report runs `WHERE created_at > ...` without `user_id`, the router must query all `4` shards and wait for the slowest one (`shard-1`).

## Common mistakes

- Choosing a monotonically increasing `timestamp` or `region` as the shard key, sending `100%` of new writes to a single hot shard.
- Using raw `id % N` in production without a logical-shard directory or consistent hashing, making future shard expansion painful.
- Running frequent queries without the shard key and assuming sharding still gives `1`-node latency.
- Expecting single-database ACID `JOIN`s and foreign keys to work transparently across shards.
- Forgetting that even a uniform hash function cannot prevent a hot shard when one celebrity `user_id` generates massive traffic (requires key salting or dedicated isolation).

## Summary

- **Keyed routing:** `user_id = 42` across `4` shards (`42 % 4`) routes directly to `shard-2`, touching only `1` machine.
- **Hot-shard skew:** Across keys `{1, 2, 3, 4, 5, 9}` mod `4`, `shard-1` receives `3` keys (`1, 5, 9`) while others get `1` each.
- **Scatter-gather cost:** Any query omitting the shard key must fan out to all `4` shards, hurting latency and read amplification.
- **Resharding & hashing:** Prefer consistent hashing or logical-to-physical shard maps over raw `id % N` so adding shards minimizes row movement.
- **Lost features:** Sharding trades away cross-shard `JOIN`s and local ACID transactions in exchange for horizontal write scaling.

## Practice

1. With `4` shards using `user_id % 4`, which shard owns `user_id = 55`? What if you expand to `5` shards (`55 % 5`)?

:::answer
With `4` shards, `55 % 4 = 3` (`shard-3`). If you expand to `5` shards using modulo, `55 % 5 = 0` (`shard-0`), meaning user `55`'s rows must be migrated from `shard-3` to `shard-0`.
:::

2. Why does hash sharding (`hash(user_id) % 4`) still suffer from a hot shard if one celebrity user gets `100x` traffic?

:::answer
A deterministic hash always maps the same `user_id` to the exact same shard. Even if keys are evenly distributed by count, one key receiving `100x` traffic overloads its single owning shard—requiring key salting (e.g., `user_id + "_" + rand(0..9)`) for writes.
:::

3. How can you look up a user by `email` quickly when the `users` table is sharded by `user_id`?

:::answer
Maintain a lightweight secondary lookup table (or Redis index) sharded by `email` that maps `email -> user_id`, then perform a direct single-shard lookup by `user_id` instead of scattering across all shards.
:::

## Interview Q&A

:::qa
What makes a good shard key?
---
A good shard key has high cardinality, evenly distributes writes across shards (avoiding monotonic timestamps), and appears in the `WHERE` clause of your most frequent queries so requests route to `1` shard instead of fanning out.
:::

:::qa
Why is raw `id % N` risky when you need to grow from 4 shards to 8 shards?
---
Changing `N` from `4` to `8` alters `id % N` for roughly `75%` of all keys, forcing massive background data copying. Consistent hashing or pre-splitting into many logical shards (e.g., `1,024` virtual shards mapped to `4` physical hosts) lets you move whole logical shards cleanly.
:::

:::qa
How do you handle a hot shard caused by one viral key or celebrity tenant?
---
Split the hot key by appending a small random suffix (`salting`, such as `celeb_id#0` through `celeb_id#9`) so writes spread across `10` shards, or isolate high-volume enterprise tenants onto dedicated physical shards.
:::

:::qa
What happens to SQL `JOIN`s and ACID transactions after sharding?
---
Cross-shard `JOIN`s and foreign keys no longer run inside one database engine; you either denormalize data into the same shard (co-locating a user's orders on the user's shard) or join in application code. Cross-shard writes require Sagas or 2PC.
:::

:::qa
When should you avoid sharding altogether?
---
Avoid sharding until you have exhausted vertical scaling, query/index tuning, caching, and read replicas. Sharding adds operational complexity for backups, schema migrations, resharding, and cross-shard queries.
:::

## Problems

Read these official references on partitioning, sharding, and distributed data design:

1. [PostgreSQL Table Partitioning](https://www.postgresql.org/docs/current/ddl-partitioning.html)
2. [PostgreSQL Foreign Data Wrappers & Sharding](https://www.postgresql.org/docs/current/postgres-fdw.html)
3. [DynamoDB Partitions and Data Distribution](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.Partitions.html)
4. [DynamoDB Write Sharding for Hot Keys](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/bp-partition-key-sharding.html)
5. [Redis Cluster Specification](https://redis.io/docs/latest/operate/oss_and_stack/reference/cluster-spec/)
6. [HTTP Semantics (RFC 9110)](https://www.rfc-editor.org/rfc/rfc9110.html)
