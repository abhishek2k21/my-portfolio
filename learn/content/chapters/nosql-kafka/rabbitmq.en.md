---
title: "RabbitMQ"
slug: rabbitmq
section: nosql-kafka
description: "A direct exchange routes the billing key to a queue. The message stays unacknowledged until basicAck."
tags: ["rabbitmq", "amqp", "ack"]
code: none
template: concept
---

## Why it matters

Kafka leaves a message on a log, so another group can read it again. The billing `fee` belongs to one queue, and the delivery should be acknowledged after the work. If the process dies before `basicAck`, the broker can hand that message out again. An interviewer asks for the exchange, the binding, and the ack as separate ideas. Where you'll see this in a real job, a direct exchange gives the routing key `billing` to one queue, and `basicAck` acknowledges that delivery.

## Definition

RabbitMQ is a message broker. A producer publishes to an exchange. A binding says which routing key enters which queue. A consumer takes the message with `basicConsume`. When `autoAck` is false, a delivered message stays unacknowledged until `basicAck`. In English those names are exchange, binding, queue, and acknowledgement.

A small example: the exchange `desk` is type `direct`. The queue `billing.q` is bound with the routing key `billing`. The body `fee` enters that queue. `basicAck(deliveryTag, false)` acknowledges that one delivery.

## How it works

### The exchange routes, and the queue holds the message

A producer does not publish with the queue name as the only address. It gives the exchange name and a routing key. `exchangeDeclare("desk", "direct")` creates the exchange `desk` with type direct. Direct means the routing key must equal the binding key. `queueDeclare("billing.q", true, false, false, null)` creates the queue. The first `true` is durable, so the queue name remains after a broker restart. The second `false` is exclusive, so the queue is not private to this connection. The third `false` is auto-delete, so the queue does not vanish the moment the last consumer leaves. `queueBind("billing.q", "desk", "billing")` writes the binding. Only the key `billing` reaches this queue.

`basicPublish("desk", "billing", null, body)` sends the body to the exchange `desk` with the key `billing`. The direct exchange looks at the bound queues. The queue whose binding key is `billing` receives the message. The key `tax` does not equal that binding, so `billing.q` does not take it. If no binding matches, the message is unroutable and is dropped by default. That is why the bind should exist before the publish. The body `fee` is the work. The key is the route. Do not treat them as one word.

A queue holds a message until some consumer takes it. When two consumers sit on one queue, each message goes to one of them. They do not both get a copy. That is not fanout. Fanout is an exchange's job. The queue's job is one delivery.

### The message stays unacknowledged until basicAck

In `basicConsume("billing.q", false, callback)` the second argument is `autoAck`. `false` means the broker does not acknowledge the delivery by itself. The message has already reached the consumer, and it still sits in the unacked set. The callback reads `delivery.getEnvelope().getDeliveryTag()`. That tag is the number of this delivery on this channel. `basicAck(deliveryTag, false)` acknowledges that tag. The second `false` turns multiple off, so every unacked message before that tag is not acknowledged together. One message, one ack.

The work runs first, and the ack runs after. If you send the ack first and the process dies after that, the broker has already removed the message and the work is left half done. Keep the ack after the work. Write the `fee`, then call `basicAck`.

If the process crashes before `basicAck`, the message stays unacknowledged. When the connection closes, the broker can deliver it again. Another consumer receives the same `fee`. That is not `poll()`. Removing an item from a local queue and the broker's redelivery are different jobs. The broker still owns the message until the ack arrives.

### Fanout, direct, and topic

Fanout gives a copy to every bound queue. The routing key is ignored. One publish can give `fee` to both `billing.q` and `audit.q`, whatever the key is. Two queues are two copies. Each copy has its own ack. An ack on one queue does not remove the other copy.

Direct demands an equal key. The key `billing` goes only to queues whose binding is `billing`. `billing.fee` does not match, because of the extra word. A typo can drop the message. The billing path in this chapter uses this type, because the key is one word and one queue takes it.

Topic treats the binding as a pattern. `*` is one word. `#` is zero or more words. `billing.fee` matches the pattern `billing.*`. It does not match `tax.*`. This is not a Kafka topic. In Kafka a topic is the name of a log. In RabbitMQ topic is a type of exchange. The name matches, and the object does not. A wrong pattern leaves the message unroutable, the same way a wrong key does for direct.

| | Fanout | Direct | Topic |
| --- | --- | --- | --- |
| What it is | A copy for every bound queue | Key equals the binding | Key matches a pattern |
| Syntax | `exchangeDeclare(..., "fanout")` | `exchangeDeclare(..., "direct")` | `exchangeDeclare(..., "topic")` |
| When to use | The same body for audit and billing | Routing key `billing` to one queue | A key such as `billing.*` |
| Speed or memory | One publish, many copies | One copy for each matching queue | A pattern check, then a copy per match |
| Common pitfall | Assuming the key still matters | A typo drops the message | Calling it a Kafka topic |

