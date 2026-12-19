---
title: Ticket booking
slug: ticket-booking
section: system-design
description: "120-second ka TTL hold pehle buyer ke liye 1 seat lock karta hai (1) aur doosre ko 0 deta hai; payment seat pakki karti hai, jabki expiry ya failure use wapas kholti hai."
tags: [tickets, lock, hold]
code: none
---

## Why it matters

Agar do log ek hi second mein aakhri concert ya train seat book karne ki koshish karein aur checkout se pehle exclusive **hold** na ho, to dono ko seat khaali dikhegi, dono pay kar denge, aur system `1` seat `2` buyers ko bech dega. Doosri taraf, bina expiry time ka lock lagane par jab koi buyer cart chhodkar chala jaata hai to woh seat hamesha ke liye phans jaati hai. Is lesson ke baseline mein—`1` bachi seat aur `120`-second ka hold (`2` minute, `120` milliseconds nahi)—pehla buyer seat paata hai (`1`), doosre ko `0` milta hai, aur payment booking pakki karti hai jabki expiry ya payment failure seat ko wapas available kar deta hai.

## Definition

Ticket booking **temporary seat reservation** ko **final payment settlement** se alag rakhti hai:

- **Seat hold (TTL lock):** Ek samay-seemit lock (`120 s`) jo `buyer_id` ke liye ek khaas `seat_id` ko tab tak rokta hai jab tak woh card details daale.
- **Exclusive allocation:** `1` seat aur `2` concurrent buyers ke saath, ek atomic conditional update ya Redis `SET NX EX 120` pehle buyer ko `1` seat deta hai aur doosre ko `0`. (Agar `2` seats hotin, to doosra buyer doosri seat le sakta tha.)
- **Confirm vs. release:** Payment confirm hone par seat `HELD` se `BOOKED` hoti hai; payment fail hone ya `120 s` TTL khatam hone par seat apne aap wapas `AVAILABLE` ho jaati hai.

## Example

Interview mein **brute**, **better**, aur **optimal** ke order mein samjhao:

- **Brute:** Seat map ko `AVAILABLE` dikhana, user ko seedha payment gateway par bhejna, aur payment success ke baad `BOOKED` mark karna. Flash-sale concurrency mein pehle webhook ke aane se pehle hi `10` buyers ek hi seat ke liye pay kar dete hain, jisse double-selling aur refunds hote hain.
- **Better:** Checkout par bina expiry timestamp ke ek permanent database row lock (`status = 'HELD'`) lagana. Double-selling ruk jaati hai, par jo bhi browser tab band karega woh seat hamesha ke liye lock chhod dega—jiske liye manual cleanup jobs chalani padengi.
- **Optimal:** **Atomic expiring hold** lagao (Redis mein `SET hold:seat:A12 buyer_1 NX EX 120` ya PostgreSQL mein `UPDATE seats SET status='HELD', hold_expires_at=now() + interval '120 seconds' WHERE seat_id='A12' AND (status='AVAILABLE' OR hold_expires_at < now()) RETURNING *`), aur payment confirm hone par `hold_token` aur expiry check karke atomically `HELD -> BOOKED` karo.

:::diagram
title: Payment confirmation se pehle atomic 120-second seat hold
caption: Buyer 1 120-second ka atomic seat lock lekar payment par jaata hai, jabki Buyer 2 ko 0 (409 Conflict) milta hai. Payment success seat ko BOOKED karti hai; expiry ya failure use wapas kholti hai.
lane: buyers (1 & 2) | seat lock (120s ttl) | payment desk | inventory db
:::

Yahan HTTP seat-hold contract, JSON response, aur PostgreSQL atomic hold query hai:

```http
POST /v1/shows/sh_901/holds HTTP/1.1
Host: tickets.example.com
Content-Type: application/json

{
  "seat_id": "A12",
  "buyer_id": "usr_101",
  "ttl_seconds": 120
}
```

```json
{
  "hold_id": "hold_77c1",
  "seat_id": "A12",
  "status": "HELD",
  "expires_in_sec": 120
}
```

