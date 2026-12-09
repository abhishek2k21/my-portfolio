---
title: 2PC and saga
slug: two-phase-and-saga
section: system-design
description: 2PC holds two locks on two participants, and a saga repairs the payment with a refund.
tags: [2pc, saga, locks]
template: concept
code: none
---

## Why it matters

When payment and the seat live in separate services, one database lock does not make both into one transaction. One side took the money and the other side did not give the seat, so the user is stuck. You cannot see that stuck state without prepare and without a compensating action. Where you'll see this in a real job, it shows up when two participants break between their commits. An interviewer asks why 2PC holds a lock, and what name the saga uses for the reverse work. In this lesson there are two locks, and the name is refund the payment.

## Definition

In two-phase commit, a coordinator asks every participant to prepare. Then it tells them all to commit, or all to abort. That is two-phase commit.

A saga is a chain of local commits. If a later step fails, you run a compensating action. That is a saga. The compensating action reverses the business effect. It is not a database rollback.

Here is the tiny example. There are two participants, payment and the seat, so 2PC holds two locks. If the seat fails, the saga step is refund the payment. Release the seat is needed only when the seat was already created.

## How it works

### 2PC and the locks

Phase 1 is prepare. Payment writes its prepared record and keeps its lock. The seat does the same. With two participants, this lesson has two locks. In phase 2 the coordinator says commit if both said yes. Otherwise it says abort. The lock is released when the decision lands. The time in between belongs to both locks. Not to one.

If the coordinator goes quiet after prepare, the participants wait. Their locks stay held even then. That is the cost of 2PC. You do not get a free rollback across the network. Something stays held. The count in this lesson is straight. As many participants as lock, that many locks. Two means two. A third participant would make the lesson count three. Do not remember two as if someone ran a stopwatch in production.

When there is one database and the work is short, 2PC or a local transaction like it is fine. When there are two services, the work is long, and users cannot wait in the middle, holding locks that long is expensive. A seat lock waiting for the refund decision is the same stuck state you were trying to avoid.

### The saga and the compensating step

In a saga each step commits on its own and releases its own lock. Payment took the money. The lock is gone. The seat reserve failed. You cannot erase the first step with a database rollback. It has already committed. It is not inside the other service's lock. You run new work. The name of that work is refund the payment. That is the compensating step in this lesson.

A refund is not a rollback. The money has already left. A refund is a new action that reverses the business effect. It can fail too. Then you run the refund again, until it completes. If the refund runs twice, the user gets the money back twice. So the refund needs its own idempotency. The same payment id must not create new money the second time.

If the seat had already been reserved and a later step failed, the compensating step for the seat would be release the seat. In this story the failure happened before the seat was reserved. So the seat does not need an undo. The payment does. Say the name: refund the payment. "Undo" or "compensate" is half an answer. The interviewer wants the name of the step.

During a saga the two locks are not held together. Each local commit has already released its lock. In 2PC the two locks stay until the decision. That is the first line of the table. The count belongs to the lesson. The coordinator is not itself a third data lock in this point. It holds the decision. The data locks belong to the participants. There are two of them.

### Which one, and when

Short work, one place, and everyone can lock: use 2PC. Long work, separate services, and a person waiting in the middle: use a saga. Write the compensating name of each step before you start. If you invent the name later, you will not know what to reverse at the moment of failure. The name for payment is refund the payment. The name for the seat, once the seat exists, is release the seat.

Users can see the middle state. The money is gone. The seat is not there yet. The refund is still on the way. That is the cost of a saga. 2PC hides that middle, at the cost of locks. Do not call both a transaction without naming the locks or the refund. This lesson keeps a sample of two participants. A third one would make the locks three.

| | 2PC | saga |
| --- | --- | --- |
| Locks | Two participants, two locks, until the decision | Each local commit releases its own lock |
| Failure | Abort, before the commit | The compensating step is refund the payment |
| Wait | If the coordinator is quiet, the locks stay held | The other service's lock is not held |
| When | Short work, and everyone can lock | Long work, and the services are separate |
| Mistake | Calling a held lock a saga | Not naming the refund |

