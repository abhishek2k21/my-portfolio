---
title: "Keys and constraints"
slug: keys-constraints
section: sql
description: "A primary key identifies one row. A foreign key points at a row in another table."
tags: ["sql","primary-key","foreign-key","constraint"]
code: none
---

## Why it matters

A sale referencing a dish that does not exist is a broken record, and a second dish reusing `id` 1 is just as broken because you can no longer tell which row `1` actually refers to. Constraints are the rules the database engine enforces on every write to prevent this kind of corruption. In a real-world job, a `sale` row stores a `dish_id` and the database rejects the write if that dish is missing; in interviews, you are routinely asked which key identifies a row versus which key merely points to a row in another table.

## Definition

A primary key uniquely identifies each row in a table. In `dish`, `id` is the primary key: `id` 1 belongs to `dosa`, and no other row can reuse `1`. A primary key is always unique and never null, where `NOT NULL` is the rule requiring a cell to hold a value—for example, `name TEXT NOT NULL` ensures every dish has a name, and `qty INTEGER NOT NULL` ensures every sale has a quantity.

A foreign key points to a primary key in another table. Declaring `sale.dish_id REFERENCES dish(id)` means the number in `dish_id` must already exist as an `id` in `dish`—the sale points at the dish, not the other way around. `UNIQUE` is a close cousin of the primary key that also forbids duplicate values, and while a table can have multiple `UNIQUE` constraints, it can still have only one primary key.

The build runner executes SQLite with foreign keys enabled. An insert with `dish_id` 9 would fail because no dish has `id` 9, and since a failed statement stops the build, this script omits the failing insert and only runs the valid row. Postgres and MySQL InnoDB both enforce foreign keys by default (unlike legacy MyISAM storage), while SQLite leaves them off unless the connection explicitly enables them with `PRAGMA foreign_keys = ON`, which this runner does.

Deleting `dosa` while a sale still points to it is also rejected when foreign keys are enforced. Rather than deleting, this script inserts `dosa`, records one sale for dish `1` with quantity `2`, and joins both tables so you can see the linked pair.

## Example

Brute force is memorising the printed rows, the better step writes the input table first, and the optimal step is the query the build runs, with the output table under it.

dish has a primary key. sale.dish_id is a foreign key. The sale points at dosa.

| sale.id | dish.name | qty |
| --- | --- | --- |
| 1 | dosa | 2 |

```sql
CREATE TABLE dish (id INTEGER PRIMARY KEY, name TEXT NOT NULL);
CREATE TABLE sale (id INTEGER PRIMARY KEY, dish_id INTEGER NOT NULL REFERENCES dish(id), qty INTEGER NOT NULL);
INSERT INTO dish VALUES (1, 'dosa');
INSERT INTO sale VALUES (1, 1, 2);
SELECT sale.id, dish.name, sale.qty FROM sale JOIN dish ON dish.id = sale.dish_id;
```

**Expected output**

```output
id|name|qty
1|dosa|2
```

Read the two CREATE statements before the inserts. dish.id is INTEGER PRIMARY KEY, so it identifies one dish. sale.id is its own primary key, so it identifies one sale. sale.dish_id is INTEGER NOT NULL and REFERENCES dish(id). The NOT NULL means the sale must name a dish. The REFERENCES means that name must already exist. INSERT INTO dish writes dosa as id 1. INSERT INTO sale writes sale 1 with dish_id 1 and qty 2. That dish_id matches, so the insert succeeds.

The SELECT joins sale to dish on the key. The output is one line, 1|dosa|2. The 1 is sale.id, not a second copy of the dish id. The name dosa comes from dish. The 2 is the quantity. There is no second line, because there is one sale and one dish.

If the sale insert used dish_id 9, SQLite would reject it on this runner, and Postgres would reject it, and MySQL InnoDB would reject it. You would see an error instead of a pipe table. The chapter does not print that error, because the build treats a failed statement as a broken script. Remember the rule from the successful row: the foreign key value is a primary key that is already there.

## Dry run

Start empty. Insert dish id 1, name dosa. The primary key 1 now identifies that row. Insert sale id 1, dish_id 1, qty 2. The foreign key looks up dish id 1, finds dosa, and allows the insert. Join sale to dish where the ids match. Print id|name|qty and then 1|dosa|2. A second dish insert with id 1 would fail on the primary key, before any sale is involved. A sale insert with dish_id 9 would fail on the foreign key, because 9 identifies no row. Neither failure is in the fence. The fence is the one pair that passed both keys.

## Common mistakes

