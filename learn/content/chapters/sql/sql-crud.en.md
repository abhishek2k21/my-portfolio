---
title: "SQL CRUD"
slug: sql-crud
section: sql
description: "INSERT adds a row, UPDATE changes one, and DELETE removes one."
tags: ["sql","insert","update","delete"]
code: none
---

## Why it matters

A table that never changes is just a static list you read once. In practice, you constantly add new dishes, update prices, and remove dishes that are no longer served—using `INSERT`, `UPDATE`, and `DELETE`, with `SELECT` to verify what changed. In a real-world job, when a counter updates `idli` from 40 rupees to 50, the very next read must return 50 instead of the stale 40; in interviews, you are often asked what happens when you forget a `WHERE` clause before you are even asked about joins.

## Definition

CRUD stands for the four basic operations on a table's rows: **Create** adds a row (`INSERT`), **Read** returns rows (`SELECT`), **Update** modifies columns in matching rows (`UPDATE`), and **Delete** removes matching rows (`DELETE`).

Both scripts in this chapter start from the same menu: `id` 1 is `dosa` at `120`, and `id` 2 is `idli` at `40`. The first script updates only `idli`, while the second deletes only `idli`. Because the build runs each script against a fresh SQLite database, the delete script starts from `40` again rather than from the updated `50`.

The `WHERE` clause picks which rows to touch—for example, `WHERE id = 2` targets only the row whose primary key is `2`. Leaving out `WHERE` on an `UPDATE` modifies every row in the table, and leaving it out on a `DELETE` wipes out every row. Inside `WHERE`, `=` is a comparison operator, whereas the assignment itself uses `SET`: `SET price = 50` writes `50` into the `price` column of each matched row.

Postgres and SQLite both support adding `RETURNING` to `INSERT`, `UPDATE`, or `DELETE` so the modified row comes back in the same statement, whereas MySQL does not. To keep the examples portable across MySQL, Postgres, and SQLite, these scripts avoid `RETURNING` and run a `SELECT` right after the write instead.

As always, the primary key still uniquely identifies each row: inserting `id` 1 a second time fails because `dosa` already owns `1`. `UPDATE` modifies existing rows without adding new ones, and `DELETE` removes the row completely rather than leaving it behind with an empty price.

## Example

Brute force is memorising the printed rows, the better step writes the input table first, and the optimal step is the query the build runs, with the output table under it.

Start from dosa at 120 and idli at 40. The update changes only idli.

| id | name | price |
| --- | --- | --- |
| 1 | dosa | 120 |
| 2 | idli | 40 |

```sql
CREATE TABLE dish (id INTEGER PRIMARY KEY, name TEXT NOT NULL, price INTEGER NOT NULL);
INSERT INTO dish (id, name, price) VALUES (1, 'dosa', 120), (2, 'idli', 40);
UPDATE dish SET price = 50 WHERE id = 2;
SELECT id, name, price FROM dish ORDER BY id;
```

**Expected output**

```output
id|name|price
1|dosa|120
2|idli|50
```

Read that script in order. CREATE makes an empty dish table. INSERT writes both rows. UPDATE sets price to 50 only where id is 2. dosa stays at 120 because its id is 1. The SELECT prints both rows in id order. The second line is 2|idli|50. The first line is still 1|dosa|120.

The same starting menu. DELETE removes id 2. The output table has only dosa.

| id | name | price |
| --- | --- | --- |
| 1 | dosa | 120 |
| 2 | idli | 40 |

```sql
CREATE TABLE dish (id INTEGER PRIMARY KEY, name TEXT NOT NULL, price INTEGER NOT NULL);
INSERT INTO dish (id, name, price) VALUES (1, 'dosa', 120), (2, 'idli', 40);
DELETE FROM dish WHERE id = 2;
SELECT id, name, price FROM dish ORDER BY id;
```

**Expected output**

```output
id|name|price
1|dosa|120
```

This second script is not a continuation. The build gives it an empty database, so INSERT runs again and idli is back at 40 before the DELETE. DELETE FROM dish WHERE id = 2 removes that one row. The SELECT then prints only 1|dosa|120. There is no second line, because the row is gone, not hidden.

UPDATE and DELETE print nothing by themselves. Only the SELECT prints. If the WHERE disappeared, the first output would show 50 on both rows, and the second output would have no rows at all. The printed tables match the scripts only because WHERE id = 2 is present.

## Dry run

