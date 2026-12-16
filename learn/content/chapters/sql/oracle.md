---
title: "Oracle"
slug: oracle
section: sql
description: "Oracle relational database hai. SQL ka core wahi rehta hai. Type, khali string, sequence, aur page ki line badal jaati hai."
tags: ["oracle", "varchar2", "sequence"]
code: none
template: concept
---

## Why it matters

SQLite pe sahi chali hui SQL Oracle pe toot sakti hai, kyunki wahan khali string NULL ban kar save hoti hai. Page ki line bhi alag hoti hai, kyunki wahan aam LIMIT wahi kaam nahi karta. Table, row, aur SELECT ka core phir bhi wahi rehta hai jo aap pehle se likh chuke ho. Interviewer VARCHAR2, khali string, NEXTVAL, aur FETCH FIRST alag alag poochta hai. Asli job mein kai Java shops ab bhi Oracle chalate hain, aur JDBC URL ek shape hota hai, kisi asal host ka naam nahi.

## Definition

Oracle ek relational database hai. Aap usme tables, rows, aur SQL likhte ho. English mein ise Oracle Database kehte hain. Jo SQL aap jaante ho, woh core hai: SELECT, INSERT, WHERE, aur JOIN. Jo badalta hai woh chaar cheezein hain. Type ka naam, khali string, nayi row ka number, aur pehle page ki line.

Chhota example: `''` Oracle pe NULL hai. PostgreSQL aur MySQL usi `''` ko khali string rakhte hain. NULL wahan alag hai, missing value, khali text nahi.

## How it works

### Khali string NULL ban jati hai

Oracle VARCHAR2 ki zero length ko NULL maan kar rakhta hai. `INSERT` mein `''` bhejo to column mein NULL jaata hai. `'' IS NULL` wahan true hai. `name = ''` woh rows nahi laata, kyunki NULL kisi cheez ke barabar nahi, NULL ke bhi nahi. Check `IS NULL` se likho. PostgreSQL `''` ko length 0 ki string rakhta hai, aur `'' IS NULL` false hai. MySQL VARCHAR pe bhi khali string NULL nahi hoti. Yahi woh fact hai jo copy ki hui query tod deta hai. `WHERE name <> ''` Oracle pe NULL wali rows chhod deta hai, aur jinhe aap khali samajh rahe the woh pehle se NULL hain. SQLite, jahan yeh site ka runner hai, khali string ko NULL nahi banata. Isliye woh rule yahan chala kar nahi dikhaya. Dikhayenge to output jhoot bolega.

### VARCHAR2, varchar, aur VARCHAR

Oracle pe text ka type `VARCHAR2(n)` likhte ho. `n` length ki limit hai. Oracle ke paas VARCHAR naam bhi hai, par jo type aap likhte ho woh VARCHAR2 hai. PostgreSQL `varchar` likhta hai. MySQL `VARCHAR` likhta hai. Teeno text rakhte hain. Naam copy mat karo. `VARCHAR2` PostgreSQL pe wahi type nahi hai. SQLite is page ke chalte hue script mein `TEXT` maanta hai, isliye shared example `TEXT` use karta hai. Limit isliye likhi jati hai taaki ek naam column mein poori kitaab na aa jaye. Limit galat engine ka syntax ho to script type pe hi ruk jati hai, data pe pahunchti hi nahi.

### NEXTVAL, identity, aur AUTO_INCREMENT

Oracle pe naya id sequence se aata hai. `card_seq.NEXTVAL` agla number deta hai. Do sessions alag number paate hain. `CURRVAL` usi session ka pichhla number hai. `max(id) + 1` mat likho. Do sessions ek hi max padh lenge aur ek hi id bana lenge. PostgreSQL aksar `GENERATED AS IDENTITY` likhta hai, ya purana `serial`, jo andar sequence bana deta hai. MySQL column pe `AUTO_INCREMENT` likhta hai. Teeno ka matlab naya number hai. Jagah alag hai. Oracle pe number table ke bahar sequence mein rehta hai, isliye insert usse `NEXTVAL` maangta hai. Doosre do engine column ki definition mein counter rakhte hain. Portable SQL yahi bhool jati hai.

### Page, DUAL, aur URL ki shape

