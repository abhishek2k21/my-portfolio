---
title: "Normalization"
slug: normalization
section: sql
description: "Normalization means one fact lives in one place. The dosa price 120 lives once, on the dish."
tags: ["sql","normalization","3nf"]
code: none
---

## Why it matters

The dosa price is 120. The menu stores that 120 on two rows, once for Bengaluru and once for Chennai. You change one row and forget the other. The menu then lies. Normalization removes that repeat. Where you'll see this in a real job: a price, a fee, or an address gets written in two places, and two reports show two numbers. An interviewer asks which column a fact depends on.

## Definition

Normalization means one fact lives in one place. The fact here is that dosa costs 120. The city is a different fact: this dish is served in this city. When both facts sit on one row, the price repeats with every city.

The first table has three rows. Dosa in Bengaluru at 120. Dosa in Chennai at 120. Idli in Chennai at 40. Each cell holds one value. That is the plain rule of first normal form. The cells are fine. The 120 is written in two places.

Take the key as (dish, city). The price depends on the dish. A different city does not change the price. Only part of the key decides the price. That is a partial dependency. Second normal form says: a fact that does not depend on the whole key moves to its own table.

The practical point of third normal form is the same idea one step further. A fact that depends on the dish, and does not depend on the city, lives with the dish. The price lives once on the dish table. The city lives in a second table and points at the dish id.

The second shape is this. In dish, dosa is id 1 at 120, and idli is id 2 at 40. served has three lines: 1 Bengaluru, 1 Chennai, 2 Chennai. The join rebuilds the three lines of the first table. The output matches. There is one place to edit.

One more picture, with no extra grid. A student, a department, and the head of that department. The head depends on the department. The head does not depend on the student. Write the head on every student row, and one new head means many rows to touch. Keep the head on the department row. The student keeps only the department id. That is a transitive dependency. Third normal form breaks it.

MySQL and Postgres do not normalize for you. You choose the tables. The engine runs the join. It does not tell you that a repeated 120 is wrong.

A foreign key ties served.dish_id to dish.id. Postgres enforces that reference. MySQL InnoDB enforces it too. SQLite accepts the REFERENCES clause and enforces it when the foreign_keys pragma is on. The ids in this script are valid, so all three print the same three lines. Insert a bad id, and Postgres and MySQL InnoDB raise an error. With the SQLite pragma off, that row is accepted.

When do you store a price in two places? After you have measured a join, and the report misses its time without the copy. Until then, one fact lives in one place. A copy goes stale. A join reads the current row.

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
