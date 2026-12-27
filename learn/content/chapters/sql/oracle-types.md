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

`VARCHAR2(n)` mein `n` maximum length ki limit set karta hai. By default Oracle mein `VARCHAR2(40)` ka matlab `40 BYTE` hota hai (`VARCHAR2(40 BYTE)`), `40 CHAR` nahi—jab tak `NLS_LENGTH_SEMANTICS = CHAR` na ho ya aap explicitly `VARCHAR2(40 CHAR)` na likhein. Multi-byte UTF-8 text (jaise ek Hindi akshar, jo 3 bytes le sakta hai) mein 15 characters bhi `40 BYTE` ki limit tod kar error de sakte hain, isliye multi-byte names ke liye `VARCHAR2(40 CHAR)` likhna safe rehta hai. Halanki Oracle mein `VARCHAR` bhi hota hai, lekin teams hamesha `VARCHAR2` use karti hain kyunki Oracle future mein `VARCHAR` ka behavior badal sakta hai. PostgreSQL mein `varchar(40)` (hamesha characters) ya `text` aur MySQL mein `VARCHAR(40)` likhte hain.

### NUMBER, DATE, aur TIMESTAMP

Bank ledger ki tarah socho: paison ke liye exact decimal chahiye, calendar entry ke liye date-time chahiye, aur audit log ke liye milliseconds chahiye. Oracle ke teen core non-text types yeh hain:
- **`NUMBER(p, s)`:** Exact numeric type (jaise `NUMBER(10, 2)` total 10 digits aur 2 decimal places ke liye), jo floating-point rounding errors ke bina paison ki ginti karta hai (Postgres/MySQL ke `NUMERIC`/`DECIMAL` jaisa).
- **`DATE`:** Dhyan rahe ki Oracle ka `DATE` sirf din nahi balki **date aur time (seconds tak)** dono store karta hai (Postgres/MySQL ke `DATE` mein sirf din hota hai).
- **`TIMESTAMP`:** Jab sub-second precision (microseconds/nanoseconds) chahiye ho—jaise payment event logs—tab `TIMESTAMP` (ya `TIMESTAMP WITH TIME ZONE`) use hota hai.

### Khali string NULL ban jaati hai

Oracle `VARCHAR2` mein zero-length string (`''`) ko save karte hi `NULL` mein badal deta hai. Kyunki `NULL` kisi bhi cheez ke barabar nahi hota—`NULL = NULL` bhi `false` ya `true` nahi balki **`UNKNOWN`** evaluate hota hai—isliye `'' IS NULL` true hota hai, jabki `holder = ''` `UNKNOWN` hokar zero rows lautaata hai. Empty ya missing `VARCHAR2` check karne ke liye hamesha `IS NULL` (aur non-empty ke liye `IS NOT NULL`) likhein.

Iske ulta, PostgreSQL aur MySQL dono `''` ko length `0` ki maujood string maante hain (`'' IS NULL` false hota hai aur `holder = ''` match karta hai). Yahi farak copy ki gayi query ko galat report mein badal deta hai: Oracle par `WHERE holder <> ''` `NULL` rows ko bhi chhod deta hai (`NULL <> ''` bhi `UNKNOWN` hota hai), jabki PostgreSQL par woh sirf `''` ko hataata hai (`NULL` tab bhi `<>` se bahar rehta hai). `holder = holder` bhi `NULL` rows par `UNKNOWN` evaluate hota hai, isliye joins bhi empty holders par match nahi karte. Agar business ko Oracle par "naam nahi diya" aur "naam missing hai" mein farak rakhna ho, to ek ko `NULL` chhodein aur doosre ke liye ek space ya documented marker word use karein, kyunki space ki length zero nahi hoti isliye woh `NULL` nahi banta.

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

Neeche 5-row `cards` sample table par 3 worked examples hain (Oracle, PostgreSQL/MySQL, aur SQLite).

| id | holder | balance | issued_on |
| --- | --- | --- | --- |
| 1 | `''` (Oracle: `NULL`) | 500.00 | 2025-01-10 00:00:00 |
| 2 | Meera | 1250.50 | 2025-01-11 00:00:00 |
| 3 | Ravi | 0.00 | 2025-01-12 00:00:00 |
| 4 | `NULL` | 300.00 | 2025-01-13 00:00:00 |
| 5 | Asha | 900.25 | 2025-01-14 00:00:00 |

**Example 1 (Oracle — `VARCHAR2`, `NUMBER(10,2)`, `DATE`, aur `''` -> `NULL`):**

```sql illustrative
-- Dialect: Oracle
CREATE TABLE cards (
  id NUMBER(10),
  holder VARCHAR2(40 CHAR),
  balance NUMBER(10, 2),
  issued_on DATE
);
INSERT INTO cards VALUES (1, '', 500.00, DATE '2025-01-10');
INSERT INTO cards VALUES (2, 'Meera', 1250.50, DATE '2025-01-11');
INSERT INTO cards VALUES (3, 'Ravi', 0.00, DATE '2025-01-12');
INSERT INTO cards VALUES (4, NULL, 300.00, DATE '2025-01-13');
INSERT INTO cards VALUES (5, 'Asha', 900.25, DATE '2025-01-14');

SELECT id, holder, balance FROM cards WHERE holder IS NULL ORDER BY id;
```

```output
id|holder|balance
1|NULL|500.00
4|NULL|300.00
```

