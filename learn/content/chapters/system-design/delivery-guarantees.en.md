---
title: Delivery guarantees
slug: delivery-guarantees
section: system-design
description: At least once can be 2 from one send and one retry, and at most once stays 1 with no retry.
tags: [delivery, retry, idempotency]
template: concept
code: java
---

## Why it matters

A timeout does not tell you whether the message arrived or was lost on the way. If you send it again, the consumer can see it twice. If you do not send it again, a lost send is not repeated. An interviewer asks for three effects: the message may arrive twice, the message may be lost, or the effect happens once. Where you'll see this in a real job: work that moves money must not run twice, and a sample message can be allowed to vanish. This lesson assumes one send plus one repeat prints 2, and no repeat prints 1. That is not a measured duplicate rate from a broker. It is a count of attempts.

## Definition

At-least-once means the message may arrive twice, so the handler must be safe if it runs twice. At-most-once means it may be lost. Exactly-once means the effect happens once. A retry means try again after a failure.

At most once is one send and no retry. The program prints 1. A lost send is not repeated. At least once is a send, and a retry when you are not sure. The consumer can see both. The program prints 2. Exactly once in practice is the consumer doing no work on the second delivery.

A tiny example: send 1 plus retry 1 is 2. Send 1 plus retry 0 is 1.

## How it works

### The attempt count

`LeastOnce` keeps the send at 1 and the retry at 1. The sum is 2. The comment says one send plus one retry can arrive twice. The print is not a receipt. The print is how many deliveries are possible for that many attempts, in this lesson model. The handler is safe when the second delivery makes no new effect.

`MostOnce` keeps the send at 1 and the retry at 0. The sum is 1. The comment says a lost send is not repeated. That 1 is not proof that the consumer saw the message. It is an attempt. A loss stops with that attempt, because there is no second attempt. That is at most once: the message may be lost.

If you set the retry to 2, the at-least-once attempt count becomes 1 plus 2, which is 3. The page's 2 is then wrong. Remember the input. Do not turn the print into a law.

### Ack before or after

If the ack happens before the work, and the process crashes, the work can be lost. That is close to at most once, because no signal remains to send again. If the ack happens after the work, and the crash is before the ack, the message comes again. That is at least once. This is the switch you actually set. There is no tour of a product screen here. The question is whether you send again on failure.

### Exactly once in practice

The path can still deliver twice, because a retry is the same at least once. Exactly once means the effect happens once, not that the count becomes 1. The consumer keeps a key and skips the second effect. Idempotency is that key: if it runs a second time, there is no new effect. Some brokers offer a transaction feature. You still ask which effect "once" covers: the work in your database, or only a slogan on the log. One question is enough. Do not build a list of settings.

### Queue and pub/sub

A queue is a buffer that holds work until one worker takes it. Among competing consumers, one takes the message. In pub/sub, each subscription gets a copy. The guarantee is about one delivery path: can that path drop, or can it repeat. Fan-out does not turn at least once into exactly once. Each subscriber can see its own retry.

You name Kafka, RabbitMQ, and SQS together because the same two questions apply to each. A product name is not a guarantee. On each one you ask: can a retry duplicate, and does the consumer skip the duplicate. No default here is the law. Do not say a product name and claim the guarantee is finished.

| | at most once | at least once | exactly once in practice |
| --- | --- | --- | --- |
| What it is | One send, no retry | A send, and a retry when unsure | The effect happens once |
| Syntax | retry is 0, so the print is 1 | one send plus one retry prints 2 | the consumer skips the duplicate |
| When to use | A loss is acceptable, such as a sample | The work must not vanish | Money, a seat, or any write that must not double |
| Performance or memory | One attempt, and a loss stops there | The consumer can see two deliveries | You store a key, and the second effect is cheap |
| Common pitfall | Reading 1 as a receipt | Doing the work again on the retry | Trusting the product name to mean once |

Which one should you pick? At most once when a loss is acceptable, and the print is 1. At least once when the work must not vanish, the print is 2, and the handler is safe if it runs twice. When money or a seat must take effect once, the consumer does no work on the second delivery. 2 and 1 are lesson additions. They are not a broker graph.

