---
title: "Consistency models"
slug: consistency
section: system-design
description: "5 nodes ki majority 3 hai. Chaar copies mein se do primary se peeche hain."
tags: ["consistency","quorum","stale"]
code: java
---

## Why it matters

Strong consistency ka matlab hai read latest write dekhe. Eventual consistency ka matlab hai copies baad mein catch up karein, aur gap ki read purani ho. Quorum yeh hai ki kitni copies agree karein usse pehle ki aap operation ko done kaho. Paanch nodes ke liye majority teen hai. Chaar ke set mein do stale copies woh gap hai jo aap ab bhi dekh sakte ho. Bolo kaun si read ka promise hai. Usually latest koi model nahi hai.

## Definition

QuorumSize 5 ke liye nodes / 2 + 1 print karta hai, jo 3 hai. Yahi majority hai. Yeh poora overlap rule nahi hai. Agar readers ko R copies chahiye aur writers W ka wait karein, aur R + W, N se bada ho, to read quorum write quorum se overlap karta hai. N = 5, R = 3 aur W = 3 overlap karte hain kyunki 6, 5 se bada hai. Program sirf majority print karta hai, 3. StaleCopies har copy ko primary version 10 se compare karta hai. Versions 9 aur 8 peeche hain, isliye print 2 hai. Stale read failed read nahi hai. Agar aapne allow kiya to usne jaan kar purani value return ki.

Is course ke har design pe wahi char moves lagao. Requirements pehle: kaun call karta hai, kya zaroor safal hona chahiye, aur kya wait kar sakta hai. Estimate doosra hai, aur jo input definition nahi hai woh lesson assumption hai. Woh kisi company ka traffic nahi hai. Assumption ko multiply ke saath likho taaki padhne wala use badal kar hisaab phir chala sake. High-level design diagram hai. Ek box ek machine ya ek store hai. Ek arrow ek hop hai. Anonymous steps ka koi circle nahi hai. Deep dive woh program hai jo build chalati hai. Agar woh 7 print kare, lesson woh division hai jisne 7 banaya. Trade-off number ke baad wali sentence hai: bolo kya tez hua aur kya kharab hua. Cache tez hai aur purana ho sakta hai. Replica zyada reads serve karta hai aur lag kar sakta hai. Shard garam set chhota karta hai aur join mushkil karta hai. Agar aap nuksan ka naam na le sako, drawing adhoori hai.

## Example

Brute force ek bada box hai aur ummeed hai ki woh load sambhal lega. Better step kaam baantta hai aur phir bhi ek garam hissa, ek purani copy, ya ek retry chhod deta hai jo kaam do baar kare. Optimal step diagram aur program hai: shape ke liye boxes aur arrows, aur ek number jo aap lesson assumptions se dubara nikaal sako.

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

Requirements: bolo ki read purana version return kar sakti hai ya nahi. Estimate: 5 nodes, versions 10, 10, 9, 8 against primary 10. High-level design: primary pe write v2, replica ab bhi v1 pe, phir replica v2 pe. Deep dive: quorum 3, stale copies 2. Trade-off: 3 ke quorum ka wait dheema hai aur overlap karta hai. Pehli copy return karna tez hai aur version 8 ho sakta hai.

Design us order mein bolo jise sunne wala check kar sake. Requirement ek sentence mein shuru karo: kya zaroor safal hona chahiye, aur kya wait kar sakta hai. Phir assumption awaaz se padho, unit ke saath. Ek second ki rate din ki ginti jaisa claim nahi hai. Program ka print agali sentence hai, aur pencil se wahan pahunchna chahiye. Agar print machines ki ginti hai, division aur upar round bolo. Agar lag hai, subtraction bolo. Agar remainder hai, modulus bolo. Agar product hai, har factor bolo. Diagram number ke baad aata hai taaki boxes result samjhayein. Ek box pe ungli rakho aur bolo woh kya rakhta hai. Ek arrow pe ungli rakho aur bolo woh kya le jaata hai. Phir trade-off ko nuksan ki tarah bolo: kya kharab hua kyunki kuch aur behtar hua. Cache tez hai aur purana ho sakta hai. Replica reads jodta hai aur lag kar sakta hai. Shard machine chhoti karta hai aur kuch queries ko har slice se puchwata hai. Yahin ruko. Vendor ka naam number ko zyada asal nahi banata. Agar sunne wala ek input badle, purani print ki hifazat se pehle dubara hisaab karo. Jo dubara nikaal sake usne chapter samjha. Jo 7, ya 75, ya 140, inputs ke bina yaad kare, assumption hilte hi chook jaayega. Jab file stand-in ho, concept-model ka label rakho. Jo loop paanch writes mana kare woh partitioned cluster nahi hai. Use cluster kehna mana karne se badi galti hai. Agle box pe jaane se pehle print ke saath unit likho, kyunki bina unit ke number adhoora rehta hai. Bolo yeh number machines ki ginti hai, seconds ki duration hai, ya bytes ka size hai, taaki do alag units kabhi ek saath na juden.

## Dry run

5 / 2 integer division mein 2 hai, plus 1 hai 3. 3 print karo. 10, 10, 9, 8 ko 10 se compare karo. Do chhote hain. 2 print karo. Print ko phir padho aur har digit ko is walk se milao, diagram pe bharosa karne se pehle.

## Common mistakes

- Majority ko R + W greater than N kehna. Program sirf majority print karta hai.
- Stale read ko error maan lena. Woh purani value hai jise aapne allow kiya.
- Latest write ka promise karte hue ek aisi replica padhna jo lag kar sake.
- Version 10 ko live metric banana. Woh lesson ka primary hai.

## Summary

- Strong read latest write dekhti hai. Eventual read purani copy dekh sakti hai.
- 5 ki majority 3 hai. Program 3 print karta hai.
- R + W greater than N overlap ka rule hai. 3 + 3, 5 se bada hai.
- Chaar copies mein se do version 10 se peeche hain. Print 2 hai.
- Stale read ne purani value return ki. Use throw karna zaroori nahi tha.

## Practice

1. QuorumSize kya print karta hai?

:::answer
3. Paanch nodes ko floor(5/2)+1 ki majority chahiye.
:::

2. StaleCopies kya print karta hai?

:::answer
2. Versions 9 aur 8 primary 10 se peeche hain.
:::

3. Kaun sa extra rule read ko write se overlap karwata hai?

:::answer
R + W, N se bada. 3, 3, aur 5 ke saath quorums overlap karte hain. Program khud sirf majority print karta hai.
:::

## Interview Q&A

:::qa
Quorum kya hai?
---
Woh copies jinhe operation accept karne se pehle hissa lena hai. 5 ki majority 3 hai.
:::

:::qa
Overlap rule kya hai?
---
R aur W aise chuno ki R + W, N se bada ho. Tab read set aur write set ek copy share karte hain. 3 + 3, 5 se bada hai.
:::

:::qa
Version 8 phir bhi return kyun ho sakta hai?
---
Woh copy catch up nahi hui. Agar aapki read quorum na maange, pehla jawab purana ho sakta hai.
:::

:::qa
Kya eventual consistency bug hai?
---
Woh choice hai. Aap har copy ka wait na karke speed paate ho. Aap woh promise khote ho ki har read latest write dekhe.
:::

:::qa
Interview mein latest ka matlab kaise bolo?
---
Strong bolo, ya linearizable, ya read-your-writes, aur bolo kin copies ka wait karte ho. Usually mat bolo.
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
