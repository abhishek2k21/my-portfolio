---
title: "Rate limiting"
slug: rate-limiting
section: system-design
description: "Paanch tokens aur saat calls 5 allowed aur 2 rejected print karte hain. Leaky bucket 3 giraata hai aur 4 rakhta hai."
tags: ["rate-limit","token-bucket","leaky-bucket"]
code: java
---

## Why it matters

Ek client itni calls bhej sakta hai ki baaki sab bahar ho jaayein. Rate limit ginta hai aur overflow ko mana karta hai. Token bucket har allowed call pe ek token kharch karta hai aur bucket khaali hone pe call reject karta hai. Leaky bucket steady rate pe paani nikalta hai aur jo fit na ho use giraata hai. HTTP bahut saari requests ke liye 429 use karta hai. Lesson numbers jaan kar chhote hain taaki aap unhe dubara nikaal sako: 5 aur 7, phir capacity 4.

## Definition

TokenBucket 5 tokens se shuru hota hai. Saat calls paanch kharch karti hain aur do reject karti hain. Print 5 2 hai. Program refill nahi karta. Asli token bucket samay ke saath tokens jodta hai, burst tak. Yeh file sirf khaali bucket ka pal hai. LeakyBucket khaali shuru hota hai, capacity 4, har tick leak 1, arrivals 3, 3, 3. Pehla tick 3 leta hai, water 3 hai. Doosra tick 2 tak leak karta hai aur 3 mein se 2 leta hai, isliye 1 girta hai aur water 4 hai. Teesra tick 3 tak leak karta hai aur 3 mein se 1 leta hai, isliye 2 aur girte hain. Spilled 3 hai aur water 4 hai. Print 3 4 hai. 429 se mana karna client ko dheema hone ko kehta hai. Chhup kar drop limit chhupa deta hai.

Is course ke har design pe wahi char moves lagao. Requirements pehle: kaun call karta hai, kya zaroor safal hona chahiye, aur kya wait kar sakta hai. Estimate doosra hai, aur jo input definition nahi hai woh lesson assumption hai. Woh kisi company ka traffic nahi hai. Assumption ko multiply ke saath likho taaki padhne wala use badal kar hisaab phir chala sake. High-level design diagram hai. Ek box ek machine ya ek store hai. Ek arrow ek hop hai. Anonymous steps ka koi circle nahi hai. Deep dive woh program hai jo build chalati hai. Agar woh 7 print kare, lesson woh division hai jisne 7 banaya. Trade-off number ke baad wali sentence hai: bolo kya tez hua aur kya kharab hua. Cache tez hai aur purana ho sakta hai. Replica zyada reads serve karta hai aur lag kar sakta hai. Shard garam set chhota karta hai aur join mushkil karta hai. Agar aap nuksan ka naam na le sako, drawing adhoori hai.

## Example

Brute force ek bada box hai aur ummeed hai ki woh load sambhal lega. Better step kaam baantta hai aur phir bhi ek garam hissa, ek purani copy, ya ek retry chhod deta hai jo kaam do baar kare. Optimal step diagram aur program hai: shape ke liye boxes aur arrows, aur ek number jo aap lesson assumptions se dubara nikaal sako.

:::diagram
title: Two calls find an empty bucket
caption: This lesson bucket starts with 5 tokens and sees 7 calls. Five calls are allowed and two are rejected. A rejected call is the one that finds no token.
lane: calls 1 to 5 | token spent | allowed
lane: calls 6 and 7 | no token | rejected
:::

Bucket 5 tokens se shuru hota hai aur 7 calls dekhta hai. Har allowed call ek kharch karti hai.

```java TokenBucket.java run
public class TokenBucket {
    public static void main(String[] args) {
        // each allowed call spends one token; a call with zero tokens is rejected
        int tokens = 5;
        int requests = 7;
        int allowed = 0;
        int rejected = 0;
        for (int i = 0; i < requests; i++) {
            if (tokens > 0) {
                tokens--;
                allowed++;
            } else {
                rejected++;
            }
        }
        System.out.println(allowed + " " + rejected);
    }
}
```

**Expected output**

```output
5 2
```

Capacity 4 hai. Har tick 1 leak karta hai, phir 3, 3, aur 3 ke arrivals use bharne ki koshish karte hain.

```java LeakyBucket.java run
public class LeakyBucket {
    public static void main(String[] args) {
        // each tick leaks one unit, then new arrivals fill what room is left
        int capacity = 4;
        int water = 0;
        int leakPerTick = 1;
        int[] arrivals = {3, 3, 3};
        int spilled = 0;
        for (int arrival : arrivals) {
            water = Math.max(0, water - leakPerTick);
            int room = capacity - water;
            int take = Math.min(room, arrival);
            spilled += arrival - take;
            water += take;
        }
        System.out.println(spilled + " " + water);
    }
}
```

**Expected output**

```output
3 4
```

