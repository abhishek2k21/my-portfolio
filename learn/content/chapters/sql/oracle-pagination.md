---
title: "Oracle pagination"
slug: oracle-pagination
section: sql
description: "Oracle 12c pehla page FETCH FIRST 2 ROWS ONLY se kata hai. Purana code ROWNUM use karta tha. Postgres aur MySQL LIMIT likhte hain."
tags: ["oracle", "fetch-first", "rownum"]
code: none
template: concept
---

## Why it matters

Bina `ORDER BY` ke "pehli do rows" maangne ka koi matlab nahi hota kyunki storage order kabhi bhi badal sakta hai. Purane Oracle versions mein `ROWNUM` sorting se *pehle* lag jaata tha, jisse query pehle koi bhi do rows pakad kar baad mein unhe sort karti thi aur galat page dikhati thi. Real-world job mein Oracle 12c+ `ORDER BY id FETCH FIRST 2 ROWS ONLY` use karta hai, jabki Postgres aur MySQL wahi kaam `LIMIT 2` se karte hain; interviews mein aapse `FETCH FIRST`, `ROWNUM`, aur `LIMIT` ke beech farak poochha jaata hai.

## Definition

**Pagination** ka matlab hai kisi ordered result mein se rows ka ek page slice karna. Oracle 12c+ mein pehla page `ORDER BY` ke baad `FETCH FIRST 2 ROWS ONLY` likh kar nikaala jaata hai, jabki purana Oracle code `ROWNUM` pseudocolumn use karta tha kyunki tab `FETCH FIRST` nahi tha. PostgreSQL aur MySQL isi kaam ke liye `LIMIT` use karte hain, aur Oracle `DUAL` naam ki ek built-in single-row table deta hai taaki bina real table wali `SELECT` query ko bhi `FROM` mil sake.

Misal ke liye, `ORDER BY id FETCH FIRST 2 ROWS ONLY` `id` ke order mein pehli do rows lautaata hai.

## How it works

### Pehli tab matlab rakhti hai jab order ho

`ORDER BY id` rows ko fix `id` order mein lagata hai; iske bina database koi bhi do rows lauta sakta hai jo storage se pehle mil jaayein. `ORDER BY` ke *baad* `FETCH FIRST 2 ROWS ONLY` likhne se pakka hota hai ki `2` rows ka slice us sorted list se hi liya jaayega (`ONLY` ka matlab hai sirf utni hi rows).

Yeh syntax Oracle 12c mein aaya—isse pehle developers ko sorted query ko ek subquery mein daal kar bahar `ROWNUM` lagana padta tha. Agle pages ke liye iske saath `OFFSET` lagaya jaata hai (jaise `OFFSET 2 ROWS FETCH NEXT 2 ROWS ONLY`, jo pehli do rows chhod kar agli do leta hai).

### ROWNUM order se pehle lagta tha

`ROWNUM` ek pseudocolumn hai jo har row ko tab milta hai jab woh us query level ke result mein aati hai—yani usi level ke `ORDER BY` se *pehle*. `WHERE ROWNUM <= 2 ORDER BY id` pehle koi bhi do rows pakad leta hai aur phir sirf unhi do ko sort karta hai, jisse galat page aata hai bhale hi `ORDER BY` likha ho.

12c se pehle ke code mein iska sahi tarika tha ki inner subquery mein sort kiya jaaye (`SELECT id, holder FROM cards ORDER BY id`) aur outer query mein `WHERE ROWNUM <= 2` lagaya jaaye. Saath hi, `ROWNUM` `1` se shuru hota hai aur tabhi badhta hai jab row `WHERE` pass kare, isliye akela `WHERE ROWNUM = 2` kuch nahi lautaata kyunki row `1` kabhi pass hi nahi hoti. `FETCH FIRST` in dono traps ko khatam kar deta hai.

### DUAL, LIMIT, aur Keyset Pagination

