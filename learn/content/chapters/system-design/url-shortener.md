---
title: URL shortener
slug: url-shortener
section: system-design
description: "100M short links ke liye kam se kam 5 base-62 characters (916M space > 100M) chahiye; redirects Redis par 1 hop ya database par 2 hops mein chalte hain."
tags: [url, redirect, base62]
code: none
---

## Why it matters

URL shortener sabse saaf system design interviews mein se ek hai kyunki API bahut chhoti hai (`POST /links` aur `GET /{code}`), phir bhi yeh key-space math, read-heavy caching, collision handling, aur write isolation test karti hai. Is lesson ke baseline mein—`62`-character alphabet (`0-9`, `a-z`, `A-Z`) ke saath `100,000,000` short links—`4` characters sirf `14.78M` codes dete hain (kam hain), isliye kam se kam code length `5` (`62^5 = 916,132,832` codes) chahiye. Redirect path par cache hit `1` internal hop mein jawab deti hai, jabki cache miss `302 Found` dene se pehle `2` internal hops (cache + database) leti hai.

## Definition

URL shortener ek chhote, URL-safe token ko lambe destination URL se map karta hai:

- **Base-62 key space:** `62` characters (`0-9`, `a-z`, `A-Z`) use karta hai. Length `L` par kul combinations `62^L` hote hain. `100M` links (`100,000,000`) ke liye `62^4 = 14,776,336 < 100M`, jabki `62^5 = 916,132,832 > 100M`, isliye `L = 5` kaafi hai (aur `L = 4` `10M` ke liye theek hai).
- **Random vs. sequential codes:** Base-62 mein sequential IDs kabhi collide nahi hote, par koi bhi agla link (`aB001 -> aB002`) guess karke aapki link volume ka andaza laga sakta hai. Random codes growth chhupate hain, par collision par `UNIQUE` check aur retry maangte hain.
- **Redirect hops & async analytics:** `code -> long_url` ko chhota aur read-optimized rakho (`1` hop Redis hit par, `2` DB fallback par). Redirect row par kabhi synchronously click count `UPDATE` mat karo; click events queue/stream par asynchronously bhejo.

## Example

Interview mein **brute**, **better**, aur **optimal** ke order mein samjhao:

- **Brute:** Ek single database `BIGINT` ID auto-increment karo, Base-62 mein encode karo, har `GET /{code}` par PostgreSQL hit karo, aur redirect ke dauran synchronously `UPDATE links SET clicks = clicks + 1` chalao. Predictable codes business metrics leak karte hain, viral link primary DB ko gira deta hai, aur click writes read path par row-lock contention laati hain.
- **Better:** `code` par `UNIQUE` index ke saath random `5`-character Base-62 codes (`62^5 ≈ 916M` space) banao, conflict par retry karo, aur PostgreSQL ke aage Redis cache lagao. Redirect hits `1` hop (`~1–2 ms`) par aa jaati hain, par analytics ko `302` response nahi rokna chahiye.
- **Optimal:** Non-overlapping ID ranges pre-allocate karo (ya Key Generation Service / `UNIQUE` constraint ke saath random `5–7` char codes use karo), hot `code -> long_url` mappings Redis mein cache karo (hit par `1` hop, miss par `2`), `Location` ke saath `302 Found` lautao (ya CDN caching chahiye to `301`), aur click events offline aggregation ke liye Kafka/SQS par asynchronously bhejo.

:::diagram
title: Redirect Redis par 1 hop ya database par 2 hops mein chalta hai
caption: Client GET /{code} maangta hai. Redirect service pehle Redis check karti hai (hit par 1 hop) aur miss par hi PostgreSQL padhti hai (2 hops), phir async click bhejkar HTTP 302 Location lautati hai.
lane: client | redirect api | redis cache (1 hop)
lane: redirect api | postgres store (2 hops)
:::

Yahan HTTP create/redirect contract, relational schema, aur response headers hain:

```http
POST /v1/links HTTP/1.1
Host: sho.rt
Content-Type: application/json

{ "long_url": "https://example.com/courses/system-design/url-shortener" }
```

