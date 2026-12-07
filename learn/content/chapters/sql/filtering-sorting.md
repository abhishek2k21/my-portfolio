---
title: "Filtering aur Sorting"
slug: filtering-sorting
section: sql
description: "WHERE, AND, ORDER BY, aur LIKE, input menu ke saath aur jo rows bachi hain."
tags: ["sql","where","order-by","like"]
code: none
---

## Why it matters

Yeh chapter Filtering aur Sorting hai. Numbers chhote menu ke hain: dosa 120 rupaye aur idli 40, jab tak script kuch aur na kahe. Aap input grid pe ungli rakh sako, phir query pe, phir output grid pe, aur bolo kaun si row hili. WHERE rows ko rakhta hai. AND ka matlab hai dono tests pass hone chahiye. ORDER BY price, name pehle price se sort karta hai, phir name se. dosa 120 Bengaluru ka hai, isliye woh bahar hai. vada 30 idli 40 se pehle aata hai. Postgres LIKE 'd%' pe sirf dosa lautaayega, kyunki uska LIKE case-sensitive hai. MySQL ki aam collation aur yeh SQLite run dono Dosa aur dosa lautaate hain.

## Definition

Table rows ka set hai jin ke columns same hain. Query un rows ko padhti hai ya badalti hai. CI check sakht hai: script naye SQLite database pe chalti hai, aur output fence stdout se bilkul milna chahiye. Build in scripts ko SQLite pe chalata hai, har script ka naya database. Jo statement sirf rows banata ya badalta hai, woh kuch print nahi karta. Query column names print karti hai, phir har row ek line, cells ke beech pipe. NULL ka shabd NULL hai. Yahi output table hai.

MySQL aur Postgres is lesson ki shape pe agree karte hain aur kuch rules pe nahi. Postgres unquoted naam ko lowercase kar deta hai. MySQL table-name ka case operating system aur lower_case_table_names pe depend karta hai. Postgres LIKE case-sensitive hai, aur ILIKE case-insensitive form hai. MySQL ki aam utf8mb4 collation case-insensitive hai, isliye LIKE 'd%' Dosa se mil sakta hai. SQLite ka ASCII LIKE bhi case-insensitive hai, isliye yeh CI run dono spellings ko tab milata hai jab chapter woh sawal poochta hai. Postgres INSERT RETURNING use kar sakta hai. MySQL nahi. || se string jodna Postgres aur SQLite ka hai. MySQL CONCAT maangta hai jab tak PIPES_AS_CONCAT on na ho.

Isolation tez farak hai. Postgres READ UNCOMMITTED ko READ COMMITTED ki tarah treat karta hai, aur READ COMMITTED default hai. Ek statement un rows ko dekhti hai jo us statement se pehle commit ho chuki hon. MySQL InnoDB ka default REPEATABLE READ hai. Uska READ UNCOMMITTED dirty-read kar sakta hai. Uska READ COMMITTED har statement ka naya snapshot leta hai aur dirty-read nahi karta. Transactions chapter ka H2 program dirty 40 dikhata hai, phir committed 100. Us 40 ko Postgres pe mat copy karo.

## Example

Brute force output yaad karna hai bina input ke. Better step pehle input grid likhta hai. Optimal step woh script hai jo build chalati hai, output table uske neeche. Agar aap input aur query se output dubara na bana sako, result sirf ek number hai jo aapne ek baar dekha.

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

Filtering aur Sorting ke liye rows ko awaaz se bolo, pipe table pe bharosa karne se pehle. Input grid se shuru karo aur har column ka naam lo. Phir SQL ko CREATE se aakhri SELECT tak padho. Build us script ko khaali database deta hai, isliye jo table aap banana bhool gaye woh error hai, khaali result nahi. Output ki header line column list hai. Har agali line ek row hai. Pipe cells ke beech ki seema hai. Agar aapko jo row chahiye thi woh nahi hai, to WHERE ya JOIN ne use hata diya. Agar aapko number chahiye tha aur NULL dikha, to join ki right side gayab thi. Filtering and Sorting tab khatam hai jab aap output ko input se bina peeche dekhe bana sako.

## Dry run

WHERE rows ko rakhta hai. AND ka matlab hai dono tests pass hone chahiye. ORDER BY price, name pehle price se sort karta hai, phir name se. dosa 120 Bengaluru ka hai, isliye woh bahar hai. vada 30 idli 40 se pehle aata hai. Postgres LIKE 'd%' pe sirf dosa lautaayega, kyunki uska LIKE case-sensitive hai. MySQL ki aam collation aur yeh SQLite run dono Dosa aur dosa lautaate hain.

