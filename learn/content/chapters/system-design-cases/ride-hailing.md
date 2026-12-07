---
title: "Ride hailing"
slug: ride-hailing
section: system-design-cases
description: "Drivers grid pe location batate hain. Match paas ki cells padhta hai, phir ek conditional assign."
tags: ["ride-hailing","geo","match"]
code: none
---

## Why it matters

Har request pe har driver ko scan karke paas ka driver dhoondhna location ki baadh se nahi bachega. Drivers hilte hain. Index ko 'is area mein kaun hai' ka jawab dena hai bina poori table padhe. Driver assign karna doosri problem hai: do riders ko yeh nahi batna chahiye ki unke paas same car hai.

Neeche har number lesson assumption hai. Yeh kisi company ka naapa hua traffic nahi hai. Number ke saath unit likho. Agar sunne wala ek input badle, purana total bachane se pehle phir se guna karo. Diagram ka box ek process ya store hai. Arrow ek request ya message hai. Deep dive us component ka naam leta hai jo pehle fail hota hai: cache key, shard key, queue, CDN, ya conditional write. Trade-off batata hai kya kharab hua. Sirf boxes ki list adhoora design hai.

## Requirements

Driver se location update lo. Rider se ride request lo. Ride paas ke driver ko offer karo aur zyada se zyada ek ko assign karo. Same ride ka doosra accept fail ho. Yahan pricing ya maps rendering mat plan karo.

## Estimates

10000 drivers jo har 5 seconds pe report karein, 10000 ko 5 se divide hai, yaani 2000 location writes ek second. Yahi stream write load hai. Match reads kam hain aur kuch cells ke andar rehni chahiye, warna har ride request 10000 rows ki scan ban jaati hai.

| Assumption | Value |
| --- | --- |
| Drivers | 10000 |
| Update interval | 5 seconds |
| Location writes per second | 2000 |
| Match | rider cell plus neighbor cells |

Agar interval 1 second ho jaaye, writes 10000 ek second ho jaati hain. Cell index ko yeh pehle sehna hai, usse pehle ki aap fancier ranker ki baat karo.

## High-level design

Location writer driver ki current cell update karta hai. Match service rider ki cell aur neighbor cells padhti hai, ek candidate chunti hai, aur ek conditional assign try karti hai. Assign hi source of truth hai ki ride kise mili.

:::diagram
title: Locations in, one assignment out
caption: Drivers write a cell id often. A ride request reads that cell and its neighbors, then one conditional update assigns a single driver.
lane: driver | location writer | cell index
lane: rider | match | cell index | conditional assign
:::

## Deep dive

Latest point aur cell id rakho, jaise geohash prefix, har point ka history nahi, jab tak trips replay karne ki requirement na ho. Match ek cell plus adjacent cells padhta hai taaki border ke us paar ka driver dikhe. Us chhote set ke andar distance se rank karo. Phir ride row ko condition ke saath update karo: sirf agar woh ab bhi unassigned ho. Zero rows updated ka matlab kisi aur ne jeet liya, aur aap agla candidate try karte ho ya rider ko wait kehte ho. Driver ke phone pe push tak lock mat pakdo. Phone dheema ho sakta hai. Row assignment hi commit hai. Queue offer le ja sakti hai, aur offer handler ko wahi conditional update use karna hai. Same ride offer karne wale do workers dono safal nahi ho sakte.

## Trade-offs

Patli cell candidate set chhota karti hai aur aapko zyada neighbor cells padhni padti hain taaki edge ka driver na chhoote. Moti cell ek read hai aur bada sort. Har second location update karna tazaa hai aur is lesson ke write rate se paanch guna hai. Conditional update chhodna saral hai aur car ko do baar assign kar deta hai.

