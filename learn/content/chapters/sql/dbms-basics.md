---
title: "DBMS ki buniyad"
slug: dbms-basics
section: sql
description: "Table rows aur columns hai. Query dosa print karti hai, phir idli."
tags: ["sql","table","dbms"]
code: none
---

## Why it matters

Kai programs ko same dishes chahiye. Comma wali file dosa aur idli rakh sakti hai. Woh yeh promise nahi karti ki id 1 unique rahe jab do programs likhein. Database management system woh program hai jo table rakhta hai, key check karta hai, aur un programs ko jawab deta hai. Asli job mein menu aur price ek table mein rehte hain, aur har service usi table ko padhti hai. Interviewer pehle row aur column ka naam poochta hai.

## Definition

Table rows aur columns hai. Har row ek record hai. Har column us record ka ek fact hai. Jo program table rakhta hai use database management system kehte hain, DBMS. Jis bhasha se aap usse baat karte ho use SQL kehte hain.

Is table ka naam dish hai. Ek row dosa hai, 120 rupaye. Doosri row idli hai, 40 rupaye. Columns id, name, aur price hain. id aur price integers hain. name text hai. Primary key ek row ko pehchanti hai. Yahan primary key id hai, isliye number 1 dosa ka hai aur doosri row ka nahi ho sakta.

Table ki shape schema hai. Rows data hain. CREATE schema likhta hai. INSERT data likhta hai. SELECT data padhta hai. Query wahi padhai hai. Is script mein filter nahi hai, isliye dono rows wapas aati hain.

Build script ko naye SQLite database pe chalata hai. Jo statement sirf table banati hai ya rows daalti hai, woh kuch print nahi karti. SELECT column names print karta hai, phir har row ek line, cells ke beech pipe. Missing cell ka shabd NULL hai. Is script mein koi missing cell nahi hai.

MySQL aur Postgres maan te hain ki table rows aur columns hai. Har rule pe woh agree nahi karte. Postgres unquoted naam ko lowercase kar deta hai, isliye Dish aur dish same naam hain jab tak aap quotes na lagao. MySQL mein table-name ka case operating system aur lower_case_table_names pe depend karta hai. || se text jodna Postgres aur SQLite mein hota hai. MySQL CONCAT maangta hai jab tak PIPES_AS_CONCAT on na ho. Postgres LIKE case-sensitive hai. MySQL ki aam utf8mb4 collation nahi hai. Yeh farak aap tab dekho ge jab baad ka chapter text filter kare.

Isolation transactions chapter ka topic hai. Yahan ek fact kaafi hai. Postgres default READ COMMITTED use karta hai, aur READ UNCOMMITTED ko READ COMMITTED ki tarah treat karta hai, isliye statement woh row nahi dekhti jo abhi commit nahi hui. MySQL InnoDB default REPEATABLE READ use karta hai. Doosre engine ki uncommitted value ko Postgres ka result mat kehna.

## Example

Brute force printed rows ko yaad karna hai, better step pehle input table likhta hai, aur optimal step woh query hai jo build chalati hai, output table uske neeche.

Input table query se pehle ka menu hai. dish mein do rows hain.

| id | name | price |
| --- | --- | --- |
| 1 | dosa | 120 |
| 2 | idli | 40 |

```sql
CREATE TABLE dish (id INTEGER PRIMARY KEY, name TEXT NOT NULL, price INTEGER NOT NULL);
INSERT INTO dish (id, name, price) VALUES (1, 'dosa', 120), (2, 'idli', 40);
SELECT id, name, price FROM dish ORDER BY id;
```

**Expected output**

```output
id|name|price
1|dosa|120
2|idli|40
```

Script ko upar se padho. CREATE TABLE dish khaali table banata hai, teen columns ke saath. id pe INTEGER PRIMARY KEY ka matlab hai har id ek row ko pehchanti hai. TEXT NOT NULL ka matlab hai name text hona chahiye aur present hona chahiye. INTEGER NOT NULL ka matlab hai price poora number hona chahiye, rupayon ka. INSERT dosa 120 aur idli 40 likhta hai. SELECT id, name, aur price maangta hai. ORDER BY id kehta hai pehle id 1, phir id 2.

Output ka header id|name|price hai. Agli line 1|dosa|120 hai. Aakhri line 2|idli|40 hai. Pipe cells ke beech ki seema hai. Build is text ko fence se milata hai, isliye ulti row galat result hai.

Script khaali database se shuru hoti hai. CREATE bhool gaye to INSERT error hai, khaali table nahi. ORDER BY bhool gaye to cells sahi ho sakte hain aur order phir bhi badal sakta hai. Postgres ORDER BY ke bina order ka promise nahi karta. MySQL bhi nahi karta. SQLite aksar insert ke order pe chalta hai, aur uspe bhi bharosa mat karo.

## Dry run

Shuru mein koi row nahi hai. INSERT dosa ko id 1 aur price 120 deta hai. Idli ko id 2 aur price 40 deta hai. SELECT mein WHERE nahi hai, isliye dono rows rehti hain. ORDER BY id dosa ko pehli line pe rakhta hai aur idli ko doosri pe. Un lines pe price 120 aur 40 hai. Kuch filter nahi hua. Kuch update nahi hua. Sirf idli chahiye thi to yeh query galat tool hai, kyunki yeh poori table print karti hai. Chapter tab khatam hai jab aap output fence dekhe bina woh do lines input se likh sako.

