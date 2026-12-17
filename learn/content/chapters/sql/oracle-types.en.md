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

An `INSERT` that stores an empty string on SQLite can be saved as NULL on Oracle. `WHERE holder = ''` then does not bring that row back, because NULL is not equal to any text. An interviewer asks for `VARCHAR2` and the empty string as separate facts. Where you'll see this in a real job, an older Java shop schema writes `VARCHAR2(40)`, and a missing name is found with `IS NULL`. A copied query breaks at that point.

## Definition

On Oracle the text type is `VARCHAR2`. In English it is still called `VARCHAR2`. `VARCHAR2(40)` holds a holder up to a limit of forty. The empty string, written `''`, is stored as NULL on Oracle. PostgreSQL and MySQL keep that same `''` as an empty string, with length zero. NULL there is separate, a missing value, not empty text.

A small example: pass `''` as `holder` in an `INSERT`. On Oracle, `holder IS NULL` brings that row back.

## How it works

### The limit and the name

In `VARCHAR2(n)` the `n` is a limit on the length. A name cannot grow past that limit. The limit is written so a column does not hold a whole book. Oracle also has the name `VARCHAR`, but the type you write on a new column is `VARCHAR2`. The older `VARCHAR` can change later, so shops write `VARCHAR2`. PostgreSQL writes `varchar(40)` or `text`. MySQL writes `VARCHAR(40)`. All three hold text. Do not copy the name. `VARCHAR2` is not that type on PostgreSQL. The script stops on the type and never reaches the data.

The unit of the limit depends on a database setting, bytes or characters. One Hindi letter is not one byte. Treat `40` as characters when the name is a short string such as `Meera`, and raise the limit to fit a long address. The wrong unit can reject even a short name. That detail shows up in an interview when someone asks why a length error arrived. The point to keep here is that the number is a limit, and the type name is `VARCHAR2`.

`NUMBER` is not the text type of this chapter. The sample shows `NUMBER` for the id, because Oracle often calls an integer `NUMBER`. The text question sits on `holder`. Do not turn the id into `VARCHAR2` only because another engine uses `text`. Each column keeps its own type.

### The empty string becomes NULL

Oracle stores a zero-length `VARCHAR2` as NULL. Send `''` in an `INSERT` and NULL goes into the column. `'' IS NULL` is true there. `holder = ''` does not bring those rows back, because NULL is not equal to anything, not even NULL. The equality operator is unknown on NULL, not true. Write the check with `IS NULL`. `IS NOT NULL` brings the rows that really hold text.

PostgreSQL keeps `''` as a string of length 0. `'' IS NULL` is false there. `holder = ''` brings the empty rows. On MySQL `VARCHAR`, an empty string is not NULL either. On both of those engines `NULL` is missing, and `''` is present empty text. Oracle cannot keep those two apart, on `VARCHAR2`. What you send thinking it is empty becomes missing as soon as it is saved.

`WHERE holder <> ''` leaves the NULL rows out on Oracle. The comparison fails on NULL, so "not empty" does not choose the rows you thought were empty. They are already NULL. On PostgreSQL `<> ''` removes the empty string and also drops NULL from the comparison, but the empty string exists there. That difference turns a copied query into the wrong report. One engine shows two empty names. The other shows a count of zero, because those values are NULL and `=` does not catch them.

Two NULLs are not equal to each other. `holder = holder` is not true on a NULL row either. A join will not match two rows on an empty holder. If the business must keep "no name was given" apart from "the name is missing", Oracle cannot write both with `''`. Leave one as NULL. Give the other a space or a marker word, and document that marker. A space does not have length zero, so it does not become NULL. That marker is a stand-in for the empty string, because of Oracle's limit.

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
