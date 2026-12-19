---
title: "Circuit breaker"
slug: circuit-breaker
section: system-design
description: "Closed, Open, aur Half-Open state machine se failing dependencies par fail-fast aur recovery probing."
tags: ["breaker","failure","half-open"]
code: none
---

## Why it matters

Jab koi downstream service down ho ya 2-second timeouts de rahi ho, toh uspe baar-baar retries bhejna aag mein ghee daalne jaisa hai. Har caller thread 2 seconds tak wait karta hai, retry amplification se downstream load 3x badh jaata hai, aur poora upstream service freeze ho jaata hai. Circuit breaker ek automatic electrical switch ki tarah kaam karta hai: jab failure rate threshold cross kare, toh woh circuit `OPEN` karke calls ko 0.1 ms mein fail-fast kar deta hai taaki upstream bache rahe aur downstream ko recover hone ka waqt mile.

## Definition

Circuit breaker ek state-machine resilience pattern hai jo downstream failures ko monitor karta hai aur threshold tootne par calls ko short-circuit kar deta hai.

Iske teen states hote hain: **CLOSED** (normal operation—requests downstream jaati hain aur sliding window mein failures/slow calls count hote hain), **OPEN** (circuit trip ho gaya—saari requests bina network call kiye turant `0.1 ms` mein fallback ya `503` return karti hain), aur **HALF_OPEN** (cooldown `waitDurationInOpenState` khatam hone ke baad sirf kuch trial requests jaise `3` probes allow hoti hain; agar woh pass hon toh `CLOSED`, warna wapas `OPEN`).

Circuit breaker timeout aur bulkhead ke saath mil kar kaam karta hai: timeout ek single call ki wait cap karta hai, bulkhead concurrency cap karta hai, aur circuit breaker lagataar fail hone wali dependency ko temporary break deta hai.

Requirement yeh hai: broken downstream par wasted timeout waits aur retry storms roko, aur recovery ke baad traffic safely wapas resume karo.

## Example

Brute ka matlab pehla seedha tarika hai. Brute design mein har failed downstream call par client 3 baar retry karta hai aur koi circuit breaker nahi hota. 1,000 RPS ke outage mein downstream par 3,000 RPS ka retry storm padta hai aur caller threads 2s timeout par block hokar crash ho jaate hain.

Better ka matlab ek step aage hai, lekin ek kharabi ke saath. Better design mein ek simple failure counter hai jo circuit ko `OPEN` toh kar deta hai, par `HALF_OPEN` state mein saare 1,000 concurrent threads ko ek saath probe bhejne deta hai. Recovery hote hi thundering herd phir se downstream ko gira deta hai.

Optimal ka matlab sliding-window circuit breaker + cooldown timer + bounded `HALF_OPEN` probes + fallback response hai. Neeche diya gaya diagram teeno states aur traffic flow dikhata hai.

:::diagram
title: Circuit breaker trips open and probes half-open
caption: In CLOSED state requests hit Payment Service. Above 50% failures it trips OPEN for 30s, then sends 3 HALF_OPEN probes before closing.
lane: Caller Service | Circuit Breaker (CLOSED / OPEN / HALF_OPEN) | Payment Gateway | Fallback or 503
:::

Neeche ek realistic Resilience4j-style circuit breaker configuration contract hai:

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

Jab circuit `OPEN` hota hai, toh caller service bina network socket khole fast-fail contract return karti hai:

```http
POST /checkout/pay HTTP/1.1
Host: api.example.com

HTTP/1.1 503 Service Unavailable
Retry-After: 30
X-Circuit-State: OPEN
Content-Type: application/json

{"error": "DEPENDENCY_CIRCUIT_OPEN", "service": "payment-gateway", "retryAfterSeconds": 30}
```

Ab latency, thread saturation, aur retry-storm math dekho 1,000 RPS traffic par jab Payment Gateway 2,000 ms par hang ho jaaye:

