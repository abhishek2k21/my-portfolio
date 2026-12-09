---
title: Fee ledger
slug: fee-ledger
section: sde-projects
description: One payment key is written once. Dues are per student.
tags: [project, fee-ledger]
template: guide
code: none
---

## Why it matters

The same payment click on a fee desk must not charge twice. This is not list CRUD. It is an idempotent post and a sum of dues. In an interview you can show the key, the transaction, and validation.

Point 1. The client sends the payment key. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 2. The same key returns the same row the second time. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 3. Dues are the sum of unpaid rows. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 4. Do not leave a half write without a transaction. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 5. The MVP is one student's ledger. The stretch is a receipt pdf. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 6. The amount has to be positive. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

## Features

| | MVP | stretch |
| --- | --- | --- |
| What | Idempotent payment | A receipt file |
| API | post payment, get dues | download the receipt |
| Data | unique payment key | a file id |
| Done | Same key, same id | The file is stored separately |

## Chapters

- [Idempotency](../../system-design/idempotency/)
- [Transactions](../../sql/transactions-acid/)
- [Validation](../../spring/validation/)
- [REST](../../spring/rest-controller/)
- [Spring transactions](../../spring/transactions/)

## Architecture

:::diagram
title: One payment key
caption: The desk receives a payment key, writes the row once, and the dues query ignores that paid row.
lane: student | fee desk | dues query
:::

## Data and API

`POST /payments` takes a key and an amount. `GET /students/{id}/dues` returns the unpaid sum.

Token table: id, student id, state, created time. State open ya served ya cancelled.

## Milestones

1. Write a payment once.
Done when: the same key returns the same id.

2. Dues are the unpaid sum.
Done when: a paid row is not in the sum.

3. Reject a negative amount.
Done when: the status is 400 and there is no row.

## Hints

Take the key from the header or the body and make it a unique column. On conflict, read the existing row.

Point 1. The client sends the payment key. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 2. The same key returns the same row the second time. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 3. Dues are the sum of unpaid rows. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 4. Do not leave a half write without a transaction. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 5. The MVP is one student's ledger. The stretch is a receipt pdf. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 6. The amount has to be positive. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

## Testing and deployment

Send the same key twice and there is one row. Dues drop after it. Amount -1 returns 400.

Point 1. The client sends the payment key. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 2. The same key returns the same row the second time. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 3. Dues are the sum of unpaid rows. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 4. Do not leave a half write without a transaction. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 5. The MVP is one student's ledger. The stretch is a receipt pdf. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 6. The amount has to be positive. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Local pe ek database file rakho. Docker tab jab stretch ek se zyada process ho. Health check tab jab process restart ke baad open token wahi rahe.

## Resume

- Built a fee ledger that writes a payment key once. It recorded `[your measured payments]` payments.
- A duplicate key does not create a new charge. The duplicate count was `[your measured duplicates]`.
- Dues are the sum of unpaid rows. Closing dues were `[your measured dues]`.

## Interview Q&A

:::qa
The same key again?
---
The same payment row. Not a second charge. This is the guide rule. A measured number comes later, inside the placeholder, after you run the project.
:::
:::qa
What are dues?
---
The sum of unpaid rows. Paid rows stay out. This is the guide rule. A measured number comes later, inside the placeholder, after you run the project.
:::
:::qa
Why a transaction?
---
The payment and the due update commit together. Not halfway. This is the guide rule. A measured number comes later, inside the placeholder, after you run the project.
:::

## Pitfalls

- Two charges because the key is missing.
- Keeping dues only in memory.
- Allowing a negative amount.
- Putting the receipt stretch into the MVP.

