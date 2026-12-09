---
title: Exam seating
slug: exam-seating
section: sde-projects
description: One seat takes one student, with a short hold that then becomes confirm or release.
tags: [project, exam-seating]
template: guide
code: none
---

## Why it matters

Two students in an exam hall must not take the same seat. The seat number is one number. Two holds at the same time put two names on the slip.

A hold means the seat is in one student's name for a short time. That time is written in the `until` column. If the time ends and there is no confirm, the seat becomes free again. That ending is called expiry.

Confirm makes the hold final. After confirm, release does not free the seat. The student's name has to stay on that seat, because the exam plan is already set.

If a second student asks to hold the same seat, the answer is `409`. `409` means conflict. The seat already has a holder, so a second row is not created.

The MVP is one hall. The stretch is many halls, and each hall has its own seats. Time is a database column. A timer in memory disappears on restart, and a seat can stay stuck forever.

In an interview you can talk about the lock, the expiry, and the unique seat as separate points. This is not a copy of a ticket app. It is the seating for your hall.

## Features

This section puts one hall's hold first. Many halls come after the tests for one hall pass.

| | MVP | stretch |
| --- | --- | --- |
| What | One hall, hold and confirm | Many halls |
| API | hold, confirm, release | a hall filter |
| Data | seat state, holder, until | a hall id |
| Done | The second hold is 409 | Another hall has its own seat |

The MVP is finished when the second hold returns `409`. The stretch is finished when a seat in the second hall stays separate from a seat in the first hall.

## Chapters

From these links, take only the idea that applies to the seat rule.

- [Ticket booking](../../system-design/ticket-booking/)
- [Transactions](../../sql/transactions-acid/)
- [Hashing](../../dsa/hashing/)
- [REST](../../spring/rest-controller/)
- [Keys](../../sql/keys-constraints/)

From ticket booking, take the order of hold and confirm. There, too, a seat waits for a short time and then becomes final. There is no payment here. Final means confirm, not money.

From transactions, stop a second hold that arrives at the same moment. The read and the update belong in one transaction, or two students will grab the same seat.

From hashing, remember how to find a seat id quickly. Do not walk the whole hall list on every hold.

From REST, hold, confirm, and release are separate paths. Do not accept a state string on one post, because a bad state will arrive from the client.

From keys, take the one-holder rule. While the state is held or confirmed, a seat has one student.

## Architecture

In the diagram a student holds a seat. Confirm makes it final. Expiry puts the seat back for someone else.

:::diagram
title: Hold then confirm
caption: A student holds one seat, confirm makes it final, and expiry puts the seat back for someone else.
lane: student | seat hold | hall desk
:::

On hold, the student sends an id and a seat id. The desk checks that the seat is free, or that the old hold has already expired. If it is free, the desk writes the holder and the until time. If it is not, the desk returns `409`.

Confirm comes from the same student who held the seat. The state becomes final. Until no longer matters, because the seat is fixed.

Release works in one place. If the hold is not final yet and the student gives it up, the seat becomes free. After confirm, release does not open the seat.

Expiry is not a separate button. When a new hold arrives, the desk compares `until` with the time now. If until has passed and the state is still held, the seat counts as free. A scheduled task in memory is not the source of this truth.

## Data and API

`POST /seats/{id}/hold` takes a student id. If the seat is free, it writes state held, the holder, and until. If the seat is on someone else's hold or confirm, the answer is `409`. If the same student holds again, return the same hold. Do not write a new until while the old until is still alive.

`POST /seats/{id}/confirm` makes the state final. Only the student who is the holder can confirm. If there is no holder, confirm fails.

`POST /seats/{id}/release` frees the seat when the state is held and the caller is that holder. On a confirmed seat, release does not change the state.

The seat table has these columns: seat id, state, holder student id, and until time. The state is free, held, or confirmed. Until matters while the state is held. Hall id is the stretch column.

