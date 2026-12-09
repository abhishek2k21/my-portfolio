---
title: Mess bill split
slug: mess-split
section: sde-projects
description: One bill across many students. Balances and a settlement.
tags: [project, mess-split]
template: guide
code: none
---

## Why it matters

Splitting a hostel bill evenly is not list CRUD. The question is who owes whom, and the write must not stop halfway. In an interview you can show a balance map, a transaction, and a sum.

Point 1. A bill is one row and the shares are separate rows. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 2. A balance is each student's sum. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 3. A settlement suggests a payment from the largest debtor to a creditor. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 4. Do not write a half share without a transaction. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 5. The MVP is one bill. The stretch is a month of bills. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 6. Store the amount as integer paise. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

## Features

| | MVP | stretch |
| --- | --- | --- |
| What | One bill, equal split | A month of bills |
| API | post bill, get balances | a settlement list |
| Data | bill and shares | a month id |
| Done | The shares sum to the total | Two bills combine into one balance |

## Chapters

- [Hashing](../../dsa/hashing/)
- [Aggregation](../../sql/aggregation-groupby/)
- [Transactions](../../sql/transactions-acid/)
- [Spring transactions](../../spring/transactions/)
- [REST](../../spring/rest-controller/)

## Architecture

:::diagram
title: Bill then balances
caption: A bill is split into shares, each student gets a balance, and one settlement suggests who pays whom.
lane: payer | bill row | balance map
:::

## Data and API

`POST /bills` takes a total and student ids. `GET /balances` returns each student's sum.

Token table: id, student id, state, created time. State open ya served ya cancelled.

## Milestones

1. A bill and shares.
Done when: the shares sum to the total.

2. Balances.
Done when: a sum per student.

3. A settlement.
Done when: one debtor is suggested to one creditor.

## Hints

Keep paise as integers. A float will drift by a paisa. Give the remainder to the last share so the sum stays exact.

Point 1. A bill is one row and the shares are separate rows. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 2. A balance is each student's sum. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 3. A settlement suggests a payment from the largest debtor to a creditor. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 4. Do not write a half share without a transaction. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 5. The MVP is one bill. The stretch is a month of bills. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 6. Store the amount as integer paise. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

## Testing and deployment

Split 100 across 3 people. Shares such as 34, 33, 33 still sum to 100. Balances are three rows.

Point 1. A bill is one row and the shares are separate rows. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 2. A balance is each student's sum. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 3. A settlement suggests a payment from the largest debtor to a creditor. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 4. Do not write a half share without a transaction. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 5. The MVP is one bill. The stretch is a month of bills. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 6. Store the amount as integer paise. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Local pe ek database file rakho. Docker tab jab stretch ek se zyada process ho. Health check tab jab process restart ke baad open token wahi rahe.

## Resume

- Built a mess bill split. The shares sum to the bill. It split `[your measured bills]` bills.
- A balance is each student's sum. The largest balance was `[your measured balance]`.
- The remainder goes to the last share. The rounding gap was `[your measured gap]`, with a target of 0.

## Interview Q&A

:::qa
Why is the sum exact?
---
Integer paise, and the remainder sits on the last share. This is the guide rule. A measured number comes later, inside the placeholder, after you run the project.
:::
:::qa
What is a balance?
---
The sum of that student's shares. This is the guide rule. A measured number comes later, inside the placeholder, after you run the project.
:::
:::qa
Why a transaction?
---
The bill and every share are one commit. This is the guide rule. A measured number comes later, inside the placeholder, after you run the project.
:::

## Pitfalls

- A float rupee.
- Committing a half share.
- Building settlement before the MVP.
- Caching a balance without invalidating it.

