---
title: Window functions
slug: window-functions
section: sql
description: SUM OVER city ke andar running total. Chennai 2 phir 5. ROW_NUMBER alag column hai.
tags: [sql, window, row-number]
code: none
---

## Why it matters

GROUP BY city ko ek row mein jod deta hai. Kabhi aapko har sale row chahiye aur uske saath city ka total bhi. Window function row ko nahi mitata. Asli job mein fee slip pe har payment dikhti hai aur side mein us student ka running total. Is lesson mein Chennai ki pehli row qty `2` hai aur running `2`. Doosri row qty `3` hai aur running `5`. Bengaluru `1` aur `1` hai.

## Definition

Window function current row ke aas-paas ki rows dekhti hai, PARTITION se group bana kar, aur original row ko output mein rehne deti hai. `SUM(qty) OVER (PARTITION BY city ORDER BY qty)` us city ki ab tak ki qty jodta hai. `ROW_NUMBER()` us partition mein `1` se number deta hai.

Mess slip socho. Har plate alag line pe rehti hai. Side ka column batata hai ki us city ki plates ab tak kitni ho chuki hain. GROUP BY woh alag lines mita deta.

MySQL aur Postgres is shape pe agree karte hain jab engine window functions jaanta ho. MySQL 8.0 se pehle `OVER` nahi tha. Postgres aur SQLite yeh script chala lete hain. MySQL 8 bhi. Purane MySQL pe yahi query error hai. SQLite is CI ka engine hai.

## Example

Brute force total alag query se nikalta hai aur app mein jodta hai. Better ek GROUP BY total nikalta hai aur join se wapas chipkata hai. Optimal window hai, kyunki ek SELECT row bhi rakhti hai aur total bhi.

Teen sale rows hain.

| city | qty |
| --- | --- |
| Chennai | 2 |
| Chennai | 3 |
| Bengaluru | 1 |

```sql
CREATE TABLE sale (city TEXT NOT NULL, qty INTEGER NOT NULL);
INSERT INTO sale VALUES ('Chennai', 2), ('Chennai', 3), ('Bengaluru', 1);
SELECT city, qty, SUM(qty) OVER (PARTITION BY city ORDER BY qty) AS running
FROM sale ORDER BY city, qty;
```

**Expected output**

```output
city|qty|running
Bengaluru|1|1
Chennai|2|2
Chennai|3|5
```

`ORDER BY qty` window ke andar running sum banata hai. Partition badalte hi jod reset hoti hai. Bengaluru akela `1` hai. Chennai pehle `2`, phir `2+3=5`.

```sql
CREATE TABLE sale (city TEXT NOT NULL, qty INTEGER NOT NULL);
INSERT INTO sale VALUES ('Chennai', 2), ('Chennai', 3), ('Bengaluru', 1);
SELECT city, qty, ROW_NUMBER() OVER (PARTITION BY city ORDER BY qty) AS rn
FROM sale ORDER BY city, qty;
```

**Expected output**

```output
city|qty|rn
Bengaluru|1|1
Chennai|2|1
Chennai|3|2
```

`ROW_NUMBER` jod nahi karta. Woh `1`, phir `2` likhta hai. Chennai ki doosri row ka number `2` hai, running `5` nahi.

| city | qty |
| --- | --- |
| Chennai | 2 |
| Chennai | 3 |
| Bengaluru | 1 |

Input wahi teen rows hain. Doosri query unhe dobara banati hai, kyunki har script ka naya database hota hai. Pehli query ka `5` doosri query mein nahi aata. `rn` ek naya column hai. Chennai ki pehli line number `1` hai. Doosri line number `2` hai. Bengaluru number `1` hai kyunki uska partition alag hai. Partition reset number ko bhi reset karta hai, jaise running sum reset hoti hai. Postgres yeh number `1` se shuru karta hai. MySQL 8 bhi. SQLite bhi. MySQL 5.7 `ROW_NUMBER` ko nahi jaanta. Result ka `ORDER BY city, qty` Bengaluru ko upar lata hai. Window ka `ORDER BY qty` partition ke andar sort karta hai. Dono ORDER BY ek kaam nahi hain. Agar qty barabar ho to `ROW_NUMBER` phir bhi alag number deta hai, tie pe bhi. Is lesson mein qty barabar nahi hai, isliye order seedha hai. `2` phir `3` Chennai mein. Running `2` phir `5`. Number `1` phir `2`. In teen numbers ko ek mat samjho.

Dobara padho. Input teen rows hain. Pehli query unhe mitati nahi. Output bhi teen rows hain. GROUP BY hota to do rows hote, Chennai ka sum `5` ek hi line pe. Window `5` ko teesri line pe rakhta hai aur pehli Chennai line `2` rehne deti hai. Yahi farq hai. Postgres `OVER` ko standard maanta hai. MySQL 8 bhi. MySQL 5.7 is query ko nahi jaanta. SQLite CI yahi teen lines print karta hai. Agar aap `ORDER BY` window se hata do to sum poori partition ka ho sakta hai, running nahi. Is script mein `ORDER BY qty` hai, isliye `2` phir `5`.

## Dry run

