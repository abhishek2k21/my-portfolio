---
title: "Caching"
slug: caching
section: system-design
description: "Reducing read latency and database load with cache-aside, TTL expiry, explicit invalidation, and stampede protection."
tags: ["cache","ttl","invalidation"]
code: none
---

## Why it matters

The database is the source of truth, but recomputing or reading the same menu or product row from disk on every request is slow and expensive. Keeping an in-memory copy lets the next read return in milliseconds. However, if you never expire or delete that copy, users see stale prices after the database has changed. Two mechanisms work together: TTL (time-to-live), which expires entries by clock, and explicit invalidation, which deletes stale keys right after a write. In production, this difference shows up as 2 ms p99 read latency versus a cache stampede taking down the database.

## Definition

A cache is a fast, bounded in-memory copy of previously fetched or computed results so future reads do not hit the primary database.

A cache hit finds a fresh entry in memory and returns immediately without touching the database. A cache miss finds no valid entry, so the application reads from the database, returns the response, and populates the cache with a TTL. TTL is the maximum duration an entry stays valid without refresh. Invalidation is explicitly deleting (`DEL`) or updating a cache key when the underlying source changes.

A cache stampede occurs when a hot key expires and many concurrent requests miss at the same instant, all querying the database together. A single-flight lock (request coalescing) and probabilistic early refresh collapse that burst into a single origin query.

The requirement is clear: repeated fresh reads must bypass the database, and updated records must not stay stale indefinitely.

## Example

Brute means the first naive approach. In a brute design, there is no cache: every read queries the primary database directly. As traffic grows, database CPU and connection pools saturate and p99 latency spikes.

Better means an improved step that still leaves a flaw. In a better design, the application stores results in Redis, but never deletes keys on writes or sets an overly long TTL (such as 24 hours). Reads become fast, yet users keep seeing stale prices or inventory for hours after an update.

Optimal means a production-ready cache-aside architecture: a bounded TTL with jitter + explicit invalidation on write + a single-flight lock for stampede protection. The diagram below separates the hit and miss paths.

:::diagram
title: A hit never touches the database
caption: A cache hit returns directly from memory without touching the database. A miss reads the database and stores the result in cache with a TTL.
lane: Request | Cache Hit (Redis) | Return 200 JSON
lane: Request | Cache Miss (Redis) | Primary DB | Fill Cache (TTL 60s)
:::

Below is a realistic cache-aside entry contract showing the scoped key and TTL metadata stored in Redis:

```json
{
  "cacheKey": "tenant:42:menu:v3",
  "ttlSeconds": 60,
  "value": {
    "items": [
      { "id": "sku-101", "name": "Masala Chai", "priceInr": 40 }
    ]
  },
  "storedAt": "2026-01-15T10:00:00Z"
}
```

A cache policy configuration defines the TTL, jitter, eviction policy, and stampede guard:

```yaml
cache_policy:
  store: redis-cluster
  pattern: cache-aside
  ttl_seconds: 60
  jitter_seconds: 10
  maxmemory_policy: allkeys-lru
  stampede_guard: singleflight_lock
  invalidation_on_write: del_key
```

Now check the capacity and latency math. Suppose the system serves 10,000 QPS with a 95% cache hit ratio. Only 5% of requests (500 QPS) reach the database.

| Metric | Assumption | Result |
| --- | --- | --- |
| Total read traffic | 10,000 QPS steady load | 10,000 req/s |
| Cache hit traffic | 95% hit ratio (Redis 1.5 ms p99) | 9,500 QPS served in 1.5 ms |
| Cache miss traffic | 5% miss ratio (Postgres 25 ms p99) | 500 QPS hitting DB |
| Blended read latency | `0.95 * 1.5 + 0.05 * 25` ms | ~2.7 ms average, 25 ms miss tail |
| Stampede without lock | 50 concurrent misses on 1 expired key | 50 DB queries at once |
| Stampede with single-flight | 1 leader queries DB, 49 wait on result | 1 DB query (49 saved) |

The trade-off has two sides. A longer TTL saves database reads, but widens the staleness window. Explicit invalidation keeps data fresh, but relies on the writer reliably emitting a delete (if a delete fails, the TTL acts as a safety net). Cache keys must also include tenant or user identifiers whenever data is personalized, otherwise one user's data overwrites another's.