| Metric | Assumption | Result |
| --- | --- | --- |
| Normal traffic | 1,000 RPS * 50 ms latency | `50` concurrent threads used |
| Outage without breaker (3x retry) | 1,000 RPS * 3 attempts * 2,000 ms timeout | `3,000` req/s storm; needs `6,000` threads (outage!) |
| With breaker (`OPEN` in < 1s) | 20-call window trips at >= 10 failures (50%) | `0` downstream req/s during 30s cooldown |
| Fast-fail latency in `OPEN` | Local state check only | `0.1 ms` response (20,000x faster than 2s timeout) |
| `HALF_OPEN` recovery probe | After 30s, allow `3` probe requests | 3/3 pass -> `CLOSED`; any fail -> `OPEN` another 30s |

Trade-off yeh hai: circuit `OPEN` hone par poore 30 seconds tak saari requests (even agar downstream 5 seconds mein theek ho jaaye) fast-fail hongi—ise false-open window kehte hain. Isliye `sliding_window_size` itna chhota (jaise `20`) aur `wait_duration` balanced (`15–30s`) rakhte hain taaki ek 2-second glitch par trip na ho aur recovery bhi jaldi detect ho.

## Dry run

Maan lo `payment-gateway` par `sliding_window_size: 20` aur `failure_rate_threshold_percent: 50` set hai. Payment Gateway ka DB crash hota hai aur calls `1,500 ms` par timeout hone lagti hain. Pehle 20 calls mein se 12 fail hoti hain (`60% >= 50%`), isliye state `CLOSED` se `OPEN` ho jaati hai aur 30-second cooldown timer start hota hai.

Agle 30 seconds mein aane wali ~30,000 requests local memory state `OPEN` dekh kar `0.1 ms` mein `503 DEPENDENCY_CIRCUIT_OPEN` return karti hain; Payment Gateway par `0` requests jaati hain aur caller threads free rehte hain. 30 seconds baad state `HALF_OPEN` hoti hai. Pehli 3 requests downstream jaati hain; teeno `200 OK` deti hain, isliye breaker wapas `CLOSED` ho jaata hai aur normal traffic resume hota hai.

## Common mistakes

- `4xx` client errors (`400 Bad Request`, `404 Not Found`) ko circuit breaker failure mein count karna; kisi user ke galat input par breaker trip nahi hona chahiye, sirf `5xx` aur network timeouts count karo.
- `HALF_OPEN` state mein probe limit (`permitted_calls_in_half_open_state: 3`) na lagana, jisse 30s ke baad saara traffic ek saath toot kar recovering service ko phir gira deta hai.
- Sliding window size bahut chhota (jaise `2` calls) rakhna, jisse 2 random network blips par poora traffic block ho jaaye.
- Circuit breaker ko local in-memory state samajhna bhool jaana: 20 pods hain toh har pod apna breaker rakhta hai (`20 * 3 = 60` probes in `HALF_OPEN`), jabki gateway-level breaker centralized hota hai.

## Summary

- **Three states.** `CLOSED` calls monitor karta hai, `OPEN` 0.1 ms mein fail-fast karta hai, aur `HALF_OPEN` cooldown ke baad limited probes bhejta hai.
- **Retry storm prevention.** 1,000 RPS outage par breaker `3,000 req/s` retry storm aur `6,000` blocked threads ko `0` downstream load par le aata hai.
- **Count only 5xx/timeouts.** Client errors (`400`/`404`) ko ignore karo taaki bad user input circuit na khol de.
- **Bounded half-open.** `permitted_calls_in_half_open_state: 3` ensure karta hai ki recovery check thundering herd na banaye.
- **Fast-fail + fallback.** `OPEN` state mein `503` ya cached/degraded fallback (jaise cached recommendations) turant return karo.

Agla chapter consensus aur quorum algorithms (Raft/Paxos) dekhta hai jo distributed cluster mein ek single leader aur majority agreement maintain karte hain.

## Practice

1. Agar circuit breaker mein `sliding_window_size: 20` aur `failure_rate_threshold_percent: 50` hai, toh kam se kam kitni calls fail hone par circuit `OPEN` hoga?

