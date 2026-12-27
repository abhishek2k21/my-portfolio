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

A **primary key** uniquely identifies every row in a table (`NOT NULL` + unique, and only one primary key per table). A **candidate key** is any column or set of columns that can uniquely identify each row (for example, both `id` and `code` if `code` is `NOT NULL UNIQUE`); one candidate key is chosen as the primary key. When two or more columns together form the primary key, it is called a **composite key** (such as `PRIMARY KEY (combo_id, dish_id)`). Note a SQLite legacy caveat: while standard SQL (PostgreSQL, MySQL) enforces `NOT NULL` on every primary key column, SQLite allows `NULL` in non-`INTEGER PRIMARY KEY` and composite primary keys unless `NOT NULL` or `WITHOUT ROWID` is added.

A **foreign key** points to a primary (or unique) key in another table (`sale.dish_id REFERENCES dish(id)`). What happens when a parent row is deleted is controlled by the **ON DELETE** action: `RESTRICT` / `NO ACTION` blocks the delete (in PostgreSQL, `RESTRICT` always checks immediately, whereas `NO ACTION` can be declared `DEFERRABLE` to defer the check until `COMMIT`), `CASCADE` deletes matching child rows too, and `SET NULL` sets the child's foreign key to `NULL`.

**UNIQUE** forbids duplicate non-null values, and in PostgreSQL, MySQL, and SQLite a `UNIQUE` column allows **multiple `NULL`s** (because `NULL != NULL` in SQL). **CHECK** enforces a boolean rule on column values (such as `CHECK (price > 0)`), and `NOT NULL` forbids missing values. Note that `NULL` passes a `CHECK` constraint unless `NOT NULL` is also added, because `CHECK` only rejects `FALSE`—not `UNKNOWN`.

**DDL Portability Note:** `id INTEGER PRIMARY KEY` auto-generates IDs only in **SQLite**; **PostgreSQL** requires `GENERATED ALWAYS AS IDENTITY` and **MySQL** requires `AUTO_INCREMENT`. SQLite also requires `PRAGMA foreign_keys = ON` per connection, whereas Postgres and MySQL InnoDB enforce foreign keys by default.

## Example

Below are 5-row `dish` and 5-row `sale` tables demonstrating `UNIQUE`, `CHECK`, and `ON DELETE CASCADE`:

| id | code | name | price |
| --- | --- | --- | --- |
| 1 | D01 | dosa | 120 |
| 2 | NULL | idli | 40 |
| 3 | NULL | vada | 50 |
| 4 | P01 | poha | 45 |
| 5 | R01 | paratha | 90 |

**Dialect: SQLite** (DDL setup + Query 1: `UNIQUE` column `code` allows multiple `NULL`s)

```sql
-- Dialect: SQLite (PostgreSQL: GENERATED ALWAYS AS IDENTITY, MySQL: AUTO_INCREMENT)
PRAGMA foreign_keys = ON;

CREATE TABLE dish (
  id INTEGER PRIMARY KEY,
  code TEXT UNIQUE,
  name TEXT NOT NULL,
  price INTEGER NOT NULL CHECK (price > 0)
);

CREATE TABLE sale (
  id INTEGER PRIMARY KEY,
  dish_id INTEGER NOT NULL REFERENCES dish(id) ON DELETE CASCADE,
  qty INTEGER NOT NULL CHECK (qty > 0)
);

INSERT INTO dish (id, code, name, price) VALUES
  (1, 'D01', 'dosa', 120),
  (2, NULL, 'idli', 40),
  (3, NULL, 'vada', 50),
  (4, 'P01', 'poha', 45),
  (5, 'R01', 'paratha', 90);

INSERT INTO sale (id, dish_id, qty) VALUES
  (1, 1, 2),
  (2, 2, 3),
  (3, 1, 1),
  (4, 4, 2),
  (5, 5, 1);

SELECT id, code, name, price FROM dish ORDER BY id;
```

**Expected output**

```output
id|code|name|price
1|D01|dosa|120
2|NULL|idli|40
3|NULL|vada|50
4|P01|poha|45
5|R01|paratha|90
```

Input `sale` rows:

| id | dish_id | qty |
| --- | --- | --- |
| 1 | 1 | 2 |
| 2 | 2 | 3 |
| 3 | 1 | 1 |
| 4 | 4 | 2 |
| 5 | 5 | 1 |

**Dialect: SQLite** (Query 2: join `sale` and `dish` on the foreign key to compute totals)

