---
title: "Rate limiting"
slug: rate-limiting
section: system-design
description: "Paanch tokens aur saat calls 5 allowed aur 2 rejected print karte hain. Leaky bucket 3 giraata hai aur 4 rakhta hai."
tags: ["rate-limit","token-bucket","leaky-bucket"]
code: java
---

## Why it matters

Ek caller itni requests bhej sakta hai ki baaki sab bahar ho jaayein. Rate limit ek cap hai ki ek caller time ki ek khidki mein kitni requests kar sake. Cap ke baad extra calls mana ho jaati hain. Token bucket har allowed call pe ek token kharch karta hai aur bucket khaali hone pe call reject karta hai. Leaky bucket kaam ko steady rate pe nikalta hai aur jo fit na ho use giraata hai. HTTP bahut saari requests ke liye 429 use karta hai. 500 service ke bug jaisa dikhega. Asli job mein public write endpoint ko cap chahiye taaki ek caller poori service na kha jaaye.

## Definition

Rate limit ek cap hai ki ek caller time ki ek khidki mein kitni requests kar sake. Window wahi samay ka tukda hai jise cap cover karta hai. Is lesson ka token program refill nahi karta, taaki aap woh pal dekh sako jab bucket khaali ho. Production token bucket samay ke saath tokens jodta hai, burst size tak. Asli limiter batate waqt woh refill bolo. Yeh file sirf kharch karti hai.

`TokenBucket` 5 tokens se shuru hota hai aur 7 calls dekhta hai. Paanch calls token kharch karti hain. Do bucket ko khaali paati hain. Print 5 2 hai. Token walk 5, 4, 3, 2, 1, phir 0, phir 0 hai. Allowed 5 hai. Rejected 2 hai.

`LeakyBucket` khaali shuru hota hai, capacity 4, har tick leak 1, arrivals 3, 3, aur 3. Pehla tick 3 leta hai, isliye water 3 hai. Doosra tick 2 tak leak karta hai aur 3 mein se 2 leta hai, isliye 1 girta hai aur water 4 hai. Teesra tick 3 tak leak karta hai aur 3 mein se 1 leta hai, isliye 2 aur girte hain. Spilled 3 hai aur water 4 hai. Print 3 4 hai.

429 se mana karna caller ko dheema hone ko kehta hai. Chhup kar drop limit chhupa deta hai. Yahan dubara nikalne wale prints 5 2 aur 3 4 hain. Yaad kiya hua 7, ya 75, ya 140, kisi aur input ka hai. Jo loop paanch writes mana kare woh chhota check hai. Woh in do buckets ki kamzor picture hai.

## Example

Brute ka matlab pehli seedhi koshish hai: badi service, aur ummeed ki ek caller shareef rahega. Better ka matlab yeh hai ki gino aur mana karo, aur ek kami reh jaati hai, jaise itna dhila limit ki caller phir bhi baaki ko bheed de, ya bina status ka drop. Optimal ka matlab diagram aur dono programs hain, aur ek aisa number jo aap dubara nikaal sako: 5 tokens aur 7 calls 5 2 print karte hain, aur leaky walk 3 4 print karti hai.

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

Design us order mein bolo jise sunne wala check kar sake. Requirement pehle aati hai. Ek caller poori service na kha jaaye, aur mana dikhai de. Estimate uske baad aata hai. 5 tokens. 7 calls. Capacity 4. Leak 1. Arrivals 3, 3, aur 3.

Diagram calls 1 se 5 ko token kharch karte dikhata hai, aur calls 6 aur 7 ko bina token. Deep dive program hai. `TokenBucket` 5 2 print karta hai. `LeakyBucket` 3 4 print karta hai. Agar sunne wala token count badle, 5 2 ki hifazat se pehle dubara hisaab karo.

Trade-off woh nuksan hai jo fayde ke saath aata hai. Sakht reject baaki sab ko bachata hai aur caller ko 429 deta hai. Reject ki jagah queue overload ko tab tak chhupati hai jab tak line bahut badi na ho. Sirf IP pe lagi limit kai callers ko ek bucket share karati hai jab woh ek address share karte hain. Yahin ruko.

## Dry run

Token bucket 5 se shuru karo. Call 1 use 4 kar deti hai. Call 2 use 3 kar deti hai. Call 3 use 2 kar deti hai. Call 4 use 1 kar deti hai. Call 5 use 0 kar deti hai. Calls 6 aur 7 ko 0 milta hai aur woh reject hoti hain. Allowed 5 hai. Rejected 2 hai. 5 2 print karo. Phir leaky bucket, capacity 4, water 0, leak 1. Khaali bucket pe arrival 3 mein se 3 leta hai, isliye water 3 hai aur spill 0 hai. Agla tick 2 tak leak karta hai, room 2 hai, arrival 3 mein se 2 leta hai aur 1 girata hai, aur water 4 hai. Aakhri tick 3 tak leak karta hai, room 1 hai, arrival 3 mein se 1 leta hai aur 2 girata hai. Spilled 1 plus 2 hai, jo 3 hai. Water 4 pe khatam hota hai. 3 4 print karo. Dono prints ko phir padho aur har digit ko is walk se milao, diagram pe bharosa karne se pehle.

## Common mistakes

