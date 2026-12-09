---
title: Delivery guarantees
slug: delivery-guarantees
section: system-design
description: At least once can deliver a send plus a retry, which prints 2, and at most once does not retry, which prints 1.
tags: [delivery, retry, idempotency]
template: concept
code: java
---

## Why it matters

A timeout does not tell you whether the message arrived or was lost on the way. If you retry, the consumer can see it twice. If you do not retry, a lost send stays lost. An interviewer asks about at most once, at least once, and what exactly once means in practice. The lesson assumption is that one send plus one retry prints 2, and no retry prints 1. That is not a measured duplicate rate from a broker. It is a count of attempts.

## Definition

At most once means one send and no retry. The program prints 1. A lost send is not repeated. At least once means a send, and a retry when you are unsure. The consumer can see both. The program prints 2. Exactly once in practice means the consumer is idempotent, so the second delivery does not do the work twice.

Kafka, RabbitMQ, and SQS are examples of the same three questions. The product name is not the guarantee. Everywhere, you ask the same thing: can a retry duplicate, and does the consumer ignore a duplicate.

## How it works

### The attempt count

`LeastOnce` sets send to 1 and retry to 1. The sum is 2. The comment says one send plus one retry can deliver twice. The print is not a receipt. In this lesson model the print is how many deliveries are possible from the attempts.

`MostOnce` sets send to 1 and retry to 0. The sum is 1. The comment says a lost send is not repeated. That 1 is not proof the consumer saw the message. It is the attempt. A loss stops with that attempt, because there is no second one.

If you set retry to 2, the at-least-once attempt count becomes 1 plus 2, which is 3. The 2 on this page is then wrong. Remember the input. Do not turn the print into a law.

### Ack before or after

If you ack before the work and the process crashes, the work can be lost. That sits near at most once. If you ack after the work and you crash before the ack, the message comes again. That is at least once. This is the switch you actually set. There is no tour of a product screen here. The question is whether a failure sends again.

### Exactly once in practice

The path can still deliver twice. The consumer stores the key and skips the second effect. The idempotency chapter is that key. Some brokers offer a transactional feature. You still ask what "once" covers: the effect in your database, or only a slogan on the log. One question is enough. Do not build a list of settings.

### Queue and pub/sub

In a queue, consumers compete. One of them takes the message. In pub/sub, each subscription gets a copy. The guarantee is about one delivery path: can that path drop, or can it repeat. Fanout does not turn at least once into exactly once. Each subscriber can still see its own retry.

You name Kafka, RabbitMQ, and SQS together because the same two questions apply to each. No default here is the law. Do not say a product name and claim the guarantee is finished.

| | at most once | at least once | exactly once in practice |
| --- | --- | --- | --- |
| What it is | One send, no retry | A send, and a retry when unsure | The effect happens once |
| Syntax | retry is 0, so the print is 1 | one send plus one retry prints 2 | the consumer skips the duplicate |
| When to use | A loss is acceptable, such as a sample | The work must not vanish | Money, a seat, or any write that must not double |
| Performance or memory | One attempt, and a loss stops there | The consumer can see two deliveries | You store a key, and the second effect is cheap |
| Common pitfall | Reading 1 as a receipt | Doing the work again on the retry | Trusting the product name to mean once |

Say this: attempts can be 2 when there is a retry, and they stay 1 when there is not. The effect happens once when the consumer does no work on the second delivery. 2 and 1 are lesson additions. They are not a broker graph.


## Example

First the path that retries. Send is 1, retry is 1, and the sum is 2.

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

Now the path that does not retry. Send is 1, retry is 0, and the sum is 1.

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

2 means the consumer can see both the send and the retry. 1 means there was no second try. If the loss is on that one send, the message did not arrive, and the program still prints 1 because it counted the attempt. A receipt would be a different fact, and this print is not one.

Try it yourself. If send stays 1 and retry becomes 2, what is the attempt count?

:::answer
3. One send and two retries. The page prints 2 because retry is 1 in that file. Change the input and the print changes. Exactly once does not mean the count became 1. It means the consumer skips the second effect.
:::


## Common mistakes

- Treating the 1 from `MostOnce` as proof the consumer saw the message.
- Doing the work again on the retry and calling that exactly once.
- Saying Kafka, RabbitMQ, or SQS and thinking the guarantee is finished.
- Acking before the work, then being surprised by a loss.
- Treating pub/sub as a shortcut to exactly once. Each path can still repeat.
- Calling 2 a measured duplicate rate from a broker.

## Summary

- **At least once.** One send plus one retry prints 2. The consumer can see both.
- **At most once.** Retry is 0, so the print is 1. A lost send is not repeated.
- **In practice.** Exactly once means an idempotent consumer that does not repeat the effect.
- **Three names.** Kafka, RabbitMQ, and SQS ask the same question. The name is not the guarantee.
- **Input.** If retry is 2, attempts are 3. The page's 2 is wrong for that new input.

## Practice

1. Send is 1 and retry is 2. What is the at-least-once attempt count?

:::answer
3. The send and the retries add. The program on this page prints 2 because retry is 1 there. A new retry is a new sum. The effect can still happen twice until the consumer checks a key.
:::

2. Why does a printed 1 not prove the consumer saw the message?

:::answer
`MostOnce` adds send 1 and retry 0. That is the attempt, not a receipt. A loss stops on that send because there is no second try. The output is only 1. This program has no separate signal that the message arrived.
:::

## Interview Q&A

:::qa
What is the difference between at least once and at most once?
---
At least once retries when it is unsure. In this lesson send 1 and retry 1 add to 2, so the consumer can see the message twice. At most once does not retry. Send 1 and retry 0 add to 1. A lost send is not repeated. 1 is not a receipt. Both numbers are attempt counts, not a rate from a broker.
:::

:::qa
What is exactly once in practice?
---
The path can still deliver twice, because the retry is the same at-least-once story. The consumer remembers a key and does not apply the effect on the second delivery. That is idempotency. A broker may offer a transactional feature, and you still ask which effect "once" covers. The product name does not close the question. Kafka, RabbitMQ, and SQS all keep that question.
:::

:::qa
Which guarantee do you get if you ack before the work?
---
If the crash is after the ack and before the work, the work can be lost. That sits near at most once, because no signal remains to send again. If you ack after the work, a crash brings a retry, and the consumer can see the message twice. That is at least once. That is the switch. Do not read it off one product screen. Tie it to the 1 and the 2 in this lesson.
:::

:::qa
How do a queue and pub/sub change the guarantee?
---
In a queue one consumer takes the message. In pub/sub each subscription gets a copy. In both, one path can drop or can repeat because of a retry. Fanout does not create exactly once. Each subscriber needs its own idempotent consumer if the effect must happen once. The 2 in this lesson is two attempts on that path, not a count of subscribers.
:::
