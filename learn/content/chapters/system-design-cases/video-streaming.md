---
title: "Video streaming"
slug: video-streaming
section: system-design-cases
description: "4 Mbps ki das hazaar plays 40 Gbps hain, transcoding ke baad CDN se."
tags: ["video","cdn","bitrate"]
code: none
---

## Why it matters

Ek saath dekhne wale das hazaar log sab us machine se connect nahi karenge jisne file store ki. Bytes bahut hain aur har viewer ke liye lagbhag same hain. Origin mehenga kaam ek baar kare. Edge use dohraye.

Neeche har number lesson assumption hai. Yeh kisi company ka naapa hua traffic nahi hai. Number ke saath unit likho. Agar sunne wala ek input badle, purana total bachane se pehle phir se guna karo. Diagram ka box ek process ya store hai. Arrow ek request ya message hai. Deep dive us component ka naam leta hai jo pehle fail hota hai: cache key, shard key, queue, CDN, ya conditional write. Trade-off batata hai kya kharab hua. Sirf boxes ki list adhoora design hai.

## Requirements

Upload accept karo. Use us quality pe chalao jo network seh sake. Agar player stall ho, ghumne ki jagah bitrate girao. Yahan comments ya recommendations mat design karo.

## Estimates

4 megabits per second ki 10000 concurrent plays hai 40000 megabits per second, yaani 40 gigabits per second. Yahi CDN ki problem hai. Origin ko upload aur har segment ki pehli fill dikhe, 40 Gbps ki steady playback nahi. Lesson mein stall player ko 4 Mbps se 1.5 Mbps pe le jaata hai.

| Assumption | Value |
| --- | --- |
| Concurrent plays | 10000 |
| Bitrate | 4 Mbps |
| Aggregate | 40 Gbps |
| After a stall | 1.5 Mbps |

Agar aadhe viewers neeche wali seedhi pe hon, aggregate girta hai, aur aapko 40 ko taqdeer kehne ki jagah dubara hisaab karna chahiye. 40 hai 10000 guna 4, unit bits per second hai, bytes nahi.

## High-level design

Upload object storage mein jaata hai. Transcoder renditions likhta hai. Packager segments kaatta hai. Players CDN se segments maangte hain. Origin cache fill hai, steady path nahi.

:::diagram
title: Origin once, CDN for every play
caption: Upload lands in object storage. A transcoder writes several bitrates. Players pull segments from the CDN. A stall steps the player down to a lower bitrate.
lane: upload | object storage | transcoder
lane: player | CDN | segments
:::

## Deep dive

Original upload ko source rakho. Use chhote set of bitrates mein transcode karo, is lesson mein 4 aur 1.5 Mbps samet, aur unhe chhote segments mein kaato. Manifest segments aur bitrates ki list hai. Player manifest padhta hai, CDN se segments kheenchta hai, aur stall pe neeche wali seedhi chunta hai. Segments ko edge pe rendition aur time range ki key se cache karo. Manifest ko itni der cache mat karo ki live stream jhoot bole, agar baad mein live jodo. Is on-demand lesson mein lambi edge cache hi point hai. Origin segments store karta hai aur miss ka jawab deta hai. Authorization, agar video private ho, CDN URL dene se pehle check honi chahiye, warna edge us URL wale kisi ko bhi bytes khushi se de dega.

## Trade-offs

Zyada renditions stalls ko smooth karti hain aur storage aur transcode time ko guna karti hain. Lamba segment achhi tarah cache hota hai aur player ko react karne mein dheema karta hai. Origin se serve karna saral hai aur 40 Gbps pe mar jaata hai. Public CDN URL tez hai aur private video ko leak karta hai.

