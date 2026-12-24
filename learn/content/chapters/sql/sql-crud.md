---
title: "SQL CRUD"
slug: sql-crud
section: sql
description: "INSERT row jodta hai, UPDATE ek badalta hai, aur DELETE ek hataata hai."
tags: ["sql","insert","update","delete"]
code: none
---

## Why it matters

Jo table kabhi nahi badalti, woh sirf ek baar padhi jaane wali static list hoti hai. Asal kaam mein aap nayi dishes add karte hain, prices update karte hain, aur jo dish menu se hat gayi ho use delete karte hain—yeh teeno writes `INSERT`, `UPDATE`, aur `DELETE` se hote hain, aur `SELECT` dikhata hai ki write ke baad kya badla. Real-world job mein jab counter `idli` ko 40 se 50 rupaye karta hai, to agle read mein 50 dikhna chahiye na ki purana 40; interviews mein bhi join se pehle aksar yeh poochha jaata hai ki agar `WHERE` lagana bhool jaayein to kya hoga.

## Definition

CRUD ek row par hone wale chaar basic operations ko kehte hain: **Create** nayi row add karta hai (`INSERT`), **Read** rows wapas laata hai (`SELECT`), **Update** matching rows ke columns badalta hai (`UPDATE`), aur **Delete** matching rows ko hataata hai (`DELETE`).

Dono scripts same menu se shuru hoti hain: `id` 1 `dosa` hai `120` par, aur `id` 2 `idli` hai `40` par. Pehli script sirf `idli` ko update karti hai, jabki doosri sirf `idli` ko delete karti hai. Kyunki build har script ko ek naye SQLite database par chalata hai, delete wali script updated `50` se nahi balki dubara `40` se shuru hoti hai.

`WHERE` clause un rows ko chunta hai jin par kaam karna hai—jaise `WHERE id = 2` sirf us row ko target karta hai jiski primary key `2` hai. `UPDATE` mein `WHERE` chhod dene par table ki saari rows badal jaati hain, aur `DELETE` mein `WHERE` chhod dene par saari rows delete ho jaati hain. `WHERE` ke andar `=` comparison ke liye hota hai, jabki value badalne ke liye `SET` use hota hai: `SET price = 50` matched row ke `price` column mein `50` likhta hai.

Postgres aur SQLite dono mein aap `INSERT`, `UPDATE`, ya `DELETE` ke saath `RETURNING` laga kar usi statement mein modified row wapas paa sakte hain, lekin MySQL mein yeh support nahi hai. Isliye yeh scripts `RETURNING` use nahi kartin, balki change ke turant baad ek `SELECT` chalati hain jo MySQL, Postgres, aur SQLite teeno par bharosemand output deta hai.

Primary key ab bhi har row ko uniquely pehchanti hai: `id` 1 ko dubara `INSERT` karne par error aayega kyunki `1` pehle se `dosa` ke paas hai. `UPDATE` nayi row nahi banata, aur `DELETE` row ko khaali price ke saath nahi chhodta balki poori row hi hata deta hai.

## Example

Brute force printed rows ko yaad karna hai, better step pehle input table likhta hai, aur optimal step woh query hai jo build chalati hai, output table uske neeche.

Shuruat dosa 120 aur idli 40 se hoti hai. Update sirf idli ko badalta hai.

| id | name | price |
| --- | --- | --- |
| 1 | dosa | 120 |
| 2 | idli | 40 |

```sql
CREATE TABLE dish (id INTEGER PRIMARY KEY, name TEXT NOT NULL, price INTEGER NOT NULL);
INSERT INTO dish (id, name, price) VALUES (1, 'dosa', 120), (2, 'idli', 40);
UPDATE dish SET price = 50 WHERE id = 2;
SELECT id, name, price FROM dish ORDER BY id;
```

**Expected output**

```output
id|name|price
1|dosa|120
2|idli|50
```

