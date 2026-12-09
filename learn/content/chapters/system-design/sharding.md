---
title: "Sharding"
slug: sharding
section: system-design
description: "4 shards pe user 42 shard 2 pe girta hai. In keys mein sabse garam ke paas 3 hain."
tags: ["shard","shard-key","hot-shard"]
code: java
---

## Why it matters

Ek database aakhir mein utni rows rakh leta hai jitni ek machine nahi chahti. Sharding ka matlab yeh hai ki rows ko ek key se machines pe baanta jaaye. Har slice ek shard hai, apni machine pe. Shard key slice chunti hai. Jo key har mashhoor id ko same slice pe bheje woh hot shard banati hai, aur doosri machines kam kaam ke saath baithti hain. Jo query shard key na rakhe use har shard se poochna padta hai. Yahi split ki keemat hai. Asli job mein user id se lookup ek machine chhu sakti hai, aur jis report mein user id na ho use sab se poochna padta hai.

## Definition

Sharding rows ko ek key se machines pe baantna hai. Woh key shard key hai. Is lesson mein key user id hai, aur split remainder use karta hai.

`ShardIndex` 42 modulo 4 print karta hai, jo 2 hai. User 42 shard 2 pe rehta hai. 42 ko 4 se divide karo to 10 banta hai, aur remainder 2 hai. `HotShard` users 1, 2, 3, 4, 5, aur 9 ko usi remainder se bhejta hai. Counts barabar nahi hain. Remainders 1, 2, 3, 0, 1, 1 hain. Shard 1 un chhe keys mein se teen rakhta hai, aur program 3 print karta hai.

Hash key sequential ids ko range se behtar phailati hai, aur hash phir bhi hot shard banata hai jab ek key bahut lokpriya ho. Baad mein shards hilana rows copy karna hai, aur ek khidki hai jisme key do machines pe ho sakti hai. Program kuch nahi hilata. Woh index aur dher dikhata hai.

Yahan dubara nikalne wale prints 2 aur 3 hain. Yaad kiya hua 7, ya 75, ya 140, kisi aur input ka hai. Jo loop paanch writes mana kare woh chhota check hai. Woh in char shards ki kamzor picture hai.

## Example

Brute ka matlab pehli seedhi koshish hai: ek bada database, aur ummeed ki woh har row rakhega. Better ka matlab yeh hai ki rows baant do, aur ek kami reh jaati hai, jaise ek hot shard ya aisi query jo har machine se pooche. Optimal ka matlab diagram aur dono programs hain, aur ek aisa number jo aap dubara nikaal sako: 42 modulo 4 se 2 banta hai, aur in chhe keys mein sabse vyast ke paas 3 hain.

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

Design us order mein bolo jise sunne wala check kar sake. Requirement pehle aati hai. Har row ek slice pe rahe, aur user id se lookup ek machine ko chhue. Bina key ki query wait kar sakti hai, kyunki use har shard se poochna padta hai. Estimate uske baad aata hai. 4 shards. User 42. Chhe sample users: 1, 2, 3, 4, 5, aur 9.

Diagram id 1 ko ek shard pe dikhata hai aur id 2 ko doosri pe. Dono ki query dono se poochti hai. Is remainder mein 1 modulo 4 se 1 banta hai aur 2 modulo 4 se 2, isliye woh shard share nahi karte.

Deep dive program hai. `ShardIndex` 2 print karta hai, kyunki 42 ko 4 se divide karne pe 10 remainder 2 banta hai. `HotShard` 3 print karta hai. Chhe remainders chalo: 1, 2, 3, 0, 1, 1. Shard 0 pe ek key hai, shard 1 pe teen, shard 2 pe ek, aur shard 3 pe ek. Max 3 hai. Agar sunne wala shard count badle, dono prints dubara nikaalo.

Trade-off woh nuksan hai jo fayde ke saath aata hai. Shards har machine ki rows chhoti karte hain. Bina shard key ki query ko har shard se poochna padta hai. Lokpriya id hash ke neeche bhi ek shard pe rehti hai. Resharding rows copy karta hai. Yahin ruko. Vendor ka naam 2 ya 3 ko zyada asal nahi banata.

## Dry run

42 ko 4 se divide karo. 4 guna 10 se 40 banta hai, isliye quotient 10 hai aur remainder 2 hai. 2 print karo. Woh 2 user 42 ka shard index hai jab 4 shards hon. Phir users 1, 2, 3, 4, 5, aur 9 ko modulo 4 lo. Remainders 1, 2, 3, 0, 1, aur 1 hain. Shard 0 user 4 leta hai. Shard 1 users 1, 5, aur 9 leta hai, isliye uska count 3 hai. Shard 2 user 2 leta hai. Shard 3 user 3 leta hai. Sabse bada dher 3 hai. 3 print karo. Dono prints ko phir padho aur har digit ko is walk se milao, diagram pe bharosa karne se pehle.

## Common mistakes

- Bina shard key ke query karke yeh expect karna ki ek machine jawab degi.
- Aisi key use karna jo aaj ke saare signups ek shard pe daal de.
- Yeh maan lena ki hash hot keys hata deta hai. Mashhoor id phir bhi ek row ek shard pe hai.
- Resharding ko muft rename samajhna. Rows ko hilna padta hai, aur hilte waqt key do machines pe ho sakti hai.
- 7, ya 75, ya 140, yaad karke user 42 pe wahi print bol dena.

