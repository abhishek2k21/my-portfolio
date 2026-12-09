---
title: Exam seating
slug: exam-seating
section: sde-projects
description: One seat, one student. A short hold, then confirm or release.
tags: [project, exam-seating]
template: guide
code: none
---

## Why it matters

Two students cannot take one exam seat. This is not a copy of a movie ticket app. It is college seating where a hold expires. In an interview you can show the lock, the expiry, and the unique seat.

Point 1. A hold puts the seat in a student's name for a short time. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 2. Confirm makes it final. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 3. Expiry releases the hold. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 4. Two holds cannot take one seat. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 5. The MVP is one hall. The stretch is many halls. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 6. The time is a database column. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

## Features

| | MVP | stretch |
| --- | --- | --- |
| What | One hall, hold and confirm | Many halls |
| API | hold, confirm, release | a hall filter |
| Data | seat state, holder, until | a hall id |
| Done | The second hold is 409 | Another hall has its own seat |

## Chapters

- [Ticket booking](../../system-design/ticket-booking/)
- [Transactions](../../sql/transactions-acid/)
- [Hashing](../../dsa/hashing/)
- [REST](../../spring/rest-controller/)
- [Keys](../../sql/keys-constraints/)

## Architecture

:::diagram
title: Hold then confirm
caption: A student holds one seat, confirm makes it final, and expiry puts the seat back for someone else.
lane: student | seat hold | hall desk
:::

## Data and API

`POST /seats/{id}/hold` takes a student id. `POST /seats/{id}/confirm` makes it final. `POST /seats/{id}/release` gives it back.

Token table: id, student id, state, created time. State open ya served ya cancelled.

## Milestones

1. Hold one seat.
Done when: the second student gets 409.

2. Confirm is final.
Done when: the seat stays taken after a release attempt.

3. Expiry releases.
Done when: after until, the seat is free.

## Hints

Store until in a column. Compare it with the request time, not with a memory timer.

Point 1. A hold puts the seat in a student's name for a short time. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 2. Confirm makes it final. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 3. Expiry releases the hold. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 4. Two holds cannot take one seat. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 5. The MVP is one hall. The stretch is many halls. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 6. The time is a database column. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

## Testing and deployment

The second of two holds returns 409. After confirm the state is final. A seat past until shows free.

Point 1. A hold puts the seat in a student's name for a short time. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 2. Confirm makes it final. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 3. Expiry releases the hold. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 4. Two holds cannot take one seat. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 5. The MVP is one hall. The stretch is many halls. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 6. The time is a database column. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Local pe ek database file rakho. Docker tab jab stretch ek se zyada process ho. Health check tab jab process restart ke baad open token wahi rahe.

## Resume

- Built exam seating where one seat takes one hold. It created `[your measured holds]` holds.
- A double hold is rejected. The conflict count was `[your measured conflicts]`.
- Expired holds are released. The released count was `[your measured releases]`.

## Interview Q&A

:::qa
A second hold?
---
409. One holder on the seat. This is the guide rule. A measured number comes later, inside the placeholder, after you run the project.
:::
:::qa
After confirm?
---
The state is final. Release does not open it. This is the guide rule. A measured number comes later, inside the placeholder, after you run the project.
:::
:::qa
Expiry?
---
After until the seat is free. A new hold works. This is the guide rule. A measured number comes later, inside the placeholder, after you run the project.
:::

## Pitfalls

- A memory lock that dies on restart.
- Allowing release after confirm.
- Not checking until.
- Bringing many halls into the MVP.

