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

Without an order, "the first two rows" has no meaning, because the storage order can change. Older Oracle applied `ROWNUM` before the order, so the wrong two rows were kept. An interviewer asks for `FETCH FIRST`, `ROWNUM`, and `LIMIT` as separate syntax. Where you'll see this in a real job, Oracle 12c writes `ORDER BY id FETCH FIRST 2 ROWS ONLY`, and Postgres or MySQL write that same page with `LIMIT 2`.

## Definition

Pagination cuts one page from the result. In English it is called pagination. On Oracle 12c the first page is `FETCH FIRST 2 ROWS ONLY`, after `ORDER BY`. Older code used `ROWNUM`, because `FETCH FIRST` did not exist yet. PostgreSQL and MySQL write `LIMIT`. `DUAL` is a separate small table, so Oracle can give a `SELECT` a `FROM`.

A small example: `ORDER BY id FETCH FIRST 2 ROWS ONLY` keeps the first two rows by id.

## How it works

### First means something only when there is an order

`ORDER BY id` lays the rows out by id. Without it, the first two rows can be whatever storage returned at that moment. The same query can return a different two the next time. The promise of a page is that the smaller ids come first. That is why `FETCH` is written after `ORDER BY`. `FETCH FIRST 2 ROWS ONLY` keeps the first two rows of that ordered set and leaves the rest. `2` is the page size. `ONLY` says just that many.

This is 12c syntax. Before that, `FETCH FIRST` did not exist at the end of the statement. Shops wrote the older `ROWNUM`. A new query on 12c or later writes `FETCH FIRST`, because the order and the page stay on one level. The reader does not have to read an inner query.

The next page starts with `OFFSET`. `OFFSET 2 ROWS FETCH NEXT 2 ROWS ONLY` skips the first two and takes the next two. The sample in this chapter is the first page, so `OFFSET` does not show a number here. The idea is that the cut lands on the ordered set, not on random rows.

### ROWNUM was applied before the order

`ROWNUM` is a pseudocolumn. The number is assigned at that query level when the row enters the result, before the `ORDER BY` of that same level. `WHERE ROWNUM <= 2 ORDER BY id` first grabs any two rows, then sorts those two. The smallest id of the whole table does not have to be among those two. The page goes wrong, even though `ORDER BY` is visible.

The older correct code kept the order inside and `ROWNUM` outside.

The inner `SELECT id, holder FROM cards ORDER BY id` builds the whole ordered list. The outer `WHERE ROWNUM <= 2` keeps the first two rows of that list. The nest existed because `ROWNUM` and `ORDER BY` sat backwards on one level. `FETCH FIRST` removes that reversal. On 12c new code does not ask for the nest. When you read old code, look for the nest. If a plain `ROWNUM` and `ORDER BY` share one level, doubt the page.

`ROWNUM` starts at `1`, on the first result row of that level. A lone condition `ROWNUM = 2` often brings nothing, because `2` is not assigned until `1` has been seen. `<= 2` keeps the first two together. That is another trap of the old code. `FETCH FIRST` does not keep that trap around `1`.

### DUAL and LIMIT

An Oracle `SELECT` needs a `FROM`. `DUAL` is a one-row table Oracle provides, so `SELECT 1 AS n FROM DUAL` has a row. Without `FROM` the statement does not run on Oracle. PostgreSQL can run `SELECT 1` with no `FROM`. MySQL can too. `FROM DUAL` on them looks for a table named dual, which an ordinary schema does not have. `DUAL` is only Oracle's small helper. The page query comes from `cards`. `DUAL` appears when there is no table and you want one number.

PostgreSQL and MySQL write the first two rows as `ORDER BY id LIMIT 2`. `LIMIT` also means something after `ORDER BY`. Without an order, `LIMIT 2` can also return any two rows. The syntax differs, and the promise is the same: the first n rows of an ordered set. Oracle 12c writes that promise with `FETCH FIRST`. Older Oracle wrote it with `ROWNUM` and a nest.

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
