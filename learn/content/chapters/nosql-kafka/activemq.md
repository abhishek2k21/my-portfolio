---
title: "ActiveMQ aur JMS"
slug: activemq
section: nosql-kafka
description: "Queue har message ek consumer ko deta hai. Topic har connected subscriber ko deta hai. Interview ab bhi JMS kehta hai. Koi broker process nahi chal raha."
tags: ["activemq", "jms", "queue", "topic"]
code: java
template: concept
---

## Why it matters

Do workers ek queue par hon to `fee` ek ko jaaye aur `tax` doosre ko. Dono ko dono messages doge to bill do baar banega. `open` har us subscriber ko chahiye jo abhi juda hai, aur baad mein aane wale ko purana `open` nahi milta. Interviewer queue aur topic alag maangta hai, aur naam JMS bolta hai. Asli job mein ek queue har message ek consumer ko deti hai, aur topic sirf connected logon ko copy deta hai.

## Definition

ActiveMQ ek JMS broker hai. Queue har message ek consumer ko deta hai. Topic har message har us subscriber ko deta hai jo pehle se connected hai. Interview ab bhi isko JMS kehte hain. Naya naam Jakarta Messaging hai. English mein queue point-to-point hai aur topic publish-subscribe hai.

Chhota example: ek queue, do messages, do consumers. Print `A:fee` aur `B:tax` hai. Ek topic publish `open` dono connected subscribers ko `A:open` aur `B:open` deta hai.

## How it works

### Queue ek ko deta hai

JMS queue point-to-point hai. Do messages `fee` aur `tax` hain. Do consumers A aur B hain. A ko `fee` milta hai. B ko `tax` milta hai. Ek message do consumers ko nahi jaata. Yeh ActiveMQ queue ka rule hai, aur RabbitMQ queue bhi ek consumer ko ek message deta hai. Farak yeh hai ki RabbitMQ exchange aur binding se route karta hai. ActiveMQ queue ka interview sentence seedha hai: ek message, ek consumer.

Dono consumers ko dono messages de doge to `fee` do baar process ho sakta hai. Assignment isliye ek-ek hai. Kafka consumer group bhi partitions split karta hai, par log rehta hai. Yahan message ek consumer ke lene ke baad queue se hat jaata hai. Naya worker purana `fee` replay nahi karega. Replay chahiye to log. Ek kaam ek haath ko dena ho to queue.

### Topic connected logon ko deta hai

JMS topic publish-subscribe hai. Ek publish `open` hai. A aur B dono pehle se connected hain, isliye dono ko `open` milta hai. Yeh copy hai, split nahi. Queue hota to ek ko `open` milta aur doosra khali rehta. Topic tab lo jab har online subscriber ko wahi khabar chahiye, jaise ek status. Queue tab lo jab kaam baantna ho.

Late subscriber purana topic message nahi dekhta, jab tak durable subscription pehle se set na ho. Yeh chapter durable subscription nahi banata. Jo subscriber publish ke waqt connected hai, use copy milti hai. Jo baad mein aata hai, use woh purana `open` nahi milta. Durable ka matlab hai broker us subscriber ka naam yaad rakhe aur disconnect ke dauran message rakhe. Woh setup alag hai. Yahan dono pehle se jude hain, isliye dono lines `open` hain.

### JMS aur Jakarta Messaging

Purana naam JMS hai, Java Message Service. Naya naam Jakarta Messaging hai. Interview ab bhi JMS bolta hai. Dono ek hi idea hain: queue ek ko, topic sab connected ko. ActiveMQ us broker ka naam hai jo yeh do destinations rakhta hai. RabbitMQ JMS broker nahi hai. Woh exchange, binding, aur ack se kaam karta hai. Queue ka result milta-julta hai. Route ka tarika alag hai. Topic ka result ActiveMQ topic aur RabbitMQ fanout mein milta hai, jab subscribers pehle se bound hon. RabbitMQ topic exchange pattern hai. ActiveMQ topic destination hai. Naam milte hain, object alag hai.

| | ActiveMQ queue | ActiveMQ topic | RabbitMQ |
| --- | --- | --- | --- |
| Kya hai | Ek message, ek consumer | Har connected subscriber ko copy | Exchange, binding, phir queue |
| Syntax | `A:fee` aur `B:tax` | `A:open` aur `B:open` | ack ke baad empty |
| Kab use karo | Do workers, kaam alag | Jo online hai use `open` chahiye | Key ya pattern se route |
| Speed ya memory | Lene ke baad message hat-ta hai | Copies sirf abhi ke subscribers | Ack message hata deta hai |
| Common pitfall | Dono ko dono messages | Late subscriber purana `open` maange | Ise replay log keh dena |

Kaun sa chunoon? Kaam do workers mein ek-ek dena ho to ActiveMQ queue, ya RabbitMQ queue jab route key se ho. Har connected subscriber ko wahi khabar deni ho to ActiveMQ topic. Purana message baad wale ko chahiye to durable subscription, aur yeh chapter use nahi banata. Replay log chahiye to Kafka.

Comment `concept-model` hai. Do arrays hain. Koi ActiveMQ process nahi chal raha. Koi JMS connection nahi khuli. Durable subscription ka code nahi hai.

## Example

Ek queue do messages rakhti hai. A ko dono milenge ya ek, guess karo.