Rows insert ke order se Chennai `2`, Chennai `3`, Bengaluru `1` hain. Output `ORDER BY city, qty` Bengaluru ko pehle lata hai. Bengaluru ke partition mein ek hi row hai, running `1`, number `1`. Chennai ke partition mein chhoti qty `2` pehle aati hai. Running `2`. Number `1`. Badi qty `3` baad mein. Running `2+3=5`. Number `2`. HAVING yahan nahi hai. Filter nahi hai. Teen rows teen lines hain. Pipe cells ke beech hai. Header `city|qty|running` pehli query ka hai aur `city|qty|rn` doosri query ka. `5` sum hai. `2` usi row ka number hai. Dono ko ek column mat banao. SQLite yahi pipe table deta hai. Postgres aur MySQL 8 isi shape pe chalenge. MySQL 5.7 `OVER` pe ruk jaayega. Qty badlo to `5` purana ho jaata hai. Dubara jodo. Unit alag rakho yahan.

## Common mistakes

- Window ko GROUP BY samajhna. Rows yahan nahi mit-ti.
- `ROW_NUMBER` ko running sum samajhna. `2` number hai, `5` sum hai.
- MySQL 5.7 pe `OVER` chalane ki ummeed karna.
- Window ke `ORDER BY` ko result ke `ORDER BY` se ek maanna. Dono alag kaam hain.

## Summary

- **Row rehti hai.** Teen input rows, teen output rows.
- **Running.** Chennai `2`, phir `5`. Bengaluru `1`.
- **Number.** `ROW_NUMBER` Chennai pe `1` phir `2` likhta hai.
- **Engine.** SQLite CI chalata hai. Postgres aur MySQL 8 `OVER` jaante hain. MySQL 5.7 nahi.
- **GROUP BY.** Woh Chennai ko ek row bana deta. Window nahi.

Agla hisa keys hai, jahan primary key duplicate row rokta hai.

## Practice

1. Chennai ki doosri row ka running kya hai?

:::answer
`5`. Partition city hai. Pehli Chennai qty `2` hai, doosri `3`. `2+3=5`. `ROW_NUMBER` usi row pe `2` hai, sum nahi.
:::

2. GROUP BY city kitni output rows deta, is input pe?

:::answer
Do. Bengaluru ek, Chennai ek. Window teen rows rakhta hai. Yahi farq hai. Sum `5` GROUP BY mein akela hota hai, window mein aakhri Chennai line pe.
:::

3. CI kaun sa engine hai?

:::answer
SQLite. Postgres aur MySQL 8 isi `OVER` ko chala lete hain. MySQL 5.7 `OVER` nahi jaanta. Pipe table SQLite ka result hai.
:::

## Interview Q&A

:::qa
Window function GROUP BY se alag kaise hai?
---
GROUP BY city do Chennai rows ko ek row bana deta hai. Window unhe alag rehne deta hai aur side mein total likhta hai. Is lesson mein output teen lines hai. Chennai ki running pehle `2` hai, phir `5`. Bengaluru `1` hai. Agar aapko sirf city ka total chahiye, GROUP BY kaafi hai.
:::

:::qa
SUM OVER ORDER BY qty kya karta hai?
---
Partition city hai. Us city ki rows qty ke order mein jodti hain. Chennai pe `2`, phir `2+3=5`. Bina `ORDER BY` ke window poori partition ka ek sum de sakta hai, running nahi. Is script mein order hai, isliye do alag numbers hain.
:::

:::qa
ROW_NUMBER running sum kyun nahi hai?
---
Woh `1` se ginta hai, jodta nahi. Chennai ki doosri row ka number `2` hai. Usi row ka running `5` hai. Dono columns alag sawal hain. Interview mein bolo kaun sa function hai, phir partition, phir order.
:::

:::qa
MySQL aur Postgres yahan kahan alag hain?
---
Postgres aur SQLite yeh `OVER` chala lete hain. MySQL 8 bhi. MySQL 5.7 `OVER` ko syntax error maanta hai. Default isolation ka farq is query ko nahi badalta, kyunki yahan transaction ka doosra session nahi hai. CI SQLite hai, isliye pipe table wahi hai.
:::

:::qa
Output teen rows kyun hai?
---
SELECT ne koi row nahi hatayi. Window aggregate bhi row nahi mitata. GROUP BY mitata hai. Bengaluru aur do Chennai lines teeno print hoti hain. Header ke neeche har line ek input row hai, extra column ke saath.
:::

## Problems

Docs kholo aur `OVER` ka page padho. Yahan practice links hain.

1. [PostgreSQL window tutorial](https://www.postgresql.org/docs/current/tutorial-window.html)
2. [PostgreSQL window functions](https://www.postgresql.org/docs/current/functions-window.html)
3. [SQLite window functions](https://www.sqlite.org/windowfunctions.html)
4. [MySQL window functions](https://dev.mysql.com/doc/refman/8.4/en/window-functions.html)
5. [MySQL window descriptions](https://dev.mysql.com/doc/refman/8.4/en/window-function-descriptions.html)
6. [PostgreSQL SELECT](https://www.postgresql.org/docs/current/sql-select.html)
