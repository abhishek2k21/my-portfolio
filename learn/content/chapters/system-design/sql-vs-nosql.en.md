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

A fee screen breaks down when the underlying facts are stored in the wrong shape. In an interview, if you choose SQL, the interviewer wants to hear about joins and transactions; if you choose a document or wide-row store, they want to hear about single-key access. In a real application, a fee screen typically displays a student, a fee head, and a receipt together. Under this lesson's model, each SQL row is 400 bytes, so reading three rows totals 1,200 bytes, whereas a document keyed by student ID reads that same slip in a single lookup. Those sizes are lesson assumptions used to compare access patterns, not measurements from any production database.

## Definition

**SQL** stores structured facts in relational tables and can join them inside a single atomic transaction. A **document store** keeps an entire nested record under one key, while a **wide-row store** organizes many columns (cells) under a single row key. Choose SQL when a screen requires joining multiple entities or committing updates across more than one row together; choose a document or wide-row store when every read and write enters through that single key.

In this lesson's example, one SQL row is 400 bytes, so three joined rows total 1,200 bytes. The matching document for the same slip is also set to 1,200 bytes so that equal payload sizes keep the comparison focused squarely on the join versus single-key read.

## How it works

### Joins and a transaction

The fee screen needs three pieces of data: who the student is, which fee head is due, and which receipt was issued. In SQL, those live in three separate rows joined on `student_id`. At 400 bytes per row, the total payload is `400 + 400 + 400 = 1200` bytes. You accept the cost of that join because the receipt must only appear when the fee balance updates alongside it—one transaction commits both the fee update and the receipt insert together, and if the commit fails, both roll back cleanly. That transactional guarantee is the main reason to start with SQL.

If the assumed row size were 200 bytes, those three rows would total 600 bytes instead of 1,200. Always state the per-row assumption (400 bytes) before stating the 1,200-byte total so the math stays clear when the inputs change. Note that 1,200 bytes is simply the sum of the three lesson rows, separate from any database vendor's internal page size.

### One key

A document store packs the student, fee head, and receipt into a single document keyed by `student_id`, so fetching the slip is a single-key read with no join. Because this lesson sets the document size to the same 1,200 bytes, the difference is purely the data shape: you can even add a concession note to the document without creating a new table. However, if a payment must also update a separate ledger record, that spans two keys—and this lesson's document model does not give you a single atomic commit across both keys. Whenever that multi-key commit is required, stay with SQL.

A wide-row store uses `student_id` as the row key and stores each month as an individual cell—12 month cells in this lesson. Opening one key immediately gives you the entire year for that student. However, a query that starts from a month rather than a student (such as "every student who paid in May") has to scan across all row keys. That kind of query belongs in SQL, where the month column can be indexed or joined. The deciding test is whether every access path enters through that one primary key.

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
