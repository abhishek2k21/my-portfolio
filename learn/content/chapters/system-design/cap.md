---
title: "CAP"
slug: cap
section: system-design
description: "Partition wala stand-in jo naya data chahe 5 writes mana karta hai. Jo hamesha jawab chahe woh 5 se diverge karta hai."
tags: ["cap","partition","availability"]
code: java
---

## Why it matters

Jab network beech se kat jaaye, do taraf baat nahi kar sakte. Aap ek choice karte ho: naye data ke saath jawab do, ya hamesha jawab do. Is choice ko CAP kehte hain. Yeh kisi aam dopahar ka slogan nahi hai. Interviewer split ke dauran ka faisla chahta hai, healthy network ka poster nahi. Asli job mein ek likhai do copies pe ho aur beech ki line toot jaye, to aap ya to ek taraf ko mana karte ho, ya copies ko alag hone dete ho. Is lesson mein 5 writes hain. Naya data chunoge to 5 mana hoti hain. Hamesha jawab chunoge to divergence 5 hai. Yeh programs concept models hain: ek loop, ek boolean, ek count. Woh cluster nahi hain.

## Definition

CAP ka matlab yeh hai: network split ke dauran aap naye data ke saath jawab dene aur hamesha jawab dene mein se ek chunte ho. Split ko partition kehte hain. Consistency yahan yeh hai ki reader latest write dekhta hai, yani naya data. Availability yahan yeh hai ki partitioned taraf phir bhi jawab deti hai. Yeh green dashboard nahi hai.

CapRefuse partition aur preferConsistency set karta hai. Saari 5 writes refuse branch leti hain. Print 5 hai. CapDiverge preference band karta hai, isliye refuse wali condition false hai, saari 5 writes accept hoti hain, aur divergence 5 hai kyunki partition on hai. Jab partition na ho, CAP choice pe majboor nahi karta. PACELC yaad dilata hai ki tab bhi aap latency aur consistency ka sauda karte ho. Latency woh wait hai jo caller mehsoos karta hai. Files PACELC model nahi karti. Woh sirf partition branch model karti hain.

Requirement yeh hai: split ke dauran bolo ki taraf jawab de sakti hai ya nahi. Estimate 5 writes aur ek boolean hai. Yeh kisi company ka traffic nahi hai. High-level design do lanes hain: dono taraf jawab, copies alag ho sakti hain; ek taraf roko, jo copies jawab deti hain woh barabar rehti hain. Deep dive woh do program hain. Trade-off number ke baad hai. Mana karna ek value bachata hai aur clients ko hataata hai. Jawab dena clients ko serve karta hai aur copies ko alag rehne deta hai jab tak woh phir baat na kar sakein. Agar aap nuksan ka naam na le sako, drawing adhoori hai.

## Example

Brute ka matlab pehli seedhi koshish hai: ek bada box, aur ummeed ki woh load sambhal lega. Better ka matlab yeh hai ki aap kaam baantte ho, phir bhi ek ched chhodte ho, jaise ek garam hissa, ek purani copy, ya ek retry jo kaam do baar kare. Optimal ka matlab woh shape hai jo aap chalaoge: diagram, aur ek number jo aap lesson ke inputs se dubara nikaal sako.

Is chapter mein brute yeh ummeed hai ki split ke dauran bhi har client ko naya data mile. Better ek taraf rokta hai ya dono taraf jawab deta hai, par print nahi batata, isliye choice slogan reh jaati hai. Optimal woh do program hain. Refuse 5 print karta hai. Diverge 5 print karta hai. Dono aap 5 writes se dubara nikaal sakte ho.

:::diagram
title: One choice during a partition
caption: During a partition, serving both sides lets the copies diverge. Refusing one side keeps the copies that still answer equal.
lane: partition | answer both sides | copies may differ
lane: partition | stop one side | copies stay equal
:::

Yeh stand-in hai, cluster nahi. Partition aur consistency ki pasand loop ki har write ko mana karti hai.

```java CapRefuse.java run
public class CapRefuse {
    public static void main(String[] args) {
        // concept-model: one loop stands in for a partitioned cluster that prefers consistency
        boolean partition = true;
        boolean preferConsistency = true;
        int writes = 5;
        int refused = 0;
        for (int i = 0; i < writes; i++) {
            if (partition && preferConsistency) refused++;
        }
        System.out.println(refused);
    }
}
```

**Expected output**

```output
5
```

Wahi loop consistency band karke writes accept karta hai. Print yeh hai ki copies kitna diverge kar sakti hain.

```java CapDiverge.java run
public class CapDiverge {
    public static void main(String[] args) {
        // concept-model: one loop stands in for a partitioned cluster that prefers availability
        boolean partition = true;
        boolean preferConsistency = false;
        int writes = 5;
        int accepted = 0;
        for (int i = 0; i < writes; i++) {
            if (!(partition && preferConsistency)) accepted++;
        }
        int divergence = partition ? accepted : 0;
        System.out.println(divergence);
    }
}
```

**Expected output**

```output
5
```

CapRefuse mein `partition` true hai aur `preferConsistency` true hai. Loop `i` ko 0 se 4 tak chalata hai. Har pass `refused` badhta hai. Ant mein 5 hai, aur print 5 hai. Yeh 5 machines nahi hain. Yeh 5 mana hui writes hain. CapDiverge mein preference false hai, isliye `partition && preferConsistency` false hai, aur uska ulta true hai. Saari 5 writes accept hoti hain. Partition on hai, isliye divergence accepted count hai, aur print phir 5 hai. Partition false hota to divergence 0 hota, kyunki line `partition ? accepted : 0` hai. File woh case print nahi karti. Comment kehta hai concept-model. Loop ko cluster mat kaho.

