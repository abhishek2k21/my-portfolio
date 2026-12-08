---
title: "Notifications"
slug: notifications
section: system-design-cases
description: "Ek event har channel ka ek job banta hai. Dohrayi event id ek baar bhejti hai."
tags: ["notifications","queue","dedupe"]
code: none
---

## Why it matters

Jo hua, order ship hua, woh teen messages nahi hai jo aap uske baare mein bhej sako. Agar API khud email bheje, dheema mailbox request rok leta hai, aur retry doosra email bhejta hai. Fact ko sends se alag karo. Event id yaad rakho taaki retry boring ho.

Neeche har number lesson assumption hai. Yeh kisi company ka naapa hua traffic nahi hai. Number ke saath unit likho. Agar sunne wala ek input badle, purana total bachane se pehle phir se guna karo. Diagram ka box ek process ya store hai. Arrow ek request ya message hai. Deep dive us component ka naam leta hai jo pehle fail hota hai: cache key, shard key, queue, CDN, ya conditional write. Trade-off batata hai kya kharab hua. Sirf boxes ki list adhoora design hai.

## Requirements

Event ek baar accept karo. Use un channels pe deliver karo jo user allow kare, jaise push aur email. Dohrayi event id do baar notify na kare. Jo channel fail ho woh retry kare bina us channel ko roke jo safal ho chuka hai. API tab return kare jab event store ho, jab har phone use dikha de tab nahi.

## Estimates

Ek second ke 100 events aur 3 channels hai 300 channel jobs ek second. Yahi queue ki arrival rate hai, 100 nahi. Har job chhota hai. Keemat bahar ka send hai, jise aap instant nahi maante. Dedupe state retry window ke liye har event id ki ek row ya ek key hai.

| Assumption | Value |
| --- | --- |
| Events per second | 100 |
| Channels per event | 3 |
| Jobs per second | 300 |
| Duplicate deliveries of one id | 1 send |

Agar chaotha channel jodo, jobs 400 ek second ho jaati hain. Worker count badalne se pehle 3 ko badlo.

## High-level design

API event likhta hai aur kaam enqueue karta hai. Workers channel ke hisaab se pull karte hain. Dedupe store workers ke paas baithta hai taaki same id ki doosri copy ruk jaaye.

:::diagram
title: One event, a job per channel
caption: The API records the event and returns. A queue feeds a worker per channel. A second delivery of the same event id does not send again.
lane: API | event store | queue
lane: queue | push worker
lane: queue | email worker
:::

## Deep dive

Pehle event id store karo. Queue message event aur channel ka naam leta hai. Worker bhejta hai, phir us pair ko done mark karta hai. Agar process send ke baad aur mark se pehle mare, retry do baar bhej sakta hai, isliye mark ko send se pehle try karo jab provider idempotency key le sake, ya provider ki apni id check honi chahiye. Kam se kam event id us set mein rakho jise doosra worker pehle padhe. Email worker ki failure push ko phir se queue na karne do. Alag messages rakho. User preference send time pe padho taaki event ke baad ka opt-out email rok sake.

## Trade-offs

Store time pe return karna API ko tez karta hai aur user email baad mein dekh sakta hai. Har channel ke baad return karna API ko sabse dheeme provider jitna dheema karta hai. Dedupe storage har event ki ek key kharch karti hai aur duplicate ding bachati hai. Dedupe chhodna sasta hai pehli retry tak.

