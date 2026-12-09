---
title: Canteen token desk
slug: canteen-token
section: sde-projects
description: One student has one open token, and the counter serves the oldest token first.
tags: [project, canteen-token]
template: guide
code: none
---

## Why it matters

A canteen has a line. Each student gets a token. The token is a row that says this student is waiting for a plate.

While that token is open, the same student must not get a second token. Two open tokens leave the counter unsure who came first. The plate goes to the wrong person.

Serve means closing the oldest open token and handing over the plate. The student who arrived first is served first. That order is called FIFO, which means first in, first out.

Pressing issue again must not create a new token. The same open token must come back. That behaviour is called idempotent. Idempotent means a second identical call does not create a new effect.

Cancel closes only an open token. After cancel, that student can take a new token. A served token is not opened again by cancel.

This is not a plain list where you only add rows. In an interview you can say three rules on their own. One open token for each student. The oldest token goes first. A repeated issue returns the same id.

## Features

This section splits the first version from the extra work. The MVP is the small version that runs on one counter. The stretch is what you add after the MVP works. Build the MVP first. Add many counters only after the one-counter rules pass their tests.

| | MVP | stretch |
| --- | --- | --- |
| What | One counter, one open token | Many counters |
| API | issue, next, cancel | next with a counter id |
| Data | token row, unique open student | a counter column |
| Done | A second issue returns the same id | Two counters do not serve one token |

The last row of the table says when a version is finished. The MVP is finished when a second issue returns the same id. The stretch is finished when two counters do not serve the same token.

## Chapters

These links are earlier lessons whose ideas show up at this desk. Do not reread a whole lesson. Take only the part named under the list.

- [Queues](../../dsa/queue-deque/)
- [Hashing](../../dsa/hashing/)
- [SQL CRUD](../../sql/sql-crud/)
- [Keys](../../sql/keys-constraints/)
- [REST controller](../../spring/rest-controller/)
- [Idempotency](../../system-design/idempotency/)

From the queue lesson, take the order of a line. The first insert is the first removal. Here the order does not come from a list in memory. It comes from the created time, because a restart wipes a memory list.

From hashing, remember how you find one student id quickly. You need that student's open token. Do not scan the whole table by eye on every call.

From SQL CRUD, you already know how to insert, read, and update a row. Do not delete a token. Change the state, so you can still see what happened to it.

From the keys lesson, take the unique rule. A unique key stops the database from writing a second open row. Your own if-check is not enough, because two requests can arrive together.

From the REST controller lesson, give the three calls separate paths. Do not mix issue, next, and cancel into one method.

From the idempotency lesson, take this line. Doing the same work twice does not create a new effect. Here the same work means issuing again for the same student.

## Architecture

The diagram has three parts. The student asks for a token. The desk writes a row. The counter takes the oldest open token.

:::diagram
title: One open token
caption: The student asks the desk. The desk writes one open token, and the counter serves the oldest one.
lane: student | token desk | counter
:::

The student sends only an id. The student does not invent the token number. The desk looks in the database for an open token for that student. If one exists, the desk returns that row. If none exists, the desk writes a new row whose state is open.

The counter asks for next. The desk sorts open rows by created time and marks the oldest one served. The counter does not need a dump of the whole list. It needs one token.

Cancel comes from the student. The desk marks that id cancelled only when the state is still open. Cancel does not change a served row.

A queue kept in memory is not part of this picture. The row is the truth. After the process stops and starts, the open token must still be there.

## Data and API

`POST /tokens` takes a student id. The answer is the open token. The first call creates a row. The second call, while that row is open, returns the same id.

`POST /tokens/next` serves the oldest open token. If there is no open row, return an empty answer. Do not pick up an old served token. The answer should include the token id and the student id, so the counter knows who gets the plate.

`POST /tokens/{id}/cancel` closes that token. It works only on the open state. After cancel, a new `POST /tokens` for that student returns a new id.

The token table has these columns: id, student id, state, and created time. The state is one of three values: open, served, or cancelled. The database writes the created time. A clock in memory does not.

The unique rule sits on the student id together with the open state. That means one student can have only one open row. Served and cancelled rows can repeat, because yesterday's token and today's token are different rows.

Run a short day instead of guessing. Meera issues and receives id 1. Meera issues again and receives id 1 again. Arun issues and receives id 2. Next marks id 1 served, because Meera arrived first. Meera cannot cancel now, because the state is served. Arun cancels. Arun issues again and receives a new id.

