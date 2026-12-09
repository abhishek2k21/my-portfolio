---
title: "Consistency models"
slug: consistency
section: system-design
description: "5 nodes ki majority 3 hai. Chaar copies mein se do primary se peeche hain."
tags: ["consistency","quorum","stale"]
code: java
---

## Why it matters

Reader kabhi nayi likhai dekhta hai, kabhi purani. Copies baad mein pakad sakti hain, aur beech ki read purani ho sakti hai. Interviewer yeh poochta hai ki aap kaun sa wada kar rahe ho, aur kitni copies agree karein usse pehle ki aap operation ko done kaho. Asli job mein balance wali read purani copy nahi dekh sakti, aur ek feed thodi der peeche chal sakti hai. Paanch nodes ke liye majority teen hai. Chaar copies mein se do primary version 10 se peeche hain. Yeh lesson ke numbers hain, kisi company ka naapa hua lag nahi.

## Definition

Consistency yahan yeh hai ki reader latest write dekhta hai ya nahi. Strong consistency ka matlab hai read latest write dekhe. Eventual consistency ka matlab hai copies baad mein catch up karein, aur gap ki read purani ho. Quorum yeh hai ki kitni copies agree karein usse pehle ki aap operation ko done kaho. Usually latest koi model nahi hai.

QuorumSize 5 ke liye nodes / 2 + 1 print karta hai, jo 3 hai. Yahi majority hai. Yeh poora overlap rule nahi hai. Agar readers ko R copies chahiye aur writers W ka wait karein, aur R + W, N se bada ho, to read quorum write quorum se overlap karta hai. N = 5, R = 3 aur W = 3 overlap karte hain kyunki 6, 5 se bada hai. Program sirf majority print karta hai, 3. StaleCopies har copy ko primary version 10 se compare karta hai. Primary woh copy hai jiske paas nayi likhai hai. Versions 9 aur 8 peeche hain, isliye print 2 hai. Stale read failed read nahi hai. Agar aapne allow kiya to usne jaan kar purani value return ki.

Requirement yeh hai: bolo ki read purana version return kar sakti hai ya nahi. Estimate 5 nodes hai, aur versions 10, 10, 9, 8 primary 10 ke against. Yeh kisi company ka traffic nahi hai. Diagram mein write v2 primary pe hai, replica ab bhi v1 dikha sakta hai, phir replica v2 pe aata hai. Replica ek copy hai. Deep dive quorum 3 aur stale copies 2 hai. Trade-off: 3 ka wait dheema hai aur overlap karta hai. Pehli copy return karna tez hai aur version 8 ho sakta hai.

## Example

Brute ka matlab pehli seedhi koshish hai: ek bada box, aur ummeed ki woh load sambhal lega. Better ka matlab yeh hai ki aap kaam baantte ho, phir bhi ek ched chhodte ho, jaise ek garam hissa, ek purani copy, ya ek retry jo kaam do baar kare. Optimal ka matlab woh shape hai jo aap chalaoge: diagram, aur ek number jo aap lesson ke inputs se dubara nikaal sako.

Is chapter mein brute kisi bhi copy ko latest write keh deta hai. Better kuch copies ka wait karta hai aur yeh nahi batata kitni, isliye "usually latest" wahi ched hai. Optimal quorum 3 hai, 5 nodes pe, aur 4 copies mein se 2 version 10 se peeche hain. Dono prints aap inputs se dubara nikaal sakte ho.

:::diagram
title: The replica can still show v1
caption: The write v2 is on the primary. The replica can still return v1 until replication catches up. That gap is the consistency window.
lane: write v2 | primary | replica still v1 | replica v2
:::

Paanch nodes. Majority quorum n over 2 ka floor hai, plus 1.

```java QuorumSize.java run
public class QuorumSize {
    public static void main(String[] args) {
        // a quorum is a majority: floor(n/2)+1 copies must agree
        int nodes = 5;
        int quorum = nodes / 2 + 1;
        System.out.println(quorum);
    }
}
```

**Expected output**

```output
3
```

Primary version 10 hai. Copies 10, 10, 9, aur 8 hain. Jo peeche hain unhe gino.

```java StaleCopies.java run
public class StaleCopies {
    public static void main(String[] args) {
        // a copy is stale when its version is behind the primary
        int primary = 10;
        int[] versions = {10, 10, 9, 8};
        int stale = 0;
        for (int version : versions) if (version < primary) stale++;
        System.out.println(stale);
    }
}
```

**Expected output**

```output
2
```

QuorumSize mein integer division 5 / 2 ko 2 banati hai, phir plus 1 se 3. Print 3 hai. Yeh majority hai. R + W > N alag rule hai: 3 + 3 = 6, aur 6 > 5, isliye read set aur write set ek copy share karte hain. Program woh overlap print nahi karta. StaleCopies 10, 10, 9, 8 ko 10 se compare karta hai. Do chhote hain, 9 aur 8. Print 2 hai. 10 barabar hai, stale nahi. Stale read error nahi hai. Usne purani value di, kyunki aapne pehli copy allow ki. Version 10 lesson ka primary hai, live metric nahi.