Oracle mein har `SELECT` ke saath `FROM` hona zaroori hai, isliye Oracle `DUAL` naam ki ek built-in ek-row table deta hai taaki `SELECT 1 AS n FROM DUAL` chal sake. **MySQL** mein bhi `DUAL` built-in hai, isliye `SELECT 1 FROM DUAL` MySQL mein bina error chalta hai (halanki MySQL aur PostgreSQL dono bina `FROM` ke seedhe `SELECT 1` bhi chala sakte hain). **PostgreSQL** mein `DUAL` nahi hota—wahan `FROM DUAL` likhne par woh `dual` naam ki real table dhoondhta hai aur error deta hai.

Pagination ke liye PostgreSQL aur MySQL `ORDER BY id LIMIT 2` likhte hain. `FETCH FIRST` ki tarah `LIMIT 2` bhi tabhi reliable page deta hai jab usse pehle `ORDER BY` laga ho.

**Keyset (cursor) pagination:** `OFFSET 10000` use karna har baar kitaab ke page 1 se 10,000 panne palatne jaisa hai—database ko pehle 10,000 rows padh kar phenkni padti hain. **Keyset pagination** ek **bookmark** ki tarah kaam karta hai: aap pichhle page ki aakhri `id` yaad rakhte hain (`WHERE id > 2 ORDER BY id FETCH FIRST 2 ROWS ONLY` ya `LIMIT 2`), jisse index seedha wahan jump karta hai aur page 500 bhi page 1 jitna tez chalta hai.

| | FETCH FIRST | ROWNUM | LIMIT | Keyset (`WHERE id > :last`) |
| --- | --- | --- | --- | --- |
| Kya hai | 12c ki page, order ke baad | Purana number, order se pehle | Postgres aur MySQL ki page | Index-backed bookmark page |
| Syntax | `FETCH FIRST 2 ROWS ONLY` | Bahar `WHERE ROWNUM <= 2` | `LIMIT 2` | `WHERE id > 2 ORDER BY id ...` |
| Kab use karo | Oracle 12c aur uske baad | Purana code padhte waqt | Postgres ya MySQL | Deep pages / infinite scroll |
| Speed ya memory | Deep `OFFSET` par slow | Andar poori list, bahar cut | Deep `OFFSET` par slow | Har page par fast (O(log N)) |
| Common pitfall | Bina `ORDER BY` ke pehli rows | Ek level par `ORDER BY` ke saath | Bina order ke `LIMIT` | Non-unique sort key par tie miss hona |

Oracle 12c aur uske baad `FETCH FIRST` chuno, kyunki `ORDER BY` aur page ek hi statement mein rehte hain.

Yeh page in statements ko SQLite par nahi chalati.

## Example

Neeche 5-row `cards` table par 4 worked examples hain (Oracle 12c+, Legacy Oracle, SQLite/Postgres/MySQL, aur `DUAL`).

| id | holder |
| --- | --- |
| 1 | Meera |
| 2 | Ravi |
| 3 | Asha |
| 4 | Kabir |
| 5 | Sara |

**Example 1 (Oracle 12c+ — Page 1 with `FETCH FIRST`):**

```sql illustrative
-- Dialect: Oracle 12c+
SELECT id, holder
FROM cards
ORDER BY id
FETCH FIRST 2 ROWS ONLY;
```

```output
id|holder
1|Meera
2|Ravi
```

`ORDER BY id` pehle sort karta hai, phir `FETCH FIRST 2 ROWS ONLY` top 2 rows slice karta hai.

**Example 2 (Legacy Oracle pre-12c — `ROWNUM` inside subquery):**

```sql illustrative
-- Dialect: Oracle (pre-12c)
SELECT id, holder
FROM (
  SELECT id, holder
  FROM cards
  ORDER BY id
)
WHERE ROWNUM <= 2;
```

```output
id|holder
1|Meera
2|Ravi
```

Inner query pehle sort karti hai aur outer `ROWNUM <= 2` pehli do rows rakhta hai. Seedhe ek level par `WHERE ROWNUM <= 2 ORDER BY id` likhne par sorting se pehle hi koi 2 rows pakad li jaati hain.

**Example 3 (SQLite / PostgreSQL / MySQL — Keyset pagination on Page 2 after `id = 2`):**

