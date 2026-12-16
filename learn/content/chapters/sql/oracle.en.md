---
title: "Oracle"
slug: oracle
section: sql
description: "Oracle is a relational database. The SQL you know stays the core. The type, the empty string, the sequence, and the page syntax change."
tags: ["oracle", "varchar2", "sequence"]
code: none
template: concept
---

## Why it matters

SQL that ran correctly on SQLite can break on Oracle, because an empty string is saved there as NULL. The page line is different too, because the usual LIMIT does not do that job there. The core of table, row, and SELECT is still the SQL you already write. An interviewer asks about VARCHAR2, the empty string, NEXTVAL, and FETCH FIRST as separate questions. Where you'll see this in a real job: many Java shops still run Oracle, and the JDBC URL is a shape, not the name of a real host.

## Definition

Oracle is a relational database. You write tables, rows, and SQL in it. The English name is Oracle Database. The SQL you know is the core: SELECT, INSERT, WHERE, and JOIN. Four things change. The type name, the empty string, the number for a new row, and the line that asks for the first page.

Tiny example: `''` is NULL on Oracle. PostgreSQL and MySQL keep that same `''` as an empty string. NULL there is separate, a missing value, not empty text.

## How it works

### An empty string becomes NULL

Oracle stores a zero-length VARCHAR2 as NULL. Send `''` in an INSERT and the column receives NULL. `'' IS NULL` is true there. `name = ''` does not bring those rows back, because NULL is not equal to anything, not even NULL. Write the check with `IS NULL`. PostgreSQL keeps `''` as a string of length 0, and `'' IS NULL` is false. On MySQL VARCHAR, an empty string is not NULL either. This is the fact that breaks a copied query. `WHERE name <> ''` on Oracle drops the rows whose name is NULL, and the ones you thought were empty were already NULL. SQLite, which is this site's runner, does not turn an empty string into NULL. So this page does not run that rule. If it did, the output would lie.

### VARCHAR2, varchar, and VARCHAR

On Oracle you write the text type as `VARCHAR2(n)`. The `n` is a length limit. Oracle also has the name VARCHAR, and the type you write is VARCHAR2. PostgreSQL writes `varchar`. MySQL writes `VARCHAR`. All three hold text. Do not copy the name. `VARCHAR2` is not that type on PostgreSQL. SQLite accepts `TEXT` in the script this page runs, so the shared example uses `TEXT`. The limit is written so a name column does not receive a whole book. If the limit uses the wrong engine's syntax, the script stops on the type and never reaches the data.

### NEXTVAL, identity, and AUTO_INCREMENT

On Oracle a new id comes from a sequence. `card_seq.NEXTVAL` returns the next number. Two sessions receive different numbers. `CURRVAL` is the previous number in that same session. Do not write `max(id) + 1`. Two sessions will read the same max and build the same id. PostgreSQL often writes `GENERATED AS IDENTITY`, or the older `serial`, which creates a sequence for you. MySQL writes `AUTO_INCREMENT` on the column. All three mean a new number. The place is different. On Oracle the number lives in a sequence outside the table, so the insert asks it for `NEXTVAL`. The other two engines keep the counter in the column definition. Portable SQL forgets that split.

### The page, DUAL, and the shape of the URL

On Oracle 12c the first page is `ORDER BY id FETCH FIRST 2 ROWS ONLY`. Without `ORDER BY`, "first" rows have no meaning. Older Oracle used `ROWNUM`. That number is applied before `ORDER BY` in the same query level, so a direct `ROWNUM` can keep the wrong rows unless the query is nested. FETCH FIRST replaces that habit. PostgreSQL and MySQL usually write `LIMIT 2`. Oracle writes `SELECT 1 FROM DUAL`. DUAL is a one-row table, so a SELECT has a FROM. PostgreSQL can run `SELECT 1` with no FROM. MySQL can too. `FROM DUAL` on PostgreSQL looks for a table named dual. The JDBC URL `jdbc:oracle:thin:@host:1521/service` is a shape. `host` is a placeholder, not a real machine this page claims. `1521` is the usual listener port. `service` is the service name. The thin driver speaks Oracle's protocol from Java. Connecting from Java is the next chapter. Here the URL is only the shape.

| | Oracle | PostgreSQL | MySQL |
| --- | --- | --- | --- |
| What it is | A relational database still common in Java shops | A relational database that keeps an empty string | A relational database with auto increment on the column |
| Syntax | `VARCHAR2`, `NEXTVAL`, `FETCH FIRST`, `DUAL` | `varchar`, identity or `serial`, `LIMIT` | `VARCHAR`, `AUTO_INCREMENT`, `LIMIT` |
| When to use | When the shop already runs Oracle | When the empty string and `LIMIT` belong on that engine | When the shop already runs MySQL |
| Speed or memory | A new id comes from a sequence call, outside the row | A new id comes from identity, on the row definition | A new id comes from auto increment, on the column |
| Common pitfall | `''` becomes NULL | `FROM DUAL` looks for a table named dual | Oracle's `NEXTVAL` is not the syntax here |

