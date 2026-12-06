---
title: "A topic is a log"
slug: kafka-topics
section: nosql-kafka
description: "A topic is an append-only list. An offset is the position of a message, starting at 0. No broker is running."
tags: [kafka, topic, offset, log]
---

## Introduction

A Kafka topic is a named log. A log means messages only join at the end. They are not updated in the middle. An offset is the position of a message, starting at 0. The first message is offset 0 and the second is offset 1. A partition is one ordered slice of a topic. This chapter has one slice, so the offset is easy to see. The next chapter takes many partitions. This file is not an order bus from Flipkart. The program is a concept model. No broker is running.

The first program appends order-created and order-paid and prints offset 0 and 1. The second program becomes a new reader, replays from 0, and says the next offset will be 2. A Redis list popped. A topic does not pop. The message stays on the log until retention removes it. Retention has no time in this program. The only point is that a reader's read does not delete the message.

## 1. Append only

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Flipkart ki public site https://www.flipkart.com/ product page pe price aur delivery date dikhati hai. Is chapter ke numbers lesson values hain, Flipkart ka private data nahi.
en: Flipkart's public site at https://www.flipkart.com/ shows a product price and a delivery date on the product page. The numbers in this chapter are lesson values, not private data from Flipkart.
:::

:::steps
title: Append only
subtitle: Like Flipkart showing two order events joined at the end
nodes: Append | Zero | One
captions: end | created | paid
pill: ok | focus
step: 1. Append | Append puts the message at the end of the list. | focus: 0
step: 2. Zero | Zero is the first message, order-created. | focus: 1
step: 3. One | One is the second message, order-paid. | focus: 2
:::

### 1.1 Offset 0 and 1

:::steps
title: Offset 0 and 1
subtitle: Like Flipkart and Offset 0 and 1
nodes: Append | Zero | One
captions: end | created | paid
pill: ok | focus
step: 1. Append | Append puts the message at the end of the list. | focus: 0
step: 2. Zero | Zero is the first message, order-created. | focus: 1
step: 3. One | One is the second message, order-paid. | focus: 2
:::

TopicLogDemo is an ArrayList. First order-created, then order-paid. The loop calls the index an offset. The print is offset 0 order-created and offset 1 order-paid. There is no set in the middle. You cannot change offset 0 without breaking the log. This is a small form of immutability. If a wrong event arrives, send a new event, such as order-cancelled. Do not erase the old one. Readers who already read it should still have the old event. If you hide an update, their math breaks.

An offset is an integer and it grows. There is no gap in this small model. A real broker can sometimes show a gap. In an interview, do not say that an offset is always 0, 1, 2 with no holes on every cluster. Say: the position moves forward, not backward. Our print is consecutive because it is one list. If two producers write together, the order can differ. Here there is one thread.

Two events are appended. Offset 0 is created and offset 1 is paid.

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

**Expected output**

```output
offset 0 order-created
offset 1 order-paid
```

### 1.2 The name belongs to the topic

:::steps
title: The name belongs to the topic
subtitle: Like Flipkart and The name belongs to the topic
nodes: Name | One | Many
captions: orders | log | later
pill: ok | focus
step: 1. Name | A name like orders is the subject of the events. | focus: 0
step: 2. One | This chapter has one log. | focus: 1
step: 3. Many | Many topics arrive when the subjects differ. | focus: 2
:::

The topic name is the subject. orders holds order events. payments holds payment events. If you put both in one topic, every reader filters both. A separate topic can also have a separate retention. In our print the topic name sits inside the string order-created, not in a separate variable. The idea is that one list is one subject. A second subject is a second list. A company's topic count is not here.

There is no key yet. A key will choose a partition later. In this chapter every message is on one list, in order. A log is still valid without a key when there is one slice. The next chapter will choose a slice from a key. Here the offset is the address. A reader says: give me offset 1. That is order-paid.

## 2. Replay

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Flipkart ki public site https://www.flipkart.com/ product page pe price aur delivery date dikhati hai. Is chapter ke numbers lesson values hain, Flipkart ka private data nahi.
en: Flipkart's public site at https://www.flipkart.com/ shows a product price and a delivery date on the product page. The numbers in this chapter are lesson values, not private data from Flipkart.
:::

