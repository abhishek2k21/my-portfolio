---
title: "Joins"
slug: joins
section: sql
description: "A join brings matching rows from two tables together."
tags: ["sql","join","inner","left"]
code: none
---

## Why it matters

Dishes live in one table and sales live in another, so answering any question about plates sold requires combining both. A join pairs up matching rows across two tables into a single result set. In a real-world job, each sale row only stores a `dish_id`, and the UI needs the dish name next to the quantity; in interviews, you will be asked why `dosa` appears twice in the output and why `idli`'s quantity is `NULL` instead of `0`.

## Definition

A join builds each output row by pairing a row from the left table with a row from the right table whenever a match condition holds—here, `sale.dish_id = dish.id`. `dish.id` is the primary key that identifies one dish, and `sale.dish_id` stores that same ID to point back to it.

`INNER JOIN` keeps a dish only when at least one sale points to it: a dish with two sales appears twice (once per sale), while a dish with no sales disappears completely. `LEFT JOIN` keeps every row from the left table; when no sale matches, the right-hand `sale` columns are filled with `NULL`, meaning the sale row was missing—not `0` and not an empty string.

`RIGHT JOIN` is the mirror image that keeps every row from the right table and fills unmatched left columns with `NULL` (you can always swap the table order and write `LEFT JOIN` instead). These scripts stick to `INNER JOIN` and `LEFT JOIN`, which Postgres, MySQL, and SQLite all support; Postgres also supports `FULL OUTER JOIN` to keep unmatched rows from both sides, whereas MySQL does not.

The `ON` clause defines the join condition and is required here—omitting `ON` is a syntax error, not an optional style choice. Note that `WHERE` runs *after* the join, so putting a filter on the right table inside `WHERE` can accidentally discard the `NULL` rows that a `LEFT JOIN` just preserved, turning it into an `INNER JOIN` in disguise. This script avoids that trap.

## Example

Brute force is memorising the printed rows, the better step writes the input table first, and the optimal step is the query the build runs, with the output table under it.

dosa has two sales. idli has none. INNER JOIN keeps only dosa.

| dish.id | dish.name | sale.qty |
| --- | --- | --- |
| 1 | dosa | 2 |
| 1 | dosa | 1 |

```sql
CREATE TABLE dish (id INTEGER PRIMARY KEY, name TEXT NOT NULL);
CREATE TABLE sale (id INTEGER PRIMARY KEY, dish_id INTEGER NOT NULL, qty INTEGER NOT NULL);
INSERT INTO dish VALUES (1, 'dosa'), (2, 'idli');
INSERT INTO sale VALUES (1, 1, 2), (2, 1, 1);
SELECT dish.name, sale.qty FROM dish INNER JOIN sale ON sale.dish_id = dish.id ORDER BY sale.id;
```

**Expected output**

```output
name|qty
dosa|2
dosa|1
```

The dish table has dosa as id 1 and idli as id 2. The sale table has two rows, and both use dish_id 1. The first sale has qty 2. The second has qty 1. INNER JOIN walks each sale to the dish whose id equals dish_id. Both sales find dosa. idli is never found, so idli is not in the output. ORDER BY sale.id prints the qty 2 line first and the qty 1 line second. dosa is repeated because one dish matched two sales. That repeat is the join working, not a duplicated insert of the dish.

The same dishes, and only one sale. LEFT JOIN keeps idli. qty is NULL.

| name | qty |
| --- | --- |
| dosa | 2 |
| idli | NULL |

```sql
CREATE TABLE dish (id INTEGER PRIMARY KEY, name TEXT NOT NULL);
CREATE TABLE sale (id INTEGER PRIMARY KEY, dish_id INTEGER NOT NULL, qty INTEGER NOT NULL);
INSERT INTO dish VALUES (1, 'dosa'), (2, 'idli');
INSERT INTO sale VALUES (1, 1, 2);
SELECT dish.name, sale.qty FROM dish LEFT JOIN sale ON sale.dish_id = dish.id ORDER BY dish.id;
```

**Expected output**

```output
name|qty
dosa|2
idli|NULL
```

This script is a new database. There is one sale, dish_id 1, qty 2. LEFT JOIN starts from dish, the left table. dosa finds that sale, so the first line is dosa|2. idli finds no sale, so the engine still emits idli and fills qty with NULL. The runner prints the word NULL. ORDER BY dish.id puts dosa before idli because 1 is before 2. If this were an INNER JOIN, the idli line would be gone.

## Dry run

First script. Dishes: dosa 1, idli 2. Sales: sale 1 points at dish 1 with qty 2, sale 2 points at dish 1 with qty 1. Inner match keeps both sales and drops idli. Print dosa|2, then dosa|1. Second script, new database. One sale points at dosa with qty 2. Left join starts at dosa, matches, prints dosa|2. It then starts at idli, finds no sale, and prints idli|NULL. The NULL is the missing sale, not a quantity of zero. Add the two output quantities and the NULL does not become 0. SUM skips NULL. This query does not sum. It prints the word.