Write the page, the id, and the empty-string check in the engine the shop already runs, because a copied `LIMIT` or a copied `''` check fails on Oracle.

## Example

The shared script is the core SQLite can run. Guess which name and which fee come back, before you read the output.

```sql
CREATE TABLE card (id INTEGER PRIMARY KEY, name TEXT, fee INTEGER);
INSERT INTO card (id, name, fee) VALUES (1, 'Meera', 40);
SELECT name, fee FROM card;
```

**Expected output**

```output
name|fee
Meera|40
```

`Meera` and `40` are the row the insert wrote. The header `name|fee` is the runner's format. This is not Oracle-only syntax. It is the core. The lines below are Oracle's. There is no output after them, because SQLite would not tell the truth about `''`, DUAL, `VARCHAR2`, or `NEXTVAL`.

```sql illustrative
SELECT CASE WHEN '' IS NULL THEN 'null' ELSE 'empty' END FROM DUAL;
```

```sql illustrative
CREATE SEQUENCE card_seq START WITH 1;
CREATE TABLE card (
  id NUMBER,
  name VARCHAR2(40)
);
INSERT INTO card (id, name) VALUES (card_seq.NEXTVAL, 'Meera');
SELECT name FROM card ORDER BY id FETCH FIRST 2 ROWS ONLY;
```

Try it yourself. On Oracle a name was saved from `''`, which means it is NULL. How many rows does `WHERE name = ''` return?

:::answer
Zero. NULL is not equal to `''`, so that comparison is not true. Look for an empty name with `IS NULL`. On PostgreSQL and MySQL, `''` stays an empty string, not NULL, so `= ''` can return a different answer there.
:::

## Common mistakes

- Treating `''` as an empty string on Oracle and searching with `= ''`.
- Pasting `VARCHAR2` into a PostgreSQL or MySQL script.
- Building a new id with `max(id) + 1`, so two sessions take one number.
- Treating old `ROWNUM`, applied before `ORDER BY`, as the first rows.
- Calling `jdbc:oracle:thin:@host:1521/service` the URL of a real machine.

## Summary

- **Core.** SELECT, INSERT, WHERE, and JOIN do the same work on Oracle.
- **Empty string.** Oracle stores `''` as NULL. PostgreSQL and MySQL keep an empty string.
- **Type.** Oracle uses `VARCHAR2`. PostgreSQL uses `varchar`. MySQL uses `VARCHAR`.
- **Id.** Oracle asks for `NEXTVAL`. PostgreSQL uses identity or `serial`. MySQL uses `AUTO_INCREMENT`.
- **Page.** Oracle 12c writes `FETCH FIRST`. PostgreSQL and MySQL write `LIMIT`.

The next chapter is JDBC. Java will send SQL to this database there, and the URL stays a shape until the host is real.

## Practice

1. On PostgreSQL, is `''` NULL or an empty string? What does that same quote become on Oracle?

:::answer
On PostgreSQL, `''` is an empty string, length 0, and `IS NULL` is false. MySQL VARCHAR does the same. On Oracle that quote is saved as NULL. Search with `IS NULL`, not with `= ''`.
:::

2. You want two rows, ordered by id. What does Oracle 12c write, and what does MySQL write?

:::answer
Oracle 12c writes `ORDER BY id FETCH FIRST 2 ROWS ONLY`. MySQL and PostgreSQL usually write `ORDER BY id LIMIT 2`. Without `ORDER BY`, first rows have no meaning. Old `ROWNUM` can be applied before the sort, which is why FETCH FIRST replaces that habit.
:::

## Interview Q&A

:::qa
What does Oracle do with an empty string?
---
Oracle stores a zero-length VARCHAR2 as NULL. `'' IS NULL` is true. `name = ''` does not return those rows, because NULL is not equal to any value. Write `IS NULL`. PostgreSQL and MySQL keep `''` as an empty string, separate from NULL. SQLite keeps an empty string too, so this page does not run that check.
:::

:::qa
How is a new id built on Oracle, PostgreSQL, and MySQL?
---
Oracle asks `sequence_name.NEXTVAL` for the next number. Two sessions receive different numbers. `max(id) + 1` can hand both the same max. PostgreSQL uses identity or the older `serial`. MySQL puts `AUTO_INCREMENT` on the column. All three give a new number. The place and the syntax differ.
:::

:::qa
What is DUAL, and how is FETCH FIRST different from LIMIT?
---
DUAL is Oracle's one-row table, so `SELECT 1 FROM DUAL` has a FROM. PostgreSQL and MySQL can run `SELECT 1` with no FROM. Oracle 12c asks for a page with `FETCH FIRST 2 ROWS ONLY`, together with `ORDER BY`. PostgreSQL and MySQL usually write `LIMIT`. Old `ROWNUM` can be applied before the sort.
:::

:::qa
What shape is an Oracle JDBC URL?
---
The shape is `jdbc:oracle:thin:@host:1521/service`. `host` is a placeholder, not a real machine. `1521` is the usual listener port. `service` is the service name. The thin driver speaks Oracle's protocol from Java. This page does not connect. Sending SQL from Java is the next chapter, and the URL is real only when the host is real.
:::
