---
title: "Consumer group"
slug: kafka-consumer-groups
section: nosql-kafka
description: "A consumer group splits partitions so one slice is read by one member. A second group reads the same log again."
tags: [kafka, consumer-group, rebalance, offset]
---

## Introduction

A consumer group is a set of consumers that split a topic's partitions among themselves. Inside the group, one partition sits with one member, so one message is processed once in that group. A second group is a different set. It reads the same log again, with its own offsets. This file is not a trip pipeline from Uber. The program is a concept model. No broker is running.

The first program shows a billing group. Member A reads partition 0, order-created. Member B reads partition 1, order-paid. Member C of the analytics group reads both partitions, because C is alone in that group. The second program is a rebalance. There are two members, B leaves, and A takes both partitions. A commit does not print here. The idea is that the new owner continues from the old offset.

## 1. What a group means

:::company
name: Uber
url: https://www.uber.com
hi: Uber ki public site https://www.uber.com/ pe rider trip request karta hai aur pickup point dikhta hai. Is chapter ke numbers lesson values hain, Uber ka private data nahi.
en: Uber's public site at https://www.uber.com/ lets a rider request a trip and see a pickup point. The numbers in this chapter are lesson values, not private data from Uber.
:::

:::steps
title: What a group means
subtitle: Like Uber showing billing split across two members
nodes: A | B | Once
captions: p0 | p1 | group
pill: ok | focus
step: 1. A | A reads partition 0, order-created. | focus: 0
step: 2. B | B reads partition 1, order-paid. | focus: 1
step: 3. Once | Once means the message does not go twice inside billing. | focus: 2
:::

### 1.1 One slice, one member

:::steps
title: One slice, one member
subtitle: Like Uber and One slice, one member
nodes: A | B | Once
captions: p0 | p1 | group
pill: ok | focus
step: 1. A | A reads partition 0, order-created. | focus: 0
step: 2. B | B reads partition 1, order-paid. | focus: 1
step: 3. Once | Once means the message does not go twice inside billing. | focus: 2
:::

The first two lines of ConsumerGroupDemo are billing. A reads only partition 0 offset 0. B reads only partition 1 offset 0. Both are in one group, so the work is shared, not copied. If A and B both read partition 0, order-created can become a bill twice. The group stops that by assignment: one partition, one member. This is like a lock, but on a slice, not on a message. A message lock is a different pattern.

If there are more partitions than members, one member can take several slices. If there are more members than partitions, some members sit idle. With two partitions and three members, one member has no slice. That is why the partition count is a ceiling on parallelism. The earlier chapter kept the count fixed. Here the reason shows. Buying an extra member does not add work when there are only two slices.

### 1.2 The offset belongs to the group

:::steps
title: The offset belongs to the group
subtitle: Like Uber and The offset belongs to the group
nodes: Group | Part | Off
captions: billing | 0 | remember
pill: ok | focus
step: 1. Group | The billing group keeps its own offset. | focus: 0
step: 2. Part | Partition 0's offset moves forward as A reads. | focus: 1
step: 3. Off | The offset is not shared with the other group. | focus: 2
:::

A committed offset is the number up to which the group has processed successfully. The next start is from there, not from 0, unless you reset. This program does not print a commit. The readers show offset 0, which means the start. Say the idea: the group remembers the offset together with the partition. The member alone does not remember it, because the member can leave. In a rebalance the new member picks up that offset. That is the reason for the second program.

A commit on every message can be expensive, and a commit every hundred is a risk. Fewer commits mean more replay after a crash. More commits mean more writes. This connects to the delivery chapter. Here only this: the offset is a property of the group. Auto commit, which commits on a timer by itself, is easy, and if it commits before processing the message can be lost. Manual commit after processing is safer and can deliver twice. Both names come later.

## 2. A second group

:::company
name: Uber
url: https://www.uber.com
hi: Uber ki public site https://www.uber.com/ pe rider trip request karta hai aur pickup point dikhta hai. Is chapter ke numbers lesson values hain, Uber ka private data nahi.
en: Uber's public site at https://www.uber.com/ lets a rider request a trip and see a pickup point. The numbers in this chapter are lesson values, not private data from Uber.
:::

:::steps
title: A second group
subtitle: Like Uber showing analytics given the same events again
nodes: Alone | P0 | P1
captions: one member | created | paid
pill: ok | focus
step: 1. Alone | Analytics has only C, so C is alone. | focus: 0
step: 2. P0 | On P0, C reads order-created. | focus: 1
step: 3. P1 | On P1, C also reads order-paid. | focus: 2
:::

### 2.1 C reads both slices

:::steps
title: C reads both slices
subtitle: Like Uber and C reads both slices
nodes: Alone | P0 | P1
captions: one member | created | paid
pill: ok | focus
step: 1. Alone | Analytics has only C, so C is alone. | focus: 0
step: 2. P0 | On P0, C reads order-created. | focus: 1
step: 3. P1 | On P1, C also reads order-paid. | focus: 2
:::

