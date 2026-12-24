---
title: "Oracle types"
slug: oracle-types
section: sql
description: "Oracle text VARCHAR2 hai. Khali string wahan NULL ban kar save hoti hai. PostgreSQL aur MySQL use khali rakhte hain."
tags: ["oracle", "varchar2", "null"]
code: none
template: concept
---

## Why it matters

Jo `INSERT` SQLite par ek empty string (`''`) save karta hai, wahi Oracle par `NULL` ban kar save hota hai. Iska natija yeh hota hai ki `WHERE holder = ''` us row ko wapas nahi laata kyunki `NULL` kisi bhi text ke barabar nahi hota. Real-world job mein purane Java enterprise schemas `VARCHAR2(40)` use karte hain aur missing naam `IS NULL` se dhoondhte hain—isliye Postgres ya MySQL ki query seedhe Oracle par copy karne par silently toot jaati hai. Interviews mein `VARCHAR2` aur empty-string-as-`NULL` rule dono ke baare mein alag-alag poochha jaata hai.

## Definition

Oracle mein variable-length text ka standard type `VARCHAR2` hai—jaise `VARCHAR2(40)` 40 units tak ki string store karta hai. Sabse zaroori baat yeh hai ki Oracle empty string `''` ko `NULL` maan kar save karta hai, jabki PostgreSQL aur MySQL `''` ko length `0` ki ek valid string rakhte hain aur `NULL` ko sirf missing value ke liye reserve karte hain.

Misal ke liye, agar aap `INSERT` mein `holder` ko `''` dein, to Oracle par us row ko wapas paane ke liye `holder IS NULL` likhna padega.

## How it works

### Limit aur naam

`VARCHAR2(n)` mein `n` maximum length ki limit set karta hai taaki column mein had se zyada bada text na jaaye. Halanki Oracle mein `VARCHAR` bhi hota hai, lekin teams hamesha `VARCHAR2` use karti hain kyunki Oracle future mein `VARCHAR` ka behavior badal sakta hai. PostgreSQL mein `varchar(40)` ya `text` aur MySQL mein `VARCHAR(40)` likhte hain—teeno text rakhte hain, lekin `VARCHAR2` ko PostgreSQL mein copy karne par script type error dekar ruk jaayegi.

Limit `n` bytes ginta hai ya characters, yeh database ki setting par depend karta hai, jo multi-byte scripts mein bahut maayne rakhta hai (ek Hindi akshar ek byte se zyada leta hai). `Meera` jaise chhote naam ke liye `40` characters kaafi hain, lekin lambe address ke liye limit badhani padegi—galat unit hone par chhota naam bhi length error de sakta hai. Saath hi dhyan rahe ki `NUMBER` Oracle ka numeric type hai (jo example mein `id` ke liye use hua hai), text type nahi—isliye har column ka type uske data ke hisaab se hi rakhein.

### Khali string NULL ban jaati hai

Oracle `VARCHAR2` mein zero-length string (`''`) ko save karte hi `NULL` mein badal deta hai. Kyunki `NULL` kisi bhi cheez ke barabar nahi hota—ek doosre `NULL` ke bhi nahi—isliye `'' IS NULL` true hota hai, jabki `holder = ''` unknown hokar zero rows lautaata hai. Empty ya missing `VARCHAR2` check karne ke liye hamesha `IS NULL` (aur non-empty ke liye `IS NOT NULL`) likhein.

Iske ulta, PostgreSQL aur MySQL dono `''` ko length `0` ki maujood string maante hain (`'' IS NULL` false hota hai aur `holder = ''` match karta hai). Yahi farak copy ki gayi query ko galat report mein badal deta hai: Oracle par `WHERE holder <> ''` `NULL` rows ko bhi chhod deta hai, jabki PostgreSQL par woh `''` ko hataata hai (`NULL` tab bhi `<>` se bahar rehta hai). `holder = holder` bhi `NULL` rows par true nahi hota, isliye joins bhi empty holders par match nahi karte. Agar business ko Oracle par "naam nahi diya" aur "naam missing hai" mein farak rakhna ho, to ek ko `NULL` chhodein aur doosre ke liye ek space ya documented marker word use karein, kyunki space ki length zero nahi hoti isliye woh `NULL` nahi banta.

| | Oracle | PostgreSQL | MySQL |
| --- | --- | --- | --- |
| Kya hai | `VARCHAR2` text, `''` NULL hai | `varchar` khali string rakhta hai | `VARCHAR` khali string rakhta hai |
| Syntax | `VARCHAR2(40)` | `varchar(40)` | `VARCHAR(40)` |
| Kab use karo | Oracle column | Postgres column | MySQL column |
| Speed ya memory | Limit ke andar text, NULL alag | Length 0 alag, NULL alag | Length 0 alag, NULL alag |
| Common pitfall | `holder = ''` kuch nahi laata | `VARCHAR2` yahan type nahi | `''` ko NULL maan lena |

Oracle par `VARCHAR2` likho aur khali text ko `IS NULL` se check karo, kyunki `''` wahan NULL ban kar save hoti hai.

Yeh page is fact ko SQLite query se nahi dikhati, kyunki SQLite khali string ko NULL nahi banati.

## Example

`holder` mein `''` jaaye to `IS NULL` us row ko laayega ya `=` use laayega, yeh pehle guess karo.

```sql illustrative
CREATE TABLE cards (
  id NUMBER,
  holder VARCHAR2(40)
);
INSERT INTO cards (id, holder) VALUES (1, '');
SELECT id FROM cards WHERE holder IS NULL;
```

