---
title: "RabbitMQ"
slug: rabbitmq
section: nosql-kafka
description: "Direct exchange routing key billing se queue tak pahunchta hai. Message basicAck tak unacknowledged rehta hai."
tags: ["rabbitmq", "amqp", "ack"]
code: none
template: concept
---

## Why it matters

Kafka message ko log par chhodta hai, isliye doosra group use dubara padh sakta hai. Billing ka `fee` ek queue ko chahiye, aur kaam ke baad delivery acknowledge honi chahiye. Process `basicAck` se pehle gir jaaye to broker us message ko dubara de sakta hai. Interviewer exchange, binding, aur ack alag poochta hai. Asli job mein direct exchange routing key `billing` ko ek queue deta hai, aur `basicAck` us delivery ko acknowledge karta hai.

## Definition

RabbitMQ ek message broker hai. Producer exchange par publish karta hai. Binding batati hai kaun si routing key kis queue mein jaayegi. Consumer `basicConsume` se message leta hai. `autoAck` false ho to delivered message `basicAck` tak unacknowledged rehta hai. English mein in naam ko exchange, binding, queue, aur acknowledgement kehte hain.

Chhota example: exchange `desk` type `direct` hai. Queue `billing.q` routing key `billing` se bandi hai. Body `fee` us queue mein jaati hai. `basicAck(deliveryTag, false)` usi ek delivery ko acknowledge karta hai.

## How it works

### Exchange route karta hai, queue message rakhti hai

Producer queue ka naam khud address ki tarah publish nahi karta. Woh exchange ka naam aur routing key deta hai. `exchangeDeclare("desk", "direct")` exchange `desk` ko direct type se banata hai. Direct ka matlab hai routing key binding key ke barabar honi chahiye. `queueDeclare("billing.q", true, false, false, null)` queue banata hai. Pehla `true` durable hai, isliye broker restart ke baad queue ka naam rehta hai. Doosra `false` exclusive hai, isliye queue sirf is connection ki nahi hai. Teesra `false` auto-delete hai, isliye aakhri consumer ke jaate hi queue gayab nahi hoti. `queueBind("billing.q", "desk", "billing")` binding likhta hai. Key `billing` hi is queue tak jaayegi.

`basicPublish("desk", "billing", null, body)` body ko exchange `desk` par key `billing` ke saath bhejta hai. Direct exchange bound queues dekhta hai. Jis binding ki key `billing` hai, us queue ko message milta hai. Key `tax` is binding se nahi milti, isliye `billing.q` use nahi leti. Koi binding match na kare to message unroutable hota hai aur default par drop ho jaata hai. Isliye bind publish se pehle hona chahiye. Body `fee` kaam hai. Key route hai. Dono ko ek shabd mat samjho.

Queue message tab tak rakhti hai jab tak koi consumer use le. Do consumers ek hi queue par hon to har message unmein se ek ko jaata hai. Dono ko copy nahi milti. Yeh fanout nahi hai. Fanout exchange ka kaam hai. Queue ka kaam ek delivery hai.

### basicAck tak message unacknowledged rehta hai

`basicConsume("billing.q", false, callback)` mein doosra argument `autoAck` hai. `false` ka matlab broker delivery par khud acknowledge nahi karta. Message consumer ke paas pahunch chuka hota hai, phir bhi woh unacked set mein rehta hai. Callback `delivery.getEnvelope().getDeliveryTag()` padhta hai. Woh tag is channel par is delivery ka number hai. `basicAck(deliveryTag, false)` usi tag ko acknowledge karta hai. Doosra `false` multiple band karta hai, isliye us tag se pehle ke saare unacked messages ek saath acknowledge nahi hote. Ek message, ek ack.

Kaam pehle chalta hai, ack baad mein. Ack pehle bhej doge aur process uske baad gir jaaye to broker message ko hata chuka hota hai aur kaam adhoora reh jaata hai. Ack ko kaam ke baad rakho. `fee` likh lo, phir `basicAck` call karo.

Process `basicAck` se pehle crash ho jaaye to message unacknowledged rehta hai. Connection band hote hi broker use dubara de sakta hai. Doosra consumer wahi `fee` phir se paata hai. Yeh `poll()` nahi hai. Local queue se ek item nikaal kar gayab kar dena aur broker ka redelivery alag kaam hain. Broker message ko tab tak apne paas maanta hai jab tak ack na aaye.

### Fanout, direct, aur topic

