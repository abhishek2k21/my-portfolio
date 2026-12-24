---
title: "Checkout"
slug: checkout
section: system-design-cases
description: "Do sau orders guna teen items hai chhe sau item rows. Aakhri unit conditional update hai."
tags: ["checkout","inventory","outbox"]
code: none
---

## Why it matters

Do shoppers ek hi popular item ki bilkul aakhri unit par ek hi millisecond mein "Buy now" click kar sakte hain. Agar dono application servers `stock = 1` padh kar `0` likh dein, toh aapne apni inventory oversell kar di—yaani ek customer ka order fulfill nahi ho paayega, ya aapne ek hi physical unit do logon ko bech di.

Inventory check aur decrement hamesha database ke andar ek atomic conditional update se hona chahiye, kabhi browser mein ya application memory ke read-then-write se nahi. Saath hi, checkout ko payment capture aur warehouse notification ko is tarah coordinate karna hota hai ki slow external network calls par database row locks na atkein, aur commit ke turant baad server crash hone par bhi warehouse message miss na ho.

## Requirements

Checkout service ko cart ke saare items ka order place karna hai, aur kisi item ko tabhi confirm karna hai jab uska stock reserve ho sake. Inventory reservation ke baad payment liya jaaye, aur agar payment fail ho jaaye toh reserved units wapas available stock mein release ho jaayein.

Order commit hote hi warehouse ko reliably notify kiya jaaye—ideally ek baar, aur agar message dobara deliver ho toh safely deduplicate ho. Checkout button par double click ya network retry hone par request idempotent honi chahiye taaki ek hi attempt se do orders na banein aur customer do baar charge na ho.

## Estimates

Maan lete hain peak load 200 orders per second hai aur har order mein average 3 item lines hain, jisse 200 order header writes ke saath 600 item-row writes per second bante hain. Relational database ke liye 600 writes per second poore catalog par sambhalna aasaan hai, lekin asli bottleneck ek single hot row par contention hai—khaaskar flash sale mein jab `stock = 1` wali ek row ko kai concurrent transactions touch karti hain.

| Assumption | Value |
| --- | --- |
| Orders per second | 200 |
| Items per order | 3 |
| Item rows per second | 600 |
| Last unit | update where stock is at least 1 |

Payment gateway ki latency (aksar 300–1,000 ms) in 600 database writes mein shaamil nahi hai kyunki aapko kisi third-party HTTP call ke dauran database row lock pakad kar nahi baithna chahiye. Outbox har committed order par lagbhag ek fulfillment event publish karta hai—yaani 200 messages per second, 600 nahi—kyunki warehouse poore order ko fulfill karta hai.

## High-level design

Checkout ke dauran service ek single database transaction chalati hai jo har SKU ke liye conditionally stock decrement karti hai, order aur order-line rows insert karti hai, aur ek outbox table mein fulfillment event likhti hai. Ek asynchronous worker outbox table se events padh kar warehouse service ko publish karta hai.

:::diagram
title: Reserve, then pay, then tell the warehouse
caption: Checkout decrements stock only if a unit remains, writes the order, and commits an outbox row in that transaction. A worker tells the warehouse. The browser does not decrement stock.
lane: client | checkout | stock condition | order row
lane: order row | outbox | warehouse
:::

Payment ek alag step mein chalta hai jise client-generated idempotency key protect karti hai; agar reservation ke baad payment fail ho jaaye toh ek compensating release stock ko wapas kar deta hai.

## Deep dive

Asli concurrency primitive ek atomic conditional update hai: `UPDATE inventory SET stock = stock - 1 WHERE sku = ? AND stock >= 1`, aur uske baad affected row count check karna. Agar database 1 row updated bataye, toh reservation safal rahi; agar 0 rows updated bataye, toh item out of stock hai aur order confirm karne se pehle transaction ko abort ya us item ko exclude karna hoga. Yeh check-and-decrement ek hi SQL statement mein karne se lost-update race khatam ho jaati hai jahan do threads dono `stock = 1` padh kar `0` likh dete hain.

Utna hi zaroori hai slow external calls ko database transaction se bahar rakhna. Agar checkout kisi popular SKU par row lock pakad kar payment provider ke 800 ms ke response ka wait kare, toh usi SKU ko kharidne wale baaki saare shoppers lock ke peeche queue ho jaayenge aur connection pool bhar jaayega. Iske bajaye, ek short-lived reservation record ke saath inventory reserve karke transaction jaldi commit kar do. Phir checkout attempt ki deterministic idempotency key ke saath payment gateway call karo. Payment pass hone par order ko `CONFIRMED` mark karke outbox row likho; payment fail ya timeout hone par compensating update se reserved stock wapas release kar do.

