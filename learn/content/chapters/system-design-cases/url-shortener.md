---
title: "URL shortener"
slug: url-shortener
section: system-design-cases
description: "Short code banao, 302 se redirect karo, aur mapping cache aur sharded store mein rakho."
tags: ["url-shortener","redirect","cache"]
code: none
---

## Why it matters

Chat messages, SMS, ya QR codes mein lambe links share karna aukha lagta hai. Product simple hai: ek lambe URL ko chhote short code mein badlo, aur jab koi visitor us code ko khole toh use original destination par redirect kar do.

Asli engineering challenge read-write asymmetry hai. Is system mein redirects link creations se 100 guna zyada hoti hain, isliye agar har redirect seedha database hit karega toh database connections bhar jaayengi jabki link creation abhi bhi normal dikhega. Aapko shuru se hi cache key, expiration handling, aur shard key sahi design karni hogi.

## Requirements

Users ek lamba URL `POST` karke short code pa sakein (ya URL khali/galat hone par `400 Bad Request`). `GET /{code}` par HTTP `302 Found` redirect milna chahiye jiska `Location` header original long URL par point kare, code na hone par `404 Not Found`, aur link expire hone par `410 Gone`.

Reads (`GET`) hot path hain aur fast tatha idempotent rehni chahiye—baar-baar `GET` karne par kabhi naya code nahi banna chahiye. User accounts, click analytics, aur custom domains is baseline design ke scope se bahar hain.

## Estimates

Maan lete hain har second 100 naye short codes bante hain aur har code par average 100 redirects aate hain. Isse read tier par 10,000 redirects per second bante hain. Har stored `(code, long_url, created_at, expires_at)` record 500 bytes ka maanein toh daily storage growth `100 * 500 * 86,400 = 4,320,000,000` bytes hogi—indexes se pehle lagbhag 4.3 GB per day, ya saal mein lagbhag 1.6 TB.

| Assumption | Value |
| --- | --- |
| New codes per second | 100 |
| Redirects per new code | 100 |
| Redirects per second | 10000 |
| Bytes per stored pair | 500 |
| Bytes stored per day | 4320000000 |
| Base62 codes of length 6 | 56800235584 |

Code length ke liye, 6 characters ka Base62 (`0-9`, `a-z`, `A-Z`) total `62^6 = 56,800,235,584` unique codes deta hai. 100 creations per second (saal mein lagbhag 3.15 billion) par 6 characters kai saal chalenge, jabki 5 characters (`916,132,832` codes) kuch hi mahino mein khatam ho jaayenge. Units par dhyan dein: 10,000 redirects per second hai, daily users nahi, aur 4.3 GB/day storage growth hai, request rate nahi.

## High-level design

Architecture do alag paths mein banta hai. Write path par API long URL validate karta hai, ek unique ID mint karta hai, use Base62 mein encode karke short code banata hai, aur mapping ko sharded database mein save karta hai. Read path par redirect service pehle distributed cache check karti hai aur sirf cache miss hone par database par jaati hai.

:::diagram
title: Create stores the pair, open redirects
caption: POST writes the long URL and the short code into the database. GET reads the code from the cache or the database and answers 302. The read path does not mint a new code.
lane: client | POST long URL | API | database
lane: client | GET code | cache or database | 302
:::

Database sabhi mappings ka durable source of truth rehta hai, jabki cache 10,000 redirects per second ka load uthata hai.

## Deep dive

Bina database round-trip retries ke collision-free short codes banane ke liye ek distributed ID generator (ya har API node ke liye pre-allocated ID ranges) se monotonically increasing numeric IDs lo aur har integer ko Base62 mein encode karo. Counter use karne se long URL hash karne ki zaroorat nahi padti, jisme collision hota hai ya same URL shorten karne wale do users ko ek hi code share karna padta hai.

Database table ko `short_code` (ya uski numeric ID) se shard karo taaki har redirect lookup poore cluster par scatter hone ke bajaye seedha ek shard par jaaye. Database ke aage Redis mein `short_code -> {long_url, expires_at}` store karo. Cache hit par agar `now < expires_at` hai, toh service bina database chhue turant `302 Found` return karti hai. Cache miss par woh owning shard query karti hai, milne par cache bharti hai, aur `302` deti hai.

