---
title: CRDTs
slug: crdts
section: system-design
description: Two replicas merge their own counts without a lock, and some set types drop an edit that lost.
tags: [crdt, merge, replica]
template: concept
code: java
---

## Why it matters

Two clerks write on one slip while the network between them is cut. An interviewer asks which value remains when there is no lock. On a real desk you cannot always hold a lock, because the other clerk can be offline. The lesson assumption is this: one replica counted 2, the other counted 3, and the merge is 5. The sets {1,2} and {2,3} become 3 members. This is not the merge from a product.

## Definition

A CRDT is state that two replicas can write separately and later combine without a lock. The merge rule is written in advance, so combining from either side gives the same result.

Picture two account books. Each clerk only increases the count on their own line. Later you add the lines. You do not ask who wrote first. A set that only adds members keeps the unique values from both sides.

A tiny example: 2 and 3 merge to 5. {1,2} and {2,3} merge to 3 members.

## How it works

### The counter

`CounterMerge` adds the counts from two replicas. `replicaA` is 2, `replicaB` is 3, and the print is 5. Each replica counted its own increments. A put 2 on its slot, and B put 3 on its slot. The merge is the sum of the slots. You do not take the max, because the two numbers belong to different replicas. A max fits when the same slot arrives twice and the larger one is the newer count. The code in this lesson adds different slots once. Add one slot twice and the total lies.

A lock would make one replica wait and then write a single total. The order comes from the lock. A CRDT does not ask for that order. Both sides write, and the merge becomes 5. An increment can continue during a partition. The price is that you must remember the slot rule. 2 and 3 are lesson inputs. 4 and 1 also become 5. Remember the rule, not the number.

### The set

`SetMerge` joins {1,2} with {2,3}. `seen` stores 1 for each value, then the code adds the bits. The members are 1, 2, and 3. The shared 2 is counted once. The print is 3. This is a grow-only union. This merge drops no edit. What both sides held remains as one member.

Some set types allow a remove. Suppose one replica adds 4 and the other removes 4, and the rule says a remove that has seen the add wins. After the merge, 4 is gone. That add was a lost edit. A lock would have ordered the add and the remove. Whichever ran later would remain. A CRDT applies a rule instead of a clock, and some set types do not bring a lost add back.

`SetMerge` in this lesson does not remove, so it prints 3 and drops nothing. You name the drop so you know it when you pick the set type. Do not keep a seat count on a set that drops an add. This is a lesson warning. It is not a claim about a product.

| | CRDT merge | lock |
| --- | --- | --- |
| What it is | Replicas combine state | One writer goes first |
| Counter | 2 and 3 become 5 | The second write waits |
| Set | {1,2} and {2,3} become 3 members | The writes get an order |
| Lost edit | Some set types drop an add that lost | The lock keeps both writes in order |
| Common pitfall | Adding the same slot twice | A down replica can stall the lock |

Which one do you choose? Choose a CRDT when writes must continue during a partition, and write the rule first. Choose a lock when the order must be clear, such as one seat. 5 and 3 are the outputs of this lesson. Change the inputs and the outputs change. The rule stays.

Say it again. The merge of replica 2 and replica 3 is 5. The merge of the sets is 3 members. A lock builds an order. A CRDT merges without one. A set that can remove may drop an edit that lost.


## Example

The counter first. Then the set. Guess: 5, then 3.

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


`CounterMerge` prints 5 because 2 + 3 is 5. Both replicas kept their own counts. There is no lock in the program. A lock would have stopped one replica and written one total. The CRDT lets both write and adds the slots. `SetMerge` prints 3. The members are 1, 2, and 3. The shared 2 appears once. This union drops nothing.

The drop lives on a different type. If one replica adds 4 and the other removes it, and the remove wins, 4 does not remain after the merge. That is a lost edit. The set in this file does not remove, so the output is 3. Do not combine the two and say that every CRDT drops an edit.

Try it yourself. If the replicas are 4 and 1, what does the counter print?

:::answer
5. 4 + 1 is 5. The rule is the same one that turned 2 and 3 into 5. Slots from different replicas are added. Take a max only when the same slot arrives twice. Here the slots are different.
:::


## Common mistakes

- Taking the max of 2 and 3, which is 3, when the slots differ and the sum is 5.
- Adding the same slot twice.
- Calling {1,2} and {2,3} four members. The shared 2 is one member, and the print is 3.
- Treating every set type as grow-only. Some drop an edit on a remove.
- Calling 5 a counter measured from a product.
- Keeping a seat on a set that does not bring a lost add back.

## Summary

- **Counter.** The merge of replica 2 and replica 3 is 5, because each slot keeps its own count.
- **Set.** {1,2} and {2,3} become 3 members, and the shared 2 is counted once.
- **No lock.** A CRDT accepts both writes and combines them with a rule.
- **Lock.** A lock gives the writes an order, so you can say which write came later.
- **Lost edit.** A set that can remove may drop an add that lost. This is not a product claim.

## Practice

1. If the replicas are 4 and 1, what does the merge print?

:::answer
5. 4 + 1 is the same rule that gives 5 for 2 + 3. Each replica keeps its own slot. Do not take a max unless both numbers are the same slot. In this lesson they are different replicas.
:::


2. Why can a set CRDT drop an edit that a lock would keep in order?

:::answer
The merge rule decides, not a clock. Some set types treat the remove as the winner, and the add does not come back. That lost edit is gone after the merge. A lock makes one write wait so you can say which one was later. The counter in this lesson does not drop: 2 and 3 become 5. The grow-only set does not drop: the size is 3. The drop belongs to the type that can remove.
:::


## Interview Q&A

:::qa
Why do 2 and 3 become 5 on a merge?
---
Each replica counted its own increments on its own slot. A's slot is 2 and B's slot is 3. The merge is the sum of those slots, not the max, because the two numbers are counts from different replicas. `CounterMerge` prints that 5. If both reports were the same slot, you would keep the larger one and you would not add them. In this file the slots are different.
:::


:::qa
Why does the set merge print 3?
---
The union of {1,2} and {2,3} is 1, 2, and 3. The shared 2 is one member, not two. `SetMerge` stores 1 in `seen` and the sum of the bits is 3. This is a grow-only merge. It did not drop an add. A size of 4 would mean 2 was counted twice, and that would be wrong.
:::


:::qa
What is the difference between a lock and a CRDT?
---
A lock lets one writer go first. The second write waits, so you get an order. A CRDT lets both replicas write and combines the state with a rule. On the counter the rule is a sum, so 2 and 3 become 5. On the set the rule is a union, so you get 3 members. A lock can stall when a replica is down. A CRDT merges without that wait, and you have to choose the rule first.
:::


:::qa
Which set drops an edit?
---
A set that allows a remove can treat an add as lost when the remove has already seen that add. After the merge that member is gone. A lock would have ordered the add and the remove, and the later write would remain. `SetMerge` in this lesson does not remove, so the output is 3. Do not keep a seat or money on that kind of set. This is not a claim about the inside of a product.
:::
