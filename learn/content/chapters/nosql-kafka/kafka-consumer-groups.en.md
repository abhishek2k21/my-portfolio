---
title: "Consumer group"
slug: kafka-consumer-groups
section: nosql-kafka
description: "A consumer group splits partitions so one slice is read by one member. A second group reads the same log again. No broker process is running."
tags: ["kafka", "consumer-group", "rebalance", "offset"]
code: java
template: concept
---

## Why it matters

If two members read the same partition, `order-created` can become a bill twice. Analytics wants that same event without moving billing's offset. If a member crashes, its slice should move to someone else, not start again at 0. An interviewer asks for the group, the second group, and a rebalance. Where you'll see this in a real job, billing and analytics keep different group ids, and a wrong new id can create the old bills again.

## Definition

A consumer group is a set of consumers that split a topic's partitions among themselves. Inside the group, one partition sits with one member, so one message is processed once in that group. A second group is a different set. It reads the same log again, with its own offsets. The English name is consumer group.

A small example: in billing, A reads partition 0, `order-created`. B reads partition 1, `order-paid`. C in analytics is alone and reads both. If B leaves, A takes both slices.

## How it works

### One slice, one member

The first two billing lines are this. A reads only partition 0 offset 0. B reads only partition 1 offset 0. Both are in one group, so the work is shared, not copied. If A and B both read partition 0, `order-created` can become a bill twice. The group stops that by assignment: one partition, one member. This is like a lock, on a slice, not on a message. A message lock is a different pattern.

If there are more partitions than members, one member can take several slices. If there are more members than partitions, some members sit idle. With two partitions and three members, one member has no slice. That is why the partition count is a ceiling on parallelism. Buying an extra member does not add work when there are only two slices.

A committed offset is the number up to which the group has processed successfully. The next start is from there, not from 0, unless you reset. This program does not print a commit. The readers show offset 0, which means the start. The group remembers the offset together with the partition. The member alone does not remember it, because the member can leave. In a rebalance the new member picks up that offset.

A commit on every message can be expensive, and a commit every hundred is a risk. Fewer commits mean more replay after a crash. More commits mean more writes. Auto commit commits on a timer by itself. It is easy, and if it commits before processing the message can be lost. Manual commit after processing is safer and can deliver twice. Neither is exactly once. The crash point opens in the next chapter.

### A second group keeps its own offset

The analytics lines belong to C. C reads both partition 0 and partition 1, because C is alone in that group. Billing had split them. The two groups read the message independently. Billing's read does not move analytics' offset. This is the benefit of a log. In a queue, if one reader takes the message, the second does not see it. Here both see it.

You make two groups when there are two jobs. Billing takes money. Analytics builds a report. Do not put both jobs on one member in one group if their speeds differ. Slow analytics will stop fast billing if they share one thread. A separate group is a separate speed. A, B, and C are names, not processes. It is a print.

The group id is a string, such as `billing`. Two processes that keep the same id are one group. A new id by mistake, such as `billing-2`, makes a new group and it will read from 0. Old bills can be created again. Keep the id in config. Do not build it at random in code. On restart the same id means the same offset, when the commit is saved. Here the commit is not saved. Only the name is. The member id is different, A or B. It can change in a rebalance. The group id should not change when the same work should continue. After a crash the member id can be new and the group id can stay the same.

### B leaves, and A takes both

Rebalance first prints `members=2 partitions=2`. A owns partition 0. B owns partition 1. Then B leaves. Then A owns partition 0 and A owns partition 1. The assignment happened again. If B crashed without a commit, A will see those messages again. If the commit happened, A will continue forward. The program does not print this difference.

During a rebalance, processing can pause until the new assignment is decided. Do not drop members again and again. If a deploy restarts everyone together, many rebalances happen. A rolling restart gives a smaller shock. This is operations talk, not in this Java file.

Our print is sticky. A keeps 0 before and after. Only 1 comes to A. Some older algorithms moved every slice. Sticky means keep the old owner as far as you can. The lines are fixed, not a generic algorithm. A rebalance also happens when a new member joins. Join and leave both change the assignment. A rebalance is not only a crash. We printed only a leave.

Once is inside the group. Across groups, once is not true. Analytics will take the same event. That is not a bug if analytics needs it. It is a bug if two billing groups appear with different ids. Both will take money. Keep one id where you want once. Do not claim exactly once. The group is sharing. If commit and process are separate, a duplicate can remain.

