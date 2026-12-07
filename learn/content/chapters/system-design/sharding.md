---
title: "Sharding"
slug: sharding
section: system-design
description: "4 shards pe user 42 shard 2 pe girta hai. In keys mein sabse garam ke paas 3 hain."
tags: ["shard","shard-key","hot-shard"]
code: java
---

## Why it matters

Ek database aakhir mein utni rows rakh leta hai jitni ek machine nahi chahti. Shard ek slice hai, apni machine pe. Shard key slice chunti hai. Jo key har celebrity ko same slice pe bheje woh hot shard banati hai, aur doosri machines khali baithti hain. Jo query shard key na rakhe use har shard se poochna padta hai. Yahi bill hai jo aap split ke liye dete ho.

## Definition

ShardIndex 42 modulo 4 print karta hai, jo 2 hai. Is lesson mein user 42 shard 2 pe rehta hai. HotShard users 1, 2, 3, 4, 5, aur 9 ko usi remainder se bhejta hai. Counts barabar nahi hain. Sabse vyast shard un 6 keys mein se 3 rakhta hai, aur program 3 print karta hai. Hash key sequential ids ke range se leftovers behtar phailati hai, aur hash phir bhi hot shard banata hai jab ek key bahut lokpriya ho. Baad mein shards hilana rows copy karna hai aur ek khidki hai jisme key do machines pe ho sakti hai. Program kuch nahi hilata. Woh index aur dher dikhata hai.

Is course ke har design pe wahi char moves lagao. Requirements pehle: kaun call karta hai, kya zaroor safal hona chahiye, aur kya wait kar sakta hai. Estimate doosra hai, aur jo input definition nahi hai woh lesson assumption hai. Woh kisi company ka traffic nahi hai. Assumption ko multiply ke saath likho taaki padhne wala use badal kar hisaab phir chala sake. High-level design diagram hai. Ek box ek machine ya ek store hai. Ek arrow ek hop hai. Anonymous steps ka koi circle nahi hai. Deep dive woh program hai jo build chalati hai. Agar woh 7 print kare, lesson woh division hai jisne 7 banaya. Trade-off number ke baad wali sentence hai: bolo kya tez hua aur kya kharab hua. Cache tez hai aur purana ho sakta hai. Replica zyada reads serve karta hai aur lag kar sakta hai. Shard garam set chhota karta hai aur join mushkil karta hai. Agar aap nuksan ka naam na le sako, drawing adhoori hai.

## Example

Brute force ek bada box hai aur ummeed hai ki woh load sambhal lega. Better step kaam baantta hai aur phir bhi ek garam hissa, ek purani copy, ya ek retry chhod deta hai jo kaam do baar kare. Optimal step diagram aur program hai: shape ke liye boxes aur arrows, aur ek number jo aap lesson assumptions se dubara nikaal sako.

:::diagram
title: Id 1 and id 2 live on different shards
caption: Each shard holds one slice of the rows. In this split id 1 and id 2 do not live on the same shard. A query for both has to ask both shards.
lane: user id 1 | shard A
lane: user id 2 | shard B
:::

User id 42 aur 4 shards. Index remainder hai.

```java ShardIndex.java run
public class ShardIndex {
    public static void main(String[] args) {
        // a shard is one slice; the user id picks the slice
        int userId = 42;
        int shards = 4;
        System.out.println(userId % shards);
    }
}
```

**Expected output**

```output
2
```

Users 1, 2, 3, 4, 5, aur 9, 4 shards pe. Print sabse vyast count hai.

```java HotShard.java run
public class HotShard {
    public static void main(String[] args) {
        // a hot shard is the slice that receives the most keys
        int[] users = {1, 2, 3, 4, 5, 9};
        int shards = 4;
        int[] counts = new int[shards];
        for (int user : users) counts[user % shards]++;
        int max = 0;
        for (int count : counts) if (count > max) max = count;
        System.out.println(max);
    }
}
```

**Expected output**

```output
3
```

Requirements: har row ek slice pe rahe, aur user id se lookup ek machine ko chhue. Estimate: 4 shards, user 42, chhe sample users. High-level design: user id 1 shard A pe, user id 2 shard B pe. Deep dive: 42 mod 4 hai 2. Sabse garam count 3 hai. Trade-off: shards har machine ki rows chhoti karte hain aur bina key ki query ko har shard se puchwate hain.

