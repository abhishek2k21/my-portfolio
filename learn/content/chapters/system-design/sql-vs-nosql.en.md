---
title: SQL and NoSQL
slug: sql-vs-nosql
section: system-design
description: Three fee rows at a lesson size of 400 bytes add up to 1200, and a document under one student key is one read of that slip.
tags: [sql, nosql]
template: concept
code: none
---

## Why it matters

A fee screen goes wrong when the facts sit in the wrong shape. An interviewer wants the join and the transaction when you pick SQL, and the single key when you pick a document or a wide row. Where you'll see this in a real job: the screen shows a student, a fee head, and a receipt together. This lesson sets one SQL row at 400 bytes, so three rows are 1200 bytes. A document under that student key is one read of the same slip. These sizes are assumptions. They are a lesson input, separate from any company's traffic.

## Definition

SQL keeps facts in tables and can join them inside one transaction. A document keeps one document under one key. A wide row keeps many cells under one row key. You pick SQL when the screen needs a join and one commit that covers more than one row. You pick a document or a wide row when every read and write uses that one key.

A tiny example: one SQL row is 400 bytes in this lesson. Three rows are 1200 bytes, and the read is a join. The document of the same slip is also 1200 bytes, so the equal size leaves the join as the difference you can claim.

## How it works

### Joins and a transaction

The fee screen needs three facts. Who the student is. Which fee head is due. Which receipt was written. In SQL those are three rows. You join them on the student id. The bytes in this lesson are 400 plus 400 plus 400, which is 1200. You pay for the join because the receipt should appear only when the fee row moves with it. One transaction commits the fee update and the receipt insert together. If the commit fails, both stay as they were. That is the reason to start with SQL.

At 200 bytes the three rows are 600. At 400 they are 1200. The 400 is a lesson assumption you can replace. Say 400 before you say 1200, or the next input will not rerun. The 1200 is a sum of row sizes. It is a lesson size, and it is separate from a page size printed by a database vendor.

### One key

A document store puts the student, the fee head, and the receipt inside one document. The key is the student id. The read is one key. In this lesson the document is also 1200 bytes, so the claim is the shape. There is no join. A concession note can sit on the document without a new table. A payment that must also update a separate ledger is two keys. This lesson does not give you one commit across those two keys. When that commit is the point, you stay with SQL.

A wide row keeps the student id as the row key and each month as a cell. This lesson uses 12 month cells. You open one key and you see the year. A question that starts from a month, such as every student who paid in May, walks the row keys. That question wants SQL, where the month can be a join or a later index. The test here is whether you enter through that one key.

:::diagram
title: Three cards or one slip
caption: The fee screen joins the student card, the fee card, and the receipt card. One document under the student key holds that same slip in a single read.
lane: fee desk | three cards | one slip
:::

| | SQL tables | document | wide row |
| --- | --- | --- | --- |
| What it is | Rows you join inside one transaction | One document under one key | Many cells under one row key |
| Syntax | join student, fee, and receipt | get the student key | read the month cells on that key |
| When to use | The screen needs a join and one commit | The screen is one key and the shape changes | The access path is one key and many columns |
| Performance or memory | Three rows, 1200 bytes, plus the join | One read of 1200 bytes | One key and 12 month cells |
| Common pitfall | Joining on every screen when one key was enough | A commit that needs two keys | A month-first question on a student key |

Which store should you pick? SQL when the fee update and the receipt must commit together, or when the question joins. A document when the slip is always opened by student id. A wide row when the year is a set of cells on that same id. The 12 cells answer "this student's year". They do not answer "everyone in May" unless you walk every row key. Say 400 before 1200. Say 200 before 600. The document stays at the same byte count as the three rows so the comparison stays on the join.

## Example

The fee desk opens one student. The lesson row size is 400 bytes.

SQL reads the student, the fee head, and the receipt. 400 times 3 is 1200 bytes, and the read joins on the student id. The write commits the fee balance and the new receipt together. A failed commit leaves the old balance and writes no new receipt. Say the join and the commit. The bytes only check the sum.

