---
title: "Circuit breaker"
slug: circuit-breaker
section: system-design
description: "Closed, Open, and Half-Open state machine for fail-fast protection and safe recovery probing."
tags: ["breaker","failure","half-open"]
code: none
---

## Why it matters

When a downstream service goes down or hangs at 2-second timeouts, retrying endlessly pours fuel on the fire. Every caller thread blocks for 2 seconds, retry amplification triples downstream load, and the entire upstream service freezes. A circuit breaker acts like an automatic electrical switch: once failure or slow-call rates cross a threshold, it trips `OPEN` and fails calls locally in 0.1 ms, protecting upstream threads and giving the downstream dependency time to recover.

## Definition

A circuit breaker is a state-machine resilience pattern that monitors downstream failures and short-circuits calls once a failure threshold is breached.

It has three states: **CLOSED** (normal operation—requests flow downstream while a sliding window tracks failures and slow calls), **OPEN** (circuit tripped—all requests fail fast in `0.1 ms` with a fallback or `503` without making network calls), and **HALF_OPEN** (after `waitDurationInOpenState` expires, only a small number of probe calls such as `3` are allowed; if they succeed, the circuit returns to `CLOSED`, otherwise it trips back to `OPEN`).

Circuit breakers work alongside timeouts and bulkheads: a timeout caps how long one call can wait, a bulkhead caps concurrency, and the circuit breaker gives a failing dependency a temporary cooldown.

The requirement is clear: stop wasted timeout waits and retry storms against a broken dependency, and resume traffic safely once it recovers.

## Example

Brute means the first naive approach. In a brute design, clients retry every failed downstream call 3 times with no circuit breaker. During a 1,000 RPS outage, retries hammer the broken service with 3,000 RPS while caller threads block on 2-second timeouts until the upstream crashes.

Better means an improved step that still leaves a flaw. In a better design, a basic failure counter trips the circuit `OPEN`, but on recovery (`HALF_OPEN`) it lets all 1,000 concurrent threads probe the downstream at once. That thundering herd immediately knocks the recovering service back down.

Optimal means a sliding-window circuit breaker + cooldown timer + bounded `HALF_OPEN` probes + graceful fallback. The diagram below shows the three states and traffic flow.

:::diagram
title: Circuit breaker trips open and probes half-open
caption: In CLOSED state requests hit Payment Service. Above 50% failures it trips OPEN for 30s, then sends 3 HALF_OPEN probes before closing.
lane: Caller Service | Circuit Breaker (CLOSED / OPEN / HALF_OPEN) | Payment Gateway | Fallback or 503
:::

Below is a realistic Resilience4j-style circuit breaker configuration contract:

```yaml
circuit_breaker:
  name: payment-gateway
  sliding_window_type: count_based
  sliding_window_size: 20
  failure_rate_threshold_percent: 50
  slow_call_duration_ms: 1500
  slow_call_rate_threshold_percent: 80
  wait_duration_in_open_state_s: 30
  permitted_calls_in_half_open_state: 3
```

When the circuit is `OPEN`, the caller returns a fast-fail contract without opening a network socket:

```http
POST /checkout/pay HTTP/1.1
Host: api.example.com

HTTP/1.1 503 Service Unavailable
Retry-After: 30
X-Circuit-State: OPEN
Content-Type: application/json

{"error": "DEPENDENCY_CIRCUIT_OPEN", "service": "payment-gateway", "retryAfterSeconds": 30}
```

Now check the latency, thread saturation, and retry-storm math at 1,000 RPS when Payment Gateway hangs at 2,000 ms:

| Metric | Assumption | Result |
| --- | --- | --- |
| Normal traffic | 1,000 RPS * 50 ms latency | `50` concurrent threads used |
| Outage without breaker (3x retry) | 1,000 RPS * 3 attempts * 2,000 ms timeout | `3,000` req/s storm; needs `6,000` threads (outage!) |
| With breaker (`OPEN` in < 1s) | 20-call window trips at >= 10 failures (50%) | `0` downstream req/s during 30s cooldown |
| Fast-fail latency in `OPEN` | Local state check only | `0.1 ms` response (20,000x faster than 2s timeout) |
| `HALF_OPEN` recovery probe | After 30s, allow `3` probe requests | 3/3 pass -> `CLOSED`; any fail -> `OPEN` another 30s |

The trade-off has two sides. While the circuit is `OPEN` for 30 seconds, all requests fail fast even if the downstream recovers after 5 seconds (false-open window). Tuning `sliding_window_size` (e.g., `20`) and `wait_duration` (`15–30s`) balances avoiding premature trips on brief blips with detecting recovery promptly.

## Dry run

Suppose `payment-gateway` is configured with `sliding_window_size: 20` and `failure_rate_threshold_percent: 50`. The Payment Gateway database crashes and calls begin timing out at `1,500 ms`. Out of the first 20 calls, 12 fail (`60% >= 50%`), so the breaker transitions from `CLOSED` to `OPEN` and starts a 30-second cooldown timer.

