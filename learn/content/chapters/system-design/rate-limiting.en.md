---
title: Rate limiting
slug: rate-limiting
section: system-design
description: "A token bucket with 5 tokens allows 5 calls and rejects 2 with HTTP 429; a leaky bucket of capacity 4 spills 3 units across bursty ticks."
tags: [rate-limit, token-bucket, leaky-bucket]
code: none
---

## Why it matters

Without rate limiting, a single noisy client or retry storm can exhaust threads, database connections, and downstream quotas for every other user. A rate limiter caps how many requests a caller can send in a time window and returns `429 Too Many Requests` (never `500`) when the cap is exceeded. In a system design interview, you must pick the right shaping algorithm—**token bucket** for controlled bursts or **leaky bucket** for smooth outbound pacing—and model the exact capacity math. Under this lesson's baseline: `5` tokens with `7` incoming calls yield `5` allowed and `2` rejected, while a capacity-`4` leaky bucket with `1`/tick drain and `3, 3, 3` arrivals spills `3` and holds `4`.

## Definition

Rate limiting enforces per-caller request budgets using two classic algorithms:

- **Token bucket:** Holds up to `capacity` tokens (`5` here) that refill at a steady rate (`R` tokens/sec). Each allowed request consumes `1` token; when tokens hit `0`, extra calls are rejected with `429`. Allows short bursts up to bucket capacity.
- **Leaky bucket:** Models a fixed-size FIFO queue of capacity `4` that drains ("leaks") at a constant rate (`1` unit/tick). Incoming bursts fill remaining room; any arrival beyond capacity spills (`429`). Smooths spiky traffic into a steady downstream rate.
- **HTTP `429` + `Retry-After`:** Explicit rejection signals clients to back off, whereas silent drops trigger aggressive client retries.

## Example

In an interview, walk through **brute**, **better**, and **optimal**:

- **Brute:** No per-caller cap, or a fixed-window counter (`INCR key`) that resets on minute boundaries. A caller can fire `5` requests at `11:59:59` and `5` more at `12:00:01`—sending `10` requests in `2` seconds (a `2x` boundary spike).
- **Better:** Use a **sliding window log** or **leaky bucket** (`capacity = 4`, `leak = 1/tick`) to smooth bursts. The leaky bucket prevents downstream spikes, though strict fixed-rate draining delays legitimate short bursts that a token bucket would permit.
- **Optimal:** Implement a **token bucket** in Redis via an atomic Lua script (`HMGET` `tokens`, `last_refill_ms`), refilling `(now - last) * rate` up to `capacity`, spending `1` token on allow, and returning `429 Too Many Requests` with `Retry-After` and `X-RateLimit-Remaining` headers on reject.

:::diagram
title: Token bucket allows 5 calls and rejects 2 with HTTP 429
caption: Seven requests arrive at a bucket holding 5 tokens. Calls 1 through 5 each spend one token and reach the backend, while calls 6 and 7 find 0 tokens and receive HTTP 429.
lane: caller requests 1-5 | token bucket (5) | backend service
lane: caller requests 6-7 | empty bucket (0) | http 429 reject
:::

Here is the HTTP `429` contract, gateway policy YAML, and Redis token-bucket state:

```http
HTTP/1.1 429 Too Many Requests
Content-Type: application/json
X-RateLimit-Limit: 5
X-RateLimit-Remaining: 0
Retry-After: 1

{
  "error": "too_many_requests",
  "algorithm": "token_bucket",
  "retry_after_sec": 1
}
```

```yaml
rate_limit_policy:
  algorithm: token_bucket
  key: "user_id"
  capacity: 5
  refill_per_sec: 1
  reject_status: 429
  include_retry_after: true
```

```json
{
  "bucket_key": "tb:user_42",
  "tokens": 0,
  "capacity": 5,
  "last_refill_ms": 1714560000120,
  "allowed_in_burst": 5,
  "rejected_in_burst": 2
}
```

| Metric | Assumption | Result |
| --- | --- | --- |
| Token bucket burst | `5` initial tokens, `7` calls, `0` refill | `5` allowed, `2` rejected (`HTTP 429`) |
| Token bucket with refill | `capacity = 5`, `refill = 1/sec`, `7` calls over `2 s` | `7` allowed (`5 + 2` refilled) |
| Leaky bucket overflow | `capacity = 4`, `leak = 1/tick`, arrivals `3, 3, 3` | `3` spilled, `4` held in bucket |
| Fixed-window boundary spike | `limit = 5/min`, `5` at `:59 s` + `5` at `:01 s` | `10` requests in `2 s` (`2x` burst) |
| Redis state per active user | `2` integers (`tokens`, `ts`) + key overhead | `~100 bytes/key` (`10M` users ≈ `1 GB`) |

## Dry run

Trace both buckets step by step. First, the **token bucket** starts with `5` tokens and receives `7` immediate calls (no refill between calls). Calls `1` to `5` decrement tokens from `5` down to `4, 3, 2, 1, 0` and are allowed (`allowed = 5`). Call `6` sees `tokens = 0` and is rejected with `429`; call `7` also sees `tokens = 0` and is rejected (`rejected = 2`). Next, trace the **leaky bucket** with `capacity = 4`, `leak = 1/tick`, starting empty (`water = 0`), receiving `3, 3, 3`:
- **Tick 1:** Leak `max(0, 0 - 1) = 0`; room = `4`; accept `3`; `water = 3`, `spilled = 0`.
- **Tick 2:** Leak `3 - 1 = 2`; room = `2`; accept `2` of `3`; `water = 4`, `spilled = 1`.
- **Tick 3:** Leak `4 - 1 = 3`; room = `1`; accept `1` of `3`; `water = 4`, `spilled = 1 + 2 = 3`.

