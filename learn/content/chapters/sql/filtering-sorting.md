---
title: "Filtering aur sorting"
slug: filtering-sorting
section: sql
description: "WHERE woh rows rakhta hai jo test pass karein, aur ORDER BY print order set karta hai."
tags: ["sql","where","order-by","like"]
code: none
---

## Why it matters

Table un do rows se aage badhti hai jinhe aap ek nazar mein dekh lo. Aapko woh rows chahiye jo test pass karein, aur unka order stable hona chahiye. WHERE rows rakhta hai. ORDER BY bachi hui rows ko sort karta hai. Asli job mein ek city ki dishes chahiye, sabse sasti pehle, poora menu nahi. Interviewer poochta hai kaun si row test pe fail hui, aur Dosa aur dosa har engine pe same kyun nahi hain.

## Definition

Filter row ko tabhi rakhta hai jab test true ho. WHERE wahi test hai. AND ka matlab hai dono taraf pass honi chahiye. OR ka matlab hai ek taraf kaafi hai. Is chapter ki pehli query AND use karti hai. Woh dish tabhi rakhti hai jab city Chennai ho aur price 50 se kam ho.

ORDER BY filter ke baad print order set karta hai. ORDER BY price, name pehle price se sort karta hai. Jab do prices barabar hon, tab un rows ko name se sort karta hai. LIMIT us sort ke baad list kaat sakta hai. Yeh script LIMIT use nahi karti. Woh har passed row print karti hai.

Doosri query LIKE use karti hai. LIKE 'd%' ka matlab hai name d se shuru hota hai. % ka matlab hai naam ka baaki hissa kuch bhi ho sakta hai. Is SQLite run mein ASCII letters ke liye LIKE case-insensitive hai, isliye Dosa aur dosa dono match hote hain. idli match nahi hota, kyunki woh d se shuru nahi hota.

Postgres LIKE case-sensitive hai. LIKE 'd%' dosa lautaata hai aur Dosa nahi lautaata. ILIKE Postgres ka woh form hai jo case ignore karta hai. MySQL column collation follow karta hai. Aam utf8mb4 collation case-insensitive hai, isliye LIKE 'd%' dono spellings se milta hai. Binary collation nahi milta. Doosri script ke neeche wali pipe table SQLite ka result hai, Postgres ka nahi.

Text pe plain = alag test hai. SQLite = ko binary collation se compare karta hai, isliye 'Chennai' 'chennai' ke barabar nahi hai. Postgres = bhi case-sensitive hai. MySQL = collation follow karta hai, aur aam collation un do spellings ko match karti hai. MySQL wale = result ko Postgres pe copy mat karo.

## Example

Brute force printed rows ko yaad karna hai, better step pehle input table likhta hai, aur optimal step woh query hai jo build chalati hai, output table uske neeche.

Teen dishes hain. Filter un Chennai rows ko rakhta hai jinka price 50 se kam hai, sabse sasta pehle.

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

Teen input rows ko chalo. dosa Bengaluru hai aur price 120 hai. City test fail hota hai, aur price test bhi fail hota hai. AND ko dono chahiye, isliye dosa bahar hai. idli Chennai hai aur price 40 hai. Dono tests pass hote hain. vada Chennai hai aur price 30 hai. Dono tests pass hote hain. ORDER BY price 30 ko 40 se pehle rakhta hai, isliye lines vada|30 aur phir idli|40 hain. Yahan names sort key nahi hain, kyunki prices alag hain. SELECT sirf name aur price print karta hai. id aur city output mein nahi hain.

Is CI run pe LIKE 'd%' SQLite hai, isliye Dosa aur dosa dono match hote hain.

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

Yeh doosri script naya database hai. Teen names dosa, Dosa, aur idli hain. LIKE 'd%' Dosa aur dosa ko rakhta hai. idli pattern pe fail hota hai. ORDER BY name phir un do matches ko sort karta hai. Is binary order mein uppercase D lowercase d se pehle aata hai, isliye lines Dosa aur phir dosa hain. Postgres LIKE 'd%' pe sirf dosa rakhta. Fence SQLite se milta hai, jo dono rakhta hai.

Test mein text ko quotes chahiye. city = 'Chennai' text hai. price < 50 number hai, isliye 50 pe quotes nahi hain. Quote gayab ho to syntax error hai, aisi row nahi jo test pe fail hui.

## Dry run

Pehli query, teen rows andar. dosa city pe fail hota hai aur price pe fail hota hai. idli dono pass karta hai. vada dono pass karta hai. Bache hue ko price se sort karo: 30 phir 40. vada|30 print karo, phir idli|40. Doosri query, nayi table. dosa 'd%' se milta hai. SQLite pe Dosa bhi milta hai. idli nahi milta. Matches ko name se sort karo aur Dosa print karo, phir dosa. Agar LIKE 'D%' hota to SQLite phir bhi dono match karta, kyunki yeh ASCII LIKE case ignore karta hai. Postgres LIKE 'D%' Dosa match karta aur dosa nahi karta. MySQL aam case-insensitive collation pe dono match karta. Printed pair SQLite ka pair hai.

## Common mistakes

- AND ki ek taraf hata dena aur phir yeh sochna ki dosa 120 ab bhi kyun hai. Dono tests zaroori hain.
- Yeh expect karna ki output mein id aur city hon. SELECT list name aur price hai.
- Is LIKE result ko Postgres ka result maan lena. Postgres LIKE 'd%' sirf dosa lautaata hai.
- Dimag mein input order se sort karna. Pehla output price follow karta hai, isliye vada idli se pehle hai chahe idli pehle insert hua ho.
- Prefix ke liye = likhna. = 'd' sirf exact text d se milta hai. LIKE 'd%' us name se milta hai jo d se shuru ho.