:::steps
title: Replay
subtitle: Like Flipkart showing a new reader starting at 0
nodes: Keep | Read | Next
captions: both | from 0 | offset 2
pill: ok | focus
step: 1. Keep | Keep means both messages stay on the list. | focus: 0
step: 2. Read | Read means a new reader reads both from 0. | focus: 1
step: 3. Next | Next means the next write would be offset 2. | focus: 2
:::

### 2.1 A read does not delete the message

:::steps
title: A read does not delete the message
subtitle: Like Flipkart and A read does not delete the message
nodes: Keep | Read | Next
captions: both | from 0 | offset 2
pill: ok | focus
step: 1. Keep | Keep means both messages stay on the list. | focus: 0
step: 2. Read | Read means a new reader reads both from 0. | focus: 1
step: 3. Next | Next means the next write would be offset 2. | focus: 2
:::

TopicRetainDemo first prints replay from 0, then read 0 order-created, read 1 order-paid, then live tail next offset=2. Live tail means the next message will arrive here. The old messages did not leave. Redis LPOP removes a message. A Kafka consumer leaves the message even after reading. That difference is one line in an interview. A queue gives a message to one reader and removes it. A log gives the same message to many readers.

Each reader remembers its own offset. A reader that has reached 1 will continue from 2. Another reader can start at 0. The topic does not delete their offsets. In this program there is only the second reader. Assume the first one finished. Keeping your own offset is the job of the later consumer chapter, together with a group. Here the only point is that the log is complete.

A new reader reads both events from 0. The next offset is 2. The message is not deleted.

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

**Expected output**

```output
replay from 0
read 0 order-created
read 1 order-paid
live tail next offset=2
```

### 2.2 Retention is a separate question

:::steps
title: Retention is a separate question
subtitle: Like Flipkart and Retention is a separate question
nodes: Time | Size | Keep
captions: later | later | now
pill: ok | focus
step: 1. Time | After some time a broker can delete a message. | focus: 0
step: 2. Size | A full disk can delete too. | focus: 1
step: 3. Keep | This demo has no clock. | focus: 2
:::

A retention policy says how long a message stays. Seven days or one size. After that an offset can disappear and an old reader cannot read from there. This is not a pop. It is expiry. We have no expiry, so replay always starts at 0. In an interview, say: the log is complete only while retention keeps it. Do not say forever. Disk is not free.

A compact topic is different. It keeps the latest message for a key, and older versions can go. Our topic is not compact. Both events stay, even if the key were the same. Think about compact when you want the latest state, not the history. If you want history, do not delete. These are two policies. One policy in one program. Our policy is: do not remove anything.

## 3. The reader is separate

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Flipkart ki public site https://www.flipkart.com/ product page pe price aur delivery date dikhati hai. Is chapter ke numbers lesson values hain, Flipkart ka private data nahi.
en: Flipkart's public site at https://www.flipkart.com/ shows a product price and a delivery date on the product page. The numbers in this chapter are lesson values, not private data from Flipkart.
:::

:::steps
title: The reader is separate
subtitle: Like Flipkart showing the log kept apart from the reader
nodes: Write | Store | Serve
captions: append | keep | offset
pill: ok | focus
step: 1. Write | Write only joins at the end. | focus: 0
step: 2. Store | Store does not delete a message because of a reader. | focus: 1
step: 3. Serve | Serve gives the message from an offset. | focus: 2
:::

### 3.1 The log's job is to write

:::steps
title: The log's job is to write
subtitle: Like Flipkart and The log's job is to write
nodes: Write | Store | Serve
captions: append | keep | offset
pill: ok | focus
step: 1. Write | Write only joins at the end. | focus: 0
step: 2. Store | Store does not delete a message because of a reader. | focus: 1
step: 3. Serve | Serve gives the message from an offset. | focus: 2
:::

The topic does not know who is reading. It only gives a message from an offset. The reader itself remembers how far it reached. This is the opposite of a Redis list, where pop joins the reader and the store. The benefit of keeping them apart is that a new reader can read old history. The cost is that a reader who does not move its offset falls behind. Lag is a later metric. There is no metric here. Only the idea: the log and the reader are two things.

A producer is who appends. A consumer is who reads. Those two words are enough here. A consumer group, which splits partitions across many consumers, will be defined in later chapters. This chapter has one reader. Do not call it a group. One reader can read the whole list. A group is needed when one list must be split across people and one message should be processed once.

### 3.2 Order inside one list