## Summary

- Sharding rows ko ek key se machines pe baantta hai. Har shard apni machine pe ek slice hai.
- 4 shards ke saath user 42 index 2 print karta hai, kyunki 42 ko 4 se divide karne pe 10 remainder 2 banta hai.
- Chhe sample users, 1, 2, 3, 4, 5, aur 9, sabse garam shard pe 3 keys ka dher lagate hain.
- Bina shard key ki query ko har shard se poochna padta hai. Is split mein id 1 aur id 2 shard share nahi karte.
- Lokpriya key hashing ke neeche bhi garam rehti hai. Resharding rows copy karta hai. Yahan prints 2 aur 3 hain, yaad kiya hua 75 ya 140 nahi.

Agla chapter consistent hashing hai: ek tareeka yeh chunne ka ki kaun si machine key rakhe, taaki ek machine jodne pe sirf chhota hissa hile.

## Practice

1. ShardIndex kya print karta hai?

:::answer
2. User id 42 hai aur 4 shards hain. 42 ko 4 se divide karne pe 10 remainder 2 banta hai, isliye 42 modulo 4 se 2 banta hai.
:::

2. HotShard kya print karta hai?

:::answer
3. Yahi sabse bada dher hai jab users 1, 2, 3, 4, 5, aur 9 remainder se phailte hain. Remainders 1, 2, 3, 0, 1, 1 hain, aur shard 1 unmein se teen rakhta hai.
:::

3. Shard ke baad kaun si query mehengi ho jaati hai?

:::answer
Jo query shard key na rakhe. Woh ek machine nahi chun sakti, isliye saare 4 shards se poochti hai. Jis lookup ke paas user 42 ho woh seedha shard 2 pe ja sakti hai.
:::

4. 4 shards pe id 1 aur id 2 kahan girte hain?

:::answer
Id 1 remainder 1 pe girta hai. Id 2 remainder 2 pe girta hai. Woh shard share nahi karte, isliye dono ki query dono machines se poochti hai. Sabse garam count 3 is joori se alag print hai.
:::

## Interview Q&A

:::qa
Shard key kya decide karti hai?
---
Shard key decide karti hai ki kaun si machine row rakhti hai. Sharding rows ko usi key se machines pe baantta hai. Jis lookup ke paas key ho woh ek shard pe jaati hai. Bina key ke lookup har shard pe jaati hai. Is lesson mein key user id hai, 4 shards hain, aur user 42 index 2 print karta hai.
:::

:::qa
User 42 ka ghar shard 2 kyun hai?
---
Kyunki lesson remainder use karta hai. 42 ko 4 se divide karne pe 10 banta hai, aur remainder 2 hai, isliye 42 modulo 4 se 2 banta hai. Alag function 42 ko kahin aur rakhega. Bolo aap kaun sa function matlab rakhte ho. Chhe sample users alag walk hain, aur unka sabse vyast shard 3 keys rakhta hai.
:::

:::qa
Hot shard kya hai?
---
Woh slice jo apne hisse se zyada leti hai. Sample ki sabse vyast slice 6 keys mein se 3 rakhti hai. Users 1, 5, aur 9 sab remainder 1 chhodte hain, isliye shard 1 un teen ko rakhta hai. Doosri machines kam kaam karti hain: remainder 0, 2, aur 3 har ek chhe mein se ek rakhta hai. Mashhoor id hash ke baad bhi ek shard pe rehti hai.
:::

:::qa
Kya hashing balance ki guarantee deta hai?
---
Yeh sequential ids ko range se behtar phailata hai. Yeh ek bahut lokpriya id ko nahi baantta. Woh id phir bhi ek row ek shard pe hai. Is lesson mein remainder pehle se uneven dher chhodta hai: users 1, 2, 3, 4, 5, aur 9 mein se 3 keys ek shard pe. Balance counts pe naapte hain, aur program max print karta hai, jo 3 hai.
:::

:::qa
Resharding mehenga kyun hai?
---
Rows ek machine se doosri pe jaati hain. Hilte waqt key do jagah ho sakti hai, aur reads ko pata hona chahiye kaun si jagah current hai. Program rows nahi hilata. Yeh sirf user 42 ke liye 2 print karta hai aur sabse vyast sample shard ke liye 3. Shard count 4 se badlo to dono numbers dubara nikaalo.
:::

:::qa
Agar koi user 42 ke liye 75 ya 140 bole to kya kaho?
---
Inputs poochho. Yeh lesson 2 print karta hai kyunki 42 modulo 4 se 2 banta hai, aur 3 print karta hai kyunki wahi chhe users mein sabse bada dher hai. Yaad kiya hua 7, ya 75, ya 140, kisi aur assumption ka hai. Jo loop paanch writes mana kare woh chhota check hai, aur yeh in 4 shards ki kamzor picture hai. 42 se, 4 se, aur users 1, 2, 3, 4, 5, aur 9 se dubara hisaab karo.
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