```http
HTTP/1.1 302 Found
Location: https://example.com/courses/system-design/url-shortener
Cache-Control: private, max-age=60
```

```sql illustrative
CREATE TABLE short_links (
  code        VARCHAR(12) PRIMARY KEY,
  long_url    TEXT NOT NULL,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);
-- click_counts ko is row par nahi, alag async analytics pipeline mein rakho
```

| Metric | Assumption | Result |
| --- | --- | --- |
| Base-62 length `L = 4` | `62^4` combinations | `14,776,336` codes (`< 100M`, `10M` ke liye sahi) |
| Base-62 length `L = 5` | `100M` need ke liye `62^5` combinations | `916,132,832` codes (`~9.16x` headroom) |
| Storage for `100M` links | `~500 bytes` per row (`code + url + index`) | `~50 GB` raw data |
| Cache hit redirect | `80–90%` hot links Redis mein | `1` internal hop (`~1–2 ms` + `302`) |
| Cache miss redirect | Cold link Redis mein nahi hai | `2` internal hops (Redis + DB, `~10–20 ms`) |

## Dry run

`100M` target links ke liye link creation aur redirection dono trace karo. Pehle capacity sizing `62` ki powers ginti hai: `62^1 = 62`, `62^2 = 3,844`, `62^3 = 238,328`, `62^4 = 14,776,336` (abhi bhi `< 100,000,000`), aur `62^5 = 916,132,832` (`>= 100,000,000`), isliye service length `5` (jaise `k9P2x`) chunti hai. `POST /v1/links` par API `short_links` mein `(code='k9P2x', long_url='...')` insert karti hai aur Redis warm karti hai (`SET url:k9P2x ... EX 86400`). Baad mein ek user `GET /k9P2x` click karta hai. Redirect API Redis check karti hai (`1` hop): **cache hit** par woh PostgreSQL ko chhue bina turant `Location: https://...` ke saath `302 Found` lautati hai. **Cache miss** par woh PostgreSQL (`2`nd hop) padhti hai, agli clicks ke liye Redis bharti hai, queue par async click event bhejti hai, aur `302 Found` lautati hai. (Client ka destination website par jaana hamari service ke bahar ka hop hai.)

## Common mistakes

- `62^5 = 916.13M` calculate kiye bina `100M`-link requirement ke liye length `4` (`14.78M` codes) chun lena.
- `GET /{code}` ke dauran `short_links` table par synchronously `clicks = clicks + 1` `UPDATE` chalana, jisse har read ek database write lock ban jaati hai.
- Public links par Base-62 mein sequential auto-increment counter dikhana, jisse competitors aapka traffic scrape kar sakein aur agle URLs guess kar sakein.
- Jab aapko server-side click tracking chahiye ho tab `301 Moved Permanently` lautana (`301` browsers mein cache ho jaata hai aur repeat clicks aapke server par aati hi nahi).
- Client ki destination website par aakhri request ko internal service hop ginna; internal hops `1` (cache) aur `2` (cache + DB) hain.

## Summary

- **Key-space math:** `62` characters ke saath `100M` links ko length `5` (`62^5 = 916,132,832 > 100M`) chahiye, jabki `10M` links length `4` (`14.78M`) mein aa jaate hain.
- **Random vs. sequential:** Random codes enumeration rokte hain (kabhi-kabhar collision retry ke saath); sequential counters collision-free hain par guess kiye ja sakte hain.
- **Redirect hops:** Cache hit `1` internal hop (Redis) leti hai, aur cache miss `2` internal hops (Redis + database) leti hai.
- **301 vs. 302:** Jab server par clicks ginne hon to `302 Found` use karo; `301` sirf tab use karo jab browser/CDN caching analytics se zyada zaroori ho.
- **Async analytics:** `short_links` ko chhota (`code`, `long_url`) rakho aur click events asynchronously bhejo taaki reads write locks par na atkein.

## Practice

