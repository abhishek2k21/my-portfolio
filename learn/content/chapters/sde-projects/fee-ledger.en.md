---
title: Fee ledger
slug: fee-ledger
section: sde-projects
description: One payment key is written once, and dues are the sum of that student's unpaid rows.
tags: [project, fee-ledger]
template: guide
code: none
---

## Why it matters

The same payment can be clicked twice at the fee desk. The second click must not take the money twice. The student was charged once, so the record must exist once.

The client sends a payment key. The key is an id the client chose for this click. If the same key arrives again, the old payment row must come back. A new row must not. That behaviour is called idempotent. Idempotent means a second identical call does not create a new effect.

Dues means what is still unpaid. It is the sum of the unpaid rows. A paid row stays in the table so you can see that the payment happened, and it is not added into the sum.

Writing the payment and marking the due as paid must happen together. If the process stops in the middle, a half-written record shows the wrong dues. That group of writes is a transaction. A transaction means every write commits, or none of them remain.

The amount must be positive. A negative amount creates no row. The MVP is one student's ledger. The stretch is a receipt file, stored on its own.

In an interview you can talk about the key, the transaction, and the validation as three separate points.

## Features

This section keeps the first ledger apart from the later receipt file. The MVP is the payment and the dues. Build the receipt after the same-key tests and the dues tests pass.

| | MVP | stretch |
| --- | --- | --- |
| What | Idempotent payment | A receipt file |
| API | post payment, get dues | download the receipt |
| Data | unique payment key | a file id |
| Done | Same key, same id | The file is stored separately |

The MVP is finished when the same key returns the same payment id. The stretch is finished when the receipt file is stored apart from the database row, and the row holds only a file id.

## Chapters

Take the part of each lesson that this desk actually uses.

- [Idempotency](../../system-design/idempotency/)
- [Transactions](../../sql/transactions-acid/)
- [Validation](../../spring/validation/)
- [REST](../../spring/rest-controller/)
- [Spring transactions](../../spring/transactions/)

From idempotency, take this line. The client's key returns the old result the second time. You do not create a new charge.

From transactions, take commit and rollback. The payment row and the due update belong in one transaction. If one fails, both go away.

From validation, take the rule on the amount. If it is not positive, the request never reaches a row. Do not leave a bad amount for the database to notice.

From REST, keep two paths separate. Posting a payment is one path. Reading dues is another. Download becomes a third path later.

From Spring transactions, remember a boundary such as `@Transactional`, but read the SQL lesson first so you know what a commit is. An annotation alone does not stop a half write if you make two separate calls from the outside.

## Architecture

In the diagram the student gives the desk a key. The desk writes the row once. The dues query does not add that paid row into the sum.

:::diagram
title: One payment key
caption: The desk receives a payment key, writes the row once, and the dues query ignores that paid row.
lane: student | fee desk | dues query
:::

The student sends an amount and a key. The desk looks up the key first. If the key exists, the desk returns the old payment. If the key does not exist, the desk writes a new payment and marks the due that this payment covers as paid. Both writes sit in one transaction.

The dues query sums the unpaid rows. The paid row stays for history. The query does not add it.

The receipt is the stretch. The file is written after the desk, and the file is not the truth of the payment. The payment row is the truth. A file id lands on that row only after the file has been saved.

## Data and API

`POST /payments` takes a key and an amount. The first valid call returns a new payment id and marks the due paid. If the same key arrives again, the same id comes back, and a second charge is not created.

`GET /students/{id}/dues` returns the sum of the unpaid rows. Paid rows are not in that number. If there is no unpaid row, the sum is zero, and that is not an error.

The payment table has these columns: id, student id, amount, key, and status. The key is unique. The status is paid or unpaid, or you keep a separate due table whose status changes. Either shape works if the sum counts only unpaid rows and the key is written once.

If the amount is zero or negative, return `400` and write no row. `400` means the request is wrong. The client must send a valid amount. Sending the same key again does not make a bad amount valid.