Fanout har bound queue ko copy deta hai. Routing key ignore hoti hai. Ek publish `billing.q` aur `audit.q` dono ko `fee` de sakti hai, chahe key kuch bhi ho. Do queues do copies hain. Har copy ka apna ack hota hai. Ek queue ka ack doosri copy ko nahi hataata.

Direct barabar maangta hai. Key `billing` sirf un queues ko jaati hai jin ki binding `billing` hai. `billing.fee` match nahi karta, kyunki extra word hai. Typo ho to message drop ho sakta hai. Is chapter ka billing path isi type par hai, kyunki key ek shabd hai aur ek queue use leti hai.

Topic binding ko pattern maanta hai. `*` ek word hai. `#` zero ya zyada words hain. `billing.fee` pattern `billing.*` se milta hai. `tax.*` se nahi milta. Yeh Kafka topic nahi hai. Kafka mein topic log ka naam hai. RabbitMQ mein topic exchange ka type hai. Naam milta hai, object nahi milta. Pattern galat ho to message unroutable reh jaata hai, jaise direct mein galat key.

| | Fanout | Direct | Topic |
| --- | --- | --- | --- |
| Kya hai | Har bound queue ko copy | Key binding ke barabar | Key pattern se match |
| Syntax | `exchangeDeclare(..., "fanout")` | `exchangeDeclare(..., "direct")` | `exchangeDeclare(..., "topic")` |
| Kab use karo | Audit aur billing dono ko wahi body | Routing key `billing` ek queue ko | `billing.*` jaisi key |
| Speed ya memory | Ek publish, kai copies | Match hui queues ko ek-ek copy | Pattern check, phir match ko copy |
| Common pitfall | Key ka asar maan lena | Typo par message drop | Ise Kafka topic samajh lena |

Billing ke liye direct chuno, kyunki routing key `billing` usi binding se milti hai aur fanout ya topic yahan extra copy ya pattern maangte hain.

Yeh page broker start nahi karti.

## Example

Routing key `billing` hai aur `autoAck` false hai. Consumer body padh kar `basicAck` karega ya message unacked reh jaayega, yeh pehle guess karo.

```java
import com.rabbitmq.client.Channel;
import com.rabbitmq.client.Connection;
import com.rabbitmq.client.ConnectionFactory;
import com.rabbitmq.client.DeliverCallback;
import java.nio.charset.StandardCharsets;

public class BillingAck {
    public static void main(String[] args) throws Exception {
        ConnectionFactory factory = new ConnectionFactory();
        factory.setHost("localhost");
        Connection connection = factory.newConnection();
        Channel channel = connection.createChannel();
        channel.exchangeDeclare("desk", "direct");
        channel.queueDeclare("billing.q", true, false, false, null);
        channel.queueBind("billing.q", "desk", "billing");
        channel.basicPublish("desk", "billing", null, "fee".getBytes(StandardCharsets.UTF_8));
        DeliverCallback callback = (consumerTag, delivery) -> {
            String body = new String(delivery.getBody(), StandardCharsets.UTF_8);
            long deliveryTag = delivery.getEnvelope().getDeliveryTag();
            channel.basicAck(deliveryTag, false);
            System.out.println(body);
        };
        channel.basicConsume("billing.q", false, callback);
    }
}
```

Neeche ka result sample hai.

```output
fee
```

`exchangeDeclare` direct banata hai. `queueBind` key `billing` lagata hai. `basicPublish` body `fee` usi key par bhejta hai. `basicConsume` ka `false` autoAck band karta hai. Callback tag lekar `basicAck(deliveryTag, false)` call karta hai. Uske baad hi broker is delivery ko acknowledge maanta hai. Print `fee` body hai.

Ab wahi delivery, par callback `basicAck` se pehle ruk jaata hai. Broker message ko redeliver karega ya use gayab maanega, yeh pehle guess karo.

```java
DeliverCallback callback = (consumerTag, delivery) -> {
    String body = new String(delivery.getBody(), StandardCharsets.UTF_8);
    long deliveryTag = delivery.getEnvelope().getDeliveryTag();
    if ("fee".equals(body)) {
        throw new IllegalStateException("worker stopped");
    }
    channel.basicAck(deliveryTag, false);
};
channel.basicConsume("billing.q", false, callback);
```

```output
fee
```

`fee` par exception `basicAck` se pehle udti hai. Tag acknowledge nahi hota. Process ya channel girte hi broker unacked `fee` ko dubara de sakta hai. Doosri delivery ki body phir `fee` hoti hai. Yeh `poll()` nahi hai, kyunki message local list se nikal kar khatam nahi hua. Woh broker ke paas unacknowledged pada raha.