:::answer
`20 * 50% = 10` failed calls (timeout ya `5xx`) hone par failure rate 50% threshold reach karega aur circuit `CLOSED` se `OPEN` ho jaayega.
:::

2. `400 Bad Request` aur `404 Not Found` responses ko circuit breaker failure count se bahar kyun rakhte hain?

:::answer
Kyunki `400` aur `404` client ki galti hain, downstream service ke outage ka signal nahi. Agar unhe count kiya toh invalid user requests ki wajah se healthy service ka circuit `OPEN` ho jaayega.
:::

3. `HALF_OPEN` state mein sirf `3` trial calls allow karne ka kya maksad hai?

:::answer
Agar 30s cooldown ke baad saari 1,000 RPS ek saath downstream par chhod di jaayein aur downstream abhi poori tarah recover na hua ho, toh woh turant dubara crash ho jaayega. `3` probes safely health verify karti hain.
:::

4. Agar 1,000 RPS par downstream 2,000 ms timeout de raha ho aur client 3x retry kare, toh kitne concurrent threads block honge vs `OPEN` circuit breaker?

:::answer
Bina breaker ke `1,000 * 3 = 3,000` req/s * `2s` = `6,000` concurrent threads block honge. `OPEN` breaker par calls `0.1 ms` mein fail-fast hoti hain, isliye downstream par `0` threads block hote hain.
:::

## Interview Q&A

:::qa
Circuit breaker aur retry with exponential backoff mein kya farq hai aur dono saath kaise chalte hain?
---
Retry transient glitches (ek pod restart, packet drop) ke liye ek hi request ko dubara bhejta hai. Circuit breaker sustained outage detect karke retries aur normal calls dono ko block kar deta hai taaki failing service par load na pade. Usually retry outer/inner layer par 1–2 baar chalta hai, aur circuit breaker poore pool ko protect karta hai.
:::

:::qa
Count-based aur Time-based sliding window mein kya farq hai?
---
Count-based window pichle `N` calls (jaise last 20 calls) dekhta hai—kam traffic par bhi predictable hai par slow traffic mein purane errors der tak rehte hain. Time-based window pichle `T` seconds (jaise last 10s) ke calls dekhta hai, jiske liye `minimumNumberOfCalls` set karna zaroori hota hai taaki 1 single failure par trip na ho.
:::

:::qa
Circuit `OPEN` hone par har baar `503` dena zaroori hai ya kuch aur return kar sakte hain?
---
Non-critical features (recommendations, user avatars, reviews) par graceful fallback return karna best hai—jaise cached stale value, empty list, ya default UI. Critical mutations (payment charge) par `503` + `Retry-After` return karna chahiye.
:::

:::qa
Slow-call threshold (`slow_call_duration_ms`) failure rate ke alawa kyun rakhte hain?
---
Kai baar downstream `500` error nahi deta, balki `200 OK` deta hai lekin `4,000 ms` mein. Aise "gray failure" mein thread pools saturate ho jaate hain; `slow_call_rate_threshold` slow responses par bhi circuit open kar deta hai.
:::

:::qa
Per-pod circuit breaker aur centralized/gateway circuit breaker mein kya farq hai?
---
Per-pod breaker har app instance ki memory mein chalta hai (`0` extra network hop, par 20 pods alag-alag trip aur probe karte hain). Centralized gateway/Envoy mesh mein kam instances par state share hoti hai aur per-pod state drift kam hota hai.
:::

## Problems

Ab yeh padho. Yeh AWS, PostgreSQL, HTTP, MDN, aur Redis ke official docs hain jin par yeh course khada hai.

1. [Elastic Load Balancing](https://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/how-elastic-load-balancing-works.html)
2. [CloudFront](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Introduction.html)
3. [SQS](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/welcome.html)
4. [DynamoDB partitions](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.Partitions.html)
5. [PostgreSQL high availability](https://www.postgresql.org/docs/current/high-availability.html)
6. [HTTP semantics](https://www.rfc-editor.org/rfc/rfc9110.html)
7. [HTTP status codes](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status)
8. [Redis client-side caching](https://redis.io/docs/latest/develop/use/client-side-caching/)
