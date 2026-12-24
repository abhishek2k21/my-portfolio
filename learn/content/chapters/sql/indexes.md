---
title: "Indexes"
slug: indexes
section: sql
description: "Index extra structure hai jo lookup tez karti hai aur space leti hai."
tags: ["sql","index","explain"]
code: none
---

## Why it matters

Table mein sirf do dishes hon to `id` 2 dhoondhne ke liye har row padhna chal jaata hai, lekin jab table mein laakhon rows hon to woh plan fail ho jaata hai. Index ek extra data structure hai jo lookup ko tez karta hai, badle mein thoda extra space aur write overhead leta hai. Real-world job mein jab koi request `id` se ek order maangti hai, to database poori table scan karne ke bajay seedha us row par jump karta hai; interviews mein aapko query plan padh kar batana hota hai ki writes par index ki kya cost aati hai.

## Definition

Index keys ko sorted order mein rakhta hai aur matching table rows ki taraf point karta hai—yeh koi alag table nahi hai jise aap naam se query karein, balki ek internal lookup structure hai jise engine row padhne se pehle use karta hai. Kyunki primary key har row ko uniquely pehchanti hai, database engine use pehle se index karke rakhta hai, isliye fast lookup ke liye aapko `id` par doosra index jodne ki zaroorat nahi hoti.

Zyadatar indexes **B-tree** structure use karte hain jisme keys sorted rehti hain, taaki engine pehli row se chalne ke bajay seedhe target key par jump kar sake. Index kaam kar raha hai ya nahi, iska andaaza lagane ke bajay aap query plan padh kar verify karte hain. Is speed ki ek cost hoti hai: har `INSERT` ya `UPDATE` par engine ko row ke saath index bhi update karna padta hai, aur index disk space bhi leta hai. Do rows ki table par time ka farak dikhai nahi deta, isliye aapka asli saboot query plan hai, koi andaza nahi.

Har column par blind tareeke se index mat lagaiye; sirf unhi columns par index lagaiye jinhe aapki queries filter ya look up karti hain, kyunki jin columns par aap kabhi search nahi karte aur jo chhoti tables hamesha scan hoti hain unhe extra index se koi fayda nahi hota. Is chapter ki query `WHERE id = 2` par lookup karti hai, jise primary key pehle se cover karti hai.

:::diagram
title: The index points at the row
caption: The index keeps ids in order and points at the matching row. A lookup for id 2 reads the index, then only that row. It does not read the row for id 1 first.
lane: lookup id 2
lane: index | row for id 2
:::

## Example

Brute force printed rows ko yaad karna hai, better step pehle input table likhta hai, aur optimal step woh query hai jo build chalati hai, output table uske neeche.

Do dishes hain. Lookup WHERE id = 2 hai. Plan integer primary key use karta hai.

| id | name | price |
| --- | --- | --- |
| 1 | dosa | 120 |
| 2 | idli | 40 |

```sql
CREATE TABLE dish (id INTEGER PRIMARY KEY, name TEXT NOT NULL, price INTEGER NOT NULL);
INSERT INTO dish VALUES (1, 'dosa', 120), (2, 'idli', 40);
EXPLAIN QUERY PLAN SELECT name FROM dish WHERE id = 2;
```

**Expected output**

```output
plan
SEARCH dish USING INTEGER PRIMARY KEY (rowid=?)
```

Table dosa ko id 1 aur 120 pe rakhti hai, aur idli ko id 2 aur 40 pe. Statement name ka SELECT nahi hai. Woh us lookup ka EXPLAIN QUERY PLAN hai. SQLite header plan print karta hai, phir ek detail line. SEARCH dish USING INTEGER PRIMARY KEY (rowid=?) ka matlab hai engine primary key pe jump karta hai. Woh pehle dosa scan nahi karta aur phir idli. SQLite mein INTEGER PRIMARY KEY rowid hai, isliye plan rowid=? kehta hai.

Postgres is command ko EXPLAIN kehta hai. MySQL bhi EXPLAIN kehta hai. Plan ke shabd alag hain. Idea wahi hai: plan padho, usse pehle ki aap aisa index jodo jiska naam aap na le sako. Is SQLite sentence ko Postgres ke jawab mein mat chipkao jaise text same ho. Kaho ki primary key index hai, aur plan us key se lookup dikhata hai, har row ke scan ki jagah.

name pe lookup, is table mein, extra index nahi rakhti. Engine dono rows padh sakta hai. Yeh script woh scan nahi dikhati. Dikhaaya plan sirf id lookup hai. Agar aap name pe index jodo aur plan phir bhi SCAN kahe, to woh index woh nahi hai jo query ne use kiya. Plan ki line ka naam lo, warna yeh mat kaho ki index ne madad ki.

## Dry run

dosa ko id 1 insert karo aur idli ko id 2. SELECT name FROM dish WHERE id = 2 ka plan maango. Engine integer primary key chunta hai. Printed detail SEARCH dish USING INTEGER PRIMARY KEY (rowid=?) hai. id 2 ki lookup index padhti hai aur phir idli wali row. Woh pehle dosa wali row nahi padhti. Upar wali picture wahi jump hai: lookup id 2, phir index, phir id 2 ki row. Output naam idli nahi hai. EXPLAIN QUERY PLAN plan print karta hai, aur plain SELECT naam print karta. Yeh fence plan hai. WHERE ko aise column pe badlo jiska index nahi, to yeh line imaandar plan nahi rehti.

## Common mistakes

