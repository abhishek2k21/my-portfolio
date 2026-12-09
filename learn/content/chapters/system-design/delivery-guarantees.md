---
title: Delivery guarantees
slug: delivery-guarantees
section: system-design
description: At least once ek send aur ek retry se 2 ho sakta hai, aur at most once bina retry ke 1 rehta hai.
tags: [delivery, retry, idempotency]
template: concept
code: java
---

## Why it matters

Timeout yeh nahi batata ki message pahuncha ya raaste mein kho gaya. Aap dubara bhejo to consumer use do baar dekh sakta hai. Aap dubara na bhejo to khoi hui send phir nahi jaati. Interviewer teen amal poochta hai: message do baar aa sakta hai, message kho sakta hai, ya effect ek baar hota hai. Asli job mein paise wala kaam do baar nahi chalna chahiye, aur ek sample message ka kho jana chal sakta hai. Yeh lesson assumption hai: ek send aur ek dubara bhejna milkar 2 print hote hain, aur bina dubara bheje 1 print hota hai. Yeh kisi broker ka naapa hua duplicate rate nahi hai. Yeh attempt ki ginti hai.

## Definition

At-least-once ka matlab hai message do baar aa sakta hai, isliye handler ko do baar chalne pe safe hona chahiye. At-most-once ka matlab hai message kho sakta hai. Exactly-once ka matlab hai effect ek baar hota hai. Retry ka matlab hai fail ke baad phir se try karna.

At most once ek send hai aur retry nahi. Program 1 print karta hai. Khoi hui send dohraai nahi jaati. At least once send hai, aur pakka na ho to retry. Consumer dono dekh sakta hai. Program 2 print karta hai. Amal mein exactly once tab hota hai jab consumer doosri delivery pe kaam na kare.

Chhota example: send 1 aur retry 1 ka jod 2 hai. Send 1 aur retry 0 ka jod 1 hai.

## How it works

### Attempt ki ginti

`LeastOnce` send ko 1 rakhta hai aur retry ko 1. Jod 2 hai. Comment kehta hai ki ek send aur ek retry do baar pahuncha sakte hain. Print receipt nahi hai. Print itni deliveries ki sambhavna hai jitni attempts hain, is lesson model mein. Handler safe tab hai jab doosri delivery naya effect na kare.

`MostOnce` send ko 1 rakhta hai aur retry ko 0. Jod 1 hai. Comment kehta hai ki khoi hui send dohraai nahi jaati. Woh 1 is baat ka proof nahi ki consumer ne message dekha. Woh attempt hai. Loss usi attempt ke saath ruk jaati hai, kyunki doosri attempt hai hi nahi. At most once yahi hai: message kho sakta hai.

Aap retry ko 2 kar do to at least once ki attempt ginti 1 plus 2, yani 3, ho jaati hai. Page ka 2 tab galat ho jaata hai. Input yaad rakho, print ko niyam mat banao.

### Ack pehle ya baad

Ack kaam se pehle ho, aur process crash ho jaye, to kaam kho sakta hai. Yeh at most once ke kareeb hai, kyunki dubara bhejne ka signal nahi bacha. Ack kaam ke baad ho, aur ack se pehle crash ho, to message phir se milta hai. Yeh at least once hai. Yahi switch aap asal mein set karte ho. Product ki screen ka tour yahan nahi hai. Sawal yahi hai ki fail pe dubara bhejoge ya nahi.

### Amal mein exactly once

Raasta phir bhi do baar de sakta hai, kyunki retry wahi at least once hai. Exactly once ka matlab effect ek baar hona hai, attempts ka 1 hona nahi. Consumer ek key rakhta hai aur doosre effect ko chhod deta hai. Idempotency wahi key hai: doosri baar chale to naya asar na ho. Kuch brokers transaction ka feature dete hain. Aap phir bhi poochte ho ki "ek baar" kis effect ko cover karta hai: aapke database ka kaam, ya sirf log ka slogan. Ek sawal kaafi hai. Setting ki fehrist mat banayo.

