---
title: "Three kinds of delivery"
slug: kafka-delivery
section: nosql-kafka
description: "If the commit happens first, a message can be lost. If processing happens first, a message can repeat. Exactly once needs a boundary."
tags: [kafka, delivery, idempotent, offset]
---

## Introduction

The delivery question is: after a crash, how many times was the message processed. At most once means not more than one, but zero is possible. At least once means at least one, but two is possible. Exactly once means the effect happens one time, inside a boundary. This is not network magic. This file is not a payment bus from Paytm. The program is a concept model. No broker is running.

The first program prints three lines. A crash after the commit and before the process means the message is lost. A crash after the process and before the commit means the message is repeated. Exactly once needs an idempotent effect inside a boundary. The second program applies pay-9 twice. The first time applies 100. The second time the duplicate is ignored. The effect count is 1. The set of ids is that boundary. Bytes can arrive twice on the wire. The effect is one.

## 1. The crash point

:::company
name: Paytm
url: https://paytm.com
hi: Paytm ki public site https://paytm.com/ pe recharge aur payment options browser mein dikhte hain. Is chapter ke numbers lesson values hain, Paytm ka private data nahi.
en: Paytm's public site at https://paytm.com/ shows recharge and payment options a person can start in the browser. The numbers in this chapter are lesson values, not private data from Paytm.
:::

:::steps
title: The crash point
subtitle: Like Paytm showing a break between the commit and the process
nodes: Read | Work | Commit
captions: offset | effect | save
pill: ok | focus
step: 1. Read | Read brings the message from the log. | focus: 0
step: 2. Work | Work does the effect, such as writing money. | focus: 1
step: 3. Commit | Commit saves the offset in the group. | focus: 2
:::

### 1.1 Two steps

:::steps
title: Two steps
subtitle: Like Paytm and Two steps
nodes: Read | Work | Commit
captions: offset | effect | save
pill: ok | focus
step: 1. Read | Read brings the message from the log. | focus: 0
step: 2. Work | Work does the effect, such as writing money. | focus: 1
step: 3. Commit | Commit saves the offset in the group. | focus: 2
:::

Three things are separate. The message is on the log. Your effect is separate, such as a balance. The group's committed offset is separate. A crash can sit between them. You can put all three in one atomic box only when the effect is in the same system, such as another Kafka topic. An outside bank, an email, or an SMS does not enter that box. So the sentence exactly once is incomplete until you say the boundary. Our first program only states the crash point. It does not change a balance.

Auto commit moves the offset on a timer, even if your code is in the middle of a message. It leans toward at most once if the commit happens before the process. You do a manual commit after the process. That leans toward at least once. Both are tools. Neither is exactly once. Do not turn the tool's name into the result. The result comes from the crash point.

### 1.2 Three lines

:::steps
title: Three lines
subtitle: Like Paytm and Three lines
nodes: Most | Least | Exact
captions: lost | repeat | boundary
pill: ok | focus
step: 1. Most | Most is commit then crash, message lost. | focus: 0
step: 2. Least | Least is process then crash before commit, message repeated. | focus: 1
step: 3. Exact | Exact needs an idempotent effect. | focus: 2
:::

DeliveryModesDemo prints three sentences, three modes. At most once: commit then crash, message lost. You moved the offset, the work did not happen, and a restart will skip that message. At least once: process then crash before commit, message repeated. The work happened, the offset is old, and a restart will do the work again. The exactly once line says an idempotent effect is needed inside a boundary. That line is not magic. It is a requirement.

If log retention deletes the message, at least once can still lose it. Replay exists only while the message is still on the log. The earlier chapter did not call retention forever. Neither does this one. The promise of at least once lasts as long as the log keeps the message. After that, whether it was processed is known from the offset, and the message itself will not be found. This is not a wish. It is disk.

Three lines: commit first can lose, process first can repeat, and exactly once needs a boundary.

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

**Expected output**

```output
at-most-once commit then crash -> message lost
at-least-once process then crash before commit -> message repeated
exactly-once needs an idempotent effect inside a boundary
```

## 2. At most once

:::company
name: Paytm
url: https://paytm.com
hi: Paytm ki public site https://paytm.com/ pe recharge aur payment options browser mein dikhte hain. Is chapter ke numbers lesson values hain, Paytm ka private data nahi.
en: Paytm's public site at https://paytm.com/ shows recharge and payment options a person can start in the browser. The numbers in this chapter are lesson values, not private data from Paytm.
:::

:::steps
title: At most once
subtitle: Like Paytm showing the offset moved first
nodes: Commit | Crash | Skip
captions: saved | before work | gone
pill: ok | focus
step: 1. Commit | Commit moves the offset forward. | focus: 0
step: 2. Crash | The crash happens before the process. | focus: 1
step: 3. Skip | Skip means the restart does not see that message. | focus: 2
:::

