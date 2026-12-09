---
title: Gate log
slug: gate-log
section: sde-projects
description: Each entry and each exit is its own row, and who is inside comes from the rows that are still open.
tags: [project, gate-log]
template: guide
code: none
---

## Why it matters

The question at the gate is not how many rows were written today. The question is who is inside right now. If the row has no exit time, that student stays on the inside list.

Each entry is a new row. You do not update an old row to store a new day for the same student. Yesterday's entry and today's entry are both history. A delete wipes that history, so you fill the exit time and you leave the row in place.

Exit closes the latest open entry for that student. Open means the exit time is still null. Null means the student has not left yet.

Two entries with no exit are not allowed. A second enter must stop while the first entry is still open. Otherwise one student looks inside twice.

The MVP is one gate. The stretch is many gates, and each gate has its own count. The time is a database column. A clock in memory can change after a restart.

In an interview you can show the difference between an event and the current state. The event is the row that happened. The current state is the rows whose exit is null.

## Features

This section keeps the first gate apart from the later gates. The MVP is enter, exit, and inside on one gate. The stretch starts after those three calls pass their tests.

| | MVP | stretch |
| --- | --- | --- |
| What | One gate, open rows | Many gates |
| API | enter, exit, inside | a gate id filter |
| Data | entry row, null exit | a gate column |
| Done | After exit the student leaves inside | Two gates have separate counts |

The last row is the check that a version is finished. The MVP is finished when the student leaves the inside list after exit. The stretch is finished when two gates keep separate counts.

## Chapters

Take the idea from these links that applies directly to this log. Do not reread a whole lesson.

- [Filtering](../../sql/filtering-sorting/)
- [Aggregation](../../sql/aggregation-groupby/)
- [CRUD](../../sql/sql-crud/)
- [REST](../../spring/rest-controller/)
- [Maps](../../java-core/maps/)

From filtering, take the condition `exit is null`. That condition is the inside query. Sorting gives you the latest open entry, so exit closes the right row.

From aggregation, the count is a `count` of rows whose exit is null. It is not the length of some list you keep by hand. In the stretch, that count is grouped by gate id.

From CRUD, you already know insert and update. Enter is an insert. Exit is an update. Delete is not the CRUD of this project.

From REST, keep the three paths separate. Do not mix enter, exit, and inside into one method.

From maps, you can see how to hold one student's open entry for a moment. The truth is still the database. A map can help only inside one request. After a restart the map is empty.

## Architecture

In the diagram the student comes in through the gate. The log writes one open row. The inside query shows the rows whose exit is still null.

:::diagram
title: Entry then exit
caption: A student enters through the gate, the log stores an open row, and the exit closes that same row.
lane: student | gate log | inside query
:::

On enter, the student sends an id. The log looks for an open row for that id. If one exists, it does not write a second entry. If none exists, it writes a new row with a null exit time.

On exit, the log finds that student's open row and fills the exit time. The row stays in the table. Later you can still ask when the student arrived and when the student left.

The inside query filters the rows. Where the exit is null, the student is inside. Where the exit time is filled, the student is outside. The query does not depend on delete.

In the stretch, a gate id sits on the row. The inside query filters by that id. Do not add the gate column in the MVP. Make the null rule solid on one gate first.

## Data and API

`POST /entries` writes the student as inside. The body carries the student id. The first call creates a row and returns its id. The second call, while the exit is null, does not create a row. The answer should say the entry is already open.

`POST /entries/{id}/exit` closes that row, and only when the exit is still null. The update sets the exit time. A second exit on the same row changes nothing, because the time is already filled.

`GET /inside` returns the open rows. Each item should include the entry id and the student id. Rows that already have an exit time are not in this list.

The entry table has these columns: id, student id, entered time, and exit time. The exit time is null while the student is inside. The database writes the entered time.

Run one short evening. Meera enters. Inside contains Meera's id. Meera enters again and no new row appears. Arun enters. Inside contains two ids. Meera exits. Inside contains only Arun. Meera's old row stays in the table with an exit time.

