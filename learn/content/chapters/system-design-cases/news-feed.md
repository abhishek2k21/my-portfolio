---
title: "News feed"
slug: news-feed
section: system-design-cases
description: "Normal post ko fan out karo. Cutoff se zyada followers wale celebrity ko pull karo."
tags: ["news-feed","fanout","cache"]
code: none
---

## Why it matters

Ek post ko har follower ki list mein daalna sasta hai jab kisi ke 400 followers hon aur vinashkari hai jab kisi ke 1 crore hon. Design ko un do writes ko alag karna hai. Sabke liye ek hi fanout ya to write path pighla dega ya celebrity ka post un logon ke liye late karega jo app kholte hain.

Neeche har number lesson assumption hai. Yeh kisi company ka naapa hua traffic nahi hai. Number ke saath unit likho. Agar sunne wala ek input badle, purana total bachane se pehle phir se guna karo. Diagram ka box ek process ya store hai. Arrow ek request ya message hai. Deep dive us component ka naam leta hai jo pehle fail hota hai: cache key, shard key, queue, CDN, ya conditional write. Trade-off batata hai kya kharab hua. Sirf boxes ki list adhoora design hai.

## Requirements

Post publish karo. Follower ko un logon ke recent posts ka feed dikhao jinhe woh follow karta hai, naya pehle. Celebrity ka post phir bhi dikhe. Use publish time pe ek crore lists mein copy nahi hona. Is lesson mein ads ya ranking mat banao. Time se order kaafi hai.

## Estimates

Ek second ke 100 posts guna 400 average followers hai 40000 feed writes ek second, agar har post fan out ho. Woh average celebrity ko chhupata hai. Lesson ka cutoff 10000 followers hai. Uske barabar ya upar aap fan out nahi karte. Aap post celebrity pe record karte ho aur follower ke read pe merge karte ho. 40000 ka figure sirf normal-user path hai.

| Assumption | Value |
| --- | --- |
| Posts per second | 100 |
| Average followers | 400 |
| Fanout writes per second | 40000 |
| Celebrity cutoff | 10000 followers |

Agar 1 crore followers wala ek celebrity ek baar post kare, poora fanout ek post ke liye 1 crore writes hoga, jo 40000-per-second budget ke 250 seconds hain. Isliye cutoff hai. 40000 kehte waqt cutoff bolo.

## High-level design

Post API pe aata hai, phir normal authors ke liye fanout worker pe, jo har follower ke feed cache mein chhoti entries likhta hai. Reads us cache pe jaati hain. Celebrity posts worker ko chhodte hain aur read time pe merge hote hain.

:::diagram
title: Fanout for most, pull for a celebrity
caption: A normal post is written into each follower's feed cache. A celebrity above the cutoff is not fanned out. The read merges that celebrity in at request time.
lane: post | fanout worker | follower feed cache
lane: read | feed cache | celebrity pull | merge
:::

## Deep dive

Feed cache har user ki list hai, capped, jaise aakhri kuch sau post ids. Worker ek id append karta hai. Woh poori post body ko laakhon jagah copy nahi karta. Body ek baar rehti hai, post id se keyed. Celebrity woh author hai jiske followers 10000 ya usse zyada hon. Unka post unki apni timeline pe store hota hai. Jab follower padhta hai, aap unki fanout list aur un celebrities ke recent posts lete ho jinhe woh follow karte hain, time se merge karte ho, aur ek page return karte ho. Us merged page ko thodi der cache karo agar wahi user refresh kare, aur itni der nahi ki naya post gayab rahe. Follower graph ka read worker ke liye kaafi tez hona chahiye. Agar graph bahut bada ho, worker follower ids ko pages mein padhta hai. Failed fanout queue se retry hota hai. Same post id do baar append karna ek entry chhode.

## Trade-offs

Fanout read ko ek list banata hai aur celebrity ke liye write ko bahut bada banata hai. Pull write ko ek row banata hai aur har read ko feed jodne pe lagata hai. Cutoff samjhauta hai, aur woh us insaan ke liye galat hai jo 10000 se thoda neeche baithe aur achanak viral ho jaaye. Aap unhe line ke paar der se le jaoge. Yeh bolo.

