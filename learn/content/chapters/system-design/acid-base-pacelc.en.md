---
title: ACID, BASE, and PACELC
slug: acid-base-pacelc
section: system-design
description: Even with no partition you still trade latency and consistency, and that else branch is the new idea in PACELC.
tags: [pacelc, acid, base]
template: concept
code: none
---

## Why it matters

CAP speaks when the network is split. On a quiet afternoon you still either wait for another copy or answer from the local copy. That wait is latency. That answer can be stale. An interviewer folds ACID, BASE, CAP, and PACELC into one word, consistency. Keep them apart. The lesson assumption is that the consistent path waits for 1 extra copy and the fast path waits for 0 extra copies. That 1 and that 0 are not milliseconds. They are wait counts, not a company's chart.

## Definition

PACELC says that if there is a partition you choose between availability and consistency, and if there is no partition you choose between latency and consistency. The new part is the else. The network can be fine, and the trade still remains.

ACID is the promise of one transaction inside one database. BASE is the style in which copies may disagree for a while and then meet. CAP is only the partition part. Its program does not run again in this chapter. The table holds those three names so this chapter does not become a second full lesson on them.

Think of a register. ACID means you finish the entry at one desk. BASE means two desks may show different totals for a while. The else of PACELC is this: even while the desks are connected, waiting for the other desk is slow, and a local answer is fast and can be old. In this lesson that extra wait is 1, and the fast answer's extra wait is 0.

## How it works

### Two different meanings of consistency

ACID consistency means constraints. A balance cannot go negative, and a foreign key cannot dangle. That is a rule inside one database. CAP and PACELC consistency means the copies show one value. The word is shared. The job is not. If you say "consistent" and you do not say whether you mean rules or copies, the listener walks down the wrong branch.

One database, one transaction: ACID. Many copies, one network: PACELC. One local ACID database does not make the whole system ACID. One lock does not cross two databases by itself.

### ACID, BASE, and CAP, kept short

ACID is atomic, the rules hold, concurrent transactions do not see each other's half-finished work, and a commit survives a crash. That territory is one database. BASE means basically available, soft state, and eventual. Reads stay up, a value can change without a new write because a copy is catching up, and the copies meet later. Do not hear "eventual" as "never." Hear it as "later." BASE is not the new idea of this chapter.

CAP is the choice during a partition, and the P in PACELC is that choice. Do not run the program again.

### The else branch

There is no partition. The link is up. You still choose. In this lesson the consistent path waits for 1 extra copy. Both copies hold the write before the caller hears success. The caller waits for that one extra copy. The fast path waits for 0 extra copies. It returns after the local copy. The other copy can still hold the old value. Nothing split. That slowness is the else of PACELC, not a CAP poster.

1 and 0 are lesson wait counts. Do not call them milliseconds, and do not call them a company's replication mode. If you ask for 2 extra copies, the wait becomes 2. The theorem did not change. The input did. The 1 you remembered is the wrong wait for the new input.

| | ACID | BASE | CAP | PACELC |
| --- | --- | --- | --- | --- |
| What it is | A transaction inside one database | Up now, copies meet later | One choice during a partition | The partition choice, plus a latency choice with no partition |
| Syntax | Atomic, rules, isolated, durable | Basically available, soft state, eventual | During a split, consistency or availability | If P then A or C, else L or C |
| When to use | Money moving inside one database | A feed that can be a moment behind | When the network is cut | Every distributed store, including quiet hours |
| Performance or memory | Locks and a log inside one database | Reads stay up, and copies can disagree | Refuse writes, or serve a stale side | 1 extra wait on the sync path, 0 on the fast path |
| Common pitfall | Calling the whole system ACID | Hearing eventual as never | A CAP slogan with no partition | Forgetting the else branch and only talking about a split |

## Example

A lesson balance must be written. The network is fine. The fast path writes the local copy and returns to the caller. The extra wait is 0. The other copy keeps the old balance until it catches up. There was no partition. The caller got a quick answer, and a reader can still see the old one.

The consistent path says success only when one extra copy also holds the write. The extra wait is 1. The caller waits for that copy. There is still no split. The slowness is there because you asked for agreement, not because the network broke.

Try it yourself. What changes if the lesson's consistent path waits for 2 extra copies?

:::answer
The else branch is the same trade of latency and consistency. The wait becomes 2 because two extra copies joined. 1 was the consistent path on this page, not a law. There is still no partition, so this did not become the CAP program. The count is waits, not time.
:::


## Common mistakes

- Calling the whole system, or two databases, ACID because one database is ACID.
- Using the word consistency for rules and for copies without saying which.
- Quoting CAP on a quiet afternoon when there is no partition.
- Forgetting the else branch and retelling only the split.
- Calling 1 and 0 milliseconds, or a company's database mode.
- Running the CAP program here and calling that a proof of PACELC.

## Summary

- **Else.** With no partition you still trade latency and consistency. That is the new part.
- **Two words.** ACID consistency means rules. PACELC consistency means the copies agree.
- **Lesson waits.** The consistent path waits for 1 extra copy. The fast path waits for 0.
- **Table.** ACID, BASE, and CAP sit in the table so they do not open a second full lesson here.
- **Change the input.** Two extra copies make the wait 2. The page's 1 is wrong for that input.

## Practice

1. There is no partition and you ack after 0 extra waits. Which PACELC choice is that?

:::answer
On the else branch, latency ahead of consistency. The other copy can be behind. This lesson's consistent path waits for 1 extra copy. 0 is not "more correct." It is the fast choice. There is no split in this answer, and 0 is not milliseconds.
:::

2. Why are ACID consistency and PACELC consistency not the same promise?

:::answer
ACID consistency is the rules inside one database, such as a balance that must not go negative. PACELC consistency means the copies show one value. A local ACID database can be the single copy on the fast path of a larger system. Do not stretch the local word across the network, and do not assume one lock covers two databases.
:::

## Interview Q&A

:::qa
What does PACELC add after CAP?
---
CAP is the trade of availability and consistency during a partition. PACELC keeps that P branch and adds the else: when there is no partition, you trade latency and consistency. Even with a healthy network you can answer from the local copy or wait for one extra copy. In this lesson the fast path is 0 extra waits and the consistent path is 1 extra wait. That is the new question. The old CAP program does not run again here.
:::

:::qa
On a quiet network, what do E, L, and C mean?
---
E is the else, which means there is no partition. L is latency, a quick answer for the caller. C is consistency, the copies agree before the answer. In this lesson the L answer arrives after 0 extra waits. The C answer arrives after 1 extra copy. Both are wait counts, not milliseconds. Do not read them off a company chart. Read them as lesson inputs, and the wait changes when the input changes.
:::

:::qa
How does one word, consistency, cause the mix-up?
---
In ACID, consistency is the name of the constraints. In CAP and PACELC, consistency is the name of agreement between copies. If you only say consistent, the listener can think a database rule now covers the whole fleet. Say the scope first. One transaction, one database: rules. Many copies: agreement. Keep BASE's "eventual" next to the second meaning. Assuming ACID across two databases is the same mistake, because a lock does not leave one store on its own.
:::

:::qa
How do you say 1 and 0 in an interview without turning them into a company number?
---
Say that this is a lesson assumption. The fast path lets the caller go after 0 extra waits. The consistent path waits for 1 extra copy. There is no partition, so this is the else branch. These are not milliseconds. If the listener asks for 2 extra copies, do not repeat 1. The wait becomes 2. Do not answer this question with the CAP program that refuses writes. That is a different model.
:::
