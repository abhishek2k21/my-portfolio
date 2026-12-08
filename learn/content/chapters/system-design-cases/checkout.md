---
title: "Checkout"
slug: checkout
section: system-design-cases
description: "Do sau orders guna teen items hai chhe sau item rows. Aakhri unit conditional update hai."
tags: ["checkout","inventory","outbox"]
code: none
---

## Why it matters

Do kharidar aakhri unit pe ek hi pal click kar sakte hain. Agar dono 'ek bacha' padhein aur dono zero likhein, aapne woh unit bech diya jo aapke paas nahi, ya do baar bech diya. Database ko faisla karna hai. Browser us faisle ki galat jagah hai.

Neeche har number lesson assumption hai. Yeh kisi company ka naapa hua traffic nahi hai. Number ke saath unit likho. Agar sunne wala ek input badle, purana total bachane se pehle phir se guna karo. Diagram ka box ek process ya store hai. Arrow ek request ya message hai. Deep dive us component ka naam leta hai jo pehle fail hota hai: cache key, shard key, queue, CDN, ya conditional write. Trade-off batata hai kya kharab hua. Sirf boxes ki list adhoora design hai.

## Requirements

Cart ki items ka order rakho. Jo item reserve na ho sake use confirm mat karo. Payment reserve ke baad lo, ya payment fail ho to reserve chhodne ko taiyaar raho. Warehouse ko ek baar batao. Dohra click same koshish ka doosra order na banaye.

## Estimates

Ek second ke 200 orders guna 3 item lines hai 600 item-row writes ek second, plus order row khud. Garam statement 600 nahi hai. Woh ek row hai jiska stock 1 hai, do transactions se chhui hui. Database ko 600 item writes ke liye size karo aur aakhri unit alag design karo.

| Assumption | Value |
| --- | --- |
| Orders per second | 200 |
| Items per order | 3 |
| Item rows per second | 600 |
| Last unit | update where stock is at least 1 |

Payment latency 600 mein nahi hai. Woh call hai jise aap lambe stock lock ke andar nahi pakadte. Outbox rate lagbhag ek message har safal order pe hai, is lesson mein 200 ek second, 600 nahi.

## High-level design

Checkout conditional stock update chalata hai, order lines likhta hai, aur outbox row saath mein likhta hai. Worker outbox ko warehouse tak publish karta hai. Payment ek call hai apni idempotency key ke saath.

:::diagram
title: Reserve, then pay, then tell the warehouse
caption: Checkout decrements stock only if a unit remains, writes the order, and commits an outbox row in that transaction. A worker tells the warehouse. The browser does not decrement stock.
lane: client | checkout | stock condition | order row
lane: order row | outbox | warehouse
:::

## Deep dive

Jo statement matter karti hai woh update hai jo ek tabhi ghataaye jab stock kam se kam ek ho, aur bataye kitni rows badli. Ek row badli ka matlab aapne unit reserve kar li. Zero ka matlab nahi kiya, aur order mein woh item nahi honi chahiye. Yeh database mein karo, un order lines ke saath ek transaction mein jinhe aapne reserve kiya. Application mein stock padh kar phir set mat karo. Do checkouts dono ek dekhenge. Agar payment fail ho, ek compensating line ya doosra conditional update unit wapas rakhta hai. Decrement ko tab tak pakde mat rakho jab aap dheeme payment provider ka wait karo. Reserve karo, key ke saath pay karo, capture ya release karo. Warehouse ka message outbox se aata hai taaki commit ke baad crash unhe phir bhi bataye. Warehouse us message id ko dedupe karta hai.

## Trade-offs

Chhota reserve jo expire ho units ko shelf pe lautata hai aur us kharidar ko cancel kar sakta hai jo pay karne mein dheema tha. Unit ko payment khatam hone tak pakadna us cancel ko rokta hai aur row ko network call ke dauran lock karta hai. Condition chhodna code mein tez hai aur aakhri unit ko zyada bech deta hai.

