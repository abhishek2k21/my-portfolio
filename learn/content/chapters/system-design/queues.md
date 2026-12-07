---
title: "Queues"
slug: queues
section: system-design
description: "Sabse gehra lesson queue 3 rakhta hai. 25 ek second pe 300 ka backlog 12 seconds mein khatam hota hai."
tags: ["queue","backlog","drain"]
code: java
---

## Why it matters

Jo producer dheeme consumer ka wait kare woh user ko bhi wait karwata hai. Queue producer ko tab khatam hone deti hai jab message store ho, aur consumer baad mein kaam karta hai. Queue lambi hoti hai jab arrivals completions se aage hon. Depth woh lambai hai. Drain time depth ko usse divide karta hai jitni consumer har second khatam karta hai. Queue kaam ko tez nahi karti. Woh wait ko request se line pe le jaati hai.

## Definition

QueueDepth 1 se enqueue karta hai aur -1 se dequeue. Sequence 1, 1, 1, -1, 1, -1 size 3 tak jaati hai aur usse upar nahi. Print 3 hai. DrainTime 300 ka lesson backlog aur ek second mein 25 completions leta hai. 300 / 25 bilkul 12 hai, aur ceiling division phir bhi 12 print karti hai. Jo consumer same message do baar dekh sake, jo at-least-once delivery allow karti hai, use idempotent hona chahiye warna woh kaam do baar karega. Queue chapter card charge nahi karta. Idempotency chapter karta hai. Poison message jo hamesha fail ho use retries ke baad ek jagah chahiye, warna woh line rok deta hai.

Is course ke har design pe wahi char moves lagao. Requirements pehle: kaun call karta hai, kya zaroor safal hona chahiye, aur kya wait kar sakta hai. Estimate doosra hai, aur jo input definition nahi hai woh lesson assumption hai. Woh kisi company ka traffic nahi hai. Assumption ko multiply ke saath likho taaki padhne wala use badal kar hisaab phir chala sake. High-level design diagram hai. Ek box ek machine ya ek store hai. Ek arrow ek hop hai. Anonymous steps ka koi circle nahi hai. Deep dive woh program hai jo build chalati hai. Agar woh 7 print kare, lesson woh division hai jisne 7 banaya. Trade-off number ke baad wali sentence hai: bolo kya tez hua aur kya kharab hua. Cache tez hai aur purana ho sakta hai. Replica zyada reads serve karta hai aur lag kar sakta hai. Shard garam set chhota karta hai aur join mushkil karta hai. Agar aap nuksan ka naam na le sako, drawing adhoori hai.

## Example

Brute force ek bada box hai aur ummeed hai ki woh load sambhal lega. Better step kaam baantta hai aur phir bhi ek garam hissa, ek purani copy, ya ek retry chhod deta hai jo kaam do baar kare. Optimal step diagram aur program hai: shape ke liye boxes aur arrows, aur ek number jo aap lesson assumptions se dubara nikaal sako.

:::diagram
title: The producer finishes at the queue
caption: The producer finishes when the queue accepts the message. The consumer works later. A slow consumer makes the queue longer. In this picture it does not slow the producer's HTTP response.
lane: producer | queue | consumer
:::

Events enqueue, enqueue, enqueue, dequeue, enqueue, dequeue hain. Print sabse gehra size hai.

```java QueueDepth.java run
public class QueueDepth {
    public static void main(String[] args) {
        // 1 enqueues a job, -1 dequeues one, and we keep the deepest size
        java.util.ArrayDeque<Integer> queue = new java.util.ArrayDeque<Integer>();
        int[] events = {1, 1, 1, -1, 1, -1};
        int max = 0;
        for (int event : events) {
            if (event == 1) queue.add(event);
            else if (!queue.isEmpty()) queue.removeFirst();
            if (queue.size() > max) max = queue.size();
        }
        System.out.println(max);
    }
}
```

**Expected output**

```output
3
```

300 jobs wait karti hain. 25 har second khatam hoti hain. Print drain ke seconds hain, upar round karke.

```java DrainTime.java run
public class DrainTime {
    public static void main(String[] args) {
        // lesson assumption: 300 jobs wait and 25 finish each second
        int depth = 300;
        int perSecond = 25;
        int seconds = (depth + perSecond - 1) / perSecond;
        System.out.println(seconds);
    }
}
```

**Expected output**

```output
12
```

Requirements: HTTP call tab return ho jab kaam accept ho, jab woh khatam ho tab nahi. Estimate: sample events, phir 300 jobs aur ek second mein 25. High-level design: producer, queue, consumer. Deep dive: max depth 3, drain 12 seconds. Trade-off: producer tez hai aur user result tab tak na dekhe jab tak consumer na chale. Line bina bound ke badh sakti hai agar arrivals aage rahein.

