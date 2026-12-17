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

`max(id) + 1` do sessions ko ek hi number de sakta hai, kyunki dono ek hi max padh lete hain. Insert phir ek hi id par takraata hai. Sequence har call ko agla number deti hai, table ke max se nahi, isliye do sessions alag id lete hain. Interviewer `NEXTVAL`, identity, aur `AUTO_INCREMENT` alag poochta hai. Asli job mein Oracle insert `card_seq.NEXTVAL` likhta hai, aur doosra engine column par counter rakhta hai.

## Definition

Sequence ek alag object hai jo agla number deta hai. English mein ise sequence kehte hain. `sequence_name.NEXTVAL` us object se naya number maangta hai. `card_seq.NEXTVAL` pehli call par `1` de sakta hai aur doosri par `2`. PostgreSQL yahi kaam column par `GENERATED AS IDENTITY` se karta hai. MySQL column par `AUTO_INCREMENT` se karta hai.

Chhota example: do insert, `Meera` phir `Ravi`, id `1` phir `2` lete hain. Dono ko `1` nahi milta.

## How it works

### NEXTVAL table ke bahar rehta hai

`CREATE SEQUENCE card_seq START WITH 1 INCREMENT BY 1` sequence banata hai. Start pehla number hai. Increment har agle call par kitna badhe, woh hai. Sequence table ki row nahi hai. Woh alag object hai, isliye insert use `card_seq.NEXTVAL` likh kar maangta hai. Column khud agla number nahi bharta, jab tak aap `NEXTVAL` na likho.

`INSERT INTO cards (id, holder) VALUES (card_seq.NEXTVAL, 'Meera')` pehla number leta hai. Doosra insert `Ravi` ke saath agla number leta hai. Sample mein pehli row `1` hai aur doosri `2` hai. Do sessions ek saath `NEXTVAL` maangen to dono ko alag number milta hai. Sequence us hisaab ko khud rakhti hai. `max(id)` us hisaab ko row se padhta hai, isliye do sessions ek hi max dekh sakte hain aur ek hi id bana sakte hain. Yahi wajah hai sequence ki.

`CURRVAL` usi session ka pichhla `NEXTVAL` hai. Jis session ne abhi tak `NEXTVAL` nahi maanga, woh `CURRVAL` nahi padh sakta. Doosre session ka number `CURRVAL` nahi hai. Apni insert ke baad apna id `CURRVAL` se milta hai, doosri session ka nahi. Isse aap wahi number pakad sakte ho jo is transaction ne abhi liya.

### Gap roll back se wapas nahi aata

`NEXTVAL` number de kar aage badh jaata hai. Insert roll back ho jaaye to woh number sequence ko wapas nahi milta. Agla call `3` ho sakta hai jab `2` wali row table mein na ho. Yeh gap normal hai. Use `max(id) + 1` se mat bharo. Bharoge to phir se do sessions ek hi max padh lenge. Report ko lagatar numbers chahiye hon to woh alag sawaal hai. Primary key ko lagatar hona zaroori nahi. Use unique hona zaroori hai.

Cache bhi gap bana sakti hai. Sequence kai numbers pehle se nikaal kar rakh sakti hai, taaki har insert disk par sequence ki row na likhe. Session gir jaaye to cache ke baaki numbers chhoot jaate hain. Agla number jump karta hai. Performance ki yeh keemat gap hai. Interview mein gap ko bug mat kaho. Use consumed number kaho.

### Identity aur AUTO_INCREMENT column par rehte hain

PostgreSQL `id bigint GENERATED AS IDENTITY` column ki definition mein counter rakhta hai. Insert id ko chhod kar sirf holder likh sakta hai, aur engine agla number bharta hai. Purana `serial` andar sequence bana deta tha. Naya likhne ka tareeka identity hai. Aap `nextval` tab likhte ho jab sequence ka naam khud dekhna ho. Roz ki table identity se chalti hai.

MySQL `id BIGINT PRIMARY KEY AUTO_INCREMENT` bhi column par counter rakhta hai. Insert id chhodta hai. Engine agla number bharta hai. Alag `CREATE SEQUENCE` roz ki table par nahi likha jaata. Do sessions ko alag number milta hai, kyunki counter column ke saath engine ke paas hai.

Oracle 12c column par identity bhi likh sakta hai. Bahut saari shops ab bhi sequence aur `NEXTVAL` likhti hain, kyunki sequence alag object hai aur use do tables share kar sakti hain. Is chapter ka call `sequence_name.NEXTVAL` hai. Identity wahan column ke andar chhupa counter hai. `NEXTVAL` wahan dikhta hai, insert ki values list mein.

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
