---
title: ACID, BASE, and PACELC
slug: acid-base-pacelc
section: system-design
description: Even with no partition you trade latency against consistency. That else branch is the new part of PACELC.
tags: [pacelc, acid, base]
template: concept
code: none
---

## Why it matters

You have already seen the trade-off that happens when a network is split, yet even on a quiet afternoon with healthy links you still have to choose between waiting for another copy or answering from the local one. Waiting adds latency that the caller feels directly, while answering locally risks returning stale data. Interviewers often fold these related terms into one word, so keeping them distinct is essential. In real systems, moving money inside a single database requires strict transactional rules, whereas a distributed store with multiple replicas may still pay an extra round-trip wait during normal traffic. Throughout this lesson, we assume the consistent path waits for 1 extra copy and the fast path waits for 0 extra copies—these numbers are wait counts for our model, not milliseconds or a specific vendor's chart.

## Definition

PACELC states that if there is a network partition, you choose between availability and consistency; otherwise (else), when there is no partition, you choose between latency and consistency. A partition is a network split where two sides cannot communicate, and latency is the delay the caller experiences. The key addition here is the "else" branch: even when the network is completely healthy, the trade-off still exists.

ACID is a set of guarantees for a single transaction inside one database, while BASE describes an approach where replicas can temporarily disagree before eventually converging. CAP only covers the partition case, so we will not rehash its full mechanics in this chapter.

Notice that "consistency" carries two different meanings here. In ACID, it refers to enforcing data rules—such as ensuring an account balance never goes negative. In PACELC, it means all replicas return the same value. For example, in our model the consistent path waits for 1 extra copy before responding, whereas the fast path waits for 0 extra copies.

## How it works

### Two different meanings of consistency

ACID consistency is all about constraints inside a single database, such as ensuring a balance never drops below zero or a foreign key reference never breaks. In contrast, CAP and PACELC consistency means that different copies of the data agree on the same value. Although both use the same word, they solve completely different problems. If you say "consistent" without clarifying whether you mean a database rule or replica agreement, an interviewer or teammate can easily follow the wrong mental model.

Think of the boundary this way: one database handling one transaction is ACID, while multiple copies communicating over a network is PACELC. Having a local ACID database does not make an entire distributed system ACID, because a single-node lock does not automatically span across two separate databases. Avoid stretching a single-node guarantee across the network.

### ACID, BASE, and CAP, kept short

ACID guarantees that a transaction is atomic, preserves all defined rules, isolates concurrent work from half-finished changes, and remains durable after a crash—all within the scope of one database. BASE stands for basically available, soft state, and eventual consistency: reads stay available, values can change without new writes as replicas catch up, and all copies converge over time. "Eventual" means later, not never. BASE is included in the comparison table below so you can keep the terminology separated without turning this chapter into a deep dive on it.

CAP captures the choice you make during a partition, which corresponds directly to the P branch of PACELC. Rather than repeating the CAP partition loop that refuses writes, we focus here on what happens when the network is healthy.

### The else branch

Even when there is no partition and every network link is up, you still have to make a choice. In this lesson's model, the consistent path waits for 1 extra copy and only reports success to the caller once that replica also has the write, which means the caller feels that extra wait. The fast path waits for 0 extra copies and returns immediately after writing locally, leaving the other copy with the old value until it catches up. No network split occurred, yet you still had to trade latency against consistency—that delay is the "else" branch of PACELC, not a CAP failure.

Remember that 1 and 0 are simply wait counts for this lesson, not millisecond timings or a specific vendor's replication mode. If you configure your system to wait for 2 extra copies, the wait count becomes 2. The underlying theorem has not changed, only the input parameter has, so blindly repeating "1" for a 2-copy requirement would be wrong.

| | ACID | BASE | CAP | PACELC |
| --- | --- | --- | --- | --- |
| What it is | A transaction inside one database | Up now, copies meet later | One choice during a partition | The partition choice, plus a latency choice with no partition |
| Syntax | Atomic, rules, isolated, durable | Basically available, soft state, eventual | During a split, consistency or availability | If P then A or C, else L or C |
| When to use | Money moving inside one database | A feed that can be a moment behind | When the network is cut | Every distributed store, including quiet hours |
| Performance or memory | Locks and a log inside one database | Reads stay up, and copies can disagree | Refuse writes, or serve a stale side | 1 extra wait on the sync path, 0 on the fast path |
| Common pitfall | Calling the whole system ACID | Hearing eventual as never | A CAP slogan with no partition | Forgetting the else branch and only talking about a split |

