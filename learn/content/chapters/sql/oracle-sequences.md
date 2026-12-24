---
title: "Oracle sequences"
slug: oracle-sequences
section: sql
description: "Naya id sequence_name.NEXTVAL se aata hai. PostgreSQL identity use karta hai. MySQL AUTO_INCREMENT use karta hai."
tags: ["oracle", "sequence", "nextval"]
code: none
template: concept
---

## Why it matters

Next primary key ke liye `max(id) + 1` use karna concurrency mein toot jaata hai, kyunki do sessions ek hi maximum padh kar same ID par takra sakte hain. Sequence is problem ko solve karta hai—yeh table ki rows se alag reh kar har call ko agla number deta hai, taaki ek saath chalne wale sessions ko hamesha alag IDs milein. Real-world job mein Oracle inserts explicitly `card_seq.NEXTVAL` likhte hain, jabki Postgres aur MySQL counter ko seedhe column par rakhte hain; interviews mein aapse `NEXTVAL`, `GENERATED AS IDENTITY`, aur `AUTO_INCREMENT` ke beech farak poochha jaata hai.

## Definition

**Sequence** ek alag database object hai jo maangne par naye unique numbers generate karta hai. `sequence_name.NEXTVAL` call karne par woh object agla number deta hai—jaise `card_seq.NEXTVAL` pehli call par `1` aur doosri par `2` dega. PostgreSQL yahi kaam column par `GENERATED AS IDENTITY` se karta hai, aur MySQL `AUTO_INCREMENT` se.

Misal ke liye, `Meera` aur phir `Ravi` insert karne par dono ko `1` milne ke bajay ID `1` aur `2` milte hain.

## How it works

### NEXTVAL table ke bahar rehta hai

`CREATE SEQUENCE card_seq START WITH 1 INCREMENT BY 1` ek sequence banata hai jo `1` se shuru hokar har call par `1` badhta hai. Kyunki sequence table ka hissa nahi balki ek alag object hai, isliye insert ko `VALUES` list mein khud `card_seq.NEXTVAL` likhna padta hai. Jab do sessions ek saath `NEXTVAL` call karte hain, to sequence `max(id)` scan kiye bina dono ko alag numbers deta hai.

Usi session ke andar `CURRVAL` woh aakhri number lautaata hai jo `NEXTVAL` ne *isi* session ko diya tha (agar session ne abhi tak `NEXTVAL` call nahi kiya to `CURRVAL` error dega, aur yeh kabhi doosre session ka number nahi dikhata). Is tarah aap apni transaction dwara abhi banaya gaya ID pakad sakte hain.

### Gap roll back se wapas nahi aata

`NEXTVAL` ek baar number de de to peeche nahi jaata—agar insert roll back ho jaaye, to woh number wapas nahi milta aur agli call `3` de sakti hai bhale hi `2` wali row kabhi commit na hui ho. Sequences performance ke liye memory cache mein kuch numbers pehle se reserve kar sakti hain; agar instance restart ho ya session drop ho, to bache hue cached numbers skip ho jaate hain. Interviews mein in gaps ko bug na kahein balki consumed numbers kahein, aur inhe kabhi `max(id) + 1` se bharne ki koshish na karein (primary key ko unique hona chahiye, gap-free nahi).

### Identity aur AUTO_INCREMENT column par rehte hain

PostgreSQL `id bigint GENERATED AS IDENTITY` (jo `serial` ka modern replacement hai) ke zariye counter ko seedhe column par rakhta hai, jisse insert mein `id` chhodne par engine khud agla number bhar deta hai. MySQL bhi `id BIGINT PRIMARY KEY AUTO_INCREMENT` ke saath yahi karta hai. Halanki Oracle 12c+ mein bhi column identity available hai, phir bhi kai Oracle teams explicit sequences aur `NEXTVAL` pasand karti hain kyunki ek hi standalone sequence ko kai tables share kar sakti hain.

| | Oracle sequence | PostgreSQL identity | MySQL AUTO_INCREMENT |
| --- | --- | --- | --- |
| Kya hai | Alag object agla number deta hai | Counter column par hai | Counter column par hai |
| Syntax | `card_seq.NEXTVAL` | `GENERATED AS IDENTITY` | `AUTO_INCREMENT` |
| Kab use karo | Oracle insert ka id | Postgres insert ka id | MySQL insert ka id |
| Speed ya memory | Number table ke bahar, gap ho sakta hai | Engine column bharta hai | Engine column bharta hai |
| Common pitfall | `max(id) + 1` | `NEXTVAL` bhool kar id khud likhna | Do sessions ko ek max dena |

