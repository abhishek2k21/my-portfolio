---
title: "Latency aur throughput"
slug: latency-throughput
section: system-design
description: "Teen sequential hops ka yog 75 ms hai, aur arrivals capacity se har second 220 aage hain."
tags: ["latency","throughput","capacity"]
code: java
---

## Why it matters

User ek request ka wait mehsoos karta hai. Operator ginta hai kitni requests ek second mein khatam hoti hain. Yeh do alag sawal hain. Jo design ek ko behtar kare, woh doosre ko nuksan de sakta hai. Queue extra arrivals rok sakti hai, taaki service gir na jaaye. Line ke aakhir ki request zyada wait karti hai. Pehla program teen hops jodta hai. Doosra program arrivals se capacity ghataata hai. Asli job mein yeh farq tab dikhta hai jab screen dheemi lage aur completions flat hon.

## Definition

Latency ka matlab hai ek request kitni der wait karti hai. Throughput ka matlab hai ek second mein kitni requests khatam hoti hain.

Sequential path pe waits judte hain. Program 20 + 40 + 15 print karta hai. Yog 75 ms hai. Yeh yog un hops ke liye galat hai jo ek saath chalte hain. Parallel hops mein dheema wala lagta hai. Total nahi lagta. Jodne se pehle diagram padho. Yeh teen boxes ek ke baad ek hain. Isliye yog sahi model hai.

Throughput us 75 ms ka ulta nahi hai, jab tak ek worker aur kuch na kare. Jo worker 75 ms leta hai aur ek time pe ek request karta hai, woh lagbhag 13 ek second mein khatam karta hai. 1000 ms ko 75 se divide karo to yahi nazdeek ka ank aata hai. Kai workers throughput badalte hain. Doosra program milliseconds convert nahi karta. Woh 500 ki capacity aur 720 arrivals leta hai. Print 220 hai. Yeh lesson assumptions hain. Gap yeh hai ki queue kitni tez badhegi agar aur kuch na badle.

Requirement yeh hai. Ek request ka budget hona chahiye jise aap jod sako. Service bole jab arrivals usse aage nikal jaayein jo woh khatam karti hai. Estimate 20, 40, aur 15 ms hai, ek line mein. Arrivals 720 hain. Capacity 500 hai. Yeh kisi company ka traffic nahi hai. Inputs badlo to 75 aur 220 dono badal jaate hain.

## Example

Brute ka matlab pehla seedha tarika hai. Yahan brute ek badi machine hai. Aap ummeed rakhte ho ki woh wait bhi kam karegi aur completions bhi badha degi. Ek number dono sawal ka jawab nahi hai.

Better ka matlab usse behtar kadam hai, jo ab bhi ek kharabi chhodta hai. Better mein queue extra arrivals rok leti hai. Service girti nahi. Line ke aakhir ki request ka wait badh jaata hai. Completions workers ki speed pe ruk jaate hain.

Optimal ka matlab woh tarika hai jise aap lesson ke numbers se dubara nikaal sako. Optimal mein diagram teen hops dikhata hai. Ek program 75 print karta hai. Doosra program 220 print karta hai.

:::diagram
title: The sum of three hops
caption: Latency of this path is 20 + 40 + 15 = 75 ms. Throughput is how many of these paths finish in one second. That is a different number.
lane: app 20 ms | database 40 ms | network 15 ms
:::

Path sequential hai. App mein 20 ms hain. Database mein 40 ms hain. Network pe 15 ms hain.

```java LatencyBudget.java run
public class LatencyBudget {
    public static void main(String[] args) {
        // latency is the wait for one request, summed across hops in milliseconds
        int app = 20;
        int database = 40;
        int network = 15;
        System.out.println(app + database + network);
    }
}
```

**Expected output**

```output
75
```

Capacity ek second mein 500 khatam requests hai. Arrivals 720 hain. Print gap hai.

```java ThroughputGap.java run
public class ThroughputGap {
    public static void main(String[] args) {
        // throughput is how many requests finish per second
        int capacity = 500;
        int arrival = 720;
        System.out.println(arrival - capacity);
    }
}
```

**Expected output**

```output
220
```

LatencyBudget ka hisaab jod hai. 20 plus 40 hai 60. 60 plus 15 hai 75. Unit milliseconds hai. Yeh ek request ka wait hai. Teen hops ek ke baad ek chalte hain. Agar chaar hop ek saath chale, use is 75 mein mat jodo. Parallel kaam max leta hai. Yog nahi leta.

ThroughputGap ka hisaab ghataav hai. 720 minus 500 hai 220. Unit requests per second hai. Yeh 220 latency nahi hai. Yeh woh adhoora kaam hai jo us second mein khatam nahi hota. Backlog is rate se badhta hai jab tak arrivals na girein ya capacity na badhe.

Diagram padho. Pehla box app 20 ms hai. Doosra box database 40 ms hai. Teesra box network 15 ms hai. Arrow ek ke baad ek jaata hai. Isliye jod sahi hai. Ek saath chalne wale boxes is picture mein nahi hain.

Trade-off yeh hai. Queue process ko sabko refuse karne se bachati hai. Woh bachat un requests ki extra latency ban kar kharch hoti hai jo wait karti hain. Throughput workers ki speed pe ruka rehta hai. Fayda stability hai. Nuksan wait hai. Dono bolo.

