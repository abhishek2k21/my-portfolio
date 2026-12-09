---
title: "Database replication"
slug: databases-replication
section: system-design
description: "Version 34 wali replica primary 40 se 6 peeche hai. Das reads mein se saat lag zero dekhti hain."
tags: ["replication","replica","lag"]
code: java
---

## Why it matters

Ek database ek hi jagah hai kho jaane ki. Replication ka matlab yeh hai ki wahi data ek se zyada database pe likha jaata hai, taaki ek copy failure ke baad bhi bachi rahe. Doosri copy replica hai. Copy turant nahi hoti. Agar replica changes primary ke commit ke baad lagati hai, to replica pe read woh write miss kar sakti hai jo aapne abhi kiya. Woh gap lag hai, yahan versions mein gina hua. Jo reads apna write dekhna chahti hain woh primary pe rehti hain. Jo reads ek pal peeche ka data dikha sakti hain woh replica use kar sakti hain aur primary ko bacha sakti hain. Asli job mein product page replica se padh sakta hai, aur jo screen abhi bheji hui payment confirm kare woh primary pe rehti hai.

## Definition

Replication wahi data hai jo ek se zyada database pe likha jaata hai, taaki ek copy failure ke baad bachi rahe. Primary woh database hai jo write pehle leta hai. Replica doosra database hai. Lag yeh hai ki replica kitne versions peeche hai.

`ReplicaLag` 40 minus 34 print karta hai, jo 6 hai. Chhe versions primary pe commit ho chuke hain aur replica pe apply nahi hue. `ReplicaReads` das lag samples pe chalta hai aur zeros ginta hai. Samples yeh hain: 0, 0, 2, 0, 5, 0, 0, 1, 0, 0. Unmein se saat 0 hain. Is lesson ke rule pe replica read tab safe hai jab lag 0 ho. Baaki teen peeche hain: ek sample 2 hai, ek 5 hai, aur ek 1 hai.

Asynchronous replication writer ko jawab de deti hai usse pehle ki replica ke paas row ho. Synchronous replication replica ka wait karti hai aur write ki latency badhati hai. Failover replica ko promote karta hai. Agar aap usko promote karo jo 6 peeche hai, woh 6 versions woh writes hain jo kho sakte ho. Program failover nahi karta. Woh lag print karta hai jise aap promote kar rahe hoge.

Yahan dubara nikalne wale prints 6 aur 7 hain. Yaad kiya hua 7, ya 75, ya 140, apne inputs maangta hai. Is lesson ka 7 zero-lag samples ki ginti hai, koi azaad print nahi. Jo loop paanch writes mana kare woh chhota check hai. Woh primary aur replica ki kamzor picture hai.

## Example

Brute ka matlab pehli seedhi koshish hai: ek database, aur ummeed ki woh kabhi fail nahi hoga aur kabhi peeche nahi rahega. Better ka matlab yeh hai ki replica jod do, aur ek kami reh jaati hai, kyunki copy lag kar sakti hai ya failover un versions ko gira sakta hai jo usne apply nahi kiye. Optimal ka matlab diagram aur dono programs hain, aur ek aisa number jo aap dubara nikaal sako: 40 minus 34 se 6 banta hai, aur das samples mein se saat ka lag 0 hai.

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

Design us order mein bolo jise sunne wala check kar sake. Requirement pehle aati hai. Service doosri copy rakhe, taaki ek failure data mita na de. Bilkul naye write ki read usi copy pe jaaye jiske paas woh write pehle se ho. Estimate uske baad aata hai, unit ke saath. Primary version 40. Replica version 34. Das sample lags. Versions commits ki ginti hain. Woh safe reads ki ginti se alag unit hai.

Diagram shape hai. Write primary pe girti hai. Replica wahi change baad mein apply karti hai. Replica pe read ek pal peeche ho sakti hai. Primary pe ungli rakho aur bolo yeh version 40 rakhta hai. Replica pe ungli rakho aur bolo yeh version 34 rakhta hai.

Deep dive program hai. `ReplicaLag` 6 print karta hai, kyunki 40 minus 34 se 6 banta hai. `ReplicaReads` 7 print karta hai, kyunki saat samples 0 hain. Jo samples 2, 5, aur 1 hain woh us 7 se bahar rehte hain. Agar sunne wala 34 badle, 6 ki hifazat se pehle dubara hisaab karo.

Trade-off woh nuksan hai jo fayde ke saath aata hai. Async copies read capacity jodti hain aur lag kar sakti hain. Sync copies replica ko paas rakhti hain aur writer ko dheema karti hain, kyunki primary wait karta hai. Jo replica 6 peeche hai use promote karna un 6 versions ko gira sakta hai. Yahin ruko. Vendor ka naam 6 ya 7 ko zyada asal nahi banata.

## Dry run

Versions se shuru karo. Primary 40 pe hai. Replica 34 pe hai. Ghatao. 40 minus 34 se 6 banta hai. 6 print karo. Woh 6 un versions ki ginti hai jo replica ne apply nahi kiye. Phir das lags ko order mein chalo: 0, 0, 2, 0, 5, 0, 0, 1, 0, 0. Pehle do safe hain. 2 peeche hai. Agla 0 safe hai. 5 peeche hai. Aagle do zeros safe hain. 1 peeche hai. Aakhri do zeros safe hain. Zeros saat hain. 7 print karo. Lag 2 wali read un saat mein nahi hai. Dono prints ko phir padho aur har digit ko is walk se milao, diagram pe bharosa karne se pehle.