Khud try karo. Binding `billing` hai aur publish ki routing key `tax` hai. `billing.q` ko `fee` kyun nahi milta?

:::answer
Direct exchange tabhi queue ko message deta hai jab routing key binding key ke barabar ho. `tax` `billing` nahi hai, isliye `billing.q` is publish ko nahi leti. Koi aur binding na ho to message unroutable hota hai. Fanout hota to key ignore hoti aur copy jaati. Topic tab jaata jab pattern match kare.
:::

## Common mistakes

- `basicAck` se pehle crash ko lost message keh dena. Message unacked rehta hai, aur broker use redeliver kar sakta hai.
- `ArrayDeque.poll()` ko receive maan lena. Woh local item hata deta hai. Broker ka redelivery `poll()` nahi hai.
- Ack ko kaam se pehle bhej dena. Broker message hata chuka hota hai aur kaam adhoora reh jaata hai.
- Topic exchange ko Kafka topic keh dena. Yahan topic pattern se route karta hai.
- Direct key mein typo chhod dena. Match na ho to message drop ho sakta hai.

## Summary

- **Direct.** `exchangeDeclare` type `direct` banata hai, aur `queueBind` key `billing` se `billing.q` ko jodta hai.
- **Publish.** `basicPublish` body `fee` exchange `desk` aur key `billing` par bhejta hai.
- **autoAck.** `basicConsume` ka `false` delivery ko khud acknowledge nahi karta.
- **basicAck.** `basicAck(deliveryTag, false)` usi ek tag ko acknowledge karta hai.
- **Crash.** `basicAck` se pehle girne par message unacked rehta hai, isliye broker use dubara de sakta hai.

Agla chapter ActiveMQ hai, jahan JMS queue ek consumer ko deta hai aur topic har subscribed consumer ko copy deta hai.

## Practice

1. `autoAck` false hai aur callback `basicAck(deliveryTag, false)` call karta hai. Broker is delivery ko kab acknowledge maanta hai?

:::answer
`basicAck` ke call ke baad. `basicConsume` ka `false` auto-ack band karta hai, isliye delivery akeli acknowledge nahi hoti. Doosra `false` sirf is tag ko acknowledge karta hai, usse pehle ke saare tags ko nahi. Body `fee` tabhi safely hati hai jab yeh call ho chuki ho.
:::

2. Worker `basicAck` se pehle crash ho jaaye to `fee` kahan rehta hai?

:::answer
Message unacknowledged rehta hai. Broker use gayab nahi maanta. Connection band hote hi woh `fee` ko dubara de sakta hai. Yeh `poll()` nahi hai, kyunki kisi local list se item nikal kar delete nahi hua. Ack kaam ke baad hona chahiye, kaam se pehle nahi.
:::

## Interview Q&A

:::qa
Direct, fanout, aur topic exchange alag kaise hain?
---
Direct routing key ko binding key ke barabar maangta hai. `billing` sirf `billing` wali queue ko jaata hai. Fanout har bound queue ko copy deta hai aur key ignore karta hai. Topic pattern maanta hai. `billing.fee` `billing.*` se milta hai aur `tax.*` se nahi milta. Topic exchange Kafka ka topic nahi hai.
:::

:::qa
autoAck false aur basicAck(deliveryTag, false) ka matlab kya hai?
---
`basicConsume` ka `false` kehta hai ki broker delivery par khud ack na kare. Message consumer tak pahunch kar bhi unacknowledged rehta hai. `basicAck` pehla argument delivery tag hai. Doosra `false` sirf usi tag ko acknowledge karta hai. `true` hota to us tag tak ke saare unacked messages ek saath acknowledge ho jaate.
:::

:::qa
basicAck se pehle crash ho to message kya hota hai?
---
Message unacknowledged rehta hai, isliye broker use dubara de sakta hai. Doosri delivery ki body phir `fee` hoti hai. Yeh `poll()` nahi hai. Local queue se item nikaalna message ko turant gayab kar deta hai. Broker tab tak message ka maalik rehta hai jab tak ack na aaye. Ack ko kaam ke baad rakho.
:::

:::qa
Binding publish se pehle kyun honi chahiye?
---
Direct exchange message ko tabhi queue mein daalta hai jab routing key kisi binding se mile. `queueBind` key `billing` lagata hai, isliye `basicPublish` usi key par `fee` ko `billing.q` tak pahunchata hai. Bind na ho to message unroutable hota hai aur default par drop ho jaata hai. Key `tax` is binding se nahi milti.
:::
