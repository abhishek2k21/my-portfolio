---
title: "Database replication"
slug: databases-replication
section: system-design
description: "Version 34 wali replica primary 40 se 6 peeche hai. Das reads mein se saat lag zero dekhti hain."
tags: ["replication","replica","lag"]
code: java
---

## Why it matters

Ek database ek hi jagah hai kho jaane ki. Replica unhi writes ki doosri copy hai. Copy jaadu nahi hai: agar woh primary ke commit ke baad changes lagati hai, to replica pe read woh write miss kar sakti hai jo aapne abhi kiya. Woh gap lag hai, yahan versions mein gina hua. Jo reads apna write dekhna chahti hain woh primary pe rehti hain. Jo reads ek pal peeche chala sakti hain woh replica use kar sakti hain aur primary ko bacha sakti hain.

## Definition

ReplicaLag 40 minus 34 print karta hai, jo 6 hai. Chhe versions primary pe commit ho chuke hain aur replica pe apply nahi hue. ReplicaReads das lag samples pe chalta hai aur zeros ginta hai. Is lesson ke rule pe saat reads replica se serve karna safe hai, jahan lag zero hona chahiye. Baaki teen peeche hain. Asynchronous replication writer ko jawab de deti hai usse pehle ki replica ke paas row ho. Synchronous replication replica ka wait karti hai aur write ki latency badhati hai. Failover replica ko promote karta hai. Agar aap usko promote karo jo 6 peeche hai, woh 6 versions woh writes hain jo kho sakte ho. Program failover nahi karta. Woh lag print karta hai jise aap promote kar rahe hoge.

Is course ke har design pe wahi char moves lagao. Requirements pehle: kaun call karta hai, kya zaroor safal hona chahiye, aur kya wait kar sakta hai. Estimate doosra hai, aur jo input definition nahi hai woh lesson assumption hai. Woh kisi company ka traffic nahi hai. Assumption ko multiply ke saath likho taaki padhne wala use badal kar hisaab phir chala sake. High-level design diagram hai. Ek box ek machine ya ek store hai. Ek arrow ek hop hai. Anonymous steps ka koi circle nahi hai. Deep dive woh program hai jo build chalati hai. Agar woh 7 print kare, lesson woh division hai jisne 7 banaya. Trade-off number ke baad wali sentence hai: bolo kya tez hua aur kya kharab hua. Cache tez hai aur purana ho sakta hai. Replica zyada reads serve karta hai aur lag kar sakta hai. Shard garam set chhota karta hai aur join mushkil karta hai. Agar aap nuksan ka naam na le sako, drawing adhoori hai.

## Example

Brute force ek bada box hai aur ummeed hai ki woh load sambhal lega. Better step kaam baantta hai aur phir bhi ek garam hissa, ek purani copy, ya ek retry chhod deta hai jo kaam do baar kare. Optimal step diagram aur program hai: shape ke liye boxes aur arrows, aur ek number jo aap lesson assumptions se dubara nikaal sako.

:::diagram
title: The write lands on the primary first
caption: The write lands on the primary first. The replica applies the same change afterwards. A read on the replica can be a moment behind.
lane: write | primary | replica
:::

Primary version 40 hai. Replica version 34 hai. Print lag hai.

```java ReplicaLag.java run
public class ReplicaLag {
    public static void main(String[] args) {
        // a replica is a copy; lag is how many versions it is behind
        int primaryVersion = 40;
        int replicaVersion = 34;
        System.out.println(primaryVersion - replicaVersion);
    }
}
```

**Expected output**

```output
6
```

Das reads ke saath lag hai. Read tab gini jaati hai jab woh lag zero ho.

```java ReplicaReads.java run
public class ReplicaReads {
    public static void main(String[] args) {
        // a read is safe on a replica only when that copy's lag is zero
        int[] lag = {0, 0, 2, 0, 5, 0, 0, 1, 0, 0};
        int safe = 0;
        for (int g : lag) if (g == 0) safe++;
        System.out.println(safe);
    }
}
```

**Expected output**

```output
7
```

Requirements: service doosri copy rakhe, aur bilkul naye write ki read purani copy pe na gire. Estimate: primary 40, replica 34, das sample lags. High-level design: write, primary, replica. Deep dive: lag 6 hai. Safe reads 7 hain. Trade-off: async copies read capacity jodti hain aur lag kar sakti hain. Sync copies kam lag karti hain aur writer ko dheema karti hain.

