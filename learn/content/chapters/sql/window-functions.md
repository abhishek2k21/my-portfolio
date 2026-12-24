---
title: "Window functions"
slug: window-functions
section: sql
description: "Window har sale rakhta hai aur uske saath running total jodta hai."
tags: ["sql","window","over","row-number"]
code: none
---

## Why it matters

`GROUP BY` Chennai ki dono sales ko ek summary row mein samet deta hai, lekin kai baar aapko har individual sale bhi chahiye hoti hai aur uske bagal mein ek running total bhi. Window function related rows ke ek set par calculation karta hai, bina un rows ko mitaye. Real-world job mein yeh payments ya orders ki list mein dikhta hai jahan har line dikhti rehti hai aur agle column mein running total chalta hai; interviews mein poochha jaata hai ki pehli Chennai line `2` aur doosri `5` kyun dikhati hai, aur yeh numbers row numbers kyun nahi hain.

## Definition

**Window** un rows ka set hai jinhe function current row ke hisaab se dekh sakta hai, jabki har row final result mein bani rehti hai. `OVER` us window ko define karta hai: `PARTITION BY city` rows ko har city ke hisaab se alag partitions mein baant deta hai bina kisi row ko delete kiye, aur `OVER` ke andar ka `ORDER BY` har partition ke andar rows ko sort karta hai. Dhyan rahe ki yeh inner `ORDER BY` sirf window calculation ka order set karta hai—final output ka print order ab bhi `SELECT` ke end wale `ORDER BY` se decide hota hai.

`SUM(qty) OVER (PARTITION BY city ORDER BY qty)` ek running total nikaalta hai kyunki `OVER` ke andar `ORDER BY qty` diya gaya hai, jisse default frame partition ki pehli row se current row tak chalta hai. Agar andar `ORDER BY` na hota, to wahi `SUM` Chennai ki har row par poora city total (`5`) dikha deta; is script mein inner `ORDER BY` hai, isliye Chennai pehle `2` aur phir `5` dikhata hai.

`ROW_NUMBER()` quantities ko jodne ke bajay har partition ke andar `1` se shuru hone wali ek sequential position likhta hai. Agar do quantities barabar bhi hotin, tab bhi `ROW_NUMBER()` alag numbers hi deta (`RANK()` tie hone par same number share karta hai, halanki is data mein koi tie nahi hai). Yaad rakhein ki pehle result ka `5` ek running sum hai, jabki doosre result ka `2` ek row position hai—dono bilkul alag cheezein hain.

MySQL 8, Postgres, aur SQLite teeno `OVER` support karte hain (purana MySQL 5.7 nahi karta). Kyunki build runner har script ko ek naye SQLite database par chalata hai, doosri script teenon sales ko dubara shuru se insert karti hai aur pehli query ka kuch bhi carry over nahi hota.

## Example

Brute force total SQL ke bahar doosre pass mein jodta hai, better step group total nikalta hai aur use join se wapas chipkata hai, aur optimal step ek window hai, kyunki ek SELECT row bhi rakhti hai aur total bhi jodti hai.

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

Input order Chennai 2, Chennai 3, Bengaluru 1 hai. Result order ORDER BY city, qty hai, isliye Bengaluru pehle aata hai. Bengaluru ke partition mein ek row hai. qty 1 hai aur running sum 1 hai. Chennai ka partition qty se sorted hai, isliye 2, 3 se pehle aata hai. Pehli Chennai row sirf 2 dekhti hai, isliye running 2 hai. Doosri 2 aur 3 dekhti hai, isliye running 5 hai. Teen input rows, teen output rows. GROUP BY do rows print karta. Window ne unhe collapse nahi kiya.

OVER ke andar ORDER BY qty running sum banata hai. Partition badalte hi sum reset hoti hai. Bengaluru akela 1 hai. Chennai 2 hai, phir 2+3=5.

| city | qty |
| --- | --- |
| Chennai | 2 |
| Chennai | 3 |
| Bengaluru | 1 |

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

ROW_NUMBER jod nahi karta. Woh 1 likhta hai, phir 2. Chennai ki doosri row number 2 hai, running 5 nahi.