### 2.1 Loss is allowed

:::steps
title: Loss is allowed
subtitle: Like Paytm and Loss is allowed
nodes: Commit | Crash | Skip
captions: saved | before work | gone
pill: ok | focus
step: 1. Commit | Commit moves the offset forward. | focus: 0
step: 2. Crash | The crash happens before the process. | focus: 1
step: 3. Skip | Skip means the restart does not see that message. | focus: 2
:::

Choose at most once when a duplicate does more harm and a loss is acceptable. For example a metric count that can be a little low, but a double count would make the graph lie. On a payment this mode is often wrong, because missing money is bad. Join the mode to the use case. Do not paste at least once on every topic, and do not paste at most once on every topic either. We are not writing their flow.

In this mode there is no retry, because the offset has already moved. A producer retry is different. The producer can send again if the ack does not arrive. The consumer's at most once does not stop the producer's retry. The two ends differ. If the consumer commits early and the producer retries, two messages can still arrive, at different offsets. The words at most once are only for that consumer loop where the commit is first. They are not a promise of the whole journey.

### 2.2 When the harm is small

:::steps
title: When the harm is small
subtitle: Like Paytm and When the harm is small
nodes: Metric | Page | Not
captions: count | view | money
pill: ok | focus
step: 1. Metric | A metric that is a little low is often acceptable. | focus: 0
step: 2. Page | A page view twice makes the number larger. | focus: 1
step: 3. Not | Not money, where a loss is often refused. | focus: 2
:::

Data with small harm can live with at most once. One lost page view puts the report a little low. One page view twice puts the report high, which is sometimes worse. Then at most once is better than at least once. This is a judgement. In the code we are not counting a metric. It is only a printed line. Say the use case, then the mode. Do not reverse that.

Monitoring should watch this mode on its own. You will want a count of lost messages, or you will not know that at most once is really losing them. Our print has one line, not a counter. In production that counter is separate. Here we have the shape. Do not invent an alert number.

## 3. At least once

:::company
name: Paytm
url: https://paytm.com
hi: Paytm ki public site https://paytm.com/ pe recharge aur payment options browser mein dikhte hain. Is chapter ke numbers lesson values hain, Paytm ka private data nahi.
en: Paytm's public site at https://paytm.com/ shows recharge and payment options a person can start in the browser. The numbers in this chapter are lesson values, not private data from Paytm.
:::

:::steps
title: At least once
subtitle: Like Paytm showing a commit forgotten after the process
nodes: Work | Crash | Again
captions: done | no commit | replay
pill: ok | focus
step: 1. Work | Work means the effect already happened. | focus: 0
step: 2. Crash | The crash is before the commit. | focus: 1
step: 3. Again | Again means the restart will give the same message. | focus: 2
:::

### 3.1 A duplicate is allowed

:::steps
title: A duplicate is allowed
subtitle: Like Paytm and A duplicate is allowed
nodes: Work | Crash | Again
captions: done | no commit | replay
pill: ok | focus
step: 1. Work | Work means the effect already happened. | focus: 0
step: 2. Crash | The crash is before the commit. | focus: 1
step: 3. Again | Again means the restart will give the same message. | focus: 2
:::

At least once can carry a job like a payment when the second time is safe. Otherwise it charges twice. The way to make it safe is an idempotent effect: ignore the same id the second time. The second program does this. The first apply is pay-9 amount 100. The second is duplicate pay-9 ignored. The count is 1. The set remembered the id. Without the set, the second apply would make the balance 200. That is a bug. At least once without idempotency is only a duplicate, not safety.

The id is not the user's name. The id is the operation, pay-9. Two different payments are two ids. A retry of the same payment is the same id. If you build a new id on every retry, the set will not help and the charge will apply twice. The idempotency key must stay stable. Both the producer and the consumer should know it. It is not enough for only the consumer to decide, if the producer sends a new id.

### 3.2 The set is the boundary

:::steps
title: The set is the boundary
subtitle: Like Paytm and The set is the boundary
nodes: First | Second | Count
captions: apply | ignore | 1
pill: ok | focus
step: 1. First | First, pay-9 was not in the set, so it applies. | focus: 0
step: 2. Second | Second, the same id is in the set, so ignore. | focus: 1
step: 3. Count | The count stays 1, not 2. | focus: 2
:::