- Is token program ko aisa bucket maan lena jo refill kare. Yeh 7 calls pe sirf 5 tokens kharch karta hai.
- Extra call ko bina status ke drop karna. 429 caller ko batata hai kya hua. 500 bug jaisa dikhega.
- Itna dhila limit ki ek caller phir bhi baaki ko bheed de.
- Aise refill ka varnan karna jo program karta hi nahi. Production bucket samay ke saath tokens jodta hai, burst tak.
- In prints pe yaad kiya hua 75 ya 140 bol dena. Yahan prints 5 2 aur 3 4 hain.

## Summary

- Rate limit ek cap hai ki ek caller time ki ek khidki mein kitni requests kar sake.
- Token bucket har allowed call pe ek token kharch karta hai. Paanch tokens aur saat calls 5 allowed aur 2 rejected print karte hain.
- Leaky bucket har tick 1 leak karta hai aur jo fit na ho use giraata hai. Capacity 4 aur arrivals 3, 3, 3 se print 3 4 hai.
- 429 woh status hai jo caller ko batata hai ki limit lagi. 500 service ke bug jaisa dikhega.
- Yeh token program refill nahi karta. Production bucket samay ke saath tokens jodta hai, burst tak.

Agla chapter us cap ki jagah hai: ek counter jo har machine share kare, ya har machine pe private counter.

## Practice

1. TokenBucket kya print karta hai?

:::answer
5 2. Paanch calls token kharch karti hain aur do bucket ko khaali paati hain. Walk 5, 4, 3, 2, 1, phir 0, phir 0 hai. Inputs 5 tokens aur 7 calls hain.
:::

2. LeakyBucket kya print karta hai?

:::answer
3 4. Ticks ke dauran teen units girte hain, aur bucket 4 pe bhara khatam hota hai. Capacity 4 hai, leak 1 hai, aur arrivals 3, 3, aur 3 hain.
:::

3. Rejected HTTP call kaun sa status use kare?

:::answer
429, taaki caller limit ko crash se alag pahchane. Giri hui connection yeh nahi kehti. 500 service ke bug jaisa dikhega. Token print 5 2 ginti hai, aur 429 woh status hai jo aap 2 rejected calls pe lagate ho.
:::

4. Agar limit per IP ho aur kai callers ek address share karein to kya hota hai?

:::answer
Woh ek bucket share karte hain aur ek doosre ko bheed dete hain. Limit ko us cheez ki key chahiye jise aap bacha rahe ho, jaise caller id. Lesson ke 5 tokens tab ek shared cap honge, aur 2 rejects unpe lagenge jo bucket khaali hone ke baad aayein.
:::

## Interview Q&A

:::qa
Do buckets mein kya farak hai?
---
Rate limit ek cap hai ki ek caller time ki ek khidki mein kitni requests kar sake. Token bucket bhejne ki ijaazat ginta hai: 5 tokens aur 7 calls 5 allowed aur 2 rejected print karte hain. Leaky bucket yeh smooth karta hai ki paani kitni tez nikle aur baaki giraata hai. Capacity 4, leak 1, aur arrivals 3, 3, 3 se print 3 4 hai. Token file refill nahi karti. Production token bucket samay ke saath tokens jodta hai, burst tak.
:::

:::qa
Token program refill kyun nahi karta?
---
Taaki khaali pal saaf dikhe. Walk 5, 4, 3, 2, 1, phir 0, phir 0 jaati hai, aur print 5 2 hai. Asli bucket samay ke saath tokens jodta hai, burst size tak, yahi rate limit ki definition wali time ki khidki hai. Production limiter batate waqt woh refill bolo. Yeh file sirf diye gaye 5 tokens kharch karti hai.
:::

:::qa
429 kyun?
---
Yeh HTTP status hai bahut saari requests ke liye. Caller peeche hat sakta hai. 500 service ke bug jaisa dikhega. Chhup kar drop limit chhupa deta hai. Is lesson mein 7 mein se 2 rejected calls woh hain jinpe 429 hona chahiye. 5 allowed calls ne token kharch kiya aur unhe woh status nahi chahiye.
:::

:::qa
Agar limit per IP ho aur kai callers ek address share karein to kya hota hai?
---
Woh ek bucket share karte hain aur ek doosre ko bheed dete hain. Limit ko us cheez ki key chahiye jise aap bacha rahe ho, jaise caller id. Agar shared bucket 5 tokens se shuru ho, to un callers ki pehli 5 calls allowed hain aur bucket khaali hone ke baad agli calls 2 jaisi rejects hain. Leaky print 3 4 doosra bucket hai aur key ka alag sawal hai.
:::

:::qa
Reject ki jagah queue kab lagayenge?
---
Jab chhoti der theek ho aur mana theek na ho. Queue ka phir depth hota hai, aur rate-limit chapter ka reject wait ban jaata hai. Queue overload ko tab tak chhupa sakti hai jab tak line bahut badi na ho. Sakht reject baaki sab ko bachata hai aur 429 lautata hai. Is lesson ka token program 7 calls mein se 2 reject karta hai. Woh unhe queue mein nahi daalta.
:::

:::qa
Agar koi in buckets ke liye 75 ya 140 bole to kya kaho?
---
Inputs poochho. Yeh lesson 5 tokens aur 7 calls ke liye 5 2 print karta hai, aur capacity 4 with arrivals 3, 3, aur 3 ke liye 3 4. Yaad kiya hua 7, ya 75, ya 140, kisi aur assumption ka hai. Yahan 7 call count hai, koi azaad print nahi. Jo loop paanch writes mana kare woh chhota check hai, aur yeh in buckets ki kamzor picture hai. 5 se, 7 se, aur leaky ticks se dubara hisaab karo.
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
