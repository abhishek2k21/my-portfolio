---
title: "Caching"
slug: caching
section: system-design
description: "Cache-aside, TTL expiry, explicit invalidation, aur stampede protection ke saath read latency aur DB load kam karna."
tags: ["cache","ttl","invalidation"]
code: none
---

## Why it matters

Database source of truth hai, lekin har read par wahi menu ya product row disk aur query engine se dubara nikalna mehnga aur dheema hai. Ek in-memory copy rakhne se agla read millisecond ke andar laut aata hai. Lekin agar aap us copy ko expire ya delete na karein, toh user purana menu dekhta rahega jabki database mein price badal chuki hai. Do raaste saath chalte hain: TTL (time-to-live) jo clock se entry expire karta hai, aur explicit invalidation jo write ke turant baad stale key delete karta hai. Production mein yeh farq tab dikhta hai jab p99 read latency 2 ms hoti hai ya cache stampede DB ko gira deta hai.

## Definition

Cache ek tez, chhoti in-memory copy hai jo pehle compute ya fetch kiye gaye result ko rakhti hai taaki agle reads database ko na chhuein.

Cache hit ka matlab key memory mein fresh mili aur response turant laut gaya; database touch nahi hota. Cache miss ka matlab key missing ya expired hai, isliye app database se padhta hai, result return karta hai, aur cache ko naye TTL ke saath bharta hai. TTL woh maximum duration hai jab tak entry bina refresh ke valid maani jaati hai. Invalidation ka matlab write ke baad cache entry ko explicitly `DEL` ya update karna taaki stale data na rahe.

Cache stampede tab hota hai jab ek hot key expire ho aur dozens ya hundreds concurrent requests ek saath miss karke database par toot padein. Single-flight lock (request coalescing) aur probabilistic early refresh is bheed ko ek origin query tak simit rakhte hain.

Requirement yeh hai: repeated fresh reads database ko bypass karein, aur source update hone ke baad stale data zyada der tak serve na ho.

## Example

Brute ka matlab pehla seedha tarika hai. Brute design mein koi cache nahi hota: har read seedha primary database par query chalata hai. Traffic badhne par DB CPU aur connection pool saturate ho jaate hain aur p99 latency spikes aati hain.

Better ka matlab ek step aage hai, lekin ek badi kharabi ke saath. Better design mein app result ko Redis mein daal deta hai, par write path par `DEL` nahi chalata ya TTL bahut lamba (jaise 24 hours) rakh deta hai. Reads tez ho jaate hain, lekin price ya inventory badalne ke baad bhi users ghanton tak purana data dekhte hain.

Optimal ka matlab production-ready cache-aside architecture hai: short/medium TTL + write-time explicit invalidation + stampede ke liye single-flight lock. Neeche diya gaya diagram hit aur miss paths ko alag dikhata hai.

:::diagram
title: A hit never touches the database
caption: A cache hit returns directly from memory without touching the database. A miss reads the database and stores the result in cache with a TTL.
lane: Request | Cache Hit (Redis) | Return 200 JSON
lane: Request | Cache Miss (Redis) | Primary DB | Fill Cache (TTL 60s)
:::

Neeche ek realistic cache-aside contract hai jo read miss par Redis `SET` with TTL aur write par explicit `DEL` dikhata hai:

```json
{
  "cacheKey": "tenant:42:menu:v3",
  "ttlSeconds": 60,
  "value": {
    "items": [
      { "id": "sku-101", "name": "Masala Chai", "priceInr": 40 }
    ]
  },
  "storedAt": "2026-01-15T10:00:00Z"
}
```

Aur cache policy configuration mein TTL, eviction, aur single-flight stampede guard define hote hain:

```yaml
cache_policy:
  store: redis-cluster
  pattern: cache-aside
  ttl_seconds: 60
  jitter_seconds: 10
  maxmemory_policy: allkeys-lru
  stampede_guard: singleflight_lock
  invalidation_on_write: del_key
```

Ab capacity aur latency math dekho. Maan lo system 10,000 QPS serve karta hai aur cache hit ratio 95% hai. Sirf 5% misses (500 QPS) database tak jaate hain.

| Metric | Assumption | Result |
| --- | --- | --- |
| Total read traffic | 10,000 QPS steady load | 10,000 req/s |
| Cache hit traffic | 95% hit ratio (Redis 1.5 ms p99) | 9,500 QPS served in 1.5 ms |
| Cache miss traffic | 5% miss ratio (Postgres 25 ms p99) | 500 QPS hitting DB |
| Blended read p99 | `0.95 * 1.5 + 0.05 * 25` ms | ~2.7 ms average, 25 ms miss tail |
| Stampede without lock | 50 concurrent misses on 1 expired key | 50 DB queries at once |
| Stampede with single-flight | 1 leader queries DB, 49 wait on result | 1 DB query (49 saved) |

Trade-off yeh hai: lamba TTL database reads bachata hai, lekin stale data ki window badhata hai. Explicit invalidation data ko taaza rakhta hai, par writer se reliable delete signal maangta hai (agar delete fail ho jaaye toh TTL safety net ka kaam karta hai). Key design mein tenant ya user ID shamil karna zaroori hai jab data personalized ho, warna ek user ka menu doosre ko overwrite kar dega.

## Dry run

