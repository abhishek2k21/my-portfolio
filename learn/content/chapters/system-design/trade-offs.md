---
title: Trade-offs
slug: trade-offs
section: system-design
description: "80 cache hits (2 ms) + 20 misses (40 ms) kul 960 ms hote hain vs bina cache ke 4,000 ms, jahan 3,040 ms ki bachat ke badle 30s TTL ke andar stale read ka risk rehta hai."
tags: [trade-off, cache, latency]
code: none
---

## Why it matters

Har architecture choice ek cheez ko behtar karti hai aur doosri ko kharab. System design interview mein sirf faayda bolna ("caching tez karti hai") adhoora jawab hai—aapko **gain** aur **loss** dono numbers ke saath batane hote hain, aur yeh bhi ki kis haalat mein kaun si taraf jeetegi. Is lesson ke baseline mein—`100` sequential read units jahan origin call `40 ms` aur cache hit `2 ms` leti hai—`80%` hit rate (`80` hits, `20` misses) kul time ko `4,000 ms` se ghata kar `960 ms` kar deta hai, is keemat par ki `30 s` TTL ke andar `age = 10 s` par padha data purana (stale) ho sakta hai.

## Definition

Trade-off ek naape ja sakne wale faayde ko ek saaf failure ya staleness cost ke saath jodta hai:

- **Latency vs. freshness (caching):** Cache se dene par read time ghatta hai (`2 ms` vs. `40 ms`), par `age < ttl` (`10 s < 30 s`) wali koi bhi read stale data de sakti hai agar cache bharne ke baad origin badal gaya ho.
- **Read scaling vs. replication lag:** Read replicas jodne se read throughput badhta hai, jabki asynchronous replication se replica lag aata hai jahan user ko apna hi write turant nahi dikhta.
- **Write scaling vs. cross-shard queries:** Sharding har node ka data chhota karti hai, jabki bina shard key wali queries ko sabhi shards par scatter-gather karna padta hai.
- **Burst absorption vs. queue wait:** Queue lagane se spikes bina request drop kiye sambhalte hain, jabki aakhri requests ko buffer mein wait karna padta hai.

## Example

Interview mein **brute**, **better**, aur **optimal** ke order mein samjhao:

- **Brute:** `100%` reads seedha origin database par bhejna (`100 × 40 ms = 4,000 ms` kul read work). Har jawab `100%` taza rehta hai, par product catalogs ya menus jaise read-heavy traffic mein origin pighal jaata hai.
- **Better:** Har endpoint par bina staleness tolerance dekhe ek lamba static TTL (`300 s`) cache laga dena. Latency tezi se ghatti hai, par seat lock ya fee balance ko `300 s` cache ke peeche rakhne se double-selling aur galat charges hote hain.
- **Optimal:** **Selective caching** lagao **bounded TTLs aur active invalidation** ke saath—stale-tolerant reads (menus, profiles) ko `30 s` TTL (`80` hits × `2 ms` + `20` misses × `40 ms` = `960 ms`, `3,040 ms` bachat) par cache karo, aur freshness-critical reads (seat locks, payment balances) seedha origin par bhejo.

:::diagram
title: Cache hits origin shelf ko skip karte hain jabki misses origin cost dete hain
caption: Readers pehle tez counter list (2 ms) check karte hain. 80% hit rate 40 ms wali origin shelf ko skip karta hai, aur 3,040 ms latency bachat ke badle 30s TTL ke andar staleness deta hai.
lane: reader | cache counter (2 ms) | origin shelf (40 ms)
:::

Yahan HTTP `Cache-Control` contract, JSON freshness telemetry, aur cache policy YAML hai:

```http
HTTP/1.1 200 OK
Content-Type: application/json
Cache-Control: public, max-age=30, stale-while-revalidate=5
Age: 10
X-Cache: HIT
```

```json
{
  "resource": "campus_menu",
  "ttl_sec": 30,
  "age_sec": 10,
  "is_within_ttl": true,
  "may_be_stale": true,
  "latency_ms": 2
}
```

