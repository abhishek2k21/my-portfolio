---
title: CRDTs
slug: crdts
section: system-design
description: Two replicas turn 2 and 3 into 5 with no lock, and the set merge leaves 3 members.
tags: [crdt, merge, replica]
template: concept
code: java
---

## Why it matters

Two machines write the same state while the network is broken in the middle. Without a lock you cannot say which value remains, until there is a merge rule. Where you'll see this in a real job, the other machine can be offline, so you cannot always hold one lock. An interviewer asks how concurrent updates come together. In this lesson one replica counted 2, the other counted 3, and the merge is 5. The sets {1,2} and {2,3} become 3 members.

## Definition

A CRDT is a data type that merges concurrent updates without a central lock. That is a CRDT. Two replicas can write apart. Later they combine the state. The merge rule is written ahead of time, so combining from either side gives the same result.

A lock builds an order. A CRDT does not ask for that order. Some set types drop an add that lost to a remove. That is a lost edit.

Here is the tiny example. 2 and 3 become 5. {1,2} and {2,3} become 3 members. 4 and 1 also become 5. This is not a merge from a product.

## How it works

### The counter

`CounterMerge` adds the counts from two replicas. `replicaA` is 2. `replicaB` is 3. The print is 5. Each replica counted its own increments. A did 2 on its own slot. B did 3 on its own slot. The merge is the sum of the slots. You do not take the max, because the two numbers belong to different replicas. Max is for when the same slot arrives twice, and the larger one is the newer count. The code in this lesson adds different slots once. Add one slot twice and you get a lie.

With a lock, one replica would wait and then one total would be written. The order comes from the lock. A CRDT does not ask for that order. Both sides write, then the merge makes 5. The increment does not stop during a partition. The cost is that you have to remember the slot rule. 2 and 3 are lesson inputs. 4 and 1 also become 5. Do not memorize the number. Remember the rule.

### The set

`SetMerge` merges {1,2} with {2,3}. `seen` sets 1 for each value, then sums the bits. The array is 4 long, so 1, 2, and 3 can fit. 1, 2, and 3 are three members. The shared 2 is counted once. The print is 3. This is a grow-only union. This merge dropped no edit. What was on both sides stays as one member. A size of 4 would happen if 2 were counted twice, and that is wrong.

Some set types allow remove. Suppose one replica adds 4 and the other removes 4, and the rule says the remove that has seen the add wins. After the merge, 4 is gone. That add is a lost edit. With a lock, add and remove would have an order. Whichever runs later is what remains. A CRDT applies a rule instead of a clock, and some set types do not bring a lost add back.

`SetMerge` in this lesson does not remove, so it prints 3 and nothing is dropped. You keep the name of the drop so you know it when you choose a set type. Do not keep a seat count on a set that can drop an add. That is a warning in this lesson. It is not a product claim.

| | CRDT merge | lock |
| --- | --- | --- |
| What it is | Replicas combine state | One writer goes first |
| Counter | 2 and 3 become 5 | The second write waits |
| Set | {1,2} and {2,3} become 3 members | The writes get an order |
| Lost edit | Some set types drop an add that lost | The lock keeps both writes in order |
| Common pitfall | Adding the same slot twice | A down replica can stall the lock |

Which one should you pick? If you need writes during a partition, use a CRDT, and write the rule first. If the order must be sure, such as one seat, use a lock. 5 and 3 are the outputs of this lesson. Change the inputs and the outputs change. The rule does not. A set that adds 4 and removes 4 can have a lost edit.

Again. The merge of replica 2 and 3 is 5. The merge of the sets is 3 members. A lock builds order. A CRDT merges without a central lock. A set that removes can drop one edit that lost.

## Example

First the counter. Then the set. The guess is 5, then 3.

```java CounterMerge.java run
public class CounterMerge {
    public static void main(String[] args) {
        // two replicas each counted their own increments
        int replicaA = 2;
        int replicaB = 3;
        System.out.println(replicaA + replicaB);
    }
}
```

**Expected output**

```output
5
```

```java SetMerge.java run
public class SetMerge {
    public static void main(String[] args) {
        // {1,2} merged with {2,3} has three members
        int[] left = {1, 2};
        int[] right = {2, 3};
        int unique = 0;
        int[] seen = new int[4];
        for (int value : left) seen[value] = 1;
        for (int value : right) seen[value] = 1;
        for (int bit : seen) unique += bit;
        System.out.println(unique);
    }
}
```

