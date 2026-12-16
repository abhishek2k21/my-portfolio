---
title: "ActiveMQ and JMS"
slug: activemq
section: nosql-kafka
description: "A queue gives each message to one consumer. A topic gives each message to every subscriber already connected. Interviews still say JMS. No broker process is running."
tags: ["activemq", "jms", "queue", "topic"]
code: java
template: concept
---

## Why it matters

If two workers sit on one queue, `fee` should go to one and `tax` to the other. If you give both messages to both workers, the bill can be created twice. `open` should reach every subscriber who is connected now, and someone who arrives later does not get the old `open`. An interviewer asks for queue and topic as separate words, and still says the name JMS. Where you'll see this in a real job, one queue hands out one message at a time, and a topic copies only to the people who are connected.

## Definition

ActiveMQ is a JMS broker. A queue delivers each message to one consumer. A topic delivers each message to every subscriber already connected. Interviews still say JMS. The newer name is Jakarta Messaging. In English a queue is point-to-point and a topic is publish-subscribe.

A small example: one queue, two messages, two consumers. The print is `A:fee` and `B:tax`. One topic publish of `open` gives both connected subscribers `A:open` and `B:open`.

## How it works

### A queue gives the message to one

A JMS queue is point-to-point. There are two messages, `fee` and `tax`. There are two consumers, A and B. A receives `fee`. B receives `tax`. One message does not go to two consumers. That is the ActiveMQ queue rule, and a RabbitMQ queue also gives one message to one consumer. The difference is that RabbitMQ routes through an exchange and a binding. The ActiveMQ queue sentence in an interview is direct: one message, one consumer.

If you give both messages to both consumers, `fee` can be processed twice. The assignment is one each for that reason. A Kafka consumer group also splits partitions, but the log stays. Here the message leaves the queue after one consumer takes it. A new worker will not replay the old `fee`. If you need replay, use a log. If one piece of work should go to one pair of hands, use a queue.

### A topic gives it to the people who are connected

A JMS topic is publish-subscribe. There is one publish, `open`. A and B are both already connected, so both receive `open`. That is a copy, not a split. A queue would give `open` to one and leave the other empty. Take a topic when every online subscriber should hear the same news, such as a status. Take a queue when the work should be split.

A late subscriber does not see the old topic message unless a durable subscription was set up. This chapter does not build one. The subscriber who is connected at publish time gets a copy. The one who arrives later does not get that old `open`. Durable means the broker remembers that subscriber's name and keeps messages during the disconnect. That setup is separate. Here both were already connected, so both lines are `open`.

### JMS and Jakarta Messaging

The old name is JMS, Java Message Service. The newer name is Jakarta Messaging. Interviews still say JMS. They are one idea: a queue gives to one, and a topic gives to everyone connected. ActiveMQ is the name of a broker that keeps these two destinations. RabbitMQ is not a JMS broker. It works with an exchange, a binding, and an ack. The queue result is similar. The way of routing differs. The topic result is similar in an ActiveMQ topic and a RabbitMQ fanout, when the subscribers are already bound. A RabbitMQ topic exchange is a pattern. An ActiveMQ topic is a destination. The names match. The object differs.

| | ActiveMQ queue | ActiveMQ topic | RabbitMQ |
| --- | --- | --- | --- |
| What it is | One message, one consumer | A copy for every connected subscriber | Exchange, binding, then a queue |
| Syntax | `A:fee` and `B:tax` | `A:open` and `B:open` | empty after the ack |
| When to use | Two workers, separate work | Everyone online should hear `open` | Route by a key or a pattern |
| Speed or memory | The message leaves after one take | Copies only for current subscribers | The ack removes the message |
| Common pitfall | Giving both messages to both | A late subscriber expects the old `open` | Calling it a replay log |

Which one should you pick? If the work should go one each to two workers, pick an ActiveMQ queue, or a RabbitMQ queue when the route is a key. If every connected subscriber should hear the same news, pick an ActiveMQ topic. If a later subscriber must see the old message, that needs a durable subscription, and this chapter does not build one. If you need a replay log, pick Kafka.

