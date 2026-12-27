---
title: "Indexes"
slug: indexes
section: sql
description: "Create B-tree, composite, and covering indexes, understand clustered vs secondary lookups across engines, and know when indexes hurt writes."
tags: ["sql","index","explain","btree","covering-index"]
code: none
---

## Why it matters

Scanning every row in a table to find `id = 4` or `category = 'north'` is fine on six dishes, but it grinds to a halt at millions of rows. Indexes let the database jump straight to matching keys using a sorted B-tree. In real-world backends, knowing *which* `CREATE INDEX` to add—and when a composite index, covering index, or write-overhead trade-off applies—is essential; in interviews, you will be asked how primary-key and secondary-index lookups actually work in InnoDB, PostgreSQL, and SQLite, and why the leftmost-prefix rule matters.

## Definition

Think of a **clustered index** like a dictionary: the words and their full definitions are stored together in sorted order, so finding the word gives you the entire entry in one lookup. Think of a **secondary index** like the index at the back of a textbook: it stores `(topic, page_number)` sorted by topic, so you find the topic there and then flip to that page—unless the back-of-the-book entry itself already contains the answer (**covering index**).

How engines store primary and secondary indexes differs:

- **SQLite:** A table with `INTEGER PRIMARY KEY` stores its rows directly inside a B-tree keyed by `rowid` (`id` is an alias for `rowid`). For primary-key lookups, there is no separate index-then-row hop—the `rowid` B-tree *is* the table. A secondary index (`CREATE INDEX`) stores `(indexed_columns, rowid)`, so non-covering queries jump from the secondary index to the `rowid` B-tree.
- **MySQL (InnoDB):** The `PRIMARY KEY` *is* the clustered index—the table rows live inside the PK B-tree leaf pages. A secondary index stores `(indexed_columns, primary_key)`, so a non-covering secondary lookup traverses the secondary B-tree to get the PK, then traverses the clustered PK B-tree to fetch the row.
- **PostgreSQL:** Rows live in an unordered **heap**, and every index (including the primary key) is a separate B-tree storing `(key, ctid)` pointers to the heap.

**Composite indexes and the leftmost-prefix rule:** `CREATE INDEX idx_cat_price ON dish(category, price)` sorts first by `category`, then by `price` within each category—just like a phone book sorted by `(last_name, first_name)`. Queries filtering on `category` alone or `(category, price)` use the index directly, whereas filtering on `price` alone normally cannot because `price` is not the leftmost column (the main caveat is an **index skip scan** in engines like MySQL 8.0.13+ and SQLite, which can jump across distinct leading-column values when the leading column has low cardinality).

**Covering indexes:** If an index already contains every column in `WHERE` and `SELECT` (like `SELECT price ... WHERE category = 'south' AND price >= 50` using `(category, price)`), the engine can answer directly from the index (**Index Only Scan** / `USING COVERING INDEX`) without touching the main table (in PostgreSQL, `Index Only Scan` still checks the **visibility map** and falls back to the heap for pages not marked all-visible).

**When indexes hurt:** Every `INSERT` and `DELETE` must update every index on the table, and an `UPDATE` must update every index that includes a modified column—slowing writes and using extra disk and memory (in PostgreSQL, HOT updates can skip index writes when no indexed column changes). Skip indexes on tiny tables, unused filter columns, or very low-cardinality columns (like a 50/50 boolean).

:::diagram
title: Clustered vs secondary index lookup
caption: In SQLite (INTEGER PRIMARY KEY) and InnoDB (PRIMARY KEY), the primary B-tree holds the row directly. A secondary index stores the key plus rowid/PK, requiring a second lookup unless it is a covering index.
lane: PK lookup | rowid/PK B-tree holds row directly
lane: Secondary lookup | secondary index -> rowid/PK -> row
lane: Covering lookup | secondary index has all columns -> done
:::

## Example

All four queries below use this 6-row `dish` table:

| id | category | name | price |
| --- | --- | --- | --- |
| 1 | south | dosa | 120 |
| 2 | south | idli | 40 |
| 3 | south | vada | 50 |
| 4 | north | paneer | 180 |
| 5 | north | roti | 30 |
| 6 | drink | chai | 25 |

