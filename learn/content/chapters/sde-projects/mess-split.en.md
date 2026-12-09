---
title: Mess bill split
slug: mess-split
section: sde-projects
description: One bill becomes equal shares across many students, and the balance says who owes what.
tags: [project, mess-split]
template: guide
code: none
---

## Why it matters

One student pays the whole hostel bill. The other students still owe their share. The question is not how to insert one bill row. The question is how the shares add up to the total, and how each student's balance stays right.

The bill is one row. The shares are separate rows. A share means the part that lands on that student. The sum of the shares must equal the total. If it is off by one paisa, some student pays the wrong amount.

Store the money as an integer. A float sometimes drifts away from the total. Give the last share the remainder, so the sum stays exact. The remainder is the money left after the equal part.

A balance is each student's account. The student who paid the bill gets that amount added to their balance. Each student's share is then taken off their balance. A positive balance means the hostel owes them money. A negative balance means they still owe.

Settlement is the stretch. It suggests one payment from the biggest debtor to the biggest creditor. A debtor has a negative balance. A creditor has a positive balance. The MVP does not build this list.

Do not write a partial share without a transaction. The bill row and all share rows commit together.

In an interview you can show a balance you can look up like a map, the transaction, and the exact sum as separate points.

## Features

This section starts with one bill and its balances. A month of bills and the settlement come after one bill sums exactly.

| | MVP | stretch |
| --- | --- | --- |
| What | One bill, equal split | A month of bills |
| API | post bill, get balances | a settlement list |
| Data | bill and shares | a month id |
| Done | The shares sum to the total | Two bills combine into one balance |

The MVP is finished when the shares sum to the bill total. The stretch is finished when two bills show as one combined balance.

## Chapters

From these links, take the sum and the commit.

- [Hashing](../../dsa/hashing/)
- [Aggregation](../../sql/aggregation-groupby/)
- [Transactions](../../sql/transactions-acid/)
- [Spring transactions](../../spring/transactions/)
- [REST](../../spring/rest-controller/)

From hashing, take the lookup from student id to balance. You keep one number for each student. Do not let two students' keys mix.

From aggregation, take `sum` and `group by student`. That is the balance query. Do not add the rows by hand once there are many of them.

From transactions, take one commit for the bill and the shares. If the middle fails, no share remains and the bill does not remain either.

From Spring transactions, remember the boundary, and understand the SQL commit first. The annotation works when every write sits inside that boundary.

From REST, posting a bill and getting balances are separate paths. Settlement is a third path later. Do not hide it inside the MVP get.

## Architecture

In the diagram the person who paid creates the bill. The bill breaks into shares. Each student lands in the balance map, and later a settlement says who pays whom.

:::diagram
title: Bill then balances
caption: A bill is split into shares, each student gets a balance, and one settlement suggests who pays whom.
lane: payer | bill row | balance map
:::

The payer sends the total and the student ids. The desk writes one bill row, with the payer's id. Then it writes a share row for each student. The last student receives the remainder. All of these rows are one transaction.

The balance map comes from a query, not from memory. For each student it is paid minus shares. The payer's paid amount is the total. Everyone else's paid amount is zero, until they pay a bill of their own.

Settlement reads this map. The most negative student pays one amount to the most positive student. That is a suggestion, not the payment itself. Leave this box out of the MVP. The diagram shows it so you know where the stretch will attach.

## Data and API

`POST /bills` takes a total and student ids. The total is a positive integer, in paise. The student list must not be empty. The answer includes the bill id and each share amount.

`GET /balances` returns each student's balance. An item has a student id and a number. The number can be positive, negative, or zero.

The bill table has id, payer id, total, and later a month id. The share table has bill id, student id, and amount. Month id is the stretch.

The equal part is `total / count`, as integer division. The remainder is `total % count`. The first `count - 1` shares receive the equal part. The last share receives the equal part plus the remainder. The sum is then always the total.

Run one case. The total is `100` paise, three students, and Meera paid. The shares can be `34`, `33`, and `33`. The sum is `100`. Meera's balance is `100 - 34`, which is `66`, if her share is `34`. Arun's balance is `0 - 33`, which is `-33`. Kabir's balance is `-33`. The three balances must sum to zero. The money does not vanish. Only the share moves.