Maan lo `tenant:42:menu:v3` abhi cache mein nahi hai. Request 1 API server par aati hai aur Redis se `GET tenant:42:menu:v3` karti hai. Result `nil` milta hai (cache miss). Server single-flight lock leta hai, Primary DB se menu padhta hai (25 ms), aur Redis mein `SETEX` se 60s + random 0–10s jitter ke saath store karta hai. Request 1 ko `200 OK` milta hai.

Agle 50 milliseconds mein 49 aur requests aati hain; woh sab Redis cache hit paati hain (1.5 ms) aur DB ko touch nahi karti. Phir admin price 40 se 50 INR karta hai: write handler DB update karne ke turant baad Redis par `DEL tenant:42:menu:v3` chalata hai. Agli read phir miss karke DB se fresh 50 INR laati hai aur cache dubara bharti hai.

## Common mistakes

- Cache hit ko yeh samajhna ki data database se aaya hai; hit sirf memory copy return karta hai jab tak TTL ya invalidation na ho.
- Sab keys par ek hi exact TTL lagana bina jitter ke, jisse saari keys ek saath expire hokar thundering herd / stampede banati hain.
- Personalized data ko shared key (`menu` instead of `user:12:menu`) par store karna, jisse ek user ka data doosre ko dikhta hai.
- DB write ke baad cache key delete karna bhool jaana aur sirf lambe TTL par bharosa karna, jisse stale price ya inventory serve hoti hai.

## Summary

- **Cache-aside.** App pehle cache check karta hai; miss par DB padh kar TTL ke saath cache bharta hai, aur write par key delete karta hai.
- **Hit vs miss.** 95% hit ratio par 10,000 QPS mein se sirf 500 QPS database tak pahunchte hain, jisse DB load 20x ghat ta hai.
- **TTL + invalidation.** Invalidation writes ke baad freshness deta hai, aur TTL + jitter safety net deta hai agar delete miss ho jaaye.
- **Stampede control.** Hot key expire hone par 50 concurrent misses ko single-flight lock se 1 DB query mein collapse kiya jaata hai.
- **Key isolation.** Har alag tenant, locale, ya user variant ko cache key mein include karo taaki data leak ya overwrite na ho.

Agla chapter edge par rakhi CDN cache ko dekhta hai jo users ke geographic paas static aur cacheable responses serve karta hai.

## Practice

1. Agar ek system 10,000 QPS serve karta hai aur cache hit ratio 95% hai, toh kitni QPS primary database tak jaayengi?

:::answer
500 QPS. 95% (9,500 QPS) Redis cache hit se serve hoti hain aur sirf bachi hui 5% (500 QPS) cache miss hokar database par jaati hain.
:::

2. Write-through aur cache-aside mein write path par kya main farq hai?

:::answer
Cache-aside mein writer database update karke cache key ko delete (`DEL`) karta hai aur agla reader miss par cache bharta hai. Write-through mein writer database aur cache dono ko synchronously update karta hai, isliye write latency thodi zyada hoti hai par agla read hit hota hai.
:::

3. TTL ke saath random jitter (jaise `60s + 0..10s`) kyun add kiya jaata hai?

:::answer
Agar hazaaron keys ek saath load hui hon aur sabka exact 60s TTL ho, toh 60s baad woh sab ek hi second mein expire hongi aur database par massive spike (thundering herd) aayega. Jitter expiry times ko spread kar deta hai.
:::

4. Single-flight lock cache stampede ko kaise rokta hai?

:::answer
Jab ek expired key par 50 concurrent requests ek saath miss karti hain, single-flight sirf ek leader request ko database query chalane deta hai aur baaki 49 requests usi ek flight ka result wait karke share karti hain.
:::

## Interview Q&A

:::qa
Cache-aside mein write ke baad cache update karne ki jagah delete (invalidate) kyun karte hain?
---
Do concurrent writes agar alag order mein cache overwrite karein, toh purani value cache mein reh sakti hai aur database mein nayi value hogi. Write ke baad `DEL` karna zyada safe hai kyunki agla read fresh value database se laakar bharta hai.
:::

:::qa
Cache stampede kya hota hai aur ise kaise mitigate karte hain?
---
Jab ek popular key expire hoti hai aur kai requests ek saath miss karke database ko hit karti hain, use stampede ya thundering herd kehte hain. Mitigations mein single-flight request coalescing, TTL jitter, aur background probabilistic early refresh shamil hain.
:::

:::qa
Redis mein `allkeys-lru` aur `volatile-ttl` eviction policies mein kya farq hai?
---
`allkeys-lru` memory full hone par sabhi keys mein se least-recently-used key ko evict karta hai, chahe TTL set ho ya na ho. `volatile-ttl` sirf un keys ko evict karta hai jin par TTL laga hai aur sabse jaldi expire hone wali hain.
:::

:::qa
Kya cache database ka replacement ho sakta hai?
---
Nahi. Cache volatile in-memory copy hai jise eviction ya restart par drop kiya ja sakta hai. Primary database durable source of truth rehta hai; cache girne par miss rate badhega par data loss nahi hona chahiye.
:::

:::qa
Lambe TTL ka trade-off kya hai?
---
Lamba TTL cache hit ratio badhata hai aur DB load kam karta hai, lekin agar invalidation event miss ho jaaye toh stale data dikhne ki window badh jaati hai. Isliye critical data (prices, permissions) par short TTL + explicit invalidation use hota hai.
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