Us script ko order mein padho. CREATE khaali dish table banata hai. INSERT dono rows likhta hai. UPDATE price ko 50 karta hai sirf jahan id 2 hai. dosa 120 pe rehta hai kyunki uski id 1 hai. SELECT dono rows ko id order mein print karta hai. Doosri line 2|idli|50 hai. Pehli line ab bhi 1|dosa|120 hai.

Wahi shuruati menu. DELETE id 2 hata deta hai. Output table mein sirf dosa bacha hai.

| id | name | price |
| --- | --- | --- |
| 1 | dosa | 120 |
| 2 | idli | 40 |

```sql
CREATE TABLE dish (id INTEGER PRIMARY KEY, name TEXT NOT NULL, price INTEGER NOT NULL);
INSERT INTO dish (id, name, price) VALUES (1, 'dosa', 120), (2, 'idli', 40);
DELETE FROM dish WHERE id = 2;
SELECT id, name, price FROM dish ORDER BY id;
```

**Expected output**

```output
id|name|price
1|dosa|120
```

Yeh doosri script agla step nahi hai. Build use khaali database deta hai, isliye INSERT phir chalta hai aur DELETE se pehle idli wapas 40 pe hai. DELETE FROM dish WHERE id = 2 usi ek row ko hataata hai. SELECT phir sirf 1|dosa|120 print karta hai. Doosri line nahi hai, kyunki row gayab hai, chhupi nahi.

UPDATE aur DELETE khud kuch print nahi karte. Sirf SELECT print karta hai. WHERE hat jaaye to pehla output dono rows pe 50 dikhayega, aur doosra output bilkul khaali hoga. Printed tables scripts se tab milti hain jab WHERE id = 2 maujood ho.

## Dry run

Pehli script. INSERT ke baad rows dosa 120 aur idli 40 hain. UPDATE id 2 se match karta hai aur price 50 likhta hai. id 1 match nahi hai, isliye dosa 120 rehta hai. SELECT 1|dosa|120 print karta hai, phir 2|idli|50. Doosri script, naya database. INSERT phir 120 aur 40 likhta hai. DELETE id 2 se match karta hai aur idli hataata hai. SELECT ek line print karta hai, 1|dosa|120. Pehli script ka 50 is database mein nahi hai. Agar doosre output mein idli 50 expect kiya, to aapne do scripts jod diye jin ki rows shared nahi hain.

## Common mistakes

- Output ko input se pehle padhna, aur yeh miss karna ki dono grids mein idli 40 se shuru hoti hai.
- Doosri script ko pehli ka agla step maan lena. Har script ka apna khaali database hai.
- WHERE hata dena. Update har price 50 kar dega, aur delete dosa ko bhi hata dega.
- WHERE mein SET use karna, ya = ko column likhne wala sign maan lena. SET likhta hai. WHERE = compare karta hai.
- Yeh expect karna ki MySQL nayi row INSERT se wapas bhejega jaise Postgres RETURNING karta hai. Yeh chapter baad wala SELECT use karta hai kyunki woh teeno pe chalta hai.

## Summary

- **Chaar kaam.** INSERT row jodta hai, SELECT rows padhta hai, UPDATE matched columns badalta hai, aur DELETE matched rows hataata hai.
- **Ek row.** WHERE id = 2 idli ka naam leta hai. dosa update mein rehta hai aur delete ke baad bhi rehta hai.
- **Nayi script.** Delete phir se idli 40 se shuru hoti hai, updated 50 se nahi.
- **WHERE.** Missing WHERE har row badal deti hai, ya har row mita deti hai.
- **RETURNING.** Postgres aur SQLite row wapas bhej sakte hain. MySQL nahi. Change ke baad ka SELECT shared proof hai.

Agle chapter mein WHERE kuch rows rakhta hai aur bachi hui rows sort hoti hain.

## Practice

1. Input mein idli ki price kya hai, aur update ke baad kya hai?

:::answer
Input price 40 hai. UPDATE price ko 50 karta hai jahan id 2 hai, isliye pehla output 2|idli|50 print karta hai. dosa upar wali line pe 120 rehta hai.
:::

