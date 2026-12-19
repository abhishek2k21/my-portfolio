---
title: Ride dispatch
slug: ride-hailing
section: system-design
description: "Geo-indexed radius search poore shehar se 12 paas ke drivers nikaalti hai, aur atomic lock 1 free car pehli rider ko dekar doosri ko 0 deta hai."
tags: [dispatch, radius, lock]
code: none
---

## Why it matters

Jab ek rider pickup maangti hai, to aap poore shehar ke har driver ko scan nahi kar sakte, aur na hi ek hi pal mein do riders ko ek hi car book karne de sakte hain. Ride dispatch is kaam ko do alag kadmon mein baantta hai: **spatial supply discovery** (radius ke andar paas ke drivers dhoondhna) aur **exclusive car assignment** (ek free car par atomic lock lagana). Is lesson ke model mein—ek radius mein `12` paas ke drivers, `1` free car, aur `2` competing riders—pehli rider ko lock (`1`) milta hai aur doosri rider ko us car ke liye `0` milta hai.

## Definition

Ride dispatch real-time driver locations aur exclusive trip claims ko coordinate karta hai:

- **Geospatial radius (supply discovery):** Map ko cells (jaise Geohash ya H3 hexagons) mein baantta hai aur sirf pickup radius (`e.g. 3 km`) ke andar aane wale cells query karta hai. Is lesson mein radius `12` paas ke drivers lautata hai—ek chhota candidate set, poora shehar nahi.
- **Stale location caveat:** Kyunki drivers lagataar chalte hain aur GPS pings har kuch second mein aate hain, koi driver jo abhi radius se bahar gaya ho ya doosri trip le chuka ho, location TTL khatam hone tak in `12` candidates mein dikh sakta hai.
- **Atomic assignment lock:** `car_id` par ek chhota compare-and-set / `SET NX EX` lock (ya transactional `UPDATE ... WHERE status = 'AVAILABLE'`) taaki do concurrent riders kabhi ek hi car na book kar sakein.

## Example

Interview mein **brute**, **better**, aur **optimal** ke order mein samjhao:

- **Brute:** Drivers ke `(lat, lon)` ek relational table mein rakhna aur har ride request par full-table distance scan (`SELECT ... WHERE haversine(...) < 3km`) chalana, phir plain `read-then-write` se `driver.status = 'BUSY'` karna. Shehar bhar ka scan aur race conditions dono concurrent demand mein fail hote hain.
- **Better:** Drivers ko in-memory **Geohash / Redis GEO** store (`GEOSEARCH`) mein index karo taaki poora shehar scan kiye bina `12` paas ke drivers mil jaayein, phir app mein availability check karke likho. Spatial query tez hai, par atomic lock ke bina do riders ek saath `seats = 1` padh kar ek hi car book kar leti hain.
- **Optimal:** Live driver locations ko **Redis GEO** (ya city-sharded H3) mein `10 s` GPS TTL ke saath rakho, `12` paas ke candidates nikaalo, ETA ke hisaab se rank karo, aur top car ko **atomic conditional lock** (`SET lock:car:<id> rider_id NX EX 15` ya PostgreSQL `UPDATE ... WHERE status = 'FREE' RETURNING *`) se claim karo taaki rider 1 ko `1` mile aur rider 2 ko `0` milkar agle candidate par jaaye.

:::diagram
title: Radius search 12 drivers dhoondhti hai aur atomic lock 1 car assign karta hai
caption: Dispatch geo index se pickup radius ke andar 12 paas ke drivers nikaalta hai, phir ek atomic car lock lagata hai taaki rider 1 ko free car mile aur rider 2 ko 0 mile.
lane: competing riders | dispatch api | geo index (12) | atomic car lock
:::

Yahan HTTP dispatch contract, JSON response, aur relational atomic claim schema hai:

```http
POST /v1/rides/dispatch HTTP/1.1
Host: api.example.com
Content-Type: application/json

{
  "rider_id": "rdr_501",
  "pickup": { "lat": 12.9716, "lon": 77.5946 },
  "radius_km": 3
}
```

```json
{
  "ride_id": "ride_9910",
  "status": "MATCHED",
  "driver_id": "drv_108",
  "nearby_candidates": 12,
  "lock_ttl_sec": 15
}
```

