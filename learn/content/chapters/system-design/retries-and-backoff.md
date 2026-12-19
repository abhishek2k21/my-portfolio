---
title: Retries and backoff
slug: retries-and-backoff
section: system-design
description: "Exponential waits 1, 2, 4, 8 ka yog 15 hai; 7 ka retry budget 3 tries ke baad ruk jaata hai. Retry storms rokne ke liye jitter aur idempotency keys jodo."
tags: [retry, backoff, timeout]
code: none
---

## Why it matters

Jab koi downstream service thodi der ke liye ladkhadaye, aur hazaaron clients `t = 0` par turant retry kar dein, to woh recover hote server par ek saath thundering herd ki tarah girte hain—chhoti si dip ko poora outage bana dete hain. Exponential backoff retries ko samay par failata hai, aur **retry budget** caller ko threads latkane ke bajaye jaldi fail hone par majboor karta hai. Is lesson ke model mein—base waits `1, 2, 4, 8` ko double karte hue—chaar waits ka yog `15` units hai, jabki `7` ka strict budget `3` retries (`1 + 2 + 4 = 7`) ke baad ruk jaata hai aur `8`-unit wait shuru hi nahi karta.

## Definition

Safe retry design char surakshaon ko milati hai:

- **Exponential backoff:** Har failed attempt ke baad wait ko double karta hai (`1 -> 2 -> 4 -> 8`, kul yog `15`) taaki ladkhadati dependency par load tezi se kam ho.
- **Jitter:** Wait mein randomness jodta hai (jaise Full Jitter: `random(0, min(cap, base * 2^attempt))`) taaki ek hi millisecond par fail hue callers ek hi millisecond par wapas na aayein.
- **Retry budget / deadline:** Kul wait time ko cap karta hai (`budget = 7` mein `3` waits kul `7` fit hote hain, `8` skip hota hai) aur fleet-level retry amplification (`<= 10–20%` extra requests) ko rokta hai.
- **Idempotency:** Bina `Idempotency-Key` ke non-idempotent write (`POST /payments`) retry karne se side effect do baar chal sakta hai.

## Example

Interview mein **brute**, **better**, aur **optimal** ke order mein samjhao:

- **Brute:** Bina kisi cap aur pause (`0 ms` wait) ke tight `while` loop mein turant retry karna. Har transient error `10x` thundering herd banata hai, worker threads bhar jaate hain, aur downstream service uth hi nahi paati.
- **Better:** Fixed ya deterministic exponential backoff (`1, 2, 4, 8` kul `15` units) ke saath `max_attempts = 4` lagana. Load samay par failta hai, par jo callers ek saath fail hue the woh phir bhi ek saath waves mein retry karte hain, aur dheeme callers apni request deadline paar kar jaate hain.
- **Optimal:** **Exponential backoff with Full Jitter** ko **per-request deadline / retry budget** (`budget = 7` par `3` retries ke baad stop), mutations par **idempotency keys**, aur fleet-wide retry ratio `10%` se upar jaane par **client-side retry budget** ke saath jodo.

:::diagram
title: Jitter aur retry budget ke saath exponential backoff thundering herd rokta hai
caption: Callers ko transient 503 milta hai, woh exponential backoff aur jitter ke saath rukte hain, aur 3 attempts mein 7 ka budget khatam hone par 8-unit wait shuru kiye bina ruk jaate hain.
lane: client caller | retry budget (7) | backoff + jitter | downstream api
:::

Yahan retryable `503` HTTP response, client retry policy YAML, aur retry-budget telemetry payload hai:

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
| Full 4-wait backoff sum | Waits `1, 2, 4, 8` (`base = 1`, `mult = 2`) | Kul wait = `15` units |
| Budget-capped retries | `budget = 7`, waits `1, 2, 4` (`+8 > 7`) | `3` tries, `7` used (`8` skipped) |
| Tighter budget cap | `budget = 6`, waits `1, 2` (`+4 = 7 > 6`) | `2` tries, `3` used (`4` skipped) |
| Retry storm amplification | `3` tiers har ek `3x` retry (`3^3`) | Database par `27x` load spike |
| Full Jitter wave spread | `1,000` failed callers, `max_wait = 8 s` | `1,000` retries `0–8 s` mein failte hain |

## Dry run

Ek caller ko trace karo jiska `budget = 7`, `wait = 1`, `used = 0`, aur `tries = 0` hai aur use `503 Service Unavailable` milta hai:
- **Attempt 1 fail:** Check `used + wait = 0 + 1 <= 7` (fit hai). `1` unit wait karo (`used = 1`, `tries = 1`, agla `wait = 2`).
- **Attempt 2 fail:** Check `1 + 2 = 3 <= 7` (fit hai). `2` units wait karo (`used = 3`, `tries = 2`, agla `wait = 4`).
- **Attempt 3 fail:** Check `3 + 4 = 7 <= 7` (fit hai). `4` units wait karo (`used = 7`, `tries = 3`, agla `wait = 8`).
- **Attempt 4 fail:** Check `7 + 8 = 15 > 7` (budget se bahar). Caller `8` units wait kiye bina turant ruk jaata hai aur apne upstream caller ko error lautata hai.

Agar budget `6` hota, to attempt 3 par `3 + 4 = 7 > 6` hota aur caller `2` tries (`used = 3`) par ruk jaata. Dhyaan rahe ki `5xx` aur `429` retry hote hain, jabki `400 Bad Request` ya `401 Unauthorized` bina budget kharch kiye turant fail hote hain.

## Common mistakes

