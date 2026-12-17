---
title: "ActiveMQ"
slug: activemq
section: nosql-kafka
description: "A JMS queue gives one message to one consumer. A topic gives open to every consumer that already subscribed."
tags: ["activemq", "jms", "queue", "topic"]
code: none
template: concept
---

## Why it matters

When two workers sit on one queue, `fee` should reach one of them, or the bill can be built twice. `open` should reach every consumer that subscribed before the send. An interviewer asks for queue and topic as separate ideas, and often still says JMS. Where you'll see this in a real job, `desk.billing` gives one message to one consumer, and `desk.status` gives a copy of `open` to every connected subscriber.

## Definition

ActiveMQ is a JMS broker. A queue gives each message to one consumer. A topic gives each message to the consumers that already subscribed. In English a queue is point-to-point and a topic is publish-subscribe. Interviews still say JMS. The newer package name is Jakarta Messaging. The client in this chapter shows the classic `javax.jms` calls.

A small example: the body `fee` on the queue `desk.billing` reaches one consumer. The body `open` on the topic `desk.status` reaches both consumers that were already attached.

## How it works

### Connection, session, and destination

`ActiveMQConnectionFactory` takes the broker URL. `tcp://localhost:61616` is the classic OpenWire port. `createConnection` builds the connection. `connection.start()` begins delivery. Without start, a consumer keeps waiting on `receive` even after the producer has sent the message. Start belongs before the receive. In this sample, start comes before the session.

`createSession(false, Session.AUTO_ACKNOWLEDGE)` sets two things. `false` means the session is not transacted, so each send gives its message to the broker at once. `AUTO_ACKNOWLEDGE` means the session acknowledges the delivery when `receive` returns successfully. You do not write `basicAck` here. The manual ack belongs to the RabbitMQ chapter. Here the session mode does that job.

A destination has two shapes. `createQueue("desk.billing")` creates a queue. `createTopic("desk.status")` creates a topic. A producer is built with `createProducer` on that destination. `createTextMessage("fee")` turns the body into a text message. `send` carries it to the broker. A consumer is attached with `createConsumer` on the same destination. `receive(1000)` waits one second for a message. When the time ends and no message is there, the call returns `null`.

### A queue gives the message to one consumer

A queue is point-to-point. One `fee` does not reach two consumers. The broker gives the message to one of them. The other consumer does not see that same `fee`. Two messages are two deliveries, and each delivery is taken by one consumer. If you give both messages to both workers, `fee` can be processed twice. Choose a queue when the work should go to one hand.

A message waits on the queue until some consumer takes it. A consumer that connects later can still receive a pending `fee`, until the message expires. That is a large difference from a topic. A topic does not hand the old `open` to a late subscriber on its own.

In the sample, one consumer reads `fee` from `desk.billing`. A second consumer does not print a second copy of that message, because no copy is made. Storing `A:fee` and `B:fee` in two arrays does not show this rule. A real client brings one body back from `receive`.

### A topic delivers only when the subscriber is already attached

A topic is publish-subscribe. `createConsumer` subscribes on the topic. Both consumers exist before the send, so both receive `open`. This is not a split. These are two copies. On a queue, one consumer would take `open` and the other could see `null`. Choose a topic when every online listener needs the same news, such as one status.

A consumer that subscribes after the send misses `open`. The broker does not hold it for that consumer. A durable subscription is a separate setup, in which the broker remembers the subscriber's name. This chapter does not create a durable subscription. Here both consumers are attached first, so both lines are `open`.

`AUTO_ACKNOWLEDGE` applies to each consumer's own copy. One consumer's receive does not acknowledge the other copy. Each needs its own `receive`. One `receive` does not return the other subscriber's body.

| | Queue | Topic |
| --- | --- | --- |
| What it is | One message to one consumer | A copy for every subscribed consumer |
| Syntax | `createQueue("desk.billing")` | `createTopic("desk.status")` |
| When to use | One worker processes `fee` | Every online listener hears `open` |
| Speed or memory | One delivery, then the message leaves the queue | A separate copy for each subscriber |
| Common pitfall | Giving the same `fee` to both consumers | Subscribing after the send |

Choose a queue when one consumer should take the work, and choose a topic when every already attached listener should hear the same news, because a queue gives one delivery and a topic gives copies.

