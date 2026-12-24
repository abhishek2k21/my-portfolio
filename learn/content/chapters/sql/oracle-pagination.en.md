---
title: "Oracle pagination"
slug: oracle-pagination
section: sql
description: "On Oracle 12c the first page is cut with FETCH FIRST 2 ROWS ONLY. Older code used ROWNUM. Postgres and MySQL write LIMIT."
tags: ["oracle", "fetch-first", "rownum"]
code: none
template: concept
---

## Why it matters

Without an `ORDER BY`, asking for "the first two rows" is meaningless because physical storage order can shift at any time. Older Oracle versions also applied `ROWNUM` *before* sorting, which caused queries to grab two arbitrary rows first and sort them afterward—returning the wrong page. In a real-world job, Oracle 12c+ uses `ORDER BY id FETCH FIRST 2 ROWS ONLY`, while Postgres and MySQL use `LIMIT 2`; in interviews, you will be asked to compare `FETCH FIRST`, `ROWNUM`, and `LIMIT`.

## Definition

**Pagination** slices a single page of rows out of an ordered result. On Oracle 12c+, the first page is written as `FETCH FIRST 2 ROWS ONLY` right after `ORDER BY`, whereas legacy Oracle code used the `ROWNUM` pseudocolumn because `FETCH FIRST` did not exist yet. PostgreSQL and MySQL use `LIMIT` for the same job, and Oracle also provides a one-row dummy table called `DUAL` so a `SELECT` without a real table still has a valid `FROM` clause.

For example, `ORDER BY id FETCH FIRST 2 ROWS ONLY` reliably keeps the first two rows ordered by `id`.

## How it works

### First means something only when there is an order

`ORDER BY id` puts the rows in deterministic `id` order; without it, the database can return whichever two rows storage happens to hand back first. Writing `FETCH FIRST 2 ROWS ONLY` *after* `ORDER BY` guarantees that the slice of `2` rows is taken from that sorted list (`ONLY` means return at most that many).

This syntax arrived in Oracle 12c—before that, developers had to wrap the sorted query in a subquery with `ROWNUM`. For subsequent pages, you pair it with `OFFSET` (such as `OFFSET 2 ROWS FETCH NEXT 2 ROWS ONLY` to skip the first two rows and take the next two).

### ROWNUM was applied before the order

`ROWNUM` is a pseudocolumn assigned to each row *as it enters the result set* at that query level—which happens *before* `ORDER BY` runs on that same level. Writing `WHERE ROWNUM <= 2 ORDER BY id` grabs any two rows first and then sorts just those two, silently returning the wrong page even though `ORDER BY` is right there.

To make `ROWNUM` work correctly in pre-12c code, you had to sort in an inner subquery (`SELECT id, holder FROM cards ORDER BY id`) and apply `WHERE ROWNUM <= 2` in an outer query. `ROWNUM` also starts at `1` and increments only as rows pass the `WHERE` filter, so a bare `WHERE ROWNUM = 2` returns nothing because row `1` is never accepted to advance the counter. `FETCH FIRST` eliminates both traps.

### DUAL and LIMIT

Oracle requires every `SELECT` to have a `FROM` clause, so Oracle provides `DUAL`—a built-in one-row table used for expressions like `SELECT 1 AS n FROM DUAL`. PostgreSQL and MySQL allow `SELECT 1` with no `FROM` at all (and `FROM DUAL` on them looks for a table literally named `dual`, though MySQL permits it for compatibility).

For pagination, PostgreSQL and MySQL use `ORDER BY id LIMIT 2`. Just like `FETCH FIRST`, `LIMIT 2` only guarantees a stable page when paired with `ORDER BY`.

| | FETCH FIRST | ROWNUM | LIMIT |
| --- | --- | --- | --- |
| What it is | The 12c page, after the order | The old number, before the order | The Postgres and MySQL page |
| Syntax | `FETCH FIRST 2 ROWS ONLY` | Outer `WHERE ROWNUM <= 2` | `LIMIT 2` |
| When to use | Oracle 12c and later | When reading old code | Postgres or MySQL |
| Speed or memory | One statement, an ordered cut | The full list inside, two rows outside | An ordered cut, in the engine's way |
| Common pitfall | First rows with no `ORDER BY` | Sharing one level with `ORDER BY` | `LIMIT` with no order |

On Oracle 12c and later choose `FETCH FIRST`, because `ORDER BY` and the page stay in one statement.

This page does not run these statements on SQLite.

## Example

Guess which syntax keeps the first two rows by id, `FETCH FIRST` or a plain `ROWNUM`, before you read the result.

```sql illustrative
SELECT id, holder
FROM cards
ORDER BY id
FETCH FIRST 2 ROWS ONLY;
```

The result below is a sample of the two rows with id `1` and `2`.

```output
1 Meera
2 Ravi
```

`ORDER BY id` puts the smaller id first. `FETCH FIRST 2 ROWS ONLY` keeps two of them. `Meera` and `Ravi` are in that order. Without `ORDER BY` these two names make no promise. 12c makes this cut in the same statement.

