---
title: Observability
slug: observability
section: system-design
description: A 0.1 percent error budget on one million calls is 1,000 failures, requiring 999,000 calls to pass for a 99.9 percent SLO.
tags: [logs, metrics, slo]
code: none
---

## Why it matters

Without telemetry signals, engineers restart services in the dark with no idea which call failed or why. In production, a single error log line should never wake an engineer; a burning error budget should. An interviewer expects you to distinguish logs, metrics, traces, and SLOs clearly. In this lesson, a `0.1%` error budget on `1,000,000` requests equals `1,000` allowed failures, meaning `999,000` calls must succeed.

## Definition

Observability rests on three core signals: a **Log** is a timestamped event record (what one call did, tagged with a `trace_id`), a **Metric** is a numeric counter or latency gauge tracked over time, and a **Trace** connects all service hops (spans) for a single request to pinpoint which hop was slow.

An **SLI** (Service Level Indicator) is the ratio you measure (such as request success rate or p99 latency), an **SLO** (Service Level Objective) is the target promise (`99.9%` success), and the **Error Budget** is the allowed failure margin (`0.1%` = `1/1000`). Alerts should page only when the error budget is burning rapidly, not on every isolated error line or noisy dashboard chart. Keeping logs, metrics, traces, and SLOs distinct ensures you know which signal wakes a human and which signals help debug the root cause.

| | Log | Metric | Trace | SLO |
| --- | --- | --- | --- | --- |
| What it is | One event record | Numeric time-series | Hops (spans) of one request | Failure budget promise |
| Question | What failed in this call? | What is the rate and burn? | Which hop is slow? | Is our promise breaking? |
| Alert rule | Never page per log line | Page on budget burn | Clue, not an alert | Fast budget burn -> page |

## Example

Brute is paging the on-call engineer on every `ERROR` log line: across `1,000,000` calls, transient errors happen daily, causing alert fatigue and hiding real outages.

Better is building 50 metric dashboards and tracing 100% of requests with no SLO or error budget: trace storage costs explode and engineers still cannot tell which chart warrants a page.

Optimal combines structured JSON logs (carrying `trace_id`), a `99.9%` SLO (`1,000` error budget / `999,000` good calls per `1,000,000` requests), burn-rate alerts, and sampled distributed traces (`5%` baseline plus error-triggered).

:::diagram
title: Signals to error-budget alert
caption: Structured logs, metrics, and traces capture request behavior, while only SLO error-budget burn wakes the on-call engineer.
lane: request (trace_id) | metrics & logs | SLO error budget | on-call page
:::

The SLO and error-budget alerting policy in YAML:

```yaml
observability_policy:
  service: checkout-api
  slo_target_percent: 99.9
  window_requests: 1000000
  error_budget_failures: 1000
  good_calls_floor: 999000
  trace_sampling_rate: 0.05
  alert_rule:
    name: FastBudgetBurn
    trigger: "burn_rate > 14.4x over 1h"
```

A structured JSON log event emitted when a request fails:

```json
{
  "ts": "2026-04-01T11:22:05Z",
  "level": "ERROR",
  "service": "checkout-api",
  "trace_id": "tr_991a",
  "span_id": "sp_db_04",
  "status": 500,
  "latency_ms": 420,
  "msg": "payment_gateway_timeout"
}
```

| Metric | Assumption | Result |
| --- | --- | --- |
| Error budget (1M calls) | `1,000,000 × 0.1%` (`1/1000`) | `1,000` allowed failures |
| Good calls floor | `1,000,000 - 1,000` | `999,000` required passes (`99.9%`) |
| Scaled window (100K calls) | `100,000 × 0.1%` | `100` allowed failures |
| Trace storage (5% sample) | `1,000,000 × 5%` | `50,000` traces stored |
| Alert threshold | Error burn exceeds fast threshold | Wakes on-call (no log-line spam) |

## Dry run

Suppose `checkout-api` runs under a `99.9%` SLO over a `1,000,000`-request window, giving an error budget of `1,000` failures and a good-calls floor of `999,000`. During one hour, a slow downstream payment gateway causes `500` errors (burning `50%` of the budget). The burn-rate alert pages the on-call engineer. The engineer first confirms the 5xx spike and p99 latency jump in metrics, filters structured logs to find `trace_id: tr_991a`, and opens the distributed trace to see that span `sp_db_04` took `420 ms` — pinpointing the bottleneck without reading a million log lines.

## Common mistakes

