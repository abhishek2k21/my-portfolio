---
title: Observability
slug: observability
section: system-design
description: Das lakh calls ka 0.1 percent error budget 1,000 failures hai, aur 99.9 percent SLO ke liye 999,000 calls pass honi chahiye.
tags: [logs, metrics, slo]
code: none
---

## Why it matters

Bina telemetry signals ke aap andhere mein servers restart karte ho aur pata nahi chalta kaunsi call kahan mari. Asli job mein ek single error log line pe phone nahi bajta; error budget jalne pe on-call page bajta hai. Interviewer chahta hai ki aap log, metric, trace, aur SLO ko alag-alag samjhao. Is lesson mein `1,000,000` requests ka `0.1%` error budget `1,000` failures hai, aur `999,000` calls pass honi chahiye.

## Definition

Observability teen core signals se banti hai: **Log** ek timestamped event hai (kis request ne kya kiya, `trace_id` ke saath), **Metric** ek numeric counter ya latency gauge hai jo waqt ke saath move hota hai, aur **Trace** ek request ke saare service hops (spans) ko jodta hai taaki pata chale kaunsa hop slow tha.

**SLI** (Service Level Indicator) woh ratio hai jo aap naapte ho (jaise success rate), **SLO** (Service Level Objective) woh target promise hai (`99.9%` success), aur **Error Budget** uska bacha hua hissa hai (`0.1%` = `1/1000`). Alert sirf tab page kare jab error budget tezi se jal raha ho, har random log line pe nahi.

| | Log | Metric | Trace | SLO |
| --- | --- | --- | --- | --- |
| Kya hai | Ek event record | Ek numeric time-series | Request ke hops (spans) | Failure ka budget |
| Sawal | Kis call mein kya fail hua? | Rate aur burn kitna hai? | Kaunsa hop slow hai? | Promise toot rahi hai kya? |
| Alert rule | Alert mat banao | Budget burn pe page karo | Clue hai, page nahi | Budget burn rate high -> page |

## Example

Brute tarika hai har `ERROR` log line pe on-call engineer ko page bhejna: `1,000,000` calls mein chhote transient errors roz aate hain, jisse alert fatigue hota hai aur asli outage chhoot jaata hai.

Better tarika hai 50 metric charts aur 100% full-request tracing rakhna, par bina SLO aur error budget ke: trace storage bill badh jaata hai aur engineer ko pata nahi hota ki kaunsa chart page-worthy hai.

Optimal tarika hai structured JSON logs (`trace_id` ke saath), `99.9%` SLO (`1,000` error budget / `999,000` good calls per `1,000,000` requests), burn-rate alerts, aur sampled distributed traces (`5%` baseline + error-triggered).

:::diagram
title: Signals to error-budget alert
caption: Structured logs, metrics, and traces capture request behavior, while only SLO error-budget burn wakes the on-call engineer.
lane: request (trace_id) | metrics & logs | SLO error budget | on-call page
:::

SLO aur error-budget alerting contract YAML mein aise define hota hai:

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

Request failure pe emit hone wala structured JSON log event:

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

Maan lo `checkout-api` `1,000,000` requests ke window mein `99.9%` SLO pe chal rahi hai, yani error budget `1,000` failures aur good calls floor `999,000` hai. Ek ghante mein downstream payment gateway slow hone se `500` errors aate hain (budget ka `50%` burn). Burn-rate alert on-call engineer ko page karta hai. Engineer pehle metrics mein 5xx spike aur p99 latency dekhta hai, phir structured logs mein `trace_id: tr_991a` filter karta hai, aur distributed trace khol kar dekhta hai ki `sp_db_04` span `420 ms` le raha hai. Is tarah bina 50 dashboards khole root cause mil jaata hai.

## Common mistakes

- Har error log line pe phone baja dena, jisse noise mein asli budget burn chhoot jaaye.
- `1,000` aur `999,000` ko kisi company ka live error rate kehna; yeh `0.1%` SLO ki math hai.
- Log, metric, trace, aur SLO sabko ek hi naam "monitoring" keh kar alag na karna.
- 100% requests ke traces store karna bina sampling ke, jisse telemetry bill explode ho jaaye.
- SLI (measured ratio) aur SLO (promised target) ko ek hi cheez samajhna.

## Summary

