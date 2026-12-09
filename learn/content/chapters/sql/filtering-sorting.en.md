---
title: "Filtering and sorting"
slug: filtering-sorting
section: sql
description: "WHERE keeps the rows that pass, and ORDER BY sets the print order."
tags: ["sql","where","order-by","like"]
code: none
---

## Why it matters

A table grows past the two rows you can see at once. You need the rows that pass a test, and you need them in a stable order. WHERE keeps rows. ORDER BY sorts the rows that remain. Where you'll see this in a real job: a list of dishes in one city, cheapest first, not the whole menu. An interviewer asks which row failed the test, and why Dosa and dosa are not the same on every engine.

## Definition

A filter keeps a row only when the test is true. WHERE is that test. AND means both sides must pass. OR means one side is enough. This chapter's first query uses AND. It keeps a dish only when the city is Chennai and the price is under 50.

ORDER BY sets the print order after the filter. ORDER BY price, name sorts by price first. When two prices match, it sorts those rows by name. LIMIT would cut the list after that sort. This script does not use LIMIT. It prints every row that passed.

The second query uses LIKE. LIKE 'd%' means the name starts with d. The % means the rest of the name can be anything. In this SQLite run, LIKE is case-insensitive for ASCII letters, so Dosa and dosa both match. idli does not match, because it does not start with d.

Postgres LIKE is case-sensitive. LIKE 'd%' returns dosa and does not return Dosa. ILIKE is the Postgres form that ignores case. MySQL follows the column collation. The usual utf8mb4 collation is case-insensitive, so LIKE 'd%' matches both spellings. A binary collation does not. The pipe table under the second script is the SQLite result, not the Postgres result.

Plain = on text is a different test. SQLite compares = with a binary collation, so 'Chennai' does not equal 'chennai'. Postgres = is case-sensitive too. MySQL = follows the collation, and the usual collation matches those two spellings. Do not copy a MySQL = result onto Postgres.

## Example

Brute force is memorising the printed rows, the better step writes the input table first, and the optimal step is the query the build runs, with the output table under it.

Three dishes. The filter keeps the Chennai rows whose price is under 50, cheapest first.

| id | name | price | city |
| --- | --- | --- | --- |
| 1 | dosa | 120 | Bengaluru |
| 2 | idli | 40 | Chennai |
| 3 | vada | 30 | Chennai |

```sql
CREATE TABLE dish (id INTEGER PRIMARY KEY, name TEXT NOT NULL, price INTEGER NOT NULL, city TEXT NOT NULL);
INSERT INTO dish VALUES (1, 'dosa', 120, 'Bengaluru'), (2, 'idli', 40, 'Chennai'), (3, 'vada', 30, 'Chennai');
SELECT name, price FROM dish WHERE city = 'Chennai' AND price < 50 ORDER BY price, name;
```

**Expected output**

```output
name|price
vada|30
idli|40
```

Walk the three input rows. dosa is Bengaluru and the price is 120. The city test fails, and the price test fails too. AND needs both, so dosa is out. idli is Chennai and the price is 40. Both tests pass. vada is Chennai and the price is 30. Both tests pass. ORDER BY price puts 30 before 40, so the lines are vada|30 and then idli|40. The names are not the sort key here, because the prices differ. The SELECT prints name and price only. id and city are not in the output.

On this CI run, LIKE 'd%' is SQLite, so Dosa and dosa both match.

| id | name |
| --- | --- |
| 1 | dosa |
| 2 | Dosa |
| 3 | idli |

```sql
CREATE TABLE dish (id INTEGER PRIMARY KEY, name TEXT NOT NULL);
INSERT INTO dish VALUES (1, 'dosa'), (2, 'Dosa'), (3, 'idli');
SELECT name FROM dish WHERE name LIKE 'd%' ORDER BY name;
```

**Expected output**

```output
name
Dosa
dosa
```

This second script is a new database. The three names are dosa, Dosa, and idli. LIKE 'd%' keeps Dosa and dosa. idli fails the pattern. ORDER BY name then sorts the two matches. In this binary order, uppercase D comes before lowercase d, so the lines are Dosa and then dosa. Postgres would keep only dosa for LIKE 'd%'. The fence matches SQLite, which keeps both.

Text in the test needs quotes. city = 'Chennai' is text. price < 50 is a number, so 50 has no quotes. A missing quote is a syntax error, not a row that failed the test.

## Dry run

First query, three rows in. dosa fails the city and fails the price. idli passes both. vada passes both. Sort the survivors by price: 30 then 40. Print vada|30, then idli|40. Second query, new table. dosa matches 'd%'. Dosa matches 'd%' on SQLite. idli does not. Sort the matches by name and print Dosa, then dosa. If the LIKE had been 'D%', SQLite would still match both, because this ASCII LIKE ignores case. Postgres LIKE 'D%' would match Dosa and would not match dosa. MySQL with the usual case-insensitive collation would match both. The printed pair is the SQLite pair.