Doosri script table phir se banati hai, kyunki har script ka naya database hota hai. Pehli query ka 5 yahan nahi aata. rn naya column hai. Bengaluru number 1 hai kyunki uska partition alag hai. Chennai ki pehli line number 1 hai. Chennai ki doosri line number 2 hai. Partition number ko bhi reset karta hai, jaise running sum reset hoti hai. Postgres yeh number 1 se shuru karta hai. MySQL 8 bhi. SQLite bhi. MySQL 5.7 ROW_NUMBER ko nahi jaanta. Result ka ORDER BY city, qty Bengaluru ko upar lata hai. Window ka ORDER BY qty partition ke andar sort karta hai. Woh do ORDER BY alag kaam hain. Agar do qty barabar hoti, to ROW_NUMBER phir bhi alag numbers deta. Is lesson mein qty barabar nahi hai, isliye order seedha hai: Chennai mein 2 phir 3, running 2 phir 5, numbers 1 phir 2. In teen numbers ko ek column mat samjho.

## Dry run

Insert ka order Chennai 2, Chennai 3, Bengaluru 1 hai. Output ORDER BY city, qty Bengaluru ko pehle print karta hai. Uske partition mein ek row hai, isliye running 1 hai aur row number 1 hai. Chennai mein chhoti qty 2 pehle aati hai. Running 2 hai. Row number 1 hai. Badi qty 3 uske baad aati hai. Running 2+3 hai, matlab 5. Row number 2 hai. HAVING nahi hai aur WHERE nahi hai. Teen rows teen lines rehti hain. Cells ke beech pipe hai. Pehla header city|qty|running hai. Doosra header city|qty|rn hai. 5 sum hai. Number column ka 2 position hai. Unhe ek column mein mat jodo. SQLite yeh pipe tables print karta hai. Postgres aur MySQL 8 yahi shape chalate hain. MySQL 5.7 OVER pe ruk jaata hai. Qty badlo to purana 5 galat ho jaata hai. Quantities phir se jodo.

## Common mistakes

- GROUP BY ki shape expect karna. Window teen lines rakhta hai. Collapse do rakhta.
- 5 ko row number padhna. 5, 2 plus 3 hai. Usi sale ka row number doosri query mein 2 hai.
- Do ORDER BY clauses ko milana. OVER ke andar wala partition sort karta hai. End wala print sort karta hai.
- Pehli script ka 5 doosri script mein le jaana. Doosri script naye database pe rows phir se insert karti hai.
- Ise MySQL 5.7 pe chalana. OVER MySQL 8 mein aata hai. Postgres aur SQLite ke paas pehle se hai.

## Summary

- **Row rakho.** Window value jodta hai aur sale ko nahi mitata. Teen rows teen lines rehti hain.
- **Running sum.** Chennai 2 dikhata hai, phir 5. Bengaluru 1 dikhata hai. Sum city ke saath reset hoti hai.
- **Frame.** OVER ke andar ORDER BY sum ko current row tak badhata hai. Bina uske dono Chennai lines 5 dikhati.
- **Row number.** ROW_NUMBER har city mein 1 se shuru hota hai. Chennai ki doosri line 2 hai, jo sum 5 nahi hai.
- **Engines.** Postgres, MySQL 8, aur SQLite OVER samajhte hain. MySQL 5.7 nahi samajhta. Build SQLite chalata hai.

Agle chapter woh key hai jo ek row ko pehchanti hai, aur woh key jo doosri table ki row ki taraf point karti hai.

## Practice

1. Pehli Chennai line running 2 kyun dikhati hai, 5 kyun nahi?

:::answer
OVER ke andar ORDER BY qty Chennai ko 2 phir 3 sort karta hai. Frame current row tak ki rows leta hai. Pehli row sirf 2 dekhti hai, isliye running 2 hai. Agli row 2 aur 3 dekhti hai, isliye running 5 hai.
:::

2. Wahi teen rows pe ROW_NUMBER kya print karta hai?

:::answer
Bengaluru 1 hai. Chennai ki qty 2 bhi 1 hai, kyunki number us city mein phir se shuru hota hai. Chennai ki qty 3, 2 hai. Header city|qty|rn hai. Inme se koi number sum 5 nahi hai.
:::

