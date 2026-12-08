---
title: "Autocomplete"
slug: autocomplete
section: system-design-cases
description: "Ek second ki do hazaar queries guna paanch suggestions hai das hazaar slots. Garam prefixes memory mein rehte hain."
tags: ["autocomplete","prefix","cache"]
code: none
---

## Why it matters

Keystroke us har title ki table scan ka wait nahi karega jo aapne kabhi dekha. Suggestion taiyaar hona chahiye. Kitni baar koi phrase type hua uski ginti ek minute purani ho sakti hai. Jo list user dekhe woh poori scan nahi ho sakti.

Neeche har number lesson assumption hai. Yeh kisi company ka naapa hua traffic nahi hai. Number ke saath unit likho. Agar sunne wala ek input badle, purana total bachane se pehle phir se guna karo. Diagram ka box ek process ya store hai. Arrow ek request ya message hai. Deep dive us component ka naam leta hai jo pehle fail hota hai: cache key, shard key, queue, CDN, ya conditional write. Trade-off batata hai kya kharab hua. Sirf boxes ki list adhoora design hai.

## Requirements

Ek prefix do, completions ki chhoti list return karo, sabse zyada frequency pehle. Frequency updates late ho sakte hain. Query log ke badhne pe tez rehni chahiye. Yahan spelling correction mat design karo.

## Estimates

Ek second ki 2000 prefix queries guna 5 suggestions hai 10000 suggestion slots ek second. Yahi serving structure ki read rate hai. Frequency log ek write stream hai jise aap batch karte ho. Keystroke pe log nahi dhoondhte.

| Assumption | Value |
| --- | --- |
| Queries per second | 2000 |
| Suggestions each | 5 |
| Slots per second | 10000 |

Paanch ek product choice hai. Das suggestions slots ko 20000 kar dete hain aur yeh baat nahi badalte ki structure memory se jawab de.

## High-level design

Keystrokes garam prefixes ke cache ya in-memory prefix structure pe jaate hain. Alag job frequency log ko us structure mein jodti hai. User path log ko nahi chhuta.

:::diagram
title: Keystroke hits memory, not the log
caption: A prefix query reads an in-memory structure or a hot cache. The frequency log is the source that rebuilds that structure. The keystroke does not scan the log.
lane: keystroke | prefix cache or memory | top suggestions
lane: frequency log | rebuild | memory
:::

## Deep dive

Trie, ya sorted prefix index, har prefix ke neeche completions rakhta hai taaki lookup walk ho, scan nahi. Har node pehle se ranked top completions rakh sakta hai, jisse 5-slot ka jawab ek node ka read ban jaata hai. Frequency log se woh ranking har minute rebuild karna is lesson ke liye kaafi hai. Har keystroke pe karna poore tree ko lock karta hai. Sabse garam prefixes cache karo, jo ek ya do characters hain, kyunki woh zyada traffic hain aur dheere badalte hain. Naya rare phrase agle rebuild ka wait kar sakta hai. Memory ko pehle character se shard karo agar ek machine tree na sambhale, aur maan lo ki prefix query ek shard pe jaati hai.

## Trade-offs

Tazi ranking ka matlab zyada rebuilds aur bhaari write path hai. Purani ranking ka matlab hai naya meme ek minute tak gayab hai. Chhote prefixes cache karna tree ko bachata hai aur thodi purani list deta hai. Har keystroke pe log scan karna saral hai aur 2000 queries ek second pe mar jaata hai.

