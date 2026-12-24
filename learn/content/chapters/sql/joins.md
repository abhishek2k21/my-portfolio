---
title: "Joins"
slug: joins
section: sql
description: "Join do tables ki matching rows ko saath lata hai."
tags: ["sql","join","inner","left"]
code: none
---

## Why it matters

Dishes ek table mein rehti hain aur sales doosri table mein, isliye kitni plates biki hain yeh jaanne ke liye dono tables ko milana padta hai. Join do tables ki matching rows ko ek saath laata hai. Real-world job mein har sale sirf ek `dish_id` store karti hai aur screen par quantity ke saath dish ka naam dikhana hota hai; interviews mein poochha jaata hai ki output mein `dosa` do baar kyun aaya aur `idli` ki quantity `0` ki jagah `NULL` kyun hai.

## Definition

Join left table ki ek row aur right table ki ek row ko milakar result row banata hai jab match condition true ho—yahan condition `sale.dish_id = dish.id` hai. `dish.id` primary key hai jo ek dish ko pehchanti hai, aur `sale.dish_id` wahi number store karta hai.

`INNER JOIN` kisi dish ko tabhi rakhta hai jab kam se kam ek sale uski taraf point kare: do sales wali dish do baar aati hai (har sale ke liye ek baar), aur jis dish ki koi sale nahi hai woh output se gayab ho jaati hai. `LEFT JOIN` left table ki har row rakhta hai; jab koi sale match nahi hoti to right side ke `sale` columns `NULL` se bhar jaate hain, jiska matlab hai ki right side ki row missing thi—yeh `0` ya khaali text nahi hai.

`RIGHT JOIN` right table ki har row rakhta hai aur match na hone par left side `NULL` se bharta hai (aap tables ka order badal kar iski jagah `LEFT JOIN` bhi likh sakte hain). Yeh scripts `INNER JOIN` aur `LEFT JOIN` use karti hain, jo Postgres, MySQL, aur SQLite teeno mein chalte hain; Postgres mein `FULL OUTER JOIN` bhi hota hai jo dono taraf ki unmatched rows rakhta hai, jabki MySQL mein yeh nahi hota.

`ON` clause match condition batati hai aur in joins mein zaroori hoti hai—`ON` chhodna syntax error hai, koi optional choice nahi. Dhyan rahe ki `WHERE` join ke *baad* chalta hai, isliye agar aap `LEFT JOIN` ke baad right table par `WHERE` filter lagayein, to woh un `NULL` rows ko hata sakta hai jinhe `LEFT JOIN` ne abhi bachaya tha, aur result `INNER JOIN` jaisa ban jaayega. Yeh script aisa nahi karti.

## Example

Brute force printed rows ko yaad karna hai, better step pehle input table likhta hai, aur optimal step woh query hai jo build chalati hai, output table uske neeche.

dosa ki do sales hain. idli ki koi nahi. INNER JOIN sirf dosa rakhta hai.

| dish.id | dish.name | sale.qty |
| --- | --- | --- |
| 1 | dosa | 2 |
| 1 | dosa | 1 |

```sql
CREATE TABLE dish (id INTEGER PRIMARY KEY, name TEXT NOT NULL);
CREATE TABLE sale (id INTEGER PRIMARY KEY, dish_id INTEGER NOT NULL, qty INTEGER NOT NULL);
INSERT INTO dish VALUES (1, 'dosa'), (2, 'idli');
INSERT INTO sale VALUES (1, 1, 2), (2, 1, 1);
SELECT dish.name, sale.qty FROM dish INNER JOIN sale ON sale.dish_id = dish.id ORDER BY sale.id;
```

**Expected output**

```output
name|qty
dosa|2
dosa|1
```

Dish table mein dosa id 1 hai aur idli id 2 hai. Sale table mein do rows hain, aur dono dish_id 1 use karti hain. Pehli sale ki qty 2 hai. Doosri ki 1 hai. INNER JOIN har sale ko us dish tak le jaata hai jiski id dish_id ke barabar ho. Dono sales dosa dhoondhti hain. idli kabhi nahi milta, isliye idli output mein nahi hai. ORDER BY sale.id pehle qty 2 wali line print karta hai aur phir qty 1 wali. dosa isliye dohra hai kyunki ek dish do sales se mili. Woh dohrana join ka kaam hai, dish ka doosra insert nahi.

