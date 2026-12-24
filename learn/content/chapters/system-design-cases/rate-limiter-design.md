---
title: "Rate limiter"
slug: rate-limiter-design
section: system-design-cases
description: "Shared store mein ek atomic check. 64 bytes ki ek crore keys 640000000 bytes hain."
tags: ["rate-limiter","redis","token"]
code: none
---

## Why it matters

Ek single API server ki local memory mein rakha gaya rate limit tabhi toot jaata hai jab aap load balancer ke peeche do servers chalate hain. Har server sirf wahi requests ginta hai jo uske paas aati hain, jisse client har machine par poora budget kharch kar sakta hai.

Ek sahi distributed rate limiter ko sabhi API servers ke beech har key ke liye ek shared decision dena hota hai, aur woh decision atomic hona chahiye. Agar do concurrent requests dono "1 token remaining" padh kar alag-alag `0` likh dein, toh ek token par dono calls nikal jaayengi.

## Requirements

Jab caller ke paas budget bacha ho toh request allow honi chahiye, aur jab bucket khali ho toh HTTP `429 Too Many Requests` se reject honi chahiye—normal throttling par kabhi `500` error nahi aana chahiye. Chahe request kisi bhi API server par jaaye, wahi shared quota apply hona chahiye.

`Retry-After` jaise standard headers bhejna ache clients ko backoff karne mein madad karta hai. Admin dashboards, dynamic rule-editing UIs, aur billing tier management is design ke scope se bahar hain taaki hum hot request path par focus kar sakein.

## Estimates

Maan lete hain 1 crore (10 million) active keys hain (jaise user IDs ya API keys), aur har key lagbhag 64 bytes state leti hai—key string, bache tokens, aur last-refill timestamp ke liye. Yeh total 640,000,000 bytes, yaani overhead se pehle lagbhag 640 MB banta hai, jo ek memory-optimized Redis node ya chhote sharded cluster mein aasani se fit ho jaata hai.

| Assumption | Value |
| --- | --- |
| Keys | 10000000 |
| Bytes per key | 64 |
| State bytes | 640000000 |
| Bucket size | 10 tokens |
| Refill | 1 token each second |

10 tokens ki capacity aur 1 token per second ke refill rate wale token bucket mein, jo user `0` par 3 seconds rukta hai use 3 tokens wapas mil jaate hain, aur idle users kabhi 10 se zyada tokens jama nahi kar paate. Dhyan rahe ki keys guna bytes sirf memory batata hai; Redis CPU aur network bandwidth size karne ke liye aapko peak requests per second alag se nikaalna hota hai.

## High-level design

API servers bilkul stateless rehte hain. Protected handler chalane se pehle API gateway ya middleware caller ki key ko ek shared in-memory token store (jaise Redis) par bhejta hai aur allow-ya-reject faisle ka wait karta hai.

:::diagram
title: Every API server asks one limiter
caption: The API servers do not keep their own counters. Each request asks the shared store to spend one token for that user. An empty bucket returns 429.
lane: API server | user key | shared token store
lane: empty bucket | 429 | client
:::

Agar store token de deta hai toh request backend tak jaati hai; agar bucket khali hai toh API turant client ko `429 Too Many Requests` return kar deti hai.

## Deep dive

Har caller key ke liye remaining token count aur `last_refill_ts` ko ek hi hash ya value mein saath store karo. Har request par limiter ko dono fields padhni hoti hain, `last_refill_ts` se beete seconds nikaal kar `elapsed * refill_rate` jodna hota hai (10 par cap karke), aur agar kam se kam 1 token bacha ho toh 1 ghataana hota hai.

API server se pehle `GET` aur phir `SET` chalane par classic race condition aati hai: do simultaneous requests handle karne wale do API servers dono `1` token bacha padh lenge, dono `0` compute karenge, aur dono call ko allow kar denge. Poora refill-and-spend logic ek atomic Redis Lua script (ya single-threaded atomic command) ke andar chalane se yeh race poori tarah khatam ho jaati hai kyunki Redis Lua scripts ko bina interleaving ke sequentially execute karta hai.

Aapko pehle hi decide karna hota hai ki agar shared store unreachable ho jaaye toh limiter kya karega. Fail open (Redis down hone par requests allow karna) cache outage ke dauran genuine users ke liye availability bachata hai, jabki fail closed (`429` ya `503` return karna) kamzor downstream databases ko unthrottled flood se bachata hai. Yeh design fail closed chunta hai kyunki origin ko bachana limiter ka main kaam hai. Outage ke dauran local per-process counters par fallback karne se bachein kyunki woh instances ke beech drift ho jaate hain.

