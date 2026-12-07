---
title: "Caching"
slug: caching
section: system-design
description: "TTL 3 ticks wala menu 1 hit aur 3 misses print karta hai. Invalidation phir 2 aur 2 print karta hai."
tags: ["cache","ttl","invalidation"]
code: java
---

## Why it matters

Database source hai. Cache chhoti tez copy hai jiski expiry hai. Hit copy return karta hai aur source ko nahi chhuta. Miss source padhta hai aur cache bharta hai. Agar aap copy ko delete ya expire na karo, user kal ka menu dekhta hai jab kitchen badal chuka ho. TTL ghadi hai. Invalidation seedha delete hai jab source badle. Yeh chapter dono ginta hai.

## Definition

CacheTtl key se us last tick tak ka map hai jab entry fresh hai. TTL 3 hai. Tick 1 pe menu missing hai, isliye miss hai aur expiry 4 banti hai. Tick 2 pe 2 ab bhi 4 ke andar hai, isliye hit hai. Tick 5 pe 5, 4 ke baad hai, isliye menu phir miss hota hai aur expiry 8 banti hai. Tick 5 pe fare pehli baar hai, ek miss. Print 1 hit aur 3 misses hai. CacheInvalidate ghadi use nahi karta. Woh miss, hit, delete, miss, aur hit karta hai. Do hits aur do misses. Stampede ek hi key ke kai misses ek saath hain, sab database padhte hue. Single-flight lock ya chhoti stale-while-revalidate policy aam damper hai. Program stampede nahi dikhata. Woh expiry aur delete dikhata hai.

Is course ke har design pe wahi char moves lagao. Requirements pehle: kaun call karta hai, kya zaroor safal hona chahiye, aur kya wait kar sakta hai. Estimate doosra hai, aur jo input definition nahi hai woh lesson assumption hai. Woh kisi company ka traffic nahi hai. Assumption ko multiply ke saath likho taaki padhne wala use badal kar hisaab phir chala sake. High-level design diagram hai. Ek box ek machine ya ek store hai. Ek arrow ek hop hai. Anonymous steps ka koi circle nahi hai. Deep dive woh program hai jo build chalati hai. Agar woh 7 print kare, lesson woh division hai jisne 7 banaya. Trade-off number ke baad wali sentence hai: bolo kya tez hua aur kya kharab hua. Cache tez hai aur purana ho sakta hai. Replica zyada reads serve karta hai aur lag kar sakta hai. Shard garam set chhota karta hai aur join mushkil karta hai. Agar aap nuksan ka naam na le sako, drawing adhoori hai.

## Example

Brute force ek bada box hai aur ummeed hai ki woh load sambhal lega. Better step kaam baantta hai aur phir bhi ek garam hissa, ek purani copy, ya ek retry chhod deta hai jo kaam do baar kare. Optimal step diagram aur program hai: shape ke liye boxes aur arrows, aur ek number jo aap lesson assumptions se dubara nikaal sako.

:::diagram
title: A hit never touches the database
caption: A hit never reaches the database. A miss reads the database and stores the result in the cache with a TTL.
lane: request | cache hit | return
lane: request | cache miss | database | fill cache
:::

Keys aur ticks menu, menu, menu, fare hain, times 1, 2, 5, 5. TTL 3 hai.

```java CacheTtl.java run
public class CacheTtl {
    public static void main(String[] args) {
        // TTL is the tick when a stored menu stops being fresh
        java.util.HashMap<String, Integer> expiry = new java.util.HashMap<String, Integer>();
        int hits = 0;
        int misses = 0;
        String[] keys = {"menu", "menu", "menu", "fare"};
        int[] ticks = {1, 2, 5, 5};
        int ttl = 3;
        for (int i = 0; i < keys.length; i++) {
            Integer exp = expiry.get(keys[i]);
            if (exp != null && ticks[i] <= exp) {
                hits++;
            } else {
                misses++;
                expiry.put(keys[i], ticks[i] + ttl);
            }
        }
        System.out.println(hits + " " + misses);
    }
}
```

**Expected output**

```output
1 3
```

Map menu rakhta hai, ek hit deta hai, key delete karta hai, aur use phir se rakhta hai.

```java CacheInvalidate.java run
public class CacheInvalidate {
    public static void main(String[] args) {
        // invalidation deletes the entry so the next read misses
        java.util.HashMap<String, String> cache = new java.util.HashMap<String, String>();
        int hits = 0;
        int misses = 0;
        if (!cache.containsKey("menu")) { misses++; cache.put("menu", "v1"); }
        if (cache.containsKey("menu")) hits++; else { misses++; cache.put("menu", "v1"); }
        cache.remove("menu");
        if (!cache.containsKey("menu")) { misses++; cache.put("menu", "v2"); }
        if (cache.containsKey("menu")) hits++; else misses++;
        System.out.println(hits + " " + misses);
    }
}
```

**Expected output**

```output
2 2
```

