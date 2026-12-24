---
title: "Aggregation aur GROUP BY"
slug: aggregation-groupby
section: sql
description: "GROUP BY do Chennai rows ko ek total banata hai, aur HAVING baaki hata deta hai."
tags: ["sql","group-by","having","sum"]
code: none
---

## Why it matters

Sales ki raw list aksar final jawab nahi hoti—aapko har city ka ek summary number chahiye hota hai. `GROUP BY` ek city ki saari rows ko ek group mein samet deta hai, `SUM` us group ke andar ki quantities ko jodta hai, aur `HAVING` decide karta hai ki jod ke baad kis group ko rakhna hai. Real-world job mein aapko har plate ki alag line nahi balki har city ka daily total chahiye hota hai; interviews mein poochha jaata hai ki output se Bengaluru kyun gayab hua aur kya `WHERE` bhi yahi kaam kar sakta tha.

## Definition

Aggregate function kai rows par calculation karke ek single value lautaata hai: `SUM(qty)` `qty` column ko jodta hai, `COUNT(*)` rows ginta hai, aur `AVG(qty)` average nikaalta hai. Yeh query teen input rows par `SUM` chalati hai: Chennai (`2`), Chennai (`3`), aur Bengaluru (`1`).

`GROUP BY city` har alag city ka ek group banata hai—Chennai ke group mein `2` aur `3` aate hain, jabki Bengaluru ke group mein `1` aata hai. Grouping ke baad aapke paas teen rows ki jagah do groups hote hain, jahan Chennai ka `SUM(qty)` `5` hai aur Bengaluru ka `1` hai.

`HAVING` groups ko aggregation ke *baad* filter karta hai: `HAVING SUM(qty) >= 3` Chennai ko rakhta hai kyunki `5` kam se kam `3` hai, aur Bengaluru ko hata deta hai kyunki `1` chhota hai. Iske ulta, `WHERE` individual rows ko grouping se *pehle* filter karta hai. Is script mein `WHERE` nahi hai; agar `WHERE qty >= 3` hota, to Chennai ki `2` wali row sum hone se pehle hi hatt jaati (jisse Chennai ka total `3` banta, jo `HAVING` phir bhi pass karta) aur Bengaluru ka `1` bhi hatt jaata—jo pehle sum karne aur phir chhote group ko hataane se alag calculation hai.

`plates` alias output column ka naam set karta hai, isliye header mein `SUM(qty)` expression ki jagah `city|plates` print hota hai. `ORDER BY city` un groups ko sort karta hai jo `HAVING` ke baad bachte hain, halanki yahan sirf Chennai bacha hai.

Postgres kisi bhi aise column ko select karne se mana kar deta hai jo na `GROUP BY` mein ho aur na kisi aggregate function ke andar, aur MySQL bhi `ONLY_FULL_GROUP_BY` mode on hone par yahi rule lagata hai (purana MySQL is mode ke off hone par, aur SQLite, group se koi bhi random value utha sakte hain). Yahan `SELECT` sirf `city` maangta hai—jo khud `GROUP BY` key hai—isliye yeh query MySQL, Postgres, aur SQLite teeno par valid hai. Yaad rakhein ki `SUM` `NULL` values ko skip kar deta hai, halanki yahan koi quantity `NULL` nahi hai.

## Example

Brute force printed rows ko yaad karna hai, better step pehle input table likhta hai, aur optimal step woh query hai jo build chalati hai, output table uske neeche.

Teen sale rows hain. Chennai ke paas 2 aur 3 hain. Bengaluru ke paas 1 hai.

| city | qty |
| --- | --- |
| Chennai | 2 |
| Chennai | 3 |
| Bengaluru | 1 |

```sql
CREATE TABLE sale (city TEXT NOT NULL, qty INTEGER NOT NULL);
INSERT INTO sale VALUES ('Chennai', 2), ('Chennai', 3), ('Bengaluru', 1);
SELECT city, SUM(qty) AS plates FROM sale GROUP BY city HAVING SUM(qty) >= 3 ORDER BY city;
```

