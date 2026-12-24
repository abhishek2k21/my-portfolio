---
title: "Rate limiter"
slug: rate-limiter-design
section: system-design-cases
description: "One atomic check in a shared store. Ten million keys at 64 bytes are 640000000 bytes."
tags: ["rate-limiter","redis","token"]
code: none
---

## Why it matters

A rate limit stored inside a single API server's local memory breaks the moment you run two servers behind a load balancer. Each instance counts only the requests it sees, allowing a client to spend their full quota on every machine in the fleet.

A real distributed rate limiter needs one shared decision per key across all API servers, and that decision must be atomic. If two concurrent requests both read "1 token remaining" and then separately write `0`, both calls slip through on a single token.

## Requirements

The limiter must allow a request when the caller has remaining budget and reject it with HTTP `429 Too Many Requests` when the bucket is empty—never returning a `500` error for normal throttling. The same quota must apply regardless of which API server receives the request.

Returning standard rate-limit headers (such as `Retry-After` and `X-RateLimit-Remaining`) helps well-behaved clients back off cleanly. Admin dashboards, dynamic rule-editing UIs, and billing tier management are out of scope so we can focus on the hot request path and atomic enforcement.

## Estimates

Assume 10 million active keys (for example, user IDs or API keys), each consuming roughly 64 bytes of state for the key string, current token count, and last-refill timestamp. That totals 640,000,000 bytes—about 640 MB before data-structure overhead—which fits comfortably in a single memory-optimized Redis node or a small sharded cluster.

| Assumption | Value |
| --- | --- |
| Keys | 10000000 |
| Bytes per key | 64 |
| State bytes | 640000000 |
| Bucket size | 10 tokens |
| Refill | 1 token each second |

Using a token bucket with a capacity of 10 tokens and a refill rate of 1 token per second, a caller who sits at `0` for 3 seconds regains 3 tokens, and idle callers never accumulate more than 10. Note that multiplying keys by bytes sizes memory; to size Redis CPU and network bandwidth, you separately estimate peak requests per second across all API servers.

## High-level design

API servers remain completely stateless across the entire fleet. Before executing a protected handler, the API gateway or middleware sends the caller's rate-limit key to a shared in-memory token store (such as a Redis cluster) and waits for an allow-or-reject decision.

:::diagram
title: Every API server asks one limiter
caption: The API servers do not keep their own counters. Each request asks the shared store to spend one token for that user. An empty bucket returns 429.
lane: API server | user key | shared token store
lane: empty bucket | 429 | client
:::

If the store grants a token, the request proceeds normally to the downstream backend handler; if the bucket is empty, the API immediately returns `429 Too Many Requests` to the client without touching the database.

## Deep dive

For each caller key, store the remaining token count and the `last_refill_ts` together in a single hash or value. On every request, the limiter must read both fields, compute elapsed seconds since `last_refill_ts`, add `elapsed * refill_rate` capped at `10`, and decrement by `1` only if at least one token is available.

Running that sequence as a `GET` from the API server followed by a `SET` creates a classic race condition: two API servers handling simultaneous requests can both read `1` token left, both compute `0`, and both allow the call. Executing the entire refill-and-spend logic inside a single atomic Redis Lua script (or single-threaded atomic command) eliminates the race completely because Redis executes Lua scripts sequentially without interleaving. Returning `X-RateLimit-Remaining` and `Retry-After` headers on `429` responses lets well-behaved clients back off cleanly instead of hammering the gateway.

You must also decide up front how the limiter behaves if the shared store is unreachable. Failing open (allowing requests when Redis is down) preserves availability for legitimate users during a cache outage, while failing closed (returning `429` or `503`) protects fragile downstream databases from an unthrottled flood. This design fails closed because protecting the origin is the limiter's primary job. Avoid falling back to local per-process counters during an outage, as they drift across instances and create unpredictable behavior.

## Trade-offs

Centralizing state in a shared Redis store guarantees accurate global counts across all API servers, at the cost of adding one network round trip (typically 0.5–2 ms) to every incoming request and making Redis availability critical. Keeping counters in local process memory avoids that network hop, but multiplies the effective rate limit by the number of API instances.

Failing closed protects backend services from overload whenever the limiter store is degraded, at the cost of blocking legitimate traffic during a Redis outage. Failing open keeps the API serving normally during a store failure, but leaves downstream services exposed to bursts or abuse.

Finally, choosing a coarser key—such as rate-limiting by client IP instead of authenticated `user_id`—reduces state memory and protects unauthenticated endpoints, but unfairly throttles thousands of legitimate users sharing a corporate NAT or mobile carrier gateway.

## Summary

- Per-process rate-limit counters break as soon as traffic spans two or more API servers; state must live in a shared store.
- 10 million keys at 64 bytes each equals 640 MB of raw state, easily fitting in memory.
- A token bucket of size 10 refilling at 1 token/sec bounds bursts while smoothing steady traffic.
- Execute the refill, cap, and decrement in one atomic Lua script or single-threaded command—never a separate `GET` then `SET`.
- Explicitly choose fail-closed (to protect backends) or fail-open (to prioritize availability) when the limiter store is unreachable.

## Practice

1. How much memory do 10,000,000 rate-limiter keys require at 64 bytes per key?

:::answer
640,000,000 bytes (about 640 MB) of raw key-value state before Redis data-structure overhead.
:::

2. Why does a `GET` followed by a `SET` from the API server fail under concurrency?

:::answer
Two API servers can simultaneously read `1` remaining token and both write `0`, allowing two requests through on a single token.
:::

3. How does this design behave when the shared token store is unreachable, and why?

:::answer
It fails closed by returning `429` rather than bypassing the limit, prioritizing protection of downstream services over serving unthrottled bursts.
:::

## Interview Q&A

:::qa
Why not keep rate-limit counters in each API server's local memory?
---
Each API process has isolated memory, so a client whose requests round-robin across N servers receives N times the intended quota.
:::

:::qa
Which exact steps of the token bucket check must be atomic?
---
Reading the current tokens and timestamp, computing the elapsed refill capped at 10, checking `tokens >= 1`, and decrementing by 1 must all execute as one atomic unit (e.g., a Redis Lua script).
:::

:::qa
What fields are stored in the 64 bytes per key?
---
The key identifier, the remaining token count (or float), and the timestamp of the last refill. Actual memory usage varies slightly with Redis encoding and key length.
:::

:::qa
Why cap the token bucket at 10 tokens?
---
Without a cap, an idle user could accumulate thousands of tokens over hours and unleash a massive burst that overwhelms the backend all at once.
:::

:::qa
When would a production system choose to fail open instead of fail closed?
---
When the rate limiter is a secondary abuse-prevention control and blocking all legitimate users during a Redis outage would be worse than briefly allowing unthrottled traffic.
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
