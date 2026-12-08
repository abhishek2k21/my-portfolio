---
title: "URL shortener"
slug: url-shortener
section: system-design-cases
description: "Short code banao, 302 se redirect karo, aur mapping cache aur sharded store mein rakho."
tags: ["url-shortener","redirect","cache"]
code: none
---

## Why it matters

Lamba link chat box mein aukha hai. Product chhota hai: ek lambe URL ko short code banao, aur baad mein visitor ko usi lambe URL pe bhejo. Mushkil hissa string nahi hai. Is lesson mein read path write path se sau guna zyada vyast hai, isliye jo redirect hamesha database pe jaaye woh gir jaayega jab creates theek dikhein. Framework ka naam lene se pehle lookup, cache, aur shard key design karo.

Neeche har number lesson assumption hai. Yeh kisi company ka naapa hua traffic nahi hai. Number ke saath unit likho. Agar sunne wala ek input badle, purana total bachane se pehle phir se guna karo. Diagram ka box ek process ya store hai. Arrow ek request ya message hai. Deep dive us component ka naam leta hai jo pehle fail hota hai: cache key, shard key, queue, CDN, ya conditional write. Trade-off batata hai kya kharab hua. Sirf boxes ki list adhoora design hai.

## Requirements

Functional jobs woh hain jinhe aap demo kar sako. POST ek lamba URL aur code pao. GET us code pe 302 jiska Location wahi lamba URL ho. Missing code 404 hai. Expired code 410 hai. Khaali lamba URL 400 hai. Non-functional: redirect garam path hai, creates thandi path hain, aur dohraya GET doosra code nahi banaye. Accounts, analytics, ya custom domains tab tak mat jodo jab tak interviewer na pooche. Woh naye products hain.

## Estimates

Maan lo har second 100 naye codes aur har naye code pe 100 redirects. Product 10000 redirects har second hai. Is lesson mein har stored pair 500 bytes hai, isliye ek din ke creates 100 guna 500 guna 86400 hain, yaani 4320000000 bytes, indexes se pehle lagbhag 4.3 GB. Ek saal us figure guna 365 hai, lagbhag 1.6 TB. Base 62 mein length 6 mein 56800235584 codes hain. 100 creates ek second pe ek saal lagbhag 3.15 billion creates hai, isliye length 6 is lesson ke kai saal cover karta hai. Length 5 sirf 916132832 codes rakhta hai, jise yeh write rate paar kar jaayega.

| Assumption | Value |
| --- | --- |
| New codes per second | 100 |
| Redirects per new code | 100 |
| Redirects per second | 10000 |
| Bytes per stored pair | 500 |
| Bytes stored per day | 4320000000 |
| Base62 codes of length 6 | 56800235584 |

10000 ko 86400 se divide karke daily users mat kaho. 10000 redirects per second hai. Storage bytes hai, requests nahi. Agar creates 200 ek second ho jaayein aur read ratio 100 rahe, redirects 20000 ho jaate hain aur daily bytes double ho jaate hain. Factors yaad rakho.

## High-level design

Do paths. Create path lamba URL leta hai, id banata hai, encode karta hai, aur pair store karta hai. Open path code dhoondhta hai aur redirect karta hai. Cache open path pe baithta hai kyunki wahi path 10000 hai. Database dono paths ke liye source of truth hai.

:::diagram
title: Create stores the pair, open redirects
caption: POST writes the long URL and the short code into the database. GET reads the code from the cache or the database and answers 302. The read path does not mint a new code.
lane: client | POST long URL | API | database
lane: client | GET code | cache or database | 302
:::

## Deep dive

Ek numeric id banao jo sirf badhe, phir use base 62 mein encode karo taaki code chhota ho aur lookup uljhan wala na ho. Lambe URL ko code mein hash mat karo agar do log same URL chhota kar sakein aur aapko phir bhi do codes chahiye. Table ko short code se shard karo. Redirect tab ek shard se poochta hai, har shard se nahi. Cache key code hai aur value lamba URL plus expiry hai. Hit bina database ke 302 deta hai. Miss shard padhta hai, cache bharta hai, aur 302 deta hai. 404 ko lambi der cache mat karo, warna naya code dikhai nahi dega. Expiry row pe timestamp hai. Jab woh guzar jaaye, read 410 deti hai aur cache entry delete ho jaati hai. Mapping ke liye CDN kharab ghar hai: object chhota hai, aur purani edge copy expiry ke baad logon ko galat URL pe bhej degi. CDN tab lagao jab baad mein preview page serve karo, 302 lookup ke liye nahi.

## Trade-offs

Cache 10000 ko sasta banata hai aur woh code de sakta hai jise aapne abhi expire kiya, jab tak aap key delete na karo. Counter ko encode karna codes chhote aur guessable banata hai. Random codes guess karna mushkil hai aur key space barbaad karte hain, isliye lambi string ya collision check chahiye. Code se sharding ek redirect ko ek query banata hai aur 'is user ke saare links' ko shards pe scatter kar deta hai. Woh list tab tak chhodo jab tak woh requirement na ho.