Final leaky-bucket state: `3` spilled, `4` held.

## Common mistakes

- Returning `500 Internal Server Error` instead of `429 Too Many Requests` when a caller hits their quota, causing clients to retry aggressively.
- Omitting `Retry-After` on `429` responses, leaving well-behaved clients guessing when to retry.
- Using a naive fixed-window counter without accounting for the `2x` burst across minute boundaries.
- Confusing token bucket (permits bursts up to `capacity`) with leaky bucket (enforces a smooth constant outflow).
- Dropping packets silently instead of sending `429`, which makes debugging impossible for API consumers.

## Summary

- **Token bucket:** Starts with `5` tokens; `7` burst calls spend `5` tokens (`allowed = 5`) and reject `2` with `HTTP 429`.
- **Leaky bucket:** With `capacity = 4`, `leak = 1/tick`, and arrivals `3, 3, 3`, the bucket spills `3` units and ends holding `4`.
- **Burst vs. smooth:** Token buckets permit bounded bursts up to capacity; leaky buckets smooth bursts into a steady drain rate.
- **Proper signaling:** Always reject excess calls with `429 Too Many Requests` and a `Retry-After` header, never `500` or silent drops.
- **Fixed-window flaw:** Avoid naive fixed windows on burst-sensitive endpoints because boundary traffic can double the intended rate.

## Practice

1. A token bucket has `capacity = 5`, starts full, and refills at `1` token/sec. If `7` calls arrive in `0` seconds, how many are allowed and rejected? What if `7` calls arrive spread across `2` full seconds?

:::answer
In `0` seconds (no refill), `5` calls are allowed and `2` are rejected with `429`. Spread across `2` full seconds, `2` additional tokens refill, so all `7` calls are allowed.
:::

2. A leaky bucket has `capacity = 4`, `water = 0`, and leaks `1` unit per tick. If arrivals are `4, 2, 2`, how many units spill and how much water remains?

:::answer
Tick 1: `0 -> 0`, takes `4` (`water = 4`, `spilled = 0`). Tick 2: leaks to `3`, room `1`, takes `1` of `2` (`water = 4`, `spilled = 1`). Tick 3: leaks to `3`, room `1`, takes `1` of `2` (`water = 4`, `spilled = 2`). Total spilled = `2`, remaining water = `4`.
:::

3. Why should a rate limiter return `429` instead of `500`?

:::answer
`500` signals a server-side crash, which triggers automatic client retries and masks the quota limit. `429 Too Many Requests` (paired with `Retry-After`) tells the client explicitly to slow down.
:::

## Interview Q&A

:::qa
What is the key behavioral difference between a token bucket and a leaky bucket?
---
A token bucket allows short bursts up to `capacity` as long as tokens are available, making it ideal for user-facing APIs. A leaky bucket enforces a constant outflow rate regardless of input spikes, making it ideal for protecting fragile downstream workers or smoothing network traffic.
:::

:::qa
Why does a fixed-window counter allow `2x` traffic at window boundaries?
---
If a limit is `5` requests per minute, a caller can send `5` requests at `12:00:59` and another `5` requests at `12:01:01` when the counter resets. Both windows stay at `5`, but the backend receives `10` requests in `2` seconds. Sliding-window or token-bucket algorithms eliminate this edge spike.
:::

:::qa
How do you implement a token bucket in Redis without storing a background timer per user?
---
Store only `tokens` and `last_refill_ms` in a Redis hash. On each request, a Lua script computes `elapsed = now - last_refill_ms`, adds `elapsed * refill_rate` capped at `capacity`, checks if `tokens >= 1`, and updates both fields atomically—zero background timers required.
:::

:::qa
What HTTP headers should accompany a rate-limited response?
---
Return status `429 Too Many Requests`, `Retry-After` (seconds until the next token is available), `X-RateLimit-Limit` (bucket capacity), and `X-RateLimit-Remaining` (`0`). These let SDKs back off cleanly without guessing.
:::

:::qa
How much memory does a distributed token bucket need for 10 million active users?
---
Each key stores two numbers (`tokens` and `last_refill_ms`) plus Redis key/hash overhead, roughly `100` bytes per active user. For `10 million` active users, that is about `1 GB` of RAM, easily fitting on a single small Redis shard or cluster.
:::

## Problems

Read these official references on rate-limiting algorithms, Redis atomicity, and HTTP `429` semantics:

1. [Redis Rate Limiting](https://redis.io/glossary/rate-limiting/)
2. [Redis Lua Scripting](https://redis.io/docs/latest/develop/interact/programmability/eval-intro/)
3. [AWS API Gateway Throttling](https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-request-throttling.html)
4. [HTTP 429 Too Many Requests (MDN)](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/429)
5. [HTTP Retry-After (MDN)](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Retry-After)
6. [HTTP Semantics (RFC 9110)](https://www.rfc-editor.org/rfc/rfc9110.html)