2. Delete script idli ko 50 pe kyun nahi dikhati?

:::answer
Har script naye database pe chalti hai. Delete script dosa 120 aur idli 40 phir se insert karti hai, phir id 2 hataati hai. Pehli script ka 50 is database mein nahi hai.
:::

3. Missing WHERE update pe kya karegi?

:::answer
UPDATE dish SET price = 50 bina WHERE ke har row ko 50 kar deta hai. dosa bhi 50 ho jaayega. Printed table nahi milegi, kyunki script id 2 ka naam leti hai.
:::

4. RETURNING kaun se engines maante hain, aur yeh chapter uski jagah kya print karta hai?

:::answer
Postgres aur SQLite write pe RETURNING maante hain. MySQL nahi maanta. Yeh scripts change ke baad SELECT print karti hain, aur woh result MySQL, Postgres, aur SQLite pe valid hai.
:::

## Interview Q&A

:::qa
Input table aur output table mein kya farak hai?
---
Input woh rows hain jo change se pehle INSERT ne likhi. Dono inputs dosa 120 aur idli 40 hain. Pehla output UPDATE ke baad ki table hai, isliye idli 50 hai. Doosra output DELETE ke baad ki table hai, isliye sirf dosa bacha hai.
:::

:::qa
WHERE id = 2 kya bachata hai?
---
Woh write ko us row tak limit karta hai jiski primary key 2 hai. Update mein sirf idli ki price badalti hai. Delete mein sirf idli hat jaati hai. dosa ki id 1 hai, isliye dono writes dosa ko 120 pe chhodte hain.
:::

:::qa
WHERE gayab ho to kya hota hai?
---
Update har price mein 50 likh deta hai. Delete har row hata deta hai, dosa bhi. SQL guess nahi karta ki aap ek dish ki baat kar rahe the. Aapko row ka naam likhna hota hai. Yeh scripts WHERE id = 2 se naam leti hain.
:::

:::qa
SET comparison wale sign se alag kyun hai?
---
SET price = 50 column mein 50 assign karta hai. WHERE id = 2 ke andar wala = poochta hai ki id 2 ke barabar hai ya nahi. In kaamon ko ulta karo to statement woh update nahi rehti jo yeh chapter chalata hai. SQL mein comparison = hai, aur column ki likhai SET hai.
:::

:::qa
Write pe MySQL aur Postgres kahan alag hain?
---
Postgres RETURNING laga kar nayi ya deleted row usi statement se wapas bhej sakta hai. SQLite bhi. MySQL nahi. Identifier case aur LIKE ab bhi alag hain, aur yeh output unhe check nahi karta. Change ke baad ka SELECT woh result hai jo teeno print kar sakte hain.
:::

:::qa
Kya DELETE row ko khaali price ke saath chhodta hai?
---
Nahi. DELETE matching row hata deta hai. WHERE id = 2 ke baad table mein ek row hai, 1|dosa|120. Khaali price NULL hota. Is output mein doosri line nahi hai aur NULL nahi hai. UPDATE woh statement hai jo row rakhti hai aur column badalti hai.
:::

## Problems

Ab yeh padho. Yeh INSERT, UPDATE, DELETE, aur us SELECT ke official pages hain jo result print karta hai.

1. [PostgreSQL INSERT](https://www.postgresql.org/docs/current/sql-insert.html)
2. [PostgreSQL UPDATE](https://www.postgresql.org/docs/current/sql-update.html)
3. [PostgreSQL DELETE](https://www.postgresql.org/docs/current/sql-delete.html)
4. [MySQL UPDATE](https://dev.mysql.com/doc/refman/8.4/en/update.html)
5. [MySQL DELETE](https://dev.mysql.com/doc/refman/8.4/en/delete.html)
6. [SQLite UPDATE](https://www.sqlite.org/lang_update.html)
7. [SQLite DELETE](https://www.sqlite.org/lang_delete.html)