Distributed two-phase commit ke bina warehouse notification guarantee karne ke liye, warehouse event ko usi local transaction mein `outbox` table mein likho jisme order confirm hota hai. Agar checkout process `COMMIT` ke turant baad crash bhi ho jaaye, toh outbox row durably save rehti hai. Background relay worker unpublished outbox rows ko queue ya warehouse API par bhej kar published mark karta hai, aur warehouse consumer `order_id` ya `event_id` par deduplicate karta hai.

## Trade-offs

Expiration window wali short-lived reservation use karne se payment ke dauran database locks turant free ho jaate hain, jisse hot SKUs par high concurrency milti hai. Iska trade-off complexity aur edge-case UX hai: jo shopper bank ke 3DSecure prompt par zyada der laga de, uski reservation expire ho sakti hai aur aakhri unit kisi aur ko mil sakti hai, jiske liye clean refund ya retry flow chahiye.

Payment complete hone tak pessimistic database lock pakde rakhne se mid-checkout expiration ka risk hat jaata hai, lekin popular item ke saare buyers external payment latency ke peeche serialize ho jaate hain aur flash sale mein connection-pool exhaustion ka khatra rehta hai. Isi tarah, conditional `WHERE stock >= 1` check chhod kar application-level read par bharosa karna code karne mein aasaan hai, par do concurrent requests par overselling pakki hai.

Aakhir mein, transactional outbox pattern `COMMIT` ke turant baad seedha HTTP call ya queue publish karne ke muqable ek extra table aur relay worker maangta hai. Lekin yeh extra component zaroori hai kyunki direct publish mein process crash hone par order paid aur committed reh sakta hai jabki warehouse ko kabhi pata hi na chale.

## Summary

- 200 orders per second guna 3 items se 600 item-row writes per second bante hain, jabki concurrency risk `stock = 1` wali single hot rows par hota hai.
- Aakhri unit ko database mein conditional update (`WHERE stock >= 1`) se enforce karo aur affected row count check karo.
- Zero affected rows ka matlab hai unit ja chuki hai; application memory ya browser ke read-then-write par kabhi bharosa mat karo.
- Slow payment gateway calls ko database row locks se bahar rakho—pehle stock reserve karo aur payment fail hone par release karo.
- Order ke saath hi outbox row commit karo taaki warehouse ko reliably notification mile aur woh message ID par deduplicate kar sake.

## Practice

1. 200 orders per second guna 3 items kya hai, aur yeh poori concurrency kahani kyun nahi hai?

:::answer
600 item-row writes per second, plus order header rows. Yeh aggregate throughput batata hai, jabki asli concurrency bottleneck `stock = 1` wali single hot row par contention hai.
:::

2. Conditional stock update mein affected row count 1 banam 0 checkout service ko kya batata hai?

:::answer
1 ka matlab hai unit atomically reserve ho gayi; 0 ka matlab hai kisi aur transaction ne pehle hi aakhri unit le li hai aur yeh item confirm nahi ho sakta.
:::

3. Payment provider call ko database stock lock ke bahar kyun rakhna chahiye?

:::answer
Payment calls network par kai sau milliseconds leti hain; itni der row lock pakde rakhne se usi SKU ke baaki saare buyers block ho jaate hain aur database connections khatam ho jaate hain.
:::

## Interview Q&A

:::qa
`stock = 0` likhne se pehle hum browser ya application memory mein stock check kyun nahi kar sakte?
---
Do concurrent shoppers dono write se pehle `stock = 1` padh lenge aur dono maanenge ki unhe aakhri unit mil gayi. Sirf database hi us row par conditional update ko serialize karta hai.
:::

:::qa
Conditional update overselling ko kaise rokta hai?
---
`UPDATE inventory SET stock = stock - 1 WHERE sku = ? AND stock >= 1` row lock ke andar atomically check aur decrement karta hai. Returned row count (1 ya 0) saaf reservation faisla deta hai.
:::

:::qa
Agar reservation safal ho jaaye par payment call fail ho jaaye toh kya hota hai?
---
Ek compensating transaction (ya conditional release) chalao jo available stock wapas badhaye aur reservation ya order ko failed mark kare, taaki inventory phansi na rahe.
:::

:::qa
Transactional outbox aisi kaun si guarantee deta hai jo commit ke baad direct API call nahi deta?
---
Outbox row order ke saath atomically commit hoti hai. Agar server `COMMIT` ke turant baad crash bhi ho jaaye, toh relay worker row utha kar warehouse ko bhej dega aur warehouse message ID par deduplicate kar lega.
:::

:::qa
Jab user checkout button par do baar click kare toh duplicate orders kaise rokte ho?
---
Har checkout attempt ke liye client-generated idempotency key lo aur order table par unique constraint lagao, taaki doosri request naya order banane ke bajaye pehla order return kar de.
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