Requirements: fresh menu ki dohrayi read database ko chhode, aur badla hua menu hamesha na reh jaaye. Estimate: 3 ticks ka TTL, chaar lookups. High-level design: request, cache, miss pe database. Deep dive: ek hit, teen misses, phir delete ke baad do aur do. Trade-off: lamba TTL database reads bachata hai aur purana data deta hai. Invalidation tazaa hai aur writer se bharosemand signal maangta hai.

Design us order mein bolo jise sunne wala check kar sake. Requirement ek sentence mein shuru karo: kya zaroor safal hona chahiye, aur kya wait kar sakta hai. Phir assumption awaaz se padho, unit ke saath. Ek second ki rate din ki ginti jaisa claim nahi hai. Program ka print agali sentence hai, aur pencil se wahan pahunchna chahiye. Agar print machines ki ginti hai, division aur upar round bolo. Agar lag hai, subtraction bolo. Agar remainder hai, modulus bolo. Agar product hai, har factor bolo. Diagram number ke baad aata hai taaki boxes result samjhayein. Ek box pe ungli rakho aur bolo woh kya rakhta hai. Ek arrow pe ungli rakho aur bolo woh kya le jaata hai. Phir trade-off ko nuksan ki tarah bolo: kya kharab hua kyunki kuch aur behtar hua. Cache tez hai aur purana ho sakta hai. Replica reads jodta hai aur lag kar sakta hai. Shard machine chhoti karta hai aur kuch queries ko har slice se puchwata hai. Yahin ruko. Vendor ka naam number ko zyada asal nahi banata. Agar sunne wala ek input badle, purani print ki hifazat se pehle dubara hisaab karo. Jo dubara nikaal sake usne chapter samjha. Jo 7, ya 75, ya 140, inputs ke bina yaad kare, assumption hilte hi chook jaayega. Jab file stand-in ho, concept-model ka label rakho. Jo loop paanch writes mana kare woh partitioned cluster nahi hai. Use cluster kehna mana karne se badi galti hai. Agle box pe jaane se pehle print ke saath unit likho, kyunki bina unit ke number adhoora rehta hai. Bolo yeh number machines ki ginti hai, seconds ki duration hai, ya bytes ka size hai, taaki do alag units kabhi ek saath na juden.

## Dry run

Tick 1 menu: miss, 4 tak fresh. Tick 2 menu: hit. Tick 5 menu: miss, 8 tak fresh. Tick 5 fare: miss. 1 3 print karo. Doosri file: miss aur store, hit, delete, miss aur store, hit. 2 2 print karo. Print ko phir padho aur har digit ko is walk se milao, diagram pe bharosa karne se pehle.

## Common mistakes

- Hit ko yeh proof maan lena ki value database se milti hai. Woh copy se milti hai, TTL ya delete tak.
- Yeh bhoolna ki ek expiry pe kai misses database pe stampede kar sakte hain.
- Har user ke liye alag value ko ek shared key ke neeche cache karna.
- Database row delete karke cache entry ko waise hi chhod dena.

## Summary

- Hit copy return karta hai. Miss source padhta hai aur cache bharta hai.
- TTL 3 ke saath chaar lookups 1 hit aur 3 misses print karte hain.
- Invalidation key delete karti hai. Aagli read miss hai. File 2 2 print karti hai.
- Lamba TTL reads bachata hai aur purana data deta hai.
- Stampede ek hi key ke kai misses ek hi pal mein hain.

## Practice

1. CacheTtl kya print karta hai?

:::answer
1 3. Sirf tick 2 wali menu lookup expiry ke andar hai. Baaki teen lookups miss hoti hain.
:::

2. CacheInvalidate kya print karta hai?

:::answer
2 2. Do reads key dhoondhti hain, aur do reads use missing paati hain, unmein se ek delete ke baad.
:::

3. Cache stampede kya hai?

:::answer
Kai requests ek hi key ek saath miss karti hain aur sab database padhti hain. Unmein se ek ko cache bharna chahiye, sabko nahi.
:::

## Interview Q&A

:::qa
Tick 5 menu ko miss kyun karta hai?
---
Tick 1 pe store hui entry tick 4 tak fresh hai. Tick 5 baad mein hai, isliye copy purani hai aur lookup miss gini jaati hai.
:::

:::qa
Cache entry kaun delete kar sakta hai?
---
Woh writer jisne source badla, ya TTL. Jo reader sirf hit kare woh akela raasta nahi hona chahiye jo change jaane.
:::

:::qa
Ek shared key kya galat karti hai?
---
Do users jin ke menu alag hon ek doosre ko overwrite karenge. Key mein woh hona chahiye jo value ko alag banata hai.
:::

:::qa
Kya cache database ki jagah hai?
---
Nahi. Database source rehta hai. Cache copy hai jise aap gira sakte ho. Girane ke baad agali read miss hoti hai aur phir bharti hai.
:::

:::qa
Lambe TTL ka trade-off kya hai?
---
Kam database reads, aur lambi khidki jisme copy source se alag ho. Yeh lesson number assumption hai jise aap inputs se dubara nikaal sakte ho.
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
