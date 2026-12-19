---
title: Retries and backoff
slug: retries-and-backoff
section: system-design
description: "Exponential waits 1, 2, 4, 8 sum to 15; a retry budget of 7 stops after 3 tries. Add jitter and idempotency keys to avoid retry storms."
tags: [retry, backoff, timeout]
code: none
---

## Why it matters

When a downstream service blips, thousands of clients retrying immediately at `t = 0` hit the recovering server with a synchronized thundering herd—turning a brief dip into a full outage. Exponential backoff spreads retries out over time, and a **retry budget** forces callers to fail fast instead of hanging request threads indefinitely. Under a simple lesson model—doubling base waits `1, 2, 4, 8`—four waits sum to `15` units, while a strict budget of `7` stops after `3` retries (`1 + 2 + 4 = 7`), never starting the `8`-unit wait.

## Definition

Safe retry design combines four safeguards:

- **Exponential backoff:** Doubles the wait after each failed attempt (`1 -> 2 -> 4 -> 8`, summing to `15`) so load on a struggling dependency drops exponentially.
- **Jitter:** Adds randomness (such as Full Jitter: `random(0, min(cap, base * 2^attempt))`) so callers that failed at the same millisecond do not wake up at the exact same millisecond.
- **Retry budget / deadline:** Caps total wait time (`budget = 7` allows `3` waits totaling `7`, skipping `8`) and limits retry amplification across a service fleet (often `<= 10–20%` extra requests) so retries cannot overwhelm upstream capacity.
- **Idempotency:** Retrying a non-idempotent write (`POST /payments`) without an `Idempotency-Key` can execute the side effect twice.

## Example

In an interview, walk through **brute**, **better**, and **optimal**:

- **Brute:** Retry immediately in a tight `while` loop (`0 ms` pause) with no cap on attempts. Every transient error triggers a `10x` thundering herd, saturating worker threads and keeping the downstream service down.
- **Better:** Use fixed or deterministic exponential backoff (`1, 2, 4, 8` totaling `15` units) with `max_attempts = 4`. Load spreads across time, but callers that failed together still retry in synchronized waves, and slow upstream callers can exceed their own request deadline.
- **Optimal:** Pair **exponential backoff with Full Jitter**, a **per-request deadline / retry budget** (`budget = 7` stops after `3` retries), **idempotency keys** on mutating calls, and a **client-side retry budget** that stops retrying non-critical calls if fleet-wide retry ratio exceeds `10%`.

:::diagram
title: Exponential backoff with jitter and a retry budget prevents thundering herds
caption: Callers hit a transient 503, pause with exponential backoff plus jitter, and stop once the retry budget of 7 is spent after 3 attempts instead of firing the 8-unit wait.
lane: client caller | retry budget (7) | backoff + jitter | downstream api
:::

Here is an HTTP retryable `503` response, client retry policy YAML, and retry-budget telemetry payload:

```http
HTTP/1.1 503 Service Unavailable
Retry-After: 2
Content-Type: application/json

{
  "error": "upstream_overloaded",
  "retryable": true
}
```

```yaml
retry_policy:
  base_wait_sec: 1
  multiplier: 2
  max_wait_sec: 8
  jitter: full
  total_wait_budget_sec: 7
  retryable_statuses: [429, 502, 503, 504]
  non_retryable_statuses: [400, 401, 403, 404, 422]
```

```json
{
  "request_id": "req_904",
  "idempotency_key": "idem_771a",
  "attempts": 3,
  "waits_used": [1, 2, 4],
  "budget_remaining": 0,
  "outcome": "STOPPED_AT_BUDGET"
}
```

| Metric | Assumption | Result |
| --- | --- | --- |
| Full 4-wait backoff sum | Waits `1, 2, 4, 8` (`base = 1`, `mult = 2`) | Total wait = `15` units |
| Budget-capped retries | `budget = 7`, waits `1, 2, 4` (`+8` exceeds `7`) | `3` tries, `7` used (`8` skipped) |
| Tighter budget cap | `budget = 6`, waits `1, 2` (`+4 = 7 > 6`) | `2` tries, `3` used (`4` skipped) |
| Retry storm amplification | `3` tiers each retrying `3x` (`3^3`) | `27x` load spike at database |
| Full Jitter wave spread | `1,000` failed callers, `max_wait = 8 s` | Spreads `1,000` retries across `0–8 s` |

## Dry run

Trace a caller with `budget = 7`, `wait = 1`, `used = 0`, and `tries = 0` hitting a `503 Service Unavailable` response:
- **Attempt 1 fails:** Check `used + wait = 0 + 1 <= 7` (fits). Wait `1` unit (`used = 1`, `tries = 1`, next `wait = 2`).
- **Attempt 2 fails:** Check `1 + 2 = 3 <= 7` (fits). Wait `2` units (`used = 3`, `tries = 2`, next `wait = 4`).
- **Attempt 3 fails:** Check `3 + 4 = 7 <= 7` (fits). Wait `4` units (`used = 7`, `tries = 3`, next `wait = 8`).
- **Attempt 4 fails:** Check `7 + 8 = 15 > 7` (exceeds budget). The caller stops immediately without sleeping `8` units and returns an error to its upstream caller.