Wahi dishes, aur sirf ek sale. LEFT JOIN idli ko rakhta hai. qty NULL hai.

| name | qty |
| --- | --- |
| dosa | 2 |
| idli | NULL |

```sql
CREATE TABLE dish (id INTEGER PRIMARY KEY, name TEXT NOT NULL);
CREATE TABLE sale (id INTEGER PRIMARY KEY, dish_id INTEGER NOT NULL, qty INTEGER NOT NULL);
INSERT INTO dish VALUES (1, 'dosa'), (2, 'idli');
INSERT INTO sale VALUES (1, 1, 2);
SELECT dish.name, sale.qty FROM dish LEFT JOIN sale ON sale.dish_id = dish.id ORDER BY dish.id;
```

**Expected output**

```output
name|qty
dosa|2
idli|NULL
```

Yeh script naya database hai. Ek sale hai, dish_id 1, qty 2. LEFT JOIN dish se shuru hota hai, jo left table hai. dosa us sale ko dhoondh leta hai, isliye pehli line dosa|2 hai. idli ko koi sale nahi milti, isliye engine phir bhi idli likhta hai aur qty ko NULL se bharta hai. Runner shabd NULL print karta hai. ORDER BY dish.id dosa ko idli se pehle rakhta hai kyunki 1, 2 se pehle hai. Agar yeh INNER JOIN hota to idli ki line gayab hoti.

## Dry run

Pehli script. Dishes: dosa 1, idli 2. Sales: sale 1 dish 1 pe qty 2 ke saath point karti hai, sale 2 dish 1 pe qty 1 ke saath. Inner match dono sales rakhta hai aur idli hataata hai. dosa|2 print karo, phir dosa|1. Doosri script, naya database. Ek sale dosa pe qty 2 ke saath point karti hai. Left join dosa se shuru hota hai, match karta hai, dosa|2 print karta hai. Phir idli se shuru hota hai, koi sale nahi milti, aur idli|NULL print karta hai. NULL gayab sale hai, zero quantity nahi. Do output quantities jodo to NULL 0 nahi banta. SUM NULL ko chhod deta hai. Yeh query sum nahi karti. Woh shabd print karti hai.

## Common mistakes

- Yeh expect karna ki INNER JOIN idli rakhega. Matching sale nahi hai to result row nahi hai.
- dosa|2 aur dosa|1 ko do dishes padhna. Dish row ek baar hai. Do sales ne use dohraya.
- NULL ko dimag mein 0 se badalna. Fence NULL kehti hai kyunki sale gayab thi.
- LEFT JOIN ke baad right table ka test WHERE mein rakhna. NULL row us test pe fail hoti hai aur sirf-left dish gayab ho jaati hai.
- ON bhool jaana. Yeh engines join ko syntax error maan te hain. Woh match invent nahi karte.

## Summary

- **Match.** Join rows ko saath lata hai jab sale.dish_id dish.id ke barabar ho.
- **Inner.** dosa ki do sales do lines banati hain. idli ki koi sale nahi, isliye inner join use hataata hai.
- **Left.** Har dish rehti hai. idli ki qty NULL hai, matlab sale gayab thi.
- **Dohrana.** Ek dish aur do sales ka matlab do result rows hai. Dish do baar insert nahi hui.
- **Engines.** Postgres aur MySQL dono ke paas INNER aur LEFT hain. Postgres ke paas FULL OUTER JOIN hai. MySQL ke paas nahi. SQLite yeh do scripts chalata hai.

Agle chapter mein WITH ek inner query ko naam deta hai, aur woh naam sirf us statement ke liye jeeta hai.

## Practice

1. Pehle output mein dosa do baar kyun hai?

:::answer
Dono sales dish_id 1 use karti hain, jo dosa hai. INNER JOIN har match ki ek result row likhta hai. qty 2 aur qty 1 do sales hain, isliye dosa do baar print hota hai. idli ki koi sale nahi, isliye woh gayab hai.
:::

