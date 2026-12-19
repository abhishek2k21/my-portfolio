---
title: "Content delivery network"
slug: cdn
section: system-design
description: "Edge caching, Cache-Control headers, cache key scoping, and origin bandwidth savings math."
tags: ["cdn","edge","origin"]
code: none
---

## Why it matters

A large static file or cacheable response is slow when every byte travels from a distant origin server. A CDN (Content Delivery Network) places copies at edge PoPs (Points of Presence) geographically close to users, cutting round-trip time (RTT). The authoritative source machine is the origin. On an edge hit, the response returns in ~15 ms without touching the origin. On an edge miss, the request goes to the origin and the edge caches the response for subsequent users. In production, public images and JS bundles serve from the edge, while user-specific HTML must carry `Cache-Control: private` so one user's page is never served to another.

## Definition

A CDN is a globally distributed network of edge servers that caches and serves content close to end users.

The edge is the nearest PoP server receiving the client's request. The origin is the central application server or object store (such as S3) holding the source of truth. A cache hit means the edge has a valid copy and the origin sees zero requests. A cache miss means the edge lacks a fresh copy, so it fetches from the origin, returns it to the client, and stores it locally.

The cache key determines which requests share a cached object, typically `(host, path, query)`. If a response varies by `Accept-Encoding` or `Authorization`, you need `Vary` or `Cache-Control: private`. Invalidation (purging) asks global edge PoPs to drop stale copies, which is slower than deleting a single Redis key because it must propagate across cities.

The requirement is clear: serve public assets fast to distant users while saving origin bandwidth, and never cache personalized responses on a shared edge.

## Example

Brute means the first naive approach. In a brute design, every user worldwide fetches 200 KB images and JS bundles directly from one central origin (e.g., `us-east-1`). Distant users pay 180 ms+ RTT, and origin egress costs and CPU load grow linearly with traffic.

Better means an improved step that still leaves a flaw. In a better design, a CDN is placed in front of the origin, but personalized HTML lacks `Cache-Control: private` or static assets use unversioned URLs (`/app.js`). That either leaks one logged-in user's page to another or serves stale JS during global purge propagation.

Optimal means a production-ready CDN architecture: content-hashed static URLs (`/app.8f3a2c.js`) with `max-age=31536000, immutable`, `Cache-Control: private, no-store` on personalized routes, and an Origin Shield to collapse misses. The diagram below shows the edge hit and miss paths.

:::diagram
title: The edge answers a hit
caption: If the edge has a copy, the origin sees no request. A miss goes to the origin, and then the edge stores the response.
lane: Browser | Edge Cache (PoP) | Origin Shield | Origin (S3 / App)
:::

Below is a realistic HTTP response contract for an immutable static asset served from the edge:

```http
GET /assets/hero.8f3a2c.webp HTTP/1.1
Host: cdn.example.com

HTTP/1.1 200 OK
Content-Type: image/webp
Content-Length: 204800
Cache-Control: public, max-age=31536000, immutable
X-Cache: HIT
Age: 43200
```

For personalized endpoints, the CDN behavior disables caching and forwards auth headers:

```yaml
cdn_behaviors:
  - path_pattern: "/assets/*"
    cache_policy: caching_optimized
    ttl_seconds: 31536000
    origin_shield: true
  - path_pattern: "/api/me/*"
    cache_policy: caching_disabled
    forward_headers: ["Authorization", "Cookie"]
    response_cache_control: "private, no-store"
```

Now check the capacity, latency, and egress math for a 200 KB image at 10,000 req/s:

| Metric | Assumption | Result |
| --- | --- | --- |
| Total edge traffic | 10,000 req/s for 200 KB image | 2.0 GB/s total egress to users |
| Edge hit ratio | 90% served at nearest PoP (15 ms p99) | 9,000 req/s hit at edge |
| Origin miss traffic | 10% miss rate (180 ms p99 cross-region) | 1,000 req/s reach origin |
| Origin bandwidth saved | `9,000 req/s * 200 KB` | 1.8 GB/s saved (only 200 MB/s at origin) |
| Latency improvement | Edge 15 ms vs Origin 180 ms | 165 ms saved per cache hit (12x faster) |

The trade-off has two sides. Edge caching dramatically cuts latency and origin egress cost for public bytes. However, global invalidation (`PURGE /menu.json`) takes seconds to reach every PoP worldwide, so static assets avoid relying on purges by using content-hashed filenames (`/app.8f3a2c.js`) where every deploy introduces a brand-new URL.

## Dry run

