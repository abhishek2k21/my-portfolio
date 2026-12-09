---
title: Placement slots
slug: placement-slots
section: sde-projects
description: One student can hold one slot at a time, and a second overlapping booking is a conflict.
tags: [project, placement-slots]
template: guide
code: none
---

## Why it matters

In a placement drive, one student cannot be at two companies at the same time. A slot is one company and one time range. A booking is the pair of that student and that slot.

If two slots overlap in time, the second booking must not be created. Overlap means the two ranges share some time. `10` to `11` and `10:30` to `11:30` overlap. A slot that starts at the exact minute the first one ends is not an overlap. The student can leave one and enter the other. Write that rule in a comment in the code.

On a conflict the answer is `409`. The old booking row stays. A new row is not created.

If the same key arrives again, the same booking must come back. The key belongs to the client, for this click. A second click must not create a new slot when the first click already succeeded. That behaviour is called idempotent. Idempotent means a second identical call does not create a new effect.

The overlap check and the unique rule on the key are different. One constraint cannot do both jobs. The key identifies the same request. The overlap stops two different slots.

The MVP is one day, with no waitlist. The stretch is a waitlist, and it is a separate state. A waitlist is not a booking.

In an interview you can talk about the constraint, `409`, and the idempotent booking as separate points.

## Features

This section builds one day's booking first. The waitlist comes after both the overlap test and the same-key test pass.

| | MVP | stretch |
| --- | --- | --- |
| What | One day, no overlap | A waitlist |
| API | book, list | join the waitlist |
| Data | unique student-slot and a key | a wait row |
| Done | Overlap returns 409 | The waitlist is a separate state |

The MVP is finished when an overlap returns `409` and the old row remains. The stretch is finished when a waitlist row does not appear in the booking list.

## Chapters

From these links, take the constraint and the key.

- [Keys](../../sql/keys-constraints/)
- [Transactions](../../sql/transactions-acid/)
- [Idempotency](../../system-design/idempotency/)
- [Validation](../../spring/validation/)
- [REST](../../spring/rest-controller/)

From keys, take two separate rules. The unique key sits on the idempotency key. A unique pair of student and slot stops a second booking of that same slot. Overlap is a different query, because two different slot ids can still collide in time.

From transactions, take the overlap check and the insert together. If you check outside and insert inside, two bookings slip in at the same moment.

From idempotency, take the old row on the same key. Do not insert again.

From validation, take the order of the times. If the end is before the start, return `400` and no row. An empty key is also `400`.

From REST, book and list are separate paths. The waitlist is a third path later. Do not hide it inside book and return `201`.

## Architecture

In the diagram a student books one slot. A second overlapping slot is rejected. The same key brings the first booking back.

:::diagram
title: One student one slot
caption: A student books one slot. A second overlapping slot is rejected, and the same key returns the first booking.
lane: student | slot desk | booking row
:::

The student sends an id, a slot id, and a key. The desk looks up the key first. If the key exists, the desk returns that booking, for that same slot. If the key does not exist, the desk reads that student's bookings for the day and compares the times. On an overlap it returns `409`. Otherwise it writes a new row.

That read and that write are one transaction. If two requests arrive together, both must not see the slot as free.

The waitlist is the stretch of this desk. A full slot does not become a booking. A separate wait row is written, and the list call does not call it a booking. In the MVP, `409` is enough.

## Data and API

`POST /bookings` takes a student, a slot, and a key. The first valid booking returns `201` and an id. An overlap returns `409` and the old row stays as it was. The same key returns `200` and the same booking id.

`GET /students/{id}/bookings` returns that student's bookings. Wait rows are not in this list.

The slot table has id, company id, start time, and end time. The booking table has id, student id, slot id, and key. The key is unique. The pair of student and slot is unique too. The wait table is separate in the stretch. Do not mix it into the booking by a status name.

Store time in the database time type. A string compare in a bad format can show `9:00` as later than `10:00`. The overlap condition is this. The new start is before the old end, and the new end is after the old start. An end that equals the next start is not an overlap.