Design is order mein bolo. Requirement pehle. Ek request ka budget jodna hai. Arrivals capacity se aage nikalen to gap dikhana hai. Phir assumptions, unit ke saath. 20 ms, 40 ms, 15 ms. 720 arrivals. 500 capacity. Phir print. 75 ek jod hai. 220 ek ghataav hai. Phir diagram. Ek box pe ungli rakho aur bolo woh kitne ms rakhta hai.

Agar sunne wala 40 ko badal de, purana 75 mat bolo. Dubara jodo. Agar woh 720 badal de, purana 220 mat bolo. Dubara ghatao. Jo 7, ya 75, ya 140, inputs ke bina yaad kare, assumption hilte hi chook jaayega. 75 yahan sahi print hai, lekin sirf tab jab hops 20, 40, aur 15 hon. Jo dubara nikaal sake usne chapter samajh liya.

Print ke saath unit likho. 75 milliseconds ka wait hai. 220 requests per second ka gap hai. In dono ko ek saath mat jodo. Vendor ka naam number ko zyada asal nahi banata. 500 benchmark nahi hai. 720 naapa hua peak nahi hai.

Agar file sirf ek chhota model ho, use concept-model ka label do. Jo loop paanch writes mana kare, woh partitioned cluster nahi hai. Yahan program cluster nahi chala raha. Woh 75 aur 220 print kar raha hai.

## Dry run

20 jodo, phir 40. Line 60 hai. Phir 15 jodo. Line 75 hai. In teen ke saath chalne wala chaar hop mat jodo. 720 mein se 500 ghatao. Line 220 hai. Woh 220 ek second ka adhoora kaam hai. Yeh latency nahi hai. 1000 ko 75 se divide karoge to lagbhag 13 aata hai. Woh ek worker ki completions hain, service ka gap nahi. Print ko phir padho. Har digit ko is walk se milao. Diagram tab dekho jab 75 mil jaaye.

## Common mistakes

- Ek saath chalne wale hops ko jodna. Parallel kaam max leta hai, yog nahi. 20 plus 40 plus 15 sirf sequence pe 75 hai.
- 1000 ko 75 ms se divide karke service throughput kehna jab kai workers chal rahe hon. Lagbhag 13 ek worker ka ank hai.
- 220 ko latency kehna. Woh arrivals minus capacity hai. Unit requests per second hai.
- 720 ko naapa hua peak kehna. Woh lesson assumption hai, 500 ki tarah.

## Summary

- Latency ek request ka wait hai. Throughput hai kitni requests ek second mein khatam hoti hain. Dono alag sawal hain.
- Sequential hops judte hain. 20 plus 40 plus 15, program 75 ms print karta hai.
- Parallel hops dheeme hop ko lete hain, yog ko nahi. Jodne se pehle diagram padho.
- 720 arrivals aur 500 capacity har second 220 ka gap print karte hain. Yeh wait nahi hai.
- Queue us gap ko girne se rok sakti hai aur wait kar rahi requests ko dheema karti hai. Throughput workers pe rukta hai.

Agla chapter in assumptions ko multiply karke requests aur bytes nikalega.

## Practice

1. LatencyBudget kya print karta hai?

:::answer
75. Hops 20, 40, aur 15 ms hain, ek ke baad ek. 20 plus 40 plus 15 hai 75. Yeh ek request ka wait hai.
:::

2. ThroughputGap kya print karta hai, aur unit kya hai?

:::answer
220. Yeh woh requests per second hain jo khatam nahi hoti, kyunki 720 aati hain aur 500 khatam hoti hain. Yeh milliseconds nahi hain.
:::

3. Hops kab nahi jodoge?

:::answer
Jab woh ek saath chalein. Request tab dheeme hop ka wait karti hai, total ka nahi. Is lesson ke teen boxes ek ke baad ek hain, isliye yahan jod sahi hai.
:::

## Interview Q&A

:::qa
Latency kaise badh sakti hai jab throughput flat rahe?
---
Workers ek second mein constant number khatam karte hain. Extra arrivals wait karti hain. Wait latency hai. Completion rate nahi badli. Queue service ko girne se bachati hai aur line ke aakhir ka wait badha deti hai.
:::

:::qa
75 ms path ke baare mein kya maanta hai?
---
Ki app, database, aur network ek ke baad ek hote hain. Hops 20, 40, aur 15 hain. Parallel call is yog mein judi nahi hoti. Diagram teen boxes ko sequence mein dikhata hai, isliye jod sahi model hai.
:::

:::qa
Kya 500 vendor ka benchmark hai?
---
Nahi. Woh lesson assumption hai, 720 ki tarah. Useful hissa subtraction hai. 720 minus 500 hai 220. Yeh lesson number assumption hai jise aap inputs se dubara nikaal sakte ho. Benchmark ka naam is print ko asal nahi banata.
:::

:::qa
Capacity gap kya hai?
---
Arrivals minus jo service usi second mein khatam karti hai. Yahan woh 220 hai. Backlog us rate se badhta hai jab tak arrivals na girein ya capacity na badhe. 220 ko ek request ka wait mat kaho.
:::

:::qa
Latency budget kaise kharch karte ho?
---
Har sequential hop ko 75 ms ka hissa do aur hops jodna band karo jab yog budget paar kar jaaye. Is lesson mein 20, 40, aur 15 milkar 75 hain. Parallel kaam max kharch karta hai, ek aur addition nahi. Naya sequential hop tab rok do jab jod 75 se aage nikal jaaye.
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