The comment says `concept-model`. There are two arrays. No ActiveMQ process is running. No JMS connection is open. There is no durable subscription code.

## Example

One queue holds two messages. Will A receive both, or one? Guess.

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

Is A's line `fee` or `tax`? Guess.
**Expected output**

```output
A:fee
B:tax
```

A receives the first message, `fee`. B receives the second, `tax`. No consumer takes both. This is point-to-point. A RabbitMQ queue also gives one message to one consumer. No exchange printed here. Only the split did.

One topic publish is `open`. Will B receive `open`, or stay empty? Guess.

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

Is the second line `B:open` or `B:tax`? Guess.
**Expected output**

```output
A:open
B:open
```

One publish reached both connected subscribers. A and B both see `open`. This is a copy. A queue would have been one line. A late subscriber is not on this list. No durable subscription was built, so someone who arrives later will not see this `open`. No broker process ran.

Try it yourself. C connects after the publish, without a durable subscription. Will C see `open`?

:::answer
No. A topic does not give the old message to a subscriber who was not connected at publish time, unless a durable subscription was set up. This chapter does not build that subscription. A and B were already connected, so they received `open`. C will not.
:::

## Common mistakes

- Giving both consumers both `fee` and `tax` on a queue. One message belongs to one consumer.
- Treating a topic as a queue. `open` reaches both connected subscribers, not one.
- Expecting a late subscriber to receive the old `open`. No durable subscription was built in this chapter.
- Calling JMS and Jakarta Messaging two different products. The newer name is new. The idea is the same.
- Calling an ActiveMQ topic a RabbitMQ topic exchange. One is a destination. The other is a pattern.

## Summary

- **Queue.** `A:fee` and `B:tax`. Two messages, two consumers, one each.
- **Topic.** One publish of `open` reaches both connected subscribers, `A:open` and `B:open`.
- **Late.** A subscriber who arrives later does not see the old message. No durable subscription was built here.
- **Name.** Interviews say JMS. The newer name is Jakarta Messaging. ActiveMQ is that broker.
- **Route.** RabbitMQ routes through an exchange. An ActiveMQ queue gives straight to one consumer.

This course ends here. The DevOps path continues with Git, Linux and DevOps.

## Practice

1. One queue, two consumers, messages `fee` and `tax`. Who takes what?

:::answer
A takes `fee`. B takes `tax`. The print is `A:fee` and `B:tax`. One message does not go to two consumers. If you give both to both, the work can happen twice.
:::

2. What does one topic publish of `open` give to two connected subscribers?

:::answer
Both receive `open`. The print is `A:open` and `B:open`. This is a copy, not a split. A subscriber who arrives later does not get this old message, because no durable subscription was built.
:::

## Interview Q&A

:::qa
What is the difference between an ActiveMQ queue and a topic?
---
A queue gives each message to one consumer. On two messages, A receives fee and B receives tax. A topic gives each message to every subscriber already connected. One publish of open reaches both A and B. A queue is for splitting work. A topic is for giving the same news to people who are online. A late subscriber does not see the old topic message.
:::

:::qa
Are JMS and Jakarta Messaging different products?
---
No. JMS is the old name, Java Message Service. The newer name is Jakarta Messaging. Interviews still say JMS. The idea is the same: a queue gives to one, and a topic gives to everyone connected. ActiveMQ is the name of a broker that keeps these destinations. This chapter opens no connection. The print is the shape.
:::

:::qa
How is RabbitMQ different from this queue?
---
Both can give one message to one consumer. RabbitMQ routes through an exchange and a binding, then removes the message on ack. The ActiveMQ queue sentence in an interview is direct, without an exchange. A RabbitMQ topic exchange is a pattern. An ActiveMQ topic is a destination, a copy for every connected subscriber. The names match. The object differs.
:::

:::qa
Why does a late subscriber not see the old open?
---
A topic message goes to the subscribers who are connected at publish time. If C arrives later, the old open is not there. A durable subscription lets the broker remember the name and keep messages during a disconnect. This chapter does not build that subscription. A and B were already connected, so they received open.
:::
