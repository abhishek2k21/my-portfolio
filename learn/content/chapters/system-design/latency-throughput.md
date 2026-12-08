---
title: "Latency aur throughput"
slug: latency-throughput
section: system-design
description: "Teen sequential hops ka yog 75 ms hai. Arrivals capacity se har second 220 aage hain."
tags: ["latency","throughput","capacity"]
code: java
---

## Why it matters

User ek request mehsoos karta hai. Operator ginta hai kitni requests khatam hoti hain. Yeh alag sawal hain, aur jo design ek ko behtar kare woh doosre ko nuksan de sakta hai. Latency ek request ka intezar hai. Throughput ek second mein completions hain. Queue extra arrivals rok sakti hai taaki service gir na jaaye, aur line ke aakhir ki requests zyada wait karti hain. Latency badh gayi. Throughput workers ki speed pe ruk gaya. Yeh chapter pehle sequential path jodta hai, phir arrivals se capacity ghataata hai.

## Definition

Sequential path pe waits judte hain. Program 20 + 40 + 15 print karta hai, jo 75 ms hai. Woh yog un hops ke liye galat hai jo ek saath chalte hain. Parallel hops mein dheema wala lagta hai, total nahi. Jodne se pehle diagram padho: yeh teen boxes ek ke baad ek hain, isliye yog sahi model hai. Throughput us 75 ms ka ulta nahi hai jab tak ek worker aur kuch na kare. Jo worker 75 ms leta hai aur ek time pe ek request karta hai, woh lagbhag 13 ek second mein khatam karta hai. Kai workers throughput badalte hain. Doosra program milliseconds convert nahi karta. Woh 500 ki capacity aur 720 arrivals leta hai aur 220 print karta hai. Yeh lesson assumptions hain. Gap yeh hai ki queue kitni tez badhegi agar aur kuch na badle.

Is course ke har design pe wahi char moves lagao. Requirements pehle: kaun call karta hai, kya zaroor safal hona chahiye, aur kya wait kar sakta hai. Estimate doosra hai, aur jo input definition nahi hai woh lesson assumption hai. Woh kisi company ka traffic nahi hai. Assumption ko multiply ke saath likho taaki padhne wala use badal kar hisaab phir chala sake. High-level design diagram hai. Ek box ek machine ya ek store hai. Ek arrow ek hop hai. Anonymous steps ka koi circle nahi hai. Deep dive woh program hai jo build chalati hai. Agar woh 7 print kare, lesson woh division hai jisne 7 banaya. Trade-off number ke baad wali sentence hai: bolo kya tez hua aur kya kharab hua. Cache tez hai aur purana ho sakta hai. Replica zyada reads serve karta hai aur lag kar sakta hai. Shard garam set chhota karta hai aur join mushkil karta hai. Agar aap nuksan ka naam na le sako, drawing adhoori hai.

## Example

Brute force ek bada box hai aur ummeed hai ki woh load sambhal lega. Better step kaam baantta hai aur phir bhi ek garam hissa, ek purani copy, ya ek retry chhod deta hai jo kaam do baar kare. Optimal step diagram aur program hai: shape ke liye boxes aur arrows, aur ek number jo aap lesson assumptions se dubara nikaal sako.

:::diagram
title: The sum of three hops
caption: Latency of this path is 20 + 40 + 15 = 75 ms. Throughput is how many of these paths finish in one second. That is a different number.
lane: app 20 ms | database 40 ms | network 15 ms
:::

Path sequential hai: app mein 20 ms, database mein 40 ms, network pe 15 ms.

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

Requirements: ek request ka budget hona chahiye jise aap jod sako, aur service bole jab arrivals usse aage nikal jaayein jo woh khatam karti hai. Estimate: 20, 40, aur 15 ms ek line mein, aur 720 against 500. High-level design: app, phir database, phir network, teen boxes. Deep dive: yog 75 hai. Gap 220 ek second hai. Trade-off: queue process ko sabko refuse karne se bachati hai, aur woh bachat un requests ki extra latency ban kar kharch hoti hai jo wait karti hain.