## Common mistakes

- Apna naya write us replica se padhna jo abhi peeche hai.
- Replica ko promote karke woh versions bhool jaana jo usne apply nahi kiye. 34 wali replica, 40 wale primary ke against, 6 versions apply nahi karti.
- Async aur sync ko ek kehna. Sync wait karta hai. Async jawab de deta hai, replica change apply kare usse pehle.
- 40 aur 34 ko live metrics kehna. Woh lesson ke versions hain.
- Is subtraction pe yaad kiya hua 75 ya 140 bol dena. Yahan prints 6 aur 7 hain.

## Summary

- Replication wahi data ek se zyada database pe likhta hai taaki ek copy failure ke baad bachi rahe. Lag yeh hai ki woh copy kitni peeche hai.
- Version 40 against version 34 lag 6 print karta hai.
- Das lesson reads mein se saat ka lag 0 hai. Baaki teen 2, 5, aur 1 hain.
- Async replication writer ko jawab deti hai usse pehle ki replica change apply kare. Sync wait karta hai, aur writer latency deta hai.
- Jo replica 6 peeche hai use promote karna un versions ko gira sakta hai jo usne apply nahi kiye.

Agla chapter sharding hai: rows ko ek key se machines pe baantna, aur woh queries jo phir har machine se poochti hain.

## Practice

1. ReplicaLag kya print karta hai?

:::answer
6. Primary 40 pe hai aur replica 34 pe hai. 40 minus 34 se 6 banta hai. Woh 6 versions primary pe commit ho chuke hain aur replica pe abhi apply nahi hue.
:::

2. ReplicaReads kya print karta hai?

:::answer
7. Das samples 0, 0, 2, 0, 5, 0, 0, 1, 0, 0 hain. Unmein se saat 0 hain. 2, 5, aur 1 woh teen hain jo peeche rehte hain.
:::

3. Jo write aapne abhi commit kiya uski read kahan jaani chahiye?

:::answer
Primary pe, jab tak aapko pata na ho ki replica ne use apply kar liya. Lag wali replica woh write miss kar sakti hai. Is lesson mein lag 6 ka matlab hai ki 34 wali copy pe chhe versions abhi gayab hain.
:::

4. Kya badlega agar replica version bhi 40 ho?

:::answer
Lag 0 ho jaayega, kyunki 40 minus 40 se 0 banta hai. Disk pe program phir bhi 6 print karta hai, kyunki file replica ko 34 pe set karti hai. Input badle to dubara hisaab karo. Das samples alag list hain.
:::

## Interview Q&A

:::qa
Replica lag kya hai?
---
Lag yeh hai ki copy primary se kitne versions peeche hai. Replication wahi data ek se zyada database pe likhta hai taaki ek copy failure ke baad bachi rahe, aur copy phir bhi late ho sakti hai. Yahan lag 40 minus 34 hai, yaani 6. Woh 6 lesson versions hain jinhe aap do inputs se dubara nikaal sakte ho. Yeh dashboard ki live metric se alag hain.
:::

:::qa
User apna write miss kyun kar sakta hai?
---
Write primary pe commit hua. Read us replica pe gayi jisne use abhi apply nahi kiya. Row late hai, aur gap lag hai. Is lesson mein primary version 40 pe hai aur replica version 34 pe hai, isliye gap 6 hai. Jo read apna write dekhna chahti hai woh primary pe rehti hai jab tak replica pakad na le.
:::

:::qa
Synchronous replication kya badalti hai?
---
Primary tab tak wait karta hai jab tak replica ke paas change na ho. Writer latency deta hai. Us replica ka lag chhota rehta hai, kyunki jawab tab jaata hai jab copy ke paas row ho. Asynchronous replication replica ke apply karne se pehle jawab de deti hai, isliye read us write ko miss kar sakti hai jo abhi commit hua. Lesson phir bhi 6 print karta hai jab versions 40 aur 34 hon.
:::

:::qa
Failover mein kya risk hai?
---
Koi bhi version jo chuni hui replica ne apply nahi kiya. Jo copy 6 peeche hai use promote karna un 6 ko kho sakta hai. Program failover nahi chalata. Woh lag print karta hai jise aap promote kar rahe hoge, jo 40 minus 34 hai. Das samples alag count hain: unmein se saat pehle se lag 0 pe hain, aur teen nahi hain.
:::

:::qa
Replica read kab theek hai?
---
Jab product ek pal purana data dikha sake. Lesson replica read ko tab safe ginta hai jab lag 0 ho, aur das samples mein se saat us rule pe aate hain. Product chhota lag allow kar sakta hai, jaise woh sample jo 1 hai, ya woh sample mana kar sakta hai jo 2 ya 5 hai. Bolo aap kaun sa rule rakhte ho. 40 minus 34 phir bhi 6 rehta hai.
:::

:::qa
Agar koi yahan 75 ya 140 bole to kya kaho?
---
Inputs poochho. Yeh lesson 40 minus 34 ke liye 6 print karta hai, aur das ki list mein zero-lag samples ke liye 7. Yaad kiya hua 75 ya 140 kisi aur assumption ka hai. Is chapter ka 7 wahi safe-read count hai. Jo loop paanch writes mana kare woh chhota check hai, aur yeh primary aur replica ki kamzor picture hai. 40, 34, aur das samples se dubara hisaab karo.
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
