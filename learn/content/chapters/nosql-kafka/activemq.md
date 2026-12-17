---
title: "ActiveMQ"
slug: activemq
section: nosql-kafka
description: "JMS queue ek message ek consumer ko deta hai. Topic har pehle se subscribed consumer ko open deta hai."
tags: ["activemq", "jms", "queue", "topic"]
code: none
template: concept
---

## Why it matters

Do workers ek queue par hon to `fee` unmein se ek ko milna chahiye, warna bill do baar ban sakta hai. `open` har us consumer ko chahiye jo send se pehle subscribe kar chuka ho. Interviewer queue aur topic ko alag poochta hai, aur naam aksar JMS bolta hai. Asli job mein `desk.billing` ek message ek consumer ko deti hai, aur `desk.status` har connected subscriber ko `open` ki copy deti hai.

## Definition

ActiveMQ ek JMS broker hai. Queue har message ek consumer ko deta hai. Topic har message un consumers ko deta hai jo pehle se subscribe kar chuke hain. English mein queue ko point-to-point kehte hain aur topic ko publish-subscribe kehte hain. Interview ab bhi JMS kehta hai. Naya package naam Jakarta Messaging hai. Is chapter ka client classic `javax.jms` calls dikhata hai.

Chhota example: queue `desk.billing` par body `fee` ek consumer tak jaati hai. Topic `desk.status` par body `open` do pehle se jude consumers dono ko milti hai.

## How it works

### Connection, session, aur destination

`ActiveMQConnectionFactory` broker ka URL leti hai. `tcp://localhost:61616` classic OpenWire port hai. `createConnection` connection banata hai. `connection.start()` delivery shuru karta hai. Start ke bina consumer `receive` par wait karta rehta hai, chahe producer message bhej chuka ho. Start isliye producer se pehle ya receive se pehle hona chahiye. Is sample mein start session se pehle hai.

`createSession(false, Session.AUTO_ACKNOWLEDGE)` do cheezein set karta hai. `false` ka matlab session transacted nahi hai, isliye har send apna message turant broker ko deta hai. `AUTO_ACKNOWLEDGE` ka matlab `receive` safal hote hi session us delivery ko acknowledge kar deta hai. Aap yahan `basicAck` khud nahi likhte. RabbitMQ wala manual ack pichhle chapter ka rule hai. Yahan session mode ack ka kaam karta hai.

Destination do tarah ki hoti hai. `createQueue("desk.billing")` queue banata hai. `createTopic("desk.status")` topic banata hai. Producer `createProducer` se us destination par banta hai. `createTextMessage("fee")` body ko text message banata hai. `send` use broker tak pahunchata hai. Consumer `createConsumer` se usi destination par lagta hai. `receive(1000)` ek second tak message ka wait karta hai. Time khatam ho aur message na ho to `null` aata hai.

### Queue ek consumer ko deta hai

Queue point-to-point hai. Ek `fee` do consumers ko nahi milta. Broker unmein se ek ko message deta hai. Doosra consumer usi `fee` ko nahi dekhta. Do messages hon to woh do deliveries hain, aur har delivery ek consumer leta hai. Dono ko dono messages de doge to `fee` do baar process ho sakta hai. Isliye queue tab lo jab kaam ek haath ko dena ho.

Message queue par tab tak rukta hai jab tak koi consumer use le. Consumer baad mein connect kare, tab bhi pending `fee` use mil sakta hai, jab tak message expire na ho. Yeh topic se bada farak hai. Topic purana `open` late subscriber ko apne aap nahi deta.

Sample mein ek consumer `desk.billing` par `fee` padhta hai. Doosra consumer usi message ki doosri copy print nahi karta, kyunki copy banti hi nahi. Arrays mein `A:fee` aur `B:fee` rakhna yeh rule nahi dikhata. Asli client `receive` se ek body lata hai.

### Topic tabhi deta hai jab subscriber pehle se juda ho

Topic publish-subscribe hai. `createConsumer` topic par subscribe karta hai. Dono consumers send se pehle ban chuke hain, isliye dono `open` paate hain. Yeh split nahi hai. Yeh do copies hain. Queue hota to ek consumer `open` leta aur doosra `null` dekh sakta tha. Topic tab lo jab har online listener ko wahi khabar chahiye, jaise ek status.