```yaml
caching_tradeoff_policy:
  menu_catalog:
    mode: cache_aside
    ttl_sec: 30 # 10s age valid hai (stale-tolerant)
    expected_hit_rate: 0.80
  seat_lock_and_fee:
    mode: bypass_cache
    ttl_sec: 0 # hamesha authoritative origin (40 ms) padho
```

| Metric | Assumption | Result |
| --- | --- | --- |
| Uncached origin baseline | `100` reads × `40 ms` origin | `4,000 ms` kul, `0 s` staleness |
| 80% cache hit workload | `80 × 2 ms` + `20 × 40 ms` | `960 ms` kul (`3,040 ms` bachat) |
| 50% cache hit workload | `50 × 2 ms` + `50 × 40 ms` | `2,100 ms` kul (`1,900 ms` bachat) |
| Freshness window (`age = 10 s`) | `ttl = 30 s`, `age < ttl` (`10 < 30`) | Cache HIT (`1` = stale ho sakta hai) |
| Expired entry (`age = 30 s`) | `ttl = 30 s`, `age < ttl` (`30 < 30` false) | Cache MISS (`0` = origin se refresh) |

## Dry run

`30`-second TTL ke neeche `100` sequential read requests aur ek `Age: 10` check trace karo. Bina cache ke sabhi `100` requests `40 ms` par origin par jaati hain (`100 × 40 = 4,000 ms`). `80%` hit rate wale cache ke saath, `80` requests cache hit karti hain (`80 × 2 = 160 ms`) aur `20` miss hokar origin par jaati hain (`20 × 40 = 800 ms`), jinka yog `160 + 800 = 960 ms` hota hai—yani `3,040 ms` ki bachat. (Agar hit rate `50%` ho jaaye, to `50 × 2 + 50 × 40 = 2,100 ms`.) Ab key cache hone ke `10` second baad aane wali ek hit dekho (`ttl = 30 s`). Kyunki `10 < 30` true hai (`1`), cache origin ko call kiye bina `2 ms` mein value de deta hai, matlab caller `30` seconds tak ki staleness maanta hai. Jaise hi `age` `30` ya `31` hota hai, `age < ttl` false (`0`) ho jaata hai, aur cache use miss maan kar `40 ms` mein origin se refresh karta hai.

## Common mistakes

- Caching ko sirf faayda ("latency `4,000 ms` se `960 ms` ho gayi") batana aur `30 s` staleness window ka zikr na karna.
- `960 ms` ko kisi ek user ka wait samajhna, jabki woh is model mein `100` requests ka kul read time hai.
- Inputs (`80` hits × `2 ms` + `20` misses × `40 ms`) yaad rakhe bina `960 ms` rat lena; `50/50` hit rate par total `2,100 ms` ho jaata hai.
- Zyada hit rate ke chakkar mein strong-consistency data (seat locks, account balances, fees) ko `30 s` TTL cache ke peeche rakhna.
- TTL ko `1 s` kar dena bina yeh samjhe ki misses badhne se total latency wapas `4,000 ms` ki taraf jaayegi aur origin par load badhega.

## Summary

- **Dono taraf naapo:** `80%` hit rate `100`-request read time ko `4,000 ms` se `960 ms` (`3,040 ms` bachat) karta hai, jabki `age = 10 s < 30 s` TTL par reads stale ho sakti hain.
- **Inputs se math chalti hai:** `50` hits aur `50` misses par kul time `2,100 ms` hota hai; hamesha hit rate, hit latency, aur miss latency bolo.
- **TTL boundary:** `age = 10 s` (`< 30 s`) par cache serve karta hai (`1`); `age >= 30 s` par entry expire (`0`) hokar taza origin data laati hai.
- **Workload fit:** Menus ya catalogs jaisi stale-tolerant reads (`2 ms`) cache karo, aur seat locks ya fees (`40 ms`) ke liye cache bypass karo.
- **Har jagah niyam:** Har distributed choice—replicas (throughput vs. lag), shards (scale vs. joins), queues (bursts vs. wait)—ek saaf trade-off rakhti hai.