## Example

First the path that retries. The send is 1, the retry is 1, and the sum is 2.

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

Now the path that does not retry. The send is 1, the retry is 0, and the sum is 1.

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

2 means the consumer can see both the send and the retry. The handler must be safe if it runs twice, or the effect happens twice. 1 means there was no second try. If the loss is on that one send, the message did not arrive, and the program still prints 1 because it counted the attempt. A receipt would be a different thing, and it is not printed here. Exactly once does not mean the count became 1. It means the effect happens once.

Try it yourself. If the send stays 1 and the retry becomes 2, what is the attempt count?

:::answer
3. One send and two retries. The page's 2 is there because the retry in that file is 1. Change the input and the print changes. Exactly once does not mean the count became 1. It means the consumer skips the second effect.
:::

## Common mistakes

- Reading the 1 from `MostOnce` as proof that the consumer saw the message.
- Doing the work again on a retry, and calling that exactly once.
- Saying the name Kafka, RabbitMQ, or SQS and treating the guarantee as finished.
- Sending the ack before the work, then being surprised by a loss.
- Treating pub/sub as a shortcut to exactly once. Each path can still repeat.
- Calling 2 a measured duplicate rate from a broker.

## Summary

- **At least once.** The message may arrive twice. One send and one retry print 2, so the handler must be safe if it runs twice.
- **At most once.** The retry is 0, so the print is 1. The message may be lost, and a lost send is not repeated.
- **Exactly once.** The effect happens once, because the consumer does no work on the second delivery.
- **Three names.** Kafka, RabbitMQ, and SQS all face the same question. The name is not the guarantee.
- **Input.** If the retry is 2, the attempts are 3. The page's 2 is wrong for that new input.

## Practice

1. The send is 1 and the retry is 2. What is the at-least-once attempt count?

:::answer
3. The send and the retries add. The program on this page prints 2 because the retry there is 1. A new retry is a new sum. The effect can still happen twice until the consumer sees a key and skips the second delivery.
:::

2. Why does a print of 1 not prove that the consumer saw the message?

:::answer
`MostOnce` adds send 1 and retry 0. That is an attempt, not a receipt. At most once means the message may be lost. The loss stops on that send because there is no second try. The output is only 1. This program has no separate signal that the message arrived.
:::

## Interview Q&A

:::qa
What is the difference between at least once and at most once?
---
At least once means the message may arrive twice, so the handler must be safe if it runs twice. In this lesson send 1 and retry 1 add to 2. A retry means try again after a failure. At most once means the message may be lost. Send 1 and retry 0 add to 1. A lost send is not repeated. The 1 is not a receipt. Both numbers are counts of attempts, not a rate from a broker.
:::

:::qa
What is exactly once in practice?
---
Exactly once means the effect happens once. The path can still deliver twice, because a retry is the same at least once. The consumer remembers a key and does no effect on the second delivery. Idempotency is that: if it runs a second time, there is no new effect. A broker can offer a transaction feature, and you still ask which effect "once" covers. A product name does not close the question. Kafka, RabbitMQ, and SQS all keep the same question.
:::

:::qa
Which guarantee do you get if the ack is before the work?
---
If the crash is after the ack and before the work, the work can be lost. That is close to at most once, because no signal remains to send again. If the ack is after the work, a crash brings a retry, and the consumer can see the message twice. That is at least once. That is the switch. Do not read it off one product screen. Tie it to the 1 and the 2 in this lesson. 1 is an attempt. 2 is the chance of two deliveries.
:::

:::qa
How do a queue and pub/sub change the guarantee?
---
In a queue, one consumer takes the message. A queue is a buffer that holds work until a worker takes it. In pub/sub, each subscription gets a copy. In both, one path can drop or can repeat because of a retry. Fan-out does not make exactly once. Each subscriber needs its own handler that does no work on a second delivery, if the effect must happen once. The 2 in this lesson is two attempts on that path, not a count of subscribers.
:::
