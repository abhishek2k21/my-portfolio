---
title: "Oracle sequences"
slug: oracle-sequences
section: sql
description: "Naya id sequence_name.NEXTVAL se aata hai. PostgreSQL sequences aur identity dono support karta hai. MySQL AUTO_INCREMENT use karta hai."
tags: ["oracle", "sequence", "nextval"]
code: none
template: concept
---

## Why it matters

Next primary key ke liye `max(id) + 1` use karna concurrency mein toot jaata hai, kyunki do sessions ek hi maximum padh kar same ID par takra sakte hain. Sequence is problem ko solve karta hai—yeh table ki rows se alag reh kar har call ko agla number deta hai, taaki ek saath chalne wale sessions ko hamesha alag IDs milein. Real-world job mein Oracle inserts explicitly `card_seq.NEXTVAL` likhte hain, jabki Postgres aur MySQL counter ko seedhe column par rakhte hain; interviews mein aapse `NEXTVAL`, `GENERATED AS IDENTITY`, aur `AUTO_INCREMENT` ke beech farak poochha jaata hai.

## Definition

**Sequence** ek alag database object hai jo maangne par naye unique numbers generate karta hai. `sequence_name.NEXTVAL` call karne par woh object agla number deta hai—jaise `card_seq.NEXTVAL` pehli call par `1` aur doosri par `2` dega. PostgreSQL mein standalone sequences (`CREATE SEQUENCE` aur `nextval('card_seq')`) tatha column-level `GENERATED AS IDENTITY` dono milte hain, jabki MySQL yeh kaam column par `AUTO_INCREMENT` se karta hai.

Misal ke liye, `Meera` aur phir `Ravi` insert karne par dono ko `1` milne ke bajay ID `1` aur `2` milte hain.

## How it works

### NEXTVAL table ke bahar rehta hai

`CREATE SEQUENCE card_seq START WITH 1 INCREMENT BY 1` ek sequence banata hai jo `1` se shuru hokar har call par `1` badhta hai. Kyunki sequence table ka hissa nahi balki ek alag object hai, isliye insert ko `VALUES` list mein khud `card_seq.NEXTVAL` likhna padta hai. Jab do sessions ek saath `NEXTVAL` call karte hain, to sequence `max(id)` scan kiye bina dono ko alag numbers deta hai.

Usi session ke andar `CURRVAL` woh aakhri number lautaata hai jo `NEXTVAL` ne *isi* session ko diya tha (agar session ne abhi tak `NEXTVAL` call nahi kiya to `CURRVAL` error dega, aur yeh kabhi doosre session ka number nahi dikhata). Is tarah aap apni transaction dwara abhi banaya gaya ID pakad sakte hain.

### Gap roll back se wapas nahi aata

`NEXTVAL` ek baar number de de to peeche nahi jaata—agar insert roll back ho jaaye, to woh number wapas nahi milta aur agli call `3` de sakti hai bhale hi `2` wali row kabhi commit na hui ho. Sequences performance ke liye **per-instance** memory cache mein (yani instance ke shared memory pool mein sabhi sessions ke liye, per-session nahi) kuch numbers pehle se reserve kar sakti hain; agar instance restart ho ya cache shared pool se age out ho jaaye, to bache hue cached numbers skip ho jaate hain. Interviews mein in gaps ko bug na kahein balki consumed numbers kahein, aur inhe kabhi `max(id) + 1` se bharne ki koshish na karein (primary key ko unique hona chahiye, gap-free nahi).

### Identity, Postgres sequences, aur AUTO_INCREMENT

PostgreSQL mein **dono** options hain: aap Oracle ki tarah standalone `CREATE SEQUENCE card_seq` banakar `nextval('card_seq')` aur `currval('card_seq')` function call kar sakte hain, ya column par `id bigint GENERATED AS IDENTITY` (jo `serial` ka modern replacement hai aur internally ek sequence hi chalata hai) laga sakte hain taaki insert mein `id` chhodne par engine khud agla number bhar de. MySQL standalone sequences nahi rakhta—woh `id BIGINT PRIMARY KEY AUTO_INCREMENT` use karta hai. Halanki Oracle 12c+ mein bhi column identity available hai, phir bhi kai Oracle teams explicit sequences aur `NEXTVAL` pasand karti hain kyunki ek hi standalone sequence ko kai tables share kar sakti hain.

