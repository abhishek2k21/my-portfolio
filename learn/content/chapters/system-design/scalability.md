---
title: "Scalability"
slug: scalability
section: system-design
description: "Ek machine 1700 se chhoti padti hai. 400 wali saat machines lesson load 2500 cover karti hain."
tags: ["scalability","vertical","horizontal"]
code: java
---

## Why it matters

Ek kitchen tez cook rakh sakti hai ya doosri kitchen khol sakti hai. Tez cook vertical scaling hai: badi machine, wahi program, sakht ceiling. Doosri kitchen horizontal scaling hai: zyada machines, aur aage kuch ek ko chunega. Interviewer poochta hai aap kaun sa matlab rakhte ho, kyunki bada box ek saath fail hota hai, aur zyada boxes ek ek karke fail hote hain. Yeh lesson maan ke chalta hai ki ek machine 800 orders ek second mein karti hai aur load 2500 hai. Pehla program gap print karta hai. Doosra print karta hai kitni 400 wali machines us load ko cover karti hain.

## Definition

Vertical scaling ek machine mein CPU, memory, ya disk jodta hai. Request path nahi badalta. Aap us size pe pahunchte ho jo vendor bechta nahi, aur crash poori service le jata hai. Horizontal scaling wahi program chalaane wali machines jodta hai. Application stateless honi chahiye, ya state us store mein honi chahiye jahan har machine pahunch sake. Warna doosri machine woh order nahi dekhegi jo pehli ne accept kiya. Load balancer aam darwaza hai. Machines ki ginti ehsaas nahi hai. Agar har machine P units karti hai aur aapko N chahiye, to ceil(N / P) chahiye. Jo integer division neeche round kare woh kam padta hai, isliye program divide se pehle P - 1 jodta hai.

Is course ke har design pe wahi char moves lagao. Requirements pehle: kaun call karta hai, kya zaroor safal hona chahiye, aur kya wait kar sakta hai. Estimate doosra hai, aur jo input definition nahi hai woh lesson assumption hai. Woh kisi company ka traffic nahi hai. Assumption ko multiply ke saath likho taaki padhne wala use badal kar hisaab phir chala sake. High-level design diagram hai. Ek box ek machine ya ek store hai. Ek arrow ek hop hai. Anonymous steps ka koi circle nahi hai. Deep dive woh program hai jo build chalati hai. Agar woh 7 print kare, lesson woh division hai jisne 7 banaya. Trade-off number ke baad wali sentence hai: bolo kya tez hua aur kya kharab hua. Cache tez hai aur purana ho sakta hai. Replica zyada reads serve karta hai aur lag kar sakta hai. Shard garam set chhota karta hai aur join mushkil karta hai. Agar aap nuksan ka naam na le sako, drawing adhoori hai.

## Example

Brute force ek bada box hai aur ummeed hai ki woh load sambhal lega. Better step kaam baantta hai aur phir bhi ek garam hissa, ek purani copy, ya ek retry chhod deta hai jo kaam do baar kare. Optimal step diagram aur program hai: shape ke liye boxes aur arrows, aur ek number jo aap lesson assumptions se dubara nikaal sako.

:::diagram
title: A second machine beside the first
caption: Horizontal scaling adds app B beside app A. The load balancer chooses a machine. Vertical scaling makes one machine bigger instead of adding app B.
lane: clients | load balancer | app A
lane: load balancer | app B
:::

Ek machine 800 pe rukti hai. Is lesson ki zarurat 2500 hai. Print shortfall hai.

```java VerticalLimit.java run
public class VerticalLimit {
    public static void main(String[] args) {
        // lesson assumption: one machine tops out at 800 orders per second
        int oneMachine = 800;
        int needed = 2500;
        int shortfall = needed - oneMachine;
        System.out.println(shortfall);
    }
}
```

**Expected output**

```output
1700
```

Har jodi hui machine 400 karti hai. Print batata hai 2500 ke liye kitni machines chahiye, upar round karke.

```java HorizontalCount.java run
public class HorizontalCount {
    public static void main(String[] args) {
        // lesson assumption: each added machine finishes 400 orders per second
        int needed = 2500;
        int perMachine = 400;
        int machines = (needed + perMachine - 1) / perMachine;
        System.out.println(machines);
    }
}
```

**Expected output**

```output
7
```

Requirements: service ko lesson load khatam karna hai, aur ek machine tabhi fail ho sakti hai jab doosri uska hissa le. Estimate: 2500 chahiye, ek box pe 800, har jodi hui box pe 400. Yeh teen numbers assumptions hain. High-level design: clients, balancer, app A, aur app B. Deep dive: 2500 - 800 = 1700, isliye akeli box kaafi nahi. 2500 + 400 - 1 ko 400 se divide karo, woh 6.25 upar round hota hai, yaani 7. Trade-off: saat machines chalane mein mehengi hain aur balancer maangti hain, aur unmein se ek mar sakti hai bina baaki chhe ko le jaaye.

