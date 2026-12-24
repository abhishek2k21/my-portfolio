---
title: "Notifications"
slug: notifications
section: system-design-cases
description: "Ek event har channel ka ek job banta hai. Dohrayi event id ek baar bhejti hai."
tags: ["notifications","queue","dedupe"]
code: none
---

## Why it matters

Ek domain event—jaise "order shipped"—ek akela fact hai, jabki uske baare mein user ko teen alag deliveries bhejni pad sakti hain: mobile push, email, aur SMS. Agar API request ke dauran hi email ya push bhejne lage, toh ek slow SMTP server ya push gateway poori request ko rok lega, aur upstream retry hone par user ko duplicate emails chali jaayengi.

Event ingestion ko channel delivery se alag karne se dono problems solve hoti hain. API event ko ek baar persist karke per-channel jobs enqueue karta hai, jabki `event_id` par keyed deduplication check ensure karta hai ki retries kabhi ek hi notification do baar na bhejein.

## Requirements

System ko ek incoming domain event ek baar accept karna hai aur un sabhi channels par deliver karna hai jo user ne allow kiye hain (jaise push, email, aur SMS). Ek hi `event_id` ki dobara delivery par user ko dubara notify nahi hona chahiye.

Agar ek channel fail ho—jaise email provider timeout ho jaaye—toh sirf wahi channel retry kare, bina un channels ko dubara trigger kiye jo pehle hi safal ho chuke hain. API ko event durably store aur queue hote hi return kar dena chahiye, na ki har phone ya inbox par message dikhne ke baad. Template localization aur marketing campaign scheduling is design ke scope se bahar hain.

## Estimates

Maan lete hain 100 domain events per second aa rahe hain aur har event 3 notification channels par fan out hota hai. Isse queue par 300 channel jobs per second aayengi—jo raw event rate ka teen guna hai.

| Assumption | Value |
| --- | --- |
| Events per second | 100 |
| Channels per event | 3 |
| Jobs per second | 300 |
| Duplicate deliveries of one id | 1 send |

Har job payload bahut chhota hota hai (IDs aur template variables ke kuch sau bytes), isliye asli bottleneck queue bandwidth nahi balki external provider latency hoti hai. Deduplication state ke liye retry window tak har `(event_id, channel)` pair ki ek key ya row rakhni padti hai. Agar aap chautha channel jodte hain toh arrival rate turant 400 jobs per second ho jaayegi, isliye worker pools scale karne se pehle channel multiplier update karo.

## High-level design

Notification API event ko validate karke event store mein record karta hai, aur har target channel ke liye ek message queue par publish karke caller ko `202 Accepted` return kar deta hai. Channel-specific workers (push worker, email worker, SMS worker) apni-apni queues se pull karte hain, deduplication state check karte hain, latest user preferences padhte hain, aur external providers ko call karte hain.

:::diagram
title: One event, a job per channel
caption: The API records the event and returns. A queue feeds a worker per channel. A second delivery of the same event id does not send again.
lane: API | event store | queue
lane: queue | push worker
lane: queue | email worker
:::

Har channel ko alag queue ya topic dene se email provider ka backlog ya outage kabhi time-sensitive push notifications ko block nahi karta.

## Deep dive

Queue retries ke beech at-most-once user-facing delivery ensure karne ke liye pehle `event_id` persist karo aur delivery state ko `(event_id, channel)` par track karo. Jab worker job uthata hai, toh woh check karta hai ki `(event_id, channel)` pehle se sent mark toh nahi hai; agar hai, toh woh queue message ack karke provider call skip kar deta hai.

Ek subtle race tab aati hai jab worker external email API call karne ke *baad* aur dedupe store mein done mark karne se *pehle* crash ho jaaye: retry par naive worker doosra email bhej dega. Is gap ko band karne ke liye provider call karne se pehle `(event_id, channel)` key ko `IN_PROGRESS` state mein claim karo (conditional insert ya Redis `SET NX` se), aur jab provider support kare toh `(event_id, channel)` ko provider ke `Idempotency-Key` header mein bhejo.