2. Doosre output mein idli ki qty NULL kyun hai?

:::answer
LEFT JOIN har dish rakhta hai. Sirf ek sale dosa ki taraf point karti hai. idli ka koi match nahi, isliye sale side gayab hai aur runner NULL print karta hai. Yeh number 0 nahi hai.
:::

3. ON sale.dish_id = dish.id kya decide karta hai?

:::answer
Yeh match hai. Sale us dish se judti hai jiski id dish_id ke barabar ho. ON ke bina statement in engines pe syntax error hai. Match optional style nahi hai.
:::

4. Doosri script pehli script ki doosri sale kyun nahi dikhati?

:::answer
Har script naye database pe chalti hai. Doosri script sirf ek sale insert karti hai, dish 1 ke liye qty 2. qty 1 wali sale pehli script ki hai aur is database mein nahi hai.
:::

## Interview Q&A

:::qa
Join kya hai?
---
Join do tables ki matching rows ko saath lata hai. In scripts mein match sale.dish_id = dish.id hai. Result row mein dish ka naam aur sale ki quantity hai. Jo rows match nahi karti, unhe join ki kisam rakhti hai ya hataati hai.
:::

:::qa
Is menu pe INNER JOIN LEFT JOIN se alag kaise hai?
---
INNER JOIN sirf dosa rakhta hai, aur har sale pe dosa ek baar. idli gayab ho jaata hai kyunki koi sale id 2 pe point nahi karti. LEFT JOIN idli ko bhi rakhta hai aur gayab quantity ke liye NULL print karta hai. Yahan left table dish hai, isliye har dish left join se bachti hai.
:::

:::qa
NULL zero jaisa kyun nahi hai?
---
NULL ka matlab hai right side ki row thi hi nahi. Zero ka matlab hoti ek sale jiski quantity 0 hai. Doosra output idli ki line pe shabd NULL print karta hai. Baad ka SUM us NULL ko chhod dega. Woh aapke dimag wala zero nahi jodega.
:::

:::qa
Joins pe MySQL aur Postgres kahan alag hain?
---
Dono ke paas INNER JOIN aur LEFT JOIN hain, aur dono un forms pe ON maangte hain. Postgres ke paas FULL OUTER JOIN hai, jo dono tables ki unmatched rows rakhta hai. MySQL ke paas FULL OUTER JOIN nahi hai. Yeh scripts INNER aur LEFT use karti hain, aur SQLite unhe chalata hai. MySQL ka FULL OUTER JOIN aise mat batana jaise engine ke paas ho.
:::

:::qa
LEFT JOIN ke baad right table pe WHERE kya karta hai?
---
Left join pehle unmatched dish rakhta hai aur sale side NULL se bharta hai. WHERE ka test jo sale column ko kisi value ke barabar maange, us NULL ko reject kar deta hai. Unmatched dish gayab ho jaati hai, aur result inner join jaisa dikhta hai. Right table ko ON mein filter karo jab left rows ab bhi chahiye.
:::

:::qa
Dono scripts mein ORDER BY alag kyun hai?
---
Pehli script sale.id se order karti hai, isliye qty 2 wali sale qty 1 wali se pehle aati hai. Doosri script dish.id se order karti hai, isliye dosa idli se pehle aata hai. Sort match ka hissa nahi hai. ON pair decide karta hai. ORDER BY pairs ka print order decide karta hai.
:::

## Problems

Ab yeh padho. Yeh INNER JOIN, LEFT JOIN, aur ON ke match ke official pages hain.

1. [PostgreSQL joins](https://www.postgresql.org/docs/current/tutorial-join.html)
2. [PostgreSQL FROM](https://www.postgresql.org/docs/current/queries-table-expressions.html)
3. [PostgreSQL SELECT](https://www.postgresql.org/docs/current/sql-select.html)
4. [MySQL JOIN](https://dev.mysql.com/doc/refman/8.4/en/join.html)
5. [MySQL SELECT](https://dev.mysql.com/doc/refman/8.4/en/select.html)
6. [SQLite SELECT](https://www.sqlite.org/lang_select.html)
7. [SQLite JOIN](https://www.sqlite.org/lang_select.html#joins)
