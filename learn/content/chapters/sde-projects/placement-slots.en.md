---
title: Placement slots
slug: placement-slots
section: sde-projects
description: One student, one slot. A second booking is a conflict.
tags: [project, placement-slots]
template: guide
code: none
---

## Why it matters

In a placement drive one student cannot take two companies at the same time. This is not form CRUD. It is a conflict and a unique booking. In an interview you can show the constraint, a 409, and an idempotent booking.

Point 1. A slot is one company and one time. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 2. A booking is the pair of a student and a slot. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 3. The same student cannot take a second overlapping slot. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 4. The same key returns the same booking. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 5. The MVP is one day. The stretch is a waitlist. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 6. Overlap is checked in SQL. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

## Features

| | MVP | stretch |
| --- | --- | --- |
| What | One day, no overlap | A waitlist |
| API | book, list | join the waitlist |
| Data | unique student-slot and a key | a wait row |
| Done | Overlap returns 409 | The waitlist is a separate state |

## Chapters

- [Keys](../../sql/keys-constraints/)
- [Transactions](../../sql/transactions-acid/)
- [Idempotency](../../system-design/idempotency/)
- [Validation](../../spring/validation/)
- [REST](../../spring/rest-controller/)

## Architecture

:::diagram
title: One student one slot
caption: A student books one slot. A second overlapping slot is rejected, and the same key returns the first booking.
lane: student | slot desk | booking row
:::

## Data and API

`POST /bookings` takes a student, a slot, and a key. A conflict returns 409. `GET /students/{id}/bookings` lists theirs.

Token table: id, student id, state, created time. State open ya served ya cancelled.

## Milestones

1. One booking.
Done when: the list has one row.

2. Overlap is rejected.
Done when: 409 and the old row stays.

3. The same key.
Done when: the same booking id.

## Hints

Query the overlap on `student_id` and the time range inside a transaction. Keep a separate unique key for idempotency.

Point 1. A slot is one company and one time. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 2. A booking is the pair of a student and a slot. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 3. The same student cannot take a second overlapping slot. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 4. The same key returns the same booking. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 5. The MVP is one day. The stretch is a waitlist. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 6. Overlap is checked in SQL. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

## Testing and deployment

The first booking is 201. An overlap is 409. The same key is 200 and the same id.

Point 1. A slot is one company and one time. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 2. A booking is the pair of a student and a slot. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 3. The same student cannot take a second overlapping slot. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 4. The same key returns the same booking. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 5. The MVP is one day. The stretch is a waitlist. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 6. Overlap is checked in SQL. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Local pe ek database file rakho. Docker tab jab stretch ek se zyada process ho. Health check tab jab process restart ke baad open token wahi rahe.

## Resume

- Built a placement slot desk. One student gets one overlapping slot. It created `[your measured bookings]` bookings.
- Conflicts return 409. The conflict count was `[your measured conflicts]`.
- An idempotent key returns the same id. The replay count was `[your measured replays]`.

## Interview Q&A

:::qa
What happens on overlap?
---
409. No second row. This is the guide rule. A measured number comes later, inside the placeholder, after you run the project.
:::
:::qa
The same key?
---
The same booking. Not a new row. This is the guide rule. A measured number comes later, inside the placeholder, after you run the project.
:::
:::qa
Waitlist?
---
The stretch. Not in the MVP. This is the guide rule. A measured number comes later, inside the placeholder, after you run the project.
:::

## Pitfalls

- Checking overlap outside a transaction.
- Treating the key and the overlap as one constraint.
- Building the waitlist first.
- Comparing times as badly formatted strings.