Guess why the old code asked for a nest, before you read the next statement.

```sql illustrative
SELECT id, holder
FROM (
  SELECT id, holder
  FROM cards
  ORDER BY id
)
WHERE ROWNUM <= 2;
```

The inner query writes the order. The outer `ROWNUM <= 2` keeps the first two rows of that ordered list. A plain `WHERE ROWNUM <= 2 ORDER BY id` grabs any two rows first and sorts those. The page can then be wrong. The nest straightened the old trap. `FETCH FIRST` no longer asks for that nest.

`DUAL` is one short example. Guess where the `SELECT` gets a row, before you read it.

```sql illustrative
SELECT 1 AS n FROM DUAL;
```

```output
1
```

`DUAL` supplies one row, so `1` can be returned. Oracle does not run this select without `FROM`. PostgreSQL and MySQL can run `SELECT 1` without `DUAL`. The page query stays on `cards`. `DUAL` is for when there is no table.

Try it yourself. Remove `ORDER BY` and leave `FETCH FIRST 2 ROWS ONLY`. Why does the promise of the first two rows break?

:::answer
Without an order, the two rows storage returns first can arrive. The next time a different two can arrive. `FETCH FIRST` cuts whatever rows are in the result at that moment. `ORDER BY id` makes the promise that the smaller id comes first. The page keeps `2` rows only after that promise.
:::

## Common mistakes

- Writing `FETCH FIRST` with no `ORDER BY`. The first rows have no meaning.
- Writing `WHERE ROWNUM <= 2 ORDER BY id` on one level. The number is applied before the order.
- Asking for the second row with `ROWNUM = 2`. `2` is not assigned without `1`.
- Putting `FROM DUAL` on Postgres in place of `FETCH FIRST`. `DUAL` is Oracle's table.
- Treating `LIMIT 2` with no `ORDER BY` as a page. There is no promise there without an order either.

## Summary

- **FETCH FIRST.** Oracle 12c keeps the first two rows with `ORDER BY id FETCH FIRST 2 ROWS ONLY`.
- **Order.** Without `ORDER BY` the first rows have no promise.
- **ROWNUM.** Old code wrote the order inside and `ROWNUM <= 2` outside, because the number was applied before the order.
- **DUAL.** `SELECT 1 AS n FROM DUAL` returns one row, because Oracle needs a `FROM`.
- **LIMIT.** PostgreSQL and MySQL write that same page as `ORDER BY id LIMIT 2`.

The next chapter is JDBC, where Java connects to a database.

## Practice

1. With `ORDER BY id FETCH FIRST 2 ROWS ONLY`, which are the first two rows if id `1` is `Meera` and id `2` is `Ravi`?

:::answer
`1 Meera` and `2 Ravi`. `ORDER BY id` puts the smaller id first. `FETCH FIRST 2 ROWS ONLY` keeps two of them. Without an order that promise does not hold. 12c makes this cut in one statement. The old `ROWNUM` is not in this line.
:::

2. Why can `WHERE ROWNUM <= 2 ORDER BY id` on one level spoil the page?

:::answer
`ROWNUM` numbers a row at that level when it enters the result, before `ORDER BY`. Any two rows can be grabbed first, and only those two are sorted. The smallest id of the whole table can stay outside. The correct old code writes the order inside and `ROWNUM` outside.
:::

## Interview Q&A

:::qa
What is the difference between FETCH FIRST and ROWNUM?
---
`FETCH FIRST 2 ROWS ONLY` is Oracle 12c syntax and keeps the first two rows of the ordered set after `ORDER BY`. `ROWNUM` is the old pseudocolumn. That number is applied before the order on the same level. That is why correct old code wrote the order inside and `ROWNUM <= 2` outside. A new query does not ask for the nest.
:::

:::qa
Why does ORDER BY come before the page?
---
Without an order the first two rows can be whatever storage returned at that moment. A different two can arrive the next time. `ORDER BY id` puts the smaller id first. `FETCH FIRST` cuts after that promise. `LIMIT` has the same weakness without an order. A page means the first n rows of an ordered set.
:::

:::qa
What is DUAL?
---
`DUAL` is Oracle's one-row table. `SELECT 1 AS n FROM DUAL` brings the number `1` from that row, because an Oracle `SELECT` needs a `FROM`. PostgreSQL and MySQL can run `SELECT 1` with no `FROM`. `FROM DUAL` on them looks for a table named dual. The page query comes from `cards`. `DUAL` is for when there is no table.
:::

:::qa
How do Postgres and MySQL write this same page?
---
They write `ORDER BY id LIMIT 2`. `LIMIT` keeps the first two rows, after the order. Oracle 12c does the same job with `FETCH FIRST 2 ROWS ONLY`. Older Oracle did it with `ROWNUM` and an inner query. The syntax differs. The promise is the same, the first n rows of an ordered set. Without `ORDER BY` the promise breaks in all three.
:::