This page does not start a broker.

## Example

One `fee` goes to the queue `desk.billing`. Guess whether `receive` will show `fee` or a second copy will also be built, before you read the result.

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

The result below is a sample.

```output
fee
```

The factory is built from `tcp://localhost:61616`. `start` opens delivery. The session is not transacted, and the mode is `AUTO_ACKNOWLEDGE`. The producer sends `fee` on the queue `desk.billing`. One consumer reads that text with `receive`. A second consumer is not in this code, because this message is one delivery. Another hand will not see this same `fee`.

Two consumers are already subscribed on the topic. Guess whether both will receive `open` or only one will, before you read the next result.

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

`first` and `second` are attached with `createConsumer` before the send. The producer sends `open` on the topic `desk.status`. Both `receive` calls read their own copy. Both lines are `open`. This is not a queue-style split. A consumer created after the send does not receive this old `open`.

Try it yourself. Two consumers sit on `desk.billing` and one `fee` is sent. How many consumers print `fee`?

:::answer
One consumer prints it. A queue gives one message to one consumer. The other consumer does not get a copy of that `fee`. On a topic both would print `fee`, if both had subscribed before the send. The destination here is a queue, so there is one delivery.
:::

## Common mistakes

- Giving the same `fee` to two consumers on a queue. The bill can be built twice.
- Creating the topic consumer after the send. It misses `open`.
- Forgetting `connection.start()`. `receive` keeps waiting even after the message has arrived.
- Treating `AUTO_ACKNOWLEDGE` as a manual `basicAck` call like RabbitMQ. Here the session acknowledges after `receive`.
- Expecting a late subscriber to receive the old `open` without a durable subscription.

## Summary

- **Queue.** On `desk.billing`, `fee` reaches one consumer, and another consumer does not see that message.
- **Topic.** On `desk.status`, two consumers that were already attached both receive `open`.
- **Start.** `connection.start()` opens delivery, so `receive` can see the message.
- **Session.** `createSession(false, Session.AUTO_ACKNOWLEDGE)` is not transacted, and the acknowledge follows `receive`.
- **Late listener.** A consumer created after the send does not receive the old topic message on its own.

This course ends here, and the next course on the DevOps path is Git, Linux and DevOps.

## Practice

1. One `fee` is sent on `desk.billing` and one consumer calls `receive`. What is printed, and why does another consumer not get that body?

:::answer
The print is `fee`. The queue gives this message to one consumer. Another consumer does not see a copy of that delivery. Giving `fee` to both can run the bill twice. A copy appears on a topic when the destination is a topic and the subscriber was already attached.
:::

2. Why does `second` miss `open` if that topic consumer is created after the send?

:::answer
A topic message goes to the consumers that subscribed before the send. A consumer created later is not in line for that old `open`. This chapter does not create a durable subscription. Both lines are `open` when `first` and `second` have both called `createConsumer` before the send.
:::

## Interview Q&A

:::qa
What is the difference between a JMS queue and a topic?
---
A queue gives one message to one consumer. On `desk.billing`, `fee` arrives in one `receive`, and another consumer does not see that body. A topic gives a copy to every consumer that already subscribed. On `desk.status`, both consumers receive `open`. A queue gives the work to one hand. A topic gives a status to every online listener.
:::

:::qa
Why does connection.start come before the session?
---
`start` opens delivery. Without start, the consumer keeps waiting on `receive` even after `fee` or `open` has reached the broker. In this sample `connection.start()` is called before the session is created. The producer sends later, and `receive` can then see the message.
:::

:::qa
What does AUTO_ACKNOWLEDGE do?
---
The second argument of `createSession` is `Session.AUTO_ACKNOWLEDGE`. When `receive` returns a message, the session acknowledges that delivery. You do not write a separate `basicAck`. The first argument is `false`, so the session is not transacted and the send goes to the broker at once. On a topic each consumer receives its own copy.
:::

:::qa
Why do both topic consumers receive open?
---
Both `createConsumer` calls attach to the topic `desk.status` before the send. The producer sends `open`. A topic gives a copy to every subscribed consumer, so both `receive` calls return `open`. On a queue only one consumer would take the body. A consumer that subscribes after the send does not receive this old `open`.
:::
