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

Two machines can split billing work so they never process the same event twice, while analytics still needs to read those exact same events independently. Inside a single consumer group, each partition belongs to one member at a time, preventing duplicate writes. A second group maintains its own offset and can read the topic from the beginning. Interviewers frequently ask about consumer group IDs and rebalancing, and in production you will see separate group names like `billing` and `analytics` reading from the same topic.

## Definition

A consumer group is a shared name used by a set of consumers to coordinate reading a topic. Within a group, partitions are divided among members so that each partition is read by only one member at a time, whereas a separate group reads the same topic using its own independent offset. When a member leaves or joins, a rebalance reassigns those partitions among the active members.

For example, `--group billing` splits partitions `0` and `1` across two members, while `--group analytics` reads both partitions from its own offset.

## How it works

### One group splits the work

Running `kafka-console-consumer.sh --group billing` registers a consumer in that group. With two members and two partitions, each member takes one slice: Member A reads partition 0 and Member B reads partition 1. Because a partition is never shared within the same group, they do not process the same message twice. The group tracks a committed offset, so if a member restarts and rejoins, it resumes from that committed offset rather than from the beginning unless you explicitly reset it.

Running `kafka-consumer-groups.sh --describe --group billing` shows which member owns each partition along with its current offset and lag. Lag measures how far behind the end of the log a consumer sits—a lag of `0` means the member is completely caught up.

### A second group reads again

`analytics` is a separate group ID, so it does not inherit `billing`'s offset and can read both partitions with `--from-beginning` or from its own saved offset. Two groups represent two independent jobs rather than two workers sharing one job: billing updates payments while analytics builds reports, and both need to see `created`. By contrast, adding a second member inside `billing` will not let it read a partition already owned by another `billing` member.

### Rebalance

When a member leaves, the group redistributes its partitions—if two partitions remain and only one member is left, that member takes over both. Reading can pause briefly during this transition, and partitions split again when a new member joins, so your processing logic must be safe to run twice. After a rebalance, the same message can be delivered again if the previous member crashed before committing its offset—which brings us to commit ordering in the next chapter.

| | One group | Second group |
| --- | --- | --- |
| What it is | Partitions split across members | Its own offset, the same topic |
| Syntax | `--group billing` | `--group analytics` |
| When to use | Scale one job | A second job, read again |
| Speed or memory | One partition, one member | The whole log again |
| Common pitfall | Two members on one partition | Assuming the other group's offset |

Which one should you pick? Workers sharing one job belong in the same group, while a separate job gets a new group.

Keep your group ID stable rather than renaming `billing` to `billing-2` every day, which resets offsets to the start and can replay old payments. Create a new group intentionally only for a distinct job like `analytics`, and never run more consumers than partitions—a third member on a two-partition topic sits idle while still triggering rebalances. Monitor lag on a dashboard: growing lag points to a slow or dead member, whereas a lag of `0` paired with late business data points to the producer or clock rather than the consumer. Remember that `CURRENT-OFFSET` in `describe` is a log cursor, not a business total—offset `2` means two messages were committed, not a balance of `2`, so always read the event payload when counting money. The cursor advances only on commit, and until that commit completes, a message can be redelivered, which we cover next.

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
