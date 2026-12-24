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

### DUAL aur LIMIT

Oracle mein har `SELECT` ke saath `FROM` hona zaroori hai, isliye Oracle `DUAL` naam ki ek-row table deta hai taaki `SELECT 1 AS n FROM DUAL` chal sake. PostgreSQL aur MySQL mein aap bina `FROM` ke seedhe `SELECT 1` chala sakte hain.

Pagination ke liye PostgreSQL aur MySQL `ORDER BY id LIMIT 2` likhte hain. `FETCH FIRST` ki tarah `LIMIT 2` bhi tabhi reliable page deta hai jab usse pehle `ORDER BY` laga ho.

| | FETCH FIRST | ROWNUM | LIMIT |
| --- | --- | --- | --- |
| Kya hai | 12c ki page, order ke baad | Purana number, order se pehle | Postgres aur MySQL ki page |
| Syntax | `FETCH FIRST 2 ROWS ONLY` | Bahar `WHERE ROWNUM <= 2` | `LIMIT 2` |
| Kab use karo | Oracle 12c aur uske baad | Purana code padhte waqt | Postgres ya MySQL |
| Speed ya memory | Ek statement, ordered cut | Andar poori list, bahar do rows | Ordered cut, engine ke hisaab se |
| Common pitfall | Bina `ORDER BY` ke pehli rows | Ek level par `ORDER BY` ke saath | Bina order ke `LIMIT` |

Oracle 12c aur uske baad `FETCH FIRST` chuno, kyunki `ORDER BY` aur page ek hi statement mein rehte hain.

Yeh page in statements ko SQLite par nahi chalati.

## Example

Id ke hisaab se pehli do rows kaun si syntax rakhegi, `FETCH FIRST` ya seedha `ROWNUM`, yeh pehle guess karo.

```sql illustrative
SELECT id, holder
FROM cards
ORDER BY id
FETCH FIRST 2 ROWS ONLY;
```

Neeche ka result sample hai, id `1` aur `2` wali do rows ka.

```output
1 Meera
2 Ravi
```

`ORDER BY id` chhote id ko pehle rakhta hai. `FETCH FIRST 2 ROWS ONLY` unme se do rakhta hai. `Meera` aur `Ravi` isi order mein hain. Bina `ORDER BY` ke yeh do naam wada nahi karte. 12c yeh cut usi statement mein karta hai.

Purana code nest kyun maangta tha, yeh pehle guess karo.

```sql illustrative
SELECT id, holder
FROM (
  SELECT id, holder
  FROM cards
  ORDER BY id
)
WHERE ROWNUM <= 2;
```

Andar wali query order likhti hai. Bahar `ROWNUM <= 2` us ordered list ki pehli do rows rakhta hai. Seedha `WHERE ROWNUM <= 2 ORDER BY id` pehle koi do rows pakad kar unhe sort karta hai. Page tab galat ho sakti hai. Nest purane jaal ko seedha karta tha. `FETCH FIRST` ab woh nest nahi maangta.

`DUAL` ek chhota example hai. `SELECT` ko row kahan se milti hai, yeh pehle guess karo.

```sql illustrative
SELECT 1 AS n FROM DUAL;
```

```output
1
```

`DUAL` ek row deta hai, isliye `1` return ho sakta hai. Oracle bina `FROM` ke yeh select nahi chalata. PostgreSQL aur MySQL `SELECT 1` bina `DUAL` ke chala sakte hain. Page ki query `cards` se rehti hai. `DUAL` tab hai jab koi table na ho.

Khud try karo. `ORDER BY` hata kar `FETCH FIRST 2 ROWS ONLY` chhod do. Pehli do rows ka wada kyun tut jaata hai?

:::answer
Bina order ke storage jo do rows pehle nikale, wahi aa sakti hain. Doosri baar doosri do aa sakti hain. `FETCH FIRST` unhi rows ko kaatta hai jo us waqt result mein hain. `ORDER BY id` wada lagata hai ki chhota id pehle aaye. Page us wade ke baad hi `2` rows rakhti hai.
:::

## Common mistakes

- `FETCH FIRST` bina `ORDER BY` ke likhna. Pehli rows ka matlab nahi rehta.
- `WHERE ROWNUM <= 2 ORDER BY id` ek level par likhna. Number order se pehle lag jaata hai.
- `ROWNUM = 2` se doosri row maangna. `1` ke bina `2` assign nahi hota.
- Postgres par `FETCH FIRST` ki jagah bhool kar `FROM DUAL` laga dena. `DUAL` Oracle ki table hai.
- `LIMIT 2` bina `ORDER BY` ke page maan lena. Wahan bhi order ke bina wada nahi hai.

## Summary

- **FETCH FIRST.** Oracle 12c `ORDER BY id FETCH FIRST 2 ROWS ONLY` se pehli do rows rakhta hai.
- **Order.** Bina `ORDER BY` ke pehli rows ka wada nahi hota.
- **ROWNUM.** Purana code order andar aur `ROWNUM <= 2` bahar likhta tha, kyunki number order se pehle lagta tha.
- **DUAL.** `SELECT 1 AS n FROM DUAL` ek row deta hai, kyunki Oracle ko `FROM` chahiye.
- **LIMIT.** PostgreSQL aur MySQL wahi page `ORDER BY id LIMIT 2` se likhte hain.

Agla chapter JDBC hai, jahan Java database se connect karti hai.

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
`DUAL` Oracle ki ek row wali table hai. `SELECT 1 AS n FROM DUAL` us row se number `1` laata hai, kyunki Oracle ka `SELECT` ko `FROM` chahiye. PostgreSQL aur MySQL `SELECT 1` bina `FROM` ke chala sakte hain. `FROM DUAL` un par `dual` naam ki table dhoondhta hai. Page ki query `cards` se aati hai. `DUAL` tab hai jab koi table na ho.
:::

:::qa
Postgres aur MySQL yahi page kaise likhte hain?
---
Woh `ORDER BY id LIMIT 2` likhte hain. `LIMIT` pehli do rows rakhta hai, order ke baad. Oracle 12c wahi kaam `FETCH FIRST 2 ROWS ONLY` se karta hai. Purana Oracle `ROWNUM` aur ek andar wali query se karta tha. Syntax alag hai. Wada wahi hai, ordered set ki pehli n rows. Bina `ORDER BY` ke teeno mein wada tut jaata hai.
:::
