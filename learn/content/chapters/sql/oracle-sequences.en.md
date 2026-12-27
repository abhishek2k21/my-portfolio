---
title: "Oracle sequences"
slug: oracle-sequences
section: sql
description: "A new id comes from sequence_name.NEXTVAL. PostgreSQL supports both sequences and identity. MySQL uses AUTO_INCREMENT."
tags: ["oracle", "sequence", "nextval"]
code: none
template: concept
---

## Why it matters

Using `max(id) + 1` to pick the next primary key breaks under concurrency: two sessions can read the same maximum and collide on the exact same ID. A sequence solves this by handing out the next number independently of the table's rows, so concurrent sessions always receive distinct IDs. In a real-world job, Oracle inserts write `card_seq.NEXTVAL` explicitly, whereas Postgres and MySQL keep the counter directly on the column; in interviews, you are expected to distinguish `NEXTVAL`, `GENERATED AS IDENTITY`, and `AUTO_INCREMENT`.

## Definition

A **sequence** is a standalone database object that generates unique numbers on demand. Calling `sequence_name.NEXTVAL` asks that object for the next value—for example, `card_seq.NEXTVAL` returns `1` on the first call and `2` on the second. PostgreSQL supports both standalone sequences (`CREATE SEQUENCE` with `nextval('card_seq')`) and column-level `GENERATED AS IDENTITY`, while MySQL handles it on the column with `AUTO_INCREMENT`.

For example, inserting `Meera` and then `Ravi` assigns ID `1` and ID `2` respectively, never `1` twice.

## How it works

### NEXTVAL lives outside the table

`CREATE SEQUENCE card_seq START WITH 1 INCREMENT BY 1` defines a sequence starting at `1` and advancing by `1` per call. Because the sequence is an independent object rather than part of the table, an insert must explicitly request `card_seq.NEXTVAL` in its `VALUES` list. When two sessions call `NEXTVAL` at the same time, the sequence guarantees each gets a different number without scanning `max(id)`.

