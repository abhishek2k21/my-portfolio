---
title: "Scalability"
slug: scalability
section: system-design
description: "Ek machine 1700 se chhoti padti hai, aur 400 wali saat machines lesson load 2500 cover karti hain."
tags: ["scalability","vertical","horizontal"]
code: java
---

## Why it matters

Zyada users aate hain to ek machine ruk jaati hai. Is lesson mein ek machine 800 orders ek second mein karti hai. Load 2500 hai. 800 se 2500 nahi banta. Interviewer yeh sunna chahta hai ki aap ek machine badhaoge ya machines jodoge. Asli job mein yeh choice tab aati hai jab ek computer ki limit aa jaaye. Pehla program gap print karta hai. Doosra program batata hai kitni 400 wali machines us load ko cover karti hain.

## Definition

Scalability ka matlab hai system tab bhi chalta hai jab zyada users aa jaayein. Vertical ka matlab ek badi machine hai. Horizontal ka matlab zyada machines hain.

Vertical mein aap usi machine mein CPU, memory, ya disk jodte ho. Request ka rasta nahi badalta. Aap us size pe pahunch jaate ho jo vendor bechta nahi. Phir vertical ruk jaata hai. Ek crash poori service le jaata hai. Kyunki failure ek hi machine pe hai. Doosri machine hai hi nahi jo kaam sambhale.

Horizontal mein wahi program kai machines pe chalta hai. Doosri machine tabhi madad karti hai jab use pehli ki private memory ki zaroorat na ho. Is tarah ko stateless kehte hain. Matlab jawab us store se aata hai jahan har machine pahunch sake. Agar state sirf pehli machine pe hai, doosri machine woh order nahi dekhegi jo pehli ne accept kiya.

Load balancer woh darwaza hai jo request ko ek zinda machine chunta hai. Client ko machines ki ginti pata nahi hoti. Har machine P units karti hai. Aapko N units chahiye. Machines ki ginti ceil(N / P) hai. Matlab N ko P se divide karo. Agar tukda bache, ek aur machine jodo. Integer division neeche round karti hai. Isliye woh kam padti hai. Program divide se pehle P - 1 jodta hai. Formula (N + P - 1) / P upar ka poora number deta hai.

Is lesson ki requirement yeh hai. Service ko 2500 orders ek second mein khatam karne hain. Ek machine fail ho sakti hai. Doosri uska hissa le sake. Yeh wait kar sakta hai ki har order usi machine pe rahe. Estimate teen assumptions hain. Load 2500 hai. Ek akeli machine 800 karti hai. Har jodi hui machine 400 karti hai. Yeh kisi company ka traffic nahi hai. In numbers ko multiply aur subtract ke saath likho. Padhne wala ek input badal kar hisaab phir chala sake.

## Example

Brute ka matlab pehla seedha tarika hai. Yahan brute ek badi machine hai. Aap ummeed rakhte ho ki woh load sambhal legi. Woh ummeed galat hai. Ek machine 800 pe rukti hai. Load 2500 hai.

Better ka matlab usse behtar kadam hai, jo ab bhi ek kharabi chhodta hai. Better mein aap kaam kai machines pe rakhte ho. Phir bhi chhe machines sirf 2400 karti hain. 100 orders chhoot jaate hain. Neeche round karna yahi kharabi hai.

Optimal ka matlab woh tarika hai jise aap lesson ke numbers se dubara nikaal sako. Optimal mein diagram boxes dikhata hai. Program 7 print karta hai. 7 machines 2500 cover karti hain.

:::diagram
title: A second machine beside the first
caption: Horizontal scaling adds app B beside app A. The load balancer chooses a machine. Vertical scaling makes one machine bigger instead of adding app B.
lane: clients | load balancer | app A
lane: load balancer | app B
:::

Ek machine 800 pe rukti hai. Is lesson ki zarurat 2500 hai. Print shortfall hai. Shortfall ka matlab woh gap hai jo ek machine nahi karti.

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

Har jodi hui machine 400 karti hai. Print batata hai 2500 ke liye kitni machines chahiye. Program upar round karta hai.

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

VerticalLimit ka hisaab seedha hai. 2500 minus 800 hai 1700. Isliye akeli machine 1700 se chhoti padti hai. HorizontalCount ka hisaab upar round hai. 2500 ko 400 se divide karo. 6.25 aata hai. Neeche round 6 hai. 6 guna 400 hai 2400. 2500 minus 2400 hai 100. Woh 100 kahin nahi chalte. Isliye saat machines chahiye.

Program wahi 7 is tarah nikalta hai. 400 mein se 1 ghatao. 399 banta hai. 2500 plus 399 hai 2899. 2899 ko 400 se divide karo. Ank 7 hai. Integer division ab upar wale poore number pe pahunchti hai. Yaad rakho. P - 1 jodna hi ceiling hai.

Diagram padho. Clients ek box hai. Load balancer doosra box hai. App A teesra box hai. App B chautha box hai. Arrow balancer se A tak jaata hai. Doosra arrow balancer se B tak jaata hai. Vertical mein app B nahi judti. Wahi ek machine badi hoti hai. Horizontal mein app B judti hai. Balancer chunta hai kaun si machine zinda hai.

Trade-off yeh hai. Saat machines chalane mein mehengi hain. Unhe balancer chahiye. Fayda yeh hai ki ek machine mar sakti hai. Baaki chhe chalti rehti hain. Akeli badi machine sasti dikhti hai. Ek crash poori service rok deta hai. Dono side bolo. Sirf machines ki ginti mat bolo.