Run one case. Meera books `10` to `11`. The same key arrives again. The id is the same. Arun's slot is `10:30` to `11:30` and Meera books it. The answer is `409`. Meera's first row remains. `11` to `12` is not an overlap, because the first slot ends at `11`. That booking can be created.

## Milestones

Each line is true only after you have seen both the status code and the row.

1. One booking. Done when: the list contains one row.
2. Overlap is rejected. Done when: the answer is 409 and the old row remains.
3. The same key. Done when: the same booking id comes back.

For the first check, after `201` the list has one id. For the second check, after an overlapping slot there is still one row. For the third check, send the same key twice and the id matches, and the row count does not grow.

## Hints

Query the overlap on `student id` and the time range, inside the transaction. Keep the unique key separate, for idempotency. Do not make them one constraint. The unique pair stops the same slot twice. It does not stop the two slots at `10` and at `10:30`.

Read the key before you insert. If a unique error arrives, still read the old row and return the id. Two clicks at the same moment can both look new.

Write the rule that compares end with start in one place. The test will follow that same rule. If you treat the equal minute as an overlap, the valid booking from `11` to `12` becomes `409`.

Do not attach the waitlist to the booking table with a status until the MVP passes. A list query will forget and show the wait row as confirmed, and the student will expect to be in two places.

Drop string times. If the client sends a string, parse it into the time type. If the parse fails, return `400`.

## Testing and deployment

The first booking is `201`. An overlap is `409`, and the list still has the first id. The same key is `200` and the same id. `11` to `12`, when the first slot is `10` to `11`, should be `201`.

An end that is before the start returns `400` and no row. Another student's booking does not return `409` for the first student. Overlap is inside one student.

Each test clears its own day. An old booking gives the next test a false conflict.

Keep one database file on your machine. Use Docker when the stretch runs the waitlist as a separate process. The health check passes when, after a restart, the same booking id is on the list. A list in memory is empty after a restart, and the student thinks the slot is still free.

## Resume

Fill the brackets after you have counted them from your own run.

- Built a placement slot desk. One student, one overlapping slot. `[your measured bookings]` bookings were created.
- Conflicts return 409. The conflict count was `[your measured conflicts]`.
- The idempotent key returns the same id again. The replay count was `[your measured replays]`.

The first blank counts rows that returned `201`. The second counts calls that returned `409`. The third counts calls that did not insert a new row for a key already seen. Do not write a guess.

## Interview Q&A

:::qa
What happens on an overlap?
---
The answer is `409` and a second row is not created. The old booking stays on that student and that slot. The check runs inside a transaction on the time range, not only on a unique slot id. Two different slots can still sit at the same time. That is why `10` to `11` and `10:30` to `11:30` stop. A slot that starts exactly at the end is not treated as an overlap.
:::

:::qa
What happens on the same key?
---
The same booking comes back and a new row is not created. The key is unique, so the second click cannot insert again. On that error you return the id of the old row. This rule is separate from overlap. The same key is the same slot. A new key and an overlapping slot is `409`, not the old id.
:::

:::qa
Why is the waitlist not in the MVP?
---
A waitlist is a separate state, not a booking. On a full slot the MVP returns `409`, so the student can see they did not get the seat. If you put a wait row into the booking list, the student will believe the slot is theirs. First pass overlap and the same key. The waitlist comes after that, on its own table and its own path.
:::

:::qa
Why do you not store time as a string?
---
A string compare gives the wrong order as soon as the format drifts. `9:00` and `10:00` do not sort in clock order when you treat them as text and do not read them as numbers. The database time type runs the overlap condition correctly. If the client sends a string, parse it, and on a failed parse return `400` and write no row.
:::

## Pitfalls

- Keeping the overlap check outside the transaction. Two bookings are then written for the same time.
- Treating the key and the overlap as one constraint. The same slot stops, and a second overlapping slot does not.
- Building the waitlist first. The student reads a wait row as a confirmed booking.
- Comparing time as a string in a bad format. `409` arrives when it should not.
- Treating the minute where end equals start as an overlap. A valid booking at the next company then stops.
