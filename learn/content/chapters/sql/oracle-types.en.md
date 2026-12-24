---
title: "Oracle types"
slug: oracle-types
section: sql
description: "Oracle text is VARCHAR2. An empty string is stored as NULL there. PostgreSQL and MySQL keep it empty."
tags: ["oracle", "varchar2", "null"]
code: none
template: concept
---

## Why it matters

An `INSERT` that stores an empty string on SQLite gets saved as `NULL` on Oracle. As a result, `WHERE holder = ''` will not return that row because `NULL` is never equal to any text. In a real-world job, legacy enterprise Java schemas often use `VARCHAR2(40)` and query missing names with `IS NULL`—so copying a Postgres or MySQL query straight onto Oracle breaks silently. In interviews, you are expected to explain both `VARCHAR2` and Oracle's empty-string-as-`NULL` rule as distinct behaviors.

## Definition

On Oracle, the standard variable-length text type is `VARCHAR2`: for example, `VARCHAR2(40)` stores a string up to 40 units long. Crucially, Oracle treats the empty string `''` as `NULL`, whereas PostgreSQL and MySQL preserve `''` as a zero-length string and keep `NULL` strictly for missing values.

For instance, if you pass `''` as `holder` in an `INSERT`, Oracle requires `holder IS NULL` to find that row again.

## How it works

### The limit and the name

In `VARCHAR2(n)`, `n` sets the maximum length so a column cannot grow unbounded. While Oracle also has a `VARCHAR` keyword, shops always use `VARCHAR2` because Oracle reserves the right to change `VARCHAR`'s behavior in future versions. PostgreSQL uses `varchar(40)` or `text`, and MySQL uses `VARCHAR(40)`—all three store text, but copying `VARCHAR2` into PostgreSQL will fail immediately with a syntax/type error before any data is touched.

Whether `n` counts bytes or characters depends on a database setting, which matters for multi-byte scripts (a single Hindi character takes more than one byte). Treat `40` as characters for short names like `Meera` and size up accordingly for long addresses, since picking the wrong unit can cause length errors even on short names. Note also that `NUMBER` is Oracle's numeric type (used for `id` in the example), not a text type—keep each column's type matched to its role rather than converting IDs to text.

### The empty string becomes NULL

Oracle converts any zero-length `VARCHAR2` value (`''`) into `NULL` on write. Because `NULL` is never equal to anything—not even another `NULL`—`'' IS NULL` evaluates to true, while `holder = ''` evaluates to unknown and returns zero rows. Always check for empty or missing `VARCHAR2` values with `IS NULL` (and non-empty values with `IS NOT NULL`).

By contrast, PostgreSQL and MySQL both treat `''` as a present string of length `0` (`'' IS NULL` is false, and `holder = ''` matches). That difference turns a copied query into a silent bug: `WHERE holder <> ''` on Oracle drops `NULL` rows too (returning nothing for empty inserts), whereas on PostgreSQL it excludes `''` while `NULL` still falls out of `<>`. Even `holder = holder` is false on `NULL` rows, so joins will not match on empty holders. If your business logic must distinguish "no name given" from "name is missing" on Oracle, leave one as `NULL` and use a documented marker (such as a single space or sentinel word) for the other, since a space has non-zero length and stays non-null.

| | Oracle | PostgreSQL | MySQL |
| --- | --- | --- | --- |
| What it is | `VARCHAR2` text, `''` is NULL | `varchar` keeps an empty string | `VARCHAR` keeps an empty string |
| Syntax | `VARCHAR2(40)` | `varchar(40)` | `VARCHAR(40)` |
| When to use | An Oracle column | A Postgres column | A MySQL column |
| Speed or memory | Text within the limit, NULL apart | Length 0 apart, NULL apart | Length 0 apart, NULL apart |
| Common pitfall | `holder = ''` brings nothing | `VARCHAR2` is not the type here | Treating `''` as NULL |

On Oracle write `VARCHAR2` and check empty text with `IS NULL`, because `''` is stored as NULL there.

This page does not show this fact with a SQLite query, because SQLite does not turn an empty string into NULL.

## Example

If `''` goes into `holder`, guess whether `IS NULL` will bring the row back or `=` will, before you read the result.

```sql illustrative
CREATE TABLE cards (
  id NUMBER,
  holder VARCHAR2(40)
);
INSERT INTO cards (id, holder) VALUES (1, '');
SELECT id FROM cards WHERE holder IS NULL;
```

The result below is a sample of that insert on Oracle.

