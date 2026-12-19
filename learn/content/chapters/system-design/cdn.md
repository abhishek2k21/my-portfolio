---
title: "Content delivery network"
slug: cdn
section: system-design
description: "Edge caching, Cache-Control headers, cache key scoping, aur origin bandwidth bachat ka math."
tags: ["cdn","edge","origin"]
code: none
---

## Why it matters

Badi static file ya API response tab slow hota hai jab har byte ek door origin server se aata hai. CDN (Content Delivery Network) files ki copies user ke geographic paas wale edge PoPs (Points of Presence) par rakhta hai taaki round-trip time (RTT) kam ho. Jis machine par asli source file rehti hai use origin kehte hain. Edge hit par request origin ko touch kiye bina 15 ms mein laut aati hai. Edge miss par request origin tak jaati hai aur edge agle users ke liye response store kar leta hai. Production mein public images aur JS bundles edge se serve hote hain, jabki user-specific HTML par `Cache-Control: private` lagna chahiye warna ek user ka page doosre ko dikh jaayega.

## Definition

CDN globally distributed edge servers ka network hai jo cacheable content ko users ke paas store aur serve karta hai.

Edge woh nearest PoP server hai jo user ki request receive karta hai. Origin woh central server ya object store (jaise S3) hai jahan authoritative copy rehti hai. Cache hit ka matlab edge ke paas valid copy hai aur origin par koi request nahi gayi. Cache miss ka matlab edge par copy nahi ya expire ho chuki hai, isliye edge origin se fetch karke client ko deta hai aur local disk/memory mein store karta hai.

Cache key decide karti hai ki kaun si requests ek hi cached object share karengi. Default key `(host, path, query)` hoti hai; agar response `Accept-Encoding` ya `Authorization` par depend karta hai, toh `Vary` ya `Cache-Control: private` zaroori hai. Invalidation (purge) saare global edge PoPs par purani copy drop karne ko kehte hain, jo single Redis cache se dheema hota hai kyunki kai shehron tak propagate karna padta hai.

Requirement yeh hai: public assets door ke users ko fast milein aur origin bandwidth bache, jabki personalized responses kabhi shared edge par cache na hon.

## Example

Brute ka matlab pehla seedha tarika hai. Brute design mein har user seedha ek central origin server (jaise `us-east-1`) se 200 KB images aur JS bundles fetch karta hai. Door ke users ko 180 ms+ RTT lagta hai aur origin ka network egress bill aur CPU traffic ke saath linearly badhta hai.

Better ka matlab ek step aage hai, lekin ek kharabi ke saath. Better design mein CDN laga diya jaata hai, par HTML pages par `Cache-Control: private` nahi lagta ya asset URLs versioned nahi hote (`/app.js` bina hash ke). Isse ya toh logged-in user ka page doosre ko dikh jaata hai, ya deploy ke baad global purge delay ke karan purana JS serve hota rehta hai.

Optimal ka matlab production-ready CDN architecture hai: versioned static URLs (`/app.a1b2c3.js`) with `max-age=31536000, immutable`, dynamic/private routes par `Cache-Control: private, no-store`, aur origin misses kam karne ke liye Origin Shield. Neeche diya gaya diagram edge hit aur miss flow dikhata hai.

:::diagram
title: The edge answers a hit
caption: If the edge has a copy, the origin sees no request. A miss goes to the origin, and then the edge stores the response.
lane: Browser | Edge Cache (PoP) | Origin Shield | Origin (S3 / App)
:::

Neeche ek realistic HTTP response contract hai jo immutable static asset ke liye CDN headers dikhata hai:

```http
GET /assets/hero.8f3a2c.webp HTTP/1.1
Host: cdn.example.com

HTTP/1.1 200 OK
Content-Type: image/webp
Content-Length: 204800
Cache-Control: public, max-age=31536000, immutable
X-Cache: HIT
Age: 43200
```

Aur personalized user profile endpoint ke liye CDN rule aur header contract alag hota hai:

```yaml
cdn_behaviors:
  - path_pattern: "/assets/*"
    cache_policy: caching_optimized
    ttl_seconds: 31536000
    origin_shield: true
  - path_pattern: "/api/me/*"
    cache_policy: caching_disabled
    forward_headers: ["Authorization", "Cookie"]
    response_cache_control: "private, no-store"
```

Ab capacity, latency, aur egress bandwidth math dekho ek 200 KB image par 10,000 req/s traffic ke liye:

| Metric | Assumption | Result |
| --- | --- | --- |
| Total edge traffic | 10,000 req/s for 200 KB image | 2.0 GB/s total egress to users |
| Edge hit ratio | 90% served at nearest PoP (15 ms p99) | 9,000 req/s hit at edge |
| Origin miss traffic | 10% miss rate (180 ms p99 cross-region) | 1,000 req/s reach origin |
| Origin bandwidth saved | `9,000 req/s * 200 KB` | 1.8 GB/s saved (only 200 MB/s at origin) |
| Latency improvement | Edge 15 ms vs Origin 180 ms | 165 ms saved per cache hit (12x faster) |

Trade-off yeh hai: edge caching public bytes ke liye latency aur origin cost dono dramatically kam karta hai. Lekin global invalidation (`PURGE /menu.json`) saare PoPs tak pahunchne mein seconds le sakta hai, isliye static assets ke liye purge par rely karne ki jagah content-hashed filenames (`/app.8f3a2c.js`) use kiye jaate hain taaki har deploy par naya URL turant fresh mile.

## Dry run

Ek user Mumbai se `GET /assets/hero.8f3a2c.webp` request bhejta hai. DNS Anycast user ko Mumbai edge PoP par route karta hai. Pehli baar edge par file nahi hai (`X-Cache: MISS`), isliye edge Origin Shield se hokar `us-east-1` S3 origin se 200 KB fetch karta hai (180 ms), user ko deta hai, aur `max-age=31536000, immutable` ke saath local disk par store karta hai.

