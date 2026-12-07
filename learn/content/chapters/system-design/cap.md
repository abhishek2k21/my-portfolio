---
title: "CAP"
slug: cap
section: system-design
description: "Partition wala stand-in jo consistency chahe 5 writes mana karta hai. Jo availability chahe woh 5 se diverge karta hai."
tags: ["cap","partition","availability"]
code: java
---

## Why it matters

CAP woh choice hai jo network split hone pe aati hai, kisi aam dopahar ka slogan nahi. Partition ke dauran dono taraf baat nahi kar sakte. Agar dono taraf writes accept karein, copies alag ho sakti hain. Agar aap us taraf writes mana kar do jo doosri ko check nahi kar sakti, jo copies jawab deti hain woh barabar rehti hain aur kuch clients ko mana milta hai. Split ke dauran aap har client ko serve aur ek hi taaza value dono nahi paate. Programs concept models hain: ek loop, ek boolean, ek count. Woh cluster nahi hain.

## Definition

CapRefuse partition aur preferConsistency set karta hai. Saari 5 writes refuse branch leti hain. Print 5 hai. CapDiverge preference band karta hai, isliye refuse wali condition false hai, saari 5 writes accept hoti hain, aur divergence 5 hai kyunki partition on hai. Yahan consistency ka matlab ek value hai, yeh nahi ki replicas aam taur pe catch up kar leti hain. Yahan availability ka matlab hai taraf jawab deti hai, yeh nahi ki vendor ka dashboard green hai. Jab partition na ho, CAP choice pe majboor nahi karta. PACELC yaad dilata hai ki tab bhi aap latency aur consistency ka sauda karte ho. Files PACELC model nahi karti. Woh sirf partition branch model karti hain.

Is course ke har design pe wahi char moves lagao. Requirements pehle: kaun call karta hai, kya zaroor safal hona chahiye, aur kya wait kar sakta hai. Estimate doosra hai, aur jo input definition nahi hai woh lesson assumption hai. Woh kisi company ka traffic nahi hai. Assumption ko multiply ke saath likho taaki padhne wala use badal kar hisaab phir chala sake. High-level design diagram hai. Ek box ek machine ya ek store hai. Ek arrow ek hop hai. Anonymous steps ka koi circle nahi hai. Deep dive woh program hai jo build chalati hai. Agar woh 7 print kare, lesson woh division hai jisne 7 banaya. Trade-off number ke baad wali sentence hai: bolo kya tez hua aur kya kharab hua. Cache tez hai aur purana ho sakta hai. Replica zyada reads serve karta hai aur lag kar sakta hai. Shard garam set chhota karta hai aur join mushkil karta hai. Agar aap nuksan ka naam na le sako, drawing adhoori hai.

## Example

Brute force ek bada box hai aur ummeed hai ki woh load sambhal lega. Better step kaam baantta hai aur phir bhi ek garam hissa, ek purani copy, ya ek retry chhod deta hai jo kaam do baar kare. Optimal step diagram aur program hai: shape ke liye boxes aur arrows, aur ek number jo aap lesson assumptions se dubara nikaal sako.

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

Requirements: split ke dauran bolo ki taraf jawab de sakti hai ya nahi. Estimate: 5 writes, ek boolean. High-level design: partition, dono taraf jawab, ya ek taraf roko. Deep dive: refuse 5 print karta hai. Diverge 5 print karta hai. Trade-off: mana karna ek value bachata hai aur clients ko hataata hai. Jawab dena clients ko serve karta hai aur copies ko alag rehne deta hai jab tak woh phir baat na kar sakein.