Oracle par row `1` (`''`) aur row `4` (`NULL`) dono `IS NULL` se match hoti hain, jabki `WHERE holder = ''` `UNKNOWN` evaluate hokar 0 rows deta hai.

**Example 2 (PostgreSQL / MySQL — `''` stays empty string, separate from `NULL`):**

```sql illustrative
-- Dialect: PostgreSQL / MySQL
SELECT id, holder, balance FROM cards WHERE holder = '' ORDER BY id;
```

```output
id|holder|balance
1||500.00
```

PostgreSQL aur MySQL par `''` ki length `0` hai, isliye `holder = ''` sirf row `1` lautaata hai aur `NULL` wali row `4` ko chhod deta hai.

**Example 3 (SQLite — `''` vs `NULL` aur `<> ''` ka behavior):**

```sql
-- Dialect: SQLite
CREATE TABLE cards (id INTEGER PRIMARY KEY, holder TEXT, balance REAL);
INSERT INTO cards VALUES (1, '', 500.0), (2, 'Meera', 1250.5), (3, 'Ravi', 0.0), (4, NULL, 300.0), (5, 'Asha', 900.25);
SELECT id, COALESCE(holder, '<NULL>') AS holder_state FROM cards WHERE holder <> '' ORDER BY id;
```

```output
id|holder_state
2|Meera
3|Ravi
5|Asha
```

SQLite (PostgreSQL/MySQL ki tarah) `''` ko empty string rakhta hai; `WHERE holder <> ''` row `1` (`''`) ko hataata hai aur row `4` (`NULL`, kyunki `NULL <> ''` `UNKNOWN` hai) ko bhi chhod deta hai.

Khud try karo. Oracle par `WHERE holder <> ''` row `1` aur row `4` dono ko kyun chhod deta hai?

:::answer
Oracle par `''` save hote hi `NULL` ban chuka hai, isliye row `1` aur row `4` dono `NULL` hain. `NULL <> ''` `UNKNOWN` evaluate hota hai (true nahi), isliye dono rows filter se bahar reh jaati hain.
:::

### Dry run

Example 1 mein `DATE '2025-01-10'` Oracle ke `DATE` column mein midnight (`00:00:00`) ke saath save hota hai kyunki Oracle `DATE` hamesha date aur time dono rakhta hai. `NUMBER(10, 2)` `500.00` aur `300.00` ki exact decimal value rakhta hai (note: Oracle SQL*Plus default formatting ke bina `500` print kar sakta hai, isliye fixed `.00` display ke liye `TO_CHAR` ya column format use hota hai). Row `1` (`''`) Oracle mein `NULL` ban jaati hai, isliye `WHERE holder IS NULL` row `1` aur row `4` dono lautaata hai.

Example 2 mein PostgreSQL aur MySQL `''` ko length `0` ki string rakhte hain, isliye `WHERE holder = ''` sirf row `1` lautaata hai. Example 3 (SQLite) mein `WHERE holder <> ''` row `1` (`''`) aur row `4` (`NULL`, kyunki `NULL <> ''` `UNKNOWN` hai) dono ko chhod kar sirf `2`, `3`, aur `5` dikhata hai.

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

## Practice

1. Oracle par agar `INSERT` holder ko `''` set kare, to hamari 5-row `cards` table mein `SELECT id FROM cards WHERE holder IS NULL` kya laata hai?

:::answer
Row `1` (jiska `''` Oracle ne `NULL` bana kar save kiya) aur row `4` (jisme pehle se `NULL` hai) dono wapas aate hain. `VARCHAR2` zero-length string ko `NULL` banata hai, isliye dono ke liye `IS NULL` true hota hai, jabki `holder = ''` zero rows laata hai.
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
Oracle par `VARCHAR2(40)` mein 40 bytes hote hain ya characters, aur `NUMBER`/`DATE`/`TIMESTAMP` kab use hote hain?
---
By default `VARCHAR2(40)` ka matlab `40 BYTE` hota hai, isliye multi-byte UTF-8 characters ke liye `VARCHAR2(40 CHAR)` likhna safe rehta hai. Exact decimal numbers ke liye `NUMBER(p, s)`, date plus seconds ke liye `DATE`, aur fractional seconds ke liye `TIMESTAMP` use hota hai.
:::

:::qa
Gayab naam aur khali naam Oracle par alag kaise rakhen?
---
Dono ko `''` se nahi likh sakte, kyunki dono NULL ban jaate hain. Ek matlab NULL rehne do. Doosra matlab ek marker shabd ya ek space se likho, kyunki space ki length zero nahi hai. Us marker ko document karo. PostgreSQL par yeh split `''` aur NULL se ho jaata hai. Oracle `VARCHAR2` par nahi hota.
:::

### Interview me ye bolo:

- "Oracle `VARCHAR2` empty string `''` ko `NULL` banakar save karta hai, isliye empty text check karne ke liye `IS NULL` likhna padta hai (`holder = ''` `UNKNOWN` hokar 0 rows deta hai)."
- "By default `VARCHAR2(40)` `40 BYTE` ginta hai—multi-byte UTF-8 text ke liye `VARCHAR2(40 CHAR)` use karein."
- "Oracle `DATE` mein date aur time (seconds tak, default `00:00:00`) dono hote hain, `NUMBER(p, s)` exact decimal rakhta hai, aur sub-second logs ke liye `TIMESTAMP` aata hai."