Case ko har baar usi order mein awaaz se chalo, kyunki jo sunne wala kho jaaye woh aapka hisaab check nahi kar sakta. Un jobs se shuru karo jo ek insaan khatam kar sake, us failure ke saath jo use nahi dekhna chahiye, jaise do baar charge, gayab redirect, ya woh unit bechna jo aapke paas nahi. Phir assumptions ko unit ke saath ek column mein likho. Ek baar guna karo. Product ko unit ke saath wapas padho. Ek second ki rate users ki ginti nahi hai, aur bytes ka total request rate nahi hai. Agar sunne wala ek factor badle, purana product kaat do aur naya nikaalo, usse pehle ki aap machine count ki hifazat karo. Picture uske baad aati hai. Har box ko process ya store ka naam do, aur har arrow ko request ya message ka. Agar aap na bata sako ki arrow kya le jaata hai, use hata do. Deep dive ek component hai, har box ki sair nahi. Woh chuno jo aapke abhi ke estimate pe pehle toote: cache key, shard key, queue retry, conditional row update, ya bade bytes ke aage CDN. Bolo retry kya karti hai. Same id ki doosri delivery kaam do baar nahi kare. Bolo kya jaan kar purana hai. Replica, feed cache, aur edge copy sab source se peeche ho sakte hain, aur yeh tabhi theek hai jab aapne naam liya ho. Nuksan pe khatam karo. Upar har design kuch kharab karta hai: tez read jo purani ho sake, shard jo doosri query ko har machine se puchwaye, seedha upload jisme API ne bytes dekhe hi nahi, shared limiter jo har call pe ek hop jode. Agar aap boxes pe ruk jao, aap khatam nahi hue. In lessons ki koi bhi rate kisi zinda company ka measurement nahi hai. Woh isliye hain taaki aap dubara nikaal sako. Jab pata na ho kaun sa box deep dive hai, sabse bade number ke peeche chalo. Agar number redirects hai, cache key aur shard ki baat karo. Agar number wire pe bytes hai, CDN ya object storage ki baat karo aur API ko us path se hatao. Agar number ek garam row hai, conditional update ki baat karo aur use average ke andar mat chhupao. Agar number retry hai, us id ki baat karo jo doosri koshish ko boring banaye. Woh path khicho aur boxes jodna band karo. Woh failure bolo jo insaan ko nahi dekhna chahiye, phir woh component jo use rokta hai, phir woh number jisne us component ko justified kiya. Unit ke bina number adhoora hai, isliye bytes, seconds, aur requests ko alag rakho aur unhe ek saath mat jodo. Jo design sirf tez hai aur nuksan nahi batata, use adhoora chhodo aur trade-off ek sentence mein likho.

## Summary

- Har 5 seconds pe 10000 drivers hai 2000 location writes ek second.
- Drivers ko cell se index karo. Match rider ki cell aur uske neighbors padhta hai.
- Har ride request ke liye har driver ko scan mat karo.
- Conditional update se assign karo taaki sirf ek rider car jeete.
- Us faisle ko tab tak khula mat rakho jab driver ka phone dheema ho.

## Practice

1. 10000 ko 5 se divide kya hai?

:::answer
2000 location writes per second.
:::

2. Match kin drivers ko padhta hai?

:::answer
Rider ki cell aur adjacent cells wale, 10000 ki poori table nahi.
:::

3. Zero rows updated ka matlab kya hai?

:::answer
Ride pehle se assign ho chuki thi. Is candidate ko nahi mili.
:::

## Interview Q&A

:::qa
Cell index kyun?
---
Kyunki 2000 writes ek second sehne layak hain, aur match har driver ki scan nahi banega. Lesson assumption badle to ise dubara nikaalo.
:::

:::qa
Neighbor cells kyun?
---
Jo driver cell border ke doosri taraf khada hai woh paas hai. Sirf exact cell padhne se woh chhup jaata hai.
:::

:::qa
Conditional update kyun?
---
Do matchers same driver ya same ride chun sakte hain. Database ek update ko jeetne deta hai.
:::

:::qa
Location ke liye kya store karte ho?
---
Latest point aur cell. Poori trail alag requirement hai. Lesson assumption badle to ise dubara nikaalo.
:::

:::qa
Is case mein kya nahi hai?
---
Pricing aur map tiles. Unhe jodna match aur assign ko chhupa deta hai, jo design hain. Lesson assumption badle to ise dubara nikaalo.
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