## Common mistakes

- Output ko input grid se pehle padhna.
- SQL ke andar compare ke liye galat nishaan. SQL comparison = hai, aur assignment SET hai.
- Yeh expect karna ki Postgres LIKE Dosa aur dosa dono se mile. Nahi milega.
- H2 ke dirty read 40 ko Postgres ka result maan lena. Postgres woh read rokta hai.

## Summary

- Input table script ke upar wali grid hai. Output table woh pipe result hai jise build check karti hai.
- SQLite script chalata hai. Postgres aur MySQL ka naam tab aata hai jab unke rules alag hon.
- WHERE rows ko rakhta hai. AND ka matlab hai dono tests pass hone chahiye. ORDER BY price, name pehle price se sort karta hai, phir name se.
- Gayab WHERE ya gayab join condition har row badal deti hai, kahani ki ek row nahi.
- READ COMMITTED dirty read rokta hai. H2 wali value 40 ko Postgres ka result mat samjho.

## Practice

1. Is chapter ki input table ki pehli row kya hai?

:::answer
Input table script ke upar likhi hai. SELECT se pehle woh grid padho. Output table sirf woh rows hain jinhe query ne rakha. WHERE rows ko rakhta hai.
:::

2. CI mein script kaun sa engine chalata hai, aur comparison kaun se hain?

:::answer
SQLite script chalata hai. Postgres aur MySQL comparison hain. Farak tabhi copy karo jab official page yeh kahe. Script ke neeche wali pipe table SQLite ka result hai.
:::

3. Is chapter ke change pe WHERE gayab ho to kya hoga?

:::answer
Gayab WHERE har row pe change laga deta hai. Yeh scripts row ka naam lete hain. WHERE hat jaaye to output printed table se nahi milega.
:::

## Interview Q&A

:::qa
Input table aur output table ek cheez kyun nahi hain?
---
Input woh rows hain jo aapne insert ki. Output woh hai jo query ne lautaaya. WHERE rows ko rakhta hai. AND ka matlab hai dono tests pass hone chahiye. ORDER BY price, name pehle price se sort karta hai, phir name se. dosa 120 Bengaluru ka hai, isliye woh bahar hai. vada 30 idli 40 se pehle aata hai. Postgres LIKE 'd%' pe sirf dosa lautaayega, kyunki uska LIKE case-sensitive hai. MySQL ki aam collation aur yeh SQLite run dono Dosa aur dosa lautaate hain.
:::

:::qa
Is lesson mein MySQL aur Postgres kahan alag hain?
---
Woh identifier case pe alag hain, LIKE case-sensitive hai ya nahi, RETURNING pe, || aur CONCAT pe, aur default isolation level pe. Jo script aap dubara chala sakte ho woh SQLite wali hai.
:::

:::qa
READ COMMITTED kya mana karta hai?
---
Woh dirty read mana karta hai. Postgres READ UNCOMMITTED ko READ COMMITTED ki tarah treat karta hai. MySQL InnoDB READ COMMITTED bhi dirty-read nahi karta. H2 READ UNCOMMITTED uncommitted 40 dikha sakta hai.
:::

:::qa
Primary key kya hai, aur foreign key kya hai?
---
Primary key apni table ki ek row ka naam hai. Foreign key doosri table ki primary key ki taraf point karti hai. Sale dish ki taraf point karti hai. Dish khud ki taraf point nahi karti.
:::

:::qa
LEFT JOIN mein NULL ka matlab kya hai?
---
NULL ka matlab hai right side ki row gayab thi. Yeh zero nahi hai aur khaali string nahi hai. Runner shabd NULL print karta hai.
:::

## Problems

Ab yeh padho. Yeh Postgres, MySQL, aur us SQLite ke official pages hain jise build chalata hai.

1. [PostgreSQL SQL commands](https://www.postgresql.org/docs/current/sql.html)
2. [PostgreSQL isolation](https://www.postgresql.org/docs/current/transaction-iso.html)
3. [PostgreSQL pattern matching](https://www.postgresql.org/docs/current/functions-matching.html)
4. [MySQL 8.4 SELECT](https://dev.mysql.com/doc/refman/8.4/en/select.html)
5. [MySQL 8.4 isolation](https://dev.mysql.com/doc/refman/8.4/en/innodb-transaction-isolation-levels.html)
6. [SQLite expressions](https://www.sqlite.org/lang_expr.html)
