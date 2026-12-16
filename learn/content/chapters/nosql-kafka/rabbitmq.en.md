---
title: "RabbitMQ the broker"
slug: rabbitmq
section: nosql-kafka
description: "A producer publishes to an exchange. A binding routes to a queue. The consumer acks after the work. This is not a replay log. No broker process is running."
tags: ["rabbitmq", "exchange", "queue", "ack"]
code: java
template: concept
---

## Why it matters

Kafka keeps a message on the log after a read, so a second group can start again at 0. A billing fee should go to one consumer, and the message should leave when the work is done. If the consumer dies before the ack, the fee should stay on the queue for another try. An interviewer asks for the exchange, the binding, and the ack. Where you'll see this in a real job, a direct exchange gives `billing` to one queue, and after the ack that queue is empty.

## Definition

RabbitMQ is a broker. A producer publishes to an exchange. A binding says which message goes to which queue. A consumer acks after the work. A queue holds a message until one consumer takes it. The English names are exchange, binding, queue, and ack. It is not a replay log.

A small example: the routing key `billing` puts the message `fee` on one queue. After the ack the print is `fee` then `empty`. A death before the ack prints `waiting`.

## How it works

### The exchange routes, and the queue gives the message to one consumer

The producer does not bind the message to a queue name itself. It gives the message to an exchange, with a routing key. A binding is the rule between the exchange and a queue. A direct exchange gives the message to the queue when the routing key matches the binding. The key `billing` puts `fee` on the billing queue. A `tax` key does not match that binding, so that queue does not take it. In this program only billing matches.

A queue holds the message until one consumer takes it. If two consumers sit on one queue, each message goes to one of them, not to both. That split is like a Kafka consumer group, but it is not a log. Ack means the work is done, so remove the message. After the ack the queue is empty. A new reader cannot read the old `fee` from 0, because it did not stay. If you need replay, use Kafka. If one piece of work should go to one pair of hands, use RabbitMQ.

If the consumer dies before the ack, the message stays on the queue. The print is `waiting`. Another consumer can take it. Do not loop. Look once, see that the ack did not happen, and see that the message is still there. If you poll again and again, the same line repeats and the test moves. One print is enough in this chapter.

### Direct, fanout, and topic

A direct exchange asks the routing key to equal the binding. `billing` goes only to the billing queue. A separate key named `fee` goes there only when the binding is also `fee`. Our demo routes the body `fee` from the key `billing`. The key and the body are different. The key routes. The body is the work.

A fanout exchange gives a copy to every bound queue. The routing key is ignored. One publish can give `fee` to both the billing queue and an audit queue. This is not a topic pattern. This is everyone, without a match. Two queues mean two copies. One consumer takes one copy. The other copy stays on the other queue until its consumer acks.

A topic exchange treats the binding as a pattern. `billing.fee` matches `billing.*`. It does not match `tax.*`. The star is one word. This is not a Kafka topic. A Kafka topic is the name of a log. A RabbitMQ topic is a type of exchange, for routing by a pattern. The names match. The work does not. In an interview, keep them apart.

| | RabbitMQ | Kafka |
| --- | --- | --- |
| What it is | A broker, a queue gives the message to one consumer | A replay log, the offset stays |
| Syntax | exchange, binding, then ack | offset 0, then offset 1 |
| When to use | One piece of work, the message leaves | Many groups, old history |
| Speed or memory | After the ack the message is gone | It stays on disk until retention |
| Common pitfall | Death before the ack, the message is waiting | Treating the log as a pop |

Which one should you pick? If one consumer should do the work and the message should leave, pick RabbitMQ. If many readers should start again at 0, pick Kafka. Pick direct when the key must match. Pick fanout when every queue needs a copy. Pick a topic exchange when a pattern should route.

Do not send the ack before the work. Process `fee` first, then ack. If the ack is first and the crash is before the process, the message is gone and the work did not happen. That crash point is like at most once. If the ack is later and the crash is first, the message stays `waiting` and another consumer will do it again. Keep the work safe to run twice if a second delivery should do no harm.