DuplicateEffectDemo uses a LinkedHashSet. add returns true when the id is new. It returns false when it was already there. On false we print ignored. The effect count is the size of the set. This is like a unique key in a database. A real payment table's unique constraint does this job. The set is the process's memory. If a restart empties the set, the duplicate can apply again. So idempotency should live in the store, not only in RAM, when the process can die. Here it is RAM. Say this limit.

Kafka transactions are another boundary. The consumer offset and an output topic can commit in one transaction. Inside that boundary the effect is one time. An HTTP call outside is not in that transaction. If you take the name transaction and also call an email exactly once, that is a lie. The email can go twice. Say: inside Kafka, or inside my database's unique key. Not the whole world.

pay-9 applies 100 the first time. The second time is ignored. The effect count is 1.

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

**Expected output**

```output
apply pay-9 amount=100
duplicate pay-9 ignored
effect count=1
```

## 4. Exactly once, honestly

:::company
name: Paytm
url: https://paytm.com
hi: Paytm ki public site https://paytm.com/ pe recharge aur payment options browser mein dikhte hain. Is chapter ke numbers lesson values hain, Paytm ka private data nahi.
en: Paytm's public site at https://paytm.com/ shows recharge and payment options a person can start in the browser. The numbers in this chapter are lesson values, not private data from Paytm.
:::

:::steps
title: Exactly once, honestly
subtitle: Like Paytm showing no magic claimed outside the boundary
nodes: Inside | Key | Outside
captions: kafka txn | unique id | email
pill: ok | focus
step: 1. Inside | Inside a Kafka transaction, the offset and an output topic can commit together. | focus: 0
step: 2. Key | A key in the database can stop the same id the second time. | focus: 1
step: 3. Outside | Outside, email and SMS are not in that box. | focus: 2
:::

### 4.1 Where it is true

:::steps
title: Where it is true
subtitle: Like Paytm and Where it is true
nodes: Inside | Key | Outside
captions: kafka txn | unique id | email
pill: ok | focus
step: 1. Inside | Inside a Kafka transaction, the offset and an output topic can commit together. | focus: 0
step: 2. Key | A key in the database can stop the same id the second time. | focus: 1
step: 3. Outside | Outside, email and SMS are not in that box. | focus: 2
:::

Exactly once is true when you say which thing happens once. Reading from Kafka and writing to Kafka, with a transaction, can be once inside that pipe. A unique payment id in a database can charge once, even if the message arrives twice. The two boundaries differ. Writing exactly once on one slide without a boundary makes an interviewer think you promised the wire. The wire can send a duplicate. The effect will not change if the boundary is right.

The boundary of our second program is a set in RAM. It is true for the life of the process. The process dies, the set is gone, and a second apply can add 100 again. So this demo is exactly once of the effect inside one run. It is not a production claim. Say this sentence in an interview. A small truth is better than a large lie.

### 4.2 Next is a choice

:::steps
title: Next is a choice
subtitle: Like Paytm and Next is a choice
nodes: Mode | Store | End
captions: crash | which db | log
pill: ok | focus
step: 1. Mode | The mode comes from the crash point. | focus: 0
step: 2. Store | The next chapter chooses SQL, a document, Redis, or a log. | focus: 1
step: 3. End | The end of delivery is that there is no magic. | focus: 2
:::

The account of the delivery chapter: commit first, loss. Process first, repeat. pay-9 twice, one effect, while the set is alive. Exactly once without a boundary is a slogan. The next chapter will choose a store: a table for a balance, a document for a menu, a key for a session, a log for events. A server will not run there either. One did not run here.

In an interview, say the crash point of the three modes, then the idempotency key, then that an email is outside the box. We are not writing their duplicate rate. 100 is a study amount. The effect count 1 belongs to that run.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: At most once commits first. A crash can lose the message. | Offset moved, work did not.
line: At least once processes first. A crash can repeat the message. | Work done, offset old.
line: pay-9 applies once. The second time is ignored. | Effect count 1.
line: Exactly once needs a boundary. An email is outside that box. | Do not promise the wire.
line: A new id on every retry will charge twice. | Keep pay-9 stable.
line: This set lives in RAM. It is not a broker guarantee. | Concept model.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. The crash point.** Three things are separate. The message is on the log. Your effect is separate, such as a balance. The group's committed offset is separate. A crash can sit between them. You can put all three in one atomic box only when the effect is in the same system, such as another Kafka topic. An outside bank, an email, or an SMS does not enter that box. So the sentence exactly once is incomplete until you say the boundary. Our first program only states the crash point. It does not change a balance.
- **2. At most once.** Choose at most once when a duplicate does more harm and a loss is acceptable. For example a metric count that can be a little low, but a double count would make the graph lie. On a payment this mode is often wrong, because missing money is bad. Join the mode to the use case. Do not paste at least once on every topic, and do not paste at most once on every topic either. We are not writing their flow.
- **3. At least once.** At least once can carry a job like a payment when the second time is safe. Otherwise it charges twice. The way to make it safe is an idempotent effect: ignore the same id the second time. The second program does this. The first apply is pay-9 amount 100. The second is duplicate pay-9 ignored. The count is 1. The set remembered the id. Without the set, the second apply would make the balance 200. That is a bug. At least once without idempotency is only a duplicate, not safety.
- **4. Exactly once, honestly.** Exactly once is true when you say which thing happens once. Reading from Kafka and writing to Kafka, with a transaction, can be once inside that pipe. A unique payment id in a database can charge once, even if the message arrives twice. The two boundaries differ. Writing exactly once on one slide without a boundary makes an interviewer think you promised the wire. The wire can send a duplicate. The effect will not change if the boundary is right.