### 1. Primary key vs unindexed column (Dialect: SQLite 3)

```sql
-- Dialect: SQLite 3 (EXPLAIN QUERY PLAN is SQLite-specific; Postgres/MySQL use EXPLAIN)
CREATE TABLE dish (id INTEGER PRIMARY KEY, category TEXT NOT NULL, name TEXT NOT NULL, price INTEGER NOT NULL);
INSERT INTO dish VALUES
  (1, 'south', 'dosa', 120),
  (2, 'south', 'idli', 40),
  (3, 'south', 'vada', 50),
  (4, 'north', 'paneer', 180),
  (5, 'north', 'roti', 30),
  (6, 'drink', 'chai', 25);
EXPLAIN QUERY PLAN SELECT name FROM dish WHERE id = 4;
EXPLAIN QUERY PLAN SELECT name FROM dish WHERE category = 'north';
```

**Expected output**

```output
plan
SEARCH dish USING INTEGER PRIMARY KEY (rowid=?)

plan
SCAN dish
```

### 2. Adding a secondary index with `CREATE INDEX` (Dialect: SQLite 3; `CREATE INDEX` is standard SQL)

| id | category | name | price |
| --- | --- | --- | --- |
| 1 | south | dosa | 120 |
| 2 | south | idli | 40 |
| 3 | south | vada | 50 |
| 4 | north | paneer | 180 |
| 5 | north | roti | 30 |
| 6 | drink | chai | 25 |

```sql
-- Dialect: SQLite 3 (CREATE INDEX syntax works identically in PostgreSQL and MySQL)
CREATE TABLE dish (id INTEGER PRIMARY KEY, category TEXT NOT NULL, name TEXT NOT NULL, price INTEGER NOT NULL);
INSERT INTO dish VALUES
  (1, 'south', 'dosa', 120),
  (2, 'south', 'idli', 40),
  (3, 'south', 'vada', 50),
  (4, 'north', 'paneer', 180),
  (5, 'north', 'roti', 30),
  (6, 'drink', 'chai', 25);
CREATE INDEX idx_dish_cat ON dish(category);
EXPLAIN QUERY PLAN SELECT name, price FROM dish WHERE category = 'north';
```

**Expected output**

```output
plan
SEARCH dish USING INDEX idx_dish_cat (category=?)
```

### 3. Composite covering index (Dialect: SQLite 3)

Because `idx_dish_cat_price` includes both `category` and `price`, selecting `price` needs zero table lookups.

| id | category | name | price |
| --- | --- | --- | --- |
| 1 | south | dosa | 120 |
| 2 | south | idli | 40 |
| 3 | south | vada | 50 |
| 4 | north | paneer | 180 |
| 5 | north | roti | 30 |
| 6 | drink | chai | 25 |

```sql
-- Dialect: SQLite 3
CREATE TABLE dish (id INTEGER PRIMARY KEY, category TEXT NOT NULL, name TEXT NOT NULL, price INTEGER NOT NULL);
INSERT INTO dish VALUES
  (1, 'south', 'dosa', 120),
  (2, 'south', 'idli', 40),
  (3, 'south', 'vada', 50),
  (4, 'north', 'paneer', 180),
  (5, 'north', 'roti', 30),
  (6, 'drink', 'chai', 25);
CREATE INDEX idx_dish_cat_price ON dish(category, price);
EXPLAIN QUERY PLAN SELECT price FROM dish WHERE category = 'south' AND price >= 50;
```

**Expected output**

```output
plan
SEARCH dish USING COVERING INDEX idx_dish_cat_price (category=? AND price>?)
```

### 4. Leftmost-prefix miss on `(category, price)` (Dialect: SQLite 3)

Filtering only on `price` skips `idx_dish_cat_price` and falls back to `SCAN dish`.

| id | category | name | price |
| --- | --- | --- | --- |
| 1 | south | dosa | 120 |
| 2 | south | idli | 40 |
| 3 | south | vada | 50 |
| 4 | north | paneer | 180 |
| 5 | north | roti | 30 |
| 6 | drink | chai | 25 |