The comment says `concept-model`. An `ArrayDeque` is the queue. No RabbitMQ process is running. There is no socket. Fanout and the topic pattern do not print in this program. They are the rules in the prose.

## Example

A direct exchange routes `billing`. After the ack, is the second line empty or waiting? Guess.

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

Is the first line `fee` or `tax`? Guess.
**Expected output**

```output
fee
empty
```

The routing key `billing` matched the binding, so `fee` entered the queue. `poll` is the consumer taking it. After the ack the queue is empty. A `tax` key did not enter this if. Nothing is left to replay. A new reader will not see `fee` again.

The consumer dies before the ack. Will the line be empty or waiting? Guess.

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

If ack is false, is the message gone or still there? Guess.
**Expected output**

```output
waiting
```

`peek` sees the message and does not remove it. `acked` is false, so the print is `waiting`. There is no loop. Another consumer can take this same message. On Kafka the offset would stay and a new group would read from 0. Here the unacked message is sitting on one queue.

Try it yourself. The routing key is `tax` and the binding is only `billing`. Will `fee` enter the queue?

:::answer
No. A direct exchange puts the message in only when the key matches the binding. `tax` is not `billing`, so that queue stays empty. Fanout would ignore the key and send a copy. A topic exchange would not match `tax.fee` to `billing.*`.
:::

## Common mistakes

- Calling RabbitMQ a replay log. After the ack, `fee` is gone. Kafka keeps the offset.
- Sending the ack before the work. On a crash the message is gone and the work did not happen.
- Calling the message lost when the consumer dies before the ack. It stays `waiting`.
- Treating a topic exchange as a Kafka topic. The pattern routes. It is not the name of a log.
- Looping on an unacked message. One `waiting` is enough.

## Summary

- **Exchange.** The producer publishes. A direct binding gives `fee` to `billing`.
- **Ack.** An ack after the work makes the queue `empty`. The message is not kept for replay.
- **Waiting.** If death comes before the ack, the message is still there. Another consumer can take it.
- **Three routes.** Direct matches the key. Fanout copies to every queue. A topic exchange uses a pattern.
- **Not a log.** If many groups must read again from 0, use Kafka. If one pair of hands should take the work, use a queue.

The next chapter is ActiveMQ, where a JMS queue gives each message to one consumer and a topic gives it to every connected subscriber.

## Practice

1. What prints when a direct exchange routes `billing` and the consumer acks?

:::answer
`fee` then `empty`. The key matched the binding, the body entered the queue, and the ack removed it. A new reader cannot read that `fee` from 0. This is not a replay log.
:::

2. What prints when the consumer dies before the ack?

:::answer
`waiting`. `peek` does not remove the message. `acked` is false. No loop runs. Another consumer can take the same message. If the ack had happened first, the message would be lost before the work.
:::

## Interview Q&A

:::qa
What is the difference between RabbitMQ and Kafka?
---
RabbitMQ is a broker. An exchange routes through a binding to a queue, and one consumer removes the message after the ack. Kafka is a replay log. The offset stays and a second group reads again from 0. Use a queue when one pair of hands should take the work. Use a log when many readers need the history. After the ack, `fee` is empty. There is no replay.
:::

:::qa
How are direct, fanout, and topic exchanges different?
---
Direct asks the routing key to equal the binding. `billing` goes to the billing queue. Fanout gives a copy to every bound queue and ignores the key. A topic exchange uses a pattern. `billing.fee` matches `billing.*` and does not match `tax.*`. This is not a Kafka topic. A Kafka topic is the name of a log.
:::

:::qa
Where is the message if the consumer dies before the ack?
---
On the queue, `waiting`. `peek` does not remove it when the ack is false. Another consumer can take it. Do not loop. If you send the ack before the work and then crash, the message is gone and the work did not happen. Keep the work safe to run twice if a second delivery should do no harm.
:::

:::qa
Why is this chapter not running a broker?
---
An `ArrayDeque` is a queue in memory. No port opened. The comment says `concept-model`. The print is the shape of a direct route and an ack. Fanout and the topic pattern are in the prose, not a line of this program. No RabbitMQ process is running. `fee` and `empty` are fixed output.
:::