Design us order mein bolo jise sunne wala check kar sake. Requirement ek sentence mein shuru karo: kya zaroor safal hona chahiye, aur kya wait kar sakta hai. Phir assumption awaaz se padho, unit ke saath. Ek second ki rate din ki ginti jaisa claim nahi hai. Program ka print agali sentence hai, aur pencil se wahan pahunchna chahiye. Agar print machines ki ginti hai, division aur upar round bolo. Agar lag hai, subtraction bolo. Agar remainder hai, modulus bolo. Agar product hai, har factor bolo. Diagram number ke baad aata hai taaki boxes result samjhayein. Ek box pe ungli rakho aur bolo woh kya rakhta hai. Ek arrow pe ungli rakho aur bolo woh kya le jaata hai. Phir trade-off ko nuksan ki tarah bolo: kya kharab hua kyunki kuch aur behtar hua. Cache tez hai aur purana ho sakta hai. Replica reads jodta hai aur lag kar sakta hai. Shard machine chhoti karta hai aur kuch queries ko har slice se puchwata hai. Yahin ruko. Vendor ka naam number ko zyada asal nahi banata. Agar sunne wala ek input badle, purani print ki hifazat se pehle dubara hisaab karo. Jo dubara nikaal sake usne chapter samjha. Jo 7, ya 75, ya 140, inputs ke bina yaad kare, assumption hilte hi chook jaayega. Jab file stand-in ho, concept-model ka label rakho. Jo loop paanch writes mana kare woh partitioned cluster nahi hai. Use cluster kehna mana karne se badi galti hai. Agle box pe jaane se pehle print ke saath unit likho, kyunki bina unit ke number adhoora rehta hai. Bolo yeh number machines ki ginti hai, seconds ki duration hai, ya bytes ka size hai, taaki do alag units kabhi ek saath na juden.

## Dry run

Teen baar enqueue: size 1, 2, 3. Dequeue: size 2. Enqueue: size 3. Dequeue: size 2. Sabse gehra 3 tha. 3 print karo. Phir 300 ko 25 se divide 12 hai. 12 print karo. Print ko phir padho aur har digit ko is walk se milao, diagram pe bharosa karne se pehle.

## Common mistakes

- User ko kehna ki kaam khatam hai jab sirf queue ne use accept kiya.
- Us consumer ko ignore karna jo message do baar dekhe.
- Poison message ko line ke sir pe hamesha chhod dena.
- Yeh expect karna ki queue throughput badhayegi. Woh overflow store karti hai.

## Summary

- Queue producer ko consumer ke kaam se pehle khatam hone deti hai.
- Sample events depth 3 tak jaate hain aur 3 print karte hain.
- 25 ek second pe 300 jobs 12 seconds mein drain hoti hain.
- At-least-once delivery kaam do baar chala sakti hai jab tak consumer idempotent na ho.
- Queue wait ko hilati hai. Woh khud zyada jobs ek second mein khatam nahi karti.

## Practice

1. QueueDepth kya print karta hai?

:::answer
3. Yahi sabse bada size hai jab chhe events chalte hain.
:::

2. DrainTime kya print karta hai?

:::answer
12. 300 ko 25 se divide is lesson mein 12 seconds hai.
:::

3. Consumer ko dohraya message kyun sehna chahiye?

:::answer
At-least-once delivery wahi message phir de sakti hai. Doosra run side effect do baar nahi kare.
:::

## Interview Q&A

:::qa
Producer kis ka wait karta hai?
---
Queue ke message accept karne ka, consumer ke job khatam karne ka nahi. Isliye HTTP call jaldi return ho sakti hai.
:::

:::qa
12 seconds kaise aate hain?
---
300 jobs ko 25 jobs ek second se divide. Numbers lesson assumptions hain. Dheema consumer 12 ko badal deta hai.
:::

:::qa
Poison message kya hai?
---
Jo har baar fail ho. Retries use wapas rakhte hain. Bina dead-letter jagah ke woh sir pe baithta hai aur peeche sabko rokta hai.
:::

:::qa
At-least-once ka matlab kya hai?
---
Consumer message ek se zyada baar dekh sakta hai. Iska matlab yeh nahi ki card ek se zyada baar charge ho. Isliye baad wala chapter idempotency key rakhta hai.
:::

:::qa
Kya queue hamesha badh sakti hai?
---
Haan, agar arrivals drain rate se upar rahein. Depth signal hai consumers jodne ka ya producer dheema karne ka, ignore karne ki jagah nahi.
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