Expiration ko dono tiers par dhyan se handle karna hota hai. Jab link ka `expires_at` timestamp beet jaaye, toh read path `410 Gone` return karti hai aur cache key delete kar deti hai. `404` responses ko lambi der cache mat karo (ya bas kuch seconds ka short negative TTL rakho), warna naya bana code creation ke turant baad broken dikh sakta hai. Aakhir mein, expire ya delete hone wale `302` mappings ke liye CDN par bharosa mat karo: payload sirf kuch sau bytes ka hai, aur stale CDN edge copy TTL expire hone tak users ko galat ya revoked destination par bhejti rahegi.

## Trade-offs

Database ke aage Redis lagane se 10,000 redirects per second saste aur sub-millisecond ho jaate hain, lekin agar cache invalidation database update se peeche reh jaaye toh haal hi mein expire ya delete hua link serve ho sakta hai. Cached value ke andar `expires_at` rakhne se API key evict hone se pehle hi expired links ko turant reject kar sakti hai.

Monotonic counter ko Base62 mein encode karne se creation par zero lookup overhead ke saath chhote aur collision-free codes milte hain, par codes sequential aur guessable hote hain. Random 6-character strings enumeration rokti hain, par key space bharne par collision checks (ya thode lambe codes) maangti hain.

Database ko `short_code` se shard karne par har redirect ek single-shard point lookup ban jaata hai, jo 100x zyada busy read path ke liye best hai. Iska trade-off yeh hai ki secondary queries—jaise "user X ke saare links dikhao"—ko har shard par scatter hona padta hai jab tak aap ek alag `user_id`-indexed table na rakhein.

## Summary

- Cold write path (`POST` create) ko hot read path (`GET` `302 Found` redirect) se alag rakho.
- 100 naye codes per second par 100 redirects each ka matlab 10,000 redirects per second hai; 500-byte records se roz 4.32 GB add hota hai.
- Base62 length 6 se 56.8 billion codes milte hain jo 3.15 billion/year par kai saal chalte hain, jabki length 5 jaldi khatam ho jaati hai.
- Redis mein `short_code -> {long_url, expires_at}` cache karo aur database ko `short_code` se shard karo.
- Expired links par `410 Gone` return karo aur mutable `302` mappings ko CDN edge par cache mat karo.

## Practice

1. Is design mein 100 new codes per second guna 100 redirects per code kya hai, aur unit kya hai?

:::answer
Read path par 10,000 redirects per second.
:::

2. Cache aur database shard dono ko `short_code` se key kyun karna chahiye?

:::answer
Kyunki hot path (`GET /{code}`) ek single short code lookup karta hai; dono ko `short_code` se key karne par cache hits `O(1)` rehte hain aur cache misses sirf ek database shard par jaate hain.
:::

3. Is workload ke liye Base62 length 5 kam kyun hai?

:::answer
`62^5 = 916,132,832` codes bante hain, jo 100 creations per second (saal mein lagbhag 3.15 billion codes) par kuch hi mahino mein khatam ho jaayenge.
:::

## Interview Q&A

:::qa
Do main request paths kaun se hain, aur unke traffic rates mein kya farq hai?
---
Write path (`POST`) ~100 req/s par naya short code banata hai, jabki read path (`GET`) ~10,000 req/s par code lookup karke `302` deta hai—100 guna zyada busy.
:::

:::qa
Redirect request sabse pehle kahan dekhti hai, aur miss hone par kya hota hai?
---
Woh `short_code` se keyed Redis cache check karti hai. Miss hone par woh us code ke owning database shard ko query karti hai, cache bharti hai, aur `302` (ya `404`/`410`) return karti hai.
:::

:::qa
`user_id` ke bajaye `short_code` se shard kyun karte hain?
---
`GET /{code}` kholne wala visitor sirf short code deta hai, creator ki `user_id` nahi. `user_id` se sharding karne par har cache-miss redirect ko sabhi shards par scatter-gather karna padega.
:::

:::qa
URL shortener mein HTTP `404` aur `410` ke beech kya farq hai?
---
`404 Not Found` ka matlab hai short code kabhi bana hi nahi tha, jabki `410 Gone` ka matlab hai link pehle maujood tha aur ab expire ya retire ho chuka hai.
:::

:::qa
Long URL ko hash karke short code kyun nahi banate?
---
Long URL hash karne par collisions aate hain jinke liye extra resolution logic lagta hai, aur same URL shorten karne wale do alag users ko ek hi code aur lifecycle share karna padta hai.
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
