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

In `VARCHAR2(n)`, `n` sets the maximum length. By default on Oracle, `VARCHAR2(40)` means `40 BYTE` (`VARCHAR2(40 BYTE)`), not 40 characters—unless `NLS_LENGTH_SEMANTICS = CHAR` is set or you explicitly write `VARCHAR2(40 CHAR)`. In multi-byte UTF-8 text (where a single Hindi character can take 3 bytes), even 15 characters can overflow `40 BYTE` and raise a length error, so `VARCHAR2(40 CHAR)` is safer for international names. While Oracle also has a `VARCHAR` keyword, shops always use `VARCHAR2` because Oracle reserves the right to change `VARCHAR`'s behavior in future versions. PostgreSQL uses `varchar(40)` (always characters) or `text`, and MySQL uses `VARCHAR(40)`.

### NUMBER, DATE, and TIMESTAMP

Think of a bank ledger: you need exact paisa/cent precision, calendar dates, and sub-second audit logs. Oracle's three core non-text types are:
- **`NUMBER(p, s)`:** Exact numeric type (such as `NUMBER(10, 2)` for 10 total digits and 2 decimal places), avoiding floating-point rounding errors on money (like `NUMERIC`/`DECIMAL` in Postgres/MySQL).
- **`DATE`:** Unlike PostgreSQL and MySQL where `DATE` holds only a calendar day, Oracle's `DATE` stores **both date and time down to the second**.
- **`TIMESTAMP`:** Adds fractional seconds (microseconds/nanoseconds) for event logs, with optional `WITH TIME ZONE`.

### The empty string becomes NULL

Oracle converts any zero-length `VARCHAR2` value (`''`) into `NULL` on write. Because `NULL` is never equal to anything—`NULL = NULL` evaluates to **`UNKNOWN`**, not `true` or `false`—`'' IS NULL` evaluates to true, while `holder = ''` evaluates to `UNKNOWN` and returns zero rows. Always check for empty or missing `VARCHAR2` values with `IS NULL` (and non-empty values with `IS NOT NULL`).

By contrast, PostgreSQL and MySQL both treat `''` as a present string of length `0` (`'' IS NULL` is false, and `holder = ''` matches). That difference turns a copied query into a silent bug: `WHERE holder <> ''` on Oracle drops `NULL` rows too (`NULL <> ''` evaluates to `UNKNOWN`), whereas on PostgreSQL it excludes `''` while `NULL` still falls out of `<>`. Even `holder = holder` evaluates to `UNKNOWN` on `NULL` rows, so joins will not match on empty holders. If your business logic must distinguish "no name given" from "name is missing" on Oracle, leave one as `NULL` and use a documented marker (such as a single space or sentinel word) for the other, since a space has non-zero length and stays non-null.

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

Below are 3 worked examples on a 5-row `cards` sample table across Oracle, PostgreSQL/MySQL, and SQLite.

| id | holder | balance | issued_on |
| --- | --- | --- | --- |
| 1 | `''` (Oracle: `NULL`) | 500.00 | 2025-01-10 00:00:00 |
| 2 | Meera | 1250.50 | 2025-01-11 00:00:00 |
| 3 | Ravi | 0.00 | 2025-01-12 00:00:00 |
| 4 | `NULL` | 300.00 | 2025-01-13 00:00:00 |
| 5 | Asha | 900.25 | 2025-01-14 00:00:00 |

**Example 1 (Oracle — `VARCHAR2`, `NUMBER(10,2)`, `DATE`, and `''` -> `NULL`):**

```sql illustrative
-- Dialect: Oracle
CREATE TABLE cards (
  id NUMBER(10),
  holder VARCHAR2(40 CHAR),
  balance NUMBER(10, 2),
  issued_on DATE
);
INSERT INTO cards VALUES (1, '', 500.00, DATE '2025-01-10');
INSERT INTO cards VALUES (2, 'Meera', 1250.50, DATE '2025-01-11');
INSERT INTO cards VALUES (3, 'Ravi', 0.00, DATE '2025-01-12');
INSERT INTO cards VALUES (4, NULL, 300.00, DATE '2025-01-13');
INSERT INTO cards VALUES (5, 'Asha', 900.25, DATE '2025-01-14');

SELECT id, holder, balance FROM cards WHERE holder IS NULL ORDER BY id;
```

```output
id|holder|balance
1|NULL|500.00
4|NULL|300.00
```

