---
title: "Normalization"
slug: normalization
section: sql
description: "Normalization means one fact lives in one place. The dosa price 120 lives once, on the dish."
tags: ["sql","normalization","3nf"]
code: none
---

## Why it matters

Suppose `dosa` costs 120 rupees, and your menu table stores that `120` on two separate rows—once for Bengaluru and once for Chennai. If you update one row and forget the other, your menu now contradicts itself. Normalization eliminates that kind of duplication. In a real-world job, a price, fee, or address gets duplicated across tables, causing two different reports to show two different numbers; in interviews, you will be asked which column a given fact actually depends on.

## Definition

Normalization means storing each fact in exactly one place. Here, the fact that `dosa` costs `120` is separate from the fact that `dosa` is served in a particular city. When both facts live on the same row, the price gets repeated for every city where the dish is sold.

In the first table, there are three rows: `dosa` in Bengaluru at `120`, `dosa` in Chennai at `120`, and `idli` in Chennai at `40`. Every cell holds a single value, which satisfies the basic rule of First Normal Form (1NF). The cells themselves are fine—the problem is that `120` is written in two places.

If we treat `(dish, city)` as the composite key, notice that the price depends only on `dish`; changing the city does not change the price. Because the price depends on only part of the key, that is a **partial dependency**. Second Normal Form (2NF) says that any fact not depending on the entire key should move to its own table.

Third Normal Form (3NF) carries that same idea one step further: any fact that depends on the dish rather than the city belongs with the dish. So the price lives once in the `dish` table, while each city lives in a second table and points back to `dish.id`.

In the normalized design, `dish` holds `dosa` (`id` 1, price `120`) and `idli` (`id` 2, price `40`), while `served` holds three rows: `(1, 'Bengaluru')`, `(1, 'Chennai')`, and `(2, 'Chennai')`. Joining them rebuilds the exact same three-row output, except now there is only one place to edit a price.

To picture 3NF without another table, think of a student, a department, and the department head. The head depends on the department, not on the student. If you write the head's name on every student row, changing one department head forces you to update dozens of student rows. Keeping the head on the department row while the student stores only `department_id` eliminates that **transitive dependency**, which is exactly what 3NF breaks.

MySQL and Postgres do not normalize tables for you—you choose the schema, and the engine simply runs the join without warning you that repeating `120` is a design flaw. A foreign key links `served.dish_id` to `dish.id`, which Postgres and MySQL InnoDB enforce automatically, while SQLite accepts the `REFERENCES` syntax and enforces it only when `PRAGMA foreign_keys = ON` is enabled. Since all IDs in this script are valid, all three engines return the same three lines; if you insert an invalid ID, Postgres and MySQL InnoDB raise an error, whereas SQLite accepts it unless the pragma is on.

When should you intentionally store a price in two places? Only after you have measured a join in production and proven that a report misses its latency target without a denormalized copy. Until then, keep one fact in one place—copies go stale, while a join always reads the live row.

## Example

Brute force memorizes the three lines and keeps the two 120 cells in step by hand. The better step notices that 120 is written twice, and still copies both rows carefully. The optimal step stores the price once on the dish, stores the city in the other table, and rebuilds the three lines with a join. The build runs that second script.

The first menu stores the price beside each city.

| dish | city | price |
| --- | --- | --- |
| dosa | Bengaluru | 120 |
| dosa | Chennai | 120 |
| idli | Chennai | 40 |

```sql
CREATE TABLE menu (dish TEXT NOT NULL, city TEXT NOT NULL, price INTEGER NOT NULL);
INSERT INTO menu VALUES ('dosa', 'Bengaluru', 120), ('dosa', 'Chennai', 120), ('idli', 'Chennai', 40);
SELECT dish, city, price FROM menu ORDER BY dish, city;
```

**Expected output**

```output
dish|city|price
dosa|Bengaluru|120
dosa|Chennai|120
idli|Chennai|40
```

This output is the input, with an order. The query only sorts. The dosa price 120 sits on two lines. Change the Bengaluru line and leave the Chennai line, and the two cities disagree. The table does not catch that gap, because each row holds its own price.

After the split, the price lives on the dish. The city list only points at the dish id.

| name | city | price |
| --- | --- | --- |
| dosa | Bengaluru | 120 |
| dosa | Chennai | 120 |
| idli | Chennai | 40 |

```sql
CREATE TABLE dish (id INTEGER PRIMARY KEY, name TEXT NOT NULL, price INTEGER NOT NULL);
CREATE TABLE served (dish_id INTEGER NOT NULL REFERENCES dish(id), city TEXT NOT NULL);
INSERT INTO dish VALUES (1, 'dosa', 120), (2, 'idli', 40);
INSERT INTO served VALUES (1, 'Bengaluru'), (1, 'Chennai'), (2, 'Chennai');
SELECT dish.name, served.city, dish.price FROM dish JOIN served ON served.dish_id = dish.id ORDER BY dish.name, served.city;
```

**Expected output**

```output
name|city|price
dosa|Bengaluru|120
dosa|Chennai|120
idli|Chennai|40
```