```sql illustrative
-- Atomic claim: ek hi samay mein sirf 1 competing rider ke liye pass hoga
UPDATE drivers
SET status = 'DISPATCHED', current_ride_id = 'ride_9910'
WHERE driver_id = 'drv_108'
  AND status = 'AVAILABLE'
RETURNING driver_id;
```

| Metric | Assumption | Result |
| --- | --- | --- |
| Nearby supply (geo radius) | Geo/H3 index mein `3 km` radius | `12` candidate drivers (poora shehar nahi) |
| Competing riders on 1 free car | `1` free car, `2` concurrent riders | Rider 1 ko `1`, Rider 2 ko `0` |
| Driver GPS ping load | `100k` active drivers, har `4 s` pe ping | Geo store par `25,000` writes/sec |
| Redis GEO query latency | `12` drivers lautati `GEOSEARCH` | In-memory `~1–3 ms` p99 |
| Driver accept lock TTL | `15 s` offer window (`SET NX EX 15`) | Driver ignore kare to apne aap release |

## Dry run

Do riders (`rdr_501` aur `rdr_502`) ko trace karo jo ek hi ilake mein pickup maangti hain jahan geo index mein `3 km` radius ke andar `12` drivers hain, par sirf `1` car (`drv_108`) asal mein `AVAILABLE` hai. Pehle dono dispatch requests `GEOSEARCH` chalati hain aur `~2 ms` mein wahi `12` paas ke drivers paati hain. Phir dono `drv_108` ko claim karne ki koshish karti hain. Bina lock ke dono `seats = 1` padhti hain aur dono `MATCHED` return karti hain—ek car double-book ho gayi. Atomic lock (`SET lock:car:drv_108 rdr_501 NX EX 15` ya conditional `UPDATE ... WHERE status = 'AVAILABLE'`) ke saath `rdr_501` pehle pahunchti hai, lock (`1`) leti hai, aur `drv_108` ko `DISPATCHED` karti hai. Kuch milliseconds baad `rdr_502` wahi claim karti hai, use `0` (already locked) milta hai, aur woh turant agle available candidate par jaati hai—ya agar `12`-driver radius mein koi aur free car nahi hai to wait karti hai.

## Common mistakes

- Geo radius se mile `12` drivers ko poore shehar ke kul drivers ki ginti samajh lena.
- Yeh maan lena ki radius ke andar ke sabhi `12` drivers free hain; radius sirf paas ki supply dikhata hai, availability lock nahi karta.
- App memory mein `seats > 0` padh kar bina atomic lock ke alag se update likhna, jisse do riders ek hi car book kar leti hain.
- Har `4`-second ka GPS ping disk-backed relational database mein likhna, jabki live coordinates in-memory geo index mein chhoti TTL ke saath rehni chahiye.
- Driver ka phone offline hone par car lock ko hamesha ke liye pakde rakhna, `15`-second TTL (`EX 15`) na lagana.

## Summary

- **Two-step dispatch:** Pehle geo radius se shehar bhar ki supply ko `12` paas ke drivers tak chhota karo, phir `1` free car par atomic lock lo.
- **Exclusive claim:** `1` free car aur `2` competing riders ke saath atomic lock jeetne wale ko `1` aur doosre ko `0` deta hai.
- **Radius vs. status:** Geo radius sirf batata hai kaun physical roop se paas hai (`4 s` GPS staleness ke saath); availability ke liye atomic state check zaroori hai.
- **In-memory geo:** Full-table SQL scans ke bajaye Redis GEO ya sharded H3 indexes se `25,000+` GPS updates/sec aur `1–3 ms` radius queries chalao.
- **Expiring locks:** Dispatch locks par chhota TTL (`15 s`) rakho taaki driver ke jawab na dene par car apne aap supply mein wapas aa jaaye.

## Practice

1. Agar ek shehar mein `50,000` active drivers hain aur `3 km` radius query `12` drivers lautati hai, to geo index skip karke har request par sabhi `50,000` rows scan karne par kya hoga?