## Summary

- **WHERE.** Row tab rehti hai jab test true ho. dosa Chennai pe fail hota hai aur price < 50 pe bhi.
- **AND.** Dono taraf pass honi chahiye. idli aur vada pass hote hain. dosa nahi.
- **ORDER BY.** price, name vada 30 ko idli 40 se pehle print karta hai.
- **LIKE.** Is SQLite run pe 'd%' Dosa aur dosa rakhta hai. Postgres LIKE sirf dosa rakhta hai.
- **Engines.** MySQL ki aam collation case ignore karti hai. Postgres LIKE nahi karta. Fence SQLite hai.

Agle chapter mein Chennai ki quantities ek total mein judti hain, aur total ke baad ek city hat jaati hai.

## Practice

1. Pehle output mein dosa kyun nahi hai?

:::answer
dosa Bengaluru mein hai, aur uski price 120 hai. WHERE Chennai maangta hai aur 50 se kam price maangta hai. AND ko dono chahiye. dosa dono tests pe fail hota hai, isliye output mein sirf vada aur idli hain.
:::

2. vada idli se pehle kyun print hota hai?

:::answer
ORDER BY price, name pehle price se sort karta hai. vada 30 hai aur idli 40 hai, isliye vada pehli line hai. Names tab matter karte jab do prices barabar hon.
:::

3. Is SQLite run mein LIKE 'd%' kaun se names rakhta hai?

:::answer
Dosa aur dosa. idli d se shuru nahi hota, isliye woh bahar hai. Output order Dosa phir dosa hai, kyunki ORDER BY name uppercase D ko lowercase d se pehle rakhta hai.
:::

4. Wahi LIKE pe Postgres kya print karega?

:::answer
Postgres LIKE case-sensitive hai, isliye LIKE 'd%' dosa lautaata hai aur Dosa nahi lautaata. ILIKE case-insensitive form hai. Is chapter ki fence SQLite ka result hai, jisme dono spellings hain.
:::

## Interview Q&A

:::qa
WHERE aur ORDER BY mein kya farak hai?
---
WHERE decide karta hai kaun si rows rehti hain. ORDER BY un rows ka order decide karta hai jo reh gayi. Pehli query mein WHERE dosa hataata hai. ORDER BY price vada ko idli se pehle rakhta hai. Sort row nahi hataata, aur filter print order nahi chunta.
:::

:::qa
Dono Chennai rows kyun rehti hain aur dosa kyun nahi?
---
Test hai city = 'Chennai' AND price < 50. idli Chennai hai, 40 pe. vada Chennai hai, 30 pe. Dono taraf un dono ke liye pass hoti hain. dosa Bengaluru hai, 120 pe, isliye dono taraf fail hoti hain. AND us row ko nahi rakhta jo sirf ek taraf pass kare.
:::

:::qa
Doosra output Dosa aur dosa kyun dikhata hai?
---
Build SQLite chalata hai. SQLite ka ASCII LIKE case-insensitive hai, isliye LIKE 'd%' Dosa aur dosa se milta hai. ORDER BY name phir Dosa pehle print karta hai, kyunki is binary order mein uppercase D lowercase d se pehle aata hai. idli pattern se kabhi nahi milta.
:::

:::qa
Is pattern pe MySQL aur Postgres kahan alag hain?
---
Postgres LIKE case-sensitive hai, isliye LIKE 'd%' sirf dosa lautaata hai. ILIKE case ignore karta hai. MySQL column collation use karta hai. Aam utf8mb4 collation case-insensitive hai aur dono spellings se milti hai. Binary collation nahi milti. SQLite fence ko Postgres ke jawab mein mat chipkao.
:::

:::qa
= LIKE se alag kaise hai?
---
= poori value maangta hai. city = 'Chennai' sirf wahi city rakhta hai. LIKE 'd%' prefix maangta hai, aur % baaki hissa hai. = 'd' dosa nahi rakhega, kyunki dosa ek letter d nahi hai. SQLite pe = bhi case-sensitive hai, jabki yeh ASCII LIKE nahi hai.
:::

:::qa
Pehli query mein OR kya badlega?
---
OR row ko rakhta hai jab ek taraf pass ho. city = 'Chennai' OR price < 50 har Chennai row rakhega, aur doosri city ki sasti dish bhi rakh lega. dosa phir bhi dono taraf fail hoga. Script AND use karti hai, isliye row ko city aur price dono chahiye.
:::

## Problems

Ab yeh padho. Yeh WHERE, ORDER BY, aur har engine ke pattern matching ke official pages hain.

1. [PostgreSQL SELECT](https://www.postgresql.org/docs/current/sql-select.html)
2. [PostgreSQL pattern matching](https://www.postgresql.org/docs/current/functions-matching.html)
3. [PostgreSQL sorting](https://www.postgresql.org/docs/current/queries-order.html)
4. [MySQL pattern matching](https://dev.mysql.com/doc/refman/8.4/en/pattern-matching.html)
5. [MySQL SELECT](https://dev.mysql.com/doc/refman/8.4/en/select.html)
6. [SQLite expressions](https://www.sqlite.org/lang_expr.html)
7. [SQLite SELECT](https://www.sqlite.org/lang_select.html)