3. Output lines teen kyun hain, do kyun nahi?

:::answer
Window group ko collapse nahi karta. PARTITION BY city sirf yeh decide karta hai ki function kaun si rows dekhe. GROUP BY ek Chennai row print karta. Yeh SELECT dono Chennai sales aur Bengaluru sale print karta hai.
:::

4. Doosre output mein 5 kyun nahi hai?

:::answer
Doosri script naye database pe chalti hai aur teen rows phir se insert karti hai. Woh ROW_NUMBER select karti hai, SUM nahi. 5 pehli query ke running column ka tha aur is result mein nahi hai.
:::

## Interview Q&A

:::qa
Window GROUP BY se alag kaise hai?
---
GROUP BY har city ko ek row mein jod deta hai. Window har sale rakhta hai aur uske saath calculation jodta hai. Is input pe GROUP BY city do rows lautaata. Dono window queries teen rows lauti hain: Bengaluru 1, Chennai 2, aur Chennai 3.
:::

:::qa
Running total 2 phir 5 kyun hai?
---
PARTITION BY city Chennai ko alag karta hai. OVER ke andar ORDER BY qty 2 ko 3 se pehle rakhta hai. Default frame partition ki shuruat se current row tak jodta hai. Pehli Chennai row 2 pe sum hoti hai. Doosri 2 aur 3 jodti hai, matlab 5. Bengaluru alag partition hai, isliye uski running value 1 hai, Chennai ke sum ka hissa nahi.
:::

:::qa
OVER ke andar ORDER BY na ho to Chennai ki lines kya dikhayengi?
---
SUM(qty) OVER (PARTITION BY city) ke andar order nahi hai, isliye har Chennai row poora city total dekhti hai. Dono Chennai lines 5 dikhati. Script mein ORDER BY qty hai, isliye aap badhta hua 2 phir 5 dekhte ho. Print wala ORDER BY alag clause hai aur woh frame nahi banata.
:::

:::qa
5 aur row number 2 mein kya farak hai?
---
5 quantities 2 aur 3 ka SUM hai. Woh pehli query ke running column mein aata hai. Doosri query ka 2 Chennai ki doosri row ka ROW_NUMBER hai. Woh position hai, jo har city mein 1 se shuru hoti hai. Usi sale ka sum 5 ho sakta hai aur position 2. Woh alag sawal hain.
:::

:::qa
Windows pe MySQL aur Postgres kahan alag hain?
---
Postgres aur MySQL 8 dono OVER maante hain, aur SQLite bhi. MySQL 5.7 ke paas window functions nahi hain, isliye yeh script wahan fail hoti hai. Plan ke shabd yahan topic nahi hain. Result ki shape, teen rows running sum ya row number ke saath, wahi hai jo MySQL 8 aur Postgres share karte hain. Fence SQLite ki print hai.
:::

:::qa
Tie pe kya hota hai?
---
Is lesson ki quantities alag hain, isliye Chennai ke andar order seedha 2 phir 3 hai. Agar do rows ki qty same hoti, to ROW_NUMBER unhe phir bhi alag numbers deta. RANK unhe same number deta. Default RANGE frame wala running SUM un peers ko bhi jodta jin ki ORDER BY value same ho. Yeh case in fences mein nahi hai.
:::

## Problems

Ab yeh padho. Yeh har engine ke window functions ke official pages hain.

1. [PostgreSQL window tutorial](https://www.postgresql.org/docs/current/tutorial-window.html)
2. [PostgreSQL window functions](https://www.postgresql.org/docs/current/functions-window.html)
3. [PostgreSQL SELECT](https://www.postgresql.org/docs/current/sql-select.html)
4. [MySQL window functions](https://dev.mysql.com/doc/refman/8.4/en/window-functions.html)
5. [MySQL window function descriptions](https://dev.mysql.com/doc/refman/8.4/en/window-function-descriptions.html)
6. [SQLite window functions](https://www.sqlite.org/windowfunctions.html)
7. [SQLite SELECT](https://www.sqlite.org/lang_select.html)
