---
title: "A topic is a log"
slug: kafka-topics
section: nosql-kafka
description: "A topic is an append-only list. An offset is the position of a message, starting at 0. This is a list in memory. No broker process is running."
tags: ["kafka", "topic", "offset", "log"]
code: java
template: concept
---

## Why it matters

A Redis list removes the message on pop. A new reader cannot see the old history. Many people want to read order events again, and hiding an update in the middle breaks their math. An interviewer asks for offset 0, replay, and retention, without a clock. Without this idea a new reader sees an empty log. Where you'll see this in a real job, order-created and order-paid join at the end of a log, and each reader remembers its own offset.

## Definition

A Kafka topic is a named log. A log means messages only join at the end. They are not updated in the middle. An offset is the position of that message, and the English name is offset. It starts at 0. The first message is offset 0. The second is offset 1. A partition is one ordered slice of a topic. This chapter has one slice, so the offset is easy to see.

A small example: `order-created` is at offset 0 and `order-paid` is at offset 1. A new reader reads both from 0. The next offset is 2.

## How it works

### Join at the end, and do not change the middle

In this model a topic is like an `ArrayList`. First `order-created`, then `order-paid`. The loop calls the index an offset. There is no `set` in the middle. You cannot change offset 0 without breaking the log. This is a small form of immutability. If a wrong event arrives, send a new event, such as `order-cancelled`. Do not erase the old one. A reader who already read it should still have the old event. If you hide an update, their math breaks.

An offset is an integer and it moves forward. There is no gap in this small model. A real broker can sometimes show a gap. Do not say that every cluster always has 0, 1, 2 with no holes. Say the position moves forward, not backward. Our print is consecutive because it is one list. If two producers write together, the order can differ. Here there is one thread.

The topic name is the subject. `orders` holds order events. `payments` holds payment events. If you put both in one topic, every reader filters both. A separate topic can also have a separate retention. In our print the name sits inside the string, not in a separate variable. One list is one subject. There is no key yet. A key will choose a partition in a later chapter. Here the offset is the address. A reader says: give me offset 1. That is `order-paid`.

### A read does not delete the message

A new reader prints `replay from 0`, then `read 0 order-created`, `read 1 order-paid`, then `live tail next offset=2`. Live tail means the next message will arrive here. The old messages did not leave. Redis `LPOP` removes a message. A Kafka consumer leaves the message even after reading. A queue gives a message to one reader and removes it. A log gives the same message to many readers. That is one interview line.

Each reader remembers its own offset. A reader that has reached 1 will continue from 2. Another reader can start at 0. The topic does not delete their offsets. In this program there is only the second reader. Keeping your own offset together with a group is the next chapter. Here the log is complete.

A retention policy says how long a message stays. Seven days or one size. After that an offset can disappear. This is not a pop. It is expiry. We have no expiry, so replay always starts at 0. The log is complete only while retention keeps it. Do not say forever. Disk is not free. A compact topic is different. It keeps the latest message for a key, and older versions can go. Our topic is not compact. Both events stay. Take compact when you want the latest state, not the history. If you want history, do not remove anything.

### The log and the reader are separate

The topic does not know who is reading. It only gives a message from an offset. The reader itself remembers how far it reached. This is the opposite of a Redis list, where pop joins the reader and the store. The benefit of keeping them apart is that a new reader can read old history. The cost is that a reader who does not move its offset falls behind. Lag is a later metric. There is no metric here. The log and the reader are two things.

A producer is who appends. A consumer is who reads. A consumer group, which splits partitions across many consumers, comes in later chapters. This chapter has one reader. Do not call it a group. One reader can read the whole list. A group is needed when the work must be split and one message should be processed once.

Inside one list the order is fixed. `order-created` is at offset 0 and `order-paid` is at offset 1. A reader who starts at the beginning will not see 1 before 0. There is no order promise between two partitions. That is the next chapter. Do not say that across many slices 0 will always appear before 1. On one list, yes.

| | Redis list | Kafka topic |
| --- | --- | --- |
| What it is | The message leaves on pop | An append-only log that stays on a read |
| Syntax | `LPOP` removes from the left | offset 0, then offset 1 |
| When to use | One reader, the next item | Many readers, old history |
| Speed or memory | The message goes once | It stays on disk until retention |
| Common pitfall | A second reader never sees it | Calling it forever, or an update in the middle |

Which one should you pick? If one reader should take the next item, pick a Redis list. If many readers should get the same event, and later start again at 0, pick a topic.

Both files are a list in memory. There is no socket. The comment says `concept-model`. No broker process is running. Add returns immediately. There is no disk flush. The process ends, the list ends. Durability is the broker's job. Replication is not in this chapter. There is one copy. This program does not keep messages after a crash.