```sql
-- Dialect: SQLite (same syntax in PostgreSQL and MySQL)
CREATE TABLE cards (id INTEGER PRIMARY KEY, holder TEXT NOT NULL);
INSERT INTO cards VALUES (1,'Meera'),(2,'Ravi'),(3,'Asha'),(4,'Kabir'),(5,'Sara');
SELECT id, holder FROM cards WHERE id > 2 ORDER BY id LIMIT 2;
```

**Expected output**

```output
id|holder
3|Asha
4|Kabir
```

Oracle 12c+ par yahi keyset query `WHERE id > 2 ORDER BY id FETCH FIRST 2 ROWS ONLY` hogi—bina `OFFSET` ke seedha `id = 3` aur `4` milti hain.

**Example 4 (`DUAL` in Oracle & MySQL vs `SELECT 1` in PostgreSQL):**

```sql illustrative
-- Dialect: Oracle & MySQL (works in both; MySQL also allows SELECT 1)
SELECT 1 AS n FROM DUAL;
```

```output
n
1
```

PostgreSQL mein `DUAL` built-in nahi hai, isliye wahan sirf `SELECT 1 AS n;` likha jaata hai.

Khud try karo. `ORDER BY` hata kar `FETCH FIRST 2 ROWS ONLY` chhod do. Pehli do rows ka wada kyun tut jaata hai?

:::answer
Bina order ke storage jo do rows pehle nikale, wahi aa sakti hain. Doosri baar doosri do aa sakti hain. `FETCH FIRST` unhi rows ko kaatta hai jo us waqt result mein hain. `ORDER BY id` wada lagata hai ki chhota id pehle aaye. Page us wade ke baad hi `2` rows rakhti hai.
:::

### Dry run

Example 1 mein `ORDER BY id` `cards` table (`1` se `5`) ko sort karta hai aur `FETCH FIRST 2 ROWS ONLY` pehli do rows (`1|Meera`, `2|Ravi`) nikaalta hai. Example 2 mein pre-12c Oracle inner subquery mein pehle sort karta hai aur outer `WHERE ROWNUM <= 2` wahi do rows rakhta hai. Example 3 (SQLite/PostgreSQL/MySQL) keyset filter `WHERE id > 2` se seedha page 2 (`3|Asha`, `4|Kabir`) lautaata hai, aur Example 4 dikhata hai ki `SELECT 1 AS n FROM DUAL` Oracle aur MySQL dono mein chalta hai jabki PostgreSQL `SELECT 1 AS n` likhta hai.

## Common mistakes

- `FETCH FIRST` bina `ORDER BY` ke likhna. Pehli rows ka matlab nahi rehta.
- `WHERE ROWNUM <= 2 ORDER BY id` ek level par likhna. Number order se pehle lag jaata hai.
- `ROWNUM = 2` se doosri row maangna. `1` ke bina `2` assign nahi hota.
- Postgres par `FETCH FIRST` ki jagah bhool kar `FROM DUAL` laga dena. `DUAL` Oracle aur MySQL mein built-in hai, Postgres mein nahi.
- `LIMIT 2` bina `ORDER BY` ke page maan lena. Wahan bhi order ke bina wada nahi hai.

## Summary

- **FETCH FIRST.** Oracle 12c `ORDER BY id FETCH FIRST 2 ROWS ONLY` se pehli do rows rakhta hai.
- **Order.** Bina `ORDER BY` ke pehli rows ka wada nahi hota.
- **ROWNUM.** Purana code order andar aur `ROWNUM <= 2` bahar likhta tha, kyunki number order se pehle lagta tha.
- **DUAL.** `SELECT 1 AS n FROM DUAL` Oracle aur MySQL dono mein ek row deta hai (Oracle ko `FROM` chahiye aur MySQL mein bhi `DUAL` built-in hai), jabki PostgreSQL mein sirf `SELECT 1` chalta hai.
- **LIMIT.** PostgreSQL aur MySQL wahi page `ORDER BY id LIMIT 2` se likhte hain.

## Practice

1. `ORDER BY id FETCH FIRST 2 ROWS ONLY` pehli do rows kaun si hain, agar id `1` `Meera` hai aur id `2` `Ravi` hai?