**Expected output**

```output
city|plates
Chennai|5
```

Total se pehle input padho. Pehli Chennai row 2 deti hai. Doosri 3 deti hai. Jod pe woh group 5 hai. Bengaluru 1 deta hai, aur woh group 1 hai. HAVING un totals ko 3 se compare karta hai. 5 rehta hai. 1 jaata hai. Output mein ek line hai, Chennai|5. plates naam AS plates se aata hai. Bengaluru ki line nahi hai, aur alag 2 aur 3 dikhane wali line bhi nahi hai. GROUP BY ne detail rows mita di. Baad ka window function un rows ko rakh sakta hai aur total bhi dikha sakta hai. Yeh query woh nahi karti.

Build isko naye SQLite database pe chalata hai. CREATE aur INSERT kuch print nahi karte. SELECT us ek group ko print karta hai jo bacha. HAVING hatao to wahi sums Chennai 5 aur Bengaluru 1 hain, aur ORDER BY city Bengaluru ko pehle print karega kyunki B, C se pehle aata hai. Fence mein HAVING hai, isliye Bengaluru gayab hai.

## Dry run

Teen rows se shuru karo: Chennai 2, Chennai 3, Bengaluru 1. City se group karo. Chennai ki bucket ko 2 milta hai, phir 3. Uska sum 5 hai. Bengaluru ki bucket ko 1 milta hai. Uska sum 1 hai. HAVING poochta hai ki sum kam se kam 3 hai ya nahi. Chennai pass karta hai. Bengaluru fail karta hai aur nikal jaata hai. ORDER BY city ke paas sirf Chennai bacha hai, isliye print city|plates hai aur phir Chennai|5. 2 aur 3 alag output lines nahi hain. Woh sirf sum ke andar hain. Dono cities chahiye hon to HAVING wali line hatani hai, aur result is fence se nahi milega.

## Common mistakes

- Yeh samajhna ki HAVING add se pehle chalta hai. Woh 5 aur 1 dekhta hai, original teen rows nahi.
- city ke saath qty select karna, bina SUM ya GROUP BY ke. Postgres use mana karta hai. MySQL use mana karta hai jab ONLY_FULL_GROUP_BY on ho.
- plates ko stored column maan lena. Woh SUM(qty) ka alias hai. Table mein city aur qty hain.
- WHERE SUM(qty) >= 3 likhna. WHERE aggregate nahi dekh sakti. Total pe filter HAVING hai.
- COUNT aur SUM ko same number maan lena. Chennai ki rows ka COUNT 2 hai. Quantities ka SUM 5 hai.

## Summary

- **Groups.** GROUP BY city ek Chennai group aur ek Bengaluru group banata hai.
- **SUM.** Chennai 2 plus 3 hai, matlab 5. Bengaluru 1 hai.
- **HAVING.** Test sum ke baad chalta hai aur Bengaluru ko hataata hai kyunki 1, 3 se kam hai.
- **WHERE.** WHERE sum se pehle rows hataati. Yeh script use nahi karti.
- **Engines.** Postgres nange extra column ko hamesha mana karta hai. MySQL bhi karta hai jab ONLY_FULL_GROUP_BY on ho. city legal hai kyunki woh group key hai.

Agle chapter mein dish ki row aur sale ki row tab judti hain jab ids match karein.

## Practice

1. Chennai ka total kya hai, aur kaun si input rows use banati hain?

:::answer
Total 5 hai. Input rows Chennai 2 aur Chennai 3 hain. SUM un quantities ko jodta hai. Us sum ka output naam plates hai, isliye line Chennai|5 hai.
:::

2. Output mein Bengaluru kyun nahi hai?

:::answer
Bengaluru ka group 1 pe sum hota hai. HAVING SUM(qty) >= 3 group ke baad chalta hai aur 3 se kam total ko hataata hai. Row insert hui thi. Group baad ke test pe fail hua.
:::