Send se pehle subscribe na ho to woh consumer `open` miss kar deta hai. Broker use uske liye rok kar nahi rakhta. Durable subscription alag setup hai, jisme broker subscriber ka naam yaad rakhta hai. Yeh chapter durable subscription nahi banata. Yahan dono consumers pehle se lage hain, isliye dono lines `open` hain.

`AUTO_ACKNOWLEDGE` har consumer ki apni copy par lagta hai. Ek consumer ka receive doosri copy ko acknowledge nahi karta. Dono ko apna `receive` chahiye. Ek hi `receive` doosre subscriber ki body nahi lautata.

| | Queue | Topic |
| --- | --- | --- |
| Kya hai | Ek message ek consumer ko | Har subscribed consumer ko copy |
| Syntax | `createQueue("desk.billing")` | `createTopic("desk.status")` |
| Kab use karo | `fee` ek worker process kare | `open` har online listener sun le |
| Speed ya memory | Ek delivery, phir message queue se hat jaata hai | Har subscriber ko alag copy |
| Common pitfall | Dono consumers ko wahi `fee` dena | Send ke baad subscribe karna |

Kaam ek consumer ko dena ho to queue chuno, aur har pehle se jude listener ko wahi khabar deni ho to topic chuno, kyunki queue ek delivery deta hai aur topic copy deta hai.

Yeh page broker start nahi karti.

## Example

Queue `desk.billing` par ek `fee` jaata hai. `receive` `fee` dikhayega ya doosri copy bhi banegi, yeh pehle guess karo.

```java
import javax.jms.Connection;
import javax.jms.ConnectionFactory;
import javax.jms.MessageConsumer;
import javax.jms.MessageProducer;
import javax.jms.Queue;
import javax.jms.Session;
import javax.jms.TextMessage;
import org.apache.activemq.ActiveMQConnectionFactory;

public class QueueFee {
    public static void main(String[] args) throws Exception {
        ConnectionFactory factory = new ActiveMQConnectionFactory("tcp://localhost:61616");
        Connection connection = factory.createConnection();
        connection.start();
        Session session = connection.createSession(false, Session.AUTO_ACKNOWLEDGE);
        Queue queue = session.createQueue("desk.billing");
        MessageProducer producer = session.createProducer(queue);
        MessageConsumer consumer = session.createConsumer(queue);
        producer.send(session.createTextMessage("fee"));
        TextMessage message = (TextMessage) consumer.receive(1000);
        System.out.println(message.getText());
    }
}
```

Neeche ka result sample hai.

```output
fee
```

Factory `tcp://localhost:61616` se banti hai. `start` delivery kholta hai. Session transacted nahi hai, aur mode `AUTO_ACKNOWLEDGE` hai. Producer `fee` queue `desk.billing` par bhejta hai. Ek consumer `receive` se wahi text padhta hai. Doosra consumer is code mein hai hi nahi, kyunki yeh message usi ek delivery ka hai. Doosra haath isi `fee` ko nahi dekhega.

Topic par do consumers pehle se subscribed hain. Dono `open` paayenge ya sirf ek, yeh pehle guess karo.

```java
import javax.jms.Connection;
import javax.jms.ConnectionFactory;
import javax.jms.MessageConsumer;
import javax.jms.MessageProducer;
import javax.jms.Session;
import javax.jms.TextMessage;
import javax.jms.Topic;
import org.apache.activemq.ActiveMQConnectionFactory;

public class TopicOpen {
    public static void main(String[] args) throws Exception {
        ConnectionFactory factory = new ActiveMQConnectionFactory("tcp://localhost:61616");
        Connection connection = factory.createConnection();
        connection.start();
        Session session = connection.createSession(false, Session.AUTO_ACKNOWLEDGE);
        Topic topic = session.createTopic("desk.status");
        MessageConsumer first = session.createConsumer(topic);
        MessageConsumer second = session.createConsumer(topic);
        MessageProducer producer = session.createProducer(topic);
        producer.send(session.createTextMessage("open"));
        TextMessage left = (TextMessage) first.receive(1000);
        TextMessage right = (TextMessage) second.receive(1000);
        System.out.println(left.getText());
        System.out.println(right.getText());
    }
}
```

```output
open
open
```

`first` aur `second` send se pehle `createConsumer` se jude hain. Producer `open` topic `desk.status` par bhejta hai. Dono `receive` apni copy padhte hain. Lines dono `open` hain. Yeh queue jaisa split nahi hai. Jo consumer send ke baad banta, use yeh purana `open` nahi milta.

