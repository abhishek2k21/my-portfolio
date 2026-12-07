---
title: "Distributed cache"
slug: distributed-cache
section: system-design-cases
description: "1000 bytes ke pachaas hazaar gets 50 MB/s hain. 4 nodes ke saath key 42 node 2 pe girti hai."
tags: ["distributed-cache","hash","replica"]
code: none
---

## Why it matters

Ek cache machine ek jagah hai kho jaane ki aur ek network card hai bhar jaane ki. Keys ko machines pe baantna capacity badhata hai aur naya sawal banata hai: is key ka maalik kaun si machine hai, aur kya hota hai jab woh machine mare. Jawab key ka function plus ek copy hai, har node ko phone call nahi.

Neeche har number lesson assumption hai. Yeh kisi company ka naapa hua traffic nahi hai. Number ke saath unit likho. Agar sunne wala ek input badle, purana total bachane se pehle phir se guna karo. Diagram ka box ek process ya store hai. Arrow ek request ya message hai. Deep dive us component ka naam leta hai jo pehle fail hota hai: cache key, shard key, queue, CDN, ya conditional write. Trade-off batata hai kya kharab hua. Sirf boxes ki list adhoora design hai.

## Requirements

Key se get aur set karo. Get value dhoondhe bina har node se pooche. Ek node khona sirf wahi copy khona nahi hona chahiye. Badli hui node clients ko hamesha andaza nahi karne de. Is case mein cache ke peeche database mat design karo. Cache hi system hai.

## Estimates

Ek second ke 50000 gets guna 1000 bytes hai 50000000 bytes ek second, yaani 50 MB/s. 4 nodes pe yeh lagbhag 12.5 MB/s har ek hai agar keys barabar hon, jo nahi hongi agar ek key mashhoor ho. Placement ka lesson chhota hai: 42 ko 4 se divide karne pe remainder 2 bachta hai, isliye key 42 node 2 pe rehti hai.

| Assumption | Value |
| --- | --- |
| Gets per second | 50000 |
| Bytes per value | 1000 |
| Bytes per second | 50000000 |
| Nodes | 4 |
| Key | 42 |
| Node for key 42 | 2 |

50 MB/s steady get traffic hai. Jo miss database se bhare woh extra hai aur is 50 mein nahi hai. Agar baad mein database jodo to yeh bolo.

## High-level design

Clients key se node nikalte hain aur us node se baat karte hain. Har slot ki replica hai. Mara hua primary replica se serve hota hai jab tak ring na hile.

:::diagram
title: The key picks a node, a replica keeps a copy
caption: Clients hash the key to a node. Key 42 modulo 4 is node 2. A replica of that slot answers if node 2 is down, and it can be slightly behind.
lane: client | hash key | node 2
lane: node 2 | replica slot
:::

## Deep dive

Modulo 4 lesson ka function hai: key 42 node 2 pe jaati hai. Ise samjhana aasaan hai aur dukhad hai jab aap paanchva node jodo, kyunki lagbhag har key hilti hai. Consistent hashing sirf un keys ko hilata hai jo nayi boundary pe rehti thi. Dono mein map publish karo taaki clients aur servers agree karein. Node 2 ke slots ki replica doosre node pe rakho. Reads replica maan sakti hain aur use write se peeche sehna hoga. Writes primary pe jaati hain aur phir replica pe. Agar aap primary pe write ke turant baad replica padho, value miss ho sakti hai. Yahi lag kahani hai jo database replica ki hai, memory mein. Garam key phir bhi ek node pe baithti hai. Replication ek mashhoor key ko nahi baantti. Use thanda karne ke liye application change chahiye, jaise us ek key ko aage cache karna.

## Trade-offs

Modulo saaf hai aur har naye node pe phir se baantta hai. Consistent hashing samjhana mushkil hai aur kam data hilata hai. Replicas padhna capacity jodta hai aur purani value de sakta hai. Replica reads mana karna value ko taza rakhta hai aur aapko ek node ke network card pe chhod deta hai.

