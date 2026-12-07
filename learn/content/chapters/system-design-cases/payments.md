---
title: "Payments"
slug: payments
section: system-design-cases
description: "Ek idempotency key ki teen retries phir bhi ek ledger line likhti hain."
tags: ["payments","ledger","idempotency"]
code: none
---

## Why it matters

Jo payment request timeout ho woh phir bheji jaayegi. Agar aap har baar naya charge insert karo, customer ek click ke liye teen baar deta hai. Ledger hi yaad hai. Key woh hai jisse retry us yaad ko dhoondhti hai.

Neeche har number lesson assumption hai. Yeh kisi company ka naapa hua traffic nahi hai. Number ke saath unit likho. Agar sunne wala ek input badle, purana total bachane se pehle phir se guna karo. Diagram ka box ek process ya store hai. Arrow ek request ya message hai. Deep dive us component ka naam leta hai jo pehle fail hota hai: cache key, shard key, queue, CDN, ya conditional write. Trade-off batata hai kya kharab hua. Sirf boxes ki list adhoora design hai.

## Requirements

Ek customer action ke liye charge ek baar lo. Same key wali retry pehla result return kare aur paise phir na hilaaye. Movement us ledger mein likho jise aap jagah pe edit nahi karte. Order service ko tab batao jab ledger line maujood ho. Yahan bank ka card network mat design karo.

## Estimates

Lesson badi QPS nahi hai. Yeh teen attempts aur ek line hai. Mehengi bug extra line hai, request rate nahi. Safalta ke baad ek outbox message order ko batata hai. Teen HTTP retries phir bhi wohi ek message banayein, teen nahi.

| Assumption | Value |
| --- | --- |
| Charge attempts | 3 |
| Ledger lines for that key | 1 |
| Outbox messages after success | 1 |

Agar baad mein 50 charges ek second maano, ledger append rate 50 lines ek second hai, 150 nahi, jab tak key retries ko jod de. Database size karne se pehle yeh bolo.

## High-level design

Charge API key check karti hai, us key ki pehli nazar pe ledger line append karti hai, aur uske baad stored result return karti hai. Outbox row ledger line ke saath usi transaction mein likhi jaati hai. Worker use publish karta hai.

:::diagram
title: One key, one ledger line
caption: The charge API looks up the idempotency key. The first call appends a ledger line. A retry returns that same result. An outbox message tells the order service after the line exists.
lane: client | charge API | key lookup | ledger
lane: ledger | outbox | order service
:::

## Deep dive

Ledger append-only hai. Charge nayi line hai, balance column ka update nahi jise do requests dono padh sakein aur dono likh sakein. Idempotency key unique hai. Line ka insert aur key ka insert saath mein safal hon ya bilkul nahi. Retry key select karti hai, line dhoondhti hai, aur use return karti hai. Us path pe card network ko phir call mat karo. Outbox usi database transaction mein hai taaki aap paise commit karke order service ko batana na bhoolo. Worker outbox message ek se zyada baar bhej sakta hai. Order service ko us message id ko bhi idempotent maanna hai. Balances, agar rakho, lines se niklein ya append ke saath usi transaction mein update hon. Jo balance doosri request mein update ho wahi tarika hai jisse double charge wapas aa jaata hai.

## Trade-offs

Append-only ledger audit karna aasaan hai aur disk pe ek balance cell se bada hai. Unique key har retry pe lookup jodti hai aur double charge hataati hai. Outbox ko usi transaction mein rakhna payment database ko ek row se jodta hai jise aap andha bhej sakte the, aur yeh chup si safalta ko rokta hai.

