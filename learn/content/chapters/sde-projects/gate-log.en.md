---
title: Gate log
slug: gate-log
section: sde-projects
description: A log of entries and exits. Who is inside right now.
tags: [project, gate-log]
template: guide
code: none
---

## Why it matters

The gate question is not the length of a list. The question is who is inside right now. Without an exit row, that student stays in the inside query. In a Java backend interview you can show the difference between an event log and the current state.

Point 1. Each entry is a new row, not an update. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 2. Exit closes the latest open entry for that student. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 3. The inside query is the entries whose exit is null. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 4. Two entries without an exit are not allowed. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 5. The MVP is one gate. The stretch is many gates. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 6. The time comes from the database, not from memory. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

## Features

| | MVP | stretch |
| --- | --- | --- |
| What | One gate, open rows | Many gates |
| API | enter, exit, inside | a gate id filter |
| Data | entry row, null exit | a gate column |
| Done | After exit the student leaves inside | Two gates have separate counts |

## Chapters

- [Filtering](../../sql/filtering-sorting/)
- [Aggregation](../../sql/aggregation-groupby/)
- [CRUD](../../sql/sql-crud/)
- [REST](../../spring/rest-controller/)
- [Maps](../../java-core/maps/)

## Architecture

:::diagram
title: Entry then exit
caption: A student enters through the gate, the log stores an open row, and the exit closes that same row.
lane: student | gate log | inside query
:::

## Data and API

`POST /entries` writes the student as inside. `POST /entries/{id}/exit` closes that row. `GET /inside` returns the open rows.

Token table: id, student id, state, created time. State open ya served ya cancelled.

## Milestones

1. Enter creates one row.
Done when: a second enter stops on the open row.

2. Exit closes the open row.
Done when: the name leaves the inside query.

3. Inside is only open rows.
Done when: a closed row is not in the list.

## Hints

Fill the exit time with an update. Do not delete the row. The inside count comes from `exit is null`.

Point 1. Each entry is a new row, not an update. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 2. Exit closes the latest open entry for that student. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 3. The inside query is the entries whose exit is null. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 4. Two entries without an exit are not allowed. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 5. The MVP is one gate. The stretch is many gates. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 6. The time comes from the database, not from memory. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

## Testing and deployment

After enter the name is inside. After exit it is not. The second enter returns 409.

Point 1. Each entry is a new row, not an update. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 2. Exit closes the latest open entry for that student. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 3. The inside query is the entries whose exit is null. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 4. Two entries without an exit are not allowed. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 5. The MVP is one gate. The stretch is many gates. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 6. The time comes from the database, not from memory. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Local pe ek database file rakho. Docker tab jab stretch ek se zyada process ho. Health check tab jab process restart ke baad open token wahi rahe.

## Resume

- Built a gate log that keeps entry and exit as rows. One day had `[your measured entries]` entries.
- The inside query counts only open rows. The peak inside was `[your measured headcount]`.
- A second entry without an exit is rejected. The reject count was `[your measured rejects]`.

## Interview Q&A

:::qa
Who is inside?
---
The rows whose exit is null. Not the ones you deleted. This is the guide rule. A measured number comes later, inside the placeholder, after you run the project.
:::
:::qa
A second entry?
---
If a row is open, return 409. Do not insert another row. This is the guide rule. A measured number comes later, inside the placeholder, after you run the project.
:::
:::qa
Stretch?
---
Many gates, separate counts. The MVP is one gate. This is the guide rule. A measured number comes later, inside the placeholder, after you run the project.
:::

## Pitfalls

- Deleting the row and erasing history.
- Forgetting to count a null exit as inside.
- Allowing two open entries.
- Trusting a memory list after restart.