The third and fourth lines of the program are analytics. C reads both partition 0 and partition 1. Billing had split them. Analytics did not, because there is one member. The two groups read the message independently. Billing's read does not move analytics' offset. This is the benefit of a log. In a queue, if one reader takes the message, the second does not see it. Here both see it.

You make two groups when there are two jobs. Billing takes money. Analytics builds a report. Do not put both jobs on one member in one group if their speeds differ. Slow analytics will stop fast billing if they share one thread. A separate group is a separate speed. This is a small idea of scale, not a machine count. We have three names, A, B, and C. They are not processes. It is a print.

Billing's A and B split the partitions. Analytics C reads both again.

```java ConsumerGroupDemo.java run
public class ConsumerGroupDemo {
    public static void main(String[] args) {
        // concept-model: one group splits partitions. A second group reads them too.
        String[] parts = {"order-created", "order-paid"};
        System.out.println("group billing member A reads partition 0 offset 0 " + parts[0]);
        System.out.println("group billing member B reads partition 1 offset 0 " + parts[1]);
        System.out.println("group analytics member C reads partition 0 offset 0 " + parts[0]);
        System.out.println("group analytics member C reads partition 1 offset 0 " + parts[1]);
    }
}
```

**Expected output**

```output
group billing member A reads partition 0 offset 0 order-created
group billing member B reads partition 1 offset 0 order-paid
group analytics member C reads partition 0 offset 0 order-created
group analytics member C reads partition 1 offset 0 order-paid
```

### 2.2 A wrong group id

:::steps
title: A wrong group id
subtitle: Like Uber and A wrong group id
nodes: Id | Share | New
captions: name | offsets | restart
pill: ok | focus
step: 1. Id | The id is the group's name, not the member's. | focus: 0
step: 2. Share | The same id shares the same offsets. | focus: 1
step: 3. New | A new id will read from the start, from 0. | focus: 2
:::

The group id is a string, such as billing. Two processes that keep the same id are one group. A new id by mistake, such as billing-2, makes a new group and it will read from 0. Old bills can be created again. So keep the id in config. Do not build it at random in code. In our print the names are billing and analytics, not random. On restart the same id means the same offset. That works when the commit is saved. Here the commit is not saved. Only the name is.

The member id is different, A or B. It can change in a rebalance. The group id should not change when you want the same work to continue. Do not treat the two ids as one. If a log file shows the group id, the offsets belong to it. If it shows the member id, that is only which process is alive now. After a crash the member id can be new and the group id can stay the same.

## 3. Rebalance

:::company
name: Uber
url: https://www.uber.com
hi: Uber ki public site https://www.uber.com/ pe rider trip request karta hai aur pickup point dikhta hai. Is chapter ke numbers lesson values hain, Uber ka private data nahi.
en: Uber's public site at https://www.uber.com/ lets a rider request a trip and see a pickup point. The numbers in this chapter are lesson values, not private data from Uber.
:::

:::steps
title: Rebalance
subtitle: Like Uber showing both slices given to A when B leaves
nodes: Two | Leave | One
captions: A and B | B | A both
pill: ok | focus
step: 1. Two | Two members start, A on p0 and B on p1. | focus: 0
step: 2. Leave | Leave means B goes. | focus: 1
step: 3. One | One means A takes both partitions. | focus: 2
:::

### 3.1 B leaves

:::steps
title: B leaves
subtitle: Like Uber and B leaves
nodes: Two | Leave | One
captions: A and B | B | A both
pill: ok | focus
step: 1. Two | Two members start, A on p0 and B on p1. | focus: 0
step: 2. Leave | Leave means B goes. | focus: 1
step: 3. One | One means A takes both partitions. | focus: 2
:::

RebalanceDemo first prints members=2 partitions=2. A owns partition 0. B owns partition 1. Then B leaves. Then A owns partition 0 and A owns partition 1. No member is left idle. The assignment happened again. What B was reading, A will read now. If B crashed without a commit, A will see those messages again. If the commit happened, A will continue forward. The program does not print this difference. You will join it to the delivery chapter.

During a rebalance, processing can pause. Members wait until the new assignment is decided. A long rebalance is a long pause. So do not drop members again and again. If a deploy restarts everyone together, many rebalances happen. A rolling restart gives a smaller shock. This is operations talk, not in this Java file. One line is enough in an interview: B left, A took the slice, and an old commit means a repeat.

B leaves and A takes both partitions. Before that, A had p0 and B had p1.