Design is order mein bolo. Pehle requirement. 2500 khatam hone chahiye. Ek machine ka fail wait kar sakta hai, agar doosri hissa le. Phir assumptions, unit ke saath. 2500 orders ek second. 800 ek machine pe. 400 har nayi machine pe. Phir print. 1700 ek subtraction hai. 7 ek ceiling division hai. Phir diagram. Ek box pe ungli rakho aur bolo woh kya rakhta hai. Ek arrow pe ungli rakho aur bolo woh kya le jaata hai.

Agar sunne wala 800 badal de, purana 1700 mat bolo. Dubara subtract karo. Agar woh 400 badal de, purana 7 mat bolo. Dubara divide karo. Jo 7, ya 75, ya 140, inputs ke bina yaad kare, assumption hilte hi chook jaayega. Jo dubara nikaal sake usne chapter samajh liya.

Print ke saath unit likho. 7 machines ki ginti hai. 1700 orders per second ka gap hai. Yeh seconds ki duration nahi hai. Yeh bytes ka size nahi hai. Do alag units ek saath mat jodo. Vendor ka naam number ko zyada asal nahi banata.

Agar file sirf ek chhota model ho, use concept-model ka label do. Jo loop paanch writes mana kare, woh partitioned cluster nahi hai. Use cluster kehna galat hai. Yahan program cluster nahi chala raha. Woh sirf 1700 aur 7 print kar raha hai.

## Dry run

VerticalLimit mein 2500 se shuru karo. Usme se 800 ghatao. Bacha hua 1700 hai. Yahi print hai. HorizontalCount mein pehle 400 mein se 1 ghatao. 399 banta hai. 2500 plus 399 hai 2899. 2899 ko 400 se divide karo. Ank 7 hai. 7 print karo. Chhe machines 6 guna 400 karti hain. Woh 2400 hai. Lesson load 2500 hai. 100 orders chhoot jaate hain. Isliye neeche round karna galat hai. Print ko phir padho. Har digit ko is walk se milao. Diagram tab dekho jab number mil jaaye.

## Common mistakes

- Badi machine ko horizontal kehna. Horizontal ka matlab zyada machines hai. Ek badi machine vertical hai.
- 2500 ko 400 se divide karke 6 rakhna. 6.25 ka tukda bhi ek machine maangta hai. 100 orders reh jaate hain.
- Machines jodna jab session state sirf pehli machine ki memory mein ho. Doosri machine woh order nahi dekhti.
- 2500 ko naapa hua traffic kehna. Woh lesson assumption hai. Input badlo to print badlega.

## Summary

- Vertical scaling ek machine ko bada karta hai. Failure ek hi machine pe rehta hai. Crash poori service le jaata hai.
- Horizontal scaling machines jodta hai. Load balancer unmein se ek zinda machine chunta hai.
- Lesson shortfall 2500 minus 800 hai. Program 1700 print karta hai. Akeli machine itni se chhoti padti hai.
- 400 wali saat machines 2500 cover karti hain. Chhe machines 2400 cover karti hain aur 100 chhodti hain.
- 2500, 800, aur 400 lesson assumptions hain. Unhe badlo aur division phir chalao. 7 ko akela yaad mat rakho.

Agla chapter ek request ka wait aur ek second ki completions alag karega.

## Practice

1. VerticalLimit kya print karta hai?

:::answer
1700. Lesson load 2500 hai aur ek machine 800 karti hai. Gap 2500 minus 800 hai. Yeh orders per second ka shortfall hai, machines ki ginti nahi.
:::

2. HorizontalCount 7 kyun hai, 6 kyun nahi?

:::answer
2500 ko 400 se divide karo to 6.25 aata hai. Program upar round karta hai. Chhe machines 2400 karti hain. 100 orders chhoot jaate hain. Isliye print 7 hai.
:::

3. Doosri machine madad karne se pehle kya sach hona chahiye?

:::answer
Doosri machine request ko bina us private memory ke serve kar sake jo sirf pehli pe rehti hai. Warna balancer aisa kaam bhejta hai jo doosri machine dekh hi nahi sakti.
:::

## Interview Q&A

:::qa
Vertical scaling ki ceiling kya hai?
---
Sabse badi machine jo aap kharid sako, wahi ceiling hai. Uske baad vendor badi machine nahi bechta. Ek crash poori service rok deta hai. Zyada CPU doosra failure domain nahi jodta. Horizontal mein machines alag alag fail hoti hain.
:::

:::qa
Horizontal count upar kyun round hota hai?
---
Kaam ka tukda phir bhi kahin chalna hai. 2500 ko 400 se divide karo to 6.25 aata hai. Floor 6 machines ko 2400 pe rok deta hai. 100 orders reh jaate hain. Program P - 1 jod kar upar round karta hai, isliye 7 aata hai.
:::

:::qa
Yahan stateless ka matlab kya hai?
---
Machine mar sakti hai aur doosri machine agali request shared store se jawab de sakti hai. Request us memory pe depend nahi karti jo sirf mari hui machine pe thi. Bina iske horizontal machines bekaar hain.
:::

:::qa
2500 kahan se aaya?
---
Woh lesson assumption hai jo program ke saath likhi hai. Woh live service ka measurement nahi hai. 800 aur 400 bhi assumptions hain. Input badlo to 1700 aur 7 dono badal jaate hain. Yaad ki hui print kaafi nahi hai.
:::

:::qa
Machines ke aage kya jodte ho?
---
Load balancer, ya koi aur chunne wala, taaki client ko pata na ho kaun si machine zinda hai. Balancer request ko app A ya app B pe bhejta hai. Agla chapter batayega ki ek request kitni der wait karti hai, aur ek second mein kitni khatam hoti hain.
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