Run one case. Seat 12 is free. Meera holds it. Arun holds the same seat and receives `409`. Meera confirms. After release, the seat is still Meera's. On a second seat Kabir holds and does not confirm. After until, that seat shows as free, and Meera can hold it.

Compare until with the time on the request. Do not treat a timer thread as the truth. If the process sleeps, the timer does not run, and the column is still old.

## Milestones

Each check is true only after you have looked at both the response and the row.

1. Hold one seat. Done when: the second student receives 409.
2. Confirm is final. Done when: after release, the seat still belongs to the same student.
3. Expiry frees the seat. Done when: after until, the seat shows as free.

For the first check, two students hold one seat. One row is held, and the second call is `409`. For the second check, send release after confirm. The holder does not change. For the third check, put until in the past and the seat shows as free, so a new hold can succeed.

## Hints

Write until in a column. Take the request time from the database, not from a clock in your memory. Two processes on two clocks make expiry a lie.

The hold update should change a row only when the state is free, or when it is held and until has already passed. Put that condition on the SQL update. If you read first and update later, two holds slip in between.

After confirm, ignore until. A job must not see an old until and free a confirmed seat. Expiry applies only to the held state.

A second hold by the same student is not a new row. A seat has one row. You change the state. You do not insert a second seat row.

Add the stretch hall id after one hall passes. Putting hall id in the filter is easy. Showing another hall's seat as free in this hall is a bug, so make the state machine solid for one hall first. A state machine means the seat changes only along allowed states. Free to held, held to confirmed, held to free. Confirmed does not go to free.

## Testing and deployment

The second of two holds returns `409`. After confirm, the state is final. Release does not free that confirmed seat. A held seat with an old until shows as free, and a new hold on it does not return `409`.

A second hold from the same student is not `409`. That student is already the holder. Show the same seat.

Each test sets its own until. Do not depend on today's clock, or the test will break tomorrow. Keep a past until and a future until on different rows.

Keep one database file on your machine. Use Docker when the stretch has many hall processes writing one table. The health check passes when, after a restart, a confirmed seat is still on the same student. A lock in memory falls over on restart. The column does not.

## Resume

Fill the brackets after you have counted the holds yourself.

- Built exam seating where one seat takes one hold. It created `[your measured holds]` holds.
- A double hold is rejected. The reject count was `[your measured conflicts]`.
- Expired holds are released. The released count was `[your measured releases]`.

The first blank counts holds that reached the held state. The second counts calls that returned `409`. The third counts seats that became free after until. Do not turn these into guesses.

## Interview Q&A

:::qa
What happens on a second hold?
---
The second student receives `409`. A seat has one holder. The update applies only when the seat is free, or when the old hold has already expired. If two requests arrive together, that condition has to sit on the SQL update, not only on the earlier read. Otherwise both holds look successful and the slip gets two names.
:::

:::qa
What does release do after confirm?
---
Release does not open a confirmed seat. Confirm means the exam plan is already set, so the seat stays with that student. Release works when the state is still held and the same holder is giving it up. There is no direct path from confirmed to free.
:::

:::qa
How does expiry work?
---
Expiry is not a timer in memory. Until is a column, and each hold request compares that column with the time now. If until has passed and the state is held, the seat counts as free. Even if the process is asleep, the column is still old, so a seat does not stay stuck because a timer failed to run.
:::

:::qa
Why are many halls not in the MVP?
---
The MVP is one hall. In the stretch each hall has its own seats, so you need a hall id column and a filter. First pass hold, confirm, and expiry on one hall. If you add the hall id earlier, you cannot tell whether the bug is in the state or in a seat from the wrong hall.
:::

## Pitfalls

- A lock in memory that falls over on restart. The seat has to be stuck on a database row.
- Letting release open the seat after confirm. The plan is already set.
- Never checking until. An old hold then blocks the seat forever.
- Applying expiry to a confirmed seat. A final seat does not become free because of until.
- Bringing many halls into the MVP. If the one-hall state rule breaks, the bug stays hidden.