## Common mistakes

- Dropping one side of AND and then wondering why dosa at 120 is still there. Both tests are required.
- Expecting the output to include id and city. The SELECT list is name and price.
- Treating this LIKE result as a Postgres result. Postgres LIKE 'd%' returns dosa only.
- Sorting in your head by the input order. The first output follows price, so vada is before idli even though idli was inserted first.
- Writing = when you meant a prefix. = 'd' matches only the exact text d. LIKE 'd%' matches a name that starts with d.

## Summary

- **WHERE.** A row stays only when the test is true. dosa fails Chennai and fails price < 50.
- **AND.** Both sides must pass. idli and vada pass. dosa does not.
- **ORDER BY.** price, name prints vada at 30 before idli at 40.
- **LIKE.** On this SQLite run, 'd%' keeps Dosa and dosa. Postgres LIKE keeps dosa only.
- **Engines.** MySQL's usual collation ignores case. Postgres LIKE does not. The fence is SQLite.

The next chapter adds the Chennai quantities into one total, and drops a city after the total.

## Practice

1. Why is dosa missing from the first output?

:::answer
dosa is in Bengaluru, and its price is 120. WHERE asks for Chennai and for a price under 50. AND needs both. dosa fails both tests, so the output has vada and idli only.
:::

2. Why is vada printed before idli?

:::answer
ORDER BY price, name sorts by price first. vada is 30 and idli is 40, so vada is the first line. The names would matter only when two prices were equal.
:::

3. Which names does LIKE 'd%' keep in this SQLite run?

:::answer
Dosa and dosa. idli does not start with d, so it is out. The output order is Dosa then dosa, because ORDER BY name puts uppercase D before lowercase d.
:::

4. What would Postgres print for that same LIKE?

:::answer
Postgres LIKE is case-sensitive, so LIKE 'd%' returns dosa and does not return Dosa. ILIKE is the case-insensitive form. The fence in this chapter is the SQLite result, which has both spellings.
:::

## Interview Q&A

:::qa
What is the difference between WHERE and ORDER BY?
---
WHERE decides which rows stay. ORDER BY decides the order of the rows that stayed. In the first query, WHERE removes dosa. ORDER BY price puts vada before idli. A sort does not remove a row, and a filter does not choose the print order.
:::

:::qa
Why do both Chennai rows survive while dosa does not?
---
The test is city = 'Chennai' AND price < 50. idli is Chennai at 40. vada is Chennai at 30. Both sides pass for each of them. dosa is Bengaluru at 120, so both sides fail. AND does not keep a row that passes only one side.
:::

:::qa
Why does the second output show Dosa and dosa?
---
The build runs SQLite. SQLite's ASCII LIKE is case-insensitive, so LIKE 'd%' matches Dosa and dosa. ORDER BY name then prints Dosa first, because uppercase D sorts before lowercase d in this binary order. idli never matches the pattern.
:::

:::qa
Where do MySQL and Postgres disagree on this pattern?
---
Postgres LIKE is case-sensitive, so LIKE 'd%' returns dosa only. ILIKE ignores case. MySQL uses the column collation. The usual utf8mb4 collation is case-insensitive and matches both spellings. A binary collation does not. Do not paste the SQLite fence into a Postgres answer.
:::

:::qa
How is = different from LIKE?
---
= asks for the whole value. city = 'Chennai' keeps only that exact city. LIKE 'd%' asks for a prefix, and % stands for the rest. = 'd' would not keep dosa, because dosa is not the one letter d. On SQLite, = is also case-sensitive, while this ASCII LIKE is not.
:::

:::qa
What would OR change in the first query?
---
OR keeps a row when one side passes. city = 'Chennai' OR price < 50 would still drop nothing that is Chennai, and it would also keep a cheap dish from another city. dosa would still fail both sides. The script uses AND, so a row needs the city and the price together.
:::

## Problems

Read these next. They are the official pages for WHERE, ORDER BY, and pattern matching on each engine.

1. [PostgreSQL SELECT](https://www.postgresql.org/docs/current/sql-select.html)
2. [PostgreSQL pattern matching](https://www.postgresql.org/docs/current/functions-matching.html)
3. [PostgreSQL sorting](https://www.postgresql.org/docs/current/queries-order.html)
4. [MySQL pattern matching](https://dev.mysql.com/doc/refman/8.4/en/pattern-matching.html)
5. [MySQL SELECT](https://dev.mysql.com/doc/refman/8.4/en/select.html)
6. [SQLite expressions](https://www.sqlite.org/lang_expr.html)
7. [SQLite SELECT](https://www.sqlite.org/lang_select.html)