A user in Mumbai requests `GET /assets/hero.8f3a2c.webp`. Anycast DNS routes the user to the Mumbai edge PoP. On the first request, the edge has no copy (`X-Cache: MISS`), so it routes through Origin Shield to the `us-east-1` S3 origin to fetch 200 KB (180 ms), returns it to the user, and stores it on local SSD with `max-age=31536000, immutable`.

Over the next second, 9 more users in Mumbai request the same image. The edge PoP responds directly from memory/SSD with `X-Cache: HIT` and `Age: 1` in 15 ms. The origin saw only 1 out of 10 requests and saved 1,800 KB of egress. Meanwhile, if a user calls `/api/me/orders`, the CDN matches `caching_disabled` and forwards the request straight to the origin app.

## Common mistakes

- Caching personalized or authenticated HTML/JSON at the edge without `Cache-Control: private`, leaking one user's data to another.
- Counting edge hits as origin traffic; at a 90% hit ratio, the origin only sees the 10% miss traffic.
- Putting a long TTL on unversioned filenames (`/bundle.js`) and expecting a global `PURGE` to take effect in 0 ms everywhere.
- Ignoring the `Vary` header when the origin serves different bytes for `Accept-Encoding: br` vs `gzip`.

## Summary

- **Edge vs origin.** A CDN caches public copies at edge PoPs near users while keeping the origin as the source of truth.
- **Bandwidth & latency math.** For a 200 KB asset at 10,000 req/s and 90% hit rate, 1.8 GB/s of origin egress is saved and hit latency drops from 180 ms to 15 ms.
- **Private data safety.** Mark user-specific responses `Cache-Control: private, no-store` so shared edge caches never store them.
- **Content-hashed URLs.** Global purges are eventual; name static assets `/app.<hash>.js` and cache them as `immutable`.
- **Origin Shield.** A mid-tier shield collapses duplicate misses from multiple edge PoPs into a single origin fetch.

The next chapter examines how distributed databases manage consistency levels across replicas.

## Practice

1. If a 200 KB file receives 10,000 req/s and the CDN edge hit ratio is 90%, how many req/s and how much bandwidth reach the origin?

:::answer
10% misses means 1,000 req/s reach the origin. `1,000 * 200 KB = 200 MB/s` of origin egress is used, while `9,000 * 200 KB = 1.8 GB/s` is served from the edge.
:::

2. Why are content-hashed filenames (`/app.8f3a2c.js`) preferred over global CDN purges for static JS/CSS assets?

:::answer
A global purge takes seconds or minutes to propagate to every PoP worldwide, risking mixed old and new assets. Content-hashed filenames create a new URL on every build, eliminating the need to purge and making `max-age=31536000, immutable` safe.
:::

3. Which `Cache-Control` header should be set on a user-specific `/api/me/profile` response and why?

:::answer
Set `Cache-Control: private, no-store` so shared CDN edge servers never store the response and one user's private profile cannot leak to another user.
:::

4. What problem does an Origin Shield solve in a CDN architecture?

:::answer
Without an Origin Shield, if 20 separate edge PoPs miss on the same asset at once, 20 requests hit the origin. An Origin Shield acts as a shared mid-tier cache that collapses those 20 misses into 1 origin fetch.
:::

## Interview Q&A

:::qa
How do latency and origin load differ between a CDN edge hit and miss?
---
On an edge hit, the response returns from the nearest PoP in ~10–20 ms RTT and the origin receives zero traffic. On a miss, the edge must traverse to the origin region (150–200 ms+ RTT) and then caches the response according to `Cache-Control` headers for subsequent users.
:::

:::qa
What is the risk if an authenticated page is accidentally cached by a CDN?
---
It causes a severe data leak: User A's personal dashboard or session data is stored under the shared key `/dashboard` and served to User B. Prevent this by setting `Cache-Control: private, no-store` and disabling caching on authenticated routes.
:::

:::qa
What is the difference between `Cache-Control: max-age` and `s-maxage`?
---
`max-age` applies to both browsers and shared caches, while `s-maxage` overrides `max-age` only for shared caches (CDNs/proxies). This lets you cache at the CDN for 1 hour (`s-maxage=3600`) while keeping browser caching at 60 seconds (`max-age=60`).
:::

:::qa
Why is CDN invalidation not instantaneous, and what is the alternative?
---
A CDN has hundreds of PoPs globally; broadcasting and applying a purge across all of them takes seconds. For static assets, teams use content-hashed URLs (`/app.8f3a2c.js`) or `stale-while-revalidate` instead of relying on instant purges.
:::

:::qa
How can a CDN still help dynamic APIs when responses are uncacheable?
---
Even with `caching_disabled`, edge PoPs terminate TLS close to the user and maintain persistent, tuned TCP/HTTP2 connections back to the origin, saving TLS handshake round-trips and reducing tail latency.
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