Requirements: ek client poori service na kha jaaye, aur mana dikhai de. Estimate: 5 tokens, 7 calls, capacity 4, leak 1, arrivals 3, 3, 3. High-level design: allowed calls token kharch karti hain, khaali calls reject hoti hain. Deep dive: 5 2, phir 3 4. Trade-off: sakht reject baaki sab ko bachata hai aur client ko 429 deta hai. Reject ki jagah queue overload ko tab tak chhupati hai jab tak line bahut badi na ho.

Design us order mein bolo jise sunne wala check kar sake. Requirement ek sentence mein shuru karo: kya zaroor safal hona chahiye, aur kya wait kar sakta hai. Phir assumption awaaz se padho, unit ke saath. Ek second ki rate din ki ginti jaisa claim nahi hai. Program ka print agali sentence hai, aur pencil se wahan pahunchna chahiye. Agar print machines ki ginti hai, division aur upar round bolo. Agar lag hai, subtraction bolo. Agar remainder hai, modulus bolo. Agar product hai, har factor bolo. Diagram number ke baad aata hai taaki boxes result samjhayein. Ek box pe ungli rakho aur bolo woh kya rakhta hai. Ek arrow pe ungli rakho aur bolo woh kya le jaata hai. Phir trade-off ko nuksan ki tarah bolo: kya kharab hua kyunki kuch aur behtar hua. Cache tez hai aur purana ho sakta hai. Replica reads jodta hai aur lag kar sakta hai. Shard machine chhoti karta hai aur kuch queries ko har slice se puchwata hai. Yahin ruko. Vendor ka naam number ko zyada asal nahi banata. Agar sunne wala ek input badle, purani print ki hifazat se pehle dubara hisaab karo. Jo dubara nikaal sake usne chapter samjha. Jo 7, ya 75, ya 140, inputs ke bina yaad kare, assumption hilte hi chook jaayega. Jab file stand-in ho, concept-model ka label rakho. Jo loop paanch writes mana kare woh partitioned cluster nahi hai. Use cluster kehna mana karne se badi galti hai. Agle box pe jaane se pehle print ke saath unit likho, kyunki bina unit ke number adhoora rehta hai. Bolo yeh number machines ki ginti hai, seconds ki duration hai, ya bytes ka size hai, taaki do alag units kabhi ek saath na juden.

## Dry run

Tokens 5, 4, 3, 2, 1, phir 0, phir 0. Allowed 5 hai. Rejected 2 hai. 5 2 print karo. Leaky: water 3, phir 4 aur 1 gira, phir 4 aur 2 aur gire. 3 4 print karo. Print ko phir padho aur har digit ko is walk se milao, diagram pe bharosa karne se pehle.

## Common mistakes

- Is token program ko aisa bucket maan lena jo refill kare. Woh sirf kharch karta hai.
- Extra call ko bina status ke drop karna. 429 client ko batata hai kya hua.
- Itna dhila limit ki ek client phir bhi baaki ko bheed de.
- Aise refill ka varnan karna jo program karta hi nahi. Yeh file sirf 5 tokens kharch karti hai.

## Summary

- Token bucket har allowed call pe ek token kharch karta hai aur khaali hone pe reject karta hai.
- Paanch tokens aur saat calls 5 allowed aur 2 rejected print karte hain.
- Leaky bucket tick pe leak karta hai aur jo fit na ho use giraata hai. Print 3 4 hai.
- 429 woh status hai jo client ko batata hai ki limit lagi.
- Yeh token program refill nahi karta. Production bucket samay ke saath tokens jodta hai.

## Practice

1. TokenBucket kya print karta hai?

:::answer
5 2. Paanch calls token kharch karti hain aur do bucket ko khaali paati hain.
:::

2. LeakyBucket kya print karta hai?

:::answer
3 4. Ticks ke dauran teen units girte hain, aur bucket 4 pe bhara khatam hota hai.
:::

3. Rejected HTTP call kaun sa status use kare?

:::answer
429, taaki client limit ko crash se alag pahchane. Giri hui connection yeh nahi kehti.
:::

## Interview Q&A

:::qa
Do buckets mein kya farak hai?
---
Token bucket bhejne ki ijaazat ginta hai. Leaky bucket yeh smooth karta hai ki paani kitni tez nikle aur baaki giraata hai. Prints 5 2 aur 3 4 hain.
:::

:::qa
Token program refill kyun nahi karta?
---
Taaki khaali pal saaf dikhe. Asli bucket samay ke saath tokens jodta hai, burst size tak. Production limiter batate waqt yeh bolo.
:::

:::qa
429 kyun?
---
Yeh HTTP status hai bahut saari requests ke liye. Client peeche hat sakta hai. 500 aapki bug jaisi dikhegi.
:::

:::qa
Agar limit per IP ho aur kai users ek address share karein to kya hota hai?
---
Woh ek bucket share karte hain aur ek doosre ko bheed dete hain. Limit ko us cheez ki key chahiye jise aap bacha rahe ho, jaise user id.
:::

:::qa
Reject ki jagah queue kab lagayenge?
---
Jab chhoti der theek ho aur mana theek na ho. Queue ka phir depth hota hai, aur rate-limit chapter ka reject queue chapter ka wait ban jata hai.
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