## Practice Questions

1. What happens if the commit is before the process and then a crash?

:::answer
**Answer:** The message is lost. The restart will skip it. This is at most once.

1. The offset has already moved.
2. The work did not happen.
3. There is no retry in that loop.

**Edges:** On a payment this mode is often wrong.
:::

2. A crash after the process and before the commit?

:::answer
**Answer:** The message is repeated. The work will happen again. This is at least once.

1. The offset is old.
2. Replay happens if the message is still on the log.
3. If retention deletes it, this can lose too.

**Edges:** Without idempotency it charges twice.
:::

3. What is the effect count when pay-9 is applied twice?

:::answer
**Answer:** 1. The second time the duplicate is ignored.

1. The first apply is amount 100.
2. The set remembers the id.
3. RAM can be empty after a restart.

**Edges:** Do not build a new id on every retry.
:::

4. Where is exactly once true?

:::answer
**Answer:** Inside one boundary: inside a Kafka transaction, or inside a unique key.

1. An email is not in that box.
2. The wire can send a duplicate.
3. Say the boundary, not a slogan.

**Edges:** Our set is true for one run.
:::

5. Which mode does auto commit lean toward?

:::answer
**Answer:** At most once, if the commit happens before the process.

1. A manual commit afterwards leans toward at least once.
2. The tool's name is not the result.
3. Look at the crash point.

**Edges:** A producer retry is a different end.
:::

6. Why is the id the operation's?

:::answer
**Answer:** A retry of the same payment is the same id. A new id will apply twice.

1. pay-9 is one operation.
2. Two payments are two ids.
3. Both the producer and the consumer should know the id.

**Edges:** The user's name is not the idempotency key.
:::

## Assignment

Print three lines: loss for at most once, a repeat for at least once, and a boundary for exactly once. Then apply pay-9 twice, 100 the first time, ignore the second, count 1. In a comment, say the set is RAM, it can be empty after a restart, and an email is not in this boundary. Do not open a socket.

## Q&A

:::qa
What is the crash point of at most once and of at least once?
---
At most once commits and can fall before the process. The offset is ahead, the work did not happen, and the restart will skip. Loss is possible. A duplicate is not, in that loop.

At least once processes and can fall before the commit. The work is done, the offset is old, and the restart will do it again. A duplicate is possible. If retention deletes the message, this can lose it too.
:::

:::qa
Why not turn exactly once into a slogan?
---
The wire can send a duplicate. It is true when there is a boundary. Inside a Kafka transaction, a read and a Kafka write can be once. An email outside is not.

A unique payment id in a database is also a boundary. The message can arrive twice and the charge once. The two boundaries differ. Exactly once without a boundary is a lie.
:::

:::qa
Why is pay-9 twice one effect?
---
The set keeps the id the first time and add is false the second time. The print says ignored. The count is 1. Without the set the balance would become 200.

This is RAM. If the process dies, the set is gone and a second apply can land again. In production the unique key should be in the store. The demo is one run.
:::

:::qa
Why not a new id on every retry?
---
A new id looks like a new payment to the set. The charge happens twice. The same operation should keep the same id. Two different payments are two ids.

Both the producer and the consumer should know that id. If only the consumer decides and the producer changes it, idempotency breaks.
:::

:::qa
Why is auto commit not exactly once?
---
A timer can move the offset in the middle of processing. A crash after that can skip the message. This leans toward at most once. The tool's name does not create the result.

A manual commit after the process leans toward at least once. Understand both from the crash point. Do not write exactly once on either.
:::

:::qa
Why is this delivery print not a broker guarantee?
---
There are three sentences and one set. No transaction API ran. The comment says concept-model. The RAM boundary is one run.

A real Kafka transaction and a database unique key are different boundaries. An email is outside. A company's duplicate rate is not here. 100 is a study amount.
:::