## Practice

1. Agar cache hit `2 ms` leti hai, origin miss `40 ms` leti hai, aur `100` requests par `50%` hit rate (`50` hits, `50` misses) hai, to bina cache ke muqable kul latency kya hogi?

:::answer
Cached total `50 × 2 + 50 × 40 = 100 + 2,000 = 2,100 ms` hoga, jabki bina cache ke `4,000 ms` tha—yani `1,900 ms` ki bachat (`80%` hit rate par `3,040 ms` bachat se kam).
:::

2. `TTL = 30` seconds ke saath, kya `age = 30` seconds par aayi read valid cache hit mani jaayegi ya miss?

:::answer
Miss (`30 < 30` false hai). Jaise hi age `30`-second TTL par pahunchti ya usse aage jaati hai, cached copy expire ho jaati hai aur request origin par jaati hai.
:::

3. Ticket-booking seat lock ko `30`-second TTL cache kyun use nahi karna chahiye?

:::answer
Seat lock ko real-time accuracy chahiye. `10`-second purana cached `AVAILABLE` status (`2 ms`) dene se do buyers ek hi seat claim kar sakte hain, jisse double-sell hota hai jiska nuksan `38 ms` ki read bachat se kahin zyada hai.
:::

## Interview Q&A

:::qa
System design interview mein trade-off ko saaf tarike se kaise bolna chahiye?
---
Batao ki kya mila, kya khoya, aur dono ka pakka number do: "`30 s` cache lagane se `80%` hit rate par `100`-request read cost `4,000 ms` se `960 ms` ho jaati hai, par TTL ke andar reads `30 s` tak stale ho sakti hain."
:::

:::qa
Agar aap TTL ko 30 seconds se ghata kar 5 seconds kar dein to origin load aur total latency par kya asar padega?
---
Freshness behtar hogi (max staleness `30 s` se `5 s` ho jaayegi), par cache misses badhengi (jaise `100` mein se `20` se `50`), jisse kul latency `960 ms` se badhkar `2,100 ms` ho jaayegi aur origin database par load badhega.
:::

:::qa
30s TTL expire hone ka wait kiye bina low latency aur high freshness dono kaise paa sakte hain?
---
Safety TTL (`30 s`) ke saath active cache invalidation (har origin write par cache key delete ya update karna) use karo, ya `stale-while-revalidate` lagao taaki callers ko `2 ms` response mile aur background fetch key refresh kar de.
:::

:::qa
Caching ke alawa kisi aur system design trade-off ka example do.
---
Asynchronous read replicas read throughput badhati hain aur analytics ko primary se alag rakhti hain, par replication lag laati hain jahan jis user ne abhi profile update ki ho use thodi der purana data dikh sakta hai (jise read-your-own-writes routing se theek karte hain).
:::

:::qa
`80 * 2 + 20 * 40 = 960 ms` kisi ek user ki single-request latency kyun nahi hai?
---
`960 ms` `100` requests (`80` tez `2 ms` hits + `20` dheemi `40 ms` misses) ka kul yog hai. Ek akela user ya to hit par `2 ms` dekhta hai ya miss par `40 ms`—yani har request par average `9.6 ms`.
:::

## Problems

HTTP caching, replication trade-offs, aur Redis eviction/TTL policies par yeh official docs padho:

1. [HTTP Caching (RFC 9111)](https://www.rfc-editor.org/rfc/rfc9111.html)
2. [HTTP Cache-Control Header (MDN)](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Cache-Control)
3. [Redis Client-Side Caching](https://redis.io/docs/latest/develop/use/client-side-caching/)
4. [Redis Key Expiration (EXPIRE)](https://redis.io/docs/latest/commands/expire/)
5. [PostgreSQL Streaming Replication](https://www.postgresql.org/docs/current/warm-standby.html#STREAMING-REPLICATION)
6. [CloudFront Cache Behavior](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Expiration.html)
