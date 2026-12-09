---
title: 2PC and saga
slug: two-phase-and-saga
section: system-design
description: 2PC holds two locks for two participants, and a saga repairs the payment with a refund.
tags: [2pc, saga, locks]
template: concept
code: none
---

## Why it matters

When payment and the seat live in different services, one database lock does not make them one transaction. One side took the money and the other side did not give the seat, and the user is stuck. An interviewer asks why 2PC holds locks, and what name the saga uses for the repair. Where you will see this in a real job: the stuck state shows up when two participants break between their commits. The lesson assumption is two participants and two locks, held until the decision. The compensating step is named refund the payment. This is not a lock time a company measured.

## Definition

In two-phase commit a coordinator asks every participant to prepare, then to commit or abort. Locks stay held from prepare until the decision. A saga is a line of local transactions. When a step breaks, you run a compensating action that reverses the business effect.

Think of a wedding. In 2PC nobody sits until both families say yes, and both rooms stay locked. In a saga one family books the hall, and if the other family does not come, the hall is cancelled.

A tiny example: two participants, two locks. If the seat fails, refund the payment.

## How it works

### 2PC and the locks

Phase 1 is prepare. Payment writes its prepared record and holds its lock. The seat does the same. With two participants, this lesson has two locks. In phase 2 the coordinator says commit if both said yes, and abort otherwise. The lock is released when the decision lands.

If the coordinator goes quiet after prepare, the participants wait and the locks stay held. That is the cost of 2PC. You do not get a free rollback across the network. The count is straight: as many locks as the participants that lock. Two means two. A third participant makes the lesson count three. Do not memorize two as a measured wait.

When there is one database and the work is short, 2PC is a fit. Two services and a long wait make it expensive to hold the locks. A seat lock that waits on a refund is the stuck state you were trying to avoid.

### The saga and the compensating step

In a saga each step commits on its own and releases its lock. Payment took the money, and the lock is gone. The seat reservation failed. You cannot erase the first step with a database rollback, because it has already committed and it is not inside the other service's lock. You run a new action. The name of that action is refund the payment. That is the compensating step in this lesson.

A refund is not a rollback. The money has already moved. A refund is a new action that reverses the business effect. It can fail, and then you run it again until it lands. If it runs twice, the user is paid back twice, so the same payment id must not become a second transfer.

If the seat had already been reserved and a later step failed, the compensating step for the seat would be release the seat. In this story the failure happened before the seat was reserved, so the seat does not need an undo. The payment does. Say the name: refund the payment. "Undo" or "compensate" is half an answer. The interviewer wants the name of the step.

During the saga the two locks are not held together. Each local commit has already released its lock. In 2PC the two locks stay until the decision. The coordinator holds the decision. It is not a third data lock. The data locks belong to the two participants.

### Which one, and when

Short work in one place, where everyone can lock: 2PC. Long work across services: a saga, and you write the compensating name before you start. The name for payment is refund the payment. The name for the seat, once the seat exists, is release the seat.

Users can see the middle: the money is taken, the seat is not here yet, and the refund is on its way. That is the cost of a saga. 2PC hides that middle by holding the locks. Name the locks or the refund. Do not call both a transaction and stop there.


| | 2PC | saga |
| --- | --- | --- |
| Locks | Two participants, two locks, until the decision | Each local commit releases its own lock |
| Failure | Abort, before the commit | The compensating step is refund the payment |
| Wait | If the coordinator is quiet, the locks stay held | The other service's lock is not held |
| When | Short work, and everyone can lock | Long work, and the services are separate |
| Mistake | Calling a held lock a saga | Not naming the refund |

Do not turn two, or the refund, into a company metric. A third participant makes the locks three. A second business step gets its own compensating name. The lesson sample is two participants and one named refund.


## Example

Two participants: payment and the seat. In 2PC there are two locks after prepare, until commit or abort. If the coordinator stays quiet, those same two stay held. There is no third data lock in this count.

In the saga, payment commits and releases its lock. The seat fails. A database rollback cannot touch the payment. The compensating step is refund the payment. You run that name, in a new transaction. The seat was never created, so release the seat is not needed in this case. That name is needed when the seat already exists and a later step breaks.

Change the count and look again. One participant means one lock in 2PC. Two means two. Three means three. The name of the refund does not come from the count. It comes from the business effect: the money left, so you refund. This is a lesson count, not a wait measured on a system.


## Common mistakes

- Calling the two locks of 2PC a saga wait. A saga does not hold the lock.
- Calling the compensating step only "undo," and not saying refund the payment.
- Treating the refund as a database rollback. The money has already moved.
- Calling the two locks a measured lock time from a company.
- Running the refund twice, with no idempotency.
- Running release the seat after the seat failed, when the seat was never created.

## Summary

- **2PC.** Locks stay held after prepare. Two participants means two locks.
- **Wait.** If the coordinator is quiet, those two locks stay held anyway.
- **Saga.** Each step commits and releases its lock. The other service's lock is not held.
- **Refund.** If the seat fails, the compensating step is refund the payment. That is the name.
- **Assumption.** Two locks is the lesson count. A third participant makes it three.

## Practice

1. How many locks do two participants hold in 2PC, and until when?

:::answer
Two locks, from prepare until commit or abort. One for payment, one for the seat. If the coordinator is quiet, both stay held. A third participant would make the count three. This is a lesson count, not a measured time.
:::

2. If the seat reservation fails, what is the name of the compensating step?

:::answer
Refund the payment. The payment has already committed, so a rollback does not erase it. The refund is a new action. Release the seat is what you run when the seat already exists. In this case the seat was never created, so that name is not the one you need.
:::

## Interview Q&A

:::qa
Why does 2PC hold locks?
---
After prepare, each participant has written yes, and the commit has not happened yet. If the lock were released, someone else could change the data in the middle, and the phase 2 decision would be a lie. In this lesson there are two participants, so there are two locks, until the decision. If the coordinator is quiet, the wait grows and the locks stay held. That is the cost. You do not get a free distributed rollback. A third participant makes the lesson count three.
:::

:::qa
How does a saga repair the work differently from 2PC?
---
A saga lets each local transaction commit and release its lock. When a later step fails, you do not keep holding the other service's lock. You run a compensating action. In this story the payment has happened and the seat was not created. The name of the step is refund the payment. That is not a rollback. It is new work that returns the money. 2PC aborts before the commit. A saga repairs after the commit.
:::

:::qa
Why is it dangerous to run refund the payment twice?
---
A refund moves money again. If it runs twice, the user gets the money back twice, while it was taken once. So the refund has to be idempotent: the same payment id must not become a new transfer the second time. When it fails, you will run it again, because the compensating step cannot stop. Running it again and paying the money twice are different. The first is required. The second is a bug.
:::

:::qa
Are two locks a production measurement?
---
No. Two is the count of participants in this lesson, one payment and one seat. Do not call two the result of a stopwatch. One participant means one lock. Three services mean three locks, if 2PC prepares all of them. In an interview, say the locks match the participants, they are held until the decision, and in the saga the compensating step is named refund the payment when the money was taken and the seat was not created.
:::
