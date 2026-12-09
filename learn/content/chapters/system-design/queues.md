---
title: "Queues"
slug: queues
section: system-design
description: "Sabse gehra lesson queue 3 rakhta hai. 25 ek second pe 300 ka backlog 12 seconds mein khatam hota hai."
tags: ["queue","backlog","drain"]
code: java
---

## Why it matters

Jo kaam karta hai agar dheeme worker ka wait kare, to user bhi wait karta hai. Kaam ek jagah pada rahe, aur worker use baad mein uthaye. Line tab lambi hoti hai jab aane wala kaam khatam hone wale kaam se aage ho. Interviewer us lambai ko aur uske khatam hone ka time chahta hai. Asli job mein HTTP call tab laut sakti hai jab kaam accept ho, jab woh khatam ho tab nahi. Is lesson ki sabse gehari lambai 3 hai. 300 ka backlog, 25 ek second pe, 12 seconds mein khatam hota hai. Yeh numbers assumption hain, kisi company ka traffic nahi.

## Definition

Queue ek buffer hai jo kaam tab tak rok kar rakhta hai jab tak koi worker use na le. Producer tab khatam hota hai jab buffer message accept kar le. Consumer baad mein kaam karta hai. Depth us buffer ki lambai hai. Drain time depth ko usse divide karta hai jitna consumer har second khatam karta hai. Queue kaam ko tez nahi karti. Woh wait ko request se line pe le jaati hai.

QueueDepth 1 se enqueue karta hai aur -1 se dequeue. Enqueue ka matlab buffer mein daalna hai. Dequeue ka matlab buffer se nikalna hai. Sequence 1, 1, 1, -1, 1, -1 size 3 tak jaati hai aur usse upar nahi. Print 3 hai. DrainTime 300 ka lesson backlog aur ek second mein 25 completions leta hai. 300 / 25 bilkul 12 hai, aur ceiling division phir bhi 12 print karti hai.

At-least-once ka matlab hai message do baar aa sakta hai, isliye handler do baar chalne pe safe ho. Warna woh kaam do baar karega. Queue chapter card charge nahi karta. Idempotency baad ka chapter hai: doosri baar chale to naya asar na ho. Poison message jo hamesha fail ho use retries ke baad ek jagah chahiye, warna woh line rok deta hai. Retry ka matlab hai fail ke baad phir se try karna.

Requirement yeh hai: HTTP call tab return ho jab kaam accept ho, jab woh khatam ho tab nahi. Estimate sample events hain, phir 300 jobs aur ek second mein 25. Diagram producer, queue, consumer hai. Deep dive max depth 3 hai aur drain 12 seconds hai. Trade-off: producer tez hai, aur user result tab tak nahi dekhta jab tak consumer na chale. Line bina bound ke badh sakti hai agar arrivals aage rahein.

## Example

Brute ka matlab pehli seedhi koshish hai: ek bada box, aur ummeed ki woh load sambhal lega. Better ka matlab yeh hai ki aap kaam baantte ho, phir bhi ek ched chhodte ho, jaise ek garam hissa, ek purani copy, ya ek retry jo kaam do baar kare. Optimal ka matlab woh shape hai jo aap chalaoge: diagram, aur ek number jo aap lesson ke inputs se dubara nikaal sako.

Is chapter mein brute caller ko worker ke khatam hone tak rokta hai. Better kaam buffer mein daalta hai aur depth ya drain time nahi batata, isliye badhti hui line dikhti nahi. Optimal diagram hai, QueueDepth ka 3, aur DrainTime ka 12. Dono aap events aur 300 / 25 se dubara nikaal sakte ho.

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

Pehle teen events size ko 1, 2, 3 karte hain. Max 3 ho jaata hai. Phir -1 size ko 2 karta hai. Phir 1 size ko 3 karta hai, max 3 rehta hai. Aakhri -1 size ko 2 karta hai. Print 3 hai, ant ka size nahi. DrainTime `(300 + 25 - 1) / 25` karta hai. 324 / 25 integer division mein 12 hai. 300 / 25 bhi 12 hai, isliye ceiling yahan wahi number hai. Consumer 20 ho to `(300 + 20 - 1) / 20 = 15`. Purana 12 mat dohrao. User ko mat kaho ki kaam khatam hai. Buffer ne use accept kiya hai.

## Dry run

