---
title: "Back-of-the-envelope estimation"
slug: estimation
section: system-design
description: "1000 users ki 20 actions 20000 requests print karti hain. 20000 rows, 500 bytes, aur 2 copies 20000000 bytes print karti hain."
tags: ["estimation","assumption","storage"]
code: java
---

## Why it matters

Bina number ke design database, cache, ya machine count nahi chun sakta. Estimation woh guna hai jo aap dikhate ho, har input ko assumption ka label dekar. Is lesson mein 1000 users guna 20 actions hai 20000 requests. Yeh measurement nahi hai. 20000 rows guna 500 bytes guna 2 copies hai 20000000 bytes. Assumption badlo aur product badal jaata hai. Yahi skill hai. Jo round number aap nikaal na sako woh unit pehna hua andaza hai.

## Definition

DailyRequests 1000 ko 20 se guna karta hai aur 20000 print karta hai. Unit bolo: us period ki requests jo aapne maani, yahan din sirf tab jab aapne kaha ho ki 20 actions roz ki hain. File per second nahi kehti. 86400 se divide mat karo jab tak aap woh step awaaz se na jodo. StorageBytes 20000 rows ko 500 bytes se aur 2 copies se guna karta hai aur 20000000 print karta hai. 2 primary plus ek replica hai. Teesri copy product badal degi. Powers of ten hisaab ko checkable rakhte hain. Multiply ke baad round karo, pehle nahi, warna aap assumption ko rounding ke andar chhupa dete ho. Pehle chapters ke 2500, 75 ms, aur 5 tokens wahi aadat the: input ka label, operation chalao, print padho.

Is course ke har design pe wahi char moves lagao. Requirements pehle: kaun call karta hai, kya zaroor safal hona chahiye, aur kya wait kar sakta hai. Estimate doosra hai, aur jo input definition nahi hai woh lesson assumption hai. Woh kisi company ka traffic nahi hai. Assumption ko multiply ke saath likho taaki padhne wala use badal kar hisaab phir chala sake. High-level design diagram hai. Ek box ek machine ya ek store hai. Ek arrow ek hop hai. Anonymous steps ka koi circle nahi hai. Deep dive woh program hai jo build chalati hai. Agar woh 7 print kare, lesson woh division hai jisne 7 banaya. Trade-off number ke baad wali sentence hai: bolo kya tez hua aur kya kharab hua. Cache tez hai aur purana ho sakta hai. Replica zyada reads serve karta hai aur lag kar sakta hai. Shard garam set chhota karta hai aur join mushkil karta hai. Agar aap nuksan ka naam na le sako, drawing adhoori hai.

## Example

Brute force ek bada box hai aur ummeed hai ki woh load sambhal lega. Better step kaam baantta hai aur phir bhi ek garam hissa, ek purani copy, ya ek retry chhod deta hai jo kaam do baar kare. Optimal step diagram aur program hai: shape ke liye boxes aur arrows, aur ek number jo aap lesson assumptions se dubara nikaal sako.

:::diagram
title: Lesson numbers, not a company's traffic
caption: These are lesson assumptions. If 10 percent of 1 million accounts are active in a day, that is 100 thousand daily actives. The rest of the estimate starts from that number.
lane: 1 million users | 10 percent active | 100 thousand a day
:::

Lesson assumption: 1000 users, har ek ki 20 actions. Print product hai.

```java DailyRequests.java run
public class DailyRequests {
    public static void main(String[] args) {
        // lesson assumption, not a company's private traffic
        int users = 1000;
        int actions = 20;
        int requests = users * actions;
        System.out.println(requests);
    }
}
```

**Expected output**

```output
20000
```

Lesson assumption: 20000 rows, har ek 500 bytes, ek primary aur ek replica.

```java StorageBytes.java run
public class StorageBytes {
    public static void main(String[] args) {
        // lesson assumption: 20000 rows, 500 bytes each, primary plus one replica
        long records = 20000L;
        int bytesEach = 500;
        int copies = 2;
        System.out.println(records * bytesEach * copies);
    }
}
```

**Expected output**

```output
20000000
```