Do not turn two and the refund into a company metric. A third participant would make the locks three. A second business step would have its own compensating name. The lesson sample is two participants and one named refund.

## Example

There are two participants: payment and the seat. In 2PC there are two locks after prepare, until commit or abort. If the coordinator stays quiet, those same two stay held. There is no third data lock in this count. The coordinator holds the decision. It is not itself a data lock.

In the saga, payment commits and releases the lock. The seat fails. A database rollback cannot touch the payment. The compensating step is refund the payment. You run that name, in a new transaction. The seat was never created, so release the seat is not needed in this case. That name is needed when the seat was created and a later step breaks.

Change the count and look again. One participant means one lock in 2PC. Two means two. Three means three. The refund name does not come from the count. The name comes from the business effect. The money left, so refund. This is a lesson count. It is not a measured wait from a system.

## Common mistakes

- Calling the two locks of 2PC a saga wait. A saga does not hold the lock.
- Calling the compensating step only undo, and not saying refund the payment.
- Treating the refund as a database rollback. The money has already left.
- Calling the two locks a measured lock time from a company.
- Running the refund twice, with no idempotency.
- Running release the seat after the seat failed, when the seat was never created.

## Summary

- **2PC.** The coordinator asks for prepare, then tells all to commit or all to abort. Two participants mean two locks.
- **Wait.** If the coordinator is quiet, those two locks stay held. A third participant makes the count three.
- **Saga.** Each step commits and releases its own lock. If a later step fails, a compensating action runs.
- **Refund.** If the seat fails, the name is refund the payment. Release the seat is for when the seat was created.
- **Assumption.** Two locks are the lesson count. This is not a measured wait from a company.

## Practice

1. How many locks do two participants hold in 2PC, and until when?

:::answer
Two locks, from prepare until commit or abort. One for payment, one for the seat. If the coordinator is quiet, both stay held. A third participant would make the count three. This is a lesson count, not a measured time.
:::

2. If the seat reserve fails, what is the name of the compensating step?

:::answer
Refund the payment. Payment has already committed, so a rollback does not erase it. The refund is a new action. Release the seat happens when the seat was already created. In this case the seat was not created, so that name is not needed.
:::

## Interview Q&A

:::qa
Why does 2PC hold locks?
---
After prepare, every participant has written yes, but the commit has not happened yet. If the lock is released, someone else can change the data in the middle, and the phase 2 decision becomes a lie. In this lesson there are two participants, so there are two locks, until the decision. If the coordinator is quiet, the wait grows and the locks stay held. That is the cost. There is no free distributed rollback. A third participant turns the lesson count into three.
:::

:::qa
How does a saga repair differently from 2PC?
---
A saga lets each local transaction commit and release the lock. When a later step fails, you do not keep holding the old service's lock. You run a compensating action. In this story payment has finished and the seat was not created. The name of the step is refund the payment. That is not a rollback. It is new work that returns the money. 2PC aborts before the commit. A saga repairs after the commit.
:::

:::qa
Why is it dangerous to run refund the payment twice?
---
A refund moves new money. If it runs twice, the user gets the money back twice, while it was taken once. So the refund must be idempotent. The same payment id must not create a new transfer the second time. On failure you will run it again, because the compensating step cannot stop. Running it again and paying twice are different things. The first is required. The second is a bug. Release the seat is not the name for this question, because the seat was never created.
:::

:::qa
Are two locks a production measurement?
---
No. Two is the count of participants in this lesson, one payment and one seat. Do not call two the result of a stopwatch. One participant means one lock. Three services mean three locks, if 2PC prepares all of them. In an interview, say: locks equal the participants, until the decision, and in a saga the compensating step is named refund the payment when the money is gone and the seat was not created.
:::