Case ko har baar usi order mein awaaz se chalo, kyunki jo sunne wala kho jaaye woh aapka hisaab check nahi kar sakta. Un jobs se shuru karo jo ek insaan khatam kar sake, us failure ke saath jo use nahi dekhna chahiye, jaise do baar charge, gayab redirect, ya woh unit bechna jo aapke paas nahi. Phir assumptions ko unit ke saath ek column mein likho. Ek baar guna karo. Product ko unit ke saath wapas padho. Ek second ki rate users ki ginti nahi hai, aur bytes ka total request rate nahi hai. Agar sunne wala ek factor badle, purana product kaat do aur naya nikaalo, usse pehle ki aap machine count ki hifazat karo. Picture uske baad aati hai. Har box ko process ya store ka naam do, aur har arrow ko request ya message ka. Agar aap na bata sako ki arrow kya le jaata hai, use hata do. Deep dive ek component hai, har box ki sair nahi. Woh chuno jo aapke abhi ke estimate pe pehle toote: cache key, shard key, queue retry, conditional row update, ya bade bytes ke aage CDN. Bolo retry kya karti hai. Same id ki doosri delivery kaam do baar nahi kare. Bolo kya jaan kar purana hai. Replica, feed cache, aur edge copy sab source se peeche ho sakte hain, aur yeh tabhi theek hai jab aapne naam liya ho. Nuksan pe khatam karo. Upar har design kuch kharab karta hai: tez read jo purani ho sake, shard jo doosri query ko har machine se puchwaye, seedha upload jisme API ne bytes dekhe hi nahi, shared limiter jo har call pe ek hop jode. Agar aap boxes pe ruk jao, aap khatam nahi hue. In lessons ki koi bhi rate kisi zinda company ka measurement nahi hai. Woh isliye hain taaki aap dubara nikaal sako. Jab pata na ho kaun sa box deep dive hai, sabse bade number ke peeche chalo. Agar number redirects hai, cache key aur shard ki baat karo. Agar number wire pe bytes hai, CDN ya object storage ki baat karo aur API ko us path se hatao. Agar number ek garam row hai, conditional update ki baat karo aur use average ke andar mat chhupao. Agar number retry hai, us id ki baat karo jo doosri koshish ko boring banaye. Woh path khicho aur boxes jodna band karo. Woh failure bolo jo insaan ko nahi dekhna chahiye, phir woh component jo use rokta hai, phir woh number jisne us component ko justified kiya. Unit ke bina number adhoora hai, isliye bytes, seconds, aur requests ko alag rakho aur unhe ek saath mat jodo. Jo design sirf tez hai aur nuksan nahi batata, use adhoora chhodo aur trade-off ek sentence mein likho.

## Summary

- Ek key ki teen attempts ek ledger line likhti hain.
- Ledger append-only hai. Do requests se balance ko read-modify-write mat karo.
- Key aur line saath commit hoti hain. Retry line return karti hai aur phir charge nahi karti.
- Outbox usi transaction mein baithta hai.
- Order service dohraye outbox message id ko ignore kare.

## Practice

1. Teen retries kitni ledger lines banati hain?

:::answer
Ek, agar woh ek idempotency key share karein.
:::

2. Doosri request mein balance update kyun nahi?

:::answer
Do requests dono purana balance padh sakti hain aur dono likh sakti hain. Ek charge gayab ho jaata hai ya do baar lagta hai.
:::

3. Outbox usi transaction mein kyun hai?

:::answer
Taaki aap paise commit karke notification row se pehle fail na ho jao.
:::

## Interview Q&A

:::qa
Retry kya return karti hai?
---
Pehli safal line ka stored result. Woh card network ko phir call nahi karti. Lesson assumption badle to ise dubara nikaalo.
:::

:::qa
Unique kya hai?
---
Idempotency key. Us key ka doosra insert fail hota hai, aur handler jeetne wali row padhta hai.
:::

:::qa
Append-only kyun?
---
Paise ke movement ki history rehti hai. Jagah pe balance ke paas yeh kahani nahi hoti ki woh wahan kaise pahuncha, jab tak aap lines bhi na rakho.
:::

:::qa
Agar outbox worker crash ho?
---
Woh message retry karta hai. Consumer message id pe dedupe karta hai. Paise ki line pehle se commit hai.
:::

:::qa
Scope se bahar kya hai?
---
Card network khud. Yeh case charge ka record hai aur order pe exactly-once asar hai. Lesson assumption badle to ise dubara nikaalo.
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
