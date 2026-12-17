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

Jo `INSERT` SQLite par khali string rakhe, woh Oracle par NULL ban kar save ho sakti hai. `WHERE holder = ''` phir woh row nahi laata, kyunki NULL kisi text ke barabar nahi hota. Interviewer VARCHAR2 aur khali string alag poochta hai. Asli job mein Java shop ka purana schema `VARCHAR2(40)` likhta hai, aur missing naam `IS NULL` se dhoondha jaata hai. Copy ki hui query yahin par tut jaati hai.

## Definition

Oracle par text ka type `VARCHAR2` hai. English mein ise `VARCHAR2` hi kehte hain. `VARCHAR2(40)` holder ko forty ki limit tak rakhta hai. Khali string, yani `''`, Oracle par NULL ban kar save hoti hai. PostgreSQL aur MySQL usi `''` ko khali string rakhte hain, length zero ke saath. NULL wahan alag hai, missing value, khali text nahi.

Chhota example: `INSERT` mein `holder` ko `''` do. Oracle par `holder IS NULL` us row ko laata hai.

## How it works

### Limit aur naam

`VARCHAR2(n)` mein `n` length ki limit hai. Naam itna lamba nahi ho sakta jitni limit hai. Limit isliye likhi jaati hai taaki ek column mein poori kitaab na aa jaaye. Oracle ke paas `VARCHAR` naam bhi hai, par jo type aap naye column par likhte ho woh `VARCHAR2` hai. Purana `VARCHAR` future mein badal sakta hai, isliye shops `VARCHAR2` likhti hain. PostgreSQL `varchar(40)` ya `text` likhta hai. MySQL `VARCHAR(40)` likhta hai. Teeno text rakhte hain. Naam copy mat karo. `VARCHAR2` PostgreSQL par wahi type nahi hai. Script type par hi ruk jaati hai, data tak pahunchti hi nahi.

Limit ka unit database ki setting par depend karta hai, bytes ya characters. Ek Hindi akshar ek byte nahi hota. `40` ko characters maan kar column banao jab naam mein `Meera` jaisi chhoti string ho, aur lamba pata ho to limit ko us pata ke hisaab se badhao. Galat unit se chhota naam bhi reject ho sakta hai. Yeh detail interview mein tab aati hai jab koi pooche `ORA` error length par kyun aaya. Yahan yaad yeh hai ki number ek limit hai, aur type ka naam `VARCHAR2` hai.

`NUMBER` is chapter ka text type nahi hai. Id ke liye sample `NUMBER` dikhata hai, kyunki Oracle integer ko aksar `NUMBER` kehta hai. Text ka sawal `holder` par hai. Id ko `VARCHAR2` mat banao sirf isliye ki doosra engine `text` use karta hai. Har column apna type rakhta hai.

### Khali string NULL ban jaati hai

Oracle `VARCHAR2` ki zero length ko NULL maan kar rakhta hai. `INSERT` mein `''` bhejo to column mein NULL jaata hai. `'' IS NULL` wahan true hai. `holder = ''` woh rows nahi laata, kyunki NULL kisi cheez ke barabar nahi, NULL ke bhi nahi. Barabar ka operator NULL par unknown hota hai, true nahi. Isliye check `IS NULL` se likho. `IS NOT NULL` woh rows laata hai jinme sach mein text hai.

PostgreSQL `''` ko length 0 ki string rakhta hai. `'' IS NULL` wahan false hai. `holder = ''` khali rows laata hai. MySQL `VARCHAR` par bhi khali string NULL nahi hoti. `NULL` un dono engines par missing hai, aur `''` maujood khali text hai. Oracle yeh do cheezein alag nahi rakh pata, `VARCHAR2` par. Jo aap khali samajh kar bhejte ho, woh save hote hi missing ban jaata hai.

`WHERE holder <> ''` Oracle par NULL wali rows chhod deta hai. Comparison NULL par fail hota hai, isliye "khali nahi" un rows ko nahi chunta jinhe aap khali samajh rahe the. Woh pehle se NULL hain. PostgreSQL par `<> ''` khali string ko hata deta hai aur NULL ko bhi comparison se chhod deta hai, par khali string wahan maujood hoti hai. Yahi farak copy ki hui query ko galat report bana deta hai. Ek engine par do khali naam dikhte hain. Doosre par count zero hai, kyunki woh NULL hain aur `=` unhe nahi pakadta.

Do NULL ek dusre ke barabar nahi hote. `holder = holder` bhi NULL row par true nahi hota. Join mein khali holder se do rows nahi milengi. Agar business ko "naam nahi diya" alag rakhna ho aur "naam gayab" alag, to Oracle par dono `''` se nahi likhe ja sakte. Ek ko NULL chhod do. Doosre ko ek space ya ek marker shabd do, aur us marker ko document karo. Space length zero nahi hai, isliye woh NULL nahi banta. Yeh marker khali string ka substitute hai, Oracle ki limit ki wajah se.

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