Neeche ka result sample hai, Oracle ke us insert ka.

```output
1
```

`VARCHAR2(40)` holder ka type hai. `''` save hote hi NULL ban gaya. `IS NULL` row `1` laata hai. `holder = ''` yahi row nahi laata, kyunki NULL barabar nahi hota. Id `NUMBER` hai. Text ka sawal holder par hai.

Doosri engine par wahi insert khali string rehti hai. `IS NULL` use kyun chhod dega, yeh pehle guess karo.

```sql illustrative
INSERT INTO cards (id, holder) VALUES (1, '');
SELECT id FROM cards WHERE holder = '';
```

PostgreSQL aur MySQL `''` ko length zero ki string rakhte hain. `holder = ''` un par row `1` laata hai. `holder IS NULL` un par yeh row nahi laata, kyunki khali text missing nahi hai. Oracle par ulta hai. `=` wahan row nahi deta. `IS NULL` deta hai. Dono engines ka code yahan illustrative hai, taaki galat engine us farak ko ulat kar na dikhaye.

Khud try karo. Oracle par `WHERE holder <> ''` khali insert ki row kyun nahi laata?

:::answer
Insert `''` ko NULL bana chuka hai. `<>` NULL par true nahi hota, isliye row result mein nahi aati. `IS NULL` use laata hai. PostgreSQL par khali string `<> ''` se hat jaati hai, par woh row NULL nahi hoti. Oracle par khali aur missing ek hi cheez hain, `VARCHAR2` par.
:::

## Common mistakes

- `holder = ''` se khali naam dhoondhna. Oracle par woh comparison true nahi hota.
- `VARCHAR2` ko PostgreSQL par copy kar dena. Wahan type ka naam `varchar` ya `text` hai.
- MySQL ki khali string ko NULL maan lena. MySQL `''` ko length zero rakhta hai.
- `WHERE holder <> ''` se "khali hatao" likhna. NULL rows us comparison se chhoot jaati hain.
- Do alag matlab, gayab aur khali, dono ko `''` se likhna. Oracle dono ko NULL bana deta hai.

## Summary

- **VARCHAR2.** Oracle text `VARCHAR2(n)` hai. `n` length ki limit hai.
- **Khali string.** `''` Oracle par NULL ban kar save hoti hai.
- **Check.** Khali holder `IS NULL` se milta hai. `holder = ''` use nahi laata.
- **Doosre engines.** PostgreSQL aur MySQL `''` ko khali string rakhte hain, NULL alag rehta hai.
- **Comparison.** `<> ''` NULL rows ko chhod deta hai, kyunki NULL barabar fail hota hai.

Agla chapter Oracle sequences hai, jahan naya id `sequence_name.NEXTVAL` se aata hai.

## Practice

1. Oracle par `INSERT` holder `''` kare to `SELECT id FROM cards WHERE holder IS NULL` kya laata hai?

:::answer
Row ka id `1` laata hai. `VARCHAR2` zero length ko NULL bana kar save karta hai, isliye `IS NULL` sach hai. `holder = ''` yahi row nahi laata. NULL kisi text ke barabar nahi hota, NULL ke bhi nahi. Check hamesha `IS NULL` se likho.
:::

2. PostgreSQL par wahi `''` `IS NULL` kyun nahi hai?

:::answer
PostgreSQL khali string ko length zero ka text rakhta hai. `'' IS NULL` wahan false hai. `holder = ''` khali rows laata hai. MySQL `VARCHAR` bhi yahi karta hai. Oracle `VARCHAR2` par yeh do cheezein alag nahi rehti. `NULL` un engines par missing hai, khali text nahi.
:::

## Interview Q&A

:::qa
Oracle par khali string kya banti hai?
---
`VARCHAR2` ki zero length NULL ban kar save hoti hai. `INSERT` mein `''` bhejo to column NULL hai. `'' IS NULL` true hai. `holder = ''` row nahi laata, kyunki NULL kisi value ke barabar nahi hota. Khali naam `IS NULL` se dhoondho. PostgreSQL aur MySQL `''` ko khali string rakhte hain.
:::

:::qa
VARCHAR2 aur varchar mein farak kya hai?
---
Oracle par jo type aap likhte ho woh `VARCHAR2(n)` hai. `n` limit hai. PostgreSQL `varchar(40)` likhta hai. MySQL `VARCHAR(40)` likhta hai. Teeno text rakhte hain, par naam copy mat karo. `VARCHAR2` PostgreSQL par wahi type nahi hai. Oracle ka purana `VARCHAR` naam shops use nahi karti, kyunki naya column `VARCHAR2` hota hai.
:::

:::qa
holder <> '' khali rows kyun chhod deta hai?
---
Oracle par khali insert pehle se NULL hai. `<>` NULL par true nahi hota, isliye woh rows result se bahar reh jaati hain. Aap "khali nahi" dhoondh rahe the, par comparison missing value ko nahi chunta. `IS NULL` un rows ko laata hai. `IS NOT NULL` un rows ko laata hai jinme text hai.
:::

:::qa
Gayab naam aur khali naam Oracle par alag kaise rakhen?
---
Dono ko `''` se nahi likh sakte, kyunki dono NULL ban jaate hain. Ek matlab NULL rehne do. Doosra matlab ek marker shabd ya ek space se likho, kyunki space ki length zero nahi hai. Us marker ko document karo. PostgreSQL par yeh split `''` aur NULL se ho jaata hai. Oracle `VARCHAR2` par nahi hota.
:::
