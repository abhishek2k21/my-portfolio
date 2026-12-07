---
title: "Idempotency"
slug: idempotency
section: system-design
description: "Wahi key 140 charge karti hai. Bina key ke wahi amounts 240 charge karte hain."
tags: ["idempotency","retry","key"]
code: java
---

## Why it matters

Timeout yeh nahi batata ki server ne card charge kiya ya nahi. Client retry karta hai. Agar server phir charge kare, user ek timeout ke liye do baar deta hai. Idempotency key pehle result ki yaad hai. Wahi key woh result return karti hai aur kaam phir nahi karti. Bina key ke teen amounts 100, 100, aur 40, 240 ban jaate hain. Key ke saath doosra 100 wahi k1 hai aur total 140 hai.

## Definition

IdempotentCharge keys ka set rakhta hai. set.add sirf pehli baar true return karta hai. k1 100 jodta hai, doosra k1 kuch nahi jodta, k2 40 jodta hai. Print 140 hai. DoubleCharge har amount jodta hai kyunki kuch bhi key yaad nahi rakhta. 100 + 100 + 40 hai 240. HTTP mein PUT aur DELETE idempotent methods hain: unhe dohrane se resource wahi state mein rehta hai. POST nahi hai, jab tak aap woh key na jodo jo server store kare. Key kam se kam utni der rehni chahiye jitni der client retry kar sake. Ek second baad bhuli hui key retry ko doosra charge bana deti hai. Woh response store karo jo aap return karoge, sirf boolean nahi, taaki doosri call wahi body dikha sake.

Is course ke har design pe wahi char moves lagao. Requirements pehle: kaun call karta hai, kya zaroor safal hona chahiye, aur kya wait kar sakta hai. Estimate doosra hai, aur jo input definition nahi hai woh lesson assumption hai. Woh kisi company ka traffic nahi hai. Assumption ko multiply ke saath likho taaki padhne wala use badal kar hisaab phir chala sake. High-level design diagram hai. Ek box ek machine ya ek store hai. Ek arrow ek hop hai. Anonymous steps ka koi circle nahi hai. Deep dive woh program hai jo build chalati hai. Agar woh 7 print kare, lesson woh division hai jisne 7 banaya. Trade-off number ke baad wali sentence hai: bolo kya tez hua aur kya kharab hua. Cache tez hai aur purana ho sakta hai. Replica zyada reads serve karta hai aur lag kar sakta hai. Shard garam set chhota karta hai aur join mushkil karta hai. Agar aap nuksan ka naam na le sako, drawing adhoori hai.

## Example

Brute force ek bada box hai aur ummeed hai ki woh load sambhal lega. Better step kaam baantta hai aur phir bhi ek garam hissa, ek purani copy, ya ek retry chhod deta hai jo kaam do baar kare. Optimal step diagram aur program hai: shape ke liye boxes aur arrows, aur ek number jo aap lesson assumptions se dubara nikaal sako.

:::diagram
title: Key K twice, one charge
caption: The same idempotency key is sent twice. The charge happens once. The second call returns the stored result.
lane: POST pay key K | charge once | 200
lane: same POST key K | no second charge | 200 same result
:::

Keys k1, k1, aur k2 hain. Amounts 100, 100, aur 40 hain. Dohrayi key phir nahi jodti.

```java IdempotentCharge.java run
public class IdempotentCharge {
    public static void main(String[] args) {
        // idempotency means the same key adds money only on the first call
        java.util.HashSet<String> seen = new java.util.HashSet<String>();
        String[] keys = {"k1", "k1", "k2"};
        int[] amounts = {100, 100, 40};
        int charged = 0;
        for (int i = 0; i < keys.length; i++) {
            if (seen.add(keys[i])) charged += amounts[i];
        }
        System.out.println(charged);
    }
}
```

**Expected output**

```output
140
```

Wahi amounts, key ki yaad ke bina. Har retry jodta hai.

```java DoubleCharge.java run
public class DoubleCharge {
    public static void main(String[] args) {
        // without an idempotency key every retry adds the amount again
        int[] amounts = {100, 100, 40};
        int charged = 0;
        for (int amount : amounts) charged += amount;
        System.out.println(charged);
    }
}
```

**Expected output**

```output
240
```

Requirements: ek user action ek baar charge kare, chahe client timeout ke baad use do baar bheje. Estimate: amounts 100, 100, aur 40. High-level design: key K wala POST ek baar charge karta hai, wahi POST stored result return karta hai. Deep dive: key ke saath 140, bina key ke 240. Trade-off: aap keys store karte ho, jo jagah aur lookup maangta hai, aur double charges ruk jaate hain.