When a second bill arrives, the balance query adds the shares of both bills. One bill is enough for the MVP. In the stretch, month id is the filter.

## Milestones

Each line is true only after you have computed the sum and looked.

1. The bill and the shares. Done when: the shares sum to the total.
2. The balances. Done when: each student gets their own sum.
3. The settlement. Done when: one debtor is suggested to pay one creditor.

Run the first check on `100` and three students. The sum is `100`. For the second check, three balances come back and their sum is zero. The third check is the stretch. The most negative student pays the most positive student. Write it only after the MVP passes.

## Hints

Store paise as integers. A float brings the small drift that pulls the sum off the total. Give the remainder to the last share. Putting the remainder on the first share also works, but put it on one share only and expect that same share in the test. If you spread it over two shares, the sum can break again.

Do not create a bill for an empty student list. That divides by zero. Validation returns `400` and writes no row.

Inside the transaction, the bill insert and the share inserts happen together. Do not commit in the middle of the loop. If two shares out of three remain, the balance is a lie.

If you keep the balance in a cache, drop it on every new bill. An old cache forgets the second bill. Do not keep a cache in the MVP. The query is cheap while the bills are few. You write a number for that cost only after you have measured it yourself.

Do not mark a settlement as paid. It is only a suggestion. A real payment is a separate bill, or you will cut the balance twice.

## Testing and deployment

Split `100` across `3` students. The shares are `34`, `33`, and `33`, or another order whose sum is `100`. There are three balance rows. Their sum is zero.

Split `1` across `3` students. The shares are `1`, `0`, and `0`. The sum is `1`. A zero share is allowed, because that is what a remainder does on a small total. Do not drop the student from the list.

A negative total returns `400` and creates no row. An empty list does the same.

Keep one database file on your machine. Use Docker when the stretch runs the month report as a separate process. The health check passes when, after a restart, the same shares and the same balances show up. A map in memory is empty after a restart.

## Resume

Fill the brackets after you have counted them from your own bills. The gap should be zero. Write the gap your run actually produced.

- Built a mess bill split. The shares sum to the bill. `[your measured bills]` bills were split.
- The balance is each student's sum. The largest balance was `[your measured balance]`.
- The last share receives the remainder. The rounding gap was `[your measured gap]`.

The first blank counts bills whose shares matched the total. The second is the balance farthest from zero. The third is the gap between the share sum and the total. That gap should be zero. Whatever your test showed is what goes in the bracket.

## Interview Q&A

:::qa
Why does the sum stay exact?
---
The amount is integer paise, not a float. The share is `total / count` and the remainder is `total % count`. The remainder is added to the last share, so the sum of all shares equals the total. With a float, that same sum sometimes drifts by a paisa, and some student pays too little or too much. In the test, `100` across three students must still sum to `100`.
:::

:::qa
What is a balance?
---
A balance is that student's paid amount minus the sum of their shares. The student who paid the bill has the total in paid. A student who did not pay has zero in paid. Positive means they are owed money. Negative means they owe money. All balances sum to zero, because the money stays inside the group.
:::

:::qa
Why do you need a transaction?
---
The bill row and all share rows are one commit. If the process stops in the middle, a partial set of shares must not remain. Partial shares make the sum smaller than the total and make the balance a lie. Rollback removes both the bill and the shares. A separate commit inside the loop is the same half write.
:::

:::qa
Why is settlement not in the MVP?
---
Settlement is a suggestion of how much the biggest debtor pays the biggest creditor. It is not the payment itself. If you save it like a bill, the balance is cut twice. First pass an exact sum and a balance for one bill. Write the suggestion after that, on its own path.
:::

## Pitfalls

- Storing rupees as a float. The sum drifts off the total and some student pays the wrong share.
- Committing partial shares. The bill remains and the sum stays short.
- Building settlement before the MVP. The suggestion and the real payment get mixed together.
- Keeping the balance in a cache and not dropping the cache when a new bill arrives.
- Spreading the remainder across two shares. The sum then no longer matches the total.
