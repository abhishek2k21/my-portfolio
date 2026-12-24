---
title: "Oracle sequences"
slug: oracle-sequences
section: sql
description: "A new id comes from sequence_name.NEXTVAL. PostgreSQL uses identity. MySQL uses AUTO_INCREMENT."
tags: ["oracle", "sequence", "nextval"]
code: none
template: concept
---

## Why it matters

Using `max(id) + 1` to pick the next primary key breaks under concurrency: two sessions can read the same maximum and collide on the exact same ID. A sequence solves this by handing out the next number independently of the table's rows, so concurrent sessions always receive distinct IDs. In a real-world job, Oracle inserts write `card_seq.NEXTVAL` explicitly, whereas Postgres and MySQL keep the counter directly on the column; in interviews, you are expected to distinguish `NEXTVAL`, `GENERATED AS IDENTITY`, and `AUTO_INCREMENT`.

## Definition

A **sequence** is a standalone database object that generates unique numbers on demand. Calling `sequence_name.NEXTVAL` asks that object for the next value—for example, `card_seq.NEXTVAL` returns `1` on the first call and `2` on the second. PostgreSQL achieves the same result on the column itself with `GENERATED AS IDENTITY`, and MySQL does it with `AUTO_INCREMENT`.

For example, inserting `Meera` and then `Ravi` assigns ID `1` and ID `2` respectively, never `1` twice.

## How it works

### NEXTVAL lives outside the table

`CREATE SEQUENCE card_seq START WITH 1 INCREMENT BY 1` defines a sequence starting at `1` and advancing by `1` per call. Because the sequence is an independent object rather than part of the table, an insert must explicitly request `card_seq.NEXTVAL` in its `VALUES` list. When two sessions call `NEXTVAL` at the same time, the sequence guarantees each gets a different number without scanning `max(id)`.

Within the same session, `CURRVAL` returns the last number `NEXTVAL` handed to *that* session (it fails if `NEXTVAL` has not been called yet in the session, and it never leaks another session's number). That is how you grab the ID your transaction just generated.

### A gap does not come back after roll back

Once `NEXTVAL` issues a number, it never goes backward—if an insert rolls back, that number is discarded, so the next call may return `3` even though row `2` never committed. Sequences can also pre-allocate numbers in a memory cache to avoid writing to disk on every insert; if the instance restarts or a session drops, unused cached numbers are skipped. In interviews, treat these gaps as normal consumed numbers rather than bugs, and never try to plug them with `max(id) + 1` (primary keys need uniqueness, not gap-free numbering).

### Identity and AUTO_INCREMENT live on the column

PostgreSQL attaches the counter directly to the column via `id bigint GENERATED AS IDENTITY` (the modern replacement for `serial`), so inserts can omit `id` and let the engine fill it automatically. MySQL does the same with `id BIGINT PRIMARY KEY AUTO_INCREMENT`. While Oracle 12c+ also supports column identity, many Oracle codebases still prefer explicit sequences and `NEXTVAL` because a single standalone sequence can be shared across multiple tables.

| | Oracle sequence | PostgreSQL identity | MySQL AUTO_INCREMENT |
| --- | --- | --- | --- |
| What it is | A separate object hands out the next number | The counter is on the column | The counter is on the column |
| Syntax | `card_seq.NEXTVAL` | `GENERATED AS IDENTITY` | `AUTO_INCREMENT` |
| When to use | The id of an Oracle insert | The id of a Postgres insert | The id of a MySQL insert |
| Speed or memory | The number lives outside the table, and a gap is possible | The engine fills the column | The engine fills the column |
| Common pitfall | `max(id) + 1` | Writing the id yourself and forgetting the column fills it | Giving two sessions one max |

On Oracle take a new id from `sequence_name.NEXTVAL`, because the counter does not live inside the row. It lives in a separate sequence object.

This page does not run these statements on SQLite.

## Example

Two inserts take ids from one `card_seq`. Guess whether both rows will have id `1`, or `1` then `2`, before you read the result.

```sql illustrative
CREATE SEQUENCE card_seq START WITH 1 INCREMENT BY 1;
INSERT INTO cards (id, holder) VALUES (card_seq.NEXTVAL, 'Meera');
INSERT INTO cards (id, holder) VALUES (card_seq.NEXTVAL, 'Ravi');
```

The result below is a sample.

```output
1 Meera
2 Ravi
```

The first `NEXTVAL` returns `1`, because start is `1`. The second `NEXTVAL` returns `2`, because the increment is `1`. `Meera` and `Ravi` hold different ids. `max(id) + 1` is not in this sample. Two sessions receive different numbers from this same sequence.

Postgres and MySQL keep the id on the column. Guess why the insert does not write the id, before you read the next statements.

```sql illustrative
CREATE TABLE pg_cards (
  id bigint GENERATED AS IDENTITY PRIMARY KEY,
  holder text
);
CREATE TABLE my_cards (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  holder VARCHAR(40)
);
```

Both statements put the counter on the column. If the insert writes only the holder, the engine fills the id. The Oracle insert writes `NEXTVAL` itself, because the sequence is a separate object. `GENERATED AS IDENTITY` is the Postgres name. `AUTO_INCREMENT` is the MySQL name. All three mean a new unique number. The place is different.

Try it yourself. If the `Meera` insert rolls back, why can the next `NEXTVAL` return `2`?

:::answer
`NEXTVAL` has already handed out the number and moved forward. Roll back does not return it to the sequence. The next call can return `2`, even when the row for `1` is not in the table. That gap is normal. Do not fill it with `max(id) + 1`, because two sessions can then read the same max again.
:::

## Common mistakes

- Building a new id with `max(id) + 1`. Two sessions read one max and build one id.
- Calling the gap after roll back a bug. `NEXTVAL` is not returned.
- Reading `CURRVAL` in a session that has not called `NEXTVAL` yet.
- Copying `NEXTVAL` onto every Postgres insert the way a wrong type name gets copied, when the identity column fills itself.
- Asking MySQL for a separate sequence, when `AUTO_INCREMENT` is on the column.

## Summary

- **NEXTVAL.** `card_seq.NEXTVAL` returns the next number. `Meera` takes `1` and `Ravi` takes `2`.
- **Outside.** The sequence is not a row of the table. The insert writes the call itself.
- **Gap.** Roll back does not return the number. The next id can jump.
- **Identity.** PostgreSQL keeps the counter on the column with `GENERATED AS IDENTITY`.
- **AUTO_INCREMENT.** MySQL keeps the counter on the column and does not write a separate sequence for an everyday table.

The next chapter is Oracle pagination, where the first page is cut with `FETCH FIRST`.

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
PostgreSQL keeps the counter on the column with `GENERATED AS IDENTITY`. MySQL keeps it on the column with `AUTO_INCREMENT`. The insert can omit the id, and the engine fills it. An Oracle insert writes `sequence_name.NEXTVAL` itself, because the sequence is a separate object. All three hand out a new unique number. The place and the syntax differ.
:::

:::qa
Why is a gap in a sequence not a defect?
---
Roll back or a cache has already moved the number forward and does not return it. The table can have no row for `2` while the next id is `3`, and that is normal. A primary key should be unique, not consecutive. Fill the gap with `max(id) + 1` and two sessions can build the same number again. Call the gap a consumed number.
:::