Over the next 30 seconds, ~30,000 incoming requests see `OPEN` in local memory and return `503 DEPENDENCY_CIRCUIT_OPEN` in `0.1 ms`; `0` requests reach the Payment Gateway and caller threads stay free. After 30 seconds, the state moves to `HALF_OPEN`. The first 3 requests probe downstream; all three return `200 OK`, so the breaker transitions back to `CLOSED` and normal traffic resumes.

## Common mistakes

- Counting `4xx` client errors (`400 Bad Request`, `404 Not Found`) as circuit breaker failures; bad user input must never trip a breaker—count only `5xx` and network timeouts.
- Omitting a probe limit (`permitted_calls_in_half_open_state: 3`) in `HALF_OPEN`, allowing full traffic to flood and re-crash a recovering service.
- Setting a tiny sliding window (such as `2` calls), causing 2 random network blips to block all traffic.
- Forgetting that per-pod breakers maintain independent local state: across 20 pods, `HALF_OPEN` sends `20 * 3 = 60` probes unless coordinated at an edge gateway.

## Summary

- **Three states.** `CLOSED` monitors calls, `OPEN` fails fast in 0.1 ms, and `HALF_OPEN` sends bounded probes after cooldown.
- **Retry storm prevention.** During a 1,000 RPS outage, a breaker turns a `3,000 req/s` retry storm (`6,000` blocked threads) into `0` downstream load.
- **Count only 5xx/timeouts.** Exclude `400`/`404` client errors so bad inputs cannot trip the circuit.
- **Bounded half-open.** `permitted_calls_in_half_open_state: 3` verifies recovery without creating a thundering herd.
- **Fast-fail + fallback.** In `OPEN` state, return `503` or a cached/degraded fallback (such as cached recommendations) immediately.

The next chapter covers consensus and quorum algorithms (Raft/Paxos) that elect a single leader and maintain majority agreement in distributed clusters.

## Practice

1. If a circuit breaker has `sliding_window_size: 20` and `failure_rate_threshold_percent: 50`, what is the minimum number of failed calls needed to trip `OPEN`?

:::answer
`20 * 50% = 10` failed calls (timeouts or `5xx`) in the window will reach the 50% threshold and transition the circuit from `CLOSED` to `OPEN`.
:::

2. Why should `400 Bad Request` and `404 Not Found` responses be excluded from circuit breaker failure counts?

:::answer
`400` and `404` indicate client input errors, not a downstream service outage. Counting them would let invalid user requests trip the circuit for a healthy dependency.
:::

3. Why does `HALF_OPEN` allow only `3` trial calls instead of immediately restoring full traffic?

:::answer
If full traffic (e.g., 1,000 RPS) hits a service the instant its 30s cooldown ends and it has not fully recovered, it will immediately crash again. `3` probes test health safely before reopening the floodgates.
:::

4. At 1,000 RPS with 2,000 ms downstream timeouts and 3x retries, how many concurrent threads block without a breaker vs with an `OPEN` breaker?

:::answer
Without a breaker, `1,000 * 3 = 3,000` req/s * `2s` = `6,000` concurrent threads block. With an `OPEN` breaker, calls fail fast in `0.1 ms` and `0` threads block on downstream I/O.
:::

## Interview Q&A

:::qa
How do circuit breakers and retries with exponential backoff work together?
---
Retries handle brief transient glitches (like a single pod restart or packet drop) for one request. A circuit breaker detects sustained outages and stops both normal calls and retries from hammering the failing service. Typically retries run inside or outside the breaker with a strict cap (1–2 attempts), while the breaker protects the whole pool.
:::

:::qa
What is the difference between count-based and time-based sliding windows?
---
A count-based window evaluates the last `N` calls (e.g., 20 calls)—predictable at any traffic level, though old errors linger during low traffic. A time-based window evaluates calls in the last `T` seconds (e.g., 10s), and requires a `minimumNumberOfCalls` guard so a single failure at 1 req/10s does not trip the breaker.
:::

:::qa
Should an `OPEN` circuit always return `503`, or are there alternatives?
---
For non-critical features (recommendations, avatars, reviews), return a graceful fallback such as a stale cached value or empty list. For critical mutations (payment charges), fail fast with `503` and `Retry-After`.
:::

:::qa
Why configure `slow_call_duration_ms` in addition to failure rate?
---
Sometimes a degraded service does not return `500`s—it returns `200 OK` after `4,000 ms`. This "gray failure" still exhausts thread pools, so `slow_call_rate_threshold` trips the circuit on latency spikes too.
:::

:::qa
How do per-pod circuit breakers differ from a centralized gateway circuit breaker?
---
Per-pod breakers run in local memory with `0` extra network hops, though 20 pods trip and probe independently (`20 * 3 = 60` half-open probes). A centralized gateway or Envoy mesh shares state across fewer proxies.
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