```sql
SELECT sale.id, dish.name, sale.qty, dish.price * sale.qty AS total
FROM sale
JOIN dish ON dish.id = sale.dish_id
ORDER BY sale.id;
```

**Expected output**

```output
id|name|qty|total
1|dosa|2|240
2|idli|3|120
3|dosa|1|120
4|poha|2|90
5|paratha|1|90
```

The `sale` table before the delete:

| id | dish_id | qty |
| --- | --- | --- |
| 1 | 1 | 2 |
| 2 | 2 | 3 |
| 3 | 1 | 1 |
| 4 | 4 | 2 |
| 5 | 5 | 1 |

**Dialect: SQLite** (Query 3: `ON DELETE CASCADE` — deleting `dish` 4 (`poha`) automatically deletes `sale` 4)

```sql
PRAGMA foreign_keys = ON;
DELETE FROM dish WHERE id = 4;
SELECT id, dish_id, qty FROM sale ORDER BY id;
```

**Expected output**

```output
id|dish_id|qty
1|1|2
2|2|3
3|1|1
5|5|1
```

Input rows for `combo_item`:

| combo_id | dish_id | qty |
| --- | --- | --- |
| 101 | 1 | 1 |
| 101 | 2 | 2 |
| 102 | 1 | 1 |
| 102 | 3 | 2 |
| 103 | 5 | 1 |

**Dialect: SQLite** (Query 4: Composite primary key `(combo_id, dish_id)` — prevents the same dish twice in one combo)

```sql
-- Dialect: SQLite (composite PK syntax is portable across SQLite, PostgreSQL, MySQL)
CREATE TABLE combo_item (
  combo_id INTEGER NOT NULL,
  dish_id INTEGER NOT NULL REFERENCES dish(id),
  qty INTEGER NOT NULL CHECK (qty > 0),
  PRIMARY KEY (combo_id, dish_id)
);

INSERT INTO combo_item VALUES
  (101, 1, 1),
  (101, 2, 2),
  (102, 1, 1),
  (102, 3, 2),
  (103, 5, 1);

SELECT combo_id, dish_id, qty FROM combo_item ORDER BY combo_id, dish_id;
```

**Expected output**

```output
combo_id|dish_id|qty
101|1|1
101|2|2
102|1|1
102|3|2
103|5|1
```

## Dry run

1. Query 1 shows both `idli` and `vada` inserted with `code = NULL` even though `code` is `UNIQUE`, because SQLite/Postgres/MySQL allow multiple `NULL`s in `UNIQUE` columns.
2. Query 2 matches `sale.dish_id` with `dish.id` and calculates `qty * price` for each of the 5 sales.
3. Query 3 deletes `dish` 4 (`poha`); because of `ON DELETE CASCADE`, `sale` 4 (`dish_id = 4`) is automatically deleted as well.
4. Query 4 allows `(101, 1)` and `(101, 2)` because each pair is unique, while inserting `(101, 1)` again would violate the composite primary key.

## Common mistakes

- Claiming a `UNIQUE` column allows only one `NULL`. PostgreSQL, MySQL, and SQLite all allow multiple `NULL`s in a `UNIQUE` column.
- Assuming SQLite enforces foreign keys by default; every connection must run `PRAGMA foreign_keys = ON`.
- Assuming `id INTEGER PRIMARY KEY` auto-increments in Postgres or MySQL (Postgres uses `GENERATED ... AS IDENTITY`, MySQL uses `AUTO_INCREMENT`).
- Adding a foreign key without choosing an `ON DELETE` action—default `RESTRICT`/`NO ACTION` rejects parent deletes when child rows exist.
- Misunderstanding composite keys: `(101, 1)` and `(102, 1)` are distinct pairs, whereas `(101, 1)` cannot appear twice.

## Summary

- **Primary, Candidate, Composite Keys.** A primary key identifies each row (`NOT NULL` + unique); candidate keys are all valid unique identifiers; a composite key spans multiple columns.
- **Foreign Key & ON DELETE.** A foreign key points to a parent row; `ON DELETE CASCADE`, `RESTRICT`, or `SET NULL` defines what happens when the parent is deleted.
- **UNIQUE & NULL.** PostgreSQL, MySQL, and SQLite allow multiple `NULL`s in a `UNIQUE` column.
- **CHECK & NOT NULL.** `CHECK (price > 0)` rejects invalid values (`FALSE`), while `NULL` (`UNKNOWN`) passes `CHECK` unless `NOT NULL` is also added.
- **DDL Portability.** `id INTEGER PRIMARY KEY` auto-increments only in SQLite; SQLite also needs `PRAGMA foreign_keys = ON`.

