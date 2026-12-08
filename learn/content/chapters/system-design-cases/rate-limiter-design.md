---
title: "Rate limiter"
slug: rate-limiter-design
section: system-design-cases
description: "Shared store mein ek atomic check. 64 bytes ki ek crore keys 640000000 bytes hain."
tags: ["rate-limiter","redis","token"]
code: none
---

## Why it matters

Jo limit ek API process mein rehti hai woh jhoot hai jaise hi aap do processes chalao. Har process sirf woh ginta hai jo woh dekhta hai, isliye client poora budget har machine ko bhej sakta hai. Limiter ko ek key ka ek faisla hona chahiye, har server ke saath shared. Faisla atomic bhi hona chahiye. Do requests jo dono 'ek token bacha' padhein, dono use kharch karengi agar read aur write alag hon.

Neeche har number lesson assumption hai. Yeh kisi company ka naapa hua traffic nahi hai. Number ke saath unit likho. Agar sunne wala ek input badle, purana total bachane se pehle phir se guna karo. Diagram ka box ek process ya store hai. Arrow ek request ya message hai. Deep dive us component ka naam leta hai jo pehle fail hota hai: cache key, shard key, queue, CDN, ya conditional write. Trade-off batata hai kya kharab hua. Sirf boxes ki list adhoora design hai.

## Requirements

Call allow karo jab user ke paas budget bacha ho. 429 se mana karo jab na ho. Client ko limit batao, 500 nahi. Wahi count lagao chahe call kisi bhi API server pe aaye. Is case mein dashboard mat banao. Kaam request path pe allow ya reject hai.

## Estimates

Ek crore users jo call kar sakte hain, har ek ka 64 bytes state: key, bache tokens, aur last refill time. Yeh 640000000 bytes hai, lagbhag 640 MB, overhead se pehle. Lesson ka bucket 10 tokens rakhta hai aur har second 1 token bharta hai. Jo user 0 pe 3 seconds baithe, uske paas phir 3 tokens hain, aur kabhi 10 se zyada nahi. Memory woh estimate hai jo batati hai yeh state ek shared store pe fit hoti hai ya nahi.

| Assumption | Value |
| --- | --- |
| Keys | 10000000 |
| Bytes per key | 64 |
| State bytes | 640000000 |
| Bucket size | 10 tokens |
| Refill | 1 token each second |

Ek crore ko request rate se guna karke memory mat kaho. Memory keys guna bytes hai. Request rate batati hai store ko kitne atomic updates khatam karne hain, jo alag line hai agar interviewer pooche.

## High-level design

API server stateless hai. Woh user id shared token store ko bhejta hai aur allow ya reject ka wait karta hai. Store counters ka maalik hai. Rejected call HTTP 429 banti hai.

:::diagram
title: Every API server asks one limiter
caption: The API servers do not keep their own counters. Each request asks the shared store to spend one token for that user. An empty bucket returns 429.
lane: API server | user key | shared token store
lane: empty bucket | 429 | client
:::

## Deep dive

Us user ke liye token count aur timestamp ek value mein rakho. Update unhe padhe, beete time ka refill jode, 10 pe cap kare, aur ek ghataaye agar token bacha ho. Yeh store mein ek operation ho, API server ke get ke baad set nahi. Do servers jo get-then-set karein dono last token dekhenge. Ek script ya ek atomic command woh race band karti hai. Agar store down ho, requirements mein decide karo ki fail open (call allow) karoge ya fail closed (429). Yeh lesson fail closed karta hai, kyunki limiter ka point service ko bachana hai. Local fallback counter alag product hai aur servers pe alag ho jaayega.

## Trade-offs

Ek shared store count ko sach banata hai aur har request pe ek network hop jodta hai. Fail closed service ko bachata hai aur store bimaar hone pe sabko mana karta hai. Fail open upar rehta hai aur burst ko jaane deta hai. Moti key, jaise har IP pe ek bucket, memory bachati hai aur us address ke peeche har user ko saza deti hai.

