---
title: Rate limiting
slug: rate-limiting
section: system-design
description: "Token bucket 5 tokens pe 5 calls allow aur 2 HTTP 429 se reject karti hai; capacity 4 ki leaky bucket 3 units spill karti hai."
tags: [rate-limit, token-bucket, leaky-bucket]
code: none
---

## Why it matters

Bina rate limiting ke ek akela noisy caller ya retry storm sabhi doosre users ke liye threads, database connections, aur downstream quotas khatam kar sakta hai. Rate limiter tay karta hai ki ek caller ek time window mein kitni requests bhej sakta hai aur limit paar hone par `429 Too Many Requests` (`500` kabhi nahi) lautata hai. Interview mein aapko sahi algorithm—bursts ke liye **token bucket** ya steady pacing ke liye **leaky bucket**—chunna aur exact math dikhana hota hai. Is lesson ke model mein: `5` tokens aur `7` calls par `5` allow aur `2` reject hote hain, jabki capacity `4`, leak `1`/tick, aur `3, 3, 3` arrivals wali leaky bucket `3` spill karti hai aur `4` rakhti hai.

## Definition

Rate limiting har caller ke budget ko do classic algorithms se control karti hai:

- **Token bucket:** Ismein `capacity` (`5`) tak tokens rehte hain jo steady rate (`R` tokens/sec) par refill hote hain. Har allowed request `1` token kharch karti hai; jab tokens `0` ho jaayein, to aage ki calls `429` se reject hoti hain. Yeh chhote bursts allow karti hai.
- **Leaky bucket:** Yeh capacity `4` ki ek fixed-size FIFO queue hai jo constant rate (`1` unit/tick) par drain ("leak") hoti hai. Naye bursts bachi jagah bharte hain; capacity se upar aane wala traffic spill (`429`) ho jaata hai. Yeh spiky traffic ko smooth banati hai.
- **HTTP `429` + `Retry-After`:** Saaf rejection client ko rukne ka signal deta hai, jabki silent drop client se aur tez retries karwata hai.

## Example

Interview mein **brute**, **better**, aur **optimal** ke order mein samjhao:

- **Brute:** Koi per-caller cap na rakhna, ya fixed-window counter (`INCR key`) lagana jo minute ke ant par reset ho. Caller `11:59:59` par `5` requests aur `12:00:01` par `5` aur bhej sakta hai—yani `2` seconds mein `10` requests (`2x` boundary spike).
- **Better:** **Sliding window log** ya **leaky bucket** (`capacity = 4`, `leak = 1/tick`) use karo taaki bursts smooth hon. Leaky bucket downstream spikes rokti hai, par strict fixed drain rate un chhote bursts ko bhi delay karta hai jinhein token bucket aaram se handle kar leti.
- **Optimal:** Redis mein atomic Lua script (`HMGET` `tokens`, `last_refill_ms`) se **token bucket** chalao, `(now - last) * rate` se `capacity` tak refill karo, allow par `1` token kato, aur reject par `429 Too Many Requests` ke saath `Retry-After` aur `X-RateLimit-Remaining` headers bhejo.

:::diagram
title: Token bucket 5 calls allow aur 2 calls HTTP 429 se reject karti hai
caption: Saat requests ek 5-token wali bucket par aati hain. Calls 1 se 5 ek-ek token kharch karke backend tak jaati hain, jabki calls 6 aur 7 ko 0 tokens milte hain aur HTTP 429 milta hai.
lane: caller requests 1-5 | token bucket (5) | backend service
lane: caller requests 6-7 | empty bucket (0) | http 429 reject
:::

Yahan HTTP `429` contract, gateway policy YAML, aur Redis token-bucket state hai:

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
| Token bucket burst | `5` shuru ke tokens, `7` calls, `0` refill | `5` allowed, `2` rejected (`HTTP 429`) |
| Token bucket refill ke saath | `capacity = 5`, `refill = 1/sec`, `2 s` mein `7` calls | `7` allowed (`5 + 2` refilled) |
| Leaky bucket overflow | `capacity = 4`, `leak = 1/tick`, arrivals `3, 3, 3` | `3` spilled, `4` bucket mein bache |
| Fixed-window boundary spike | `limit = 5/min`, `:59 s` par `5` + `:01 s` par `5` | `2 s` mein `10` requests (`2x` burst) |
| Redis state per active user | `2` integers (`tokens`, `ts`) + key overhead | `~100 bytes/key` (`10M` users ≈ `1 GB`) |

## Dry run

Dono buckets ko step by step trace karo. Pehle **token bucket** `5` tokens se shuru hoti hai aur bina refill ke ek saath `7` calls dekhti hai. Calls `1` se `5` tokens ko `5` se `4, 3, 2, 1, 0` karti hain aur allow hoti hain (`allowed = 5`). Call `6` ko `tokens = 0` milta hai aur woh `429` se reject hoti hai; call `7` ko bhi `tokens = 0` milta hai aur reject hoti hai (`rejected = 2`). Ab **leaky bucket** trace karo jiski `capacity = 4`, `leak = 1/tick`, shuru mein `water = 0`, aur arrivals `3, 3, 3` hain:
- **Tick 1:** Leak `max(0, 0 - 1) = 0`; jagah = `4`; `3` liya; `water = 3`, `spilled = 0`.
- **Tick 2:** Leak `3 - 1 = 2`; jagah = `2`; `3` mein se `2` liya; `water = 4`, `spilled = 1`.
- **Tick 3:** Leak `4 - 1 = 3`; jagah = `1`; `3` mein se `1` liya; `water = 4`, `spilled = 1 + 2 = 3`.

Ant mein leaky bucket ka haal: `3` spilled, `4` held.

