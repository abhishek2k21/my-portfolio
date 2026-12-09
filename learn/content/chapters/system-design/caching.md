---
title: "Caching"
slug: caching
section: system-design
description: "TTL 3 ticks wala menu 1 hit aur 3 misses print karta hai, aur invalidation phir 2 aur 2 print karta hai."
tags: ["cache","ttl","invalidation"]
code: java
---

## Why it matters

Database source hai. Wahi menu har sawal pe dubara nikalna dheema hai. Ek copy rakho to agla sawal dubara nahi nikalta. Copy ko delete ya expire na karo to user purana menu dekhta hai jab source badal chuka ho. Ghadi ek raasta hai. Seedha delete doosra raasta hai, jab source badle. Pehla program ghadi ginta hai. Doosra program delete ginta hai. Asli job mein yeh farq tab dikhta hai jab screen tez ho aur purana data dikhe.

## Definition

Cache ek chhoti tez copy hai us jawab ki jo aap abhi nikaal chuke ho, taaki agla sawal use dubara na nikale.

Hit copy return karta hai. Hit source ko nahi chhuta. Miss source padhta hai. Miss cache bharta hai. TTL woh ghadi hai jab tak copy fresh hai. Invalidation seedha delete hai jab source badle.

Pehla program key se us last tick tak ka map rakhta hai jab entry fresh hai. TTL 3 hai. Tick 1 pe menu missing hai. Woh miss hai. Expiry 4 banti hai. Tick 2 pe 2 ab bhi 4 ke andar hai. Woh hit hai. Tick 5 pe 5, 4 ke baad hai. Menu phir miss hota hai. Expiry 8 banti hai. Tick 5 pe fare pehli baar hai. Ek miss. Print 1 hit aur 3 misses hai.

Doosra program ghadi use nahi karta. Woh miss karta hai, hit karta hai, delete karta hai, phir miss, phir hit. Do hits aur do misses. Print 2 2 hai. Pehli value v1 hai. Delete ke baad value v2 hai.

Stampede ek hi key ke kai misses ek saath hain. Sab database padhte hain. Single-flight lock ya chhoti stale-while-revalidate policy aam damper hai. Program stampede nahi dikhata. Woh expiry aur delete dikhata hai.

Requirement yeh hai. Fresh menu ki dohrayi read database ko chhode. Badla hua menu hamesha na reh jaaye. Estimate TTL 3 ticks hai. Chaar lookups hain. Yeh kisi company ka traffic nahi hai.

## Example

Brute ka matlab pehla seedha tarika hai. Yahan brute har sawal pe database padhna hai. Aap ummeed rakhte ho ki source hamesha tez rahega. Woh ummeed load pe galat padti hai.

Better ka matlab usse behtar kadam hai, jo ab bhi ek kharabi chhodta hai. Better mein aap copy rakhte ho aur use kabhi delete nahi karte. Agla sawal tez hai. User purana menu dekhta hai jab source badal chuka ho.

Optimal ka matlab woh tarika hai jise aap lesson ke numbers se dubara nikaal sako. Optimal mein diagram hit aur miss alag dikhata hai. Ek program 1 3 print karta hai. Doosra program 2 2 print karta hai.

:::diagram
title: A hit never touches the database
caption: A hit never reaches the database. A miss reads the database and stores the result in the cache with a TTL.
lane: request | cache hit | return
lane: request | cache miss | database | fill cache
:::

Keys menu, menu, menu, fare hain. Ticks 1, 2, 5, 5 hain. TTL 3 hai.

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

CacheTtl ka hisaab tick aur expiry ka hai. Tick 1, menu missing hai. Miss. Expiry 1 plus 3 hai, yaani 4. Tick 2, menu, 2 ab bhi 4 se chhota ya barabar hai. Hit. Tick 5, menu, 5, 4 ke baad hai. Miss. Nayi expiry 5 plus 3 hai, yaani 8. Tick 5, fare, pehli baar. Miss. Hits 1. Misses 3. Print 1 3 hai.

CacheInvalidate ka hisaab delete ka hai. Pehli read menu missing paati hai. Miss. Store v1. Doosri read key dhoondhti hai. Hit. Phir remove. Teesri read missing paati hai. Miss. Store v2. Chauthi read key dhoondhti hai. Hit. Hits 2. Misses 2. Print 2 2 hai.

Diagram padho. Upar wali lane request se cache hit se return tak jaati hai. Database is lane mein nahi hai. Neeche wali lane request se cache miss se database se fill cache tak jaati hai. Hit source ko nahi chhuta. Miss source padhta hai aur copy bharta hai.

Trade-off yeh hai. Lamba TTL database reads bachata hai. Woh purana data deta hai. Invalidation tazaa hai. Woh writer se bharosemand signal maangta hai. Sirf speed bolo to design adhoora hai. Purane menu ka nuksan bhi bolo.

Design is order mein bolo. Requirement pehle. Dohraya fresh read database ko chhode. Badla hua menu reh na jaaye. Phir assumptions. TTL 3. Ticks 1, 2, 5, 5. Keys menu aur fare. Phir print. 1 3 ghadi ka hai. 2 2 delete ka hai. Phir diagram. Hit wali lane pe ungli rakho. Miss wali lane pe ungli rakho.

