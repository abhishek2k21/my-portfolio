---
title: "Keys aur constraints"
slug: keys-constraints
section: sql
description: "Primary key ek row ko pehchanti hai. Foreign key doosri table ki row ki taraf point karti hai."
tags: ["sql","primary-key","foreign-key","constraint"]
code: none
---

## Why it matters

Agar koi sale aisi dish ka naam le jo database mein maujood hi nahi hai, to woh ek broken row hai. Isi tarah agar doosri dish `id` 1 ko dubara use kar le, to woh bhi galat hai kyunki phir aap pata nahi laga sakte ki `1` kis row ki baat kar raha hai. Constraints woh rules hain jinhe engine har write par check karta hai. Real-world job mein `sale` table ek `dish_id` store karti hai aur agar woh dish missing ho to database us sale ko reject kar deta hai; interviews mein bhi aksar poochha jaata hai ki kaun si key row ko identify karti hai aur kaun si sirf doosri table ki row ki taraf point karti hai.

## Definition

Primary key ek table mein har row ko uniquely pehchanti hai. `dish` table mein `id` primary key hai: `id` 1 `dosa` ka hai, isliye koi doosri row `1` use nahi kar sakti. Primary key hamesha unique hoti hai aur null nahi ho sakti, jahan `NOT NULL` ka matlab hai ki cell mein koi value hona zaroori hai—jaise `name TEXT NOT NULL` ensure karta hai ki har dish ka naam ho aur `qty INTEGER NOT NULL` ensure karta hai ki har sale ki quantity ho.

Foreign key doosri table ki primary key ki taraf point karti hai. `sale.dish_id REFERENCES dish(id)` ka matlab hai ki `dish_id` mein wahi number aa sakta hai jo `dish` ke `id` column mein pehle se maujood ho—yahan sale dish ki taraf point karti hai, dish khud ki taraf nahi. `UNIQUE` primary key ka cousin hai jisme values repeat nahi ho saktin, aur ek table mein ek se zyada `UNIQUE` rules ho sakte hain, jabki primary key sirf ek hi hoti hai.

Build system SQLite ko foreign keys on karke chalata hai. Agar hum `dish_id` 9 insert karte to woh fail ho jaata kyunki kisi dish ki `id` 9 nahi hai, aur ek failed statement poora build rok deta hai, isliye script sirf valid row dikhati hai. Postgres aur MySQL InnoDB foreign keys ko by default enforce karte hain (purana MyISAM storage nahi karta tha), jabki SQLite inhe off rakhta hai jab tak connection `PRAGMA foreign_keys = ON` na chalaye—aur yeh runner wahi karta hai.

Jab foreign keys enforced hon, to `dosa` ko delete karna bhi mana hota hai agar koi sale uski taraf point kar rahi ho. Yeh script delete nahi karti; yeh `dosa` insert karti hai, dish `1` ke liye `qty` 2 ki ek sale record karti hai, aur dono ko join karke aapko unka linked pair dikhati hai.

## Example

Brute force printed rows ko yaad karna hai, better step pehle input table likhta hai, aur optimal step woh query hai jo build chalati hai, output table uske neeche.

dish pe primary key hai. sale.dish_id foreign key hai. Sale dosa ki taraf point karti hai.

| sale.id | dish.name | qty |
| --- | --- | --- |
| 1 | dosa | 2 |

```sql
CREATE TABLE dish (id INTEGER PRIMARY KEY, name TEXT NOT NULL);
CREATE TABLE sale (id INTEGER PRIMARY KEY, dish_id INTEGER NOT NULL REFERENCES dish(id), qty INTEGER NOT NULL);
INSERT INTO dish VALUES (1, 'dosa');
INSERT INTO sale VALUES (1, 1, 2);
SELECT sale.id, dish.name, sale.qty FROM sale JOIN dish ON dish.id = sale.dish_id;
```

**Expected output**

```output
id|name|qty
1|dosa|2
```