## Common mistakes

- Quota paar hone par `429 Too Many Requests` ke bajaye `500 Internal Server Error` lautana, jisse clients aur zyada retry karte hain.
- `429` response mein `Retry-After` header na bhejna, jisse client ko pata nahi chalta kab dubara try kare.
- Fixed-window counter use karna aur minute boundary par aane wale `2x` burst ko bhool jaana.
- Token bucket (jo `capacity` tak bursts allow karti hai) aur leaky bucket (jo constant drain rate rakhti hai) ko ek samajhna.
- Calls ko bina `429` diye chupchaap drop kar dena, jisse API consumers ke liye debugging namumkin ho jaati hai.

## Summary

- **Token bucket:** `5` tokens se shuru hokar `7` burst calls par `5` allow karti hai aur `2` ko `HTTP 429` se reject karti hai.
- **Leaky bucket:** `capacity = 4`, `leak = 1/tick`, aur `3, 3, 3` arrivals par `3` units spill hoti hain aur `4` bachti hain.
- **Burst vs. smooth:** Token bucket capacity tak bursts allow karti hai; leaky bucket bursts ko steady drain rate mein badalti hai.
- **Sahi signal:** Zyada calls ko hamesha `429 Too Many Requests` aur `Retry-After` header se roko, kabhi `500` ya silent drop se nahi.
- **Fixed-window ki kami:** Burst-sensitive endpoints par naive fixed windows se bacho kyunki boundary par traffic double ho sakta hai.

## Practice

1. Ek token bucket ki `capacity = 5` hai, shuru mein full hai, aur `1` token/sec refill hoti hai. Agar `0` seconds mein `7` calls aayein to kitni allow aur kitni reject hongi? Agar `7` calls `2` poore seconds mein fail kar aayein to?

:::answer
`0` seconds mein (bina refill) `5` calls allow hongi aur `2` `429` se reject hongi. `2` poore seconds mein `2` naye tokens refill ho jaayenge, isliye saari `7` calls allow hongi.
:::

2. Ek leaky bucket ki `capacity = 4`, `water = 0` hai, aur har tick `1` unit leak hoti hai. Agar arrivals `4, 2, 2` hon, to kitna spill hoga aur kitna paani bachega?

:::answer
Tick 1: `0 -> 0`, `4` liya (`water = 4`, `spilled = 0`). Tick 2: leak hokar `3`, jagah `1`, `2` mein se `1` liya (`water = 4`, `spilled = 1`). Tick 3: leak hokar `3`, jagah `1`, `2` mein se `1` liya (`water = 4`, `spilled = 2`). Kul spilled = `2`, bacha hua paani = `4`.
:::

3. Rate limiter ko `500` ke bajaye `429` kyun lautana chahiye?

:::answer
`500` server crash dikhata hai, jisse client libraries apne aap retry karti hain aur quota limit chhup jaati hai. `429 Too Many Requests` (`Retry-After` ke saath) client ko saaf kehta hai ki dheere chalo.
:::

## Interview Q&A

:::qa
Token bucket aur leaky bucket ke behavior mein mukhya farq kya hai?
---
Token bucket `capacity` tak chhote bursts allow karti hai jab tak tokens bache hon, isliye user-facing APIs ke liye best hai. Leaky bucket input spikes ke bawajood ek constant outflow rate rakhti hai, isliye fragile downstream workers ko bachane ke liye best hai.
:::

:::qa
Fixed-window counter window boundaries par `2x` traffic kyun jaane deta hai?
---
Agar limit `5` requests per minute hai, to caller `12:00:59` par `5` requests aur `12:01:01` par counter reset hote hi `5` aur requests bhej sakta hai. Dono windows `5` par rehti hain, par backend par `2` seconds mein `10` requests aati hain. Sliding-window ya token-bucket yeh edge spike rokte hain.
:::

:::qa
Har user ke liye background timer chalaye bina Redis mein token bucket kaise banate hain?
---
Redis hash mein sirf `tokens` aur `last_refill_ms` rakho. Har request par Lua script `elapsed = now - last_refill_ms` nikaalti hai, `elapsed * refill_rate` ko `capacity` tak jodti hai, `tokens >= 1` check karti hai, aur dono fields atomically update karti hai—koi background timer nahi chahiye.
:::

:::qa
Rate-limited response ke saath kaun se HTTP headers bhejne chahiye?
---
Status `429 Too Many Requests` ke saath `Retry-After` (agla token milne tak ke seconds), `X-RateLimit-Limit` (bucket capacity), aur `X-RateLimit-Remaining` (`0`) bhejo. Isse SDKs bina andaza lagaye sahi backoff kar paate hain.
:::

:::qa
10 million active users ke liye distributed token bucket ko kitni memory chahiye?
---
Har key mein do numbers (`tokens` aur `last_refill_ms`) aur Redis key overhead mila kar lagbhag `100` bytes lagte hain. `10 million` active users ke liye yeh lagbhag `1 GB` RAM hai, jo ek chhote Redis shard ya cluster mein aaram se aa jaati hai.
:::

## Problems

Rate-limiting algorithms, Redis atomicity, aur HTTP `429` semantics par yeh official docs padho:

1. [Redis Rate Limiting](https://redis.io/glossary/rate-limiting/)
2. [Redis Lua Scripting](https://redis.io/docs/latest/develop/interact/programmability/eval-intro/)
3. [AWS API Gateway Throttling](https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-request-throttling.html)
4. [HTTP 429 Too Many Requests (MDN)](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/429)
5. [HTTP Retry-After (MDN)](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Retry-After)
6. [HTTP Semantics (RFC 9110)](https://www.rfc-editor.org/rfc/rfc9110.html)