```sql illustrative
-- Atomic 120-second hold: purana hold expire hone par bhi ek buyer ke liye pass hoga
UPDATE seats
SET status = 'HELD',
    held_by = 'usr_101',
    hold_expires_at = now() + interval '120 seconds'
WHERE show_id = 'sh_901'
  AND seat_id = 'A12'
  AND (status = 'AVAILABLE' OR (status = 'HELD' AND hold_expires_at < now()))
RETURNING seat_id, hold_expires_at;
```

| Metric | Assumption | Result |
| --- | --- | --- |
| Hold duration | `120` seconds (`2` min checkout window) | Unpaid rehne par `t + 120 s` par auto-release |
| Competing buyers (1 seat) | `1` seat bachi, `2` concurrent buyers | Buyer 1 ko `1` (`HELD`), Buyer 2 ko `0` (`409`) |
| Competing buyers (2 seats) | `2` seats bachi, `2` concurrent buyers | Buyer 1 ko `1`, Buyer 2 ko `1` |
| Flash-sale hot row contention | Postgres mein `1` seat row par `10,000` req/s | Redis `SET NX EX 120` `< 1 ms` mein sambhalta hai |
| Orphaned cart recovery | `15%` checkout abandonment rate | `100%` chhodi seats `<= 120 s` mein free |

## Dry run

Do buyers (`usr_101` aur `usr_102`) ko trace karo jo bilkul ek hi millisecond par "Book Seat A12" dabate hain jab `seats = 1` hai. Dono requests Booking API par aati hain. API atomic conditional `UPDATE` (ya Redis `SET hold:sh_901:A12 usr_101 NX EX 120`) chalati hai. Kyunki row lock ya Redis single-threaded loop operation ko serialize karta hai, `usr_101` pehle jeetta hai: `seats` `1` se `0` hota hai, `status` `HELD` hota hai `hold_expires_at = now() + 120 s` ke saath, aur `usr_101` ko payment details daalne ke liye `201 Created` (`1` seat held) milta hai. Kuch milliseconds baad `usr_102` ki conditional write `0` rows match karti hai (ya `SET NX` `nil` deta hai), isliye `usr_102` ko `409 Conflict` (`0` seats) milta hai aur use doosri seat chunne ko kaha jaata hai. Agar `usr_101` ka card decline ho ya bina payment ke `120` seconds beet jaayein, to hold expire hota hai aur `A12` wapas `AVAILABLE` ho jaati hai.

## Common mistakes

- Application code mein `SELECT status FROM seats` chala kar alag se `UPDATE` bhejna, jisse do buyers ek saath `AVAILABLE` padh kar seat double-sell kar dete hain.
- `120` seconds (`2` minutes) ko `120` milliseconds samajhna, jo insaan ke naam likhne se pehle hi expire ho jaayega.
- Bina TTL (`hold_expires_at`) ke seat hold banana, jisse browser band karne par seats hamesha ke liye lock ho jaati hain.
- Payment webhook par yeh check kiye bina booking finalize karna ki buyer ka `hold_id` abhi bhi active hai aur expire hokar kisi aur ko to nahi bik gaya.
- Yeh maan lena ki `2` seats hone par bhi doosre buyer ko `0` milega; har available seat ek buyer ko mil sakti hai.

## Summary

- **Hold before pay:** Buyer ko payment par bhejne se pehle seat par atomic `120`-second hold lo, baad mein nahi.
- **Exclusive lock:** `1` seat aur `2` competing buyers ke saath atomic conditional lock jeetne wale ko `1` aur doosre ko `0` (`409 Conflict`) deta hai.
- **Mandatory expiry:** Har hold par TTL (`120 s`) hona chahiye taaki chhode hue checkouts ya failed payments inventory ko apne aap wapas karein.
- **Verify on confirm:** Payment success par `status = 'BOOKED'` karne se pehle atomically `held_by = buyer_id AND hold_expires_at >= now()` check karo.
- **Contention scaling:** Badi flash sales mein PostgreSQL par load se bachne ke liye lock contention ko Redis (`SET NX EX 120`) ya virtual waiting room mein roko.

## Practice

1. Agar `2` seats bachi hain (`A12` aur `A13`) aur `2` buyers ek saath seats maangte hain, to pehle aur doosre buyer ko kya milega?