```java RebalanceDemo.java run
public class RebalanceDemo {
    public static void main(String[] args) {
        // concept-model: when one member leaves, the remaining member takes both partitions.
        System.out.println("members=2 partitions=2");
        System.out.println("A owns partition 0");
        System.out.println("B owns partition 1");
        System.out.println("B leaves");
        System.out.println("A owns partition 0");
        System.out.println("A owns partition 1");
    }
}
```

**Expected output**

```output
members=2 partitions=2
A owns partition 0
B owns partition 1
B leaves
A owns partition 0
A owns partition 1
```

### 3.2 Sticky assignment

:::steps
title: Sticky assignment
subtitle: Like Uber and Sticky assignment
nodes: Keep | Move | Cost
captions: A stays | only B's | less replay
pill: ok | focus
step: 1. Keep | Keep A's partition 0 with A. | focus: 0
step: 2. Move | Move only B's partition 1 to A. | focus: 1
step: 3. Cost | The cost is lower when you do not move more slices than you must. | focus: 2
:::

Our print is sticky: A keeps 0 before and after. Only 1 comes to A. Some older algorithms moved every slice. Each move cools the commit and the cache. Sticky means keep the old owner as far as you can. The name is enough. In the code we wrote these lines as fixed. The algorithm is not generic. For two members and two partitions this is enough.

A rebalance also happens when a new member joins. If A has both and C arrives, one slice should go to C. Sticky can still leave one of A's slices in place. We did not print a join. Only a leave. In an interview, say both: join and leave both change the assignment. A rebalance is not only a crash.

## 4. What once means

:::company
name: Uber
url: https://www.uber.com
hi: Uber ki public site https://www.uber.com/ pe rider trip request karta hai aur pickup point dikhta hai. Is chapter ke numbers lesson values hain, Uber ka private data nahi.
en: Uber's public site at https://www.uber.com/ lets a rider request a trip and see a pickup point. The numbers in this chapter are lesson values, not private data from Uber.
:::

:::steps
title: What once means
subtitle: Like Uber showing once inside a group and again across groups
nodes: Share | Not | Copy
captions: members | twice | other group
pill: ok | focus
step: 1. Share | Share means the work is split across members. | focus: 0
step: 2. Not | Not means one message does not reach two members. | focus: 1
step: 3. Copy | A copy is the second group, not a mistake. | focus: 2
:::

### 4.1 Inside the group

:::steps
title: Inside the group
subtitle: Like Uber and Inside the group
nodes: Share | Not | Copy
captions: members | twice | other group
pill: ok | focus
step: 1. Share | Share means the work is split across members. | focus: 0
step: 2. Not | Not means one message does not reach two members. | focus: 1
step: 3. Copy | A copy is the second group, not a mistake. | focus: 2
:::

Once is inside the group. Billing's A and B will not take the same order-created twice, when the assignment is right. Across groups, once is not true. Analytics will take the same event. That is not a bug if analytics needs it. It is a bug if you make two billing groups with different ids. Both will take money. Keep one id where you want once. Keep two ids where there are two jobs.

Exactly once is not here yet. Group assignment reduces duplicates. It does not end them when commit and process are separate. The delivery chapter will say this honestly: at least once can duplicate, at most once can lose, and exactly once needs a boundary. Do not call the group exactly once. It is sharing.

### 4.2 Next is delivery

:::steps
title: Next is delivery
subtitle: Like Uber and Next is delivery
nodes: Once | Twice | Lost
captions: share | commit late | commit early
pill: ok | focus
step: 1. Once | Once is the group's sharing. | focus: 0
step: 2. Twice | Twice happens when the commit does not follow the process. | focus: 1
step: 3. Lost | Lost happens when the commit happens before the process. | focus: 2
:::

The account of the group chapter: billing A on p0 and B on p1. Analytics C on both. When B leaves, A takes both. The offset belongs to the group. A wrong id replays from 0. There is no exactly-once claim. The next chapter is three delivery modes, based on a crash. We are not writing their member count.