3. Yahan WHERE aur HAVING mein kya farak hai?

:::answer
WHERE GROUP BY se pehle rows filter karti hai. HAVING SUM ke baad groups filter karta hai. Is script mein WHERE nahi hai, isliye dono Chennai quantities sum mein jaati hain. HAVING phir Bengaluru ka total 1 hata deta hai.
:::

4. city select karna legal kyun hai?

:::answer
city GROUP BY key hai, isliye har output row ka ek city hai. Nangi qty Postgres pe legal nahi hogi, aur MySQL pe bhi nahi jab ONLY_FULL_GROUP_BY on ho, kyunki ek group mein do quantities ho sakti hain. SUM(qty) un do ko ek value banane ka legal tarika hai.
:::

## Interview Q&A

:::qa
GROUP BY teen rows ke baare mein kya badalta hai?
---
Woh unhe har city ki ek row mein jod deta hai. Chennai ki do sales ek group ban jaati hain. Bengaluru ki ek sale doosra group ban jaati hai. Uske baad SUM har group ka ek number de sakta hai. Original teen lines output ki shape nahi hain.
:::

:::qa
Output Chennai|5 kyun hai, do Chennai lines kyun nahi?
---
SUM(qty) Chennai group ke andar 2 aur 3 jodta hai aur 5 ek baar lautaata hai. AS plates us value ka naam header mein rakhta hai. GROUP BY har sale ki line nahi rakhta. Har sale aur uske saath total chahiye to woh window hai, aur yeh chapter collapse hai.
:::

:::qa
HAVING Bengaluru ko kyun hataata hai aur Chennai ko kyun rakhta hai?
---
HAVING sums dekhta hai, jo 5 aur 1 hain. Test hai SUM(qty) >= 3. 5 pass hota hai aur 1 fail hota hai. Bengaluru asli input row thi. Woh aggregate ke baad haari, isliye nahi ki INSERT ne use chhoda.
:::

:::qa
GROUP BY pe MySQL aur Postgres kahan alag hain?
---
Postgres us column ko mana karta hai jo na grouped ho aur na aggregated. MySQL wahi karta hai jab ONLY_FULL_GROUP_BY on ho, jo modern default hai. Mode off ho to purana MySQL nange column ki koi bhi value de sakta hai. Yeh query city select karti hai, jo group key hai, isliye dono engines use accept karte hain.
:::

:::qa
Is table pe COUNT SUM se alag kaise hoga?
---
COUNT(*) group ki rows ginta hai. Chennai ki do rows hain, isliye count 2 hai. SUM(qty) quantities jodta hai, 2 plus 3, isliye sum 5 hai. AVG 2.5 hota. Script sum maangti hai, aur printed number plates ke neeche 5 hai.
:::

:::qa
HAVING hat jaaye to ORDER BY city kya karega?
---
Dono groups reh jaayenge: Bengaluru 1 ke saath aur Chennai 5 ke saath. ORDER BY city names sort karta hai, isliye Bengaluru pehli line hogi aur Chennai doosri. Fence mein HAVING hai, isliye woh Bengaluru line checked output ka hissa nahi hai.
:::

## Problems

Ab yeh padho. Yeh GROUP BY, aggregates, aur HAVING ke official pages hain.

1. [PostgreSQL aggregates](https://www.postgresql.org/docs/current/tutorial-agg.html)
2. [PostgreSQL aggregate functions](https://www.postgresql.org/docs/current/functions-aggregate.html)
3. [PostgreSQL SELECT](https://www.postgresql.org/docs/current/sql-select.html)
4. [MySQL GROUP BY](https://dev.mysql.com/doc/refman/8.4/en/group-by-handling.html)
5. [MySQL aggregate functions](https://dev.mysql.com/doc/refman/8.4/en/aggregate-functions.html)
6. [SQLite aggregate functions](https://www.sqlite.org/lang_aggfunc.html)
7. [SQLite SELECT](https://www.sqlite.org/lang_select.html)
