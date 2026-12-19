---
title: Rate limiter design
slug: rate-limiter-design
section: system-design
description: Four machines with a local cap of 10 let a hopping caller reach 40, while one shared Redis counter holds the cap at 10.
tags: [rate-limit, placement, redis]
code: none
---

## Why it matters

A rate limit of `10` requests per minute is meaningless if a caller can hop across four stateless nodes that each count in local memory. In a system design interview, the algorithm (token bucket or sliding window) is only half the answer; the other half is **where the counter lives** and **what happens when the counter store fails**. Under a simple lesson model—four machines each enforcing a local cap of `10`—a round-robin caller collects `4 × 10 = 40` requests, whereas one shared counter holds the true cap at `10`.

## Definition

Rate limiter placement decides which tier enforces the limit and where state is stored:

- **Local in-memory counter:** Each application or gateway instance keeps a private map of `caller_id -> count`. Fast (`0` network hops), but `N` instances multiply the effective cap by `N` (`4 × 10 = 40`) unless sticky routing pins each caller to one node.
- **Shared distributed counter:** Every gateway or API node reads and atomically increments a single central store (typically Redis) keyed by `caller_id` (user ID, API key, or tenant ID). All nodes see the exact same `10`-request cap.
- **Fail-closed vs. fail-open:** When the shared Redis store is unreachable, **fail-closed** rejects requests (`503` or `429`) to protect downstream services, while **fail-open** bypasses the limit so legitimate traffic stays online.

## Example

In an interview, walk through **brute**, **better**, and **optimal**:

- **Brute:** Put an in-memory counter inside each of the `4` application servers with `limit = 10`. A caller behind a round-robin load balancer hits all `4` servers and receives `40` allowed requests instead of `10`, and moving the same local counter to `4` gateway instances repeats the exact same `40`-request bug.
- **Better:** Use sticky sessions at the load balancer so one `caller_id` always lands on the same node. This keeps local counting close to `10`, but autoscaling, node restarts, or uneven key distribution still break the cap or overload individual nodes.
- **Optimal:** Place the rate-limit check at the **API gateway** backed by a **shared Redis cluster** running atomic Lua scripts (or `INCR` + `EXPIRE`), returning standard `429 Too Many Requests` and `Retry-After` headers, with an explicit **fail-open** or **fail-closed** fallback policy per route sensitivity.

:::diagram
title: Shared counter at the gateway stops a hopping caller at 10
caption: Four gateway nodes all query one shared Redis counter keyed by caller_id. A caller hopping across nodes hits the exact same tally and is rejected after 10 requests.
lane: hopping caller | api gateway nodes | shared redis counter | backend service
:::

Here is the HTTP `429` contract, gateway rate-limit configuration, and atomic Redis key pattern:

```http
HTTP/1.1 429 Too Many Requests
Content-Type: application/json
X-RateLimit-Limit: 10
X-RateLimit-Remaining: 0
Retry-After: 42

{
  "error": "rate_limit_exceeded",
  "message": "Caller exceeded 10 requests per 60s window."
}
```

```yaml
rate_limiter:
  tier: api-gateway
  key_by: caller_id
  limit: 10
  window_sec: 60
  store:
    type: redis-cluster
    timeout_ms: 5
    failure_mode: fail_open # use fail_closed for login/payment endpoints
```

```json
{
  "redis_key": "rl:caller_882:1714560000",
  "ttl_sec": 60,
  "current_count": 10,
  "decision": "ALLOW_LAST"
}
```

| Metric | Assumption | Result |
| --- | --- | --- |
| Local counters across 4 nodes | `4` machines × local cap `10` | Caller gets `40` requests (`4x` leak) |
| Shared Redis counter | `1` atomic key per `caller_id`, cap `10` | Caller stops at `10` requests |
| Redis check overhead | `1` Lua `EVAL` round-trip in-AZ | `~0.5–1.5 ms` added to p99 |
| Redis outage (fail-open) | `5 ms` timeout triggers local fallback | `0%` dropped valid traffic, cap relaxed |
| Redis outage (fail-closed) | `5 ms` timeout rejects request | `100%` protected origin, `503` to callers |

## Dry run

Trace a caller (`caller_882`) sending `12` requests in one minute across `4` API gateway instances behind a round-robin load balancer. With local counters, requests `1–4` land on nodes 1–4 (each counter becomes `1`), and the caller only hits `10` on node 1 at request `37`—allowing `40` total requests before all four nodes reject. Now switch to a shared Redis counter `rl:caller_882:<window>` with `limit = 10`. Request 1 hits gateway node 1, which runs the atomic Redis check (`count = 1 <= 10`) and forwards the request. Request 2 hits gateway node 2, which queries the same Redis key (`count = 2 <= 10`) and forwards it. On request 10 (on node 2), Redis returns `count = 10`, `X-RateLimit-Remaining: 0`, and allows it. On request 11 (on node 3), Redis sees `count > 10`, so node 3 immediately returns `429 Too Many Requests` with `Retry-After` without touching the backend service.