Design us order mein bolo jise sunne wala check kar sake. Requirement ek sentence mein shuru karo: kya zaroor safal hona chahiye, aur kya wait kar sakta hai. Phir assumption awaaz se padho, unit ke saath. Ek second ki rate din ki ginti jaisa claim nahi hai. Program ka print agali sentence hai, aur pencil se wahan pahunchna chahiye. Agar print machines ki ginti hai, division aur upar round bolo. Agar lag hai, subtraction bolo. Agar remainder hai, modulus bolo. Agar product hai, har factor bolo. Diagram number ke baad aata hai taaki boxes result samjhayein. Ek box pe ungli rakho aur bolo woh kya rakhta hai. Ek arrow pe ungli rakho aur bolo woh kya le jaata hai. Phir trade-off ko nuksan ki tarah bolo: kya kharab hua kyunki kuch aur behtar hua. Cache tez hai aur purana ho sakta hai. Replica reads jodta hai aur lag kar sakta hai. Shard machine chhoti karta hai aur kuch queries ko har slice se puchwata hai. Yahin ruko. Vendor ka naam number ko zyada asal nahi banata. Agar sunne wala ek input badle, purani print ki hifazat se pehle dubara hisaab karo. Jo dubara nikaal sake usne chapter samjha. Jo 7, ya 75, ya 140, inputs ke bina yaad kare, assumption hilte hi chook jaayega. Jab file stand-in ho, concept-model ka label rakho. Jo loop paanch writes mana kare woh partitioned cluster nahi hai. Use cluster kehna mana karne se badi galti hai. Agle box pe jaane se pehle print ke saath unit likho, kyunki bina unit ke number adhoora rehta hai. Bolo yeh number machines ki ginti hai, seconds ki duration hai, ya bytes ka size hai, taaki do alag units kabhi ek saath na juden.

## Dry run

40 minus 34 hai 6. 6 print karo. Lags 0, 0, 2, 0, 5, 0, 0, 1, 0, 0. Zeros saat hain. 7 print karo. Lag 2 wali read un saat mein nahi hai. Print ko phir padho aur har digit ko is walk se milao, diagram pe bharosa karne se pehle.

## Common mistakes

- Apna naya write us replica se padhna jo abhi peeche hai.
- Replica ko promote karke woh versions bhool jaana jo usne apply nahi kiye.
- Async aur sync ko ek kehna. Sync wait karta hai. Async nahi.
- 40 aur 34 ko live metrics kehna. Woh lesson ke versions hain.

## Summary

- Replica primary ki copy hai. Lag yeh hai ki woh copy kitni peeche hai.
- Version 40 against version 34 lag 6 print karta hai.
- Das lesson reads mein se saat ka lag zero hai. Woh safe replica reads hain.
- Async replication writer ko jawab deti hai usse pehle ki replica change apply kare.
- Peeche chalti replica ko promote karna un versions ko gira sakta hai jo usne apply nahi kiye.

## Practice

1. ReplicaLag kya print karta hai?

:::answer
6. Primary 40 pe hai aur replica 34 pe hai.
:::

2. ReplicaReads kya print karta hai?

:::answer
7. Das lag samples mein se saat zero hain.
:::

3. Jo write aapne abhi commit kiya uski read kahan jaani chahiye?

:::answer
Primary pe, jab tak aapko pata na ho ki replica ne use apply kar liya. Lag wali replica woh write miss kar sakti hai.
:::

## Interview Q&A

:::qa
Replica lag kya hai?
---
Copy primary se kitne versions peeche hai. Yahan woh 40 minus 34 hai, yaani 6. Yeh lesson number assumption hai jise aap inputs se dubara nikaal sakte ho.
:::

:::qa
User apna write miss kyun kar sakta hai?
---
Write primary pe commit hua. Read us replica pe gayi jisne use abhi apply nahi kiya. Row gayab nahi hai. Woh late hai.
:::

:::qa
Synchronous replication kya badalti hai?
---
Primary tab tak wait karta hai jab tak replica ke paas change na ho. Writer latency deta hai. Us replica ka lag chhota rehta hai.
:::

:::qa
Failover mein kya risk hai?
---
Koi bhi version jo chuni hui replica ne apply nahi kiya. Jo copy 6 peeche hai use promote karna un 6 ko kho sakta hai.
:::

:::qa
Replica read kab theek hai?
---
Jab product ek pal purana data dikha sake. Lesson use sirf lag zero pe ginta hai. Product chhota lag allow kar sakta hai. Bolo aap kaun sa matlab rakhte ho.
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
