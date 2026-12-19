---
title: Rate limiter design
slug: rate-limiter-design
section: system-design
description: Char machines local cap 10 ke saath hopping caller ko 40 requests deti hain, jabki ek shared Redis counter cap ko 10 pe rakhta hai.
tags: [rate-limit, placement, redis]
code: none
---

## Why it matters

`10` requests per minute ki rate limit bekaar ho jaati hai agar caller char stateless nodes ke beech kud sake jo har ek apni local memory mein ginti rakhti hon. System design interview mein algorithm (token bucket ya sliding window) sirf aadha jawab hai; baaki aadha yeh hai ki **counter kahan baitha hai** aur **counter store fail hone par kya hota hai**. Is lesson ke model mein—char machines har ek local cap `10` ke saath—round-robin caller `4 × 10 = 40` requests le jaata hai, jabki ek shared counter asli cap ko `10` pe rokta hai.

## Definition

Rate limiter placement yeh tay karta hai ki limit kaun sa tier lagayega aur state kahan rahegi:

- **Local in-memory counter:** Har application ya gateway instance apni memory mein `caller_id -> count` rakhti hai. Yeh tez (`0` network hops) hai, par `N` instances effective cap ko `N` guna (`4 × 10 = 40`) kar deti hain jab tak sticky routing caller ko ek node pe na baandhe.
- **Shared distributed counter:** Har gateway ya API node ek hi central store (aksar Redis) mein `caller_id` (user ID, API key, ya tenant ID) ke hisaab se atomically ginti padhti aur badhati hai. Sabhi nodes bilkul wahi `10`-request cap dekhti hain.
- **Fail-closed vs. fail-open:** Jab shared Redis store unreachable ho, to **fail-closed** downstream services ko bachane ke liye requests reject (`503` ya `429`) karta hai, jabki **fail-open** limit bypass karke valid traffic chalne deta hai.

## Example

Interview mein **brute**, **better**, aur **optimal** ke order mein samjhao:

- **Brute:** Charon application servers ke andar `limit = 10` ka in-memory counter rakh dena. Round-robin load balancer ke peeche caller charon servers par jaata hai aur `10` ke bajaye `40` allowed requests paa leta hai, aur yahi local counter `4` gateway instances par le jaane se bhi wahi `40` wala bug rehta hai.
- **Better:** Load balancer par sticky sessions lagao taaki ek `caller_id` hamesha ek hi node par jaaye. Isse local counting `10` ke kareeb rehti hai, par autoscaling, node restarts, ya uneven key distribution se cap toot sakti hai ya ek node overload ho sakti hai.
- **Optimal:** Rate-limit check ko **API gateway** par rakho aur peeche **shared Redis cluster** mein atomic Lua scripts (ya `INCR` + `EXPIRE`) chalao, standard `429 Too Many Requests` aur `Retry-After` headers wapas bhejo, aur har route ke hisaab se **fail-open** ya **fail-closed** policy tay rakho.

:::diagram
title: Gateway par shared counter hopping caller ko 10 pe rokta hai
caption: Char gateway nodes sab ek hi shared Redis counter se caller_id ke hisaab se poochti hain. Nodes ke beech kudne wala caller wahi ginti hit karta hai aur 10 requests ke baad ruk jaata hai.
lane: hopping caller | api gateway nodes | shared redis counter | backend service
:::

Yahan HTTP `429` contract, gateway rate-limit config, aur atomic Redis key pattern hai:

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
    failure_mode: fail_open # login ya payment endpoints ke liye fail_closed rakho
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
| Local counters across 4 nodes | `4` machines × local cap `10` | Caller ko `40` requests milti hain (`4x` leak) |
| Shared Redis counter | `1` atomic key per `caller_id`, cap `10` | Caller `10` requests pe rukta hai |
| Redis check overhead | In-AZ mein `1` Lua `EVAL` round-trip | p99 mein `~0.5–1.5 ms` judta hai |
| Redis outage (fail-open) | `5 ms` timeout pe local fallback | `0%` valid traffic drop, cap dheeli |
| Redis outage (fail-closed) | `5 ms` timeout pe request reject | Origin `100%` safe, callers ko `503` |

## Dry run

Ek caller (`caller_882`) ko trace karo jo round-robin load balancer ke peeche `4` API gateway instances par ek minute mein `12` requests bhejta hai. Local counters ke saath requests `1–4` nodes 1–4 par girti hain (har counter `1` hota hai), aur caller node 1 par `10` tak pahunchne se pehle `40` requests le chuka hota hai. Ab shared Redis counter `rl:caller_882:<window>` par `limit = 10` ke saath switch karo. Request 1 gateway node 1 par jaati hai, jo atomic Redis check (`count = 1 <= 10`) chalakar request aage bhejti hai. Request 2 gateway node 2 par jaati hai, jo wahi Redis key padhti hai (`count = 2 <= 10`) aur allow karti hai. Request 10 (node 2 par) pe Redis `count = 10`, `X-RateLimit-Remaining: 0` deta hai aur allow karta hai. Request 11 (node 3 par) pe Redis `count > 10` dekhta hai, isliye node 3 backend service ko chhue bina turant `429 Too Many Requests` aur `Retry-After` lautata hai.