Agle second 9 aur users Mumbai se wahi image maangte hain. Edge PoP seedha memory/SSD se `X-Cache: HIT` aur `Age: 1` ke saath 15 ms mein response bhejta hai. Origin ne 10 mein se sirf 1 request dekhi aur 1,800 KB egress bacha liya. Wahin agar user `/api/me/orders` call kare, toh CDN behavior `caching_disabled` aur `private, no-store` dekh kar request seedha origin app par forward karta hai.

## Common mistakes

- Personalized ya authenticated HTML/JSON ko bina `Cache-Control: private` ke edge par cache karna, jisse ek user ka data doosre user ko leak ho jaata hai.
- Edge hits ko origin load mein ginna; 90% hit ratio par origin sirf 10% miss traffic dekhta hai.
- Unversioned filenames (`/bundle.js`) par lamba TTL lagana aur expect karna ki `PURGE` har sheher mein 0 ms mein effect dikha dega.
- `Vary` header ignore karna jab origin `Accept-Encoding: br` aur `gzip` par alag bytes bhejta ho.

## Summary

- **Edge vs origin.** CDN static aur cacheable copies user ke paas edge PoPs par rakhta hai; origin source of truth rehta hai.
- **Bandwidth & latency math.** 200 KB asset par 10,000 req/s aur 90% hit rate ke saath 1.8 GB/s origin egress bachta hai aur hit latency 180 ms se 15 ms ho jaati hai.
- **Private data safety.** User-specific responses par `Cache-Control: private, no-store` lagao taaki shared edge cache unhe kabhi store na kare.
- **Content-hashed URLs.** Global purge slow aur eventual hota hai; static assets ko `/app.<hash>.js` naam dekar `immutable` cache karo.
- **Origin Shield.** Ek intermediate shield layer rakhne se alag-alag edge PoPs ki duplicate misses ek origin fetch mein collapse ho jaati hain.

Agla chapter dikhata hai ki distributed databases replicas ke beech consistency levels kaise manage karte hain.

## Practice

1. Agar ek 200 KB file par 10,000 req/s aati hain aur CDN edge hit ratio 90% hai, toh origin par kitni req/s aur kitna bandwidth jaayega?

:::answer
10% misses matlab 1,000 req/s origin par jaayengi. `1,000 * 200 KB = 200 MB/s` origin egress hoga, jabki `9,000 * 200 KB = 1.8 GB/s` edge se serve hokar bach jaayega.
:::

2. Static JS/CSS assets par global CDN purge ki jagah content-hashed filenames (`/app.8f3a2c.js`) kyun prefer kiye jaate hain?

:::answer
Global purge saare edge PoPs tak propagate hone mein seconds ya minutes le sakta hai, jisse kuch users ko purana aur naya code mix mil sakta hai. Content-hashed filenames har build par naya URL banate hain, isliye purge ki zaroorat hi nahi padti aur `max-age=31536000, immutable` safe rehta hai.
:::

3. User-specific `/api/me/profile` response par kaunsa `Cache-Control` header lagana chahiye aur kyun?

:::answer
`Cache-Control: private, no-store` lagana chahiye taaki shared CDN edge servers us response ko store na karein aur ek user ka private profile doosre user ko na dikhe.
:::

4. Origin Shield CDN architecture mein kya problem solve karta hai?

:::answer
Bina Origin Shield ke agar 20 alag edge PoPs ek hi samay par ek asset miss karein, toh 20 requests origin par jaati hain. Origin Shield ek shared mid-tier cache ban kar un 20 misses ko 1 origin request mein collapse kar deta hai.
:::

## Interview Q&A

:::qa
CDN edge hit aur miss mein latency aur origin load ka kya farq hota hai?
---
Edge hit par response nearest PoP se ~10–20 ms RTT mein laut aata hai aur origin ko zero traffic milta hai. Miss par edge ko origin region tak jaana padta hai (150–200 ms+ RTT), phir edge `Cache-Control` rules ke hisaab se response ko aane wale users ke liye cache kar leta hai.
:::

:::qa
Agar ek authenticated page galti se CDN par cache ho jaaye toh kya risk hai?
---
Yeh ek severe data leak hai: User A ka personal dashboard ya session data edge key `/dashboard` par store ho jaayega aur User B ko dikh jaayega. Isse rokne ke liye private routes par `Cache-Control: private, no-store` aur CDN rule mein caching disabled rakhte hain.
:::

:::qa
`Cache-Control: max-age` aur `s-maxage` mein kya farq hai?
---
`max-age` browser aur shared caches dono par apply hota hai, jabki `s-maxage` sirf shared caches (CDN/proxy) par `max-age` ko override karta hai. Isse aap CDN par 1 hour (`s-maxage=3600`) aur browser par 60 seconds (`max-age=60`) rakh sakte hain.
:::

:::qa
CDN invalidation (purge) kyun immediate nahi hota aur iska alternative kya hai?
---
CDN mein duniya bhar mein hundreds of PoPs hote hain; sabko invalidation message bhejna aur confirm karna seconds leta hai. Isliye static assets ke liye URL versioning (`/v2/logo.png` ya content hash) use karte hain, aur `stale-while-revalidate` se background refresh karte hain.
:::

:::qa
Dynamic APIs ke liye CDN kaise madad kar sakta hai jab response cacheable na ho?
---
Even when `caching_disabled` ho, CDN edge PoPs TLS termination user ke paas karte hain aur edge-to-origin ke beech persistent, tuned TCP/HTTP2 connections rakhte hain, jisse TLS handshake RTT bachta hai aur tail latency kam hoti hai.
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
