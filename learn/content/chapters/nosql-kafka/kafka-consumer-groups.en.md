---
title: "Consumer group"
slug: kafka-consumer-groups
section: nosql-kafka
description: "One group splits the partitions. A second group reads the same topic again. A rebalance gives the remaining member the slice."
tags: ["kafka", "consumer-group", "rebalance"]
code: none
template: concept
---

## Why it matters

Two machines can split the billing work, but analytics needs those same events again. Inside one group a partition belongs to one member, so two machines do not write one message twice. A second group keeps its own offset and can read from the start. An interviewer asks for the group id and a rebalance. Where you'll see this in a real job, `billing` and `analytics` are two group names on one topic.

## Definition

A consumer group is a name that several consumers share. Inside the group, partitions are split across members. One partition is read by one member at a time. A second group reads the same topic from its own offset. In English this name is a consumer group. A rebalance happens when a member leaves and a remaining member receives that partition.

A small example: `--group billing` splits partition 0 and 1 across two members. `--group analytics` reads both partitions again.

## How it works

### One group splits the work

`kafka-console-consumer.sh --group billing` joins that group. With two members and two partitions, each member takes one partition. Member A reads partition 0. Member B reads partition 1. They do not both write the same message, because the partition is not shared. The group keeps a committed offset. When a member stops and joins again, it reads forward from that offset, not from the start, unless you ask to start over.

`kafka-consumer-groups.sh --describe --group billing` shows which member reads which partition and what the current offset is. Lag is how far the end of the log is from the member's offset. Lag 0 means the member is at the end.

### A second group reads again

`analytics` is a different group id. It does not receive billing's offset. It can read both partitions with `--from-beginning` or from its own offset. Two groups mean two jobs, not two workers of one job. Billing writes the money. Analytics builds a report. Both need `created`. A second member inside one group does not also take that same partition.

### Rebalance

When a member leaves, the group splits the partitions again. With two partitions and one remaining member, that member reads both. For a short time, reading can pause. When a new member arrives, the partitions split again. So keep the work safe to run twice. After a rebalance the same message can arrive again if the member died before the commit. The commit is the next chapter's question.

| | One group | Second group |
| --- | --- | --- |
| What it is | Partitions split across members | Its own offset, the same topic |
| Syntax | `--group billing` | `--group analytics` |
| When to use | Scale one job | A second job, read again |
| Speed or memory | One partition, one member | The whole log again |
| Common pitfall | Two members on one partition | Assuming the other group's offset |

Which one should you pick? Workers of one job share a group. A second job is a new group.

Keep the group id stable. Do not rename `billing` to `billing-2` every day, or you read offsets from the start and can write old payments again. Create a new group on purpose when the job is different, such as analytics. Do not run more members than partitions. A third member has no work on two partitions. It sits idle and still joins the rebalance. Watch lag on a dashboard. If lag keeps growing, a member is slow or dead. If lag is 0 and the business is still late, the problem may be the producer or the clock, not the consumer. Do not read a describe line as a business total. It is an offset, not rupees. Offset 2 means two messages have been committed, not that the balance is 2. For a report, run the analytics group. Do not count rupees from billing's offset. An offset is a cursor. It is not an amount. Read the event value when you need the money. The cursor moves forward when you commit. Before the commit the cursor stays, so the message can arrive again. The next chapter is that commit order.

## Example

Guess first: does analytics use billing's offset?

```sh
kafka-console-consumer.sh --bootstrap-server localhost:9092 --topic orders --group billing
kafka-console-consumer.sh --bootstrap-server localhost:9092 --topic orders --group analytics --from-beginning
kafka-consumer-groups.sh --bootstrap-server localhost:9092 --describe --group billing
```

Sample describe, after one member has taken both partitions:

```output
GROUP    TOPIC   PARTITION  CURRENT-OFFSET  LAG  CONSUMER-ID
billing  orders  0          2               0    member-a
billing  orders  1          1               0    member-a
```

In Java, `subscribe` joins the group.

```java
consumer.subscribe(List.of("orders"));
```

`group.id=billing` lives in the properties. `subscribe` receives partitions from the group. You `assign` yourself when you do not want a rebalance. The console consumer takes the `subscribe` path.

In the describe output, partition 0 is at offset 2 and lag is 0. Partition 1 is at offset 1. Both belong to `member-a`, because the second member has left. Analytics is not in this table. It has its own describe.

Try it yourself. Billing has two members and two partitions. Do both members read partition 0?

:::answer
No. Inside one group a partition belongs to one member. Member A takes partition 0 and member B takes partition 1. They do not both write the same message. If analytics needs those messages, it is a different group.
:::

## Common mistakes

- Treating two groups as two workers of one job.
- Thinking analytics inherits billing's offset.
- Being surprised by a duplicate after a rebalance, when the member died before the commit.
- Giving one partition to two members.
- Treating `assign` and `subscribe` as the same call.

## Summary

- **Group.** `--group billing` splits partitions across members.
- **One partition.** One member reads it at a time.
- **Second group.** `analytics` keeps its own offset and reads the log again.
- **Describe.** You see the current offset and the lag.
- **Rebalance.** The remaining member takes the partition that was left.

The next chapter is Three kinds of delivery, where a commit first can lose a message and processing first can repeat a message.

## Practice

1. Why are both partitions on `member-a` in the describe output?

:::answer
The second member is not in the group. A rebalance gave partition 0 and 1 to the remaining member. Lag 0 means that member is at the end. Analytics does not appear in this group's table.
:::

2. Why are billing and analytics not one group?

:::answer
One group splits one job. Analytics needs the same events from the start, not from billing's offset. A different group id keeps a different offset. Inside one group, analytics would take billing's slice instead of reading beside it.
:::

## Interview Q&A

:::qa
What does a consumer group split?
---
Partitions. Inside one group, one member reads a partition. With two members and two partitions, each member takes one. They do not both write the same message. The group keeps a committed offset.
:::

:::qa
Why is a second group different from the first?
---
A different group.id means a different offset. analytics does not read billing's offset. It can read the topic again, from --from-beginning or from its own offset. Two groups are two jobs. Two members of one group are workers of one job.
:::

:::qa
When does a rebalance happen?
---
When a member leaves or a new member joins. The remaining member takes the partitions that were left. Reading can pause for a short time. If a member dies before the commit, the same message can arrive again. So the work should be safe to run twice.
:::

:::qa
What is the difference between subscribe and assign?
---
subscribe joins the group and a rebalance hands out partitions. assign is you choosing the partition yourself, and the group rebalance does not run. The console consumer takes the subscribe path. group.id belongs with that subscribe.
:::