One student must not have two open rows. Hold that rule with a unique constraint, not only with an if, because two enter calls can arrive together.

## Milestones

Each line is true only after you have made the call and looked at the result.

1. Enter creates one row. Done when: a second enter stops on the open row.
2. Exit closes the open row. Done when: that student leaves the inside query.
3. Inside shows only open rows. Done when: a row with a filled exit time is not in the list.

For the first check, enter the same student twice. The table has one open row for that student. The second call does not return a new id.

For the second check, call `GET /inside` after exit. That student's id is not in the list. The row itself is still in the table, with an exit time.

For the third check, keep one exited row and one open row. Inside returns only the open id.

## Hints

Fill the exit time with an update. Do not delete the row. The inside count comes from `exit is null`. If you delete the row, you cannot say later that the student had arrived.

Pick the latest open entry by entered time, not by the last item in memory. There is no cancel in the middle here, and the order should still come from the database.

Check the second enter inside a transaction. Read for `exit is null` first. If you find none, insert. Also keep a unique rule for a student while the exit is null, so two calls at the same moment cannot create two open rows. When the unique error arrives, read the old open row and return that id.

Do not store time as a string. Use the database time type. A string compare gives the wrong order as soon as the format drifts.

Add the stretch gate id only after the one-gate tests pass. A filter `where gate id = ? and exit is null` is easy to write. The rule breaks if you show many gate counts before the row even has a gate id.

## Testing and deployment

After enter, the inside list contains that student id. After exit, it does not. The second of two enters does not create a new row. Keep the status of that third case clear, so the client can see this was not a new entry.

A student who already exited must be able to enter again. That creates a new row. It must not wipe the exit time on the old row.

Clear the table before each test. An old open row makes the next test look inside for a false reason.

Keep one database file on your machine. Use Docker when the stretch has more than one process writing the same log. The health check passes when, after a restart, inside shows the same open rows. A name that came from a memory list is not the truth after a restart.

Log the entry id. Do not log the whole student record.

## Resume

The text inside the brackets is a blank you fill after you count it yourself. Do not write a guess.

- Built a gate log that keeps entry and exit as separate facts on a row. In one day it stored `[your measured entries]` entries.
- The inside query counts only open rows. The peak inside was `[your measured headcount]`.
- A second entry with no exit is rejected. The reject count was `[your measured rejects]`.

The first blank counts inserted rows. The second blank is the moment with the most rows whose exit was null. The third blank counts enter calls that did not create a row. All three come from your own run.

## Interview Q&A

:::qa
Who is inside?
---
Inside means the rows whose exit time is null. You do not build this list by deleting rows. An exited row stays in the table and only drops out of this query. That is why you can still see later when the student arrived and when the student left. The count comes from `count`, not from counting a list by hand.
:::

:::qa
What happens on a second entry?
---
If that student already has an open row, a new row is not created. Showing the student inside twice would be wrong. The check belongs inside a transaction, and a unique rule belongs with it, because two enter calls at the same moment can both look new. After exit, enter again does create a new row, because the old row is already closed.
:::

:::qa
Why is exit not a delete?
---
Delete wipes the history. Exit fills the time on the same row. The inside query treats a null time as still inside. Once the time is filled, the student leaves the list, and the row stays for an audit. If you delete, a restart still cannot tell you that the student arrived today.
:::

:::qa
Why are many gates not in the MVP?
---
The MVP is one gate. In the stretch each gate has its own count, so the row needs a gate id and the inside query filters by that id. First make the open-row rule solid on one gate. If you add the gate column earlier, you cannot tell whether the bug is in enter or in the filter.
:::

## Pitfalls

- Deleting the row and wiping the history. You can no longer say whether the student arrived.
- Forgetting to treat a null exit as inside. That condition is the whole meaning of the inside query.
- Allowing two open entries. One student then appears inside twice.
- Treating a memory list as the truth after a restart. Open rows have to live in the database.
- Showing counts for many gates in the MVP, when the row does not even have a gate id.
