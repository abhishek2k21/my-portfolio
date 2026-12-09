---
title: "Consensus and quorum"
slug: consensus-quorum
section: system-design
description: "With N 5, R 3, and W 3 the overlap is 1. A split of 3 and 2 elects 1 and 0."
tags: ["consensus","quorum"]
template: concept
code: java
---

## Why it matters

Five copies keep one register. If only some of them store a new write, the next read can return the old value. An interviewer asks how a read is forced to meet the latest write without waiting for every copy. Where you'll see this in a real job: an order counts as saved only after enough copies have stored the entry, and a network cut must not leave two sides both accepting writes. The lesson assumption is N of 5, R of 3, and W of 3, so the overlap is 1 copy. An earlier chapter already printed that the majority is 3. That is a different fact. The new number here is the overlap.

## Definition

A quorum is the smallest set of copies that is allowed to decide. N is the number of copies. R is how many copies a read waits for. W is how many copies a write waits for. When R + W is greater than N, every read quorum overlaps every write quorum, so the read meets at least one copy of the latest write.

Picture five people and one slip. A write counts as finished only after three of them have kept a copy. A read asks three of them. Three plus three is more than five, so at least one person who answers also holds the new slip. You do not wait for all five, and you do not ask a pair that might have missed the write entirely.

A tiny example: N is 5, R is 3, and W is 3. The overlap is 3 + 3 - 5. `Overlap` prints 1. That 1 is the shared copy, not the majority of 3.

## How it works

### The overlap

N is the number of copies. R is how many a read waits for. W is how many a write waits for. The promise holds only when R + W is greater than N. Equal is not enough. The shared copies are R + W - N. In this lesson 3 + 3 - 5 equals 1, and `Overlap` prints 1. The majority of 3 is the earlier chapter's number: how many copies a side needs before it may decide. Overlap is the new number, the copies that sit in both the read set and the write set.

The write sits on 3 copies, so only 2 are empty of it. A read of 3 cannot come from those 2 alone. A write on 1, 2, and 3 meets a read of 3, 4, and 5 at copy 3. Keep the newest reply, or the first old reply hides the fresh copy.

R of 2 and W of 2 on N of 5 give 2 + 2 - 5, which is -1. A negative overlap means the sets need not meet. A write on 1 and 2, and a read of 4 and 5, share nothing. R of 2 and W of 3 sum to 5, which is not greater than N, so the overlap is 0 and a miss is still possible. The file keeps R at 3 and W at 3, and it prints 1. These are lesson assumptions, not a cluster's count.

### Raft and the quiet side

Raft keeps one ordered log, a list of entries that grows only at the end. The leader appends a client write and commits only after a majority of followers have stored that entry. A follower does not take client writes. Two majorities overlap, so the next leader still holds the committed entry. Paxos is the older idea: an acceptor may accept a proposed value, and the value is chosen only when a majority of acceptors accepts it. You do not need the message names.

Split brain means two sides both believe they are the leader. Split 5 nodes into 3 and 2, and the majority is `5 / 2 + 1`. Integer division makes 2, then 1 makes 3. That 3 is the earlier chapter's print. The side of 3 may elect, so its number is 1. The side of 2 is below 3, so it must refuse, and its number is 0. The line is `1 0`. If the side of 2 also elected, the log would fork. A split of 2 and 2 reaches nobody to 3, so nobody elects. Odd N is the usual lesson choice so that one side of a cut can still hold a majority.

:::diagram
title: One shared copy, and the quiet side
caption: With N 5, R 3, and W 3 the overlap is 1. In a split, the side of 2 cannot elect, and only the side of 3 can.
lane: client | leader | follower | follower
:::

| | quorum overlap | Raft leader | two leaders |
| --- | --- | --- | --- |
| What it is | The copies shared by a read set and a write set | One leader appends client writes to a log | Two sides both act as the leader |
| What must agree | R + W must be greater than N | A majority of followers must store the entry before commit | Only a side that holds a majority may elect |
| This lesson's print | 1, from 3 + 3 - 5 | No separate print; commit waits for a majority | 1 0, the side of 3 elects and the side of 2 refuses |
| When to use | Reads and writes on copies, when every read must meet one fresh copy | One ordered log and one writer | Never; this is the split you refuse |
| Common pitfall | Treating the overlap of 1 as the majority of 3 | Committing before a majority has stored the entry | Letting the side of 2 elect |

Which one should I pick? Pick quorum overlap when every read must meet one copy of the latest write. Pick a Raft leader for one ordered log and one writer. Do not pick two leaders. The side of 2 must stay quiet. `Overlap` prints 1 and `SplitSide` prints `1 0`.


## Example

The overlap first. Then the split. Guess: 1, then 1 0.

```java Overlap.java run
public class Overlap {
    public static void main(String[] args) {
        // R + W > N leaves R + W - N copies in both quorums
        int nodes = 5;
        int readers = 3;
        int writers = 3;
        int overlap = readers + writers - nodes;
        System.out.println(overlap);
    }
}
```