:::answer
Dono buyers ko `1-1` seat milegi (agar woh alag seats chunte hain ya allocator atomically agli `AVAILABLE` seat deta hai). `0` tabhi milta hai jab `1` seat bachi ho aur dono usi ek seat ke liye ladein.
:::

2. Kya galat hoga agar `usr_101` ka `120`-second hold `t = 121 s` par expire ho jaaye, `usr_102` `t = 122 s` par seat le le, aur `usr_101` ka dheema payment webhook `t = 125 s` par aaye?

:::answer
Agar confirm query `held_by = 'usr_101' AND hold_expires_at >= now()` dobara check na kare, to woh `usr_102` ke valid hold ko overwrite karke seat double-sell kar degi. Hold expire hone par confirm step fail hona chahiye aur `usr_101` ko automatic refund jaana chahiye.
:::

3. `SELECT status ...` ke baad `UPDATE seats SET status = 'HELD'` chalana unsafe kyun hai?

:::answer
`SELECT` aur `UPDATE` ke beech doosri concurrent request wahi `AVAILABLE` status padh sakti hai aur woh bhi `UPDATE` chala degi, jisse dono buyers ko lagega ki seat unke paas hai. Ek akela atomic `UPDATE ... WHERE status = 'AVAILABLE' RETURNING *` ya Redis `SET NX` is race ko khatam karta hai.
:::

## Interview Q&A

:::qa
Seat hold payment ke baad ke bajaye payment se pehle kyun hona chahiye?
---
Payment process hone mein seconds lagte hain aur usmein user 3DS challenges bhi hote hain. Pehle seat lock kiye bina kai concurrent buyers availability check pass karke card charge kar denge, jisse ek ko chhodkar sabko refund karna padega—jo bharosa aur PSP fees dono kharab karta hai.
:::

:::qa
Chhode hue checkouts ko seats hamesha ke liye lock karne se kaise rokte hain?
---
Har hold par pakka TTL (`120` seconds) lagao. Redis mein `EX 120` lock ko apne aap delete kar deta hai; PostgreSQL mein atomic acquire query ke andar `(status = 'AVAILABLE' OR (status = 'HELD' AND hold_expires_at < now()))` rakho taaki expired holds turant wapas liye ja sakein.
:::

:::qa
120-second hold expire hone ke baad aane wale late payment confirmation ko kaise handle karte hain?
---
Payment webhook aane par atomic confirm (`UPDATE seats SET status = 'BOOKED' WHERE seat_id = $1 AND held_by = $2 AND hold_expires_at >= now()`) chalao. Agar `0` rows update hon, to hold expire ho chuka hai aur kisi aur ka ho sakta hai, isliye late buyer ko automatic refund bhej do.
:::

:::qa
PostgreSQL ko crash kiye bina 500 concert seats ke liye ladne wale 100,000 fans ko kaise sambhalte hain?
---
Traffic ko smooth karne ke liye checkout ke aage virtual waiting room / queue lagao, seat map read path ko Redis/CDN mein cache karo, aur Redis (`SET NX EX 120`) ya partitioned inventory shards mein atomic seat holds chalao taaki hot-row lock contention relational database ko na roke.
:::

:::qa
Jab seat pehle se held ho to doosre buyer ko kaun sa HTTP status code milna chahiye?
---
`409 Conflict` return karo ek saaf message ke saath ki seat abhi kisi aur buyer ke hold par hai, aur saath mein paas ki khaali seats ki taza list bhejo taaki client UI aasani se aage badh sake.
:::

## Problems

Conditional locks, transaction isolation, aur HTTP conflict semantics par yeh official docs padho:

1. [Redis Distributed Locks (SET NX)](https://redis.io/docs/latest/develop/use/patterns/distributed-locks/)
2. [PostgreSQL Transaction Isolation](https://www.postgresql.org/docs/current/transaction-iso.html)
3. [PostgreSQL UPDATE RETURNING](https://www.postgresql.org/docs/current/dml-returning.html)
4. [DynamoDB Conditional Writes](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/WorkingWithItems.html#WorkingWithItems.ConditionalUpdate)
5. [HTTP 409 Conflict (MDN)](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/409)
6. [HTTP Semantics (RFC 9110)](https://www.rfc-editor.org/rfc/rfc9110.html)