In an interview, first say one group's split, then the second group's replay, then one line of rebalance. Three scenes. Then say this is not a broker. It is a print. The concept-model comment is in both files. The partition sum is not repeated here. That belongs to the earlier chapter.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: A consumer group splits partitions so one slice has one member. | Billing A and B.
line: A second group reads the same log with its own offsets. | Analytics C.
line: When B leaves, A takes both partitions. That is a rebalance. | Sticky keeps A's first slice.
line: A new group id starts at offset 0 and can repeat old work. | Keep the id in config.
line: Once is inside one group. It is not exactly once. | Do not overclaim.
line: Extra members sit idle when there are only two partitions. | The ceiling.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. What a group means.** The first two lines of ConsumerGroupDemo are billing. A reads only partition 0 offset 0. B reads only partition 1 offset 0. Both are in one group, so the work is shared, not copied. If A and B both read partition 0, order-created can become a bill twice. The group stops that by assignment: one partition, one member. This is like a lock, but on a slice, not on a message. A message lock is a different pattern.
- **2. A second group.** The third and fourth lines of the program are analytics. C reads both partition 0 and partition 1. Billing had split them. Analytics did not, because there is one member. The two groups read the message independently. Billing's read does not move analytics' offset. This is the benefit of a log. In a queue, if one reader takes the message, the second does not see it. Here both see it.
- **3. Rebalance.** RebalanceDemo first prints members=2 partitions=2. A owns partition 0. B owns partition 1. Then B leaves. Then A owns partition 0 and A owns partition 1. No member is left idle. The assignment happened again. What B was reading, A will read now. If B crashed without a commit, A will see those messages again. If the commit happened, A will continue forward. The program does not print this difference. You will join it to the delivery chapter.
- **4. What once means.** Once is inside the group. Billing's A and B will not take the same order-created twice, when the assignment is right. Across groups, once is not true. Analytics will take the same event. That is not a bug if analytics needs it. It is a bug if you make two billing groups with different ids. Both will take money. Keep one id where you want once. Keep two ids where there are two jobs.

## Practice Questions

1. What do billing members A and B read?

:::answer
**Answer:** A reads partition 0 order-created. B reads partition 1 order-paid.

1. One slice, one member.
2. They do not both take the same event.
3. This is a split, not a copy.

**Edges:** With three members and two partitions, one stays idle.
:::

2. Why does analytics C read both?

:::answer
**Answer:** C is alone in that group, so both slices sit with C.

1. Billing's offset is not analytics' offset.
2. Two jobs, two groups.
3. In a queue the second reader would not see it.

**Edges:** Slow work and fast work want separate groups.
:::

3. Who owns the partitions when B leaves?

:::answer
**Answer:** A owns both. Before that, A had p0 and B had p1.

1. This is a rebalance.
2. Sticky does not take 0 away from A.
3. An old commit can repeat messages.

**Edges:** A join is also a rebalance, not only a crash.
:::

4. Why are the group id and the member id different?

:::answer
**Answer:** The group id owns the offsets. The member id is the process and it can change.

1. A new id billing-2 will read from 0.
2. Do not build a random id.
3. The same id means the same offset on restart, when the commit is saved.

**Edges:** In this demo the commit is not saved.
:::

5. Why does once not apply between groups?

:::answer
**Answer:** Each group keeps its own offset. Analytics may want the same event.

1. Two billing ids can charge twice.
2. One id where you want once.
3. The group is not exactly once.

**Edges:** The delivery chapter will open duplicates and loss.
:::

6. When is an extra member useless?

:::answer
**Answer:** When there are fewer partitions. Two slices, the third member is idle.

1. The partition count is a ceiling on parallelism.
2. Changing the count can move keys.
3. Slices first, then members.

**Edges:** This is not a broker. It is a print.
:::

## Assignment

Write two partitions and a billing group: A only p0, B only p1, messages order-created and order-paid. In an analytics group, C alone reads both. Then remove B and give both slices to A. In a comment, say a wrong group id replays from 0, and this is not exactly once. Do not open a socket.

## Q&A

:::qa
What is a consumer group?
---
A set of consumers that split a topic's partitions. Inside, one partition sits with one member, so the message is processed once in that group. A second group reads the same log again with its own offsets.

Billing A on p0 and B on p1. Analytics C on both, because C is alone. In a queue the second reader does not see the message. On a log it does. This is not a broker. It is a print.
:::

:::qa
Why does the offset not belong to the member?
---
A member can crash. The group id stays and a new member continues from the committed offset. The member id can change.

A new group id by mistake, such as billing-2, reads from 0 and can repeat old work. Keep the id in config. Do not build it at random. In this demo the commit is not saved.
:::

:::qa
What does a rebalance do?
---
It splits partitions across members again. If B leaves, A takes B's slice. A join also changes the assignment. It is not only a crash.

Sticky keeps the old owner as far as it can. In our print A's p0 does not move. Only p1 arrives. Processing can pause until the assignment is decided.
:::

:::qa
When do two groups double charge?
---
When both are billing, with different ids. Each group will read the message and can take money. A separate analytics id is fine because the job is different.

Once is inside the group, not between groups. Do not claim exactly once. If commit and process are separate, a duplicate can remain.
:::

:::qa
Why do extra members become useless?
---
One partition takes one member. With two partitions the third member is idle. The partition count is a ceiling on parallelism.

Changing the count can move keys, the risk from the previous chapter. Decide the slices first, then the members. Buying an extra process without a slice does not add work.
:::

:::qa
Why is this rebalance not a real broker event?
---
The lines are a fixed print. There is no heartbeat, no socket, and no commit log. The comment says concept-model. Two JVMs did not run.

The shape is true: B left and A took both. After a crash, a duplicate depends on the commit. That is the next chapter. The member count is not a company's.
:::