Agar sunne wala TTL 3 badal de, purana 1 3 mat bolo. Dubara ticks chalao. Jo 7, ya 75, ya 140, inputs ke bina yaad kare, assumption hilte hi chook jaayega. Jo dubara nikaal sake usne chapter samajh liya.

Print ke saath unit likho. 1 aur 3 hits aur misses ki ginti hai. Yeh milliseconds nahi hain. Yeh machines nahi hain. Do alag units mat jodo. Vendor ka naam number ko zyada asal nahi banata.

Agar file sirf ek chhota model ho, use concept-model ka label do. Jo loop paanch writes mana kare, woh partitioned cluster nahi hai. Yahan program cluster nahi chala raha. Woh 1 3 aur 2 2 print kar raha hai.

Ek aur kharabi yaad rakho. Kai requests ek hi key ek saath miss karein to sab database padhti hain. Isse stampede kehte hain. Unmein se ek ko cache bharna chahiye. Sabko nahi. Shared key bhi galat hai jab do users ka menu alag ho. Key mein woh hona chahiye jo value ko alag banata hai.

## Dry run

Tick 1, menu. Miss. 4 tak fresh. Tick 2, menu. 2, 4 ke andar hai. Hit. Tick 5, menu. 5, 4 ke baad hai. Miss. 8 tak fresh. Tick 5, fare. Miss. 1 3 print karo. Doosri file mein pehle miss aur v1 store karo. Phir hit. Phir delete. Phir miss aur v2 store karo. Phir hit. 2 2 print karo. Print ko phir padho. Har digit ko is walk se milao. Diagram tab dekho jab hit wali lane database ko na chhue.

## Common mistakes

- Hit ko yeh proof maan lena ki value database se milti hai. Woh copy se milti hai, TTL ya delete tak. Tick 2 wali hit source ko nahi chhuti.
- Yeh bhoolna ki ek expiry pe kai misses database pe stampede kar sakte hain. Sab ko padhne dena galat hai.
- Har user ke liye alag value ko ek shared key ke neeche cache karna. Do menu ek doosre ko overwrite karenge.
- Database row delete karke cache entry ko waise hi chhod dena. Agla read purani copy dega jab tak delete na ho.

## Summary

- Cache ek chhoti tez copy hai. Hit copy return karta hai. Miss source padhta hai aur cache bharta hai.
- TTL 3 ke saath chaar lookups 1 hit aur 3 misses print karte hain. Sirf tick 2 wali menu fresh hai.
- Invalidation key delete karti hai. Aagli read miss hai. Doosri file 2 2 print karti hai, v1 ke baad v2.
- Lamba TTL reads bachata hai aur purana data deta hai. Delete tazaa hai aur writer ka signal maangta hai.
- Stampede ek hi key ke kai misses ek hi pal mein hain. Unmein se ek copy bhare, sab database na padhein.

Agla chapter edge pe rakhi copy ko alag se dekhega. Yahan copy abhi isi process ke map mein hai.

## Practice

1. CacheTtl kya print karta hai?

:::answer
1 3. Sirf tick 2 wali menu lookup expiry 4 ke andar hai. Tick 1, tick 5 wali menu, aur tick 5 wali fare miss hoti hain. Teen misses aur ek hit.
:::

2. CacheInvalidate kya print karta hai?

:::answer
2 2. Do reads key dhoondhti hain, aur do reads use missing paati hain. Ek missing shuru mein hai. Ek missing delete ke baad hai. Values v1 phir v2 hain.
:::

3. Cache stampede kya hai?

:::answer
Kai requests ek hi key ek saath miss karti hain aur sab database padhti hain. Unmein se ek ko cache bharna chahiye, sabko nahi. Single-flight lock yahi damper hai.
:::

## Interview Q&A

:::qa
Tick 5 menu ko miss kyun karta hai?
---
Tick 1 pe store hui entry tick 4 tak fresh hai. TTL 3 hai, isliye 1 plus 3 hai 4. Tick 5 baad mein hai. Copy purani hai aur lookup miss gini jaati hai. Nayi expiry 8 banti hai, 5 plus 3.
:::

:::qa
Cache entry kaun delete kar sakta hai?
---
Woh writer jisne source badla, ya TTL. Jo reader sirf hit kare woh akela raasta nahi hona chahiye jo change jaane. CacheInvalidate remove ke baad agla read miss hota hai aur v2 store karta hai.
:::

:::qa
Ek shared key kya galat karti hai?
---
Do users jin ke menu alag hon ek doosre ko overwrite karenge. Key mein woh hona chahiye jo value ko alag banata hai. Sirf menu likhna kaafi nahi jab do logon ka menu alag ho. Alag key alag copy rakhti hai.
:::

:::qa
Kya cache database ki jagah hai?
---
Nahi. Database source rehta hai. Cache copy hai jise aap gira sakte ho. Girane ke baad agli read miss hoti hai aur phir bharti hai. Hit copy se aata hai, source se nahi, jab tak TTL ya delete na aaye.
:::

:::qa
Lambe TTL ka trade-off kya hai?
---
Kam database reads, aur lambi khidki jisme copy source se alag ho. TTL 3 is lesson ki ghadi hai. Use lamba karo to tick 5 wali miss hit ban sakti hai, aur purana menu reh jaata hai. Yeh lesson number assumption hai jise aap inputs se dubara nikaal sakte ho.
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
