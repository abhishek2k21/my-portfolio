---
title: "URL shortener"
slug: url-shortener
section: system-design-cases
description: "Create a short code, redirect with 302, and keep the mapping in a cache and a sharded store."
tags: ["url-shortener","redirect","cache"]
code: none
---

## Why it matters

Long links are awkward to share in chat messages, SMS, or QR codes. The product itself is simple: turn a long URL into a compact short code, and redirect visitors who open that code back to the original destination.

The real engineering challenge is read-write asymmetry. In this system, redirects outnumber link creations by 100 to 1, so a design that queries the primary database on every redirect will saturate database connections while link creation still looks idle. You have to get the cache key, expiration handling, and shard key right from the start.

## Requirements

Users can `POST` a long URL to receive a short code (or `400 Bad Request` if the URL is empty or malformed). Visiting `GET /{code}` must return an HTTP `302 Found` redirect with the `Location` header pointing to the original long URL, `404 Not Found` if the code does not exist, and `410 Gone` if the link has expired.

Reads (`GET`) are the hot path and must remain fast and idempotent—a repeated `GET` must never mint a new code. User accounts, click analytics, and custom branded domains are out of scope for this baseline design.

## Estimates

Assume 100 new short codes are created per second, and each code receives an average of 100 redirects. That yields 10,000 redirects per second on the read tier. At 500 bytes per stored `(code, long_url, created_at, expires_at)` record, daily storage growth is `100 * 500 * 86,400 = 4,320,000,000` bytes—roughly 4.3 GB per day before indexes, or about 1.6 TB per year.

| Assumption | Value |
| --- | --- |
| New codes per second | 100 |
| Redirects per new code | 100 |
| Redirects per second | 10000 |
| Bytes per stored pair | 500 |
| Bytes stored per day | 4320000000 |
| Base62 codes of length 6 | 56800235584 |

For code length, Base62 (`0-9`, `a-z`, `A-Z`) with 6 characters provides `62^6 = 56,800,235,584` unique codes. At 100 creations per second (about 3.15 billion per year), 6 characters comfortably cover many years of growth, whereas 5 characters (`916,132,832` codes) would exhaust in a few months. Be careful not to confuse units: 10,000 is redirects per second, not daily users, and 4.3 GB/day is storage growth, not request rate.

## High-level design

The architecture splits into two distinct paths. On the write path, the API validates the long URL, mints a unique ID, Base62-encodes it into a short code, and persists the mapping in a sharded database. On the read path, the redirect service checks a distributed cache first and falls back to the database only on a cache miss.

:::diagram
title: Create stores the pair, open redirects
caption: POST writes the long URL and the short code into the database. GET reads the code from the cache or the database and answers 302. The read path does not mint a new code.
lane: client | POST long URL | API | database
lane: client | GET code | cache or database | 302
:::

The database remains the durable source of truth for all mappings, while the cache absorbs the 10,000 redirects per second.

## Deep dive

To generate collision-free short codes without database round-trip retries, allocate monotonically increasing numeric IDs from a distributed ID generator (or pre-allocated ID ranges per API node) and encode each integer in Base62. Using a counter avoids hashing the long URL, which would either collide or force two different users shortening the same URL to share a single code and expiry.

Shard the database table by `short_code` (or the underlying numeric ID) so every redirect lookup routes directly to a single shard rather than scattering across the cluster. In front of the database, store `short_code -> {long_url, expires_at}` in Redis. On a cache hit, if `now < expires_at`, the service immediately returns `302 Found` without touching the database. On a cache miss, it queries the owning shard, populates the cache if found, and returns `302`.

Expiration requires careful handling on both tiers. When a link's `expires_at` timestamp has passed, the read path returns `410 Gone` and deletes or invalidates the cache key. Avoid caching `404` responses for long (or use a very short negative TTL like a few seconds), otherwise a newly created code could appear broken right after creation. Finally, do not rely on a CDN to cache `302` redirects for mappings that can expire or be deleted: the payload is only a few hundred bytes, and a stale CDN edge copy will keep redirecting users to an expired or revoked destination until the edge TTL expires.

## Trade-offs

Putting Redis in front of the database makes 10,000 redirects per second cheap and sub-millisecond, at the cost of serving a recently expired or deleted link if cache invalidation lags behind the database update. Storing `expires_at` inside the cached value lets the API reject expired links immediately even before the cache key is evicted.

Encoding a monotonic counter in Base62 guarantees short, collision-free codes with zero lookup overhead on creation, but makes codes sequential and predictable. Generating random 6-character strings prevents enumeration, at the cost of needing collision checks (or slightly longer codes) as the key space fills up.

Sharding the database by `short_code` turns every redirect into a single-shard point lookup, which is ideal for the 100x hotter read path. The trade-off is that secondary queries—such as "list all links created by user X"—must scatter across every shard unless you maintain a separate `user_id`-indexed table.

## Summary

- Separate the cold write path (`POST` to create) from the hot read path (`GET` to return `302 Found`).
- 100 new codes per second with 100 redirects each equals 10,000 redirects per second; 500-byte records add 4.32 GB per day.
- Base62 length 6 yields 56.8 billion codes, lasting years at 3.15 billion creations per year, whereas length 5 runs out quickly.
- Cache `short_code -> {long_url, expires_at}` in Redis and shard the database by `short_code`.
- Return `410 Gone` for expired links and avoid caching mutable `302` mappings on a CDN edge.

## Practice

1. In this design, what is 100 new codes per second times 100 redirects per code, and what is the unit?

:::answer
10,000 redirects per second on the read path.
:::

2. Why should the cache and database shard both be keyed by `short_code`?

:::answer
Because the hot path (`GET /{code}`) looks up a single short code; keying both by `short_code` ensures cache hits are `O(1)` and cache misses hit exactly one database shard.
:::

3. Why is Base62 length 5 insufficient for this workload?

:::answer
`62^5 = 916,132,832` codes, which would be exhausted in just a few months at 100 creations per second (roughly 3.15 billion codes per year).
:::

## Interview Q&A

:::qa
What are the two main request paths, and how do their traffic rates compare?
---
The write path (`POST`) creates and stores a new short code at ~100 req/s, while the read path (`GET`) looks up the code and returns `302` at ~10,000 req/s—100x busier.
:::

:::qa
Where does a redirect request look first, and what happens on a miss?
---
It checks the Redis cache keyed by `short_code`. On a miss, it queries the single database shard owning that code, populates the cache, and returns `302` (or `404`/`410`).
:::

:::qa
Why shard by `short_code` instead of `user_id`?
---
A visitor opening `GET /{code}` only provides the short code, not the creator's `user_id`. Sharding by `user_id` would force every cache-miss redirect to scatter-gather across all shards.
:::

:::qa
What is the difference between HTTP `404` and `410` in a URL shortener?
---
`404 Not Found` means the short code was never created, whereas `410 Gone` means the link existed and has expired or been intentionally retired.
:::

:::qa
Why not generate the short code by hashing the long URL?
---
Hashing the long URL causes collisions that require extra resolution logic and forces two different users shortening the same URL to share one code and lifecycle.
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