Case ko har baar usi order mein awaaz se chalo, kyunki jo sunne wala kho jaaye woh aapka hisaab check nahi kar sakta. Un jobs se shuru karo jo ek insaan khatam kar sake, us failure ke saath jo use nahi dekhna chahiye, jaise do baar charge, gayab redirect, ya woh unit bechna jo aapke paas nahi. Phir assumptions ko unit ke saath ek column mein likho. Ek baar guna karo. Product ko unit ke saath wapas padho. Ek second ki rate users ki ginti nahi hai, aur bytes ka total request rate nahi hai. Agar sunne wala ek factor badle, purana product kaat do aur naya nikaalo, usse pehle ki aap machine count ki hifazat karo. Picture uske baad aati hai. Har box ko process ya store ka naam do, aur har arrow ko request ya message ka. Agar aap na bata sako ki arrow kya le jaata hai, use hata do. Deep dive ek component hai, har box ki sair nahi. Woh chuno jo aapke abhi ke estimate pe pehle toote: cache key, shard key, queue retry, conditional row update, ya bade bytes ke aage CDN. Bolo retry kya karti hai. Same id ki doosri delivery kaam do baar nahi kare. Bolo kya jaan kar purana hai. Replica, feed cache, aur edge copy sab source se peeche ho sakte hain, aur yeh tabhi theek hai jab aapne naam liya ho. Nuksan pe khatam karo. Upar har design kuch kharab karta hai: tez read jo purani ho sake, shard jo doosri query ko har machine se puchwaye, seedha upload jisme API ne bytes dekhe hi nahi, shared limiter jo har call pe ek hop jode. Agar aap boxes pe ruk jao, aap khatam nahi hue. In lessons ki koi bhi rate kisi zinda company ka measurement nahi hai. Woh isliye hain taaki aap dubara nikaal sako. Jab pata na ho kaun sa box deep dive hai, sabse bade number ke peeche chalo. Agar number redirects hai, cache key aur shard ki baat karo. Agar number wire pe bytes hai, CDN ya object storage ki baat karo aur API ko us path se hatao. Agar number ek garam row hai, conditional update ki baat karo aur use average ke andar mat chhupao. Agar number retry hai, us id ki baat karo jo doosri koshish ko boring banaye. Woh path khicho aur boxes jodna band karo. Woh failure bolo jo insaan ko nahi dekhna chahiye, phir woh component jo use rokta hai, phir woh number jisne us component ko justified kiya. Unit ke bina number adhoora hai, isliye bytes, seconds, aur requests ko alag rakho aur unhe ek saath mat jodo. Jo design sirf tez hai aur nuksan nahi batata, use adhoora chhodo aur trade-off ek sentence mein likho.

## Summary

- Event ek fact hai. Channel job ek send hai.
- 100 events guna 3 channels hai 300 jobs ek second.
- API tab return karti hai jab event store ho.
- Dohrayi event id doosri baar na bheje.
- Ek channel ki failure us channel ko phir queue nahi karti jo safal ho chuka hai.

## Practice

1. 100 guna 3 kya hai?

:::answer
300 channel jobs per second.
:::

2. API kab return karti hai?

:::answer
Jab event store ho aur jobs queue ho jaayein, jab email provider ne message accept kar liya ho tab nahi.
:::

3. Retry ko do baar ding karne se kya rokta hai?

:::answer
Worker bhejne se pehle event id check karta hai. Id pehli koshish ke saath store ho chuki thi.
:::

## Interview Q&A

:::qa
Rate 300 kyun hai, 100 kyun nahi?
---
Har event har channel ka ek job banta hai. Teen channels queue arrivals ko tees guna karte hain.
:::

:::qa
Queue kyun?
---
Mailbox aur push provider dheeme hain aur fail hote hain. Jo request ne event record kiya use unka wait nahi karna chahiye.
:::

:::qa
Dedupe kaise karte ho?
---
Event id persist karo aur bhejne se pehle use dekho. Jo doosra worker id dekhe woh nahi bhejta.
:::

:::qa
Har channel ka alag message kyun?
---
Taaki email ka retry us push ko bhi retry na kare jo safal ho chuka hai. Lesson assumption badle to ise dubara nikaalo.
:::

:::qa
Opt-out kab padhte ho?
---
Send time pe. Jo preference sirf enqueue time pe store ho woh us insaan ko email karegi jisne job ke wait ke dauran opt out kar diya.
:::

## Problems

Ab yeh padho. Yeh AWS, PostgreSQL, HTTP, MDN, aur Redis ke pages hain, in cases ke components ke liye.

1. [Elastic Load Balancing](https://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/how-elastic-load-balancing-works.html)
2. [CloudFront](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Introduction.html)
3. [SQS](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/welcome.html)
4. [DynamoDB partitions](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.Partitions.html)
5. [PostgreSQL high availability](https://www.postgresql.org/docs/current/high-availability.html)
6. [HTTP semantics](https://www.rfc-editor.org/rfc/rfc9110.html)
7. [HTTP status codes](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status)
8. [Redis client-side caching](https://redis.io/docs/latest/develop/use/client-side-caching/)