| | One group | A second group | A queue |
| --- | --- | --- | --- |
| What it is | Partitions split across members | The same log, its own offset | One reader takes the message |
| Syntax | A on p0, B on p1, id `billing` | C reads both, id `analytics` | pop, the second reader does not see it |
| When to use | One job, once | A second job, a separate speed | One consumer, the message leaves |
| Speed or memory | An extra member sits idle when slices are few | Slow work does not stop fast work | The second reader has no history |
| Common pitfall | `billing-2` repeats from 0 | Two billing ids, a double charge | Treating a log as a pop |

Which one should you pick? If the bill should happen once, pick one group id. If the report should run at its own speed, pick a second group. If the message should leave, pick a queue, not a log.

The comment says `concept-model`. There is no heartbeat, no socket, and no commit log. No broker process is running. Two JVMs did not run. The lines are a fixed print.

## Example

Billing splits across two members. Will C read one slice or both? Guess.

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

Is analytics' first line `order-created`, or empty? Guess.
**Expected output**

```output
group billing member A reads partition 0 offset 0 order-created
group billing member B reads partition 1 offset 0 order-paid
group analytics member C reads partition 0 offset 0 order-created
group analytics member C reads partition 1 offset 0 order-paid
```

A reads only created. B reads only paid. C reads both, because C is alone. Billing's read does not move C's offset. This is not a copy inside one group. These are two groups. In a queue, C would not see the message.

B leaves. Will A keep only p0, or take both? Guess.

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

Is the last line partition 1 owned by A or by B? Guess.
**Expected output**

```output
members=2 partitions=2
A owns partition 0
B owns partition 1
B leaves
A owns partition 0
A owns partition 1
```

Before that, A had p0 and B had p1. B leaves. A takes both. Sticky does not take 0 away from A. Only p1 arrives. An old commit can repeat messages. This print does not show that difference. No broker event ran.

Try it yourself. Make the group id `billing-2` when the old work was `billing`. Where will the offsets start?

:::answer
The new id is a new group, so it starts at 0. Old bills can be created again. Keep the same id when you want once, and save the commit. The member id can change. The group id should not. In this demo the commit is not saved.
:::

## Common mistakes

- Giving both A and B partition 0, so one event becomes a bill twice.
- Building a random new id such as `billing-2`. It repeats old work from 0.
- Calling the second group a bug. Analytics may want the same event.
- Buying three members for two partitions. The third sits idle.
- Calling the group exactly once. It is sharing. A duplicate depends on the commit.

## Summary

- **Split.** In billing, A reads partition 0 and B reads partition 1. One slice, one member.
- **Second group.** Analytics C reads both. That offset is separate from billing.
- **Rebalance.** If B leaves, A takes both slices. Sticky leaves p0 with A.
- **Id.** The group id owns the offsets. `billing-2` reads from 0. The member id can change.
- **Once.** Once is inside one group. Two billing ids can charge twice.

The next chapter is Three kinds of delivery, where a commit first can lose the message and a process first can repeat the message.

## Practice

1. What do billing members A and B read?

:::answer
A reads partition 0 `order-created`. B reads partition 1 `order-paid`. One slice, one member. They do not both take the same event. With three members and two partitions, one stays idle.
:::

2. Who owns the partitions when B leaves?

:::answer
A owns both. Before that, A had p0 and B had p1. This is a rebalance. Sticky does not take 0 away from A. An old commit can repeat messages. A join is also a rebalance, not only a crash.
:::

## Interview Q&A

:::qa
What is a consumer group?
---
A set of consumers that splits a topic's partitions. Inside, one partition sits with one member, so the message is processed once in that group. A second group reads the same log again with its own offsets. Billing A on p0 and B on p1. Analytics C on both, because C is alone. In a queue the second reader does not see the message. This is a print, not a broker.
:::

:::qa
Why does the offset not belong to the member?
---
A member can crash. The group id stays and a new member continues from the committed offset. The member id can change. A new group id by mistake, such as `billing-2`, reads from 0 and can repeat old work. Keep the id in config. Do not build it at random. In this demo the commit is not saved.
:::

:::qa
What does a rebalance do?
---
It splits partitions across members again. If B leaves, A takes B's slice. A join also changes the assignment. It is not only a crash. Sticky keeps the old owner as far as it can. In our print A's p0 does not move. Only p1 arrives. Processing can pause until the assignment is decided.
:::

:::qa
When do two groups double charge?
---
When both are billing, with different ids. Each group will read the message and can take money. A separate analytics id is fine because the job is different. Once is inside the group, not between groups. Do not claim exactly once. If commit and process are separate, a duplicate can remain.
:::