## Example

Two events join at the end. Is offset 0 paid or created? Guess.

```java TopicLogDemo.java run
public class TopicLogDemo {
    public static void main(String[] args) {
        // concept-model: a topic is an append-only log. Kafka is not running.
        java.util.List<String> topic = new java.util.ArrayList<>();
        topic.add("order-created");
        topic.add("order-paid");
        for (int i = 0; i < topic.size(); i++) {
            System.out.println("offset " + i + " " + topic.get(i));
        }
    }
}
```

Which event is on the first line at offset 0? Guess.
**Expected output**

```output
offset 0 order-created
offset 1 order-paid
```

The first append is offset 0. The second is offset 1. Nothing was updated in the middle. If a wrong event arrives, do not erase it. Send a new event. Inside one list the order is firm.

A new reader starts at the beginning. Will the next offset be 1, or 2? Guess.

```java TopicRetainDemo.java run
public class TopicRetainDemo {
    public static void main(String[] args) {
        // concept-model: a new reader replays the log from offset 0. No broker.
        String[] log = {"order-created", "order-paid"};
        System.out.println("replay from 0");
        for (int i = 0; i < log.length; i++) System.out.println("read " + i + " " + log[i]);
        System.out.println("live tail next offset=" + log.length);
    }
}
```

Is the live tail 2, or did the log become empty? Guess.
**Expected output**

```output
replay from 0
read 0 order-created
read 1 order-paid
live tail next offset=2
```

The reader reads both messages from 0. The log does not become empty. The next offset is 2 because there are two messages. The next message will arrive there. A Redis pop would have removed the message on the first read. This read does not.

Try it yourself. Write `order-cancelled` at offset 0 and erase the old `order-created`. What does an old reader lose?

:::answer
It loses the first event. The log only moves forward. For a wrong report, send a new event, at offset 2. A reader who already read offset 0 should still have created in its math. An update in the middle breaks that math.
:::

## Common mistakes

- Erasing a wrong event. Send a new event and leave the old one.
- Treating a read as a pop. A topic leaves the message. A Redis list removes it.
- Calling retention forever. After time or size an offset can disappear.
- Turning this small model's consecutive 0, 1, 2 into a rule for every broker. The position moves forward.
- Calling one reader a consumer group. A group comes later, when the work must be split.

## Summary

- **Append.** `order-created` is offset 0 and `order-paid` is offset 1. There is no update in the middle.
- **Replay.** A new reader reads both from 0. The next offset is 2. The message is not deleted.
- **Retention.** Expiry is time or size, not a pop. This demo has no clock.
- **Reader.** Each reader keeps its own offset. The topic does not know who is reading.
- **Memory.** This list does not survive a crash. Durability is the broker's job. Here we have the shape.

The next chapter is Partition and offset, where each slice starts its offset at 0 and the same key stays on the same slice.

## Practice

1. What are the offsets of the two events, and what will the next offset be?

:::answer
`order-created` is offset 0. `order-paid` is offset 1. The next write is offset 2. Append happens only at the end. Do not erase a wrong event. Send a new event.
:::

2. Why does a new reader not delete the message?

:::answer
A topic keeps the message on a read. Redis `LPOP` removes it. A new reader sees both events from 0. The live tail is the next offset 2. Each reader keeps its own offset. A queue gives the message to one reader and deletes it.
:::

## Interview Q&A

:::qa
What is the difference between a topic and a Redis list?
---
A Redis list removes the message on pop. A topic keeps the message on a read. Many readers can read the same offset 0 and 1. A queue gives the message to one reader and deletes it. An offset is a position, starting at 0. The log only moves forward. Do not erase a wrong event. Send a new event, such as cancelled.
:::

:::qa
What is an offset?
---
The position of one message in that ordered slice, starting at 0. The first event is 0, the second is 1, and the next write is 2. The position does not move backward. This small model has no gap. A real broker can show a gap. Do not say every cluster always has consecutive numbers. Say they move forward.
:::

:::qa
Why does replay start at 0?
---
This demo has no retention expiry. The message is not deleted. A new reader can see the whole list. The next offset is 2 because there are two messages. Real retention can delete after time or size. Do not say forever. A compact topic is different. It keeps the latest key. Ours is not compact.
:::

:::qa
Why is this not a Kafka broker?
---
The `ArrayList` is in memory. No port opened. After a crash the list does not survive. Durability and replication belong to a broker. The comment says `concept-model`. The shape is true: append, offset, replay. Do not call one list a cluster. The producer appends and the consumer reads.
:::