1. Agar ek company ko sirf `10,000,000` short URLs chahiye, to minimum Base-62 code length kya hogi, aur `5` yahan kyun nahi lagta?

:::answer
Length `4` kaafi hai kyunki `62^4 = 14,776,336 > 10,000,000`. Length `5` (`916M`) sirf tab chahiye jab zaroorat `14.78M` se upar ho, jaise `100,000,000`.
:::

2. `GET /{code}` handler ke andar `UPDATE short_links SET clicks = clicks + 1` chalane se kyun bachna chahiye?

:::answer
Ek viral short link par har second hazaaron clicks aa sakti hain. Har redirect par ek hi row ko synchronously update karne se bhaari database row-lock contention hoti hai aur `1`-hop cache read dheemi database write ban jaati hai. Iske bajaye click events asynchronously queue par bhejo.
:::

3. `302 Found` ke muqable `301 Moved Permanently` server-side click analytics par kya asar daalta hai?

:::answer
Browsers aur CDNs `301 Moved Permanently` ko aggressively cache kar lete hain aur repeat clicks ko aapke server par bheje bina local se redirect kar dete hain—jisse aapki analytics clicks kam ginti hai. `302 Found` (controlled `Cache-Control` ke saath) requests ko aapke redirect tier par laata rehta hai.
:::

## Interview Q&A

:::qa
100 million URLs ke liye minimum short code length kaise calculate karte hain?
---
Base-62 alphabet (`0-9`, `a-z`, `A-Z`) use karke `62` ko tab tak multiply karo jab tak `62^L >= 100,000,000` na ho jaaye. `62^4 = 14,776,336` chhota hai, jabki `62^5 = 916,132,832` `100M` se `~9x` headroom ke saath bada hai—isliye minimum length `5` hai.
:::

:::qa
Random codes use karne chahiye ya auto-incrementing counter?
---
Public links ke liye random codes (ya pre-generated Key Generation Service) use karo taaki bahar ke log agla URL guess na kar sakein aur na hi aapke daily link creation ka andaza laga sakein. Sequential Base-62 counters internal admin links ke liye theek hain jahan enumeration ki chinta nahi.
:::

:::qa
Random 5-character codes banate waqt collisions kaise handle karte hain?
---
Database mein `code` par `PRIMARY KEY` ya `UNIQUE` constraint lagao. Agar `INSERT` unique-violation error (PostgreSQL mein `23505`) dekar fail ho, to naya random code bana kar retry karo—jo `916M` space khali rehne tak bahut kam hota hai.
:::

:::qa
Cache hit 1 hop aur miss 2 hops kyun hota hai?
---
Cache hit par Redirect API Redis (`1`st hop) check karke turant `Location` header ke saath `302 Found` lautati hai. Cache miss par woh Redis (`1`st hop) check karti hai, phir PostgreSQL (`2`nd hop) par jaati hai, Redis warm karti hai, aur phir `302 Found` lautati hai.
:::

:::qa
Redirects ko dheema kiye bina click analytics ko kaise scale karte hain?
---
`short_links` table ko sirf `(code, long_url, created_at)` tak seemit rakho aur `{code, timestamp, referrer}` event ko asynchronously Kafka ya SQS par publish karo (ya memory mein batch karo), taaki background consumers analytics store mein counts jod sakein.
:::

## Problems

HTTP redirects, Redis caching, aur PostgreSQL unique constraints par yeh official docs padho:

1. [HTTP 302 Found (MDN)](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/302)
2. [HTTP 301 Moved Permanently (MDN)](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/301)
3. [HTTP Semantics — Redirection 3xx (RFC 9110)](https://www.rfc-editor.org/rfc/rfc9110.html#name-redirection-3xx)
4. [PostgreSQL Unique Constraints](https://www.postgresql.org/docs/current/ddl-constraints.html#DDL-CONSTRAINTS-UNIQUE-CONSTRAINTS)
5. [Redis Caching Patterns](https://redis.io/docs/latest/develop/use/client-side-caching/)
6. [DynamoDB Key Design](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/bp-partition-key-design.html)