- Paging on every error log line, burying real budget-burning outages inside noise.
- Calling `1,000` and `999,000` a live company error rate; they are the arithmetic of a `0.1%` SLO.
- Lumping logs, metrics, traces, and SLOs together under "monitoring" without separating their roles.
- Storing 100% of distributed traces without sampling, inflating telemetry storage costs.
- Confusing SLI (the measured ratio) with SLO (the promised target).

## Summary

- **Logs.** Structured events (with `trace_id`) capture per-call failure details, but should not trigger pages directly.
- **Metrics.** Time-series counts (`1,000` failures) track error rates and budget burn.
- **Traces.** Request hops (spans) show which downstream dependency caused latency or failure.
- **SLO & Budget.** Under a `99.9%` SLO on `1,000,000` calls, `1,000` failures are budgeted and `999,000` calls must pass.
- **Actionable paging.** Wake on-call engineers on error-budget burn, not on a vendor tool checklist.

## Practice

1. For `1,000,000` requests under a `99.9%` SLO, what is the error budget, and what does it become for `100,000` requests?

:::answer
`1,000,000 × 0.1% = 1,000` allowed failures (and `999,000` good calls). For a `100,000`-request window, `100,000 / 1,000 = 100` allowed failures.
:::

2. When an error-budget page wakes an on-call engineer, in what order should they inspect metrics, logs, and traces?

:::answer
Start with metrics to identify which endpoint and status code spiked, pull a `trace_id` from structured logs, and then open the trace to see which span (`span_id`) slowed down or failed.
:::

3. Why do production systems sample distributed traces instead of storing 100% of requests?

:::answer
At high throughput, capturing and indexing every request trace costs significant network and storage overhead. Keeping a 1%–5% baseline sample (plus tail-based error sampling) gives full debugging power at low cost.
:::

## Interview Q&A

:::qa
How do logs, metrics, traces, and SLOs differ?
---
A log records details of a single event (with `trace_id`). A metric is a numeric aggregation over time (error count, p99 latency). A trace follows a request across service spans. An SLO is the reliability target (`99.9%` success = `1,000` error budget per `1M` calls).
:::

:::qa
Why should you not page on every error log line?
---
Across `1,000,000` requests, isolated transient errors are normal and fit inside the `1,000`-failure error budget. Paging on individual log lines causes alert fatigue; paging should be tied to SLO burn rate.
:::

:::qa
What is the difference between SLI, SLO, and SLA?
---
An SLI is the measured ratio (e.g., 99.95% successful HTTP responses). An SLO is the internal target promise (99.9%). An SLA is the external customer contract carrying financial credits or penalties if breached.
:::

:::qa
What happens when a team exhausts its error budget?
---
Once the `1,000`-failure budget is spent, teams typically freeze risky feature launches and prioritize reliability fixes, timeout/retry tuning, and rollback safety until the budget recovers.
:::

:::qa
Why is `trace_id` propagation essential in microservices?
---
One user request can cross five or more services. Propagating the same `trace_id` via HTTP headers (`traceparent`) and structured JSON logs lets engineers correlate logs and spans across all services instantly.
:::

:::qa
How does tail-based sampling differ from head-based sampling?
---
Head-based sampling decides whether to keep a trace at the start of the request (e.g., 5%), which can miss rare 500 errors. Tail-based sampling waits until the request finishes so it can keep 100% of error traces and slow p99 outliers while dropping healthy baseline traffic.
:::

:::qa
Why track p95 and p99 latency instead of average latency?
---
Average latency hides slow outliers behind fast majority requests. If 99% of requests take 20 ms and 1% take 2,000 ms, the average still looks healthy around 40 ms, whereas p99 immediately exposes the 2,000 ms tail degradation affecting users.
:::

:::qa
Why is a list of vendor tools not an observability answer in an interview?
---
Tools and collectors do not define when to page or how to debug. Interviewers want to hear how logs, metrics, traces, and SLO error budgets work together to detect budget burn and isolate the failing span.
:::

## Problems

Read these next. They are the AWS, PostgreSQL, HTTP, MDN, and Redis pages behind this course.

1. [Amazon CloudWatch metrics and alarms](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/WhatIsCloudWatch.html)
2. [AWS X-Ray distributed tracing](https://docs.aws.amazon.com/xray/latest/devguide/aws-xray.html)
3. [W3C Trace Context / HTTP headers](https://www.rfc-editor.org/rfc/rfc9110.html)
4. [PostgreSQL logging and monitoring](https://www.postgresql.org/docs/current/runtime-config-logging.html)
5. [Redis SLOWLOG and latency monitoring](https://redis.io/docs/latest/commands/slowlog-get/)
6. [MDN Performance and Server-Timing](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Server-Timing)