### Queue aur pub/sub

Queue ek buffer hai jo kaam tab tak rokta hai jab tak ek worker use na le. Competing consumers mein se ek message leta hai. Pub/sub mein har subscription ko copy milti hai. Guarantee ek delivery path ki hai: kya woh path gira sakta hai, ya dohra sakta hai. Fanout at least once ko exactly once nahi bana deta. Har subscriber apni retry dekh sakta hai.

Kafka, RabbitMQ, aur SQS inhi teen sawalon ki misaal hain. Product ka naam guarantee nahi hai. Aap har jagah yahi poochte ho: kya retry duplicate kar sakta hai, aur kya consumer duplicate ko chhodta hai. Koi default yahan ka niyam nahi hai. Aap product ka naam bol kar guarantee claim mat karo.

| | at most once | at least once | amal mein exactly once |
| --- | --- | --- | --- |
| Kya hai | Ek send, retry nahi | Send, aur shak pe retry | Effect ek baar hota hai |
| Syntax | retry 0 hai, print 1 hai | ek send aur ek retry, print 2 | consumer duplicate ko chhod deta hai |
| Kab use karo | Loss chal jaye, jaise ek sample | Kaam gumni nahi chahiye | Paise, seat, ya koi likhai jo do baar na ho |
| Speed ya memory | Ek attempt, loss usi pe rukti hai | Consumer do deliveries dekh sakta hai | Key rakhni padti hai, doosra effect sasta hai |
| Common pitfall | 1 ko receipt samajh lena | Retry pe kaam phir kar dena | Product ke naam ko once maan lena |

Kaun sa chunein? Loss chale to at most once, print 1. Kaam gumni nahi chahiye to at least once, print 2, aur handler do baar chalne pe safe ho. Paise ya seat pe effect ek baar chahiye, isliye consumer doosri delivery pe kaam na kare. 2 aur 1 lesson ke adds hain. Broker ka graph nahi.

## Example

Pehle woh raasta jo retry karta hai. Send 1 hai, retry 1 hai, jod 2 hai.

```java LeastOnce.java run
public class LeastOnce {
    public static void main(String[] args) {
        // one send plus one retry can deliver twice
        int send = 1;
        int retry = 1;
        System.out.println(send + retry);
    }
}
```

**Expected output**

```output
2
```

Ab woh raasta jo retry nahi karta. Send 1 hai, retry 0 hai, jod 1 hai.

```java MostOnce.java run
public class MostOnce {
    public static void main(String[] args) {
        // no retry, so a lost send is not repeated
        int send = 1;
        int retry = 0;
        System.out.println(send + retry);
    }
}
```

**Expected output**

```output
1
```

2 ka matlab hai ki consumer send aur retry dono dekh sakta hai. Handler ko do baar chalne pe safe hona chahiye, warna effect do baar hoga. 1 ka matlab hai ki doosri koshish hui hi nahi. Agar loss us ek send pe ho, message nahi pahuncha, aur program phir bhi 1 print karta hai kyunki usne attempt gini. Receipt alag cheez hoti, aur yahan print nahi hoti. Exactly once ka matlab yeh nahi ki ginti 1 ho gayi. Matlab effect ek baar hota hai.

Khud try karo. Send 1 rahe aur retry 2 ho jaye to attempt ki ginti kya hai?

:::answer
3. Ek send aur do retries. Page ka 2 isliye hai kyunki us file mein retry 1 hai. Input badla to print badlegi. Exactly once ka matlab yeh nahi ki ginti 1 ho gayi. Matlab consumer doosre effect ko chhod de.
:::

## Common mistakes

- `MostOnce` ka 1 ko is baat ka proof maan lena ki consumer ne message dekh liya.
- Retry pe kaam phir se kar dena, aur use exactly once keh dena.
- Kafka, RabbitMQ, ya SQS ka naam bol kar guarantee khatam samajh lena.
- Ack ko kaam se pehle bhej dena, phir loss pe hairaan hona.
- Pub/sub ko exactly once ka shortcut maan lena. Har path phir bhi dohra sakta hai.
- 2 ko kisi broker ka naapa hua duplicate rate keh dena.