- Calling the foreign key the thing that identifies the dish. dish.id identifies the dish. sale.dish_id only points at it.
- Expecting the script to print the rejected insert. The runner stops on the error, so the shown script inserts a valid dish_id.
- Assuming every SQLite connection checks foreign keys. The default is off. This build turns them on. Postgres checks them without that extra switch. MySQL InnoDB checks them. MyISAM did not.
- Leaving dish_id nullable and then being surprised by a sale with no dish. This column is NOT NULL, so the sale must name one.
- Using the same id number as if sale.id and dish.id were one key. Each table has its own primary key. They match here only because dish_id copied dish.id.

## Summary

- **Primary key.** It identifies one row. dish id 1 is dosa, and a second row cannot use 1.
- **Foreign key.** sale.dish_id points at dish.id. The sale points at the dish. The dish does not point at itself.
- **Passed row.** The insert of dish_id 1 succeeds, and the join prints 1|dosa|2.
- **Rejected row.** dish_id 9 would fail on this runner. The script does not include that failure, because a failed statement stops the build.
- **Engines.** Postgres and MySQL InnoDB enforce the foreign key. SQLite enforces it here because the runner turns foreign keys on.

The next chapter is the extra structure that makes a lookup of id 2 faster, and the plan that shows the jump.

## Practice

1. Which column identifies the dish, and which column only points at it?

:::answer
dish.id is the primary key, so it identifies dosa. sale.dish_id is the foreign key. It stores 1, which is dosa's id. sale.id identifies the sale, and that 1 in the output is the sale id.
:::

2. Why does the sale insert succeed?

:::answer
dish_id is 1, and dish already has id 1. REFERENCES dish(id) finds that row. NOT NULL is also satisfied. The join then prints 1|dosa|2.
:::

3. What would dish_id 9 do on this runner?

:::answer
The runner has foreign keys on. No dish has id 9, so the insert fails. Postgres and MySQL InnoDB would also reject it. The script does not run that insert, because a failure stops the build.
:::

4. Why is a second dish with id 1 illegal even before the sale?

:::answer
The primary key identifies one row. id 1 is already dosa. Another row with id 1 fails the primary key. That check does not need a foreign key. It is the rule on dish itself.
:::

## Interview Q&A

:::qa
What is a primary key?
---
A primary key identifies one row. In dish, id is that key. The value 1 names dosa, it cannot be null, and a second row cannot use it. sale has its own primary key, also named id, which identifies the sale rather than the dish.
:::

:::qa
What is a foreign key?
---
A foreign key points at a primary key in another table. sale.dish_id REFERENCES dish(id), so every sale must store a dish id that already exists. The sale points at the dish. The dish does not point at the sale. A primary key is not itself a foreign key.
:::

:::qa
Why does the output show one row, 1|dosa|2?
---
The script inserts dosa as dish 1, then one sale with dish_id 1 and qty 2. The join matches those keys. The printed 1 is sale.id. dosa is the dish name. 2 is the quantity. There is no second sale, so there is no second line.
:::

:::qa
Why is the failing insert not in the script?
---
The build runs each statement and treats an error as a broken chapter. Inserting dish_id 9 would fail, because foreign keys are on and no dish has id 9. The script shows the insert that passes, and you remember the rejection as the rule, not as a printed pipe table.
:::

:::qa
Where do MySQL, Postgres, and SQLite disagree on foreign keys?
---
Postgres enforces REFERENCES. MySQL enforces it on InnoDB and did not enforce it on old MyISAM tables. SQLite accepts the REFERENCES syntax and ignores it until the connection runs PRAGMA foreign_keys = ON. This build runs that pragma, so a bad dish_id fails here the way it fails on Postgres.
:::

:::qa
How is UNIQUE different from a primary key?
---
UNIQUE also refuses repeated values. A table can have several UNIQUE constraints, and a UNIQUE column may allow a single NULL, depending on the engine. A primary key identifies the row, it is NOT NULL, and there is one of them. This dish table uses the primary key on id and does not add a separate UNIQUE.
:::

## Problems

Read these next. They are the official pages for primary keys, foreign keys, and NOT NULL.

1. [PostgreSQL constraints](https://www.postgresql.org/docs/current/ddl-constraints.html)
2. [PostgreSQL CREATE TABLE](https://www.postgresql.org/docs/current/sql-createtable.html)
3. [PostgreSQL foreign keys](https://www.postgresql.org/docs/current/ddl-constraints.html#DDL-CONSTRAINTS-FK)
4. [MySQL foreign keys](https://dev.mysql.com/doc/refman/8.4/en/create-table-foreign-keys.html)
5. [MySQL CREATE TABLE](https://dev.mysql.com/doc/refman/8.4/en/create-table.html)
6. [SQLite foreign keys](https://www.sqlite.org/foreignkeys.html)
7. [SQLite CREATE TABLE](https://www.sqlite.org/lang_createtable.html)