Teen baar enqueue: size 1, phir 2, phir 3. Max 3 hai. Dequeue: size 2. Max 3 rehta hai. Enqueue: size 3. Max 3 rehta hai. Dequeue: size 2. Sabse gehra 3 tha, isliye print 3 hai. Phir 300 ko 25 se divide karo. 25 times 12 = 300, remainder 0, isliye seconds 12 hain. Ceiling formula bhi 12 deta hai. Dono prints ko is walk se milao, diagram pe bharosa karne se pehle. 3 jobs ki ginti hai. 12 seconds hain.

## Common mistakes

- User ko kehna ki kaam khatam hai jab sirf queue ne use accept kiya.
- Us handler ko ignore karna jo message do baar dekhe. At least once doosri delivery laa sakta hai.
- Poison message ko line ke sir pe hamesha chhod dena.
- Yeh expect karna ki queue throughput badhayegi. Woh overflow store karti hai.
- 12 ko company ka naapa hua drain time keh dena. Yeh 300 / 25 hai.

## Summary

- **Queue.** Buffer kaam tab tak rokta hai jab tak worker use na le. Producer accept pe khatam hota hai.
- **Depth.** Sample events size 3 tak jaate hain aur 3 print karte hain.
- **Drain.** 25 ek second pe 300 jobs 12 seconds mein khatam hoti hain.
- **Do baar.** At least once message do baar laa sakta hai, isliye handler do baar chalne pe safe ho.
- **Throughput.** Queue wait ko hilati hai. Woh khud zyada jobs ek second mein khatam nahi karti.

## Practice

1. QueueDepth kya print karta hai?

:::answer
3. Yahi sabse bada size hai jab chhe events chalte hain: teen enqueue, ek dequeue, ek enqueue, ek dequeue. Ant ka size 2 hai. Print max hai, ant nahi.
:::

2. DrainTime kya print karta hai?

:::answer
12. 300 ko 25 se divide is lesson mein 12 seconds hai. Ceiling formula `(300 + 25 - 1) / 25` bhi 12 deta hai, kyunki remainder 0 hai. Consumer dheema ho to 12 badal jaata hai.
:::

3. Handler ko dohraya message kyun sehna chahiye?

:::answer
At least once wahi message phir de sakti hai. Matlab message do baar aa sakta hai, isliye handler do baar chalne pe safe ho. Doosra run side effect do baar nahi kare. Yeh chapter card charge nahi karta. Woh kaam baad ki idempotency key ka hai.
:::

## Interview Q&A

:::qa
Producer kis ka wait karta hai?
---
Queue ke message accept karne ka, consumer ke job khatam karne ka nahi. Queue ek buffer hai jo kaam tab tak rokta hai jab tak worker use na le. Isliye HTTP call jaldi return ho sakti hai. User ko tab bhi result nahi milta jab tak consumer chale. Accept aur done alag hain. Diagram mein producer queue pe rukta hai, consumer pe nahi.
:::

:::qa
12 seconds kaise aate hain?
---
300 jobs ko 25 jobs ek second se divide. 25 times 12 = 300, isliye seconds 12 hain. Ceiling division `(depth + perSecond - 1) / perSecond` yahan bhi 12 deti hai. Numbers lesson assumptions hain, kisi company ka traffic nahi. Dheema consumer 12 ko badal deta hai. 20 completions pe formula 15 deta hai. Purana 12 mat dohrao.
:::

:::qa
Poison message kya hai?
---
Jo har baar fail ho. Retry ka matlab hai fail ke baad phir se try karna. Retries use wapas rakhte hain. Bina alag jagah ke woh sir pe baithta hai aur peeche sabko rokta hai. Queue us message ko tez nahi karti. Woh use line mein rakhti hai. Usko hatao, warna depth girti nahi.
:::

:::qa
At-least-once ka matlab kya hai?
---
Message do baar aa sakta hai, isliye handler do baar chalne pe safe ho. Iska matlab yeh nahi ki card ek se zyada baar charge ho. Isliye baad wala chapter idempotency key rakhta hai: doosri baar chale to naya asar na ho. Queue chapter woh charge nahi karta. Woh sirf depth 3 aur drain 12 dikhata hai.
:::

:::qa
Kya queue hamesha badh sakti hai?
---
Haan, agar arrivals drain rate se upar rahein. Depth signal hai consumers jodne ka ya producer dheema karne ka, ignore karne ki jagah nahi. 300 jobs aur 25 ek second pe 12 seconds hain. Arrivals 25 se upar rahein to woh 12 badhta jaata hai. Queue throughput nahi badhati. Woh wait ko request se line pe le jaati hai.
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