:::answer
Har dispatch request par `50,000` rows ke liye full-table `O(N)` Haversine distance calculation chalegi, jo CPU aur database I/O jala degi. Geohash/H3 ya Redis GEO index search ko `~1–3 ms` mein `12` paas ke candidates tak seemit kar deta hai.
:::

2. Geo index se bilkul sahi `12` paas ke drivers milne ke baad bhi `1` car double-book kaise ho sakti hai?

:::answer
Kyunki geo query sirf candidates dhoondhti hai; unhe lock nahi karti. Agar do riders ek saath `available = 1` padhein aur koi atomic compare-and-set (`SET NX` ya `UPDATE ... WHERE status = 'AVAILABLE'`) use na kare, to dono ek hi car claim kar leti hain.
:::

3. Driver-offer lock par chhota TTL (jaise `15` seconds) kyun hona chahiye?

:::answer
Agar matched driver offer ignore kar de ya network kho de, to bina TTL ka lock us car ko supply pool se hamesha ke liye bahar kar dega. `15`-second TTL pakka karta hai ki lock apne aap expire ho jaaye aur car doosre rider ko mil sake.
:::

## Interview Q&A

:::qa
Shehar ke scale par radius queries tez rakhne ke liye driver locations ko kaise partition karte hain?
---
Map ko Geohash ya Uber ke H3 hexagons jaise spatial cells mein baanto aur active drivers ko city/region ke hisaab se sharded in-memory geo index (jaise Redis GEO) mein rakho. Queries sirf target cell aur uske padosi cells dekhti hain, aur kuch milliseconds mein `12` paas ke drivers lautati hain.
:::

:::qa
Do concurrent riders ko ek hi driver se match hone se kaise rokte hain?
---
Atomic claim operation use karo: Redis mein `SET lock:car:<driver_id> <ride_id> NX EX 15` ya PostgreSQL mein `UPDATE drivers SET status = 'DISPATCHED' WHERE driver_id = $1 AND status = 'AVAILABLE' RETURNING *`. Bilkul ek rider ko `1` (success) milta hai, aur doosre ko `0` milkar woh agle candidate par jaata hai.
:::

:::qa
Har 4-second ka driver GPS ping seedha PostgreSQL mein kyun nahi jaana chahiye?
---
`100,000` drivers har `4` second mein ping karein to `25,000` writes/sec ephemeral location data banta hai. Itna churn disk-backed relational indexes par likhne se bhaari WAL aur vacuum overhead aata hai; live coordinates ko `10–15 s` TTL ke saath in-memory geo store mein rakho aur SQL mein sirf trip start/end events likho.
:::

:::qa
Agar koi driver rider ke query karne se bilkul pehle radius se bahar nikal jaaye to kya hota hai?
---
Kyunki GPS pings har kuch second mein aate hain, location thodi stale ho sakti hai, isliye woh driver abhi bhi `12` radius candidates mein dikh sakta hai. Dispatch ranker offline ya door ke drivers ko filter karta hai aur lock ya ETA check fail hone par agle candidate par badh jaata hai.
:::

:::qa
Agar top-ranked driver offer reject kar de ya timeout ho jaaye to dispatch flow kya karta hai?
---
`15`-second offer lock expire ho jaata hai (ya reject par turant delete hota hai), jisse `drv_108` wapas `AVAILABLE` ho jaata hai. Dispatch orchestrator bina rider se dobara request karwaye `12` paas ke drivers ki ranked list mein agle candidate ko offer bhej deta hai.
:::

## Problems

Geospatial indexing, atomic locks, aur conditional updates par yeh official docs padho:

1. [Redis Geospatial Indexes](https://redis.io/docs/latest/develop/data-types/geospatial/)
2. [Redis Distributed Locks (SET NX)](https://redis.io/docs/latest/develop/use/patterns/distributed-locks/)
3. [PostgreSQL UPDATE RETURNING](https://www.postgresql.org/docs/current/dml-returning.html)
4. [PostgreSQL Transaction Isolation](https://www.postgresql.org/docs/current/transaction-iso.html)
5. [DynamoDB Conditional Writes](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/WorkingWithItems.html#WorkingWithItems.ConditionalUpdate)
6. [HTTP Semantics (RFC 9110)](https://www.rfc-editor.org/rfc/rfc9110.html)