## Trade-offs

State ko ek shared Redis store mein centralize karne se saare API servers par accurate global counts milte hain, lekin har incoming request par ek network round trip (aam taur par 0.5–2 ms) judta hai aur Redis availability critical ban jaati hai. Counters ko local process memory mein rakhna us network hop ko bachata hai, par effective rate limit ko API instances ki ginti se guna kar deta hai.

Limiter store degraded hone par fail closed karne se backend services overload se bachti hain, lekin Redis outage ke dauran genuine traffic bhi block ho jaata hai. Fail open rakhne se API outage mein bhi chalti rehti hai, par downstream services bursts ya abuse ke liye khul jaati hain.

Aakhir mein, authenticated `user_id` ke bajaye client IP jaisi moti key chunne se state memory kam lagti hai aur unauthenticated endpoints bhi bach jaate hain, lekin ek corporate NAT ya mobile carrier gateway ke peeche baithe hazaaron genuine users bina wajah throttle ho sakte hain.

## Summary

- Do ya zyada API servers chalte hi per-process rate-limit counters fail ho jaate hain; state ek shared store mein rehni chahiye.
- 64 bytes per key par 1 crore keys ka matlab 640 MB raw state hai, jo memory mein aasani se fit hota hai.
- 10 tokens ka bucket jo 1 token/sec se refill ho, bursts ko limit karta hai aur steady traffic ko smooth rakhta hai.
- Refill, cap, aur decrement ko ek atomic Lua script ya single-threaded command mein chalao—kabhi alag `GET` phir `SET` mat karo.
- Store unreachable hone par pehle se decide karo ki fail closed (backends bachane ke liye) karoge ya fail open (availability ke liye).

## Practice

1. 64 bytes per key par 10,000,000 rate-limiter keys kitni memory leti hain?

:::answer
Redis data-structure overhead se pehle 640,000,000 bytes (lagbhag 640 MB) ki raw key-value state.
:::

2. Concurrency mein API server se `GET` ke baad `SET` chalana fail kyun hota hai?

:::answer
Do API servers ek saath `1` remaining token padh sakte hain aur dono `0` write kar sakte hain, jisse ek token par do requests pass ho jaati hain.
:::

3. Jab shared token store unreachable ho jaaye toh yeh design kaise behave karta hai, aur kyun?

:::answer
Yeh limit bypass karne ke bajaye `429` return karke fail closed karta hai, taaki unthrottled bursts serve karne ke bajaye downstream services ki suraksha ko priority mile.
:::

## Interview Q&A

:::qa
Rate-limit counters ko har API server ki local memory mein kyun nahi rakhte?
---
Har API process ki apni isolated memory hoti hai, isliye jis client ki requests N servers par round-robin hoti hain use N guna quota mil jaata hai.
:::

:::qa
Token bucket check ke kaun se exact steps atomic hone chahiye?
---
Current tokens aur timestamp padhna, 10 par cap karke elapsed refill jodna, `tokens >= 1` check karna, aur 1 ghataana—yeh sab ek atomic unit (jaise Redis Lua script) mein chalna chahiye.
:::

:::qa
Har key ke 64 bytes mein kaun se fields store hote hain?
---
Key identifier, bacha hua token count (ya float), aur last refill ka timestamp. Asli memory usage Redis encoding aur key length ke hisaab se thoda badal sakta hai.
:::

:::qa
Token bucket ko 10 tokens par cap kyun karte hain?
---
Cap ke bina ek idle user ghanton mein hazaaron tokens jama karke achanak ek bada burst bhej sakta hai jo backend ko ek saath baitha de.
:::

:::qa
Production system kab fail closed ke bajaye fail open chunega?
---
Jab rate limiter ek secondary abuse-prevention control ho aur Redis outage ke dauran saare genuine users ko block karna thodi der unthrottled traffic aane dene se zyada bura ho.
:::

## Problems

Is design mein use hone wale load balancers, caches, queues, aur storage primitives ke liye yeh reference docs padho.

1. [Elastic Load Balancing](https://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/how-elastic-load-balancing-works.html)
2. [CloudFront](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Introduction.html)
3. [SQS](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/welcome.html)
4. [DynamoDB partitions](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.Partitions.html)
5. [PostgreSQL high availability](https://www.postgresql.org/docs/current/high-availability.html)
6. [HTTP semantics](https://www.rfc-editor.org/rfc/rfc9110.html)
7. [HTTP status codes](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status)
8. [Redis client-side caching](https://redis.io/docs/latest/develop/use/client-side-caching/)