Requirements: aap machine count ya disk size ko un inputs se bacha sako jo sunne wala badal sake. Estimate: 1000, 20, 20000 rows, 500 bytes, 2 copies. High-level design: users requests bante hain, rows bytes banti hain, copies bytes ko guna karti hain. Deep dive: 20000 requests, 20000000 bytes. Trade-off: rough multiply bahas mein tez hai aur galat hai jab assumption galat ho. Baad mein naapna assumption ki jagah leta hai. Woh use likhne ki aadat ki jagah nahi leta.

Design us order mein bolo jise sunne wala check kar sake. Requirement ek sentence mein shuru karo: kya zaroor safal hona chahiye, aur kya wait kar sakta hai. Phir assumption awaaz se padho, unit ke saath. Ek second ki rate din ki ginti jaisa claim nahi hai. Program ka print agali sentence hai, aur pencil se wahan pahunchna chahiye. Agar print machines ki ginti hai, division aur upar round bolo. Agar lag hai, subtraction bolo. Agar remainder hai, modulus bolo. Agar product hai, har factor bolo. Diagram number ke baad aata hai taaki boxes result samjhayein. Ek box pe ungli rakho aur bolo woh kya rakhta hai. Ek arrow pe ungli rakho aur bolo woh kya le jaata hai. Phir trade-off ko nuksan ki tarah bolo: kya kharab hua kyunki kuch aur behtar hua. Cache tez hai aur purana ho sakta hai. Replica reads jodta hai aur lag kar sakta hai. Shard machine chhoti karta hai aur kuch queries ko har slice se puchwata hai. Yahin ruko. Vendor ka naam number ko zyada asal nahi banata. Agar sunne wala ek input badle, purani print ki hifazat se pehle dubara hisaab karo. Jo dubara nikaal sake usne chapter samjha. Jo 7, ya 75, ya 140, inputs ke bina yaad kare, assumption hilte hi chook jaayega. Jab file stand-in ho, concept-model ka label rakho. Jo loop paanch writes mana kare woh partitioned cluster nahi hai. Use cluster kehna mana karne se badi galti hai. Agle box pe jaane se pehle print ke saath unit likho, kyunki bina unit ke number adhoora rehta hai. Bolo yeh number machines ki ginti hai, seconds ki duration hai, ya bytes ka size hai, taaki do alag units kabhi ek saath na juden.

## Dry run

1000 guna 20 hai 20000. 20000 print karo. 20000 guna 500 hai 10000000. Guna 2 hai 20000000. 20000000 print karo. Agar replica gayab ho, 2 hatao aur bytes aadhe ho jaayein. Print ko phir padho aur har digit ko is walk se milao, diagram pe bharosa karne se pehle.

## Common mistakes

- 20000 ko dekha hua traffic kehna. Program ne do assumptions guna kiye.
- 86400 se divide karna bina yeh kahe ki aapko requests per second chahiye the.
- Multiply se pehle har input round karna, jo asli product chhupa deta hai.
- Byte count mein replica bhoolna. Do copies program ka 2 hain.

## Summary

- Estimate labeled multiply hai. Inputs lesson assumptions hain.
- 1000 users guna 20 actions 20000 requests print karta hai.
- 20000 rows guna 500 bytes guna 2 copies 20000000 bytes print karta hai.
- Daily product ko per second mat banao jab tak aap woh division na jodo.
- Ek assumption badlo aur naya product bolo. Yahi poori method hai.

## Practice

1. DailyRequests kya print karta hai?

:::answer
20000. Yeh 1000 guna 20 hai, requests ki lesson ginti, naapa hua peak nahi.
:::

2. StorageBytes kya print karta hai?

:::answer
20000000. Yeh 20000 rows guna 500 bytes guna 2 copies hai.
:::

3. Replica hataoge to kya badlega?

:::answer
Copies input 1 ban jaata hai, aur byte product aadha hokar 10000000 ho jaata hai. Nayi assumption awaaz se bolo.
:::

## Interview Q&A

:::qa
Is course mein estimate kya hai?
---
Un inputs ka guna jo aapne likhe. 1000 guna 20, 20000 print karta hai. Inputs lesson assumptions hain, kisi company ka traffic nahi.
:::