Run one small case. Meera's dues are 500, in one unpaid row. She sends key `k1` and amount 500. The dues become zero. The payment id is 7. The same `k1` arrives again. The id is still 7. The dues stay zero. An amount of `-1` creates no new row.

Without a transaction, the payment row can exist while the due stays unpaid. Then the ledger says the money was taken and also says the due is still open. That is why both writes are one commit.

## Milestones

The line below is true only after you have made the call and looked.

1. Write a payment once. Done when: the same key returns the same id.
2. Dues are the unpaid sum. Done when: a paid row is not in the sum.
3. A negative amount is rejected. Done when: the answer is 400, and no row is created.

For the first check, send the same key twice. The table has one payment. For the second check, read the dues before and after that payment. The paid row must not be added. For the third check, the row count stays the same after a negative amount.

## Hints

Take the key from the body and make it a unique column. A header also works, but choose one place and document it. Reading the key from two places creates two different keys.

On a conflict, read the existing row. Do not treat a unique error as a fresh insert. Return the id of the old payment. Do not mark the status paid a second time, or you will cut the due twice.

Store the amount as integer paise. A float drifts by a paisa and the sum no longer matches the dues. Validate the integer, not a string.

The due update and the payment insert belong in one transaction. Do not commit half the work from a catch block. Rollback means both changes go back.

Do not put the receipt file inside the MVP transaction. If writing the file fails, the payment gets stuck with it. In the stretch, commit the payment first, then write the file, then update the file id. If the file is missing, the payment is still the truth, and you can build the file again later.

## Testing and deployment

Send the same key twice. There is one payment row, and both answers carry the same id. The dues drop after that payment, and they do not drop again on the second call.

An amount of `-1` returns `400` and the row count does not grow. Zero does the same, because a zero charge is not a payment either.

Write a failure test if you are checking the transaction. If the due update fails, the payment row must not remain. That test shows your rollback.

Keep one database file on your machine. Use Docker when the stretch splits the file store and the app into two processes. The health check passes when, after a restart, the same payment id and the same dues show up. A sum kept in memory is not the truth after a restart.

## Resume

You fill the brackets when the number comes from your own run.

- Built a fee ledger where a payment key is written once. It recorded `[your measured payments]` payments.
- A duplicate key does not create a new charge. The duplicate count was `[your measured duplicates]`.
- Dues are the sum of unpaid rows. The closing dues were `[your measured dues]`.

The first blank counts inserted payments. The second counts calls that did not insert a new row for a key already seen. The third is that student's unpaid sum when you closed the ledger. Do not write a guessed number in these lines.

## Interview Q&A

:::qa
What happens when the same key arrives again?
---
The same payment row comes back. A second charge is not created, and the dues do not drop again. The unique column stops the key from being written twice. On that error you read the old row and return its id. An if-check alone is not enough, because two clicks at the same moment can both look new.
:::

:::qa
What are dues?
---
Dues are the sum of the unpaid rows. A paid row stays in the table so the history remains, and it is not added into the sum. If no row is unpaid, the sum is zero. If you keep the sum in memory, it can be stale after a restart, so the sum comes from the query.
:::

:::qa
Why do you need a transaction?
---
The payment insert and the paid update on the due commit together. If the process stops in the middle, a half record must not remain. A half record says the money was taken while the due is still open, or it says the due was cleared while the payment row is missing. Rollback removes both changes.
:::

:::qa
Why is the receipt not in the MVP?
---
A receipt is a file. The file is saved in a separate store, and the payment row holds only a file id. Writing a file can be slow or it can fail. If you put that write inside the payment transaction, one failed file stops the whole payment. Make the key and the dues correct first. The file comes after that.
:::

## Pitfalls

- Writing two charges because the key is missing. The second click takes the student's money twice.
- Keeping dues in memory. After a restart the sum is stale.
- Letting a negative amount become a row. Validation stops that request first.
- Committing the payment and the due update separately. A half write leaves the wrong dues.
- Putting the receipt file into the MVP. A failed file then fails the payment as well.