Inserts se pehle dono CREATE statements padho. dish.id INTEGER PRIMARY KEY hai, isliye woh ek dish ko pehchanti hai. sale.id apni primary key hai, isliye woh ek sale ko pehchanti hai. sale.dish_id INTEGER NOT NULL hai aur REFERENCES dish(id). NOT NULL ka matlab hai sale ko dish ka naam lena chahiye. REFERENCES ka matlab hai woh naam pehle se maujood hona chahiye. INSERT INTO dish dosa ko id 1 likhta hai. INSERT INTO sale sale 1 likhta hai, dish_id 1 aur qty 2 ke saath. Woh dish_id match karti hai, isliye insert safal hota hai.

SELECT sale ko dish se key pe join karta hai. Output ek line hai, 1|dosa|2. 1 sale.id hai, dish id ki doosri copy nahi. dosa naam dish se aata hai. 2 quantity hai. Doosri line nahi hai, kyunki ek sale hai aur ek dish hai.

Agar sale insert dish_id 9 use karta, to SQLite is runner pe use reject karta, Postgres bhi reject karta, aur MySQL InnoDB bhi reject karta. Aapko pipe table ki jagah error dikhta. Chapter woh error print nahi karta, kyunki build failed statement ko tooti script maanta hai. Rule safal row se yaad rakho: foreign key ki value woh primary key hai jo pehle se maujood ho.

## Dry run

Khaali shuru karo. dish id 1 insert karo, name dosa. Primary key 1 ab us row ko pehchanti hai. sale id 1 insert karo, dish_id 1, qty 2. Foreign key dish id 1 dhoondhti hai, dosa milta hai, aur insert allow hota hai. sale ko dish se jodo jahan ids match karein. id|name|qty print karo aur phir 1|dosa|2. id 1 wali doosri dish insert primary key pe fail hoti, sale se pehle hi. dish_id 9 wali sale insert foreign key pe fail hoti, kyunki 9 kisi row ko nahi pehchanti. Dono failures fence mein nahi hain. Fence woh ek pair hai jo dono keys se pass hua.

## Common mistakes

- Foreign key ko woh cheez kehna jo dish ko pehchanti hai. dish.id dish ko pehchanti hai. sale.dish_id sirf uski taraf point karti hai.
- Yeh expect karna ki script rejected insert print kare. Runner error pe ruk jaata hai, isliye dikhayi script valid dish_id insert karti hai.
- Yeh maan lena ki har SQLite connection foreign keys check karta hai. Default off hai. Yeh build unhe on karta hai. Postgres bina extra switch ke check karta hai. MySQL InnoDB check karta hai. MyISAM nahi karta tha.
- dish_id ko nullable chhodna aur phir bina dish ki sale pe hairaan hona. Yeh column NOT NULL hai, isliye sale ko ek naam lena hota hai.
- Same id number ko aise use karna jaise sale.id aur dish.id ek key hon. Har table ki apni primary key hai. Yahan woh isliye milte hain kyunki dish_id ne dish.id copy kiya.

## Summary

- **Primary key.** Woh ek row ko pehchanti hai. dish id 1 dosa hai, aur doosri row 1 use nahi kar sakti.
- **Foreign key.** sale.dish_id dish.id ki taraf point karti hai. Sale dish ki taraf point karti hai. Dish khud ki taraf nahi.
- **Pass hui row.** dish_id 1 ka insert safal hota hai, aur join 1|dosa|2 print karta hai.
- **Reject hui row.** dish_id 9 is runner pe fail hoti. Script woh failure nahi dikhati, kyunki failed statement build rok deta hai.
- **Engines.** Postgres aur MySQL InnoDB foreign key enforce karte hain. SQLite yahan enforce karta hai kyunki runner foreign keys on karta hai.

Agle chapter woh extra structure hai jo id 2 ki lookup ko tez karti hai, aur woh plan jo jump dikhata hai.

## Practice

1. Kaun sa column dish ko pehchanta hai, aur kaun sa sirf uski taraf point karta hai?

:::answer
dish.id primary key hai, isliye woh dosa ko pehchanti hai. sale.dish_id foreign key hai. Woh 1 rakhti hai, jo dosa ki id hai. sale.id sale ko pehchanti hai, aur output ka 1 sale id hai.
:::

2. Sale insert safal kyun hota hai?