First script. After INSERT the rows are dosa 120 and idli 40. UPDATE matches id 2 and writes price 50. id 1 is not a match, so dosa stays 120. The SELECT prints 1|dosa|120 and then 2|idli|50. Second script, new database. INSERT writes 120 and 40 again. DELETE matches id 2 and removes idli. The SELECT prints one line, 1|dosa|120. The price 50 from the first script is not in this database. If you expected idli at 50 in the second output, you joined two scripts that do not share rows.

## Common mistakes

- Reading the output before the input, and missing that idli starts at 40 in both grids.
- Treating the second script as a follow-up of the first. Each script has its own empty database.
- Dropping WHERE. The update would set every price to 50, and the delete would remove dosa too.
- Using SET in the WHERE, or using = as if it wrote the column. SET writes. WHERE = compares.
- Expecting MySQL to return the new row from INSERT the way Postgres RETURNING does. This chapter uses a later SELECT because that works on all three.

## Summary

- **Four jobs.** INSERT adds a row, SELECT reads rows, UPDATE changes matched columns, and DELETE removes matched rows.
- **One row.** WHERE id = 2 names idli. dosa stays in the update and stays after the delete.
- **Fresh script.** The delete starts from idli at 40 again, not from the updated 50.
- **WHERE.** A missing WHERE changes every row, or deletes every row.
- **RETURNING.** Postgres and SQLite can send the row back. MySQL cannot. The SELECT after the change is the shared proof.

The next chapter keeps some rows with WHERE and sorts the ones that remain.

## Practice

1. What is idli's price in the input, and what is it after the update?

:::answer
The input price is 40. UPDATE sets price to 50 where id is 2, so the first output prints 2|idli|50. dosa stays at 120 on the line above it.
:::

2. Why does the delete script not show idli at 50?

:::answer
Each script runs on a new database. The delete script inserts dosa at 120 and idli at 40 again, then removes id 2. The 50 from the first script is not in this database.
:::

3. What would a missing WHERE do to the update?

:::answer
UPDATE dish SET price = 50 with no WHERE sets every row to 50. dosa would become 50 too. The printed table would not match, because the script names id 2.
:::

4. Which engines accept RETURNING, and what does this chapter print instead?

:::answer
Postgres and SQLite accept RETURNING on the write. MySQL does not. These scripts print a SELECT after the change, and that result is valid on MySQL, Postgres, and SQLite.
:::

## Interview Q&A

:::qa
What is the difference between the input table and the output table?
---
The input is the rows the INSERT wrote before the change. Both inputs are dosa at 120 and idli at 40. The first output is the table after UPDATE, so idli is 50. The second output is the table after DELETE, so only dosa remains.
:::

:::qa
What does WHERE id = 2 protect?
---
It limits the write to the row whose primary key is 2. In the update, only idli's price changes. In the delete, only idli is removed. dosa has id 1, so both writes leave dosa at 120.
:::

:::qa
What happens if the WHERE is missing?
---
The update writes 50 into every price. The delete removes every row, including dosa. SQL does not guess that you meant one dish. You have to name the row. These scripts name it with WHERE id = 2.
:::

:::qa
Why is SET not the same sign as the comparison?
---
SET price = 50 assigns 50 to the column. The = inside WHERE id = 2 asks whether the id equals 2. If you swap those jobs, the statement is not the update this chapter runs. Comparison in SQL is =, and the write of a column is SET.
:::

:::qa
Where do MySQL and Postgres disagree on a write?
---
Postgres can add RETURNING and send the new or deleted row back from that statement. SQLite can too. MySQL cannot. Identifier case and LIKE still differ, and they are not what this output checks. The SELECT after the change is the result all three can print.
:::

:::qa
Does DELETE leave a row with a blank price?
---
No. DELETE removes the matching row. After WHERE id = 2, the table has one row, 1|dosa|120. An empty price would be NULL, and this output has no second line and no NULL. UPDATE is the statement that keeps the row and changes a column.
:::

## Problems

Read these next. They are the official pages for INSERT, UPDATE, DELETE, and the SELECT that prints the result.

1. [PostgreSQL INSERT](https://www.postgresql.org/docs/current/sql-insert.html)
2. [PostgreSQL UPDATE](https://www.postgresql.org/docs/current/sql-update.html)
3. [PostgreSQL DELETE](https://www.postgresql.org/docs/current/sql-delete.html)
4. [MySQL UPDATE](https://dev.mysql.com/doc/refman/8.4/en/update.html)
5. [MySQL DELETE](https://dev.mysql.com/doc/refman/8.4/en/delete.html)
6. [SQLite UPDATE](https://www.sqlite.org/lang_update.html)
7. [SQLite DELETE](https://www.sqlite.org/lang_delete.html)