## Common mistakes

- Expecting INNER JOIN to keep idli. No matching sale means no result row.
- Reading dosa|2 and dosa|1 as two dishes. The dish row exists once. Two sales repeated it.
- Replacing NULL with 0 in your head. The fence says NULL because the sale was missing.
- Putting a right-table test in WHERE after LEFT JOIN. The NULL row fails that test and the left-only dish disappears.
- Forgetting ON. These engines reject the join as a syntax error. They do not invent the match.

## Summary

- **Match.** A join brings rows together when sale.dish_id equals dish.id.
- **Inner.** Two sales of dosa make two lines. idli has no sale, so the inner join drops it.
- **Left.** Every dish stays. idli's qty is NULL, which means the sale was missing.
- **Repeat.** One dish with two sales is two result rows. The dish was not inserted twice.
- **Engines.** Postgres and MySQL both have INNER and LEFT. Postgres has FULL OUTER JOIN. MySQL does not. SQLite runs these two scripts.

The next chapter names an inner query with WITH, and the name lives only for that statement.

## Practice

1. Why does the first output contain dosa twice?

:::answer
Both sales use dish_id 1, which is dosa. INNER JOIN emits one result row per match. qty 2 and qty 1 are two sales, so dosa is printed twice. idli has no sale and is absent.
:::

2. Why is idli's qty NULL in the second output?

:::answer
LEFT JOIN keeps every dish. The only sale points at dosa. idli has no match, so the sale side is missing and the runner prints NULL. That is not the number 0.
:::

3. What does ON sale.dish_id = dish.id decide?

:::answer
It is the match. A sale joins the dish whose id equals dish_id. Without ON, the statement is a syntax error on these engines. The match is not optional style.
:::

4. Why does the second script not show the second sale from the first script?

:::answer
Each script runs on a new database. The second script inserts only one sale, qty 2 for dish 1. The sale with qty 1 belongs to the first script and is not in this database.
:::

## Interview Q&A

:::qa
What is a join?
---
A join brings matching rows from two tables together. The match in these scripts is sale.dish_id = dish.id. The result row holds the dish name and the sale quantity. Rows that do not match are kept or dropped according to the kind of join.
:::

:::qa
How is INNER JOIN different from LEFT JOIN on this menu?
---
INNER JOIN keeps dosa only, and it keeps dosa once per sale. idli disappears because no sale points at id 2. LEFT JOIN keeps idli as well and prints NULL for the missing quantity. The left table here is dish, so every dish survives the left join.
:::

:::qa
Why is NULL not the same as zero?
---
NULL means the right-hand row was not there. Zero would mean a sale whose quantity is 0. The second output prints the word NULL on idli's line. A later SUM would skip that NULL. It would not add a zero.
:::

:::qa
Where do MySQL and Postgres disagree on joins?
---
Both have INNER JOIN and LEFT JOIN, and both require ON for those forms. Postgres has FULL OUTER JOIN, which keeps unmatched rows from both tables. MySQL does not have FULL OUTER JOIN. These scripts use INNER and LEFT, and SQLite runs them. Do not describe a MySQL FULL OUTER JOIN as if the engine had one.
:::

:::qa
What does a WHERE on the right table do after a LEFT JOIN?
---
The left join first keeps the unmatched dish and fills the sale side with NULL. A WHERE test that requires a sale column to equal something then rejects that NULL. The unmatched dish disappears, and the result looks like an inner join. Filter the right table in the ON when you still want the left rows.
:::

:::qa
Why does ORDER BY change between the two scripts?
---
The first script orders by sale.id, so the sale with qty 2 comes before the sale with qty 1. The second script orders by dish.id, so dosa comes before idli. The sort is not part of the match. ON decides the pair. ORDER BY decides the print order of the pairs.
:::

## Problems

Read these next. They are the official pages for INNER JOIN, LEFT JOIN, and the match in ON.

1. [PostgreSQL joins](https://www.postgresql.org/docs/current/tutorial-join.html)
2. [PostgreSQL FROM](https://www.postgresql.org/docs/current/queries-table-expressions.html)
3. [PostgreSQL SELECT](https://www.postgresql.org/docs/current/sql-select.html)
4. [MySQL JOIN](https://dev.mysql.com/doc/refman/8.4/en/join.html)
5. [MySQL SELECT](https://dev.mysql.com/doc/refman/8.4/en/select.html)
6. [SQLite SELECT](https://www.sqlite.org/lang_select.html)
7. [SQLite JOIN](https://www.sqlite.org/lang_select.html#joins)