Design is order mein bolo. Requirement: read latest write dekhe ya purani copy chal jaye. Estimate: 5 nodes, versions 10, 10, 9, 8. Diagram: v2 primary pe, replica ab bhi v1. Deep dive: quorum 3, stale 2. Trade-off: overlap dheema hai. Pehli copy tez hai aur version 8 ho sakti hai. Nodes 7 karo to majority 7 / 2 + 1 = 4. Purana 3 mat dohrao.

## Dry run

5 / 2 integer division mein 2 hai, plus 1 hai 3. 3 print karo. Phir 10, 10, 9, aur 8 ko primary 10 se compare karo. Pehli 10 barabar hai. Doosri 10 barabar hai. 9 chhoti hai, stale 1. 8 chhoti hai, stale 2. 2 print karo. Dono prints ko is walk se milao, diagram pe bharosa karne se pehle. 3 copies ki ginti hai. 2 peeche copies ki ginti hai.

## Common mistakes

- Majority ko R + W greater than N kehna. Program sirf majority print karta hai.
- Stale read ko error maan lena. Woh purani value hai jise aapne allow kiya.
- Latest write ka promise karte hue ek aisi replica padhna jo lag kar sake.
- Version 10 ko live metric banana. Woh lesson ka primary hai.
- Usually latest kehna. Woh koi model nahi hai.

## Summary

- **Consistency.** Yahan yeh hai ki reader latest write dekhta hai ya nahi.
- **Majority.** 5 ki majority 3 hai. Program 3 print karta hai.
- **Overlap.** R + W greater than N overlap ka rule hai. 3 + 3, 5 se bada hai.
- **Stale.** Chaar copies mein se do version 10 se peeche hain. Print 2 hai.
- **Purani value.** Stale read ne purani value return ki. Use throw karna zaroori nahi tha.

## Practice

1. QuorumSize kya print karta hai?

:::answer
3. Paanch nodes ko floor(5/2)+1 ki majority chahiye. 5 / 2 integer division mein 2 hai, plus 1 se 3. Yeh copies ki ginti hai jo agree karein usse pehle ki operation done ho.
:::

2. StaleCopies kya print karta hai?

:::answer
2. Versions 9 aur 8 primary 10 se peeche hain. Do copies 10 pe hain, isliye woh stale nahi. Stale read failed read nahi hai. Usne jaan kar purani value di.
:::

3. Kaun sa extra rule read ko write se overlap karwata hai?

:::answer
R + W, N se bada. 3, 3, aur 5 ke saath quorums overlap karte hain, kyunki 6, 5 se bada hai. Program khud sirf majority print karta hai, jo 3 hai. Overlap alag sentence hai.
:::

## Interview Q&A

:::qa
Quorum kya hai?
---
Woh copies jinhe operation accept karne se pehle hissa lena hai. Consistency yahan yeh hai ki reader latest write dekhta hai ya nahi. 5 ki majority 3 hai, kyunki floor(5/2)+1 = 3. Program yahi 3 print karta hai. Yeh poora overlap rule nahi hai. Overlap tab hai jab R + W, N se bada ho.
:::

:::qa
Overlap rule kya hai?
---
R aur W aise chuno ki R + W, N se bada ho. Tab read set aur write set ek copy share karte hain. 3 + 3 = 6, aur 6, 5 se bada hai, isliye N = 5 pe overlap hota hai. Program sirf majority print karta hai. Overlap ko us print ke andar mat padho. Use alag se bolo.
:::

:::qa
Version 8 phir bhi return kyun ho sakta hai?
---
Woh copy catch up nahi hui. Primary 10 hai, aur versions 9 aur 8 peeche hain, isliye stale count 2 hai. Agar aapki read quorum na maange, pehla jawab purana ho sakta hai. Diagram mein replica ab bhi v1 dikha sakta hai jab primary pe v2 hai. Yeh error nahi hai jab aapne purani copy allow ki ho.
:::

:::qa
Kya eventual consistency bug hai?
---
Woh choice hai. Copies baad mein milti hain, aur gap ki read purani ho sakti hai. Aap har copy ka wait na karke speed paate ho. Aap woh promise khote ho ki har read latest write dekhe. Strong read woh promise rakhti hai, aur woh dheemi hai kyunki quorum ka wait hai. Usually latest mat kaho. Woh model nahi hai.
:::

:::qa
Interview mein latest ka matlab kaise bolo?
---
Strong bolo, ya linearizable, ya read-your-writes, aur bolo kin copies ka wait karte ho. Consistency yahan yeh hai ki reader latest write dekhta hai ya nahi. Usually mat bolo. 5 nodes pe majority 3 hai. R = 3 aur W = 3 overlap karte hain kyunki 6, 5 se bada hai. Version 8 tab dikhta hai jab aap pehli copy se jawab le lo.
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
