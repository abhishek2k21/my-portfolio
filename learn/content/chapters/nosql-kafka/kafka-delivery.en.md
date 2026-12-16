---
title: "Three kinds of delivery"
slug: kafka-delivery
section: nosql-kafka
description: "If the commit happens first, a message can be lost. If processing happens first, a message can repeat. Exactly once needs a boundary. No broker process is running."
tags: ["kafka", "delivery", "idempotent", "offset"]
code: java
template: concept
---

## Why it matters

A crash can sit between the message and the offset. If the offset moves first, the work is skipped. If the work happens first, the same payment can apply twice. The words exactly once do not promise the wire. An interviewer asks for the three crash points and the idempotency key. Where you'll see this in a real job, `pay-9` arrives twice and the effect stays once, as long as that same id is remembered in the store.

## Definition

The delivery question is: after a crash, how many times was the message processed. At most once means not more than one, but zero is possible. At least once means at least one, but two is possible. Exactly once means the effect happens one time, inside a boundary. The English names are at most once, at least once, and exactly once. This is not network magic.

A small example: commit then crash, and the message is lost. Process then crash before the commit, and the message is repeated. If `pay-9` arrives twice, the effect count is 1.

## How it works

### Three things are separate

The message is on the log. Your effect is separate, such as a balance. The group's committed offset is separate. A crash can sit between them. You can put all three in one atomic box only when the effect is in the same system, such as another Kafka topic. An outside bank, an email, or an SMS does not enter that box. So the sentence exactly once is incomplete until you say the boundary. The first program only states the crash point. It does not change a balance.

Auto commit moves the offset on a timer, even in the middle of a message. If that commit is before the process, it leans toward at most once. A manual commit after the process leans toward at least once. Neither tool is exactly once. The result comes from the crash point.

At most once is commit then crash, message lost. You moved the offset, the work did not happen, and a restart will skip that message. At least once is process then crash before commit, message repeated. The work happened, the offset is old, and a restart will do the work again. The exactly once line says an idempotent effect is needed inside a boundary. That line is not magic. It is a requirement.

If log retention deletes the message, at least once can still lose it. Replay exists only while the message is still on the log. The promise of at least once lasts as long as the log keeps the message. After that, whether it was processed is known from the offset, and the message itself will not be found.

### Loss and a duplicate fit different cases

Choose at most once when a duplicate hurts more and a loss is acceptable. A metric count that is a bit low is fine, and twice makes the graph lie. On a payment this mode is often the wrong one, because losing the money is bad. Join the mode to the use case. Do not stick one mode on every topic.

That consumer loop does not retry, because the offset already moved. A producer retry is separate and can still send a second message at a new offset. The phrase at most once is only for the loop where the commit is first. One lost page view puts a report a bit low, and two page views can put it high. Then at most once fits that metric. There is no lost-message counter here. Do not invent an alert number.

### The same id, one effect

At least once can carry payment-like work when the second time is safe. Otherwise you charge twice. The way to make it safe is an idempotent effect: the same id is ignored the second time. The first apply is `pay-9` amount 100. The second is `duplicate pay-9 ignored`. The count is 1. The set remembered the id. Without the set the second apply makes the balance 200. At least once without idempotency is only a duplicate, not safety.

The id is not the user's name. The id is the operation, `pay-9`. Two different payments are two ids. A retry of the same payment is the same id. If you build a new id on every retry, the set does not help and the charge happens twice. The idempotency key must be stable. Both the producer and the consumer must know it.

`add` on a `LinkedHashSet` returns true when the id is new, and false when it is already there. The effect count is the size of the set. This is like a unique key in a database. The set is process memory. If a restart empties the set, the duplicate can apply again. So idempotency should live in the store, not only in RAM, when the process dies. Here it is RAM.

Kafka transactions are another boundary. The offset and an output topic can commit together, so the effect is once inside that pipe. An email or an HTTP call is outside and can happen twice. Say inside Kafka, or inside a unique key. Not the whole world. A unique payment id can charge once even if the message arrives twice. Our boundary is a set in RAM. The process dies, the set is gone, and a second apply can apply 100 again. This demo is one run. 100 is a study amount.

| | At most once | At least once | Exactly once |
| --- | --- | --- | --- |
| What it is | Not more than one, and zero is possible | At least one, and two is possible | The effect once, inside a boundary |
| Syntax | commit then crash, message lost | process then crash, message repeated | the same id, ignored the second time |
| When to use | A metric where a duplicate is worse | A payment when the second time is safe | Inside Kafka, or a unique key |
| Speed or memory | No retry in that loop | The work can run again, and needs a set or a key | A transaction or a key in the store |
| Common pitfall | The money is skipped | Without an id the balance becomes 200 | Calling an email once as well |

Which one should you pick? If a duplicate would make the graph lie, pick at most once. If the payment is safe the second time, pick at least once, with a stable id. Say the effect happens once only when you can name the boundary. A set in RAM lasts one run.