## Common mistakes

- Output grid ko input grid se pehle padhna.
- SQL mein == likhna. Comparison = hai. Baad ke update mein assignment SET hai.
- Yeh expect karna ki Postgres LIKE Dosa aur dosa ko same text maane. Nahi maanta.
- Missing cell ko zero kehna. Missing cell NULL hota hai, aur yeh script use print nahi karti.
- Doosre engine ki uncommitted row ko Postgres pe copy karna. Postgres woh read rokta hai.

## Summary

- **Table.** Table rows aur columns hai. dish mein do rows aur teen columns hain.
- **Key.** Primary key ek row ko pehchanti hai. id 1 dosa hai, aur id 2 idli hai.
- **Script.** CREATE shape banata hai, INSERT rows likhta hai, aur SELECT unhe padhta hai.
- **Order.** ORDER BY id dosa ko idli se pehle print karta hai. Bina uske MySQL aur Postgres order na dein.
- **Engines.** SQLite script chalata hai. MySQL aur Postgres shape pe agree karte hain, aur names, LIKE, aur || pe nahi.

Agle chapter mein UPDATE ek row badalta hai aur DELETE ek row hataata hai.

## Practice

1. Input table ki pehli row kya hai?

:::answer
Pehli row id 1 hai, name dosa, price 120. Doosri row id 2 hai, name idli, price 40. SELECT se pehle woh grid padho.
:::

2. Script kaun sa engine chalata hai, aur farak ke liye kaun se engines ka naam aata hai?

:::answer
SQLite script ko naye database pe chalata hai. MySQL aur Postgres un engines ke naam hain jinke rules names pe, LIKE pe, aur || aur CONCAT pe alag hain. Script ke neeche wali pipe table SQLite ka result hai.
:::

3. dosa idli se pehle kyun print hota hai?

:::answer
ORDER BY id primary key se sort karta hai. id 1 dosa hai aur id 2 idli hai, isliye dosa pehli output line hai. Price pehle 120 hai, phir 40.
:::

4. Doosra insert id 1 use kare to kya hota hai?

:::answer
Primary key ek row ko pehchanti hai. id 1 pehle se dosa hai. id 1 wala doosra insert fail hota hai. Reject hone pe table mein wahi do rows rehti hain.
:::

## Interview Q&A

:::qa
Table kya hai?
---
Table rows aur columns hai. Har row ek record hai, aur har column us record ka ek fact hai. Is chapter mein rows dosa 120 aur idli 40 hain. Columns id, name, aur price hain.
:::

:::qa
Primary key kya hai?
---
Primary key ek row ko pehchanti hai. dish mein primary key id hai. Value 1 dosa ka naam hai, aur doosri row 1 use nahi kar sakti. Foreign key baad ka idea hai. Woh doosri table ki primary key ki taraf point karti hai.
:::

:::qa
DBMS comma wali file se zyada kyun hai?
---
File wahi do dishes rakh sakti hai. Woh yeh check nahi karti ki id 1 unique rahe jab do programs likhein, aur un programs ko ek shared jawab nahi deti. DBMS table rakhta hai aur key check karta hai.
:::

:::qa
Is lesson mein MySQL aur Postgres kahan alag hain?
---
Postgres unquoted naam ko lowercase kar deta hai. MySQL mein table-name ka case operating system aur lower_case_table_names pe depend karta hai. Postgres LIKE case-sensitive hai. || se text jodna Postgres aur SQLite ka hai, aur MySQL CONCAT maangta hai jab tak PIPES_AS_CONCAT on na ho. Jo script aap yahan dubara chala sakte ho woh SQLite wali hai.
:::

:::qa
Output fence asal mein kya check karta hai?
---
Woh us text ko check karta hai jo SELECT print karta hai. Header column names hain, pipe se jude. Har agali line ek row hai. Yeh result id|name|price hai, phir 1|dosa|120, phir 2|idli|40. CREATE aur INSERT kuch print nahi karte.
:::

:::qa
READ COMMITTED kya mana karta hai?
---
Woh dirty read mana karta hai, matlab woh row jo doosre transaction ne commit nahi ki. Postgres READ UNCOMMITTED ko READ COMMITTED ki tarah treat karta hai, aur READ COMMITTED uska default hai. MySQL InnoDB default REPEATABLE READ hai. Doosre engine ki uncommitted value ko Postgres ka result mat kehna. Transactions chapter us read ko chalata hai.
:::

## Problems

Ab yeh padho. Yeh table, names, aur us SQLite ke official pages hain jise build chalata hai.

1. [PostgreSQL SQL tutorial](https://www.postgresql.org/docs/current/tutorial-sql.html)
2. [PostgreSQL tables](https://www.postgresql.org/docs/current/ddl-basics.html)
3. [PostgreSQL identifiers](https://www.postgresql.org/docs/current/sql-syntax-lexical.html)
4. [MySQL creating tables](https://dev.mysql.com/doc/refman/8.4/en/creating-tables.html)
5. [MySQL identifier case](https://dev.mysql.com/doc/refman/8.4/en/identifier-case-sensitivity.html)
6. [SQLite CREATE TABLE](https://www.sqlite.org/lang_createtable.html)