Case ko har baar usi order mein awaaz se chalo, kyunki jo sunne wala kho jaaye woh aapka hisaab check nahi kar sakta. Un jobs se shuru karo jo ek insaan khatam kar sake, us failure ke saath jo use nahi dekhna chahiye, jaise do baar charge, gayab redirect, ya woh unit bechna jo aapke paas nahi. Phir assumptions ko unit ke saath ek column mein likho. Ek baar guna karo. Product ko unit ke saath wapas padho. Ek second ki rate users ki ginti nahi hai, aur bytes ka total request rate nahi hai. Agar sunne wala ek factor badle, purana product kaat do aur naya nikaalo, usse pehle ki aap machine count ki hifazat karo. Picture uske baad aati hai. Har box ko process ya store ka naam do, aur har arrow ko request ya message ka. Agar aap na bata sako ki arrow kya le jaata hai, use hata do. Deep dive ek component hai, har box ki sair nahi. Woh chuno jo aapke abhi ke estimate pe pehle toote: cache key, shard key, queue retry, conditional row update, ya bade bytes ke aage CDN. Bolo retry kya karti hai. Same id ki doosri delivery kaam do baar nahi kare. Bolo kya jaan kar purana hai. Replica, feed cache, aur edge copy sab source se peeche ho sakte hain, aur yeh tabhi theek hai jab aapne naam liya ho. Nuksan pe khatam karo. Upar har design kuch kharab karta hai: tez read jo purani ho sake, shard jo doosri query ko har machine se puchwaye, seedha upload jisme API ne bytes dekhe hi nahi, shared limiter jo har call pe ek hop jode. Agar aap boxes pe ruk jao, aap khatam nahi hue. In lessons ki koi bhi rate kisi zinda company ka measurement nahi hai. Woh isliye hain taaki aap dubara nikaal sako. Jab pata na ho kaun sa box deep dive hai, sabse bade number ke peeche chalo. Agar number redirects hai, cache key aur shard ki baat karo. Agar number wire pe bytes hai, CDN ya object storage ki baat karo aur API ko us path se hatao. Agar number ek garam row hai, conditional update ki baat karo aur use average ke andar mat chhupao. Agar number retry hai, us id ki baat karo jo doosri koshish ko boring banaye. Woh path khicho aur boxes jodna band karo. Woh failure bolo jo insaan ko nahi dekhna chahiye, phir woh component jo use rokta hai, phir woh number jisne us component ko justified kiya. Unit ke bina number adhoora hai, isliye bytes, seconds, aur requests ko alag rakho aur unhe ek saath mat jodo. Jo design sirf tez hai aur nuksan nahi batata, use adhoora chhodo aur trade-off ek sentence mein likho.

## Summary

- Normal posts fan out hote hain. Celebrity posts read time pe pull hote hain.
- Ek second ke 100 posts guna 400 followers hai 40000 fanout writes ek second.
- Lesson cutoff 10000 followers hai. Usse upar post ko har feed mein copy mat karo.
- Post bodies ek baar rakho. Feed lists ids rakhti hain.
- Retry same post id do baar insert na kare.

## Practice

1. 100 guna 400 kya hai?

:::answer
40000 fanout writes per second, average follower count ke liye, celebrity ke liye nahi.
:::

2. 10000 followers pe kya hota hai?

:::answer
Author cutoff paar karta hai. Naye posts unki timeline pe store hote hain aur follower ke read pe merge hote hain.
:::

3. Feed cache kya store karta hai?

:::answer
Us user ke post ids, har body ki poori copy nahi.
:::

## Interview Q&A

:::qa
Sabko fan out kyun nahi?
---
Ek celebrity post laakhon writes hoga. 40000-per-second budget 400 ke average ke liye hai, us spike ke liye nahi.
:::

:::qa
Sabko pull kyun nahi?
---
Har feed read har follow ko query karegi. Woh read hai jise users din bhar maarte hain. Fanout write time pe kharch karta hai taaki aam read ek list ho.
:::

:::qa
Post body kahan rehti hai?
---
Ek baar, post id ke neeche. Lists uski taraf point karti hain. Body ko har feed mein copy karna storage ko follower count se guna kar deta hai.
:::

:::qa
Read page kaise banati hai?
---
User ki fanout list plus un celebrities ke recent posts jinhe woh follow karta hai, time se merge.
:::

:::qa
Agar fanout beech mein crash ho?
---
Queue retry karti hai. Post id ka append idempotent hai, isliye follower do copies nahi dekhta.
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