Design us order mein bolo jise sunne wala check kar sake. Requirement ek sentence mein shuru karo: kya zaroor safal hona chahiye, aur kya wait kar sakta hai. Phir assumption awaaz se padho, unit ke saath. Ek second ki rate din ki ginti jaisa claim nahi hai. Program ka print agali sentence hai, aur pencil se wahan pahunchna chahiye. Agar print machines ki ginti hai, division aur upar round bolo. Agar lag hai, subtraction bolo. Agar remainder hai, modulus bolo. Agar product hai, har factor bolo. Diagram number ke baad aata hai taaki boxes result samjhayein. Ek box pe ungli rakho aur bolo woh kya rakhta hai. Ek arrow pe ungli rakho aur bolo woh kya le jaata hai. Phir trade-off ko nuksan ki tarah bolo: kya kharab hua kyunki kuch aur behtar hua. Cache tez hai aur purana ho sakta hai. Replica reads jodta hai aur lag kar sakta hai. Shard machine chhoti karta hai aur kuch queries ko har slice se puchwata hai. Yahin ruko. Vendor ka naam number ko zyada asal nahi banata. Agar sunne wala ek input badle, purani print ki hifazat se pehle dubara hisaab karo. Jo dubara nikaal sake usne chapter samjha. Jo 7, ya 75, ya 140, inputs ke bina yaad kare, assumption hilte hi chook jaayega. Jab file stand-in ho, concept-model ka label rakho. Jo loop paanch writes mana kare woh partitioned cluster nahi hai. Use cluster kehna mana karne se badi galti hai. Agle box pe jaane se pehle print ke saath unit likho, kyunki bina unit ke number adhoora rehta hai. Bolo yeh number machines ki ginti hai, seconds ki duration hai, ya bytes ka size hai, taaki do alag units kabhi ek saath na juden.

## Dry run

k1 dekho, 100 jodo, k1 yaad rakho. k1 phir dekho, 0 jodo. k2 dekho, 40 jodo. Total 140. Bina yaad ke: 100, phir 200, phir 240. Doosre program pe 240 print karo. Print ko phir padho aur har digit ko is walk se milao, diagram pe bharosa karne se pehle.

## Common mistakes

- Key store karke doosri call pe phir bhi charge chalana.
- Key ko usse pehle bhool jaana jab client retry khatam kare.
- POST ko idempotent kehna kyunki ek lucky retry ne double charge nahi kiya.
- Same key pe alag body return karna. Client nahi bata sakta kaun sa result asal hai.

## Summary

- Idempotency key dohrayi request ko pehla result return karwati hai.
- Keys k1, k1, k2 aur amounts 100, 100, 40, 140 print karte hain.
- Bina key ke wahi amounts 240 print karte hain.
- POST tab tak idempotent nahi hai jab tak server key yaad na rakhe.
- Key, aur stored response, tab tak rakho jab tak retries aa sakti hain.

## Practice

1. IdempotentCharge kya print karta hai?

:::answer
140. Doosra k1 apna 100 nahi jodta. k2 40 jodta hai.
:::

2. DoubleCharge kya print karta hai?

:::answer
240. Har amount judta hai, dohraya 100 bhi.
:::

3. Doosri call kya return kare?

:::answer
Pehli call ka stored result, naya charge nahi aur alag body nahi.
:::

## Interview Q&A

:::qa
Timeout is design ko kyun majboor karta hai?
---
Client nahi jaanta server khatam hua ya nahi. Woh retry karta hai. Bina yaad ke server ek koshish ke liye do baar charge kar sakta hai.
:::

:::qa
Total 140 kyun hai, 200 kyun nahi?
---
Do 100 amounts k1 share karte hain. Sirf pehla add ginta hai. 100 plus nayi key ka 40 hai 140.
:::

:::qa
Yahan PUT POST se kaise alag hai?
---
Same URL pe PUT dohrane se resource usi state mein rehta hai jo maksud thi. POST naya kaam banata hai jab tak key kuch aur na kahe.
:::

:::qa
Key kitni der rakhte ho?
---
Kam se kam tab tak jab tak client retry kar sake. Jo key retry window mein expire ho woh doosra charge ban jaati hai.
:::

:::qa
Key ke alawa kya store karte ho?
---
Woh response jo aap pehle return kar chuke ho. Retry pehli safalta jaisi dikhe, body ke saath.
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