- **Logs.** Structured events (`trace_id` ke saath) ek call ki failure detail batate hain, par alert nahi bante.
- **Metrics.** Time-series counts (`1,000` failures) rate aur budget burn dikhate hain.
- **Traces.** Request ke hops/spans dikhate hain ki kaunsa downstream service slow hai.
- **SLO & Budget.** `99.9%` SLO pe `1,000,000` calls mein `1,000` failures ka budget aur `999,000` good calls ka floor hota hai.
- **Actionable paging.** On-call page sirf error budget burn pe bajta hai, vendor tools ki list pe nahi.

## Practice

1. `1,000,000` requests aur `99.9%` SLO pe error budget kitna hai, aur agar requests `100,000` hon to budget kya hoga?

:::answer
`1,000,000 × 0.1% = 1,000` failures ka error budget hai (`999,000` good calls). Agar window `100,000` requests ki ho to `100,000 / 1,000 = 100` failures ka budget hoga.
:::

2. Jab on-call engineer ko error-budget page milta hai, to logs aur traces ko kis order mein dekhna chahiye?

:::answer
Pehle metric dashboard se confirm karo ki kaunsa endpoint/status fail ho raha hai, phir structured logs se `trace_id` nikaalo, aur phir trace khol kar dekho kaunsa hop (`span_id`) slow ya failing hai.
:::

3. Har request ka full distributed trace store karne ke bajaye sampling kyun use karte hain?

:::answer
High-throughput systems mein 100% traces store karne se network aur storage cost bahut badh jaati hai. 1%–5% baseline sampling (plus tail-based error sampling) kam cost mein debugging signal deti hai.
:::

## Interview Q&A

:::qa
Log, metric, trace, aur SLO mein kya farq hai?
---
Log ek single event ki detail hai (`trace_id` ke saath). Metric ek numeric aggregation hai (error count, p99 latency). Trace ek request ke across-service hops (spans) dikhata hai. SLO reliability promise hai (`99.9%` success = `1,000` error budget per `1M` calls).
:::

:::qa
Har error log line pe alert kyun nahi bhejna chahiye?
---
`1,000,000` requests mein kuch transient errors normal hain aur `1,000`-failure error budget ke andar aate hain. Har log line pe page karne se alert fatigue hota hai; alert sirf SLO burn rate pe hona chahiye.
:::

:::qa
SLI, SLO, aur SLA mein kya antar hai?
---
SLI measured indicator hai (jaise 99.95% successful HTTP responses). SLO internal target promise hai (99.9%). SLA external customer contract hai jismein target tootne par penalty ya credits lagte hain.
:::

:::qa
Error budget khatam hone par engineering team kya karti hai?
---
Jab `1,000` failures ka budget burn ho jaaye, to naye feature rollouts pause karke reliability fixes, retries/timeouts tuning, aur rollback stability pe focus kiya jaata hai jab tak budget recover na ho.
:::

:::qa
Trace correlation ke liye `trace_id` kyun zaroori hai?
---
Microservices mein ek request 5 services se guzarti hai. Jab har service apne structured JSON logs aur HTTP headers (`traceparent`) mein wahi `trace_id` propagate karti hai, tab saari logs aur spans ek saath jud paati hain.
:::

:::qa
Tail-based sampling head-based sampling se kaise alag hai?
---
Head-based sampling request ke shuru mein hi 5% decide kar leti hai, jisse kuch rare 500 errors miss ho sakte hain. Tail-based sampling poori trace complete hone ke baad decide karti hai aur 100% errors aur slow p99 traces ko retain karti hai.
:::

:::qa
Average latency ke bajaye p95 aur p99 latency kyun track karte hain?
---
Average latency fast requests ke peeche slow outliers ko chhupa deti hai. Agar 99% requests 20 ms aur 1% requests 2,000 ms lein, to average phir bhi ~40 ms dikhega, jabki p99 turant `2,000 ms` ka tail degradation pakad leta hai.
:::

## Problems

Ab yeh padho. Yeh AWS, PostgreSQL, HTTP, MDN, aur Redis ke pages hain jin pe yeh course khada hai.

1. [Amazon CloudWatch metrics and alarms](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/WhatIsCloudWatch.html)
2. [AWS X-Ray distributed tracing](https://docs.aws.amazon.com/xray/latest/devguide/aws-xray.html)
3. [W3C Trace Context / HTTP headers](https://www.rfc-editor.org/rfc/rfc9110.html)
4. [PostgreSQL logging and monitoring](https://www.postgresql.org/docs/current/runtime-config-logging.html)
5. [Redis SLOWLOG and latency monitoring](https://redis.io/docs/latest/commands/slowlog-get/)
6. [MDN Performance and Server-Timing](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Server-Timing)