If the budget had been `6`, attempt 3 would check `3 + 4 = 7 > 6` and stop at `2` tries (`used = 3`). Note that `5`xx and `429` trigger retries, whereas `400 Bad Request` or `401 Unauthorized` fail immediately without wasting budget.

## Common mistakes

- Retrying `4xx` client errors like `400 Bad Request`, `401 Unauthorized`, or `404 Not Found` that will never succeed on retry.
- Using deterministic exponential backoff (`1, 2, 4, 8`) without jitter, causing all failed clients to collide again in synchronized waves.
- Retrying at every hop in a multi-tier call chain (`API -> Service A -> Service B`), multiplying traffic by `3^3 = 27x`.
- Retrying non-idempotent `POST` mutations without an `Idempotency-Key`, risking duplicate orders or double charges.
- Confusing a single-attempt socket timeout with a total retry budget; both limits are needed to bound tail latency.

## Summary

- **Backoff math:** Doubling waits `1, 2, 4, 8` sums to `15` units, spreading load away from the initial failure.
- **Budget cap:** With a total wait budget of `7`, only `1, 2, 4` fit (`3` tries, `7` used), and the `8`-unit wait never starts.
- **Jitter matters:** Adding Full Jitter breaks synchronized retry waves across thousands of concurrent callers.
- **Retryable vs. fatal:** Retry transient `429`/`503`/`504` errors with idempotency keys, and fail fast on `400`/`401`/`404`.
- **Amplification guard:** Enforce retry budgets at each tier so cascading retries do not amplify a `1x` outage into a `27x` storm.

## Practice

1. With `base_wait = 1` and `multiplier = 2`, how many retries fit inside a total wait budget of `6` units, and how much budget is used?

:::answer
`2` tries fit (`1 + 2 = 3` units used). The third wait of `4` would bring `used` to `3 + 4 = 7`, which exceeds the budget of `6`, so the caller stops at `2` tries and `3` units used.
:::

2. Why does deterministic exponential backoff (`1 s, 2 s, 4 s`) without jitter still cause traffic spikes?

:::answer
If `1,000` callers fail at the exact same moment during a `100 ms` outage, all `1,000` sleep for exactly `1 s`, then wake up together at `t = 1 s`, then again at `t = 3 s`, creating synchronized retry waves. Jitter spreads those wake-ups randomly across the interval.
:::

3. If Service A retries `3` times, Service B retries `3` times, and Service C retries `3` times on a slow database, what is the worst-case query amplification?

:::answer
`3 × 3 × 3 = 27x` queries hitting the database for every single incoming request—which is why retries belong primarily at the edge or with strict per-request deadlines and fleet retry budgets.
:::

## Interview Q&A

:::qa
What is the difference between a per-attempt timeout and a retry budget?
---
A per-attempt timeout bounds how long a single network call may hang before aborting (for example, `500 ms`). A retry budget bounds the total time or total retry volume spent across all attempts (`1 + 2 + 4 = 7`), ensuring the caller returns within its overall SLA.
:::

:::qa
Which HTTP status codes should a client retry, and which should it never retry?
---
Retry transient failures such as `429 Too Many Requests` (honoring `Retry-After`), `502 Bad Gateway`, `503 Service Unavailable`, and `504 Gateway Timeout`. Never retry deterministic client errors like `400`, `401`, `403`, `404`, or `422`.
:::

:::qa
How does Full Jitter work in exponential backoff?
---
Instead of sleeping the full deterministic `wait = min(cap, base * 2^attempt)`, Full Jitter sleeps `random(0, wait)`. This cuts average wait time in half while maximally spreading concurrent callers across the `[0, wait]` window.
:::

:::qa
Why are idempotency keys mandatory when retrying writes?
---
A timeout means the client does not know whether the server never received the request, crashed mid-way, or succeeded just as the response was lost. Sending an `Idempotency-Key` lets the server safely deduplicate the retry without double-charging or creating duplicate records.
:::

:::qa
How do you prevent retry amplification in a deep microservice call graph?
---
Propagate a request deadline (`x-request-deadline`) down the call chain so inner services skip retries when little time remains, and enforce a fleet-wide retry budget (such as capping retries at `10%` of total traffic) or retry only at one designated layer.
:::

## Problems

Read these official references on exponential backoff, jitter, and retry budgets:

1. [AWS SDK Retries and Exponential Backoff](https://docs.aws.amazon.com/sdkref/latest/guide/feature-retry-behavior.html)
2. [AWS Builders' Library: Timeouts, Retries, and Backoff with Jitter](https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/)
3. [HTTP 503 Service Unavailable (MDN)](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/503)
4. [HTTP Retry-After Header (MDN)](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Retry-After)
5. [HTTP Semantics — Idempotent Methods (RFC 9110)](https://www.rfc-editor.org/rfc/rfc9110.html#name-idempotent-methods)
6. [DynamoDB Error Retries and Exponential Backoff](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Programming.Errors.html#Programming.Errors.RetryAndBackoff)
