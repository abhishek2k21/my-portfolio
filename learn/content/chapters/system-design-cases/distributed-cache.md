---
title: "Distributed cache"
slug: distributed-cache
section: system-design-cases
description: "1000 bytes ke pachaas hazaar gets 50 MB/s hain. 4 nodes ke saath key 42 node 2 pe girti hai."
tags: ["distributed-cache","hash","replica"]
code: none
---

## Why it matters

Ek akeli cache machine single point of failure bhi hai aur ek single network card bhi jo heavy read traffic par jaldi saturate ho jaati hai. Keys ko kai cache nodes par partition karne se memory capacity aur network bandwidth dono badhti hai, par turant do naye sawal khade hote hain: client ko kaise pata chalega ki kaun si key kis node par hai, aur jab woh node crash hoga toh kya hoga?

Iska jawab deterministic key routing aur slot replication ke combination mein hai, na ki cluster ke har node ko broadcast karne mein. Key ko hash karke ek specific primary node par bhejne aur alag failure domain mein uska replica rakhne se normal reads single-hop rehti hain aur ek node fail hone par poora cache khali nahi hota.

## Requirements

System ko low aur predictable latency ke saath `get(key)` aur `set(key, value)` operations support karne hain. Ek `get` ko cluster ki har machine se pooche bina seedha owning node mil jaana chahiye.

Ek cache node khone se uske cached entries ki iklauti copy lose nahi honi chahiye, aur mare hue node ko replace karne par clients hamesha unreachable host par request na bhejte rahein. Cache ke peeche wale database ya cache-fill pipeline ko design karna is case ke scope se bahar hai; yahan focus sirf distributed cache tier par hai.

## Estimates

Maan lete hain steady-state read traffic 50,000 `get` requests per second hai aur har value average 1,000 bytes ki hai. Isse 50,000,000 bytes per second, yaani 50 MB/s ki outbound cache bandwidth banti hai. Agar yeh 4 nodes par barabar bante toh har machine lagbhag 12.5 MB/s serve karegi—halanki real workloads mein jab ek viral key par zyada traffic aata hai toh distribution uniform nahi rehta.

| Assumption | Value |
| --- | --- |
| Gets per second | 50000 |
| Bytes per value | 1000 |
| Bytes per second | 50000000 |
| Nodes | 4 |
| Key | 42 |
| Node for key 42 | 2 |

Key placement ke liye ek simple 4-node cluster dekhein: `42 % 4 = 2`, isliye key `42` node 2 par jaati hai. Dhyan rahe ki 50 MB/s steady-state cache hits ka traffic hai; cache miss hone par database se refill karne ka traffic iske alag hai.

## High-level design

Clients (ya ek thin routing proxy) key ko hash karte hain, published cluster map mein owning node dekhte hain, aur seedha us node ko request bhejte hain. Har hash slot ya partition ka ek replica doosri physical machine par bhi rehta hai taaki primary node down hone par replica reads serve kar sake.

:::diagram
title: The key picks a node, a replica keeps a copy
caption: Clients hash the key to a node. Key 42 modulo 4 is node 2. A replica of that slot answers if node 2 is down, and it can be slightly behind.
lane: client | hash key | node 2
lane: node 2 | replica slot
:::

Jab koi node cluster chhodta hai ya naya node judta hai, toh cluster coordinator ring ya slot map update karke publish karta hai taaki clients dead hosts ko traffic bhejna band kar dein.

## Deep dive

Modulo hashing (`hash(key) % N`) key `42` ko `4` nodes mein node `2` par bhejne ka sabse simple tareeka hai, aur tab tak badhiya chalta hai jab tak `N` na badle. Jaise hi aap paanchva node (`N = 5`) jodte hain, `key % 5` lagbhag har key ka remainder badal deta hai, jisse cache misses aur key migrations ka bada storm aata hai. Consistent hashing is problem ko nodes aur keys dono ko ek hash ring par rakh kar solve karta hai (aksar uneven slices smooth karne ke liye virtual nodes ke saath). Node jodne ya hatane par sirf adjacent ring segments ki keys—lagbhag `1/N` dataset—move hoti hain aur baaki sab apni jagah rehti hain.

Node crashes se bachne ke liye har partition ka primary node writes ko asynchronously doosre rack ya availability zone ke secondary replica par replicate karta hai. Writes hamesha pehle primary par jaati hain aur phir replica par stream hoti hain. Agar koi client primary write ke turant baad replica padh le—ya failover ke waqt jab aakhri kuch writes abhi pahunchi na hon—toh use stale value ya cache miss mil sakta hai, jo bilkul database read replicas jaisi replication-lag kahani hai, bas memory mein.

Aakhir mein, replication hot-key problem solve nahi karti. Ek single mashhoor key (jaise breaking news banner ya celebrity profile) phir bhi ek hi primary node par hash hoti hai, aur uske writes wahin serialize hote hain. Hot key ko thanda karne ke liye application servers par chhote TTL (kuch seconds) wala in-process local cache lagao, ya read-heavy hotspots ke liye key ko explicitly suffix-shard (`key#1` se `key#k`) karo.