Case ko har baar usi order mein awaaz se chalo, kyunki jo sunne wala kho jaaye woh aapka hisaab check nahi kar sakta. Un jobs se shuru karo jo ek insaan khatam kar sake, us failure ke saath jo use nahi dekhna chahiye, jaise do baar charge, gayab redirect, ya woh unit bechna jo aapke paas nahi. Phir assumptions ko unit ke saath ek column mein likho. Ek baar guna karo. Product ko unit ke saath wapas padho. Ek second ki rate users ki ginti nahi hai, aur bytes ka total request rate nahi hai. Agar sunne wala ek factor badle, purana product kaat do aur naya nikaalo, usse pehle ki aap machine count ki hifazat karo. Picture uske baad aati hai. Har box ko process ya store ka naam do, aur har arrow ko request ya message ka. Agar aap na bata sako ki arrow kya le jaata hai, use hata do. Deep dive ek component hai, har box ki sair nahi. Woh chuno jo aapke abhi ke estimate pe pehle toote: cache key, shard key, queue retry, conditional row update, ya bade bytes ke aage CDN. Bolo retry kya karti hai. Same id ki doosri delivery kaam do baar nahi kare. Bolo kya jaan kar purana hai. Replica, feed cache, aur edge copy sab source se peeche ho sakte hain, aur yeh tabhi theek hai jab aapne naam liya ho. Nuksan pe khatam karo. Upar har design kuch kharab karta hai: tez read jo purani ho sake, shard jo doosri query ko har machine se puchwaye, seedha upload jisme API ne bytes dekhe hi nahi, shared limiter jo har call pe ek hop jode. Agar aap boxes pe ruk jao, aap khatam nahi hue. In lessons ki koi bhi rate kisi zinda company ka measurement nahi hai. Woh isliye hain taaki aap dubara nikaal sako. Jab pata na ho kaun sa box deep dive hai, sabse bade number ke peeche chalo. Agar number redirects hai, cache key aur shard ki baat karo. Agar number wire pe bytes hai, CDN ya object storage ki baat karo aur API ko us path se hatao. Agar number ek garam row hai, conditional update ki baat karo aur use average ke andar mat chhupao. Agar number retry hai, us id ki baat karo jo doosri koshish ko boring banaye. Woh path khicho aur boxes jodna band karo. Woh failure bolo jo insaan ko nahi dekhna chahiye, phir woh component jo use rokta hai, phir woh number jisne us component ko justified kiya. Unit ke bina number adhoora hai, isliye bytes, seconds, aur requests ko alag rakho aur unhe ek saath mat jodo. Jo design sirf tez hai aur nuksan nahi batata, use adhoora chhodo aur trade-off ek sentence mein likho.

## Summary

- 2000 queries guna 5 suggestions hai 10000 slots ek second.
- Memory se serve karo. Keystroke pe frequency log scan mat karo.
- Ranking pehle se karo. Schedule pe rebuild karo, har keystroke ke lock pe nahi.
- Sabse chhote prefixes cache karo. Woh zyada traffic hain.
- Naya rare phrase agle rebuild ka wait kar sakta hai.

## Practice

1. 2000 guna 5 kya hai?

:::answer
10000 suggestion slots per second, serving path ki read rate.
:::

2. Keystroke kya padhta hai?

:::answer
Memory structure ya garam prefix cache, raw frequency log nahi.
:::

3. Naya phrase kitna taza hai?

:::answer
Woh agle rebuild pe dikhta hai. Yeh lesson usi second ka promise nahi karta.
:::

## Interview Q&A

:::qa
Memory kyun?
---
2000 lookups ek second har ek badhte log ko scan nahi kar sakte. Prefix structure ki walk bounded hai.
:::

:::qa
Top 5 pehle se kyun?
---
Read time pe ranking us prefix ke neeche har completion pe chalti hai. Winners store karna read ko ek node bana deta hai.
:::

:::qa
Jaankar purana kya hai?
---
Frequencies. Ek minute purani ginti theek hai. Ek minute purana keystroke jawab jo disk scan kare woh trade nahi hai jo aap chahte ho.
:::

:::qa
Shard kaise?
---
Pehle character ya pehle kuch se, taaki ek prefix ek machine pe jaaye. Query fan out nahi hoti.
:::

:::qa
Scope se bahar kya hai?
---
Spelling correction. Woh doosra index aur doosra product hai. Lesson assumption badle to ise dubara nikaalo.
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