## Common mistakes

- `40` ko koi achanak aayi bheed samajhna jabki woh `4` machines ke local cap `10` ka gunaa hai.
- Rate limiter ko app servers se `4` API gateway instances par le jaana par counter local memory mein chhod dena—jisse phir bhi `40` requests nikal jaati hain.
- Counter ki key `caller_id` ya `api_key` ke bajaye `machine_id` ya NAT ke peeche badalne wale IP par rakhna.
- Redis timeouts ya outages ko ignore karna, jabki har endpoint ke liye `fail_open` ya `fail_closed` tay hona chahiye.
- Redis mein `GET` ke baad alag se `INCR` chalana, jisse race condition mein concurrent requests cap paar kar jaati hain.

## Summary

- **Local leak:** Private cap `10` wali char stateless machines ek round-robin caller ko `40` requests tak jaane deti hain.
- **Shared state:** `caller_id` par bana ek central Redis counter har node par asli cap `10` lagu karta hai.
- **Gateway placement:** Gateway par rate limiting lagane se backend bachta hai, bas sabhi gateway replicas ko ek hi counter store share karna chahiye.
- **Atomic updates:** Redis Lua script ya atomic `INCR` + `EXPIRE` use karo taaki concurrent requests limit na tod sakein.
- **Failure mode:** Shared store timeout hone par saaf chuno ki **fail-closed** (login jaise sensitive routes bachao) ya **fail-open** (availability bachao) chahiye.

## Practice

1. Agar `4` gateway instances apni memory mein local cap `5` rakhti hain, to round-robin caller har jagah block hone se pehle kitni requests bhej sakta hai?

:::answer
`20` requests (`4` instances × `5` local cap har ek). Code ko gateway par le jaane se leak band nahi hota jab tak har instance akeli ginti rakhti hai.
:::

2. Distributed rate limiter mein Redis ke andar `GET` ke baad `SET` chalana unsafe kyun hai?

:::answer
Ek hi caller ki do concurrent requests ek saath `count = 9` padh sakti hain, dono `< 10` check pass kar sakti hain, aur dono `10` likh sakti hain—jisse `11` ya zyada requests nikal jaayengi. Atomic Redis Lua script ya `INCR` is race ko rokta hai.
:::

3. Redis unreachable hone par aap `fail_open` ke bajaye `fail_closed` kab chunenge?

:::answer
Security-critical ya mehnge endpoints—jaise password login, OTP verification, ya LLM inference—par `fail_closed` chuno, jahan bina limit ka traffic credential stuffing ya heavy resource bill la sakta hai.
:::

## Interview Q&A

:::qa
Horizontally scaled service mein local in-memory rate limiter fail kyun hota hai?
---
Har node sirf unhi requests ko ginti hai jo uske paas aati hain. `4` nodes aur local cap `10` ke saath, sabhi `4` nodes par jaane wala caller `4 × 10 = 40` requests paa leta hai. Shared counter ke bina effective limit instance count ke saath badhti jaati hai.
:::

:::qa
Kya rate limiter ko API gateway par rakhne se problem apne aap solve ho jaati hai?
---
Sirf tab jab sabhi gateway replicas ek central counter store jaise Redis ko share karti hon. Local in-memory counters wali char gateway replicas phir bhi `40` requests allow karengi, bas app tier ke bajaye edge par.
:::

:::qa
Shared Redis counter update karte waqt race conditions kaise rokte hain?
---
Read, increment, aur TTL assignment ko ek single atomic Redis Lua script (`EVAL`) ke andar chalao ya `INCR` ke saath `EXPIRE` use karo. Redis har Lua script ko apne single-threaded event loop par atomically chalata hai, jisse concurrent requests purani ginti nahi padh paatin.
:::

:::qa
Jab har API request Redis check karti hai to latency par kya asar padta hai?
---
In-AZ co-located Redis call request latency mein lagbhag `0.5–1.5 ms` jodta hai. Bahut bade scale par network round-trips aur kam karne ke liye gateways local token allowances ko periodically sync kar sakti hain (thodi strictness chhodkar Redis load kam karne ke liye).
:::

:::qa
Redis cluster down hone par rate limiter ko kaise behave karna chahiye?
---
Aapko `fail_open` (requests aage jaane do, ya ek generous local emergency cap lagao) aur `fail_closed` (`503`/`429` se reject karo) mein se ek chunna hota hai. Public read APIs aksar self-inflicted outage se bachne ke liye fail open hoti hain, jabki auth aur billing endpoints aksar fail closed rehte hain.
:::

## Problems

Distributed rate limiting, Redis atomicity, aur HTTP `429` headers par yeh official docs padho:

1. [Redis Rate Limiting Pattern](https://redis.io/glossary/rate-limiting/)
2. [Redis Lua Scripting](https://redis.io/docs/latest/develop/interact/programmability/eval-intro/)
3. [AWS API Gateway Throttling](https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-request-throttling.html)
4. [HTTP 429 Too Many Requests (MDN)](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/429)
5. [HTTP Retry-After Header (MDN)](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Retry-After)
6. [HTTP Semantics (RFC 9110)](https://www.rfc-editor.org/rfc/rfc9110.html)