## Common mistakes

- Treating `40` as an unexplained traffic spike when it is actually `4` machines each enforcing a local cap of `10`.
- Moving the rate limiter from app servers to `4` API gateway instances while keeping the counter in local memory—still allowing `40` requests.
- Keying the counter on `machine_id` or an ephemeral client IP behind NAT instead of `caller_id` or `api_key`.
- Ignoring Redis timeouts or outages instead of explicitly choosing `fail_open` vs. `fail_closed` per endpoint.
- Performing a non-atomic `GET` followed by `INCR` in Redis, creating a race condition where concurrent requests slip past the cap.

## Summary

- **Local leak:** Four stateless machines with private caps of `10` let a round-robin caller reach `40` requests.
- **Shared state:** One central Redis counter keyed by `caller_id` enforces the true cap of `10` across every node.
- **Gateway placement:** Terminating rate limits at the gateway protects downstream services, provided all gateway replicas share the same counter store.
- **Atomic updates:** Use a Redis Lua script or atomic `INCR` + `EXPIRE` so concurrent requests cannot race past the limit.
- **Failure mode:** Explicitly choose **fail-closed** (protect sensitive endpoints like login) or **fail-open** (preserve availability) when the shared store times out.

## Practice

1. If `4` gateway instances each store a local cap of `5` in memory, how many requests can a round-robin caller make before being blocked everywhere?

:::answer
`20` requests (`4` instances × `5` local cap each). Moving the code to the gateway does not fix the leak as long as each instance counts locally.
:::

2. Why is `GET` followed by `SET` in Redis unsafe for a distributed rate limiter?

:::answer
Two concurrent requests from the same caller can both read `count = 9` at the same time, both pass the `< 10` check, and both write `10`—letting `11` or more requests through. An atomic Redis Lua script or `INCR` avoids this race.
:::

3. When would you choose `fail_closed` instead of `fail_open` if Redis becomes unreachable?

:::answer
Choose `fail_closed` on security-critical or expensive endpoints—such as password login, OTP verification, or LLM inference—where unthrottled traffic could enable credential stuffing or bankrupt downstream resources.
:::

## Interview Q&A

:::qa
Why does a local in-memory rate limiter fail in a horizontally scaled service?
---
Each node tracks only the requests it personally receives. With `4` nodes and a local cap of `10`, a caller distributed across all `4` nodes gets `4 × 10 = 40` requests. Without a shared counter, the effective limit scales linearly with instance count.
:::

:::qa
Does moving the rate limiter to the API gateway automatically solve the problem?
---
Only if all gateway replicas share a central counter store like Redis. Four gateway replicas with local in-memory counters still allow `40` requests, just at the edge instead of the app tier.
:::

:::qa
How do you avoid race conditions when updating a shared Redis counter?
---
Execute the read, increment, and TTL assignment inside a single atomic Redis Lua script (`EVAL`) or use `INCR` with `EXPIRE`. Redis executes each Lua script atomically on its single-threaded event loop, preventing concurrent requests from reading stale counts.
:::

:::qa
What happens to latency when every API request checks Redis?
---
A co-located in-AZ Redis call adds roughly `0.5–1.5 ms` to request latency. To reduce network round-trips further under extreme scale, gateways can batch or sync local token allowances periodically (trading strict precision for lower Redis load).
:::

:::qa
How should a rate limiter behave when the Redis cluster is down?
---
You must choose between `fail_open` (allow requests through, optionally falling back to a generous local emergency cap) and `fail_closed` (reject with `503`/`429`). Most public read APIs fail open to avoid self-inflicted outages, while auth and billing endpoints often fail closed.
:::

## Problems

Read these official references on distributed rate limiting, Redis atomicity, and HTTP `429` headers:

1. [Redis Rate Limiting Pattern](https://redis.io/glossary/rate-limiting/)
2. [Redis Lua Scripting](https://redis.io/docs/latest/develop/interact/programmability/eval-intro/)
3. [AWS API Gateway Throttling](https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-request-throttling.html)
4. [HTTP 429 Too Many Requests (MDN)](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/429)
5. [HTTP Retry-After Header (MDN)](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Retry-After)
6. [HTTP Semantics (RFC 9110)](https://www.rfc-editor.org/rfc/rfc9110.html)