On Oracle, both row `1` (`''`) and row `4` (`NULL`) match `IS NULL`, whereas `WHERE holder = ''` evaluates to `UNKNOWN` and returns 0 rows.

**Example 2 (PostgreSQL / MySQL — `''` stays an empty string, distinct from `NULL`):**

```sql illustrative
-- Dialect: PostgreSQL / MySQL
SELECT id, holder, balance FROM cards WHERE holder = '' ORDER BY id;
```

```output
id|holder|balance
1||500.00
```

On PostgreSQL and MySQL, `''` has length `0`, so `holder = ''` returns only row `1` and leaves `NULL` row `4` out.

**Example 3 (SQLite — `''` vs `NULL` and `<> ''` behavior):**

```sql
-- Dialect: SQLite
CREATE TABLE cards (id INTEGER PRIMARY KEY, holder TEXT, balance REAL);
INSERT INTO cards VALUES (1, '', 500.0), (2, 'Meera', 1250.5), (3, 'Ravi', 0.0), (4, NULL, 300.0), (5, 'Asha', 900.25);
SELECT id, COALESCE(holder, '<NULL>') AS holder_state FROM cards WHERE holder <> '' ORDER BY id;
```

```output
id|holder_state
2|Meera
3|Ravi
5|Asha
```

SQLite (like PostgreSQL/MySQL) keeps `''` as an empty string; `WHERE holder <> ''` excludes row `1` (`''`) and also drops row `4` (`NULL`, because `NULL <> ''` evaluates to `UNKNOWN`).

Try it yourself. On Oracle, why does `WHERE holder <> ''` drop both row `1` and row `4`?

:::answer
On Oracle, `''` was converted to `NULL` on insert, so both row `1` and row `4` are `NULL`. `NULL <> ''` evaluates to `UNKNOWN` (not true), so both rows fall out of the result.
:::

### Dry run

In Example 1, `DATE '2025-01-10'` is stored in Oracle's `DATE` column with midnight (`00:00:00`) because Oracle `DATE` always includes both date and time. `NUMBER(10, 2)` preserves exact decimal values like `500.00` and `300.00` (note: unformatted CLI clients like SQL*Plus may print `500` unless formatted with `TO_CHAR` or a column format). Because row `1`'s `''` is stored as `NULL`, `WHERE holder IS NULL` returns both row `1` and row `4`.

In Example 2, PostgreSQL and MySQL keep `''` as a zero-length string, so `WHERE holder = ''` returns only row `1`. In Example 3 (SQLite), `WHERE holder <> ''` drops both row `1` (`''`) and row `4` (`NULL`, since `NULL <> ''` is `UNKNOWN`), leaving rows `2`, `3`, and `5`.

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

## Practice

1. On Oracle, if an `INSERT` sets holder to `''`, what does `SELECT id FROM cards WHERE holder IS NULL` bring back in our 5-row `cards` table?

:::answer
It brings back row `1` (whose `''` was stored as `NULL`) alongside row `4` (which already holds `NULL`). `VARCHAR2` stores zero-length strings as `NULL`, so `IS NULL` is true for both, whereas `holder = ''` brings back zero rows.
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
Does `VARCHAR2(40)` count bytes or characters on Oracle, and when do `NUMBER`, `DATE`, and `TIMESTAMP` apply?
---
By default `VARCHAR2(40)` means `40 BYTE`, so use `VARCHAR2(40 CHAR)` for multi-byte UTF-8 text. Use `NUMBER(p, s)` for exact decimals, `DATE` for calendar date plus time to the second, and `TIMESTAMP` when you need fractional seconds.
:::

:::qa
How do you keep a missing name and an empty name apart on Oracle?
---
You cannot write both with `''`, because both become NULL. Leave one meaning as NULL. Write the other meaning with a marker word or a space, because a space does not have length zero. Document that marker. On PostgreSQL the split is `''` versus NULL. It does not work that way on Oracle `VARCHAR2`.
:::

### Say this in the interview:

- "Oracle `VARCHAR2` stores an empty string `''` as `NULL`, so you must check for it with `IS NULL` (`holder = ''` evaluates to `UNKNOWN` and returns 0 rows)."
- "By default `VARCHAR2(40)` measures `40 BYTE`—explicitly write `VARCHAR2(40 CHAR)` for multi-byte UTF-8 text."
- "Oracle `DATE` stores both date and time to the second (defaulting to `00:00:00`), `NUMBER(p, s)` handles exact decimals, and `TIMESTAMP` adds fractional seconds."