Case ko har baar usi order mein awaaz se chalo, kyunki jo sunne wala kho jaaye woh aapka hisaab check nahi kar sakta. Un jobs se shuru karo jo ek insaan khatam kar sake, us failure ke saath jo use nahi dekhna chahiye, jaise do baar charge, gayab redirect, ya woh unit bechna jo aapke paas nahi. Phir assumptions ko unit ke saath ek column mein likho. Ek baar guna karo. Product ko unit ke saath wapas padho. Ek second ki rate users ki ginti nahi hai, aur bytes ka total request rate nahi hai. Agar sunne wala ek factor badle, purana product kaat do aur naya nikaalo, usse pehle ki aap machine count ki hifazat karo. Picture uske baad aati hai. Har box ko process ya store ka naam do, aur har arrow ko request ya message ka. Agar aap na bata sako ki arrow kya le jaata hai, use hata do. Deep dive ek component hai, har box ki sair nahi. Woh chuno jo aapke abhi ke estimate pe pehle toote: cache key, shard key, queue retry, conditional row update, ya bade bytes ke aage CDN. Bolo retry kya karti hai. Same id ki doosri delivery kaam do baar nahi kare. Bolo kya jaan kar purana hai. Replica, feed cache, aur edge copy sab source se peeche ho sakte hain, aur yeh tabhi theek hai jab aapne naam liya ho. Nuksan pe khatam karo. Upar har design kuch kharab karta hai: tez read jo purani ho sake, shard jo doosri query ko har machine se puchwaye, seedha upload jisme API ne bytes dekhe hi nahi, shared limiter jo har call pe ek hop jode. Agar aap boxes pe ruk jao, aap khatam nahi hue. In lessons ki koi bhi rate kisi zinda company ka measurement nahi hai. Woh isliye hain taaki aap dubara nikaal sako. Jab pata na ho kaun sa box deep dive hai, sabse bade number ke peeche chalo. Agar number redirects hai, cache key aur shard ki baat karo. Agar number wire pe bytes hai, CDN ya object storage ki baat karo aur API ko us path se hatao. Agar number ek garam row hai, conditional update ki baat karo aur use average ke andar mat chhupao. Agar number retry hai, us id ki baat karo jo doosri koshish ko boring banaye. Woh path khicho aur boxes jodna band karo. Woh failure bolo jo insaan ko nahi dekhna chahiye, phir woh component jo use rokta hai, phir woh number jisne us component ko justified kiya. Unit ke bina number adhoora hai, isliye bytes, seconds, aur requests ko alag rakho aur unhe ek saath mat jodo. Jo design sirf tez hai aur nuksan nahi batata, use adhoora chhodo aur trade-off ek sentence mein likho.

## Summary

- Do API servers ke baad per-process counter limit nahi rehta.
- 64 bytes ki ek crore keys lesson state ke 640000000 bytes hain.
- Bucket 10 rakhta hai aur har second 1 token bharta hai, 10 se aage nahi.
- Token ek atomic update mein kharch karo taaki do callers last token na le sakein.
- Yeh lesson 429 ke saath fail closed karta hai jab store jawab na de.

## Practice

1. 64 bytes ki 10000000 keys kitne bytes use karti hain?

:::answer
640000000 bytes, store overhead se pehle.
:::

2. Get-then-set galat kyun hai?

:::answer
Do servers dono ek bacha token padh sakte hain aur dono zero likh sakte hain. User ne ek token ke liye do calls kharch kar di.
:::

3. Store down ho to yeh lesson kya karta hai?

:::answer
Fail closed. API limit chhodne ki jagah 429 deta hai.
:::

## Interview Q&A

:::qa
Counter API process mein kyun nahi?
---
Doosre process ki apni memory hai. Client ko har machine pe naya budget milta hai. Lesson assumption badle to ise dubara nikaalo.
:::

:::qa
Atomic kya hona chahiye?
---
Refill plus spend. Agar woh do calls hon, do requests last token dono paar kar sakti hain.
:::

:::qa
64 bytes mein kya hai?
---
Key, bache tokens, aur last refill ka time. Lesson yeh size use karta hai. Asli encoding alag ho sakti hai. Jo size maano use bolo.
:::

:::qa
Refill ko 10 pe cap kyun?
---
Khali samay infinite burst jama nahi kare. Teen shaant seconds 3 tokens jodte hain. Tees shaant seconds phir bhi 10 pe rukte hain.
:::

:::qa
Fail open kab karoge?
---
Jab har user ko mana karna ek chhoti unlimited khidki se bura ho. Yeh lesson doosri taraf chunta hai, aur aapko yeh bolna chahiye.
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