## Dry run

Suppose `tenant:42:menu:v3` is not in Redis yet. Request 1 arrives at the API server and runs `GET tenant:42:menu:v3`. Redis returns `nil` (cache miss). The server acquires a single-flight lock, queries Primary DB (25 ms), and writes the result to Redis with `SETEX` using a 60s TTL plus 0–10s random jitter. Request 1 returns `200 OK`.

Over the next 50 milliseconds, 49 more requests arrive; all 49 hit Redis in 1.5 ms without touching the database. Later, an admin updates the price from 40 to 50 INR: the write handler updates Postgres and immediately issues `DEL tenant:42:menu:v3`. The next read misses, fetches 50 INR from the DB, and repopulates Redis.

## Common mistakes

- Assuming a cache hit comes from the database; a hit returns the in-memory copy until TTL expiry or explicit invalidation.
- Setting the exact same TTL on all keys without jitter, causing thousands of keys to expire simultaneously and trigger a thundering herd.
- Caching per-user or per-tenant data under a shared key (`menu` instead of `tenant:42:menu`), causing cross-user data leaks or overwrites.
- Updating or deleting a database row while leaving the cache entry intact, serving stale data until the TTL expires.

## Summary

- **Cache-aside.** The app checks cache first; on a miss it reads the DB and fills the cache with a TTL, and on a write it deletes the key.
- **Hit vs miss.** At a 95% hit ratio on 10,000 QPS, only 500 QPS reach the database, cutting database load by 20x.
- **TTL + invalidation.** Explicit invalidation keeps writes fresh, while TTL + jitter acts as a safety net if a delete is lost.
- **Stampede control.** A single-flight lock collapses 50 concurrent misses on an expired hot key into 1 database query.
- **Key isolation.** Include every dimension that changes the value (tenant, user, locale) in the cache key.

The next chapter looks at CDN caching at the network edge, serving cacheable responses close to users geographically.

## Practice

1. If a service handles 10,000 QPS with a 95% cache hit ratio, how many QPS reach the primary database?

:::answer
500 QPS. 95% (9,500 QPS) are served by Redis cache hits, and only the remaining 5% (500 QPS) miss and query the database.
:::

2. What is the main difference between cache-aside and write-through on the write path?

:::answer
In cache-aside, the writer updates the database and deletes (`DEL`) the cache key so the next reader repopulates it on a miss. In write-through, the writer updates both the database and the cache synchronously, trading higher write latency for immediate cache hits.
:::

3. Why should you add random jitter to cache TTLs (e.g., `60s + 0..10s`)?

:::answer
If thousands of keys are populated at the same time with an identical 60s TTL, they all expire in the same second and cause a thundering herd against the database. Jitter spreads expirations over a window.
:::

4. How does a single-flight lock prevent a cache stampede?

:::answer
When 50 concurrent requests miss on an expired key at once, single-flight allows only one leader request to query the database while the other 49 wait on and share that single result.
:::

## Interview Q&A

:::qa
Why do cache-aside systems usually delete (invalidate) the key on write instead of updating it?
---
If two concurrent writes update the database in one order and update the cache in the opposite order, the cache ends up holding stale data permanently until TTL expiry. Deleting (`DEL`) the key forces the next read to fetch the latest committed state from the database.
:::

:::qa
What is a cache stampede and how do you mitigate it?
---
A cache stampede (thundering herd) happens when a hot key expires and many concurrent requests miss simultaneously and hit the database. You mitigate it with single-flight request coalescing, TTL jitter, and background probabilistic early refresh.
:::

:::qa
What is the difference between `allkeys-lru` and `volatile-ttl` eviction in Redis?
---
`allkeys-lru` evicts the least-recently-used key across the entire keyspace when memory is full, regardless of TTL. `volatile-ttl` only evicts keys that have an expiration set, preferring keys with the shortest remaining TTL.
:::

:::qa
Can a cache replace the primary database?
---
No. A cache is a volatile in-memory copy that can be evicted or lost on restart. The primary database remains the durable source of truth; losing the cache increases miss latency, not data loss.
:::

:::qa
What is the trade-off of a long TTL?
---
A longer TTL improves hit ratio and lowers database load, but widens the window during which stale data is served if an invalidation event fails. Critical data like prices or permissions requires short TTLs paired with explicit invalidation.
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