Pick direct for billing, because the routing key `billing` equals that binding, while fanout and topic ask for an extra copy or a pattern here.

This page does not start a broker.

## Example

The routing key is `billing` and `autoAck` is false. Guess whether the consumer will read the body and call `basicAck`, or leave the message unacked, before you read the result.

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

The result below is a sample.

```output
fee
```

`exchangeDeclare` creates a direct exchange. `queueBind` attaches the key `billing`. `basicPublish` sends the body `fee` on that key. The `false` on `basicConsume` turns autoAck off. The callback takes the tag and calls `basicAck(deliveryTag, false)`. Only after that does the broker treat this delivery as acknowledged. The printed `fee` is the body.

Now the same delivery, but the callback stops before `basicAck`. Guess whether the broker will redeliver the message or treat it as gone, before you read the next result.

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

On `fee` the exception fires before `basicAck`. The tag is not acknowledged. When the process or the channel drops, the broker can deliver the unacked `fee` again. The body of the second delivery is `fee` again. That is not `poll()`, because the message was not removed from a local list and finished. It stayed unacknowledged with the broker.

Try it yourself. The binding is `billing` and the publish routing key is `tax`. Why does `billing.q` not receive `fee`?

:::answer
A direct exchange gives the message to a queue only when the routing key equals the binding key. `tax` is not `billing`, so `billing.q` does not take this publish. If no other binding exists, the message is unroutable. Fanout would ignore the key and send a copy. Topic sends it only when the pattern matches.
:::

## Common mistakes

- Calling a crash before `basicAck` a lost message. The message stays unacked, and the broker can redeliver it.
- Treating `ArrayDeque.poll()` as the receive. That removes a local item. Broker redelivery is not `poll()`.
- Sending the ack before the work. The broker has already removed the message and the work is left half done.
- Calling a topic exchange a Kafka topic. Here topic routes by a pattern.
- Leaving a typo in a direct key. With no match, the message can be dropped.

## Summary

- **Direct.** `exchangeDeclare` creates type `direct`, and `queueBind` joins `billing.q` with the key `billing`.
- **Publish.** `basicPublish` sends the body `fee` to the exchange `desk` with the key `billing`.
- **autoAck.** The `false` on `basicConsume` does not acknowledge the delivery by itself.
- **basicAck.** `basicAck(deliveryTag, false)` acknowledges that one tag.
- **Crash.** A crash before `basicAck` leaves the message unacked, so the broker can deliver it again.

The next chapter is ActiveMQ, where a JMS queue gives a message to one consumer and a topic gives a copy to every subscribed consumer.

## Practice

1. `autoAck` is false and the callback calls `basicAck(deliveryTag, false)`. When does the broker treat this delivery as acknowledged?

:::answer
After the `basicAck` call. The `false` on `basicConsume` turns auto-ack off, so the delivery is not acknowledged on its own. The second `false` acknowledges only this tag, not every tag before it. The body `fee` is safely removed only after this call has happened.
:::

2. Where does `fee` stay if the worker crashes before `basicAck`?

:::answer
The message stays unacknowledged. The broker does not treat it as gone. When the connection closes, it can deliver that `fee` again. That is not `poll()`, because no item was removed from a local list and deleted. The ack belongs after the work, not before the work.
:::

## Interview Q&A

:::qa
How do direct, fanout, and topic exchanges differ?
---
Direct demands that the routing key equal the binding key. `billing` goes only to the queue bound with `billing`. Fanout gives a copy to every bound queue and ignores the key. Topic uses a pattern. `billing.fee` matches `billing.*` and does not match `tax.*`. A topic exchange is not a Kafka topic.
:::

:::qa
What do autoAck false and basicAck(deliveryTag, false) mean?
---
The `false` on `basicConsume` tells the broker not to ack the delivery by itself. The message can reach the consumer and still stay unacknowledged. The first argument of `basicAck` is the delivery tag. The second `false` acknowledges only that tag. `true` would acknowledge every unacked message up to that tag in one call.
:::

:::qa
What happens to the message if the process crashes before basicAck?
---
The message stays unacknowledged, so the broker can deliver it again. The body of the next delivery is `fee` again. That is not `poll()`. Pulling an item off a local queue makes it disappear at once. The broker still owns the message until the ack arrives. Keep the ack after the work.
:::

:::qa
Why should the binding exist before the publish?
---
A direct exchange puts a message on a queue only when the routing key matches a binding. `queueBind` attaches the key `billing`, so `basicPublish` on that key carries `fee` to `billing.q`. Without the bind the message is unroutable and is dropped by default. The key `tax` does not match this binding.
:::