| | Oracle sequence | PostgreSQL (`SEQUENCE` / `IDENTITY`) | MySQL AUTO_INCREMENT |
| --- | --- | --- | --- |
| Kya hai | Alag object agla number deta hai | Standalone `CREATE SEQUENCE` + `GENERATED AS IDENTITY` | Counter column par hai |
| Syntax | `card_seq.NEXTVAL` | `nextval('card_seq')` ya `GENERATED AS IDENTITY` | `AUTO_INCREMENT` |
| Kab use karo | Oracle insert ka id | Postgres insert ka id | MySQL insert ka id |
| Speed ya memory | Number table ke bahar, gap ho sakta hai | Sequence/identity table ke bahar, gap ho sakta hai | Engine column bharta hai |
| Common pitfall | `max(id) + 1` | Oracle ka `.NEXTVAL` syntax Postgres par copy karna | Do sessions ko ek max dena |

Oracle par naya id `sequence_name.NEXTVAL` se lo, kyunki counter row ke andar nahi, alag sequence object mein rehta hai.

Yeh page in statements ko SQLite par nahi chalati.

## Example

Neeche 5-row sample data (`Meera`, `Ravi`, `Asha`, `Kabir`, `Sara`) par 3 worked examples hain—Oracle, PostgreSQL, aur MySQL ke exact dialects ke saath.

**Example 1 (Oracle — `CREATE SEQUENCE` aur `card_seq.NEXTVAL` 5 rows par):**

```sql illustrative
-- Dialect: Oracle
CREATE SEQUENCE card_seq START WITH 1 INCREMENT BY 1;
INSERT INTO cards (id, holder) VALUES (card_seq.NEXTVAL, 'Meera');
INSERT INTO cards (id, holder) VALUES (card_seq.NEXTVAL, 'Ravi');
INSERT INTO cards (id, holder) VALUES (card_seq.NEXTVAL, 'Asha');
INSERT INTO cards (id, holder) VALUES (card_seq.NEXTVAL, 'Kabir');
INSERT INTO cards (id, holder) VALUES (card_seq.NEXTVAL, 'Sara');
SELECT id, holder FROM cards ORDER BY id;
```

```output
id|holder
1|Meera
2|Ravi
3|Asha
4|Kabir
5|Sara
```

**Example 2 (PostgreSQL — `CREATE SEQUENCE` + `nextval('card_seq')` aur `GENERATED AS IDENTITY`):**

```sql illustrative
-- Dialect: PostgreSQL
CREATE SEQUENCE card_seq START 1 INCREMENT 1;
INSERT INTO cards (id, holder) VALUES
  (nextval('card_seq'), 'Meera'),
  (nextval('card_seq'), 'Ravi'),
  (nextval('card_seq'), 'Asha'),
  (nextval('card_seq'), 'Kabir'),
  (nextval('card_seq'), 'Sara');

-- Ya column-level identity:
CREATE TABLE pg_cards (
  id bigint GENERATED AS IDENTITY PRIMARY KEY,
  holder text
);
```

```output
id|holder
1|Meera
2|Ravi
3|Asha
4|Kabir
5|Sara
```

PostgreSQL mein standalone `CREATE SEQUENCE` aur `nextval('card_seq')` dono maujood hain; bas syntax dot-notation (`card_seq.NEXTVAL`) ke bajay function call (`nextval('card_seq')`) hai.

**Example 3 (MySQL `AUTO_INCREMENT` & rollback gap across 5 attempts):**

```sql illustrative
-- Dialect: MySQL
CREATE TABLE my_cards (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  holder VARCHAR(40)
);
-- Agar id=2 (Ravi) wala insert ROLLBACK ho jaaye aur baaki 4 commit hon:
```

```output
id|holder
1|Meera
3|Asha
4|Kabir
5|Sara
```

`id=2` roll back hone ke baad bhi counter `2` ko wapas nahi deta; agli row `Asha` ko `3` milta hai.

Khud try karo. `Ravi` wala insert roll back ho jaaye to agla `NEXTVAL` `3` kyun deta hai?