Case ko har baar usi order mein awaaz se chalo, kyunki jo sunne wala kho jaaye woh aapka hisaab check nahi kar sakta. Un jobs se shuru karo jo ek insaan khatam kar sake, us failure ke saath jo use nahi dekhna chahiye, jaise do baar charge, gayab redirect, ya woh unit bechna jo aapke paas nahi. Phir assumptions ko unit ke saath ek column mein likho. Ek baar guna karo. Product ko unit ke saath wapas padho. Ek second ki rate users ki ginti nahi hai, aur bytes ka total request rate nahi hai. Agar sunne wala ek factor badle, purana product kaat do aur naya nikaalo, usse pehle ki aap machine count ki hifazat karo. Picture uske baad aati hai. Har box ko process ya store ka naam do, aur har arrow ko request ya message ka. Agar aap na bata sako ki arrow kya le jaata hai, use hata do. Deep dive ek component hai, har box ki sair nahi. Woh chuno jo aapke abhi ke estimate pe pehle toote: cache key, shard key, queue retry, conditional row update, ya bade bytes ke aage CDN. Bolo retry kya karti hai. Same id ki doosri delivery kaam do baar nahi kare. Bolo kya jaan kar purana hai. Replica, feed cache, aur edge copy sab source se peeche ho sakte hain, aur yeh tabhi theek hai jab aapne naam liya ho. Nuksan pe khatam karo. Upar har design kuch kharab karta hai: tez read jo purani ho sake, shard jo doosri query ko har machine se puchwaye, seedha upload jisme API ne bytes dekhe hi nahi, shared limiter jo har call pe ek hop jode. Agar aap boxes pe ruk jao, aap khatam nahi hue. In lessons ki koi bhi rate kisi zinda company ka measurement nahi hai. Woh isliye hain taaki aap dubara nikaal sako. Jab pata na ho kaun sa box deep dive hai, sabse bade number ke peeche chalo. Agar number redirects hai, cache key aur shard ki baat karo. Agar number wire pe bytes hai, CDN ya object storage ki baat karo aur API ko us path se hatao. Agar number ek garam row hai, conditional update ki baat karo aur use average ke andar mat chhupao. Agar number retry hai, us id ki baat karo jo doosri koshish ko boring banaye. Woh path khicho aur boxes jodna band karo. Woh failure bolo jo insaan ko nahi dekhna chahiye, phir woh component jo use rokta hai, phir woh number jisne us component ko justified kiya. Unit ke bina number adhoora hai, isliye bytes, seconds, aur requests ko alag rakho aur unhe ek saath mat jodo. Jo design sirf tez hai aur nuksan nahi batata, use adhoora chhodo aur trade-off ek sentence mein likho.

## Summary

- 4 Mbps ki 10000 plays 40 Gbps hain. Woh traffic CDN pe hai.
- Origin upload aur segments store karta hai. Woh steady playback nahi uthata.
- Ek se zyada bitrate mein transcode karo. Stall 4 Mbps se 1.5 Mbps pe jaata hai.
- Segments edge pe cache karo. Private video ka URL banane se pehle permission check karo.
- 40 viewers guna bits per second hai. Bitrate mix badle to dubara nikaalo.

## Practice

1. 10000 guna 4 kya hai, aur unit kya hai?

:::answer
40000 megabits per second, yaani 40 gigabits per second.
:::

2. Steady playback kaun serve karta hai?

:::answer
CDN. Origin upload aur cache misses ke liye hai.
:::

3. Is lesson mein stall pe kya hota hai?

:::answer
Player 4 Mbps se 1.5 Mbps pe neeche aata hai.
:::

## Interview Q&A

:::qa
Har play origin pe kyun nahi?
---
Same bytes ka 40 Gbps ek storage cluster pe baith jaayega. Edge cacheable bytes dohrane ke liye hai.
:::

:::qa
Rendition kya hai?
---
Wahi video doosri bitrate pe encoded. Player chunta hai. Yeh lesson 4 aur 1.5 Mbps ka naam leta hai.
:::

:::qa
Segments kyun?
---
Player segment ki boundary pe bitrate badal sakta hai. Ek badi file beech mein quality nahi gira sakti bina naye download ke.
:::

:::qa
Private video CDN ko kahan todta hai?
---
Agar URL public aur lambi umar ka ho, koi bhi segment kheench sakta hai. Pehle permission check karo, ya chhoti umar ka URL use karo.
:::

:::qa
Aapne kya design nahi kiya?
---
Recommendations aur comments. Woh alag read paths hain aur byte problem ko chhupa denge. Lesson assumption badle to ise dubara nikaalo.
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