The comment says `concept-model`. There are three sentences and one set. No transaction API ran. No broker process is running.

## Example

Three lines are three crash points. If the commit happens first, is the result lost or repeated? Guess.

```java DeliveryModesDemo.java run
public class DeliveryModesDemo {
    public static void main(String[] args) {
        // concept-model: the crash point changes what the consumer observes. No broker.
        System.out.println("at-most-once commit then crash -> message lost");
        System.out.println("at-least-once process then crash before commit -> message repeated");
        System.out.println("exactly-once needs an idempotent effect inside a boundary");
    }
}
```

Is the first line lost or repeated? Guess.
**Expected output**

```output
at-most-once commit then crash -> message lost
at-least-once process then crash before commit -> message repeated
exactly-once needs an idempotent effect inside a boundary
```

The first line moved the offset and the work did not happen. A restart will skip it. The second line already did the work and the offset is old. A restart will do it again. The third line is a requirement, not magic. This program did not change a balance.

`pay-9` arrives twice. Will the effect count be 2 or 1? Guess.

```java DuplicateEffectDemo.java run
public class DuplicateEffectDemo {
    public static void main(String[] args) {
        // concept-model: the same payment id twice. A set keeps one effect.
        java.util.LinkedHashSet<String> done = new java.util.LinkedHashSet<>();
        System.out.println(apply(done, "pay-9", 100));
        System.out.println(apply(done, "pay-9", 100));
        System.out.println("effect count=" + done.size());
    }

    static String apply(java.util.Set<String> done, String id, int amount) {
        if (!done.add(id)) return "duplicate " + id + " ignored";
        return "apply " + id + " amount=" + amount;
    }
}
```

Will the second line apply or be ignored? Guess.
**Expected output**

```output
apply pay-9 amount=100
duplicate pay-9 ignored
effect count=1
```

The first `add` is true, and amount 100 applies. The second `add` is false, so ignored. The size is 1. Without the set the balance would become 200. This is RAM. If the process dies, the set is gone. No broker guarantee ran.

Try it yourself. Let the second call be `pay-10`, not `pay-9`. What will the effect count be?

:::answer
The count will be 2. `pay-10` is a different operation, not a duplicate. Two payments are two ids. A retry of the same payment must keep the same id. A new id on every retry charges twice.
:::

## Common mistakes

- Committing before the process and calling that exactly once. The message can be lost.
- Running at least once without a stable id. The second apply makes the balance 200.
- Building a new id on every retry. The set treats it as a new payment.
- Treating an email as inside a Kafka transaction. The HTTP call is outside that box.
- Calling a set in RAM a production guarantee. A restart empties the set.

## Summary

- **At most once.** Commit then crash, and the message is lost. A restart skips that offset.
- **At least once.** Process then crash before the commit, and the message is repeated. Retention can still delete it.
- **Id.** If `pay-9` arrives twice, the second time is ignored. The effect count is 1.
- **Boundary.** Exactly once is true when you name inside Kafka or a unique key.
- **RAM.** This set lasts one run. If the process dies, a second apply can land again.

The next chapter is How to choose a store, where a balance goes to a table, a menu to a document, a session to a key, and events to a log.

## Practice

1. What happens if the commit is before the process and then there is a crash?

:::answer
The message is lost. A restart will skip it. This is at most once. The offset already moved and the work did not happen. On a payment this mode is often wrong. A producer retry is a separate end.
:::

2. What is the effect count when `pay-9` arrives twice?

:::answer
1. The first line is `apply pay-9 amount=100`. The second is `duplicate pay-9 ignored`. The set remembers the id. RAM can be empty after a restart. Do not build a new id on every retry.
:::

## Interview Q&A

:::qa
What is the crash point of at most once and of at least once?
---
At most once commits and can fall before the process. The offset is ahead, the work did not happen, and a restart will skip. Loss is possible. At least once processes and can fall before the commit. The work already happened, the offset is old, and a restart will do it again. A duplicate is possible. If retention deletes the message, this can lose it too.
:::

:::qa
Why not turn exactly once into a slogan?
---
The wire can send a duplicate. It is true when there is a boundary. A read and a Kafka write can happen once inside a Kafka transaction. An outside email cannot. A unique payment id in a database is also a boundary. The message can arrive twice and the charge stays once. Without a boundary, exactly once is false.
:::

:::qa
Why is pay-9 one effect when it arrives twice?
---
The set keeps the id the first time and the second add returns false. The print says ignored. The count is 1. Without the set the balance becomes 200. This is RAM. If the process dies, the set is gone and a second apply can land again. In production the unique key should be in the store. The demo is one run. The amount 100 is for study.
:::

:::qa
Why not a new id on every retry?
---
A new id looks like a new payment to the set. The charge happens twice. The same operation must keep the same id. Two different payments are two ids. Both the producer and the consumer must know that id. If only the consumer decides and the producer changes it, idempotency breaks. The user's name is not the idempotency key.
:::