:::answer
dish_id 1 hai, aur dish mein id 1 pehle se hai. REFERENCES dish(id) woh row dhoondh leti hai. NOT NULL bhi poora hota hai. Join phir 1|dosa|2 print karta hai.
:::

3. Is runner pe dish_id 9 kya karegi?

:::answer
Runner pe foreign keys on hain. Kisi dish ki id 9 nahi hai, isliye insert fail hota hai. Postgres aur MySQL InnoDB bhi use reject karte. Script woh insert nahi chalati, kyunki failure build rok deta hai.
:::

4. id 1 wali doosri dish sale se pehle bhi illegal kyun hai?

:::answer
Primary key ek row ko pehchanti hai. id 1 pehle se dosa hai. id 1 wali doosri row primary key pe fail hoti hai. Us check ko foreign key ki zaroorat nahi. Woh dish khud ka rule hai.
:::

## Interview Q&A

:::qa
Primary key kya hai?
---
Primary key ek row ko pehchanti hai. dish mein id wahi key hai. Value 1 dosa ka naam hai, null nahi ho sakti, aur doosri row use nahi kar sakti. sale ki apni primary key hai, uska naam bhi id hai, jo dish ki jagah sale ko pehchanti hai.
:::

:::qa
Foreign key kya hai?
---
Foreign key doosri table ki primary key ki taraf point karti hai. sale.dish_id REFERENCES dish(id), isliye har sale ko woh dish id rakhni chahiye jo pehle se maujood ho. Sale dish ki taraf point karti hai. Dish sale ki taraf point nahi karti. Primary key khud foreign key nahi hai.
:::

:::qa
Output ek row 1|dosa|2 kyun dikhata hai?
---
Script dosa ko dish 1 insert karti hai, phir ek sale dish_id 1 aur qty 2 ke saath. Join un keys ko milata hai. Printed 1 sale.id hai. dosa dish ka naam hai. 2 quantity hai. Doosri sale nahi hai, isliye doosri line nahi hai.
:::

:::qa
Failing insert script mein kyun nahi hai?
---
Build har statement chalata hai aur error ko toota chapter maanta hai. dish_id 9 insert fail hota, kyunki foreign keys on hain aur kisi dish ki id 9 nahi. Script woh insert dikhati hai jo pass kare, aur aap rejection ko rule ki tarah yaad rakhte ho, printed pipe table ki tarah nahi.
:::

:::qa
Foreign keys pe MySQL, Postgres, aur SQLite kahan alag hain?
---
Postgres REFERENCES enforce karta hai. MySQL InnoDB pe enforce karta hai aur purani MyISAM tables pe nahi karta tha. SQLite REFERENCES syntax accept karta hai aur use ignore karta hai jab tak connection PRAGMA foreign_keys = ON na chalaye. Yeh build woh pragma chalata hai, isliye galat dish_id yahan fail hota hai jaise Postgres pe hota hai.
:::

:::qa
UNIQUE primary key se alag kaise hai?
---
UNIQUE bhi dohraayi values mana karta hai. Table ke paas kai UNIQUE constraints ho sakte hain, aur UNIQUE column engine ke hisaab se ek NULL allow kar sakta hai. Primary key row ko pehchanti hai, NOT NULL hoti hai, aur ek hoti hai. Yeh dish table id pe primary key use karti hai aur alag UNIQUE nahi jodti.
:::

## Problems

Ab yeh padho. Yeh primary keys, foreign keys, aur NOT NULL ke official pages hain.

1. [PostgreSQL constraints](https://www.postgresql.org/docs/current/ddl-constraints.html)
2. [PostgreSQL CREATE TABLE](https://www.postgresql.org/docs/current/sql-createtable.html)
3. [PostgreSQL foreign keys](https://www.postgresql.org/docs/current/ddl-constraints.html#DDL-CONSTRAINTS-FK)
4. [MySQL foreign keys](https://dev.mysql.com/doc/refman/8.4/en/create-table-foreign-keys.html)
5. [MySQL CREATE TABLE](https://dev.mysql.com/doc/refman/8.4/en/create-table.html)
6. [SQLite foreign keys](https://www.sqlite.org/foreignkeys.html)
7. [SQLite CREATE TABLE](https://www.sqlite.org/lang_createtable.html)
