---
title: Canteen token desk
slug: canteen-token
section: sde-projects
description: One open token per student. The counter serves the oldest token.
tags: [project, canteen-token]
template: guide
code: none
---

## Why it matters

Two people in a canteen must not take the same plate, and the line order has to be visible. This is not a CRUD list. It is a queue where one student has one open token. In a Java backend interview you can show FIFO, an idempotent issue, and one SQL unique key.

Point 1. A new token is created only when that student has no open token. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 2. Serve always takes the oldest open token. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 3. Pressing issue again does not create a second token. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 4. Cancel closes only an open token. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 5. The SQL unique key sits on the student and the open state. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 6. The MVP has one counter. The stretch has many counters. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

## Features

| | MVP | stretch |
| --- | --- | --- |
| What | One counter, one open token | Many counters |
| API | issue, next, cancel | next with a counter id |
| Data | token row, unique open student | a counter column |
| Done | A second issue returns the same id | Two counters do not serve one token |

## Chapters

- [Queues](../../dsa/queue-deque/)
- [Hashing](../../dsa/hashing/)
- [SQL CRUD](../../sql/sql-crud/)
- [Keys](../../sql/keys-constraints/)
- [REST controller](../../spring/rest-controller/)
- [Idempotency](../../system-design/idempotency/)

## Architecture

:::diagram
title: One open token
caption: The student asks the desk. The desk writes one open token, and the counter serves the oldest one.
lane: student | token desk | counter
:::

## Data and API

`POST /tokens` takes a student id and returns the same open token. `POST /tokens/next` serves the oldest open token. `POST /tokens/{id}/cancel` closes it.

Token table: id, student id, state, created time. State open ya served ya cancelled.

## Milestones

1. Issue one open token.
Done when: the second call returns the same id.

2. Next serves the older token.
Done when: with two students the earlier one comes first.

3. A new token after cancel.
Done when: after cancel, issue returns a new id.

## Hints

Take the token id from the database. A memory list disappears on restart. Recognise the unique constraint as the signal to return the existing row.

Point 1. A new token is created only when that student has no open token. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 2. Serve always takes the oldest open token. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 3. Pressing issue again does not create a second token. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 4. Cancel closes only an open token. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 5. The SQL unique key sits on the student and the open state. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 6. The MVP has one counter. The stretch has many counters. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

## Testing and deployment

Issue twice for one student and the body id stays the same. After two students, next returns the earlier one. After cancel, that student can take a new token.

Point 1. A new token is created only when that student has no open token. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 2. Serve always takes the oldest open token. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 3. Pressing issue again does not create a second token. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 4. Cancel closes only an open token. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 5. The SQL unique key sits on the student and the open state. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 6. The MVP has one counter. The stretch has many counters. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Local pe ek database file rakho. Docker tab jab stretch ek se zyada process ho. Health check tab jab process restart ke baad open token wahi rahe.

## Resume

- Built a canteen token desk where one student has one open token. At lunch it issued `[your measured tokens]` tokens.
- A repeated issue does not insert a new row. Fill this with `[your duplicate-issue count]`.
- The counter serves FIFO. The average wait was `[your measured minutes]`.

## Interview Q&A

:::qa
What happens on a second issue?
---
The same open token comes back. The unique key stops a new row. This is the guide rule. A measured number comes later, inside the placeholder, after you run the project.
:::
:::qa
Which token does next take?
---
The oldest open token. Not memory order, the created time. This is the guide rule. A measured number comes later, inside the placeholder, after you run the project.
:::
:::qa
What is the stretch?
---
Many counters. The MVP is one counter. This is the guide rule. A measured number comes later, inside the placeholder, after you run the project.
:::

## Pitfalls

- Treating a memory queue as the source of truth.
- Allowing two open tokens because the unique key is missing.
- Letting next serve a token after cancel.
- Pulling many counters into the MVP.