Which one should you pick? ACID when money moves inside one database. BASE when a feed can be a moment behind. The CAP choice when the network is cut. On every distributed store, including a quiet hour, say the PACELC else: 1 extra wait, or 0.

## Example

The lesson is to write one balance. The network is fine. The fast path writes the local copy and returns to the caller. The extra wait is 0. The old balance sits on the other copy until that copy catches up. There was no partition. The caller got a fast answer, and a reader can still see the old value. That is the latency choice. It is not the split choice.

The consistent path says success when one extra copy also has the same write. The extra wait is 1. The caller waits for that copy. There is still no split. The slowness is there because you asked for agreement, not because the network broke. Do not call 1 milliseconds. Do not call 0 milliseconds either.

Try it yourself. If the lesson's consistent path waits for 2 extra copies, what changed?

:::answer
The else branch is the same trade, latency against consistency. The wait became 2 because two extra copies joined. The 1 on this page was the consistent path, not a law. There is still no partition, so this did not become the CAP program. These are counts of waits, not time.
:::

## Common mistakes

- Calling the whole system, or two databases, ACID because one database is ACID.
- Using the word consistency for a rule and for copies without saying which.
- Saying the CAP slogan on a quiet afternoon, when there is no partition.
- Forgetting the else branch and only repeating the split story.
- Calling 1 and 0 milliseconds, or a company's database mode.
- Running the CAP program here and calling it a proof of PACELC.

## Summary

- **Else.** Even with no partition you still trade latency against consistency. That is the new part.
- **Two words.** ACID consistency is a rule. PACELC consistency is copies meeting.
- **Lesson waits.** The consistent path waits for 1 extra copy. The fast path waits for 0 extra copies.
- **Table.** ACID, BASE, and CAP sit in the table so this page does not become their full lesson.
- **Change the input.** With two extra copies the wait is 2. The page's 1 is wrong for that input.

## Practice

1. There is no partition and you ack after 0 extra wait. Which PACELC choice is that?

:::answer
Latency before consistency, on the else branch. The other copy can be behind. This lesson's consistent path waits for 1 extra copy. 0 is not more correct. It is the fast choice. There is no split in this answer, and 0 is not milliseconds.
:::

2. Why are ACID consistency and PACELC consistency not one promise?

:::answer
ACID consistency is a rule inside one database, such as a balance that must not go negative. PACELC consistency means the copies show one value. One local ACID database can be a single copy on the fast path of a larger system. Do not stretch the local word onto the network, and do not assume one lock across two databases.
:::

## Interview Q&A

:::qa
What does PACELC add after CAP?
---
CAP is the trade of availability against consistency during a partition. A partition is the cut where the two sides cannot talk. PACELC keeps that P branch and adds the else: when there is no partition, you trade latency against consistency. Latency is the wait the caller feels. In this lesson the fast path is 0 extra wait and the consistent path is 1 extra wait. That is the new question. The old CAP program does not run again here.
:::

:::qa
On a quiet network, what do E, L, and C mean?
---
E is else, which means there is no partition. L is latency, a fast answer for the caller. C is consistency, the copies meet before the answer. Consistency here means the copies show one value, not a database rule. In this lesson the L answer arrives after 0 extra wait. The C answer arrives after 1 extra copy. Both are wait counts, not milliseconds. Change the input and the wait changes.
:::

:::qa
How does one word, consistency, cause the mix-up?
---
In ACID, consistency is the name of the constraints, such as a balance that must not go negative. In CAP and PACELC, consistency is the name of agreement among copies. If you only say consistent, the listener can think a rule from one database now covers the whole fleet. Say the scope first. One transaction, one database: a rule. Many copies: agreement. Keep BASE eventual next to that second meaning. Assuming ACID across two databases is the same mistake, because a lock does not leave one store on its own.
:::

:::qa
How do you say 1 and 0 in an interview without turning them into a company's number?
---
Say that this is a lesson assumption. The fast path lets the caller go after 0 extra wait. The consistent path waits for 1 extra copy. There is no partition, so this is the else branch. These are not milliseconds. If the listener asks for 2 extra copies, do not repeat 1. The wait becomes 2. Do not make the CAP program that refuses writes the answer to this question. That is a different model.
:::