- Index jodna aur plan kabhi na padhna. Plan se pata chalta hai ki lookup ne use kiya.
- Har column pe index lagana. Har extra index space leta hai aur INSERT aur UPDATE ko zyada kaam karwata hai.
- Yeh expect karna ki fence idli print kare. Statement EXPLAIN QUERY PLAN hai, isliye text plan ki line hai.
- SQLite ka INTEGER PRIMARY KEY (rowid=?) Postgres ya MySQL ke jawab mein chipkana. Woh engines primary key index karte hain aur alag EXPLAIN text print karte hain.
- Index ko table samajh lena. Table rows hain. Index extra structure hai jo row ki taraf point karta hai.

## Summary

- **Structure.** Index extra sorted structure hai jo rows ki taraf point karta hai. Woh lookup tez karti hai aur space leti hai.
- **Primary key.** id pehle se indexed hai. Plan id 2 pe jump karta hai aur dosa ko pehle nahi padhta.
- **Plan.** SQLite SEARCH dish USING INTEGER PRIMARY KEY (rowid=?) print karta hai. Wohi line output hai.
- **Cost.** Writes ko index bhi update karna hota hai. Do row ki table tez mehsoos nahi hogi. Plan pe bharosa karo.
- **Engines.** Postgres EXPLAIN kehta hai. MySQL EXPLAIN kehta hai. Shabd alag hain. Lookup ka idea wahi hai. Build SQLite chalata hai.

Agle chapter transaction hai: kai writes jo saath commit hon, ya saath roll back hon.

## Practice

1. Plan ki line kya kehti hai, aur kya nahi kehti?

:::answer
Woh kehti hai SEARCH dish USING INTEGER PRIMARY KEY (rowid=?). Woh naam idli print nahi karti. Statement ne id 2 ki lookup ka plan maanga, row khud nahi.
:::

2. Lookup dosa ko kyun chhodti hai?

:::answer
Primary key index hai. Engine id 2 pe jump karta hai, jo idli hai, aur us row ko padhta hai. Woh pehle id 1 nahi chalta. Diagram wahi jump hai, lookup se index se id 2 ki row tak.
:::

3. Index ka cost kya hai?

:::answer
Woh space leti hai, aur key ka har insert ya update row ke saath index bhi update karta hai. Is do-row table pe time ka farak dikhta nahi. Plan saboot hai ki lookup ne key use ki.
:::

4. id pe doosra index yahan zaroori kyun nahi?

:::answer
INTEGER PRIMARY KEY pehle se woh index hai jo SQLite id ke liye use karta hai. Plan usi key ka naam leta hai. Usi column pe doosra index zyada space leta, aur woh structure nahi hai jo yeh plan dikhata hai.
:::

## Interview Q&A

:::qa
Index kya hai?
---
Index extra structure hai jo lookup tez karti hai aur space leti hai. Woh keys ko order mein rakhta hai aur matching rows ki taraf point karta hai. Woh table nahi hai. Table ab bhi dosa aur idli rakhti hai. Index woh raasta hai jis se engine har row padhe bina id 2 pe jump karta hai.
:::

:::qa
Yeh plan primary key kyun use karta hai?
---
WHERE id = 2 us column ko dhoondhta hai jo INTEGER PRIMARY KEY hai. SQLite us key ko rowid ki tarah index karta hai. EXPLAIN QUERY PLAN SEARCH dish USING INTEGER PRIMARY KEY (rowid=?) print karta hai. Engine ko us line ke liye id pe doosre index ki zaroorat nahi.
:::

:::qa
SQLite, Postgres, aur MySQL ke EXPLAIN mein kya farak hai?
---
Yeh script SQLite ka EXPLAIN QUERY PLAN use karti hai, aur detail line INTEGER PRIMARY KEY aur rowid ka naam leti hai. Postgres EXPLAIN use karta hai, aur MySQL EXPLAIN use karta hai. Dono primary key index karte hain, aur unka plan text yeh SQLite sentence nahi hai. Lookup batao, aur yeh mat samjho ki shabd milte hain.
:::

:::qa
Index kab chhodna chahiye?
---
Use chhodo jab table chhoti ho aur scan sasta ho, ya jab koi query us column pe filter na kare. Har index space leta hai aur writes dheemi karta hai, kyunki write ko index bhi update karna hota hai. Index us lookup ke liye jodo jise aap plan mein dikha sako, jaise is chapter mein id.
:::

:::qa
Output idli kyun nahi hai?
---
SQL EXPLAIN QUERY PLAN hai, SELECT name nahi. Fence header plan hai aur search line hai. SELECT name FROM dish WHERE id = 2 idli print karta, aur woh alag statement hai. Yeh chapter check karta hai ki aap plan padh sako.
:::

:::qa
Diagram woh kya dikhata hai jo plan bhi dikhata hai?
---
id 2 ki lookup index pe jaati hai aur phir id 2 ki row pe. Woh pehle id 1 ki row nahi padhti. Plan ka SEARCH ... INTEGER PRIMARY KEY wahi jump hai, us text mein jo SQLite print karta hai. Picture aur plan agree karte hain.
:::

## Problems

Ab yeh padho. Yeh indexes aur har engine ke plan text ke official pages hain.

1. [PostgreSQL indexes](https://www.postgresql.org/docs/current/indexes.html)
2. [PostgreSQL EXPLAIN](https://www.postgresql.org/docs/current/sql-explain.html)
3. [PostgreSQL index types](https://www.postgresql.org/docs/current/indexes-types.html)
4. [MySQL CREATE INDEX](https://dev.mysql.com/doc/refman/8.4/en/create-index.html)
5. [MySQL EXPLAIN](https://dev.mysql.com/doc/refman/8.4/en/explain.html)
6. [SQLite query planning](https://www.sqlite.org/queryplanner.html)
7. [SQLite EXPLAIN](https://www.sqlite.org/lang_explain.html)
