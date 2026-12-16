---
title: "RabbitMQ broker"
slug: rabbitmq
section: nosql-kafka
description: "Producer exchange par publish karta hai. Binding queue tak route karti hai. Consumer kaam ke baad ack karta hai. Yeh replay log nahi hai. Koi broker process nahi chal raha."
tags: ["rabbitmq", "exchange", "queue", "ack"]
code: java
template: concept
---

## Why it matters

Kafka message padhne ke baad bhi log par rakhta hai, taaki doosra group 0 se dubara padhe. Billing ka fee ek hi consumer ko chahiye, aur kaam khatam hone par message hat jaana chahiye. Consumer ack se pehle mar jaaye to fee queue mein rehna chahiye, doosri baar ke liye. Interviewer exchange, binding, aur ack maangta hai. Asli job mein direct exchange `billing` ko ek queue deta hai, aur ack ke baad woh queue empty hoti hai.

## Definition

RabbitMQ ek broker hai. Producer exchange par publish karta hai. Binding batati hai kaun sa message kis queue mein jaaye. Consumer kaam ke baad ack karta hai. Queue message tab tak rakhti hai jab tak ek consumer use le le. English mein exchange, binding, queue, aur ack yahi naam hain. Yeh replay log nahi hai.

Chhota example: routing key `billing` message `fee` ko ek queue mein daalti hai. Ack ke baad print `fee` phir `empty` hai. Ack se pehle maut par print `waiting` hai.

## How it works

### Exchange route karta hai, queue ek consumer ko deti hai

Producer message khud queue ke naam se nahi baandhta. Woh exchange ko deta hai, routing key ke saath. Binding exchange aur queue ke beech ka rule hai. Direct exchange tab queue ko message deta hai jab routing key binding se match kare. `billing` key `billing` queue mein `fee` daalti hai. `tax` key us binding se nahi milti, isliye woh queue use nahi leti. Is program mein sirf billing match hota hai.

Queue message tab tak rakhti hai jab tak ek consumer use le. Do consumers ek hi queue par hon to har message unmein se ek ko jaata hai, dono ko nahi. Yeh Kafka ke consumer group jaisa split hai, par log nahi. Ack ka matlab hai kaam ho gaya, message hata do. Ack ke baad queue empty hai. Naya reader purana `fee` 0 se nahi padh sakta, kyunki woh rehta nahi. Replay chahiye to Kafka. Ek kaam ek haath ko dena ho to RabbitMQ.

Consumer ack se pehle mar jaaye to message queue mein rehta hai. Print `waiting` hai. Doosra consumer use le sakta hai. Loop mat chalao. Ek baar dekho ki ack nahi hua, isliye message ab bhi hai. Baar baar poll karoge to wahi line repeat hogi aur test hil jaayega. Is chapter mein ek print kaafi hai.

### Direct, fanout, aur topic

Direct exchange routing key ko binding se barabar maangta hai. `billing` sirf billing queue ko jaata hai. `fee` naam ki alag key tabhi jaayegi jab binding bhi `fee` ho. Hamara demo `billing` se `fee` body route karta hai. Key aur body alag hain. Key route karti hai. Body kaam hai.

Fanout exchange har bound queue ko copy deta hai. Routing key ignore hoti hai. Ek publish billing queue aur audit queue dono ko `fee` de sakti hai. Yeh topic pattern nahi hai. Yeh sab ko, bina match ke. Do queues hon to do copies. Ek consumer ek copy leta hai. Doosri copy doosri queue par rehti hai jab tak uska consumer ack na kare.

Topic exchange binding ko pattern maanta hai. `billing.fee` `billing.*` se milta hai. `tax.*` se nahi milta. Star ek word hai. Yeh Kafka topic nahi hai. Kafka topic log ka naam hai. RabbitMQ topic exchange ka type hai, pattern se route karne ke liye. Naam milte hain, kaam nahi. Interview mein dono ko alag bolo.

| | RabbitMQ | Kafka |
| --- | --- | --- |
| Kya hai | Broker, queue ek consumer ko deti hai | Replay log, offset rehta hai |
| Syntax | exchange, binding, phir ack | offset 0, phir offset 1 |
| Kab use karo | Ek kaam, message hate | Kai groups, purani history |
| Speed ya memory | Ack ke baad message nahi rehta | Retention tak disk par rehta hai |
| Common pitfall | Ack se pehle maut, message waiting | Queue samajh kar pop maan lena |

Kaun sa chunoon? Ek consumer kaam kare aur message hat jaaye, to RabbitMQ. Kai readers 0 se dubara padhen, to Kafka. Direct tab jab key barabar honi chahiye. Fanout tab jab har queue ko copy chahiye. Topic exchange tab jab pattern route kare.

Ack ko kaam se pehle mat bhejo. Pehle `fee` process karo, phir ack. Ack pehle ho aur process se pehle crash ho to message gaya aur kaam nahi hua. Yeh at most once jaisa crash point hai. Ack baad mein ho aur crash pehle ho to message `waiting` rehta hai aur doosra consumer dobara karega. Kaam idempotent rakho agar doosri baar nuksan na ho.

Comment `concept-model` hai. `ArrayDeque` queue hai. Koi RabbitMQ process nahi chal raha. Koi socket nahi. Fanout aur topic pattern is program mein print nahi hote. Woh prose ka rule hain.

## Example

Direct exchange `billing` ko route karta hai. Ack ke baad doosri line empty hai ya waiting, guess karo.