- `400 Bad Request`, `401 Unauthorized`, ya `404 Not Found` jaise `4xx` client errors ko retry karna jo dobara chalane par bhi kabhi pass nahi honge.
- Bina jitter ke deterministic exponential backoff (`1, 2, 4, 8`) lagana, jisse saare failed clients ek hi wave mein dobara takrate hain.
- Multi-tier call chain (`API -> Service A -> Service B`) ke har hop par retry lagana, jisse traffic `3^3 = 27x` badh jaata hai.
- Bina `Idempotency-Key` ke non-idempotent `POST` mutations retry karna, jisse duplicate orders ya double charges ban sakte hain.
- Single-attempt socket timeout ko total retry budget samajh lena; tail latency bound karne ke liye dono limits chahiye.

## Summary

- **Backoff math:** `1, 2, 4, 8` ko double karke jodne par `15` units bante hain, jo load ko pehli failure se door failata hai.
- **Budget cap:** `7` ke total wait budget mein sirf `1, 2, 4` fit hote hain (`3` tries, `7` used), aur `8`-unit wait shuru hi nahi hota.
- **Jitter zaroori hai:** Full Jitter lagane se hazaaron concurrent callers ki synchronized retry waves toot jaati hain.
- **Retryable vs. fatal:** Transient `429`/`503`/`504` errors ko idempotency keys ke saath retry karo, aur `400`/`401`/`404` par turant fail karo.
- **Amplification guard:** Har tier par retry budgets rakho taaki cascading retries `1x` outage ko `27x` storm na bana dein.

## Practice

1. `base_wait = 1` aur `multiplier = 2` ke saath, `6` units ke total wait budget mein kitne retries fit honge aur kitna budget use hoga?

:::answer
`2` tries fit hongi (`1 + 2 = 3` units use hue). Teesri wait `4` ki hogi jisse `used = 3 + 4 = 7` ho jaayega jo `6` ke budget se zyada hai, isliye caller `2` tries aur `3` units par ruk jaata hai.
:::

2. Bina jitter ke deterministic exponential backoff (`1 s, 2 s, 4 s`) abhi bhi traffic spikes kyun paida karta hai?

:::answer
Agar `100 ms` ke outage mein `1,000` callers ek hi pal fail hon, to sabhi `1,000` bilkul `1 s` soyenge, phir `t = 1 s` par ek saath uthenge, aur phir `t = 3 s` par—synchronized waves banate hue. Jitter un wake-ups ko interval mein randomly faila deta hai.
:::

3. Agar Service A `3` baar, Service B `3` baar, aur Service C `3` baar slow database par retry kare, to worst-case query amplification kya hogi?

:::answer
Har ek incoming request ke liye database par `3 × 3 × 3 = 27x` queries aayengi—isliye retries mukhya roop se edge par ya strict per-request deadlines aur fleet retry budgets ke saath lagaye jaate hain.
:::

## Interview Q&A

:::qa
Per-attempt timeout aur retry budget mein kya farq hai?
---
Per-attempt timeout yeh bound karta hai ki ek akeli network call kitni der latak sakti hai (jaise `500 ms`). Retry budget sabhi attempts ke kul time ya retry volume (`1 + 2 + 4 = 7`) ko bound karta hai, taaki caller apne overall SLA ke andar jawab de sake.
:::

:::qa
Client ko kaun se HTTP status codes retry karne chahiye aur kaun se kabhi nahi?
---
Transient failures retry karo jaise `429 Too Many Requests` (`Retry-After` maante hue), `502 Bad Gateway`, `503 Service Unavailable`, aur `504 Gateway Timeout`. Deterministic client errors jaise `400`, `401`, `403`, `404`, ya `422` kabhi retry mat karo.
:::

:::qa
Exponential backoff mein Full Jitter kaise kaam karta hai?
---
Poori deterministic `wait = min(cap, base * 2^attempt)` sone ke bajaye, Full Jitter `random(0, wait)` sota hai. Isse average wait time aadha hota hai aur concurrent callers `[0, wait]` window mein sabse zyada failte hain.
:::

:::qa
Writes ko retry karte waqt idempotency keys mandatory kyun hoti hain?
---
Timeout ka matlab hai client ko pata nahi ki server tak request pahunchi hi nahi, beech mein crash hui, ya kaam poora karke response kho gaya. `Idempotency-Key` bhejne se server retry ko safely deduplicate kar paata hai bina double charge ya duplicate record banaye.
:::

:::qa
Deep microservice call graph mein retry amplification kaise rokte hain?
---
Call chain mein niche tak request deadline (`x-request-deadline`) bhejo taaki andar ki services kam time bachne par retry skip karein, aur fleet-wide retry budget (jaise retries ko kul traffic ke `10%` par cap karna) lagao ya sirf ek hi layer par retry karo.
:::

## Problems

Exponential backoff, jitter, aur retry budgets par yeh official docs padho:

1. [AWS SDK Retries and Exponential Backoff](https://docs.aws.amazon.com/sdkref/latest/guide/feature-retry-behavior.html)
2. [AWS Builders' Library: Timeouts, Retries, and Backoff with Jitter](https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/)
3. [HTTP 503 Service Unavailable (MDN)](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/503)
4. [HTTP Retry-After Header (MDN)](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Retry-After)
5. [HTTP Semantics — Idempotent Methods (RFC 9110)](https://www.rfc-editor.org/rfc/rfc9110.html#name-idempotent-methods)
6. [DynamoDB Error Retries and Exponential Backoff](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Programming.Errors.html#Programming.Errors.RetryAndBackoff)
