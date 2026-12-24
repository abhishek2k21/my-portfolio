---
title: "Payments"
slug: payments
section: system-design-cases
description: "Ek idempotency key ki teen retries phir bhi ek ledger line likhti hain."
tags: ["payments","ledger","idempotency"]
code: none
---

## Why it matters

Mobile network par jo payment request timeout ho jaati hai, client ya gateway use lagbhag pakka retry karega. Agar aapka backend har baar HTTP request aane par naya charge insert kar de, toh "Pay" button ke ek hi click par customer se teen baar paise kat sakte hain.

Double charges rokne ke liye do guarantees saath kaam karti hain: ek idempotency key jo repeated attempts ko usi stored result par collapse kare, aur ek append-only ledger jo race-prone in-place balance edits ke bina paise ka movement record kare.

## Requirements

System ko ek customer payment action ke liye charge bilkul ek baar execute karna hai. Ek hi idempotency key ke saath aane wali koi bhi retry original result return kare, bina card network ko dubara call kiye ya paise dobara move kiye.

Har financial movement ko ek immutable, append-only ledger mein record kiya jaaye, na ki balance column ko jagah par overwrite karke. Ledger entry commit hote hi order service ko reliably notify kiya jaaye. External card network ya bank settlement rails design karna is case ke scope se bahar hai.

## Estimates

Payments mein asli challenge bhaari QPS nahi, balki retries ke beech correctness hai. Ek checkout action ke liye teen HTTP attempts maanein: teeno ek hi idempotency key share karti hain, isliye unse bilkul ek ledger line aur order service ke liye ek outbox notification banni chahiye.

| Assumption | Value |
| --- | --- |
| Charge attempts | 3 |
| Ledger lines for that key | 1 |
| Outbox messages after success | 1 |

Agar aap baad mein system ko 50 unique charges per second par scale karte hain, toh steady-state ledger append rate 50 lines per second hogi—150 nahi—kyunki idempotency layer saari client retries ko ledger tak pahunchne se pehle hi absorb kar leti hai. Database IOPS size karne se pehle yeh assumption saaf bolein.

## High-level design

Charge API sabse pehle client ki bheji idempotency key check karti hai. Pehli baar key dikhne par woh payment coordinate karti hai aur ek hi database transaction mein idempotency record, append-only ledger entry, aur outbox row ko atomically likhti hai. Usi key ke saath kisi bhi agli retry par woh charge skip karke saved response return kar deti hai.

:::diagram
title: One key, one ledger line
caption: The charge API looks up the idempotency key. The first call appends a ledger line. A retry returns that same result. An outbox message tells the order service after the line exists.
lane: client | charge API | key lookup | ledger
lane: ledger | outbox | order service
:::

Ek background outbox worker payment-succeeded event order service ko publish karta hai, jo message ID par deduplicate bhi karti hai.

## Deep dive

Ledger strictly append-only hota hai: charge ek nayi debit/credit entry jodta hai, na ki application memory mein purana balance padh kar `UPDATE accounts SET balance = balance - amount` chalata hai. Concurrent requests ke beech read-modify-write balance updates se hi paise gayab hote hain ya double-count hote hain. Agar aap fast reads ke liye materialized `balance` column rakhte bhi hain, toh use ledger lines se derive karein ya ledger insert ke saath usi atomic transaction mein update karein.

Retries ko safe banane ke liye database mein `idempotency_key` par `UNIQUE` constraint lagao. Pehli request aane par external payment processor call karne se pehle key ko `IN_PROGRESS` state mein insert karo taaki do simultaneous retries dono card network tak na pahunch jaayein. Processor ka jawab aate hi final status, stored HTTP response payload, append-only ledger row, aur outbox row ko ek atomic transaction mein commit karo. Koi bhi baad ki retry key select karke completed response turant wapas de deti hai.