```output
1
```

`VARCHAR2(40)` is the type of holder. `''` became NULL as soon as it was saved. `IS NULL` brings row `1`. `holder = ''` does not bring this row, because NULL is not equal. The id is `NUMBER`. The text question sits on holder.

On the other engines that same insert stays an empty string. Guess why `IS NULL` would leave it out, before you read the next statement.

```sql illustrative
INSERT INTO cards (id, holder) VALUES (1, '');
SELECT id FROM cards WHERE holder = '';
```

PostgreSQL and MySQL keep `''` as a string of length zero. `holder = ''` brings row `1` on them. `holder IS NULL` does not bring this row on them, because empty text is not missing. Oracle is the other way around. `=` does not return the row there. `IS NULL` does. The code for both engines is illustrative here, so the wrong engine does not flip that difference.

Try it yourself. On Oracle, why does `WHERE holder <> ''` not bring back the row from the empty insert?

:::answer
The insert has already turned `''` into NULL. `<>` is not true on NULL, so the row does not appear in the result. `IS NULL` brings it back. On PostgreSQL an empty string is removed by `<> ''`, but that row is not NULL. On Oracle, empty and missing are one thing, on `VARCHAR2`.
:::

## Common mistakes

- Looking for an empty name with `holder = ''`. On Oracle that comparison is not true.
- Copying `VARCHAR2` onto PostgreSQL. The type name there is `varchar` or `text`.
- Treating MySQL's empty string as NULL. MySQL keeps `''` at length zero.
- Writing `WHERE holder <> ''` to mean "drop the empty ones". NULL rows fall out of that comparison.
- Writing both meanings, missing and empty, with `''`. Oracle turns both into NULL.

## Summary

- **VARCHAR2.** Oracle text is `VARCHAR2(n)`. `n` is the length limit.
- **Empty string.** `''` is stored as NULL on Oracle.
- **Check.** An empty holder matches `IS NULL`. `holder = ''` does not bring it back.
- **Other engines.** PostgreSQL and MySQL keep `''` as an empty string, and NULL stays separate.
- **Comparison.** `<> ''` leaves NULL rows out, because equality fails on NULL.

The next chapter is Oracle sequences, where a new id comes from `sequence_name.NEXTVAL`.

## Practice

1. On Oracle, if an `INSERT` sets holder to `''`, what does `SELECT id FROM cards WHERE holder IS NULL` bring back?

:::answer
It brings back the row id `1`. `VARCHAR2` stores a zero length as NULL, so `IS NULL` is true. `holder = ''` does not bring this row back. NULL is not equal to any text, not even NULL. Always write the check with `IS NULL`.
:::

2. Why is that same `''` not `IS NULL` on PostgreSQL?

:::answer
PostgreSQL keeps an empty string as text of length zero. `'' IS NULL` is false there. `holder = ''` brings the empty rows. MySQL `VARCHAR` does the same. On Oracle `VARCHAR2` those two things do not stay apart. On those engines `NULL` is missing, not empty text.
:::

## Interview Q&A

:::qa
What does an empty string become on Oracle?
---
A zero-length `VARCHAR2` is stored as NULL. Send `''` in an `INSERT` and the column is NULL. `'' IS NULL` is true. `holder = ''` does not bring the row back, because NULL is not equal to any value. Look for an empty name with `IS NULL`. PostgreSQL and MySQL keep `''` as an empty string.
:::

:::qa
What is the difference between VARCHAR2 and varchar?
---
On Oracle the type you write is `VARCHAR2(n)`. `n` is the limit. PostgreSQL writes `varchar(40)`. MySQL writes `VARCHAR(40)`. All three hold text, but do not copy the name. `VARCHAR2` is not that type on PostgreSQL. Shops do not use Oracle's older `VARCHAR` name, because a new column is `VARCHAR2`.
:::

:::qa
Why does holder <> '' leave the empty rows out?
---
On Oracle the empty insert is already NULL. `<>` is not true on NULL, so those rows stay out of the result. You meant "not empty", but the comparison does not choose a missing value. `IS NULL` brings those rows back. `IS NOT NULL` brings the rows that hold text.
:::

:::qa
How do you keep a missing name and an empty name apart on Oracle?
---
You cannot write both with `''`, because both become NULL. Leave one meaning as NULL. Write the other meaning with a marker word or a space, because a space does not have length zero. Document that marker. On PostgreSQL the split is `''` versus NULL. It does not work that way on Oracle `VARCHAR2`.
:::