## Practice

1. If `dish` has `code TEXT UNIQUE` and you insert two rows with `code = NULL`, what happens in PostgreSQL, MySQL, and SQLite?

:::answer
The inserts succeed in all three engines (PostgreSQL, MySQL, and SQLite) because `NULL` is never equal to `NULL` in SQL—so a `UNIQUE` column allows multiple `NULL`s.
:::

2. What is the difference between `ON DELETE CASCADE` and `ON DELETE RESTRICT`?

:::answer
`ON DELETE RESTRICT` (or `NO ACTION`) blocks deleting a parent row if any child row references it. `ON DELETE CASCADE` automatically deletes all referencing child rows when the parent row is deleted.
:::

3. What does `PRIMARY KEY (combo_id, dish_id)` enforce in `combo_item`?

:::answer
It defines a composite primary key: `combo_id` can repeat and `dish_id` can repeat, but the pair `(combo_id, dish_id)` must be unique and neither column can be `NULL`.
:::

## Interview Q&A

:::qa
Can a `UNIQUE` column contain more than one `NULL`?
---
Yes. In PostgreSQL (by default), MySQL, and SQLite, a `UNIQUE` column allows multiple `NULL`s because `NULL != NULL` in SQL. A `PRIMARY KEY`, by contrast, rejects `NULL` in standard SQL (PostgreSQL, MySQL)—though in SQLite, only `INTEGER PRIMARY KEY`, `WITHOUT ROWID`, or explicit `NOT NULL` columns reject `NULL`.
:::

:::qa
What is the difference between a candidate key, a primary key, and a composite key?
---
A candidate key is any column or set of columns that can uniquely identify every row. The one chosen as the table's main identifier is the primary key. When a key combines two or more columns (such as `(combo_id, dish_id)`), it is a composite key.
:::

:::qa
What `ON DELETE` actions can a foreign key use?
---
The main actions are `RESTRICT` / `NO ACTION` (both block parent delete if children exist; in PostgreSQL, `NO ACTION` can be `DEFERRABLE` to check at `COMMIT`, whereas `RESTRICT` always checks immediately), `CASCADE` (deletes child rows when the parent is deleted), and `SET NULL` (sets the child foreign key to `NULL`).
:::

:::qa
What does a `CHECK` constraint do?
---
A `CHECK` constraint validates a boolean condition on every write, such as `CHECK (price > 0)` or `CHECK (qty > 0)`. If the condition evaluates to `FALSE`, the `INSERT` or `UPDATE` is rejected; however, `NULL` evaluates to `UNKNOWN` and passes `CHECK` unless `NOT NULL` is also specified.
:::

:::qa
Why are foreign keys disabled by default in SQLite?
---
For backward compatibility, SQLite defaults `PRAGMA foreign_keys` to `OFF`. Each connection must run `PRAGMA foreign_keys = ON;` to enforce foreign key checks and `ON DELETE` actions, whereas PostgreSQL and MySQL InnoDB enforce them automatically by default.
:::

### Say this in the interview:

- "PostgreSQL, MySQL, and SQLite all allow multiple `NULL`s in a `UNIQUE` column, whereas a `PRIMARY KEY` can never be `NULL`."
- "A composite key enforces uniqueness across a combination of columns, and `ON DELETE CASCADE`/`RESTRICT`/`SET NULL` controls child behavior on parent deletes."

## Problems

Read these next. They are the official pages for primary keys, foreign keys, and NOT NULL.

1. [PostgreSQL constraints](https://www.postgresql.org/docs/current/ddl-constraints.html)
2. [PostgreSQL CREATE TABLE](https://www.postgresql.org/docs/current/sql-createtable.html)
3. [PostgreSQL foreign keys](https://www.postgresql.org/docs/current/ddl-constraints.html#DDL-CONSTRAINTS-FK)
4. [MySQL foreign keys](https://dev.mysql.com/doc/refman/8.4/en/create-table-foreign-keys.html)
5. [MySQL CREATE TABLE](https://dev.mysql.com/doc/refman/8.4/en/create-table.html)
6. [SQLite foreign keys](https://www.sqlite.org/foreignkeys.html)
7. [SQLite CREATE TABLE](https://www.sqlite.org/lang_createtable.html)