Case ko har baar usi order mein awaaz se chalo, kyunki jo sunne wala kho jaaye woh aapka hisaab check nahi kar sakta. Un jobs se shuru karo jo ek insaan khatam kar sake, us failure ke saath jo use nahi dekhna chahiye, jaise do baar charge, gayab redirect, ya woh unit bechna jo aapke paas nahi. Phir assumptions ko unit ke saath ek column mein likho. Ek baar guna karo. Product ko unit ke saath wapas padho. Ek second ki rate users ki ginti nahi hai, aur bytes ka total request rate nahi hai. Agar sunne wala ek factor badle, purana product kaat do aur naya nikaalo, usse pehle ki aap machine count ki hifazat karo. Picture uske baad aati hai. Har box ko process ya store ka naam do, aur har arrow ko request ya message ka. Agar aap na bata sako ki arrow kya le jaata hai, use hata do. Deep dive ek component hai, har box ki sair nahi. Woh chuno jo aapke abhi ke estimate pe pehle toote: cache key, shard key, queue retry, conditional row update, ya bade bytes ke aage CDN. Bolo retry kya karti hai. Same id ki doosri delivery kaam do baar nahi kare. Bolo kya jaan kar purana hai. Replica, feed cache, aur edge copy sab source se peeche ho sakte hain, aur yeh tabhi theek hai jab aapne naam liya ho. Nuksan pe khatam karo. Upar har design kuch kharab karta hai: tez read jo purani ho sake, shard jo doosri query ko har machine se puchwaye, seedha upload jisme API ne bytes dekhe hi nahi, shared limiter jo har call pe ek hop jode. Agar aap boxes pe ruk jao, aap khatam nahi hue. In lessons ki koi bhi rate kisi zinda company ka measurement nahi hai. Woh isliye hain taaki aap dubara nikaal sako. Jab pata na ho kaun sa box deep dive hai, sabse bade number ke peeche chalo. Agar number redirects hai, cache key aur shard ki baat karo. Agar number wire pe bytes hai, CDN ya object storage ki baat karo aur API ko us path se hatao. Agar number ek garam row hai, conditional update ki baat karo aur use average ke andar mat chhupao. Agar number retry hai, us id ki baat karo jo doosri koshish ko boring banaye. Woh path khicho aur boxes jodna band karo. Woh failure bolo jo insaan ko nahi dekhna chahiye, phir woh component jo use rokta hai, phir woh number jisne us component ko justified kiya. Unit ke bina number adhoora hai, isliye bytes, seconds, aur requests ko alag rakho aur unhe ek saath mat jodo. Jo design sirf tez hai aur nuksan nahi batata, use adhoora chhodo aur trade-off ek sentence mein likho.

## Summary

- 200 orders guna 3 items hai 600 item-row writes ek second.
- Aakhri unit woh update hai jo row tab badle jab stock kam se kam 1 ho.
- Zero rows badli ka matlab us item ko mat becho.
- Payment call ke dauran stock lock mat pakdo.
- Warehouse order ke baare mein outbox se sunta hai, ek baar.

## Practice

1. 200 guna 3 kya hai?

:::answer
600 item-row writes per second, plus order rows.
:::

2. Ek badli hui row ka matlab kya hai?

:::answer
Unit reserve ho gayi. Zero badli rows ka matlab woh pehle hi gayab thi.
:::

3. Payment call stock lock ke bahar kyun hai?

:::answer
Provider dheema hai. Row ko itni der pakadna baaki sab ko rokta hai jo us item ko chahte hain.
:::

## Interview Q&A

:::qa
Browser mein decrement kyun nahi?
---
Do browsers dono maanenge ki unhone aakhri unit li. Database race dekhta hai. Browser nahi.
:::

:::qa
Conditional update kya hai?
---
Ek ghatao jahan stock kam se kam ek ho, aur row count padho. Woh count hi faisla hai. Lesson assumption badle to ise dubara nikaalo.
:::

:::qa
Agar payment fail ho?
---
Reserve ko doosre conditional update ya compensating ledger line se chhodo. Unit ko gayab mat chhodo.
:::

:::qa
Outbox kya guarantee karta hai?
---
Warehouse message order ke saath commit hota hai. Worker retry dedupe hota hai. Aap us call pe bharosa nahi karte jo commit ke baad mar jaaye.
:::

:::qa
600 kis liye hai?
---
Item-row writes ki capacity. Yeh concurrency ki kahani nahi hai. Concurrency ki kahani stock 1 wali ek row hai.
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
