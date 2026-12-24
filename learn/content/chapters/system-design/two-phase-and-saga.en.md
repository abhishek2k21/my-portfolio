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

When payment and seat reservation live in separate services, a single database lock cannot wrap both into one atomic transaction. If one service takes the money and the other fails to reserve the seat, the user is left stuck in an inconsistent state—and you cannot reason about that failure cleanly without understanding `prepare` and compensating actions. In production, this shows up whenever two participants fail between their respective commits. An interviewer will ask why two-phase commit (2PC) holds locks across phases, and what specific compensating step a saga runs to undo the work. In this lesson, 2PC holds 2 locks (one per participant), and the saga's compensating action is **refund the payment**.

## Definition

In **two-phase commit (2PC)**, a coordinator first asks every participant to `prepare` and acquire its lock, and then tells all of them either to `commit` or to `abort`.

A **saga** is a sequence of local commits where each service releases its lock immediately. If a later step fails, the workflow executes a **compensating action**—a new business operation that reverses the earlier effect rather than a database rollback.

In this lesson's two-participant example (payment and seat), 2PC holds 2 locks until the final decision. If the seat reservation fails in a saga, the compensating step is **refund the payment**; **release the seat** is only needed if a seat was already created before a later step failed.

## How it works

### 2PC and the locks

In Phase 1 (`prepare`), the payment service writes its prepared record and holds its lock, and the seat service does the same—leaving 2 locks held across the two participants. In Phase 2, the coordinator tells both to `commit` if both replied yes, or `abort` otherwise, and the locks are only released once that decision arrives. The entire gap between prepare and decision belongs to both locks simultaneously.

If the coordinator goes silent or crashes after `prepare`, both participants block and continue holding their locks. That is the core cost of 2PC: there is no free rollback across a network, so resources stay locked while waiting. The lock count in this lesson is direct—one lock per participant, so 2 participants mean 2 locks, and a third participant would make it 3. Never treat "2" as a measured stopwatch duration from production.

When all data lives in a single database and the operation is brief, 2PC or a local transaction works well. When work spans separate services, takes longer, and users cannot wait mid-flow, holding locks across the network becomes too expensive—a seat lock waiting on a slow refund decision recreates the exact stuck state you wanted to avoid.

### The saga and the compensating step

In a saga, each step commits locally and releases its lock right away. Payment takes the money and drops its lock; when seat reservation fails afterward, you cannot erase the payment with a database rollback because it has already committed outside the seat service's lock. Instead, you run a new forward action—**refund the payment**—as the compensating step.

A refund is not a database rollback because the money has already moved; it is a new business action that reverses the financial effect. Because a refund can also fail transiently, you retry it until it succeeds—which means the refund must be **idempotent** so retrying the same `payment_id` never refunds the user twice.

If the seat had already been reserved and a later step failed, the compensating step for the seat would be **release the seat**. Here, the failure happened before the seat was reserved, so only the payment needs to be undone. Always name the exact step (**refund the payment**) rather than saying "undo" or "compensate," because interviewers want to hear the concrete business action.

Notice the lock difference: during a saga, the two locks are never held together because each local commit frees its lock immediately, whereas in 2PC both locks stay held until the coordinator's decision. In this two-participant count, the coordinator itself holds the decision state, not a third data lock.

### Which one, and when

Use 2PC for short-lived work in a bounded environment where every participant can safely hold locks; use a saga for long-running workflows across separate services where users cannot wait on held locks. Define the compensating action name for every step before you start—**refund the payment** for payment, and **release the seat** once a seat exists—so failure recovery is unambiguous.

The trade-off of a saga is that users can briefly observe the intermediate state (money deducted, seat not yet confirmed, refund in flight), whereas 2PC hides that intermediate state at the cost of holding locks. Whenever you compare them, explicitly mention both the locks and the named refund. Again, 2 participants and 1 named refund are this lesson's sample; adding a third participant would raise the 2PC lock count to 3.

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