:::qa
400 pe 2500 ko kitni machines cover karti hain?
---
7. Chhe machines 2400 cover karti hain. Program upar round karta hai taaki remainder ke paas bhi machine ho.
:::

:::qa
Sequential path ki latency kya hai?
---
75 ms. Hops 20, 40, aur 15 hain, ek ke baad ek. Parallel hops max lete. Yeh lesson number assumption hai jise aap inputs se dubara nikaal sakte ho.
:::

:::qa
10 requests aur 3 servers pe round robin kya print karta hai?
---
4 3 3. Das teen se poori tarah divide nahi hota, isliye pehla server ek extra request leta hai.
:::

:::qa
Least connections kaun sa server chunta hai?
---
Index 1. Open jobs 2, 0, aur 1 hain, aur 0 sabse chhota hai. Yeh lesson number assumption hai jise aap inputs se dubara nikaal sakte ho.
:::

:::qa
TTL cache kya print karta hai?
---
1 3. Sirf tick 2 wali menu lookup fresh hai. Baaki teen lookups miss hoti hain. Yeh lesson number assumption hai jise aap inputs se dubara nikaal sakte ho.
:::

:::qa
Kitni lesson lookups CDN origin tak jaati hain?
---
2. Paanch edge flags mein se do misses hain. 200 KB file ke chhe hits 1200 KB bachaate hain.
:::

:::qa
Lesson mein replica lag kya hai?
---
6 versions. Primary 40 pe hai aur replica 34 pe hai. Das sample reads mein se saat ka lag zero hai.
:::

:::qa
4 shards ke saath user 42 kahan rehta hai?
---
Shard 2 pe, kyunki 42 mod 4 hai 2. Chhe sample users sabse garam shard pe 3 keys rakhte hain.
:::

:::qa
Do CAP stand-ins kya print karte hain?
---
Dono 5 print karte hain. Ek 5 writes mana karta hai. Doosra 5 accept karta hai aur use divergence kehta hai. Woh concept models hain, cluster nahi.
:::

:::qa
5 ki majority kya hai?
---
3. Yeh 5 over 2 ka floor hai, plus 1. R + W greater than N extra overlap rule hai, aur 3 + 3, 5 se bada hai.
:::

:::qa
25 ek second pe 300 ka backlog drain hone mein kitna lagta hai?
---
12 seconds. Queue overflow store karti hai. Woh khud zyada jobs ek second mein khatam nahi karti.
:::

:::qa
Token bucket kya print karta hai?
---
5 2. Paanch calls allowed hain aur do rejected. Leaky bucket phir 3 spilled aur 4 held print karta hai.
:::

:::qa
StatusClass kya print karta hai?
---
3 2 1. Teen codes safalta hain, do client errors hain, aur ek server error hai. Yeh lesson number assumption hai jise aap inputs se dubara nikaal sakte ho.
:::

:::qa
Idempotent total 140 kyun hai?
---
Doosra 100 wahi key use karta hai aur nahi judta. 100 plus 40 hai 140. Bina key ke wahi amounts 240 print karte hain.
:::

:::qa
Har number ke baad kya bolte ho?
---
Woh assumption jisne use banaya, aur trade-off. Cache tez hai aur purana ho sakta hai. Replica zyada padhta hai aur lag kar sakta hai. Shard machine chhoti karta hai aur queries phailata hai.
:::

## Problems

Ab yeh padho. Yeh AWS, PostgreSQL, HTTP, MDN, aur Redis ke pages hain jin pe yeh course khada hai.

1. [Elastic Load Balancing](https://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/how-elastic-load-balancing-works.html)
2. [CloudFront](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Introduction.html)
3. [SQS](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/welcome.html)
4. [DynamoDB partitions](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.Partitions.html)
5. [PostgreSQL high availability](https://www.postgresql.org/docs/current/high-availability.html)
6. [HTTP semantics](https://www.rfc-editor.org/rfc/rfc9110.html)
7. [HTTP status codes](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status)
8. [Redis client-side caching](https://redis.io/docs/latest/develop/use/client-side-caching/)