In the stretch, a counter id arrives. Then you add a counter column. Two counters must not mark the same open row served. That needs a lock or an update that only one caller can win. Do not add this column in the MVP.

## Milestones

Each milestone is a small piece of work. The line under it is true only after you have made the call and looked at the result.

1. Issue one open token. Done when: the second call returns the same id.
2. Next serves the older token. Done when: with two students, the one who arrived first is served first.
3. A new token after cancel. Done when: after cancel, issue returns a new id.

For the first milestone, send one student id twice. The id in the body must match. The table must contain one open row.

For the second milestone, issue for two students in order. Do not call next in between. Then call next once. The student who was written first must come back. A second next call must return the other student.

For the third milestone, cancel the open token. Then issue for the same student. A new id must come back. The old row must stay cancelled. Do not delete it.

## Hints

Take the token id from the database. A list in memory disappears on restart. That is why an `ArrayList` is not the source of truth.

Read first, then write. If an open row is already there, return it. Insert only when no open row exists. If two requests insert together, the unique key stops one of them. Treat that error as a signal. Do not build a second row. Read the row that is already there and return it.

Use created time in `ORDER BY`. Do not trust the index of a list. The index forgets the arrival order once you cancel a row in the middle.

Keep the state check on the cancel update itself. If you read first and update in a later query, next can serve that same row in between. The update should change a row only when the state is still open.

Do not write the stretch counter id yet. Let the three MVP calls pass their tests, then add the column. Otherwise you will hunt one bug in two places.

## Testing and deployment

In tests, call the same three paths the counter uses. Issue twice for one student and the id in the body stays the same. After two students, next returns the earlier one. After cancel, that student can take a new token.

Clear the table before each test, or use a fresh database file. Old open tokens make the next test fail for a false reason.

Also write the cases that must fail. Cancel on a served token must not change the state. Next on an empty queue must not return an old id. The second student's token must not come out first when that student issued later.

Keep one database file on your machine. Your laptop reads that file. Use Docker when the stretch has more than one process, because two processes can grab one file in a bad way. The health check passes when you stop the process, start it, and the open token is still on the same id.

Log the token id. Do not scatter the student's name through the log. The id is enough to find a bug.

## Resume

A resume line should say only what you ran. The text inside the brackets is a blank. You fill it after you count the result yourself. Do not write a guessed number.

- Built a canteen token desk where one student has one open token. At lunch it issued `[your measured tokens]` tokens.
- A repeated issue does not insert a new row. Fill this with `[your duplicate-issue count]`.
- The counter serves FIFO. The average wait was `[your measured minutes]`.

The first blank counts rows that moved on from the open state. The second blank counts calls that did not insert a new row. The third blank is the gap from created time to served time. Write all three numbers only when they come from your own run.

## Interview Q&A

:::qa
What happens on a second issue?
---
The same open token comes back. A new row is not created. The unique key sits on the student and the open state, so the database stops a second open row. On that error you read the old row and return the same id. This still works when two requests arrive together and your earlier if-check would have treated both as new.
:::

:::qa
Which token does next take?
---
Next takes the oldest open token. The order is not the index of a list in memory. The order is the created time stored in the database. Served and cancelled rows are not part of this call. If no row is open, you do not serve an old token again.
:::

:::qa
What is the difference between cancel and served?
---
Served means the counter handed over the plate. Cancel means the student gave up the token and did not take a plate. After either state, that row is no longer in the line. The difference is that after cancel the same student can take a new token. You do not open a served row again through cancel.
:::

:::qa
What is the stretch, and why does it stay out of the MVP?
---
The stretch is many counters. The MVP is one counter. Many counters become hard when both of them mark the same open row served. First make idempotent issue and FIFO next solid for one counter. After that, add the counter column and the lock. If you add them earlier, you will debug two bugs at the same time.
:::

## Pitfalls

- Treating a memory queue as the truth. After a restart the open token is gone, and the counter gives the plate to the wrong student.
- Relying on an if-check without a unique key. Two issue calls at the same moment create two open rows.
- Letting next return a token after cancel. Next should see only the open state.
- Opening a served token again through cancel. The plate was already given, so that token must not rejoin the line.
- Pulling many counters into the MVP. If the one-counter rule breaks, you cannot tell where the bug is.