Design us order mein bolo jise sunne wala check kar sake. Requirement ek sentence mein shuru karo: kya zaroor safal hona chahiye, aur kya wait kar sakta hai. Phir assumption awaaz se padho, unit ke saath. Ek second ki rate din ki ginti jaisa claim nahi hai. Program ka print agali sentence hai, aur pencil se wahan pahunchna chahiye. Agar print machines ki ginti hai, division aur upar round bolo. Agar lag hai, subtraction bolo. Agar remainder hai, modulus bolo. Agar product hai, har factor bolo. Diagram number ke baad aata hai taaki boxes result samjhayein. Ek box pe ungli rakho aur bolo woh kya rakhta hai. Ek arrow pe ungli rakho aur bolo woh kya le jaata hai. Phir trade-off ko nuksan ki tarah bolo: kya kharab hua kyunki kuch aur behtar hua. Cache tez hai aur purana ho sakta hai. Replica reads jodta hai aur lag kar sakta hai. Shard machine chhoti karta hai aur kuch queries ko har slice se puchwata hai. Yahin ruko. Vendor ka naam number ko zyada asal nahi banata. Agar sunne wala ek input badle, purani print ki hifazat se pehle dubara hisaab karo. Jo dubara nikaal sake usne chapter samjha. Jo 7, ya 75, ya 140, inputs ke bina yaad kare, assumption hilte hi chook jaayega. Jab file stand-in ho, concept-model ka label rakho. Jo loop paanch writes mana kare woh partitioned cluster nahi hai. Use cluster kehna mana karne se badi galti hai. Agle box pe jaane se pehle print ke saath unit likho, kyunki bina unit ke number adhoora rehta hai. Bolo yeh number machines ki ginti hai, seconds ki duration hai, ya bytes ka size hai, taaki do alag units kabhi ek saath na juden.

## Dry run

42 ko 4 se divide karo to 10 remainder 2. 2 print karo. Users mod 4: 1, 2, 3, 0, 1, 1. Shard 1 unmein se teen rakhta hai. 3 print karo. Print ko phir padho aur har digit ko is walk se milao, diagram pe bharosa karne se pehle.

## Common mistakes

- Bina shard key ke query karke yeh expect karna ki ek machine jawab degi.
- Aisi key use karna jo aaj ke saare signups ek shard pe daal de.
- Yeh maan lena ki hash hot keys hata deta hai. Mashhoor id phir bhi ek shard hai.
- Resharding ko muft rename samajhna. Rows ko hilna padta hai.

## Summary

- Shard rows ka ek slice hai apni machine pe.
- 4 shards ke saath user 42 index 2 print karta hai, kyunki 42 mod 4 hai 2.
- Chhe sample users sabse garam shard pe 3 keys ka dher lagate hain.
- Bina shard key ki query ko har shard se poochna padta hai.
- Lokpriya key hashing ke neeche bhi garam rehti hai. Resharding rows copy karta hai.

## Practice

1. ShardIndex kya print karta hai?

:::answer
2. User id 42 hai aur 4 shards hain. 42 mod 4 hai 2.
:::

2. HotShard kya print karta hai?

:::answer
3. Yahi sabse bada dher hai jab chhe users usi remainder se phailte hain.
:::

3. Shard ke baad kaun si query mehengi ho jaati hai?

:::answer
Jo query shard key na rakhe. Woh ek machine nahi chun sakti, isliye sab se poochti hai.
:::

## Interview Q&A

:::qa
Shard key kya decide karti hai?
---
Kaun si machine row rakhti hai. Jis lookup ke paas key ho woh ek shard pe jaati hai. Bina key ke lookup har shard pe jaati hai.
:::

:::qa
User 42 ka ghar shard 2 kyun hai?
---
Kyunki lesson remainder use karta hai. 42 ko 4 se divide karne pe 2 bachta hai. Alag function 42 ko kahin aur rakhega. Bolo aap kaun sa function matlab rakhte ho.
:::

:::qa
Hot shard kya hai?
---
Woh slice jo apne hisse se zyada leti hai. Sample ki sabse vyast slice 6 keys mein se 3 rakhti hai. Doosri machines kam kaam karti hain.
:::

:::qa
Kya hashing balance ki guarantee deta hai?
---
Woh sequential ids phailata hai. Woh ek bahut lokpriya id ko nahi baantta. Woh id phir bhi ek row ek shard pe hai.
:::

:::qa
Resharding mehenga kyun hai?
---
Rows ek machine se doosri pe jaati hain. Hilte waqt key do jagah ho sakti hai, aur reads ko pata hona chahiye kaun si jagah current hai.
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