Design is order mein bolo. Requirement: split ke dauran naya data chahiye ya hamesha jawab. Estimate: 5 writes, ek boolean. Diagram: partition, dono taraf jawab, ya ek taraf roko. Deep dive: refuse 5, diverge 5. Trade-off: mana karna clients ko hataata hai. Jawab dena copies ko alag rehne deta hai. Vendor ka naam number ko zyada asal nahi banata. Sunne wala writes 7 kar de to purana 5 mat dohrao. 7 mana hongi ya divergence 7 hoga, usi boolean ke saath.

## Dry run

Partition true hai, prefer consistency true hai, aur loop 5 baar chalta hai. Har pass refused mein 1 jodta hai. 0 ke baad 1, 2, 3, 4, phir 5. Print 5 hai. Phir prefer consistency false hai. Wahi 5 passes accept hoti hain, kyunki refuse wali condition false hai. Divergence accepted count ke barabar hai, kyunki partition on hai. Print phir 5 hai. Dono prints ko is walk se milao, diagram pe bharosa karne se pehle. Unit writes hai, machines nahi.

## Common mistakes

- CAP ko shaant network pe lagana. Choice partition ke baare mein hai.
- Availability shabd ko green dashboard ke liye use karna. Yahan uska matlab hai partitioned taraf jawab deti hai.
- Loop ko asli cluster maan lena. Comment kehta hai concept-model.
- Split ke dauran bina mana ki service aur same copies dono ka promise karna.
- 5 ko company ki naapi hui outage ginti keh dena. Yeh lesson ki writes hain.

## Summary

- **CAP.** Network split pe aap naya data dekar jawab dene aur hamesha jawab dene mein se ek chunte ho.
- **Refuse.** Consistency wala stand-in 5 writes mana karta hai aur 5 print karta hai.
- **Diverge.** Availability wala stand-in 5 writes accept karta hai aur divergence 5 print karta hai.
- **Model.** Yeh files concept models hain. Woh chalta hua cluster nahi hain.
- **Bina partition.** CAP woh choice nahi thopta. Latency aur consistency ka sauda rehta hai, aur yeh files use compute nahi karti.

## Practice

1. CapRefuse kya print karta hai?

:::answer
5. Saari paanch writes mana ho jaati hain kyunki stand-in partitioned hai aur naya data chahta hai. Consistency yahan yeh hai ki reader latest write dekhe. Loop har pass refused badhata hai, 0 se 5 tak.
:::

2. CapDiverge kya print karta hai?

:::answer
5. Saari paanch writes accept hoti hain, aur woh count divergence hai jab partition on ho. Preference false hai, isliye refuse wali condition nahi chalti. Hamesha jawab dene ki choice copies ko alag rehne deti hai.
:::

3. Yeh programs concept-model kyun hain?

:::answer
Ek loop aur ek boolean cluster ki jagah khade hain. Build unhe chalati hai. Woh sockets nahi kholte aur packets nahi khote. Comment khud concept-model kehta hai. 5 ko chalti hui fleet mat kaho.
:::

## Interview Q&A

:::qa
CAP kab lagta hai?
---
Jab partition do taraf ko baat karne se roke. CAP ka matlab yeh hai ki us split pe aap naya data dekar jawab dene aur hamesha jawab dene mein se ek chunte ho. Sehatmand network pe bhi aap latency aur consistency chunte ho, aur us choice ka naam PACELC hai. Yeh files us else case ko compute nahi karti. Woh sirf partition branch dikhati hain, 5 writes ke saath.
:::

:::qa
Refuse path kya bachata hai?
---
Un copies mein ek value jo ab bhi jawab deti hain. Reader latest write dekhta hai, kyunki mana hui taraf likhti hi nahi. Refused taraf ke clients ko write nahi milta. Is lesson mein saari 5 writes mana hoti hain, aur print 5 hai. Yeh 5 machines nahi hain. Yeh 5 mana hui likhai hain. Nuksan yeh hai ki kuch clients ko mana milta hai.
:::

:::qa
Diverge path kya allow karta hai?
---
Dono taraf jawab deti hain. Copies alag writes rakh sakti hain jab tak partition theek na ho. Print un accepted writes ki ginti hai. Is file mein preference false hai, saari 5 accept hoti hain, aur divergence 5 hai kyunki partition on hai. Hamesha jawab milta hai. Naya data dono taraf pe ek saath nahi milta.
:::

:::qa
Ise cluster test kyun nahi kehte?
---
Kuch bhi do processes ko nahi jodta. Boolean hi partition hai. Page ko concept model kehna chahiye, aur comment wahi kehta hai. Loop paanch writes mana karta hai, woh partitioned cluster nahi hai. Use cluster kehna mana karne se badi galti hai. Print ke saath unit likho: yeh writes hain.
:::

:::qa
Jab network theek ho to kya bachta hai?
---
Latency ka sauda is baat se ki read write ko kitni jaldi dekhe. Latency woh wait hai jo caller mehsoos karta hai. PACELC us else case ka naam hai. Yeh files use compute nahi karti. CAP tab majboor nahi karta jab partition na ho. Partition false hota to CapDiverge ki divergence 0 hoti, kyunki line partition ko check karti hai. File woh case print nahi karti.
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