Oracle 12c pe pehla page `ORDER BY id FETCH FIRST 2 ROWS ONLY` hai. `ORDER BY` ke bina "pehli" rows ka koi matlab nahi. Purana Oracle `ROWNUM` use karta tha. Woh number usi level pe ORDER BY se pehle lagta hai, isliye seedha `ROWNUM` galat rows chun sakta hai jab tak query andar na ho. FETCH FIRST wahi purani aadat ki jagah hai. PostgreSQL aur MySQL aam taur pe `LIMIT 2` likhte hain. Oracle `SELECT 1 FROM DUAL` likhta hai. DUAL ek row wali table hai, taaki SELECT ko FROM mile. PostgreSQL `SELECT 1` bina FROM ke chala sakta hai. MySQL bhi. `FROM DUAL` PostgreSQL pe dual naam ki table dhoondhta hai. JDBC ka URL `jdbc:oracle:thin:@host:1521/service` ek shape hai. `host` jagah ka naam hai, koi asal machine nahi jise yeh page sach kahe. `1521` aam listener port hai. `service` service ka naam hai. Thin driver Java se Oracle ka protocol bolta hai. Java se connect karna agle chapter ka kaam hai. Yahan sirf shape hai.

| | Oracle | PostgreSQL | MySQL |
| --- | --- | --- | --- |
| Kya hai | Relational database, Java shops mein ab bhi common | Relational database, khali string alag rehti hai | Relational database, column pe auto increment |
| Syntax | `VARCHAR2`, `NEXTVAL`, `FETCH FIRST`, `DUAL` | `varchar`, identity ya `serial`, `LIMIT` | `VARCHAR`, `AUTO_INCREMENT`, `LIMIT` |
| Kab use karo | Jab shop pehle se Oracle chala rahi ho | Jab khali string aur `LIMIT` usi engine pe hon | Jab shop pehle se MySQL chala rahi ho |
| Speed ya memory | Naya id sequence call se, row ke bahar | Naya id identity se, row ki definition pe | Naya id auto increment se, column pe |
| Common pitfall | `''` NULL ban jata hai | `FROM DUAL` dual naam ki table dhoondhta hai | Oracle wala `NEXTVAL` yahan ka syntax nahi |

Jis engine pe shop hai, usi ki page, usi ka id, aur usi ki khali string likho, kyunki copy kiya hua `LIMIT` ya `''` check Oracle pe fail hota hai.

## Example

Shared script woh core hai jo SQLite chala sakta hai. Output se pehle guess karo: kaun sa naam aur kaun si fee aayegi.

```sql
CREATE TABLE card (id INTEGER PRIMARY KEY, name TEXT, fee INTEGER);
INSERT INTO card (id, name, fee) VALUES (1, 'Meera', 40);
SELECT name, fee FROM card;
```

**Expected output**

```output
name|fee
Meera|40
```

`Meera` aur `40` wahi row hai jo insert ne likhi. Header `name|fee` runner ka format hai. Yeh Oracle ka khaas syntax nahi hai. Yeh core hai. Neeche ki lines Oracle ki hain. Inke baad output nahi hai, kyunki SQLite `''`, DUAL, `VARCHAR2`, aur `NEXTVAL` pe sach nahi bolega.

```sql illustrative
SELECT CASE WHEN '' IS NULL THEN 'null' ELSE 'empty' END FROM DUAL;
```

```sql illustrative
CREATE SEQUENCE card_seq START WITH 1;
CREATE TABLE card (
  id NUMBER,
  name VARCHAR2(40)
);
INSERT INTO card (id, name) VALUES (card_seq.NEXTVAL, 'Meera');
SELECT name FROM card ORDER BY id FETCH FIRST 2 ROWS ONLY;
```

Khud try karo. Oracle pe naam `''` se save ho chuka hai, matlab woh NULL hai. `WHERE name = ''` kitni rows laata hai?

:::answer
Zero. NULL `''` ke barabar nahi hota, isliye woh comparison true nahi hai. Khali naam `IS NULL` se dhoondo. PostgreSQL aur MySQL pe `''` khali string rehti hai, NULL nahi, isliye wahan `= ''` alag jawab de sakta hai.
:::

## Common mistakes