```sql
-- Dialect: SQLite 3
CREATE TABLE dish (id INTEGER PRIMARY KEY, category TEXT NOT NULL, name TEXT NOT NULL, price INTEGER NOT NULL);
INSERT INTO dish VALUES
  (1, 'south', 'dosa', 120),
  (2, 'south', 'idli', 40),
  (3, 'south', 'vada', 50),
  (4, 'north', 'paneer', 180),
  (5, 'north', 'roti', 30),
  (6, 'drink', 'chai', 25);
CREATE INDEX idx_dish_cat_price ON dish(category, price);
EXPLAIN QUERY PLAN SELECT name FROM dish WHERE price = 40;
```

**Expected output**

```output
plan
SCAN dish
```

## Dry run

In Query 1, `WHERE id = 4` hits SQLite's `INTEGER PRIMARY KEY` (`rowid` B-tree) directly (`SEARCH`), whereas `WHERE category = 'north'` has no index and prints `SCAN dish`.

In Query 2, `CREATE INDEX idx_dish_cat ON dish(category)` creates a secondary B-tree storing `(category, rowid)`. SQLite searches `idx_dish_cat` for `'north'`, then uses each `rowid` to fetch `name` and `price` from the main `rowid` B-tree.

In Query 3, `idx_dish_cat_price` stores `(category, price, rowid)`. Since the query filters on `(category, price)` and only selects `price`, all needed columns are already inside the index, so SQLite prints `USING COVERING INDEX`.

In Query 4, `WHERE price = 40` omits `category`, violating the leftmost-prefix rule for `(category, price)`, so SQLite falls back to `SCAN dish`.

## Common mistakes

- Claiming SQLite's `INTEGER PRIMARY KEY` or MySQL InnoDB's `PRIMARY KEY` is a separate side-structure that points to the row. In both engines, the primary B-tree *is* the table storage.
- Creating a composite index `(a, b)` and expecting `WHERE b = 10` to use it. Without the leftmost column `a`, a standard B-tree cannot narrow the search.
- Indexing every column "just in case." Extra indexes slow `INSERT` and `DELETE` (and any `UPDATE` that modifies an indexed column) and consume storage.
- Assuming `EXPLAIN QUERY PLAN` syntax works in PostgreSQL or MySQL. Those engines use `EXPLAIN` (and `EXPLAIN ANALYZE`) with their own output columns.

## Summary

- **Clustered / rowid storage.** In MySQL InnoDB (`PRIMARY KEY`) and SQLite (`INTEGER PRIMARY KEY`), the table rows live directly in the primary B-tree; PostgreSQL uses a heap plus separate B-tree indexes.
- **Secondary index path.** Non-covering secondary indexes store `(key, PK/rowid/ctid)` and perform a second lookup to fetch remaining columns.
- **Composite & leftmost prefix.** An index on `(category, price)` serves `category` and `(category, price)` queries, but not `price` alone.
- **Covering index.** Including all filtered and selected columns in the index avoids touching the main table (`USING COVERING INDEX` / `Index Only Scan`).
- **Write trade-off.** Skip indexes on tiny tables or write-heavy tables where queries never filter on those columns, because `INSERT`, `DELETE`, and indexed-column `UPDATE`s must maintain each affected index.

## Practice

1. Why does Query 1 print `SEARCH dish USING INTEGER PRIMARY KEY (rowid=?)` for `id = 4` without creating a separate index?

:::answer
In SQLite, `INTEGER PRIMARY KEY` is an alias for `rowid`, and the table itself is stored as a B-tree keyed by `rowid`. No separate index is needed for `id` lookups.
:::

2. Why did Query 3 print `USING COVERING INDEX` while Query 2 did not?

:::answer
Query 3 only selects `price` and filters on `category` and `price`, which are both inside `idx_dish_cat_price(category, price)`. Query 2 selects `name` and `price` using `idx_dish_cat(category)`, so it must still look up the rowid B-tree for `name` and `price`.
:::

3. Why does Query 4 fall back to `SCAN dish` even though `price` is in `idx_dish_cat_price`?

:::answer
`idx_dish_cat_price` is ordered by `(category, price)`. Because `category` is the leftmost column and is missing from `WHERE price = 40`, matching `price = 40` rows could be scattered under every category, forcing a full scan.
:::

4. How does a secondary index lookup in MySQL InnoDB differ from PostgreSQL?