Case ko har baar usi order mein awaaz se chalo, kyunki jo sunne wala kho jaaye woh aapka hisaab check nahi kar sakta. Un jobs se shuru karo jo ek insaan khatam kar sake, us failure ke saath jo use nahi dekhna chahiye, jaise do baar charge, gayab redirect, ya woh unit bechna jo aapke paas nahi. Phir assumptions ko unit ke saath ek column mein likho. Ek baar guna karo. Product ko unit ke saath wapas padho. Ek second ki rate users ki ginti nahi hai, aur bytes ka total request rate nahi hai. Agar sunne wala ek factor badle, purana product kaat do aur naya nikaalo, usse pehle ki aap machine count ki hifazat karo. Picture uske baad aati hai. Har box ko process ya store ka naam do, aur har arrow ko request ya message ka. Agar aap na bata sako ki arrow kya le jaata hai, use hata do. Deep dive ek component hai, har box ki sair nahi. Woh chuno jo aapke abhi ke estimate pe pehle toote: cache key, shard key, queue retry, conditional row update, ya bade bytes ke aage CDN. Bolo retry kya karti hai. Same id ki doosri delivery kaam do baar nahi kare. Bolo kya jaan kar purana hai. Replica, feed cache, aur edge copy sab source se peeche ho sakte hain, aur yeh tabhi theek hai jab aapne naam liya ho. Nuksan pe khatam karo. Upar har design kuch kharab karta hai: tez read jo purani ho sake, shard jo doosri query ko har machine se puchwaye, seedha upload jisme API ne bytes dekhe hi nahi, shared limiter jo har call pe ek hop jode. Agar aap boxes pe ruk jao, aap khatam nahi hue. In lessons ki koi bhi rate kisi zinda company ka measurement nahi hai. Woh isliye hain taaki aap dubara nikaal sako. Jab pata na ho kaun sa box deep dive hai, sabse bade number ke peeche chalo. Agar number redirects hai, cache key aur shard ki baat karo. Agar number wire pe bytes hai, CDN ya object storage ki baat karo aur API ko us path se hatao. Agar number ek garam row hai, conditional update ki baat karo aur use average ke andar mat chhupao. Agar number retry hai, us id ki baat karo jo doosri koshish ko boring banaye. Woh path khicho aur boxes jodna band karo. Woh failure bolo jo insaan ko nahi dekhna chahiye, phir woh component jo use rokta hai, phir woh number jisne us component ko justified kiya. Unit ke bina number adhoora hai, isliye bytes, seconds, aur requests ko alag rakho aur unhe ek saath mat jodo. Jo design sirf tez hai aur nuksan nahi batata, use adhoora chhodo aur trade-off ek sentence mein likho.

## Summary

- Create pair store karta hai. Open usi lambe URL pe 302 deta hai.
- Ek second mein 100 creates aur har ek pe 100 reads se 10000 redirects har second bante hain.
- 500-byte pairs ka ek din 4320000000 bytes hai. Base 62 ki length 6 mein 56800235584 codes hain.
- Code cache karo, code se shard karo, aur database ko source maano.
- Mapping sirf CDN pe mat rakho. Expiry jhoot bol degi.

## Practice

1. Is lesson mein 100 guna 100 kya hai, aur unit kya hai?

:::answer
10000 redirects per second. Factors naye codes per second aur har naye code pe redirects hain.
:::

2. Cache key short code kyun hai?

:::answer
Garam path code se GET hai. Hit ko lamba URL dena hai bina har shard se pooche.
:::

3. Yahan length 5 chhoti kyun hai?

:::answer
62 ki paanchvi power 916132832 codes hai. Yeh lesson ek saal mein lagbhag 3.15 billion codes banata hai, isliye length 5 khatam ho jaayegi.
:::

## Interview Q&A

:::qa
Do paths kya hain?
---
Create lamba URL aur code likhta hai. Open code padhta hai aur 302 deta hai. Open code nahi banata.
:::

:::qa
Redirect pehle kahan dekhta hai?
---
Cache mein, short code ki key se. Miss us shard ko padhta hai jiske paas woh code hai, phir cache bharta hai.
:::

:::qa
Code se shard kyun, user se kyun nahi?
---
Garam query ek code hai. User se sharding redirect ko user ke bina shard nahi chunne deti.
:::

:::qa
410 kis liye hai?
---
Code maujood tha aur expire ho gaya. 404 ka matlab hai woh store hi nahi hua. Client inhe alag pahchan sakta hai.
:::

:::qa
Lambe URL ko code ki tarah hash kyun nahi?
---
Same URL ke do creates takraayenge ya ek code share karenge. Counter plus base 62 har baar naya code deta hai.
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