Har channel ke liye alag messages rakhna bhi utna hi zaroori hai. Agar ek hi combined job push, email, aur SMS sequentially bheje, toh SMS timeout par poora job fail hoga aur retry push notification ko dubara bhej dega. Aakhir mein, user preferences aur opt-out flags enqueue time par freeze karne ke bajaye worker ke andar *send time* par padho, taaki backlog drain hote waqt unsubscribe karne wale user ko unwanted email na jaaye.

## Trade-offs

Event store hote hi `202 Accepted` return karne se API fast aur third-party outages se safe rehti hai, lekin user ko email queue depth ke hisaab se kuch seconds ya minutes baad milta hai. Har provider ka synchronously wait karne se API ki availability sabse slow external dependency se jud jaati hai.

Deduplication store rakhne se har job par ek extra read aur conditional write judti hai, jo network retries par duplicate alerts se bachne ke liye ek chhoti si keemat hai. Dedupe chhodna banana aasaan aur fast lagta hai, jab tak pehli queue redelivery ya upstream timeout users ko spam na kar de.

Har channel ki alag queues rakhne se head-of-line blocking rukti hai aur partial failure par safal channels dubara nahi chalte, halanki iske badle zyada worker deployments aur per-channel dead-letter queues manage karni padti hain.

## Summary

- Domain event (ek single fact) ko channel deliveries (har channel ka ek job) se alag rakho.
- 100 events per second guna 3 channels ka matlab queue par 300 channel jobs per second hai.
- API se tabhi return karo jab event durably store aur queue ho jaaye, na ki external providers ke response ke baad.
- `(event_id, channel)` par deduplicate karo taaki retries kabhi ek hi notification do baar na bhejein.
- Har channel ke messages alag rakho aur user opt-out preferences ko send time par padho.

## Practice

1. 100 events per second guna 3 channels kya hai, aur yeh kya naapta hai?

:::answer
300 notification jobs per second, jo delivery queues mein enter karne wali arrival rate hai.
:::

2. Notification API ko caller ko success kab return karna chahiye?

:::answer
Jaise hi event durably store ho jaaye aur per-channel jobs enqueue ho jaayein—na ki external email ya push providers ke confirm karne ke baad.
:::

3. Workers queue retry ko duplicate notification bhejne se kaise rokte hain?

:::answer
Bhejne se pehle deduplication store mein `(event_id, channel)` check aur claim karke (aur jab supported ho toh external provider ko idempotency key bhej kar).
:::

## Interview Q&A

:::qa
Queue arrival rate 100 ke bajaye 300 jobs per second kyun hai?
---
Har incoming event har enabled channel ke liye ek independent job mein fan out hota hai. 3 channels ke saath, 100 events per second 300 jobs per second ban jaate hain.
:::

:::qa
API aur push/email providers ke beech message queue kyun lagate hain?
---
External providers slow hote hain aur kabhi-kabhi fail ya rate-limit karte hain. Queue API latency ko third-party reliability se decouple karti hai aur backoff ke saath bounded retries deti hai.
:::

:::qa
Jab queue ek hi message do baar deliver kare toh notifications deduplicate kaise karte ho?
---
Bhejne se pehle deduplication table ya Redis key mein conditional insert se `(event_id, channel)` store karo. Doosra worker maujooda record dekh kar send skip kar deta hai.
:::

:::qa
Teeno ke liye ek job ke bajaye har channel ke liye alag queue messages kyun publish karte hain?
---
Agar ek hi job saare channels handle kare aur email fail ho jaaye, toh us job ko retry karne par push aur SMS dubara chal jaayenge ya complex partial-state tracking lagegi. Alag messages failures ko cleanly isolate karte hain.
:::

:::qa
Worker ko user ki opt-out preferences kab check karni chahiye?
---
Send time par, provider ko call karne se bilkul pehle. Enqueue time par cached preferences stale ho sakti hain agar user ne jobs ke queue mein wait karte waqt unsubscribe kar diya ho.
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