:::steps
title: Order inside one list
subtitle: Like Flipkart and Order inside one list
nodes: Same | Split | Wait
captions: offsets | later | now
pill: ok | focus
step: 1. Same | On the same list, offset 0 is always before 1. | focus: 0
step: 2. Split | The next chapter will split into many partitions. | focus: 1
step: 3. Wait | For now the order of one list is enough. | focus: 2
:::

Inside one partition, or one list in this demo, the order is fixed. order-created is at offset 0 and order-paid is at offset 1. A reader who starts at the beginning will not see 1 before 0. There is no order promise between two partitions. That is the next chapter. Do not say here that on many machines 0 will always appear before 1. On one list, yes. Across slices, no.

Keeping the same key builds order on one slice. All events of order-1 stay on one partition. There is no key yet, there is one list, so the order is automatic. When you make two lists, order can break without a key. The next program will show a key. End this chapter on one list.

## 4. No broker ran

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Flipkart ki public site https://www.flipkart.com/ product page pe price aur delivery date dikhati hai. Is chapter ke numbers lesson values hain, Flipkart ka private data nahi.
en: Flipkart's public site at https://www.flipkart.com/ shows a product price and a delivery date on the product page. The numbers in this chapter are lesson values, not private data from Flipkart.
:::

:::steps
title: No broker ran
subtitle: Like Flipkart showing the list not called a cluster
nodes: List | Port | Name
captions: java | closed | topic
pill: ok | focus
step: 1. List | The list is a Java ArrayList. | focus: 0
step: 2. Port | A broker port did not open. | focus: 1
step: 3. Name | The names offset and topic are the words people use. | focus: 2
:::

### 4.1 Concept model

:::steps
title: Concept model
subtitle: Like Flipkart and Concept model
nodes: List | Port | Name
captions: java | closed | topic
pill: ok | focus
step: 1. List | The list is a Java ArrayList. | focus: 0
step: 2. Port | A broker port did not open. | focus: 1
step: 3. Name | The names offset and topic are the words people use. | focus: 2
:::

Both files have a concept-model comment. There is no socket. You are learning a log and an offset. When you run Kafka locally, produce and consume will show these same two messages if you keep one partition. Replication, which is copies of a message, is not in this chapter. There is one copy. Read leader and follower when you talk about a machine falling. This one list does not fall.

An acknowledged write, where the producer learns that the log has stored the message, is not here. Our add returns immediately, in memory. There is no disk flush. In an interview, do not say this program keeps messages after a crash. It does not. The process ends, the list ends. Durability is the broker's job. Here we have the shape.

### 4.2 The next slice

:::steps
title: The next slice
subtitle: Like Flipkart and The next slice
nodes: One | Many | Key
captions: list | partitions | same key
pill: ok | focus
step: 1. One | One list is the whole story of this chapter. | focus: 0
step: 2. Many | Many slices in the next chapter will keep offsets apart. | focus: 1
step: 3. Key | A key will send the same message to the same slice. | focus: 2
:::

The account of the topic chapter: offset 0 is created, offset 1 is paid, replay starts at 0, and the next offset is 2. A read does not delete. Order exists inside one list. The word partition has already appeared: an ordered slice of a topic. In the next chapter there will be two slices and the offset in each slice will start at 0. A consumer group comes after that. There is one reader now.

In an interview, say one difference between a Redis list and a Kafka topic: pop versus stay. Then write offset 0 and 1. Then say retention is not forever, and this demo has no clock. We are not writing their topic names.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: A topic is an append-only log. Offset 0 is the first message. | order-created.
line: A read does not delete the message. A new reader can start at 0. | Unlike a Redis pop.
line: A partition is one ordered slice of a topic. | This chapter has one slice.
line: Retention is expiry, not a pop. This demo has no clock. | Do not say forever.
line: The producer appends. The consumer reads. There is no group yet. | One reader.
line: This list is in memory. It is not a broker. | Concept model.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Append only.** TopicLogDemo is an ArrayList. First order-created, then order-paid. The loop calls the index an offset. The print is offset 0 order-created and offset 1 order-paid. There is no set in the middle. You cannot change offset 0 without breaking the log. This is a small form of immutability. If a wrong event arrives, send a new event, such as order-cancelled. Do not erase the old one. Readers who already read it should still have the old event. If you hide an update, their math breaks.
- **2. Replay.** TopicRetainDemo first prints replay from 0, then read 0 order-created, read 1 order-paid, then live tail next offset=2. Live tail means the next message will arrive here. The old messages did not leave. Redis LPOP removes a message. A Kafka consumer leaves the message even after reading. That difference is one line in an interview. A queue gives a message to one reader and removes it. A log gives the same message to many readers.
- **3. The reader is separate.** The topic does not know who is reading. It only gives a message from an offset. The reader itself remembers how far it reached. This is the opposite of a Redis list, where pop joins the reader and the store. The benefit of keeping them apart is that a new reader can read old history. The cost is that a reader who does not move its offset falls behind. Lag is a later metric. There is no metric here. Only the idea: the log and the reader are two things.
- **4. No broker ran.** Both files have a concept-model comment. There is no socket. You are learning a log and an offset. When you run Kafka locally, produce and consume will show these same two messages if you keep one partition. Replication, which is copies of a message, is not in this chapter. There is one copy. Read leader and follower when you talk about a machine falling. This one list does not fall.