Case ko har baar usi order mein awaaz se chalo, kyunki jo sunne wala kho jaaye woh aapka hisaab check nahi kar sakta. Un jobs se shuru karo jo ek insaan khatam kar sake, us failure ke saath jo use nahi dekhna chahiye, jaise do baar charge, gayab redirect, ya woh unit bechna jo aapke paas nahi. Phir assumptions ko unit ke saath ek column mein likho. Ek baar guna karo. Product ko unit ke saath wapas padho. Ek second ki rate users ki ginti nahi hai, aur bytes ka total request rate nahi hai. Agar sunne wala ek factor badle, purana product kaat do aur naya nikaalo, usse pehle ki aap machine count ki hifazat karo. Picture uske baad aati hai. Har box ko process ya store ka naam do, aur har arrow ko request ya message ka. Agar aap na bata sako ki arrow kya le jaata hai, use hata do. Deep dive ek component hai, har box ki sair nahi. Woh chuno jo aapke abhi ke estimate pe pehle toote: cache key, shard key, queue retry, conditional row update, ya bade bytes ke aage CDN. Bolo retry kya karti hai. Same id ki doosri delivery kaam do baar nahi kare. Bolo kya jaan kar purana hai. Replica, feed cache, aur edge copy sab source se peeche ho sakte hain, aur yeh tabhi theek hai jab aapne naam liya ho. Nuksan pe khatam karo. Upar har design kuch kharab karta hai: tez read jo purani ho sake, shard jo doosri query ko har machine se puchwaye, seedha upload jisme API ne bytes dekhe hi nahi, shared limiter jo har call pe ek hop jode. Agar aap boxes pe ruk jao, aap khatam nahi hue. In lessons ki koi bhi rate kisi zinda company ka measurement nahi hai. Woh isliye hain taaki aap dubara nikaal sako. Jab pata na ho kaun sa box deep dive hai, sabse bade number ke peeche chalo. Agar number redirects hai, cache key aur shard ki baat karo. Agar number wire pe bytes hai, CDN ya object storage ki baat karo aur API ko us path se hatao. Agar number ek garam row hai, conditional update ki baat karo aur use average ke andar mat chhupao. Agar number retry hai, us id ki baat karo jo doosri koshish ko boring banaye. Woh path khicho aur boxes jodna band karo. Woh failure bolo jo insaan ko nahi dekhna chahiye, phir woh component jo use rokta hai, phir woh number jisne us component ko justified kiya. Unit ke bina number adhoora hai, isliye bytes, seconds, aur requests ko alag rakho aur unhe ek saath mat jodo. Jo design sirf tez hai aur nuksan nahi batata, use adhoora chhodo aur trade-off ek sentence mein likho.

## Summary

- 1000 bytes ke 50000 gets 50 MB/s hain.
- Key 42 modulo 4 node 2 hai.
- Replica us slot ko rakhti hai taaki ek maut poora nuksan na ho.
- Replica primary se peeche ho sakti hai. Wahan ki read naya write miss kar sakti hai.
- Mashhoor key phir bhi ek node hai. Replication use nahi baantti.

## Practice

1. 50000 guna 1000 kya hai?

:::answer
50000000 bytes per second, ya 50 MB/s.
:::

2. 4 nodes hon to key 42 ka maalik kaun sa node hai?

:::answer
Node 2, kyunki 42 modulo 4 mein 2 bachta hai.
:::

3. Replica kya theek nahi karti?

:::answer
Ek garam key. Dono copies phir bhi ek key ka traffic primary ke write path pe dher karti hain.
:::

## Interview Q&A

:::qa
Har node se kyun na poocho?
---
Get rate 50000 ek second hai. Broadcast use node count se guna karta hai aur phir bhi answers jodne padte hain.
:::

:::qa
Modulo dukhad kyun hai?
---
Node jodna zyada keys ka remainder badal deta hai. Woh sab hilti hain. Consistent hashing hilne ko ek boundary tak rokta hai.
:::

:::qa
Kya replica get serve kar sakti hai?
---
Haan, agar aap lag maan lo. Nahi, agar is cache ko latest set dikhana hi ho. Bolo kaun sa.
:::

:::qa
Writes kahan jaati hain?
---
Primary pe, phir replica pe. Jo client beech mein replica padhe woh write miss kar sakta hai.
:::

:::qa
Is case se bahar kya hai?
---
Woh database jo miss bharta hai. Yeh design cache tier khud hai. Lesson assumption badle to ise dubara nikaalo.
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