Design us order mein bolo jise sunne wala check kar sake. Requirement ek sentence mein shuru karo: kya zaroor safal hona chahiye, aur kya wait kar sakta hai. Phir assumption awaaz se padho, unit ke saath. Ek second ki rate din ki ginti jaisa claim nahi hai. Program ka print agali sentence hai, aur pencil se wahan pahunchna chahiye. Agar print machines ki ginti hai, division aur upar round bolo. Agar lag hai, subtraction bolo. Agar remainder hai, modulus bolo. Agar product hai, har factor bolo. Diagram number ke baad aata hai taaki boxes result samjhayein. Ek box pe ungli rakho aur bolo woh kya rakhta hai. Ek arrow pe ungli rakho aur bolo woh kya le jaata hai. Phir trade-off ko nuksan ki tarah bolo: kya kharab hua kyunki kuch aur behtar hua. Cache tez hai aur purana ho sakta hai. Replica reads jodta hai aur lag kar sakta hai. Shard machine chhoti karta hai aur kuch queries ko har slice se puchwata hai. Yahin ruko. Vendor ka naam number ko zyada asal nahi banata. Agar sunne wala ek input badle, purani print ki hifazat se pehle dubara hisaab karo. Jo dubara nikaal sake usne chapter samjha. Jo 7, ya 75, ya 140, inputs ke bina yaad kare, assumption hilte hi chook jaayega. Jab file stand-in ho, concept-model ka label rakho. Jo loop paanch writes mana kare woh partitioned cluster nahi hai. Use cluster kehna mana karne se badi galti hai. Agle box pe jaane se pehle print ke saath unit likho, kyunki bina unit ke number adhoora rehta hai. Bolo yeh number machines ki ginti hai, seconds ki duration hai, ya bytes ka size hai, taaki do alag units kabhi ek saath na juden.

## Dry run

20 jodo, phir 40, phir 15. Line 75 hai. In teen ke saath chalne wala chaotha hop mat jodo. 720 mein se 500 ghatao. Line 220 hai. Woh 220 ek second ka adhoora kaam hai, latency nahi. Print ko phir padho aur har digit ko is walk se milao, diagram pe bharosa karne se pehle.

## Common mistakes

- Ek saath chalne wale hops ko jodna. Parallel kaam max leta hai, yog nahi.
- 1000 ko 75 ms se divide karke service throughput kehna jab kai workers chal rahe hon.
- 220 ko latency kehna. Woh arrivals minus capacity hai.
- 720 ko naapa hua peak kehna. Woh lesson assumption hai.

## Summary

- Latency ek request ka intezar hai. Throughput hai kitni ek second mein khatam hoti hain.
- Sequential hops judte hain. Lesson path 75 ms print karta hai.
- Parallel hops dheeme hop ko lete hain, yog ko nahi.
- 720 arrivals aur 500 capacity har second 220 ka gap print karte hain.
- Queue us gap ko rok sakti hai aur wait kar rahi requests ko dheema karti hai.

## Practice

1. LatencyBudget kya print karta hai?

:::answer
75. Hops 20, 40, aur 15 ms hain, ek ke baad ek.
:::

2. ThroughputGap kya print karta hai, aur unit kya hai?

:::answer
220. Yeh woh requests per second hain jo khatam nahi hoti, kyunki 720 aati hain aur 500 khatam hoti hain.
:::

3. Hops kab nahi jodoge?

:::answer
Jab woh ek saath chalein. Request tab dheeme hop ka wait karti hai, total ka nahi.
:::

## Interview Q&A

:::qa
Latency kaise badh sakti hai jab throughput flat rahe?
---
Workers ek second mein constant number khatam karte hain. Extra arrivals wait karti hain. Wait latency hai. Completion rate nahi badli.
:::

:::qa
75 ms path ke baare mein kya maanta hai?
---
Ki app, database, aur network ek ke baad ek hote hain. Parallel call isme judi nahi hoti.
:::

:::qa
Kya 500 vendor ka benchmark hai?
---
Nahi. Woh lesson assumption hai, 720 ki tarah. Useful hissa subtraction hai. Yeh lesson number assumption hai jise aap inputs se dubara nikaal sakte ho.
:::

:::qa
Capacity gap kya hai?
---
Arrivals minus jo service usi second mein khatam karti hai. Yahan woh 220 hai. Backlog us rate se badhta hai jab tak arrivals na girein ya capacity na badhe.
:::

:::qa
Latency budget kaise kharch karte ho?
---
Har sequential hop ko 75 ms ka hissa do aur hops jodna band karo jab yog budget paar kar jaaye. Parallel kaam max kharch karta hai, ek aur addition nahi.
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