## Practice Questions

1. What are the offsets of the two events?

:::answer
**Answer:** order-created is offset 0. order-paid is offset 1.

1. Append happens only at the end.
2. There is no update in the middle.
3. The next offset will be 2.

**Edges:** Do not erase a wrong event. Send a new event.
:::

2. What does a new reader do?

:::answer
**Answer:** It reads both messages from 0. The log does not become empty.

1. Redis LPOP removes.
2. A topic does not remove on a read.
3. The live tail is the next offset 2.

**Edges:** Each reader keeps its own offset.
:::

3. What is a partition in this chapter?

:::answer
**Answer:** One ordered slice of a topic. Here there is one slice, so one list.

1. The offset grows from 0 inside that slice.
2. There is no order promise between slices.
3. That is the next chapter.

**Edges:** There is no key yet.
:::

4. How is retention different from a pop?

:::answer
**Answer:** Retention is expiry after time or size. A pop removes as soon as a reader reads.

1. This demo has no clock.
2. Replay always starts at 0.
3. Do not say forever.

**Edges:** A compact topic keeps the latest key. Ours is not compact.
:::

5. Who are the producer and the consumer?

:::answer
**Answer:** The producer appends. The consumer reads. There is no group yet.

1. One reader can read the whole list.
2. A group is for when you must split the work.
3. The topic does not know who is reading.

**Edges:** A lag metric is not here.
:::

6. Why does the message not survive a crash?

:::answer
**Answer:** The list is in memory. There is no disk flush. Durability is the broker's job.

1. Add returns immediately.
2. The process ends and the list ends.
3. Replication is not in this chapter.

**Edges:** The shape is showing, not a cluster.
:::

## Assignment

Append order-created and order-paid on a list and print offset 0 and 1. Then replay from 0 and print next offset 2. Do not update a message in the middle. In a comment, say pop and retention are different, and this program has no clock. Do not open a socket.

## Q&A

:::qa
What is the difference between a topic and a Redis list?
---
A Redis list removes the message on pop. A topic keeps the message on a read. Many readers can read the same offset 0 and 1. A queue gives the message to one reader and deletes it.

An offset is a position, starting at 0. The log only moves forward. Do not erase a wrong event. Send a new event, such as cancelled. An old reader should not lose its math.
:::

:::qa
What is an offset?
---
The position of one message in that ordered slice, starting at 0. The first event is 0, the second is 1, and the next write is 2. The position does not move backward.

This small model has no gap. A real broker can show a gap. Do not say every cluster always has consecutive numbers. Say: they move forward.
:::

:::qa
What is the first meaning of a partition?
---
One ordered slice of a topic. This chapter has one slice, so one list, and the order inside it is firm. There is no order promise between slices.

The next chapter will show two slices and each slice's offset will start at 0. A key will choose the same slice. There is no key yet.
:::

:::qa
Why does replay start at 0?
---
This demo has no retention expiry. The message is not deleted. A new reader can see the whole list. The next offset is 2 because there are two messages.

Real retention can delete after time or size. Do not say forever. A compact topic is different. It keeps the latest key. Ours is not compact.
:::

:::qa
Why is a consumer group not in this chapter?
---
One reader can read the whole list. A group is needed when the work must be split and one message should be processed once. That definition comes in a later chapter, with partitions.

The producer appends. The consumer reads. The topic does not know who is reading. The reader keeps its own offset.
:::

:::qa
Why is this not a Kafka broker?
---
The ArrayList is in memory. No port opened. After a crash the list does not survive. Durability and replication belong to a broker. The comment says concept-model.

The shape is true: append, offset, replay. A company's topic name is not here. Do not call one list a cluster.
:::