:::answer
`1 Meera` aur `2 Ravi`. `ORDER BY id` chhote id ko pehle rakhta hai. `FETCH FIRST 2 ROWS ONLY` unme se do rakhta hai. Bina order ke yeh wada nahi rehta. 12c yeh cut ek hi statement mein karta hai. Purana `ROWNUM` is line mein nahi hai.
:::

2. `WHERE ROWNUM <= 2 ORDER BY id` ek level par page kyun bigaad sakta hai?

:::answer
`ROWNUM` row ko us level par tab number deta hai jab woh result mein aati hai, `ORDER BY` se pehle. Pehli koi bhi do rows pakdi ja sakti hain, phir sirf woh do sort hoti hain. Poori table ka chhota id bahar reh sakta hai. Sahi purana code order ko andar likhta hai aur `ROWNUM` ko bahar.
:::

## Interview Q&A

:::qa
FETCH FIRST aur ROWNUM mein farak kya hai?
---
`FETCH FIRST 2 ROWS ONLY` Oracle 12c ka syntax hai aur `ORDER BY` ke baad ordered set ki pehli do rows rakhta hai. `ROWNUM` purana pseudocolumn hai. Woh number usi level par order se pehle lagta hai. Isliye purana sahi code order ko andar aur `ROWNUM <= 2` ko bahar likhta tha. Nayi query nest nahi maangti.
:::

:::qa
ORDER BY page se pehle kyun hai?
---
Bina order ke pehli do rows woh ho sakti hain jo storage ne us waqt nikaali. Doosri baar doosri do aa sakti hain. `ORDER BY id` chhote id ko pehle rakhta hai. `FETCH FIRST` us wade ke baad cut karta hai. `LIMIT` bhi bina order ke wahi kamzori rakhta hai. Page ka matlab ordered set ki pehli n rows hai.
:::

:::qa
DUAL kya hai?
---
`DUAL` Oracle ki built-in ek-row wali table hai, aur MySQL mein bhi `DUAL` built-in hai (`SELECT 1 AS n FROM DUAL` dono par chalta hai). PostgreSQL mein `DUAL` nahi hota—wahan `FROM DUAL` likhne par woh `dual` naam ki table dhoondhta hai, isliye Postgres par seedha `SELECT 1` likhte hain.
:::

:::qa
Keyset pagination OFFSET se behtar kab hoti hai?
---
`OFFSET 10000` ko pehle 10,000 rows scan karke discard karni padti hain, isliye deep pages slow ho jaate hain. Keyset pagination (`WHERE id > :last_id ORDER BY id LIMIT 2` ya `FETCH FIRST 2 ROWS ONLY`) index ke zariye seedha agle record par jump karti hai, isliye har page fast rehta hai.
:::

:::qa
Postgres aur MySQL yahi page kaise likhte hain?
---
Woh `ORDER BY id LIMIT 2` likhte hain. `LIMIT` pehli do rows rakhta hai, order ke baad. Oracle 12c wahi kaam `FETCH FIRST 2 ROWS ONLY` se karta hai. Purana Oracle `ROWNUM` aur ek andar wali query se karta tha. Syntax alag hai. Wada wahi hai, ordered set ki pehli n rows. Bina `ORDER BY` ke teeno mein wada tut jaata hai.
:::

### Interview me ye bolo:

- "Oracle 12c+ mein `ORDER BY ... FETCH FIRST n ROWS ONLY` use hota hai; pre-12c code mein `ROWNUM` `ORDER BY` se pehle lagta tha, isliye sorting inner subquery mein karni padti thi."
- "PostgreSQL aur MySQL `ORDER BY ... LIMIT n` use karte hain, aur deep pages par `OFFSET` ki jagah index-backed keyset pagination (`WHERE id > :last_id`) tez rehti hai."
- "`DUAL` Oracle aur MySQL dono mein built-in one-row dummy table hai (`SELECT 1 FROM DUAL`), jabki PostgreSQL mein `DUAL` nahi hota aur seedha `SELECT 1` chalta hai."