dish has two rows. served has three rows. The JOIN builds a row when served.dish_id equals dish.id. Dosa is id 1, so Bengaluru and Chennai both take 120. Idli is id 2, so Chennai takes 40. ORDER BY name, then city. The output matches the first script: dosa Bengaluru, dosa Chennai, idli Chennai.

The 120 is now one cell. Set it to 130. Both cities show 130 on the next join. There is no second copy to update. That is the work of this chapter.

The build gives each script a new database. The second script does not see the first table. It creates dish and served itself.

## Dry run

The first table's rows are dosa Bengaluru 120, dosa Chennai 120, and idli Chennai 40. The price column repeats with the dish. Change the Bengaluru 120 to 130 and leave the Chennai 120. One dish now has two prices. The menu lies.

In the second shape, dish id 1 holds 120 once. served stores only the city. The join matches id 1 to Bengaluru and attaches 120. It matches id 1 to Chennai and attaches the same 120. It matches id 2 to Chennai and attaches 40. The three lines come back. Changing 120 to 130 is one UPDATE, on dish id 1.

MySQL and Postgres do not do this split for you. You choose the tables. A foreign key can reject a bad dish id. On SQLite that rejection runs when the pragma is on.

## Common mistakes

- Leaving the price on every city row. One UPDATE skips a city, and the menu states two prices.
- Treating the join as a second stored copy. The join builds the lines at read time. It does not store the dish price again.
- Waiting for the engine to normalize. MySQL and Postgres run the tables you designed.
- Seeing REFERENCES in SQLite and assuming a bad id always stops. With the pragma off, the reference is only text in the schema.

## Summary

- Normalization means one fact lives in one place. The dosa price lives once, on the dish.
- The first table repeats 120 for two cities. Change one row, and the other row stays old.
- Second normal form breaks a partial dependency. The price does not depend on the whole (dish, city) key.
- Third normal form keeps a dish fact with the dish. The join rebuilds the three lines.
- Postgres and MySQL InnoDB enforce a foreign key. SQLite enforces it when the pragma is on.

The next chapter is views and procedures. A SELECT gets a name there.

## Practice

1. How many times does the first table write the dosa price 120?

:::answer
Twice. Once with Bengaluru, and once with Chennai. The idli price 40 appears once, because idli is served in one city.
:::

2. Set the price of dish id 1 to 130. What do Bengaluru and Chennai show on the join?

:::answer
Both cities show 130. The price is one cell on the dish. served only points at id 1. It does not keep its own price.
:::

3. With a key of (dish, city), why does the price break second normal form?

:::answer
The price depends only on the dish. A different city does not change it. The fact sits on part of the key. The whole key is dish plus city. The price moves to the dish table.
:::

4. Where do SQLite and Postgres differ on the foreign key?

:::answer
Postgres enforces REFERENCES. MySQL InnoDB does too. SQLite stores the clause and enforces it when the foreign_keys pragma is on. The ids in this script are valid, so the output matches on all three.
:::

## Interview Q&A

:::qa
What does normalization mean, in one line?
---
Normalization means one fact lives in one place. The dosa price 120 lives once on the dish. The city lives in another table and points at the dish id. The join rebuilds the three lines of the report.
:::

:::qa
What does the report say when 120 sits on two rows?
---
One row's 120 changes and the other stays old. Bengaluru says 130 and Chennai says 120. They are the same dish. The table does not catch the gap, because each row holds its own price.
:::

:::qa
What do 2NF and 3NF say about this menu?
---
With a key of (dish, city), the price depends only on the dish. That is a partial dependency, and second normal form moves it to its own table. Third normal form says a dish fact lives with the dish, away from the city. The department head is the same shape: the head lives on the department, away from every student row.
:::

:::qa
Why is the join not a stale copy?
---
The join runs at read time. It takes the dish's current price and attaches the city. Change the price, and the next join shows the new number. There is no second stored price left to update.
:::

:::qa
What do MySQL and Postgres refuse to do here?
---
They do not normalize for you. You choose the tables. Both enforce a foreign key when the engine is InnoDB or Postgres. SQLite enforces REFERENCES when the pragma is on. The split in this lesson is your work.
:::

:::qa
What is the transitive dependency in this chapter?
---
Write the department head on the student row, and the head depends on the department, away from the student. One new head means many student rows to touch. Keep the head on the department row. The student keeps only the department id.
:::

## Problems

These pages cover tables, keys, and foreign keys. You make the normalization choice on top of those rules. MySQL and Postgres enforce them differently. The SQLite page explains the pragma.

1. [PostgreSQL tables](https://www.postgresql.org/docs/current/ddl-basics.html)
2. [PostgreSQL constraints](https://www.postgresql.org/docs/current/ddl-constraints.html)
3. [PostgreSQL foreign keys](https://www.postgresql.org/docs/current/tutorial-fk.html)
4. [MySQL CREATE TABLE](https://dev.mysql.com/doc/refman/8.4/en/create-table.html)
5. [MySQL foreign keys](https://dev.mysql.com/doc/refman/8.4/en/create-table-foreign-keys.html)
6. [SQLite foreign keys](https://www.sqlite.org/foreignkeys.html)
7. [SQLite CREATE TABLE](https://www.sqlite.org/lang_createtable.html)