Outbox row ko usi database transaction mein rakhne se classic split-brain failure bachti hai: customer ka charge commit ho gaya aur order service ko batane se pehle server crash ho gaya. Kyunki outbox relay at-least-once delivery deta hai, order service ko bhi processed `outbox_event_id` values store karni chahiye taaki worker retry par order sirf ek baar paid mark ho.

## Trade-offs

Append-only ledger use karne se ek single `balance` cell overwrite karne ke muqable disk space zyada lagti hai, aur historical balance nikaalne ke liye entries sum karni padti hain ya periodic checkpoints rakhne padte hain. Badle mein aapko har rupaye ke movement ka poora auditable history milta hai aur lost-update balance bugs khatam ho jaate hain.

Idempotency key par uniqueness enforce karne se har charge request par ek database lookup (aur lock/insert) judta hai aur response payloads ko retention window (jaise 24–72 hours) tak store karna padta hai. Yeh chhota overhead zaroori hai kyunki yeh network timeouts par duplicate charges ko poori tarah khatam kar deta hai.

Aakhir mein, usi transaction mein outbox row commit karne se payment database schema ko ek outbox table aur relay worker ki zaroorat padti hai, bajaye commit ke baad best-effort HTTP webhook fire karne ke. Yeh extra component zaroori hai kyunki missed webhook se customer paise de chuka hota hai par order unpaid reh jaata hai.

## Summary

- Ek idempotency key share karne wali teen retry attempts se bilkul ek ledger line aur ek outbox event banna chahiye.
- Ledger ko append-only rakho; app memory mein balance padh kar alag request mein overwrite mat karo.
- Unique idempotency key enforce karo taaki retries card network ko dubara call kiye bina pehla stored result return karein.
- Ledger entry aur outbox row ko ek hi database transaction mein commit karo taaki paid orders kabhi chupchaap lose na hon.
- Order service ke andar message ID par outbox deliveries deduplicate karo.

## Practice

1. Agar client ek hi idempotency key ke saath teen retries bheje, toh kitni ledger lines banni chahiye?

:::answer
Bilkul ek ledger line, kyunki unique idempotency key retries ko pehle stored outcome par collapse kar deti hai.
:::

2. Alag read-then-write request mein account balance update karna payments ke liye unsafe kyun hai?

:::answer
Do concurrent requests dono ek hi starting balance padh kar ek doosre ke changes overwrite kar sakti hain, jisse lost updates ya double charges hote hain.
:::

3. Outbox row ko ledger line ke saath usi transaction mein commit hona kyun zaroori hai?

:::answer
Taaki payment commit hone ke turant baad process crash hone par aisa na ho ki paise kat jaayein aur order service ko notification hi na jaaye.
:::

## Interview Q&A

:::qa
Ek hi idempotency key wali payment retry kya return karti hai?
---
Woh card network ko dubara call kiye bina ya doosri ledger line append kiye bina pehle completed attempt ka exact stored response return karti hai.
:::

:::qa
Pehla attempt khatam hone se pehle do simultaneous retries ko race karne se kaise rokte ho?
---
Processor call karne se pehle `UNIQUE` constraint ke saath `idempotency_key` ko `IN_PROGRESS` state mein insert karo. Doosri concurrent request constraint par rukegi aur wait ya `409 Conflict` / retry-later signal paayegi.
:::

:::qa
Ek single balance column update karne ke bajaye append-only ledger kyun use karte hain?
---
Append-only ledger har credit aur debit ka poora audit trail bachata hai aur in-place balance overwrites se aane wali race conditions ko khatam karta hai.
:::

:::qa
Agar outbox relay worker order service ko message bhejne ke baad crash ho jaaye toh kya hota hai?
---
Worker unpublished outbox row ko retry karta hai, aur order service outbox message ID par deduplicate karti hai taaki order sirf ek baar paid mark ho.
:::

:::qa
Is payments case ke scope se bahar kya hai?
---
External card network, issuing banks, aur inter-bank settlement clearing design karna. Yeh case idempotent charge recording aur reliable downstream order notification par focus karta hai.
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
