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

Kafka keeps messages on a log so another consumer group can replay them later. By contrast, a billing message like `fee` belongs in a queue where one worker processes it and acknowledges delivery afterward—if the worker crashes before calling `basicAck`, the broker can redeliver the message to someone else. Interviewers ask you to separate exchanges, bindings, and acknowledgments, and in production a `direct` exchange routes the `billing` key to a queue while `basicAck` confirms completion.

## Definition

RabbitMQ is a message broker where producers publish to an *exchange*, *bindings* route messages by routing key into *queues*, and consumers read via `basicConsume`. When `autoAck` is `false`, a delivered message stays unacknowledged until the consumer calls `basicAck`.

For example, if a `direct` exchange `desk` has a queue `billing.q` bound with the routing key `billing`, publishing `fee` with that key routes it into `billing.q`, and `basicAck(deliveryTag, false)` acknowledges that single delivery.

## How it works

### The exchange routes, and the queue holds the message

A producer never publishes straight to a queue by name alone; instead, it specifies an exchange and a routing key. Calling `exchangeDeclare("desk", "direct")` creates a direct exchange where the routing key must match the binding key exactly. Calling `queueDeclare("billing.q", true, false, false, null)` creates the queue: `true` makes it durable across broker restarts, the first `false` marks it non-exclusive so other connections can share it, and the second `false` disables auto-delete so it stays alive after the last consumer disconnects. `queueBind("billing.q", "desk", "billing")` links the queue so only messages with key `billing` arrive.

`basicPublish("desk", "billing", null, body)` sends the payload to `desk` with routing key `billing`, and the direct exchange forwards it to `billing.q`. A message published with key `tax` does not match that binding, so `billing.q` ignores it—and if no binding matches at all, the broker drops the message by default, which is why bindings must exist before publishing. Keep in mind that `fee` is the message body while `billing` is the routing key.

A queue holds messages until a consumer claims them. If two consumers listen on the same queue, each message goes to only one of them rather than both—broadcasting copies is a fanout exchange's job, while a queue's job is single-consumer delivery.

### The message stays unacknowledged until basicAck

In `basicConsume("billing.q", false, callback)`, passing `false` for `autoAck` tells the broker not to mark messages acknowledged on delivery; even after reaching the consumer, the message remains in the broker's unacknowledged set. Inside the callback, `delivery.getEnvelope().getDeliveryTag()` reads the channel's delivery tag, and `basicAck(deliveryTag, false)` confirms that single message (passing `false` for `multiple` ensures earlier unacked tags are not acknowledged in bulk).

Always do the work first and send the ack afterward. If you acknowledge before processing and the worker crashes mid-job, the broker has already removed the message and the work is lost. Process `fee` first, then call `basicAck`.

If the worker crashes before calling `basicAck`, the message stays unacknowledged and the broker redelivers it to another consumer once the channel closes. Unlike `poll()` popping from a local in-memory list, the broker retains ownership of the message until your ack arrives.

### Fanout, direct, and topic

A `fanout` exchange ignores routing keys and sends a copy to every bound queue—so a single publish can deliver `fee` to both `billing.q` and `audit.q`, each with its own independent ack.

A `direct` exchange requires an exact key match: `billing` reaches queues bound with `billing`, while `billing.fee` does not match and a typo silently drops the message. Billing uses `direct` here because one exact key maps to one queue.

A `topic` exchange matches routing keys against wildcard patterns, where `*` matches one word and `#` matches zero or more words—so `billing.fee` matches `billing.*` but not `tax.*`. Despite sharing the word "topic", this is an exchange type in RabbitMQ, not a Kafka append-only log, and an unmatched pattern drops the message just like a mismatched direct key.

| | Fanout | Direct | Topic |
| --- | --- | --- | --- |
| What it is | A copy for every bound queue | Key equals the binding | Key matches a pattern |
| Syntax | `exchangeDeclare(..., "fanout")` | `exchangeDeclare(..., "direct")` | `exchangeDeclare(..., "topic")` |
| When to use | The same body for audit and billing | Routing key `billing` to one queue | A key such as `billing.*` |
| Speed or memory | One publish, many copies | One copy for each matching queue | A pattern check, then a copy per match |
| Common pitfall | Assuming the key still matters | A typo drops the message | Calling it a Kafka topic |

Pick `direct` for billing because the exact routing key `billing` matches that binding, whereas `fanout` broadcasts copies and `topic` is for pattern matching.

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