**Expected output**

```output
1
```

Line by line, `nodes` is 5, `readers` is 3, and `writers` is 3. `overlap` is 3 + 3 - 5, which is 1, and `println` prints 1. The comment says those copies sit in both quorums. An earlier chapter printed the majority 3. This print is the overlap.

```java SplitSide.java run
public class SplitSide {
    public static void main(String[] args) {
        // 5 nodes, majority 3; a side of 3 may elect and a side of 2 may not
        int majority = 5 / 2 + 1;
        int sideA = 3;
        int sideB = 2;
        int electA = sideA >= majority ? 1 : 0;
        int electB = sideB >= majority ? 1 : 0;
        System.out.println(electA + " " + electB);
    }
}
```

**Expected output**

```output
1 0
```

Line by line, `majority` is `5 / 2 + 1`. Integer division makes `5 / 2` equal 2, then plus 1 is 3. `sideA` is 3, so `electA` is 1. `sideB` is 2, so `electB` is 0. `println` joins them with a space, and the line is `1 0`. The 1 means the side of 3 may elect. The 0 means the side of 2 cannot elect.

Try it yourself. With R of 2 and W of 2 on N of 5, what overlap do you get?

:::answer
-1. That is 2 + 2 - 5. A negative overlap means the read quorum and the write quorum need not share a copy, so a read can miss the latest write. The file keeps readers at 3 and writers at 3, so `Overlap` prints 1. Change the inputs and the print changes.
:::


## Common mistakes

- Treating the overlap of 1 as the majority of 3. An earlier chapter printed 3. The new number in this file is 1.
- Expecting the latest write when R is 2 and W is 2. The overlap is -1, and the sets need not meet.
- Trusting the first reply in the quorum, even though the fresh copy may be another member of the same set.
- Letting the side of 2 elect during the split. The second number from `SplitSide` is 0, a refusal.
- Calling the printed 1 a measured overlap from a cluster. N, R, and W are lesson inputs.

## Summary

- **Overlap.** N 5, R 3, and W 3 make 3 + 3 - 5, and `Overlap` prints 1.
- **Majority is separate.** An earlier chapter printed 3. Overlap is the new count of shared copies.
- **Raft.** The leader appends to the log, and commit happens only after a majority has stored the entry.
- **Paxos.** A value is chosen only when a majority of acceptors accepts it. The message names are not required.
- **Split.** The side of 3 may elect and the side of 2 must refuse, so the print is `1 0`.

Consensus decides one log, one story for an entry. The next chapter is Queues. A queue lets a worker take a job without electing a leader for every message.

## Practice

1. What does `Overlap` print, and why is that number different from the majority?

:::answer
1. Readers are 3, writers are 3, nodes are 5, and 3 + 3 - 5 equals 1. Those are the shared copies. The majority 3 is the earlier chapter's print, from `5 / 2 + 1`. Do not call them one fact. The overlap stays 1 only while R and W stay at these inputs.
:::


2. If 5 nodes split into 3 and 2, which side may elect?

:::answer
Only the side of 3. The majority is 3, and 3 is at least 3, so `electA` is 1. The side of 2 is below 3, so `electB` is 0. The line is `1 0`. A split of 2 and 2 would leave neither side at the majority, and nobody would elect. Odd N is the usual choice for that reason.
:::


## Interview Q&A

:::qa
How does R + W greater than N force a read to see the latest write?
---
Outside the copies that store the write, only N - W copies remain. When the read asks for more than that, it must take one copy from the write set. Here the outside holds 2 and the read asks for 3, so the overlap is 1. `Overlap` prints 1. Keep the newest of the R replies, or an older reply hides the fresh copy.
:::


:::qa
Why are the overlap of 1 and the majority of 3 not one fact?
---
Majority counts how many copies must agree before a side may decide. On 5 nodes that is 5 / 2 + 1, which is 3, and an earlier chapter already printed it. Overlap counts the copies in both quorums. With R 3, W 3, and N 5, that count is 1. `Overlap` prints 1, not 3. With R 2 and W 2 the overlap becomes -1, while the majority stays 3.
:::


:::qa
When does a Raft leader commit?
---
The leader appends a client write at the end of the log and commits only after a majority of followers have stored that entry. Two majorities overlap, so the next leader still holds the committed entry. In Paxos a value is chosen only when a majority of acceptors accepts it. You do not need the message names. This file prints the overlap 1 and the split `1 0`.
:::


:::qa
Why must the side of 2 stay quiet when 5 nodes split into 3 and 2?
---
The majority is 3, because `5 / 2 + 1` is 3 under integer division. The side of 3 may elect, so that number is 1. The side of 2 is below 3, so that number is 0. `SplitSide` prints `1 0`. If the side of 2 also led, both sides would accept writes and the log would fork. A split of 2 and 2 gives nobody a majority, which is why odd N is the usual lesson choice.
:::