Design us order mein bolo jise sunne wala check kar sake. Requirement ek sentence mein shuru karo: kya zaroor safal hona chahiye, aur kya wait kar sakta hai. Phir assumption awaaz se padho, unit ke saath. Ek second ki rate din ki ginti jaisa claim nahi hai. Program ka print agali sentence hai, aur pencil se wahan pahunchna chahiye. Agar print machines ki ginti hai, division aur upar round bolo. Agar lag hai, subtraction bolo. Agar remainder hai, modulus bolo. Agar product hai, har factor bolo. Diagram number ke baad aata hai taaki boxes result samjhayein. Ek box pe ungli rakho aur bolo woh kya rakhta hai. Ek arrow pe ungli rakho aur bolo woh kya le jaata hai. Phir trade-off ko nuksan ki tarah bolo: kya kharab hua kyunki kuch aur behtar hua. Cache tez hai aur purana ho sakta hai. Replica reads jodta hai aur lag kar sakta hai. Shard machine chhoti karta hai aur kuch queries ko har slice se puchwata hai. Yahin ruko. Vendor ka naam number ko zyada asal nahi banata. Agar sunne wala ek input badle, purani print ki hifazat se pehle dubara hisaab karo. Jo dubara nikaal sake usne chapter samjha. Jo 7, ya 75, ya 140, inputs ke bina yaad kare, assumption hilte hi chook jaayega. Jab file stand-in ho, concept-model ka label rakho. Jo loop paanch writes mana kare woh partitioned cluster nahi hai. Use cluster kehna mana karne se badi galti hai. Agle box pe jaane se pehle print ke saath unit likho, kyunki bina unit ke number adhoora rehta hai. Bolo yeh number machines ki ginti hai, seconds ki duration hai, ya bytes ka size hai, taaki do alag units kabhi ek saath na juden.

## Dry run

Vertical: 2500 se shuru karo, 800 ghatao, 1700 print karo. Horizontal: 2500 plus 399 hai 2899, 400 se divide 7 hai. 7 print karo. Chhe machines 2400 cover karti hain aur lesson load ke 100 chhoot jaate hain, isliye upar round karna hi point hai. Print ko phir padho aur har digit ko is walk se milao, diagram pe bharosa karne se pehle.

## Common mistakes

- Badi machine ko horizontal scaling kehna. Horizontal ka matlab zyada machines hai.
- 2500 ko 400 se divide karke 6 rakhna. Remainder ko bhi ek machine chahiye.
- Machines jodna jab session state sirf pehli machine ki memory mein ho.
- 2500 ko naapa hua traffic kehna. Woh lesson assumption hai.

## Summary

- Vertical scaling ek machine ko bada karta hai. Failure domain ek hi rehta hai.
- Horizontal scaling machines jodta hai aur unmein se chunne ka tarika maangta hai.
- Lesson shortfall 2500 minus 800 hai, jo 1700 print hota hai.
- 400 wali saat machines 2500 cover karti hain. Chhe 2400 cover karti hain aur gap chhodti hain.
- Inputs lesson assumptions hain. Unhe badlo aur division phir chalao.

## Practice

1. VerticalLimit kya print karta hai?

:::answer
1700. Lesson load 2500 hai aur ek machine 800 karti hai, isliye gap 1700 hai.
:::

2. HorizontalCount 7 kyun hai, 6 kyun nahi?

:::answer
2500 ko 400 se divide karo to 6.25 aata hai. Program upar round karta hai. Chhe machines 2400 karti hain aur baaki chhoot jata hai.
:::

3. Doosri machine madad karne se pehle kya sach hona chahiye?

:::answer
Doosri machine request ko bina us private memory ke serve kar sake jo sirf pehli pe rehti hai. Warna balancer aisa kaam bhejta hai jo doosri machine dekh hi nahi sakti.
:::

## Interview Q&A

:::qa
Vertical scaling ki ceiling kya hai?
---
Sabse badi machine jo aap kharid sako, aur yeh baat ki ek crash service rok deta hai. Zyada CPU doosra failure domain nahi jodta.
:::

:::qa
Horizontal count upar kyun round hota hai?
---
Kaam ka tukda phir bhi kahin chalna hai. Floor division remainder gira deta hai aur load fit nahi hota.
:::

:::qa
Yahan stateless ka matlab kya hai?
---
Machine mar sakti hai aur doosri machine agali request shared store se jawab de sakti hai. Request us memory pe depend nahi karti jo sirf mari hui machine pe thi.
:::

:::qa
2500 kahan se aaya?
---
Woh lesson assumption hai jo program ke saath likhi hai. Woh live service ka measurement nahi hai.
:::

:::qa
Machines ke aage kya jodte ho?
---
Load balancer, ya koi aur chunne wala, taaki client ko pata na ho kaun si machine zinda hai. Agla chapter us choice ke baare mein hai.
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