## Trade-offs

Modulo hashing implement aur debug karne mein behad aasaan hai, lekin cluster resize hote hi lagbhag saari keys reshuffle ho jaati hain. Virtual nodes ke saath consistent hashing scaling ya node replacement par key movement ko kam rakhta hai, par clients ya proxies ke beech ring-to-slot membership map maintain aur distribute karna padta hai.

Replicas se reads allow karne par aggregate read throughput badhta hai aur primary fail hone par bhi availability bani rehti hai, lekin isse eventual consistency aati hai jahan `set` ke turant baad `get` purana data de sakta hai. Saare reads ko primary tak seemit rakhne se single key par read-your-writes freshness milti hai, par replica bandwidth bekaar baithi rehti hai aur failover ke dauran us shard ke reads ruk jaate hain.

Client-side routing har `get` par ek extra proxy network hop bachati hai, halanki har application instance ko cluster topology changes ke saath sync rehna padta hai. Stateless proxy layer ke through route karne se topology updates aur connection pooling centralize ho jaati hain, par har cache lookup mein ek extra network hop jud jaata hai.

## Summary

- 50,000 `get` requests per second par 1,000 bytes each ka matlab cache tier par 50 MB/s ki read bandwidth hai.
- Deterministic key routing (jaise `42 % 4 = 2`, ya production mein consistent hashing) bina broadcast kiye ek hop mein owning node dhoondh leti hai.
- Modulo hashing ke bajaye consistent hashing chuno taaki node jodne ya hatane par poore cluster ke bajaye sirf `1/N` keys move hon.
- Fault tolerance ke liye har partition ko doosre node par replicate karo, yeh maante hue ki asynchronous replicas primary se thoda peeche ho sakte hain.
- Replication ek single hot key ko nahi baantti; hotspots ko short-TTL local caching ya key salting se handle karo.

## Practice

1. 50,000 gets per second guna 1,000 bytes per value kya hai?

:::answer
50,000,000 bytes per second, yaani steady-state cache read bandwidth ka 50 MB/s.
:::

2. 4 nodes par modulo hashing use karne par key 42 ka maalik kaun sa node hai?

:::answer
Node 2, kyunki `42 % 4` mein remainder 2 bachta hai.
:::

3. Replica jodne se ek single hot key ki problem kyun theek nahi hoti?

:::answer
Saare writes phir bhi ek hi primary par jaate hain, aur jab tak reads ko explicitly replicas par spread na kiya jaaye ya app mein locally cache na kiya jaaye, ek hot key ka traffic ek hi slot par dher hota rehta hai.
:::

## Interview Q&A

:::qa
Cache cluster mein har node ko `get` broadcast kyun nahi karte?
---
50,000 gets per second par broadcast karne se network aur CPU load nodes ki ginti se guna (`4x` ya zyada) ho jaata hai aur client ko kai responses ka wait karke unhe merge karna padta hai.
:::

:::qa
Cache cluster scale karte waqt modulo hashing dukhad kyun hoti hai?
---
`key % N` mein `N` badalne se lagbhag har key ki destination badal jaati hai, jisse poore cluster mein cache miss storm aata hai. Consistent hashing key movement ko sirf added ya removed node ki boundaries tak seemit rakhta hai.
:::

:::qa
Kya normal operation mein replicas ko `get` requests serve karni chahiye?
---
Haan agar aapko zyada read capacity chahiye aur thoda replication lag chalega; nahi agar aapke workload ko cache tier par strict read-after-write freshness chahiye.
:::

:::qa
Primary aur replica ke beech writes kis order mein jaate hain, aur kya gadbad ho sakti hai?
---
Writes pehle primary par jaati hain aur asynchronously replica par replicate hoti hain. Primary write ke turant baad replica padhne wala client nayi value miss kar sakta hai ya purana data padh sakta hai.
:::

:::qa
Is distributed cache case ke scope se bahar kya hai?
---
Peeche wala database aur cache-miss refill strategy. Agar aap cache ke peeche database jodte hain, toh miss-storm protection (jaise single-flight coalescing) aur TTL/invalidation policies bhi design karni hongi.
:::

## Problems

Is design mein use hone wale load balancers, caches, queues, aur storage primitives ke liye yeh reference docs padho.

1. [Elastic Load Balancing](https://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/how-elastic-load-balancing-works.html)
2. [CloudFront](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Introduction.html)
3. [SQS](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/welcome.html)
4. [DynamoDB partitions](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.Partitions.html)
5. [PostgreSQL high availability](https://www.postgresql.org/docs/current/high-availability.html)
6. [HTTP semantics](https://www.rfc-editor.org/rfc/rfc9110.html)
7. [HTTP status codes](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status)
8. [Redis client-side caching](https://redis.io/docs/latest/develop/use/client-side-caching/)
