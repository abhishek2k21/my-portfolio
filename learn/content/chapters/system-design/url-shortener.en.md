---
title: URL shortener
slug: url-shortener
section: system-design
description: "100M short links require at least 5 base-62 characters (916M space > 100M); redirects hit Redis in 1 hop or fall back to the database in 2 hops."
tags: [url, redirect, base62]
code: none
---

## Why it matters

A URL shortener is one of the cleanest system design interviews because the API is tiny (`POST /links` and `GET /{code}`), yet it tests key-space math, read-heavy caching, collision handling, and write isolation. Under this lesson's baseline—`100,000,000` short links using a `62`-character alphabet (`0-9`, `a-z`, `A-Z`)—`4` characters give only `14.78M` codes (too small), so you need a minimum code length of `5` (`62^5 = 916,132,832` codes). On the redirect path, a cache hit resolves in `1` internal hop, whereas a cache miss takes `2` internal hops (cache + database) before returning `302 Found`.

## Definition

A URL shortener maps a short, URL-safe token to a long destination URL:

- **Base-62 key space:** Uses `62` characters (`0-9`, `a-z`, `A-Z`). With length `L`, total combinations equal `62^L`. For `100M` links (`100,000,000`), `62^4 = 14,776,336 < 100M`, while `62^5 = 916,132,832 > 100M`, so `L = 5` suffices (and `L = 4` fits `10M`).
- **Random vs. sequential codes:** Sequential IDs encoded in Base-62 never collide, but anyone can guess the next link (`aB001 -> aB002`) and infer your link volume. Random codes hide growth and prevent enumeration, at the cost of a `UNIQUE` check / retry on collision.
- **Redirect hops & async analytics:** Keep `code -> long_url` minimal and read-optimized (`1` hop on Redis hit, `2` on DB fallback). Never synchronously `UPDATE` click counts on the redirect row; emit click events asynchronously to a queue/stream.

## Example

In an interview, walk through **brute**, **better**, and **optimal**:

- **Brute:** Auto-increment a single database `BIGINT` ID, encode it in Base-62, hit PostgreSQL on every `GET /{code}`, and run `UPDATE links SET clicks = clicks + 1` synchronously during the redirect. Predictable codes leak business metrics, every viral link hammers the primary DB, and click writes create row-lock contention on the read path.
- **Better:** Generate random `5`-character Base-62 codes (`62^5 ≈ 916M` space) with a `UNIQUE` index on `code`, retry on conflict, and place a Redis cache in front of PostgreSQL. Redirect hits drop to `1` hop (`~1–2 ms`), while analytics still shouldn't block the `302` response.
- **Optimal:** Pre-allocate non-overlapping ID ranges (or use a Key Generation Service / random `5–7` char codes with `UNIQUE` constraint), cache hot `code -> long_url` mappings in Redis (`1` hop on hit, `2` on miss), return `302 Found` with `Location` (or `301` when CDN caching is desired), and publish click events asynchronously to Kafka/SQS for offline aggregation.

:::diagram
title: Redirect hits Redis in 1 hop or falls back to the database in 2 hops
caption: Client requests GET /{code}. The redirect service checks Redis first (1 hop on hit) and queries PostgreSQL only on a miss (2 hops), returning HTTP 302 Location while emitting clicks asynchronously.
lane: client | redirect api | redis cache (1 hop)
lane: redirect api | postgres store (2 hops)
:::

Here is the HTTP create/redirect contract, relational schema, and Redis cache entry:

```http
POST /v1/links HTTP/1.1
Host: sho.rt
Content-Type: application/json

{ "long_url": "https://example.com/courses/system-design/url-shortener" }
```

```http
HTTP/1.1 302 Found
Location: https://example.com/courses/system-design/url-shortener
Cache-Control: private, max-age=60
```

```sql illustrative
CREATE TABLE short_links (
  code        VARCHAR(12) PRIMARY KEY,
  long_url    TEXT NOT NULL,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);
-- Keep click_counts in a separate async analytics pipeline, not on this row
```

| Metric | Assumption | Result |
| --- | --- | --- |
| Base-62 length `L = 4` | `62^4` combinations | `14,776,336` codes (`< 100M`, fits `10M`) |
| Base-62 length `L = 5` | `62^5` combinations for `100M` need | `916,132,832` codes (`~9.16x` headroom) |
| Storage for `100M` links | `~500 bytes` per row (`code + url + index`) | `~50 GB` raw data |
| Cache hit redirect | `80–90%` hot links in Redis | `1` internal hop (`~1–2 ms` + `302`) |
| Cache miss redirect | Cold link not in Redis | `2` internal hops (Redis + DB, `~10–20 ms`) |

## Dry run