Design us order mein bolo jise sunne wala check kar sake. Requirement ek sentence mein shuru karo: kya zaroor safal hona chahiye, aur kya wait kar sakta hai. Phir assumption awaaz se padho, unit ke saath. Ek second ki rate din ki ginti jaisa claim nahi hai. Program ka print agali sentence hai, aur pencil se wahan pahunchna chahiye. Agar print machines ki ginti hai, division aur upar round bolo. Agar lag hai, subtraction bolo. Agar remainder hai, modulus bolo. Agar product hai, har factor bolo. Diagram number ke baad aata hai taaki boxes result samjhayein. Ek box pe ungli rakho aur bolo woh kya rakhta hai. Ek arrow pe ungli rakho aur bolo woh kya le jaata hai. Phir trade-off ko nuksan ki tarah bolo: kya kharab hua kyunki kuch aur behtar hua. Cache tez hai aur purana ho sakta hai. Replica reads jodta hai aur lag kar sakta hai. Shard machine chhoti karta hai aur kuch queries ko har slice se puchwata hai. Yahin ruko. Vendor ka naam number ko zyada asal nahi banata. Agar sunne wala ek input badle, purani print ki hifazat se pehle dubara hisaab karo. Jo dubara nikaal sake usne chapter samjha. Jo 7, ya 75, ya 140, inputs ke bina yaad kare, assumption hilte hi chook jaayega. Jab file stand-in ho, concept-model ka label rakho. Jo loop paanch writes mana kare woh partitioned cluster nahi hai. Use cluster kehna mana karne se badi galti hai. Agle box pe jaane se pehle print ke saath unit likho, kyunki bina unit ke number adhoora rehta hai. Bolo yeh number machines ki ginti hai, seconds ki duration hai, ya bytes ka size hai, taaki do alag units kabhi ek saath na juden.

## Dry run

Partition true, prefer consistency true, paanch passes, har pass refused badhata hai. 5 print karo. Phir prefer consistency false, paanch passes, har pass accept, divergence accepted count ke barabar hai kyunki partition on hai. 5 print karo. Print ko phir padho aur har digit ko is walk se milao, diagram pe bharosa karne se pehle.

## Common mistakes

- CAP ko shaant network pe lagana. Choice partition ke baare mein hai.
- Availability shabd ko green dashboard ke liye use karna. Yahan uska matlab hai partitioned taraf jawab deti hai.
- Loop ko asli cluster maan lena. Comment kehta hai concept-model.
- Split ke dauran bina mana ki service aur same copies dono ka promise karna.

## Summary

- CAP partition ki choice hai: dono taraf jawab do, ya ek value rakho.
- Consistency wala stand-in 5 writes mana karta hai aur 5 print karta hai.
- Availability wala stand-in 5 writes accept karta hai aur divergence 5 print karta hai.
- Yeh files concept models hain. Woh chalta hua cluster nahi hain.
- Bina partition ke CAP woh choice nahi thopta. Latency aur consistency ka sauda rehta hai.

## Practice

1. CapRefuse kya print karta hai?

:::answer
5. Saari paanch writes mana ho jaati hain kyunki stand-in partitioned hai aur consistency chahta hai.
:::

2. CapDiverge kya print karta hai?

:::answer
5. Saari paanch writes accept hoti hain, aur woh count divergence hai jab partition on ho.
:::

3. Yeh programs concept-model kyun hain?

:::answer
Ek loop aur ek boolean cluster ki jagah khade hain. Build unhe chalati hai. Woh sockets nahi kholte aur packets nahi khote.
:::

## Interview Q&A

:::qa
CAP kab lagta hai?
---
Jab partition taraf ko baat karne se roke. Sehatmand network pe bhi aap latency aur consistency chunte ho, aur us choice ka doosra naam hai.
:::

:::qa
Refuse path kya bachata hai?
---
Un copies mein ek value jo ab bhi jawab deti hain. Refused taraf ke clients ko write nahi milta.
:::

:::qa
Diverge path kya allow karta hai?
---
Dono taraf jawab deti hain. Copies alag writes rakh sakti hain jab tak partition theek na ho. Print un accepted writes ki ginti hai.
:::

:::qa
Ise cluster test kyun nahi kehte?
---
Kuch bhi do processes ko nahi jodta. Boolean hi partition hai. Page ko concept model kehna chahiye, aur woh kehta hai.
:::

:::qa
Jab network theek ho to kya bachta hai?
---
Latency ka sauda is baat se ki read write ko kitni jaldi dekhe. PACELC us else case ka naam hai. Yeh files use compute nahi karti.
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
