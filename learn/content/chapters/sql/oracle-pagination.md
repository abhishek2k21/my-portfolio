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

Bina order ke "pehli do rows" ka koi matlab nahi hota, kyunki storage ka order badal sakta hai. Purana Oracle `ROWNUM` order se pehle laga deta tha, isliye galat do rows chhoot jaati thi. Page ka wada ordered rows par hi tikta hai. Interviewer `FETCH FIRST`, `ROWNUM`, aur `LIMIT` alag poochta hai. Asli job mein Oracle 12c `ORDER BY id FETCH FIRST 2 ROWS ONLY` likhta hai, aur Postgres ya MySQL wahi page `LIMIT 2` se likhte hain.

## Definition

Pagination result ki ek page kaatti hai. English mein ise pagination kehte hain. Oracle 12c par pehli page `FETCH FIRST 2 ROWS ONLY` hai, `ORDER BY` ke baad. Purana code `ROWNUM` use karta tha, kyunki `FETCH FIRST` tab tha hi nahi. PostgreSQL aur MySQL `LIMIT` likhte hain. `DUAL` ek alag chhoti table hai, jisse Oracle `SELECT` ko `FROM` de sake.

Chhota example: `ORDER BY id FETCH FIRST 2 ROWS ONLY` id ke hisaab se pehli do rows rakhta hai.

## How it works

### Pehli tab matlab rakhti hai jab order ho

`ORDER BY id` rows ko id ke hisaab se sajata hai. Uske bina pehli do rows woh ho sakti hain jo storage ne us waqt nikaali. Doosri baar wahi query doosri do rows de sakti hai. Page ka wada yeh hai ki chhote id pehle aayein. Isliye `FETCH` `ORDER BY` ke baad likha jaata hai. `FETCH FIRST 2 ROWS ONLY` us ordered set ki pehli do rows rakhta hai aur baaki chhod deta hai. `2` page ka size hai. `ONLY` kehta hai bas itni.

Yeh 12c ka syntax hai. Usse pehle statement ke end par `FETCH FIRST` tha hi nahi. Shops purana `ROWNUM` likhti thi. Nayi query 12c ya uske baad `FETCH FIRST` likhti hai, kyunki order aur page ek hi level par rehte hain. Reader ko andar wali query nahi padhni padti.

Doosri page `OFFSET` se shuru hoti hai. `OFFSET 2 ROWS FETCH NEXT 2 ROWS ONLY` pehli do chhod kar agli do leta hai. Is chapter ka sample pehli page hai, isliye `OFFSET` yahan number nahi dikhata. Idea yahi hai ki cut ordered set par lagta hai, random rows par nahi.

### ROWNUM order se pehle lagta tha

`ROWNUM` ek pseudocolumn hai. Woh number us query level par tab milta hai jab row result mein aati hai, usi level ke `ORDER BY` se pehle. `WHERE ROWNUM <= 2 ORDER BY id` pehle koi bhi do rows pakad leta hai, phir un do ko sort karta hai. Poori table ka chhota id us do mein ho yeh zaroori nahi. Page galat ho jaati hai, chahe `ORDER BY` likha dikhe.

Purana sahi code order ko andar rakhta tha aur `ROWNUM` ko bahar.

Andar `SELECT id, holder FROM cards ORDER BY id` poori ordered list banata hai. Bahar `WHERE ROWNUM <= 2` us list ki pehli do rows rakhta hai. Nest isliye tha kyunki `ROWNUM` aur `ORDER BY` ek hi level par ulte padte the. `FETCH FIRST` wahi ulatne ko hata deta hai. 12c par naya code nest nahi maangta. Purana code padhte waqt nest dhoondho. Seedha `ROWNUM` aur `ORDER BY` ek level par ho to page par shak karo.

`ROWNUM` `1` se shuru hota hai, us level ki pehli result row par. `ROWNUM = 2` akeli condition aksar kuch nahi laati, kyunki `1` mile bina `2` assign nahi hota. `<= 2` pehli do ko ek saath rakhta hai. Yeh bhi purane code ka jaal hai. `FETCH FIRST` yeh `1` wala jaal nahi rakhta.

### DUAL aur LIMIT

Oracle ka `SELECT` ko `FROM` chahiye. `DUAL` ek row wali table hai jo Oracle deta hai, taaki `SELECT 1 AS n FROM DUAL` ke paas ek row ho. Bina `FROM` ke statement Oracle par nahi chalti. PostgreSQL `SELECT 1` bina `FROM` ke chala sakta hai. MySQL bhi. `FROM DUAL` un par `dual` naam ki table dhoondhta hai, jo aam schema mein hoti nahi. `DUAL` sirf Oracle ka chhota helper hai. Page ki query `cards` se aati hai. `DUAL` tab aata hai jab koi table na ho aur ek number chahiye ho.

PostgreSQL aur MySQL pehli do rows `ORDER BY id LIMIT 2` se likhte hain. `LIMIT` bhi `ORDER BY` ke baad matlab rakhta hai. Bina order ke `LIMIT 2` bhi koi bhi do rows de sakta hai. Syntax alag hai, wada wahi hai: ordered set ki pehli n rows. Oracle 12c woh wada `FETCH FIRST` se likhta hai. Purana Oracle `ROWNUM` aur nest se likhta tha.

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