:::answer
`NEXTVAL` number `2` de kar aage badh chuka hota hai. Roll back table ki row hata deta hai, sequence ko peeche nahi karta. Isliye agli call `3` deti hai, aur `1, 3, 4, 5` ka gap bilkul normal hai.
:::

## Common mistakes

- `max(id) + 1` se naya id banana. Do sessions ek hi max padh kar ek hi id bana lete hain.
- Roll back ke gap ko bug kehna. `NEXTVAL` wapas nahi aata.
- `CURRVAL` us session mein padhna jisne `NEXTVAL` abhi tak nahi maanga.
- Oracle ka `card_seq.NEXTVAL` syntax seedhe Postgres par copy kar dena—Postgres mein `CREATE SEQUENCE` toh hota hai, par call `nextval('card_seq')` likhte hain (ya `GENERATED AS IDENTITY` use karte hain).
- MySQL par alag `CREATE SEQUENCE` maangna, jab wahan `AUTO_INCREMENT` column par rehta hai.

## Summary

- **NEXTVAL.** `card_seq.NEXTVAL` agla number deta hai. `Meera` `1` leti hai aur `Ravi` `2`.
- **Bahar.** Sequence table ki row nahi hai. Insert use khud likhta hai.
- **Gap.** Roll back number wapas nahi karta. Agla id jump kar sakta hai.
- **Identity aur Postgres sequences.** PostgreSQL mein standalone `CREATE SEQUENCE` + `nextval('seq')` aur column-level `GENERATED AS IDENTITY` dono milte hain.
- **AUTO_INCREMENT.** MySQL counter column par rakhta hai, alag sequence object roz nahi likhta.

## Practice

1. `card_seq` start `1` aur increment `1` ho. `Meera` ke baad `Ravi` ka id kya hoga?

:::answer
`Ravi` ka id `2` hoga. Pehli `NEXTVAL` `1` deti hai. Doosri `2` deti hai. Dono rows ek hi id nahi leti. `max(id) + 1` is call mein nahi hai. Sequence alag object hai, isliye do sessions ko bhi alag number milta hai.
:::

2. Insert roll back ho jaaye to sequence `1` ko wapas kyun nahi karti?

:::answer
`NEXTVAL` number consume kar chuka hota hai. Roll back table ki row hata sakta hai, sequence ko nahi. Agla call `2` de sakta hai. Gap primary key ke liye theek hai, kyunki unique hona kaafi hai. Lagatar numbers `max + 1` se bharna phir se takraata hai.
:::

## Interview Q&A

:::qa
NEXTVAL max(id) + 1 se alag kyun hai?
---
`card_seq.NEXTVAL` sequence object se agla number leta hai. Do sessions ko do number milte hain. `max(id) + 1` table ki rows padhta hai. Do sessions ek hi max dekh sakte hain aur ek hi id insert kar sakte hain. Sequence table ke bahar rehti hai, isliye woh race us max par nahi hoti.
:::

:::qa
CURRVAL kab kaam karta hai?
---
`CURRVAL` usi session ka pichhla `NEXTVAL` hai. Jis session ne `NEXTVAL` maang liya ho, woh apna number padh sakta hai. Jisne abhi tak nahi maanga, woh `CURRVAL` nahi padh sakta. Doosre session ka number is session ka `CURRVAL` nahi hai. Apni insert ke baad apna id yahin se milta hai.
:::

:::qa
PostgreSQL aur MySQL id alag kaise dete hain?
---
PostgreSQL mein `CREATE SEQUENCE` + `nextval('card_seq')` aur column-level `GENERATED AS IDENTITY` dono options hain. MySQL `AUTO_INCREMENT` column par rakhta hai. Oracle `sequence_name.NEXTVAL` (ya 12c+ identity) use karta hai. Teeno naya unique number dete hain, bas syntax aur object model alag hain.
:::

:::qa
Sequence mein gap bura kyun nahi hai?
---
Roll back ya cache number ko aage badha chuki hoti hai aur use wapas nahi karti. Table mein `2` ki row na ho aur agla id `3` ho, yeh normal hai. Primary key unique honi chahiye, lagatar nahi. Gap ko `max(id) + 1` se bharoge to do sessions phir ek hi number bana sakte hain. Gap ko consumed number kaho.
:::