```java DirectAckDemo.java run
public class DirectAckDemo {
    public static void main(String[] args) {
        // concept-model: a direct exchange routes billing, then the consumer acks. No broker.
        java.util.ArrayDeque<String> billing = new java.util.ArrayDeque<>();
        String routingKey = "billing";
        if ("billing".equals(routingKey)) billing.add("fee");
        String taken = billing.poll();
        System.out.println(taken);
        System.out.println(billing.isEmpty() ? "empty" : "waiting");
    }
}
```

Pehli line `fee` hai ya `tax`? Guess karo.
**Expected output**

```output
fee
empty
```

Routing key `billing` binding se mili, isliye `fee` queue mein gaya. `poll` consumer ka lena hai. Ack uske baad queue empty hai. `tax` key is if mein nahi aayi. Replay nahi bacha. Naya reader `fee` dubara nahi dekhega.

Consumer ack se pehle marta hai. Line empty hogi ya waiting, guess karo.

```java UnackedDemo.java run
public class UnackedDemo {
    public static void main(String[] args) {
        // concept-model: the consumer dies before ack, so the message stays. No loop.
        java.util.ArrayDeque<String> billing = new java.util.ArrayDeque<>();
        billing.add("fee");
        String seen = billing.peek();
        boolean acked = false;
        if (seen != null && !acked) {
            System.out.println("waiting");
        }
    }
}
```

Ack false hai to message gaya ya ab bhi hai? Guess karo.
**Expected output**

```output
waiting
```

`peek` message dekhta hai aur nahi hatata. `acked` false hai, isliye print `waiting` hai. Loop nahi hai. Doosra consumer isi message ko le sakta hai. Kafka hota to offset rehta aur naya group 0 se padhta. Yahan unacked message ek queue mein pada hai.

Khud try karo. Routing key `tax` ho aur binding sirf `billing` ho. `fee` queue mein jaayega?

:::answer
Nahi. Direct exchange tabhi daalta hai jab key binding se match kare. `tax` `billing` nahi hai, isliye woh queue empty rehti hai. Fanout hota to key ignore hoti aur copy jaati. Topic exchange `billing.*` se `tax.fee` nahi milta.
:::

## Common mistakes

- RabbitMQ ko replay log keh dena. Ack ke baad `fee` nahi rehta. Kafka offset rakhta hai.
- Ack kaam se pehle bhej dena. Crash par message gaya aur kaam nahi hua.
- Ack se pehle ki maut par message ko lost keh dena. Woh `waiting` rehta hai.
- Topic exchange ko Kafka topic samajhna. Pattern route karta hai. Log ka naam nahi hai.
- Unacked message par loop chala dena. Ek baar `waiting` kaafi hai.

## Summary

- **Exchange.** Producer publish karta hai. Direct binding `billing` ko `fee` deti hai.
- **Ack.** Kaam ke baad ack queue ko `empty` kar deta hai. Message replay ke liye nahi bachta.
- **Waiting.** Ack se pehle maut par message ab bhi hai. Doosra consumer use le sakta hai.
- **Teen route.** Direct key match. Fanout har queue ko copy. Topic exchange pattern.
- **Log nahi.** Kai groups ko 0 se dubara padhna ho to Kafka. Ek haath ko kaam dena ho to queue.

Agla chapter ActiveMQ hai, jahan JMS queue ek consumer ko deta hai aur topic har connected subscriber ko.

## Practice

1. Direct exchange `billing` route kare aur consumer ack kare to kya print hota hai?

:::answer
`fee` phir `empty`. Key binding se mili, body queue mein gayi, aur ack ne use hata diya. Naya reader us `fee` ko 0 se nahi padh sakta. Yeh replay log nahi hai.
:::

2. Consumer ack se pehle mar jaaye to kya print hota hai?

:::answer
`waiting`. `peek` message hatata nahi. `acked` false hai. Loop nahi chalta. Doosra consumer wahi message le sakta hai. Ack pehle hota to message lost hota, kaam se pehle.
:::

## Interview Q&A

:::qa
RabbitMQ aur Kafka mein farak kya hai?
---
RabbitMQ ek broker hai. Exchange binding se queue tak route karta hai, aur ek consumer ack ke baad message hata deta hai. Kafka replay log hai. Offset rehta hai aur doosra group 0 se dubara padhta hai. Ek kaam ek haath ko dena ho to queue. Kai readers ko history deni ho to log. Ack ke baad `fee` empty hai, replay nahi.
:::

:::qa
Direct, fanout, aur topic exchange alag kaise hain?
---
Direct routing key ko binding se barabar maangta hai. `billing` billing queue ko jaata hai. Fanout har bound queue ko copy deta hai aur key ignore karta hai. Topic exchange pattern maanta hai. `billing.fee` `billing.*` se milta hai aur `tax.*` se nahi. Yeh Kafka topic nahi hai. Kafka topic log ka naam hai.
:::

:::qa
Ack se pehle consumer mare to message kahan hai?
---
Queue mein, `waiting`. `peek` use hatata nahi jab ack false ho. Doosra consumer use le sakta hai. Loop mat chalao. Ack kaam se pehle bhej doge aur crash ho jaaye to message gaya aur kaam nahi hua. Kaam idempotent rakho agar doosri delivery nuksan na kare.
:::

:::qa
Yeh chapter broker kyun nahi chala raha?
---
`ArrayDeque` memory ki queue hai. Port nahi khula. Comment `concept-model` hai. Direct route aur ack ka shape print hota hai. Fanout aur topic pattern prose mein hain, is program ki line nahi. Koi RabbitMQ process nahi chal raha. `fee` aur `empty` fixed output hain.
:::