Khud try karo. `desk.billing` par do consumers hon aur ek `fee` jaaye. Kitne consumers `fee` print karenge?

:::answer
Ek consumer print karega. Queue ek message ek consumer ko deta hai. Doosra consumer usi `fee` ki copy nahi paata. Topic hota to dono `fee` print karte, agar dono send se pehle subscribe kar chuke hote. Yahan destination queue hai, isliye delivery ek hai.
:::

## Common mistakes

- Queue par do consumers ko wahi `fee` de dena. Bill do baar ban sakta hai.
- Topic consumer ko send ke baad banana. Woh `open` miss kar deta hai.
- `connection.start()` bhool jaana. `receive` message ke aane par bhi khali wait karta rehta hai.
- `AUTO_ACKNOWLEDGE` ko RabbitMQ ke `basicAck` jaisa manual call samajh lena. Yahan session `receive` ke baad acknowledge karta hai.
- Durable subscription ke bina late subscriber ko purana `open` dene ki ummeed rakhna.

## Summary

- **Queue.** `desk.billing` par `fee` ek consumer ko milta hai, aur doosra consumer wahi message nahi dekhta.
- **Topic.** `desk.status` par do pehle se jude consumers dono `open` paate hain.
- **Start.** `connection.start()` delivery kholta hai, isliye `receive` message dekh sakta hai.
- **Session.** `createSession(false, Session.AUTO_ACKNOWLEDGE)` transacted nahi hai, aur receive ke baad acknowledge hota hai.
- **Late listener.** Send ke baad bana consumer purana topic message apne aap nahi paata.

Yeh course yahin khatam hota hai, aur DevOps path par agla course Git, Linux and DevOps hai.

## Practice

1. `desk.billing` par ek `fee` send ho aur ek consumer `receive` kare. Print kya hai, aur doosra consumer wahi body kyun nahi paata?

:::answer
Print `fee` hai. Queue is message ko ek consumer ko deta hai. Doosra consumer usi delivery ki copy nahi dekhta. Do consumers ko dono ko `fee` dena bill ko do baar chala sakta hai. Topic par copy tab banti hai jab destination topic ho aur subscriber pehle se juda ho.
:::

2. Topic par `second` consumer send ke baad bane to `open` use kyun nahi milta?

:::answer
Topic message un consumers ko jaata hai jo send se pehle subscribe kar chuke hon. Baad mein bana consumer us purane `open` ke liye line mein nahi hai. Durable subscription is chapter mein banti nahi hai. Dono lines `open` tab hain jab `first` aur `second` dono `createConsumer` send se pehle call ho chuka ho.
:::

## Interview Q&A

:::qa
JMS queue aur topic mein farak kya hai?
---
Queue ek message ek consumer ko deta hai. `desk.billing` par `fee` ek `receive` mein aata hai, aur doosra consumer wahi body nahi dekhta. Topic har us consumer ko copy deta hai jo pehle se subscribed hai. `desk.status` par `open` dono consumers ko milta hai. Queue kaam ek haath ko deta hai. Topic status har online listener ko deta hai.
:::

:::qa
connection.start session se pehle kyun hai?
---
`start` delivery kholta hai. Bina start ke consumer `receive` par wait karta rehta hai, chahe `fee` ya `open` broker tak pahunch chuka ho. Is sample mein `connection.start()` session banane se pehle call hota hai. Producer baad mein `send` karta hai, aur `receive` tab message dekh sakta hai.
:::

:::qa
AUTO_ACKNOWLEDGE kya karta hai?
---
`createSession` ka doosra argument `Session.AUTO_ACKNOWLEDGE` hai. `receive` jab message lautata hai, session us delivery ko acknowledge kar deta hai. Aap alag `basicAck` nahi likhte. Pehla argument `false` hai, isliye session transacted nahi hai aur send turant broker ko jaata hai. Topic par har consumer apni copy khud receive karta hai.
:::

:::qa
Do consumers topic par open kyun dono paate hain?
---
Dono `createConsumer` send se pehle topic `desk.status` par lagte hain. Producer `open` bhejta hai. Topic har subscribed consumer ko copy deta hai, isliye dono `receive` `open` laute hain. Queue hota to ek hi consumer body leta. Jo consumer send ke baad subscribe kare, use yeh purana `open` nahi milta.
:::