The document uses the student id as the key and holds the same 1200 bytes. The equal size is an assumption so you compare one read with a join. A concession note can be added without a new table. The separate ledger is a second key and sits outside this commit.

The wide row keeps 12 month cells on that id. May for this student is one cell. Every student who paid in May walks the row keys. Twelve is the months of one year in this lesson. It is a lesson width, and it is separate from a measured column count in a live database.

Try it yourself. If the lesson row size is 250 bytes and the screen still joins three rows, how many bytes do the rows add up to?

:::answer
750. 250 times 3 is 750. The document in this lesson would be set to the same 750 so you still compare one read with a join. The 12 month cells stay 12, because the width is the year, not the row size. At 200 bytes the three rows are 600. At 400 they are 1200.
:::

## Common mistakes

- Picking a document because the name sounds flexible, while the write needs one commit across two keys.
- Calling 1200 a measured size from a live database. It is 400 times 3, and 400 is an assumption.
- Naming three rows and forgetting the join that ties them to one student id.
- Using a wide row for a question that starts from the month instead of the student.
- Opening a new SQL table for a note that one field on the document would hold.

## Summary

- **SQL.** You use it when the fee screen joins rows and one transaction must cover the fee and the receipt.
- **1200 bytes.** Three rows at a lesson size of 400 bytes each add up to 1200. At 200 bytes the same three rows are 600.
- **Document.** One student key holds the slip at the same 1200 bytes, and a new field does not need a new table.
- **Wide row.** Twelve month cells sit on that same student key, and the path starts there.
- **Assumption.** Replace 400 and the sum changes. A row size of 250 bytes makes 750. The matching document size keeps the join visible.

The next chapter is the index: an extra structure that finds one of these rows faster, and the space and write time it costs.

## Practice

1. Why is the fee screen a SQL fit in this lesson?

:::answer
It reads the student, the fee head, and the receipt together, so the read is a join, and the fee update and the receipt insert commit together. Three rows at 400 bytes are 1200 bytes. The join and the commit are the reason. The byte count only keeps the sum honest. At 200 bytes the same three rows are 600.
:::

2. When is the wide row the wrong shape for a fee question?

:::answer
When the question does not start at the student key. Twelve month cells answer "show this student's year". They do not answer "every student who paid in May" unless you walk the row keys. That second question wants SQL, where the month can be a join or a later index. The 12 stays 12 when the row size changes to 250 or to 400.
:::

## Interview Q&A

:::qa
When do you choose SQL for the fee desk?
---
You choose SQL when the read is a join and the write is one transaction across rows. The fee screen joins the student, the fee head, and the receipt. At 400 bytes a row, that is 1200 bytes plus the join. The fee update and the receipt insert commit together. If the commit fails, the old balance stays and no new receipt appears. If you cannot name the join and the commit, you do not yet have this reason.
:::

:::qa
What does 1200 bytes mean in this lesson?
---
It is 400 times 3. The 400 is a lesson row size, an assumption you can replace. It is a lesson size, separate from a vendor page size and separate from a measured table. At 200 bytes the same three rows are 600. At 250 bytes they are 750. Say the inputs before the product. The document is set to the same 1200 bytes so the comparison stays on the join.
:::

:::qa
When do you choose a document or a wide row?
---
You choose them when the access path is one key. The document holds the slip under the student id, so the read does not join, and a concession note can appear without a new table. The wide row holds 12 month cells on that same id, and the year opens from the student. Both lose when a second key must commit with the first. The wide row also loses when the question starts from the month, such as every student who paid in May.
:::

:::qa
Why is the document also 1200 bytes?
---
So the lesson does not invent a size victory. The document is set to the same 1200 bytes as the three SQL rows of 400 bytes each. The difference you can claim is one read against a join, and a flexible field against a new table. If a real slip repeated the student name on every fee, the document could be larger. That case sits outside this assumption. At 250 bytes the matching document would be 750, and at 200 bytes it would be 600.
:::