**Expected output**

```output
3
```

`CounterMerge` prints 5 because 2 + 3. Both replicas kept their own count. There is no lock in the program. With a lock, one replica would wait and one total would be written. A CRDT lets both write and adds the slots. 4 + 1 is also 5. Do not take the max when the slots are different.

`SetMerge` prints 3. The members are 1, 2, and 3. The shared 2 is once. The length of `seen` is 4. This union drops nothing. A size of 4 would be wrong, because it would count the shared 2 twice.

The drop belongs to a different type. If one replica adds 4 and the other removes it, and the remove wins, 4 does not remain after the merge. That is a lost edit. The set in this file does not remove, so the output is 3. Do not join the two and say "every CRDT drops an edit."

Try it yourself. If the replicas are 4 and 1, what does the counter print?

:::answer
5. That is 4 + 1. The rule is the same one that was on 2 and 3. Slots from different replicas are added. Take the max when the same slot arrives twice. Here the slots are different. The set's 3 is not the answer to this question.
:::

## Common mistakes

- Taking the max of 2 and 3, which is 3, when the slots are different and the sum is 5.
- Adding the same slot twice.
- Calling {1,2} and {2,3} 4 members. The shared 2 is one, and the print is 3.
- Treating every set type as grow-only. Some drop an edit on remove, such as add 4 and remove 4.
- Calling 5 a measured counter from a product.
- Keeping a seat on a set that does not bring a lost add back.

## Summary

- **Counter.** The merge of replica 2 and replica 3 is 5, and 4 and 1 also become 5, because each slot keeps its own count.
- **Set.** {1,2} and {2,3} become 3 members, and the shared 2 is counted once. The length of `seen` is 4.
- **No lock.** A CRDT merges concurrent updates without a central lock.
- **Lock.** A lock gives the writes an order, so you can say which write came later.
- **Lost edit.** A set that removes 4 can drop the add that lost. This is not a product claim.

## Practice

1. If the replicas are 4 and 1, what does the merge print?

:::answer
5. 4 + 1 is the same rule that gives 5 from 2 + 3. Each replica keeps its own slot. Do not take the max unless both numbers belong to one slot. In this lesson they are different replicas. The set's 3 is not the print of this counter.
:::

2. Why can a set CRDT drop an edit when a lock keeps it in order?

:::answer
The merge rule decides, not a clock. Some set types treat the remove as the winner, and the add does not come back. If one replica adds 4 and the other removes 4, that lost edit is gone after the merge. A lock makes one write wait so you can say which one came later. The counter in this lesson does not drop: 2 and 3 make 5. The grow-only set does not drop: the size is 3.
:::

## Interview Q&A

:::qa
Why do 2 and 3 become 5 on the merge?
---
Each replica counted its own increments on its own slot. The slot of A is 2. The slot of B is 3. The merge is the sum of those slots, not the max, because the two numbers are counts from different sides. `CounterMerge` prints that 5. 4 and 1 also become 5. If both reports belong to one slot, you keep the larger one, and you do not add them. In this file the slots are different.
:::

:::qa
Why does the set merge print 3?
---
The union of {1,2} and {2,3} is 1, 2, and 3. The shared 2 is one member, not two. `SetMerge` sets 1 on `seen`. The array is 4 long. The sum of the bits is 3. This is a grow-only merge. It dropped no add. A size of 4 would happen if 2 were counted twice, and that is wrong.
:::

:::qa
What is the difference between a lock and a CRDT?
---
A lock lets one writer go first. The second write waits, so an order forms. A CRDT lets both replicas write and combines the state by a rule, without a central lock. On the counter the rule is a sum, so 2 and 3 make 5. On the set the rule is a union, so there are 3 members. A lock can stall when a replica is down. A CRDT merges without that stall, and you have to choose the rule first.
:::

:::qa
Which set drops an edit?
---
A set that allows remove can treat an add as lost when the remove has seen that add. If one replica adds 4 and the other removes 4, that member does not remain after the merge. With a lock, add and remove would have an order, and the later write would remain. `SetMerge` in this lesson does not remove, so the output is 3. Do not keep a seat or money on a set like that. This is not a claim about the inside of a product.
:::