Oracle par naya id `sequence_name.NEXTVAL` se lo, kyunki counter row ke andar nahi, alag sequence object mein rehta hai.

Yeh page in statements ko SQLite par nahi chalati.

## Example

Do insert ek hi `card_seq` se id lenge. Dono rows ka id `1` hoga ya `1` phir `2`, yeh pehle guess karo.

```sql illustrative
CREATE SEQUENCE card_seq START WITH 1 INCREMENT BY 1;
INSERT INTO cards (id, holder) VALUES (card_seq.NEXTVAL, 'Meera');
INSERT INTO cards (id, holder) VALUES (card_seq.NEXTVAL, 'Ravi');
```

Neeche ka result sample hai.

```output
1 Meera
2 Ravi
```

Pehli `NEXTVAL` `1` deti hai, kyunki start `1` hai. Doosri `NEXTVAL` `2` deti hai, kyunki increment `1` hai. `Meera` aur `Ravi` alag id rakhte hain. `max(id) + 1` is sample mein hai hi nahi. Do sessions isi sequence se alag number paate hain.

Postgres aur MySQL id ko column par rakhte hain. Insert id kyun nahi likhta, yeh pehle guess karo.

```sql illustrative
CREATE TABLE pg_cards (
  id bigint GENERATED AS IDENTITY PRIMARY KEY,
  holder text
);
CREATE TABLE my_cards (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  holder VARCHAR(40)
);
```

Dono statements column par counter lagate hain. Insert sirf holder likhe to engine id bharta hai. Oracle wala insert `NEXTVAL` khud likhta hai, kyunki sequence alag object hai. `GENERATED AS IDENTITY` Postgres ka naam hai. `AUTO_INCREMENT` MySQL ka naam hai. Teeno ka matlab naya unique number hai. Jagah alag hai.

Khud try karo. `Meera` wala insert roll back ho jaaye to agla `NEXTVAL` `2` kyun de sakta hai?

:::answer
`NEXTVAL` number de kar aage badh chuka hota hai. Roll back use sequence ko wapas nahi karta. Agla call `2` de sakta hai, chahe `1` wali row table mein na ho. Yeh gap normal hai. Use `max(id) + 1` se mat bharo, kyunki do sessions phir ek hi max padh sakte hain.
:::

## Common mistakes

- `max(id) + 1` se naya id banana. Do sessions ek hi max padh kar ek hi id bana lete hain.
- Roll back ke gap ko bug kehna. `NEXTVAL` wapas nahi aata.
- `CURRVAL` us session mein padhna jisne `NEXTVAL` abhi tak nahi maanga.
- Postgres par `VARCHAR2` ki tarah `NEXTVAL` har insert par copy kar dena, jab identity column khud bharti hai.
- MySQL par alag sequence maangna, jab `AUTO_INCREMENT` column par hai.

## Summary

- **NEXTVAL.** `card_seq.NEXTVAL` agla number deta hai. `Meera` `1` leti hai aur `Ravi` `2`.
- **Bahar.** Sequence table ki row nahi hai. Insert use khud likhta hai.
- **Gap.** Roll back number wapas nahi karta. Agla id jump kar sakta hai.
- **Identity.** PostgreSQL counter column par `GENERATED AS IDENTITY` se rakhta hai.
- **AUTO_INCREMENT.** MySQL counter column par rakhta hai, alag sequence object roz nahi likhta.

Agla chapter Oracle pagination hai, jahan pehla page `FETCH FIRST` se kata jaata hai.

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
PostgreSQL `GENERATED AS IDENTITY` column par counter rakhta hai. MySQL `AUTO_INCREMENT` column par rakhta hai. Insert id chhod sakta hai, aur engine bharta hai. Oracle insert `sequence_name.NEXTVAL` khud likhta hai, kyunki sequence alag object hai. Teeno naya unique number dete hain. Jagah aur syntax alag hain.
:::

:::qa
Sequence mein gap bura kyun nahi hai?
---
Roll back ya cache number ko aage badha chuki hoti hai aur use wapas nahi karti. Table mein `2` ki row na ho aur agla id `3` ho, yeh normal hai. Primary key unique honi chahiye, lagatar nahi. Gap ko `max(id) + 1` se bharoge to do sessions phir ek hi number bana sakte hain. Gap ko consumed number kaho.
:::