## Summary

- **At least once.** Message do baar aa sakta hai. Ek send aur ek retry 2 print karte hain, isliye handler do baar chalne pe safe ho.
- **At most once.** Retry 0 hai, isliye print 1 hai. Message kho sakta hai, aur khoi hui send phir nahi jaati.
- **Exactly once.** Effect ek baar hota hai, kyunki consumer doosri delivery pe kaam nahi karta.
- **Teen naam.** Kafka, RabbitMQ, aur SQS wahi sawal poochte hain. Naam guarantee nahi hai.
- **Input.** Retry 2 ho to attempts 3 hain. Page ka 2 us naye input pe galat hai.

## Practice

1. Send 1 hai aur retry 2 ho. At least once ki attempt ginti kya hai?

:::answer
3. Send aur retries judte hain. Is page ka program 2 print karta hai kyunki wahan retry 1 hai. Naya retry naya jod hai. Effect tab bhi do baar ho sakta hai jab tak consumer key na dekhe aur doosri delivery ko chhod de.
:::

2. Print 1 is baat ko kyun prove nahi karta ki consumer ne message dekha?

:::answer
`MostOnce` send 1 aur retry 0 jodta hai. Woh attempt hai, receipt nahi. At most once ka matlab hai message kho sakta hai. Loss usi send pe ruk jaati hai kyunki doosri koshish hai hi nahi. Output mein sirf 1 hai. Pahunchne ka alag signal is program mein nahi hai.
:::

## Interview Q&A

:::qa
At least once aur at most once ka farq kya hai?
---
At least once ka matlab hai message do baar aa sakta hai, isliye handler do baar chalne pe safe ho. Is lesson mein send 1 aur retry 1 jud kar 2 bante hain. Retry ka matlab hai fail ke baad phir se try karna. At most once ka matlab hai message kho sakta hai. Send 1 aur retry 0 jud kar 1 bante hain. Khoi hui send phir nahi jaati. 1 receipt nahi hai. Dono numbers attempt ki ginti hain, kisi broker ka rate nahi.
:::

:::qa
Exactly once amal mein kya hai?
---
Exactly once ka matlab hai effect ek baar hota hai. Raasta phir bhi do baar de sakta hai, kyunki retry wahi at least once hai. Consumer key yaad rakhta hai aur doosri delivery pe effect nahi karta. Idempotency yahi hai: doosri baar chale to naya asar na ho. Koi broker transaction ka feature de sakta hai, aur aap phir bhi poochte ho ki ek baar kaun sa effect cover hai. Product ka naam is sawal ko band nahi karta. Kafka, RabbitMQ, aur SQS teenon pe yahi sawal rehta hai.
:::

:::qa
Ack kaam se pehle ho to kaun si guarantee banti hai?
---
Crash ack ke baad aur kaam se pehle ho to kaam kho sakta hai. Yeh at most once ke kareeb hai, kyunki dubara bhejne ka koi signal nahi bacha. Ack kaam ke baad ho to crash retry laata hai, aur consumer do baar dekh sakta hai. Woh at least once hai. Switch yahi hai. Ise kisi ek product ki screen se mat padho. Ise is lesson ke 1 aur 2 se jodo. 1 attempt hai. 2 do deliveries ki sambhavna hai.
:::

:::qa
Queue aur pub/sub guarantee ko kaise badalte hain?
---
Queue mein ek consumer message leta hai. Queue ek buffer hai jo kaam tab tak rokta hai jab tak worker use na le. Pub/sub mein har subscription ko copy milti hai. Dono mein ek path drop ho sakta hai ya retry se dohra sakta hai. Fanout exactly once nahi banata. Har subscriber ko apna handler chahiye jo doosri delivery pe kaam na kare, agar effect ek baar chahiye. Is lesson ka 2 us path ki do attempts hain, subscribers ki ginti nahi.
:::