```java QueueSplitDemo.java run
public class QueueSplitDemo {
    public static void main(String[] args) {
        // concept-model: one queue, two consumers, each message goes to one of them.
        String[] messages = {"fee", "tax"};
        String[] consumers = {"A", "B"};
        for (int i = 0; i < messages.length; i++) {
            System.out.println(consumers[i] + ":" + messages[i]);
        }
    }
}
```

A ki line `fee` hai ya `tax`? Guess karo.
**Expected output**

```output
A:fee
B:tax
```

A ko pehla message `fee` milta hai. B ko doosra `tax`. Koi consumer dono nahi leta. Yeh point-to-point hai. RabbitMQ queue bhi ek message ek consumer ko deta hai. Yahan exchange print nahi hua. Sirf split hua.

Ek topic publish `open` hai. B ko `open` milega ya khali, guess karo.

```java TopicFanDemo.java run
public class TopicFanDemo {
    public static void main(String[] args) {
        // concept-model: one topic publish reaches both connected subscribers.
        String message = "open";
        String[] subscribers = {"A", "B"};
        for (String name : subscribers) {
            System.out.println(name + ":" + message);
        }
    }
}
```

Doosri line `B:open` hai ya `B:tax`? Guess karo.
**Expected output**

```output
A:open
B:open
```

Ek publish dono connected subscribers ko gaya. A aur B dono `open` dekhte hain. Yeh copy hai. Queue hota to ek hi line hoti. Late subscriber is list mein nahi hai. Durable subscription nahi bani, isliye baad wala yeh `open` nahi dekhega. Koi broker process nahi chala.

Khud try karo. C publish ke baad connect ho, durable subscription ke bina. C `open` dekhega?

:::answer
Nahi. Topic purana message us subscriber ko nahi deta jo publish ke waqt connected nahi tha, jab tak durable subscription set na ho. Yeh chapter woh subscription nahi banata. A aur B pehle se jude the, isliye unhe `open` mila. C ko nahi milega.
:::

## Common mistakes

- Queue par dono consumers ko `fee` aur `tax` dono de dena. Ek message ek consumer ka hai.
- Topic ko queue samajhna. `open` dono connected ko milta hai, ek ko nahi.
- Late subscriber ko purana `open` dene ki ummeed. Durable subscription is chapter mein nahi bani.
- JMS aur Jakarta Messaging ko do alag products keh dena. Naya naam hai, idea wahi hai.
- ActiveMQ topic ko RabbitMQ topic exchange keh dena. Ek destination hai, doosra pattern hai.

## Summary

- **Queue.** `A:fee` aur `B:tax`. Do messages, do consumers, ek-ek.
- **Topic.** Ek publish `open` dono connected subscribers ko milta hai, `A:open` aur `B:open`.
- **Late.** Baad mein aaya subscriber purana message nahi dekhta. Durable subscription yahan nahi bani.
- **Naam.** Interview JMS kehta hai. Naya naam Jakarta Messaging hai. ActiveMQ woh broker hai.
- **Route.** RabbitMQ exchange se route karta hai. ActiveMQ queue seedha ek consumer ko deta hai.

Yeh course yahin khatam hota hai. DevOps path Git, Linux aur DevOps ke saath aage badhti hai.

## Practice

1. Ek queue, do consumers, messages `fee` aur `tax`. Kaun kya leta hai?

:::answer
A `fee` leta hai. B `tax` leta hai. Print `A:fee` aur `B:tax` hai. Ek message do consumers ko nahi jaata. Dono ko dono de doge to kaam do baar ho sakta hai.
:::

2. Ek topic publish `open` do connected subscribers ko kya deta hai?

:::answer
Dono ko `open`. Print `A:open` aur `B:open` hai. Yeh copy hai, split nahi. Jo subscriber baad mein aata hai, use yeh purana message nahi milta, kyunki durable subscription nahi bani.
:::

## Interview Q&A

:::qa
ActiveMQ queue aur topic mein farak kya hai?
---
Queue har message ek consumer ko deta hai. Do messages par A ko fee milta hai aur B ko tax. Topic har message har us subscriber ko deta hai jo pehle se connected hai. Ek publish open A aur B dono ko milta hai. Queue kaam baantne ke liye hai. Topic online logon ko wahi khabar dene ke liye hai. Late subscriber purana topic message nahi dekhta.
:::

:::qa
JMS aur Jakarta Messaging alag products hain?
---
Nahi. JMS purana naam hai, Java Message Service. Naya naam Jakarta Messaging hai. Interview ab bhi JMS bolta hai. Idea wahi hai: queue ek ko, topic sab connected ko. ActiveMQ us broker ka naam hai jo yeh destinations rakhta hai. Yeh chapter koi connection nahi kholta. Print shape hai.
:::

:::qa
RabbitMQ is queue se alag kaise hai?
---
Dono ek message ek consumer ko de sakte hain. RabbitMQ exchange aur binding se route karta hai, phir ack par message hatata hai. ActiveMQ queue ka interview sentence seedha hai, bina exchange ke. RabbitMQ topic exchange pattern hai. ActiveMQ topic destination hai, har connected subscriber ko copy. Naam milte hain, object alag hai.
:::

:::qa
Late subscriber purana open kyun nahi dekhta?
---
Topic message un subscribers ko jaata hai jo publish ke waqt connected hon. C baad mein aaye to purana open uske paas nahi hai. Durable subscription broker ko naam yaad rakhne deti hai aur disconnect ke dauran message rakhti hai. Yeh chapter woh subscription nahi banata. A aur B pehle se jude the, isliye unhe open mila.
:::