- Oracle pe `''` ko khali string maan lena aur `= ''` se dhoondhna.
- `VARCHAR2` ko PostgreSQL ya MySQL ke script mein paste kar dena.
- `max(id) + 1` se naya id banana, do sessions ek hi number le len.
- Purane Oracle pe `ROWNUM` ko ORDER BY se pehle laga kar pehli rows maan lena.
- `jdbc:oracle:thin:@host:1521/service` ko kisi asal machine ka URL keh dena.

## Summary

- **Core.** SELECT, INSERT, WHERE, aur JOIN Oracle pe bhi wahi kaam karte hain.
- **Khali string.** Oracle `''` ko NULL rakhta hai. PostgreSQL aur MySQL khali string rakhte hain.
- **Type.** Oracle `VARCHAR2` hai. PostgreSQL `varchar` hai. MySQL `VARCHAR` hai.
- **Id.** Oracle `NEXTVAL` maangta hai. PostgreSQL identity ya `serial`. MySQL `AUTO_INCREMENT`.
- **Page.** Oracle 12c `FETCH FIRST` likhta hai. PostgreSQL aur MySQL `LIMIT` likhte hain.

Agla chapter JDBC hai. Wahan Java is database se SQL bhejegi, aur URL sirf shape rahega jab tak asal host na ho.

## Practice

1. PostgreSQL pe `''` NULL hai ya khali string? Oracle pe wahi quote kya banta hai?

:::answer
PostgreSQL pe `''` khali string hai, length 0, aur `IS NULL` false hai. MySQL VARCHAR pe bhi yahi hai. Oracle pe wahi quote NULL ban kar save hota hai. Dhoondhne ke liye `IS NULL` likho, `= ''` nahi.
:::

2. Do rows chahiye, order id se. Oracle 12c kya likhega, aur MySQL kya?

:::answer
Oracle 12c `ORDER BY id FETCH FIRST 2 ROWS ONLY` likhega. MySQL aur PostgreSQL aam taur pe `ORDER BY id LIMIT 2` likhte hain. `ORDER BY` ke bina pehli rows ka matlab nahi rehta. Purana `ROWNUM` ORDER BY se pehle lag sakta hai, isliye FETCH FIRST us aadat ki jagah hai.
:::

## Interview Q&A

:::qa
Oracle khali string ko kya maanta hai?
---
Oracle VARCHAR2 ki zero length ko NULL maan kar rakhta hai. `'' IS NULL` true hai. `name = ''` woh rows nahi laata, kyunki NULL kisi value ke barabar nahi hota. `IS NULL` likho. PostgreSQL aur MySQL `''` ko khali string rakhte hain, NULL se alag. SQLite bhi khali string rakhta hai, isliye yeh page woh check chala kar nahi dikhata.
:::

:::qa
Naya id Oracle, PostgreSQL, aur MySQL pe kaise banta hai?
---
Oracle `sequence_name.NEXTVAL` se agla number maangta hai. Do sessions alag number paate hain. `max(id) + 1` dono ko ek hi max de sakta hai. PostgreSQL identity ya purana `serial` use karta hai. MySQL column pe `AUTO_INCREMENT` rakhta hai. Teeno naya number dete hain. Jagah aur syntax alag hain.
:::

:::qa
DUAL kya hai, aur FETCH FIRST LIMIT se kaise alag hai?
---
DUAL Oracle ki ek row wali table hai, taaki `SELECT 1 FROM DUAL` ko FROM mile. PostgreSQL aur MySQL `SELECT 1` bina FROM ke chala sakte hain. Oracle 12c page `FETCH FIRST 2 ROWS ONLY` se maangta hai, `ORDER BY` ke saath. PostgreSQL aur MySQL aam taur pe `LIMIT` likhte hain. Purana `ROWNUM` sort se pehle lag sakta hai.
:::

:::qa
Oracle JDBC URL kaun si shape hai?
---
Shape `jdbc:oracle:thin:@host:1521/service` hai. `host` jagah ka naam hai, koi asal machine nahi. `1521` aam listener port hai. `service` service ka naam hai. Thin driver Java se Oracle ka protocol bolta hai. Is page pe connect nahi hota. Java se SQL bhejna agla chapter hai, aur tab bhi URL tabhi sach hai jab host sach ho.
:::
