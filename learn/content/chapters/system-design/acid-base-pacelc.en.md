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

You have already seen the choice when the network is cut. On a quiet afternoon you still either wait for the other copy or answer from the local copy. That wait is what the caller feels. That answer can be old. An interviewer folds these names into one word. Keep them apart. Where you'll see this in a real job: money inside one database wants a rule, and a store with many copies can still want one extra wait on a quiet hour. This lesson assumes the consistent path waits for 1 extra copy, and the fast path waits for 0 extra copies. That 1 and that 0 are not milliseconds. They are wait counts, not a company's chart.

## Definition

PACELC says that if there is a partition you choose between availability and consistency, and if there is no partition you choose between latency and consistency. A partition is the cut where the two sides cannot talk. Latency is the wait the caller feels. The new part is the else. The network can be fine, and the trade is still there.

ACID is a promise about one transaction inside one database. BASE is a style where copies can disagree for a while and then meet. CAP is only the partition part. Its program does not run again in this chapter.

Consistency has two meanings here. In ACID it is a rule, such as a balance that must not go negative. In PACELC it is whether the copies show one value. A tiny example: the consistent path waits for 1 extra copy. The fast path waits for 0 extra copies.

## How it works

### Two different meanings of consistency

ACID consistency is constraints. A balance must not go negative. A foreign key must not break. That is a rule inside one database. CAP and PACELC consistency means the copies show one value. The word is the same. The job is not. If you say "consistent" and do not say whether you mean a rule or the copies, the listener walks down the wrong branch.

One database, one transaction: ACID. Many copies, one network: PACELC. One local ACID database does not make the whole system ACID. One lock does not travel to two databases on its own. Do not stretch the local word onto the network.

### ACID, BASE, and CAP, kept short

ACID is atomic, the rules hold, transactions that run together do not see each other's half-finished work, and a commit remains after a crash. That is the area of one database. BASE means basically available, soft state, and eventual. The read stays up. The value can change with no new write because a copy is catching up. In the end the copies meet. Do not hear eventual as never. It means later. BASE is not the new idea of this chapter. It sits in the table so the names stay apart.

CAP is the choice during a partition, and the P in PACELC is that same choice. Do not rerun the program here. The CAP loop that refuses writes is not the answer to this question.

### The else branch

There is no partition. The link is up. You still choose. The consistent path in this lesson waits for 1 extra copy. The caller hears success when that extra copy also has the write. The caller waits for that one extra copy. The fast path waits for 0 extra copies. It returns after the local copy. The other copy can still hold the old value. No split happened. That slowness is the else of PACELC, not the CAP poster.

1 and 0 are lesson wait counts. Do not call them milliseconds, and do not call them a company's replication mode. If you ask for 2 extra copies, the wait becomes 2. The theorem did not change. The input did. The 1 you remembered is the wrong wait for the new input.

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