Trace both link creation and redirection for `100M` target links. First, capacity sizing computes powers of `62`: `62^1 = 62`, `62^2 = 3,844`, `62^3 = 238,328`, `62^4 = 14,776,336` (still `< 100,000,000`), and `62^5 = 916,132,832` (`>= 100,000,000`), so the service selects length `5` (say `k9P2x`). On `POST /v1/links`, the API inserts `(code='k9P2x', long_url='...')` into `short_links` and warms Redis (`SET url:k9P2x ... EX 86400`). Later, a user clicks `GET /k9P2x`. The Redirect API checks Redis (`1` hop): on a **cache hit**, it immediately returns `302 Found` with `Location: https://...` without touching PostgreSQL. On a **cache miss**, it queries PostgreSQL (`2`nd hop), populates Redis for subsequent clicks, emits an async click event to a queue, and returns `302 Found`. (The client's follow-up request to the destination URL is an external hop outside our service.)

## Common mistakes

- Picking length `4` (`14.78M` codes) for a `100M`-link requirement instead of computing `62^5 = 916.13M`.
- Adding a synchronous `clicks = clicks + 1` `UPDATE` on the `short_links` table during `GET /{code}`, turning every read into a database write lock.
- Exposing a sequential auto-increment counter in Base-62 on public links, letting competitors scrape your traffic and guess future URLs.
- Returning `301 Moved Permanently` when you still want server-side click tracking (`301` gets cached aggressively by browsers, bypassing your redirect server on repeat clicks).
- Counting the client's final request to the destination website as an internal service hop; internal hops are `1` (cache) and `2` (cache + DB).

## Summary

- **Key-space math:** With `62` characters, `100M` links require length `5` (`62^5 = 916,132,832 > 100M`), whereas `10M` links fit in length `4` (`14.78M`).
- **Random vs. sequential:** Random codes prevent enumeration at the cost of rare collision retries; sequential counters are collision-free but guessable.
- **Redirect hops:** A cache hit takes `1` internal hop (Redis), and a cache miss takes `2` internal hops (Redis + database).
- **301 vs. 302:** Use `302 Found` when you need to observe clicks on the server; use `301` only when browser/CDN caching outweighs analytics.
- **Async analytics:** Keep `short_links` minimal (`code`, `long_url`) and ship click events asynchronously so reads never wait on write locks.

## Practice

1. If a company needs only `10,000,000` short URLs, what is the minimum Base-62 code length, and why does `5` not apply?

:::answer
Length `4` is sufficient because `62^4 = 14,776,336 > 10,000,000`. Length `5` (`916M`) is only needed when the requirement exceeds `14.78M`, such as `100,000,000`.
:::

2. Why should you avoid `UPDATE short_links SET clicks = clicks + 1` inside the `GET /{code}` handler?

:::answer
A viral short link can receive thousands of clicks per second. Updating a single row synchronously on every redirect creates heavy database row-lock contention and turns a `1`-hop cache read into a slow database write. Emit click events asynchronously to a queue instead.
:::

3. How does `301 Moved Permanently` affect server-side click analytics compared to `302 Found`?

:::answer
Browsers and CDNs cache `301 Moved Permanently` aggressively and redirect repeat clicks locally without contacting your server—causing your analytics to undercount clicks. `302 Found` (with controlled `Cache-Control`) keeps requests hitting your redirect tier.
:::

## Interview Q&A

:::qa
How do you calculate the minimum short code length for 100 million URLs?
---
Using a Base-62 alphabet (`0-9`, `a-z`, `A-Z`), multiply `62` repeatedly until `62^L >= 100,000,000`. `62^4 = 14,776,336` is too small, while `62^5 = 916,132,832` exceeds `100M` with `~9x` headroom—so length `5` is the minimum.
:::

:::qa
Should you use random codes or an auto-incrementing counter?
---
For public links, use random codes (or a pre-generated Key Generation Service) so outsiders cannot guess the next URL or estimate daily link creation. Sequential Base-62 counters are fine for internal admin links where enumeration is not a concern.
:::

:::qa
How do you handle collisions when generating random 5-character codes?
---
Enforce a `PRIMARY KEY` or `UNIQUE` constraint on `code` in the database. If an `INSERT` fails with a unique-violation error (`23505` in PostgreSQL), generate a new random code and retry—which is rare while the `916M` space is sparsely populated.
:::

:::qa
Why is a cache hit 1 hop while a miss is 2 hops?
---
On a cache hit, the Redirect API queries Redis (`1`st hop) and immediately returns `302 Found` with the `Location` header. On a cache miss, it checks Redis (`1`st hop), falls back to PostgreSQL (`2`nd hop), warms Redis, and then returns `302 Found`.
:::

:::qa
How do you scale click analytics without slowing down redirects?
---
Keep the `short_links` table strictly `(code, long_url, created_at)` and publish a lightweight `{code, timestamp, referrer}` event to Kafka or SQS asynchronously (or batch in memory), letting background consumers aggregate counts into an analytics store.
:::

## Problems

Read these official references on HTTP redirects, Redis caching, and PostgreSQL unique constraints:

1. [HTTP 302 Found (MDN)](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/302)
2. [HTTP 301 Moved Permanently (MDN)](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/301)
3. [HTTP Semantics — Redirection 3xx (RFC 9110)](https://www.rfc-editor.org/rfc/rfc9110.html#name-redirection-3xx)
4. [PostgreSQL Unique Constraints](https://www.postgresql.org/docs/current/ddl-constraints.html#DDL-CONSTRAINTS-UNIQUE-CONSTRAINTS)
5. [Redis Caching Patterns](https://redis.io/docs/latest/develop/use/client-side-caching/)
6. [DynamoDB Key Design](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/bp-partition-key-design.html)