Within the same session, `CURRVAL` returns the last number `NEXTVAL` handed to *that* session (it fails if `NEXTVAL` has not been called yet in the session, and it never leaks another session's number). That is how you grab the ID your transaction just generated.

### A gap does not come back after roll back

Once `NEXTVAL` issues a number, it never goes backward—if an insert rolls back, that number is discarded, so the next call may return `3` even though row `2` never committed. Sequences can also pre-allocate numbers in a **per-instance** memory cache (shared across sessions on that instance, not per-session) to avoid writing to disk on every insert; if the instance restarts or the entry ages out of the shared cache, unused cached numbers are skipped. In interviews, treat these gaps as normal consumed numbers rather than bugs, and never try to plug them with `max(id) + 1` (primary keys need uniqueness, not gap-free numbering).

### Identity, Postgres sequences, and AUTO_INCREMENT

PostgreSQL supports **both** options: you can create a standalone `CREATE SEQUENCE card_seq` and call `nextval('card_seq')` / `currval('card_seq')`, or attach `id bigint GENERATED AS IDENTITY` directly to the column (the modern replacement for `serial`, backed by an internal sequence) so inserts can omit `id`. MySQL does not have standalone sequence objects—it uses `id BIGINT PRIMARY KEY AUTO_INCREMENT` on the column. While Oracle 12c+ also supports column identity, many Oracle codebases still prefer explicit sequences and `NEXTVAL` because a single standalone sequence can be shared across multiple tables.

| | Oracle sequence | PostgreSQL (`SEQUENCE` / `IDENTITY`) | MySQL AUTO_INCREMENT |
| --- | --- | --- | --- |
| What it is | A separate object hands out the next number | Standalone `CREATE SEQUENCE` + `GENERATED AS IDENTITY` | The counter is on the column |
| Syntax | `card_seq.NEXTVAL` | `nextval('card_seq')` or `GENERATED AS IDENTITY` | `AUTO_INCREMENT` |
| When to use | The id of an Oracle insert | The id of a Postgres insert | The id of a MySQL insert |
| Speed or memory | The number lives outside the table, and a gap is possible | Sequence/identity lives outside the table, gap is possible | The engine fills the column |
| Common pitfall | `max(id) + 1` | Copying Oracle's `.NEXTVAL` dot syntax onto Postgres | Giving two sessions one max |

On Oracle take a new id from `sequence_name.NEXTVAL`, because the counter does not live inside the row. It lives in a separate sequence object.

This page does not run these statements on SQLite.

## Example

Below are 3 worked examples on 5 rows (`Meera`, `Ravi`, `Asha`, `Kabir`, `Sara`) across Oracle, PostgreSQL, and MySQL.

**Example 1 (Oracle — `CREATE SEQUENCE` and `card_seq.NEXTVAL` across 5 rows):**

```sql illustrative
-- Dialect: Oracle
CREATE SEQUENCE card_seq START WITH 1 INCREMENT BY 1;
INSERT INTO cards (id, holder) VALUES (card_seq.NEXTVAL, 'Meera');
INSERT INTO cards (id, holder) VALUES (card_seq.NEXTVAL, 'Ravi');
INSERT INTO cards (id, holder) VALUES (card_seq.NEXTVAL, 'Asha');
INSERT INTO cards (id, holder) VALUES (card_seq.NEXTVAL, 'Kabir');
INSERT INTO cards (id, holder) VALUES (card_seq.NEXTVAL, 'Sara');
SELECT id, holder FROM cards ORDER BY id;
```

```output
id|holder
1|Meera
2|Ravi
3|Asha
4|Kabir
5|Sara
```

**Example 2 (PostgreSQL — `CREATE SEQUENCE` + `nextval('card_seq')` and `GENERATED AS IDENTITY`):**

```sql illustrative
-- Dialect: PostgreSQL
CREATE SEQUENCE card_seq START 1 INCREMENT 1;
INSERT INTO cards (id, holder) VALUES
  (nextval('card_seq'), 'Meera'),
  (nextval('card_seq'), 'Ravi'),
  (nextval('card_seq'), 'Asha'),
  (nextval('card_seq'), 'Kabir'),
  (nextval('card_seq'), 'Sara');

-- Or column-level identity:
CREATE TABLE pg_cards (
  id bigint GENERATED AS IDENTITY PRIMARY KEY,
  holder text
);
```

```output
id|holder
1|Meera
2|Ravi
3|Asha
4|Kabir
5|Sara
```

PostgreSQL has standalone `CREATE SEQUENCE` and `nextval('card_seq')`; the difference from Oracle is function-call syntax (`nextval('card_seq')`) instead of dot notation (`card_seq.NEXTVAL`).

**Example 3 (MySQL `AUTO_INCREMENT` & rollback gap across 5 attempts):**

```sql illustrative
-- Dialect: MySQL
CREATE TABLE my_cards (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  holder VARCHAR(40)
);
-- If the insert for id=2 (Ravi) rolls back while the other 4 commit:
```

```output
id|holder
1|Meera
3|Asha
4|Kabir
5|Sara
```

Even though `id=2` rolled back, the counter does not step backward; `Asha` receives `3`.

Try it yourself. If the `Ravi` insert rolls back, why does the next `NEXTVAL` return `3`?

:::answer
`NEXTVAL` already issued `2` and moved forward. Roll back removes the table row, not the sequence state. The next call returns `3`, leaving a normal gap (`1, 3, 4, 5`).
:::

## Common mistakes

- Building a new id with `max(id) + 1`. Two sessions read one max and build one id.
- Calling the gap after roll back a bug. `NEXTVAL` is not returned.
- Reading `CURRVAL` in a session that has not called `NEXTVAL` yet.
- Copying Oracle's `card_seq.NEXTVAL` syntax directly onto Postgres—Postgres does have `CREATE SEQUENCE`, but you call `nextval('card_seq')` (or use `GENERATED AS IDENTITY`).
- Asking MySQL for a standalone `CREATE SEQUENCE`, when `AUTO_INCREMENT` lives on the column.

## Summary

- **NEXTVAL.** `card_seq.NEXTVAL` returns the next number. `Meera` takes `1` and `Ravi` takes `2`.
- **Outside.** The sequence is not a row of the table. The insert writes the call itself.
- **Gap.** Roll back does not return the number. The next id can jump.
- **Identity and Postgres sequences.** PostgreSQL supports both standalone `CREATE SEQUENCE` + `nextval('seq')` and column-level `GENERATED AS IDENTITY`.
- **AUTO_INCREMENT.** MySQL keeps the counter on the column and does not write a separate sequence for an everyday table.

## Practice

1. `card_seq` starts at `1` and increments by `1`. What is `Ravi`'s id after `Meera`?

:::answer
`Ravi`'s id is `2`. The first `NEXTVAL` returns `1`. The second returns `2`. The two rows do not take one id. `max(id) + 1` is not in this call. The sequence is a separate object, so two sessions also receive different numbers.
:::

2. If the insert rolls back, why does the sequence not return `1`?

:::answer
`NEXTVAL` has already consumed the number. Roll back can remove the table row, not the sequence. The next call can return `2`. A gap is fine for a primary key, because unique is enough. Filling consecutive numbers with `max + 1` collides again.
:::

## Interview Q&A

:::qa
Why is NEXTVAL different from max(id) + 1?
---
`card_seq.NEXTVAL` takes the next number from the sequence object. Two sessions receive two numbers. `max(id) + 1` reads the table rows. Two sessions can see one max and insert one id. The sequence lives outside the table, so that race does not sit on the max.
:::

:::qa
When does CURRVAL work?
---
`CURRVAL` is the previous `NEXTVAL` of this same session. A session that has already called `NEXTVAL` can read its own number. A session that has not called it yet cannot read `CURRVAL`. Another session's number is not this session's `CURRVAL`. After your own insert, your id comes from here.
:::

:::qa
How do PostgreSQL and MySQL hand out an id differently?
---
PostgreSQL supports both `CREATE SEQUENCE` + `nextval('card_seq')` and column-level `GENERATED AS IDENTITY`. MySQL keeps `AUTO_INCREMENT` on the column. Oracle uses `sequence_name.NEXTVAL` (or 12c+ identity). All three hand out a new unique number; only the syntax and object model differ.
:::

:::qa
Why is a gap in a sequence not a defect?
---
Roll back or a cache has already moved the number forward and does not return it. The table can have no row for `2` while the next id is `3`, and that is normal. A primary key should be unique, not consecutive. Fill the gap with `max(id) + 1` and two sessions can build the same number again. Call the gap a consumed number.
:::