:::answer
In InnoDB, a non-covering secondary index stores the primary key, so the engine looks up the secondary B-tree and then searches the clustered PK B-tree. In PostgreSQL, the secondary index stores a physical `ctid` pointing directly to the heap tuple.
:::

## Interview Q&A

:::qa
How does a clustered primary key differ from a secondary index?
---
In MySQL InnoDB, the `PRIMARY KEY` is the clustered index—leaf pages hold the full table rows. In SQLite, `INTEGER PRIMARY KEY` aliases `rowid`, so the table itself is the `rowid` B-tree. A secondary index is a separate B-tree storing `(indexed_cols, PK/rowid)`, requiring a second lookup unless it covers all selected columns.
:::

:::qa
What is the leftmost-prefix rule in composite indexes?
---
An index on `(a, b, c)` is sorted by `a`, then `b`, then `c`. Queries filtering on `(a)`, `(a, b)`, or `(a, b, c)` can use it directly, whereas filtering on `b` or `c` alone normally cannot because values are not globally sorted by `b`. As a caveat, modern optimizers (such as MySQL 8.0.13+ and SQLite) can sometimes perform an **index skip scan** when `a` has very few distinct values, though you should still design indexes around the leftmost-prefix rule.
:::

:::qa
What is a covering index (index-only scan)?
---
A covering index contains every column referenced in the query's `WHERE`, `JOIN`, `ORDER BY`, and `SELECT` clauses. The engine can satisfy the query directly from the index B-tree without reading the base table (in PostgreSQL, `Index Only Scan` still consults the visibility map and fetches heap pages that are not all-visible).
:::

:::qa
When do indexes hurt performance?
---
`INSERT` and `DELETE` must update every index on the table, and `UPDATE` must update every index that includes a modified column (PostgreSQL HOT updates can skip index writes when no indexed column changes), increasing write latency, lock contention, and disk/memory usage. Tiny tables and low-cardinality columns also rarely benefit from indexes.
:::

:::qa
How does PostgreSQL store tables and indexes compared to InnoDB?
---
PostgreSQL stores rows in an unordered heap, so both primary and secondary indexes store `(key, ctid)` heap pointers. InnoDB clusters rows inside the primary key B-tree, and secondary indexes store the primary key value instead of a physical row pointer.
:::

:::qa
What is the difference between `EXPLAIN QUERY PLAN` in SQLite and `EXPLAIN` in PostgreSQL/MySQL?
---
SQLite's `EXPLAIN QUERY PLAN` outputs concise lines like `SEARCH ... USING COVERING INDEX` or `SCAN`. PostgreSQL and MySQL use `EXPLAIN` (and `EXPLAIN ANALYZE`) with detailed columns/nodes such as `Seq Scan`/`Index Only Scan` or `type: ALL`/`ref`/`const`.
:::

### Say this in the interview:

- "InnoDB clusters rows inside the primary-key B-tree and stores `(col, PK)` in secondary indexes, whereas PostgreSQL stores rows in an unordered heap with `(key, ctid)` pointers in every index."
- "A composite index `(a, b)` follows the leftmost-prefix rule (`a` or `(a, b)`), though MySQL 8+ and SQLite can sometimes use a skip scan on low-cardinality leading columns; covering indexes avoid touching the base table."

## Problems

Read these official pages for indexes, composite indexes, and `EXPLAIN` across PostgreSQL, MySQL, and SQLite.

1. [PostgreSQL indexes](https://www.postgresql.org/docs/current/indexes.html)
2. [PostgreSQL multicolumn indexes](https://www.postgresql.org/docs/current/indexes-multicolumn.html)
3. [PostgreSQL EXPLAIN](https://www.postgresql.org/docs/current/sql-explain.html)
4. [MySQL CREATE INDEX](https://dev.mysql.com/doc/refman/8.4/en/create-index.html)
5. [MySQL InnoDB clustered and secondary indexes](https://dev.mysql.com/doc/refman/8.4/en/innodb-index-types.html)
6. [SQLite query planning](https://www.sqlite.org/queryplanner.html)
7. [SQLite EXPLAIN QUERY PLAN](https://www.sqlite.org/eqp.html)
