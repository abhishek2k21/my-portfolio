---
title: "Store kaise chunen"
slug: choosing-a-store
section: nosql-kafka
description: "Sawaal pehle aata hai. Balance table hai, menu document hai, session key hai, aur events log hain."
tags: ["nosql", "choice", "store"]
code: none
template: concept
---

## Why it matters

Ek order mein balance, menu, session, aur events chaaron hain. Charon ko ek database mein daaloge to ya to join dukhega ya dubara padhna tootega. Sawaal alag hai to shape alag hai. Interviewer chaar facts sun kar chaar stores nahi maangta. Woh poochta hai kaun sa fact kis command se seedha hai. Asli job mein bill table se aata hai, screen document se, login key se, aur paid event log se.

## Definition

Store chunna ka matlab hai roz wale sawal ki command pehle likhna, product ka naam baad mein. Balance update ek row hai. Menu ek JSON document hai. Session ek key hai. Events ek append-only log hain. English mein is faisle ko data model choice kehte hain. Ek id, jaise `o1`, kai shapes mein ho sakti hai. Source ek hona chahiye.

Chhota example: `SELECT balance FROM accounts WHERE id = 7` bill hai. `findOne` menu hai. `GET session:s1` login hai. Consumer `paid` padhta hai.

## How it works

### Char sawaal

Balance galat nahi ho sakta. Do updates ek ko kho dein to paise galat hain. Table aur transaction yahi bachate hain. Redis ki key yahan loss hai, kyunki eviction copy mita sakti hai. Document par shared balance bhi lost update ka risk hai. Isliye balance relational table mein rehta hai.

Menu ek screen par naam aur prices ek saath maangta hai. `findOne` woh document laata hai. Table mein yahi menu kai joins ban sakta hai. Document tab theek hai jab menu chhota ho aur isi restaurant ka ho. Shehar shared ho to id se jodo. Yeh pehle chapter ka rule hai.

Session ek key se ek user id maangta hai. `GET session:s1` seedha hai. Ise table mein rakhoge to har request ek row padhegi jiski zindagi chhoti hai. Key par `EX` laga do to session khud marta hai.

Events dubara padhne hote hain. Billing aur analytics dono `paid` chahte hain. `LPOP` ek ko dekar mita deta hai. Topic padhne par message rakhta hai. Isliye events log mein hain.

### Ek id, ek source

`o1` table mein balance ho sakta hai aur document mein menu. Dono par bill mat padho. Menu ki price screen ke liye hai. Pakka balance table ka hai. Do sources do sach ban jaate hain. Cache copy ho sakti hai, source nahi. Log event ka record hai, balance ki jagah nahi.

Naya feature aaye to pehle sawaal likho. "Kya main yeh dubara padhunga?" Haan ho to log. "Kya yeh ek key hai?" Haan ho to Redis. "Kya yeh ek screen ka record hai?" Haan ho to document. "Kya galat update nuksan hai?" Haan ho to table.

| | Table | Document | Key | Log |
| --- | --- | --- | --- | --- |
| Kya hai | Row aur transaction | JSON record | Ek key, ek value | Append-only events |
| Syntax | `SELECT` | `findOne` | `GET` | consumer |
| Kab use karo | Balance | Menu | Session | `paid` dubara |
| Speed ya memory | Update pakka | Ek read | Seedha | Do readers |
| Common pitfall | Menu ke liye paanch joins | Balance copy | City search | Log ko queue samajhna |

Kaun sa chunoon? Har fact ka sawaal alag likho. Ek database charon ke liye majboori nahi hai.

Ek chhote app mein do stores kaafi hain: table aur Redis. Document aur log tab jodo jab menu mota ho ya do consumers events maangein. Chaar products day one par mat kholna. Har naya store backup, password, aur on-call laata hai. Pehle sawaal likho. Agar `SELECT` aur `GET` se kaam chalta hai to ruk jao. Cassandra tab aata hai jab ek key ke neeche bahut saari ordered rows hon aur join ki zaroorat na ho. Agle chapter mein wahi partition key aur clustering hai. Yahan uska naam mat yaad karo jab tak sawaal events ki lambi timeline na ho. Graph tab aata hai jab sawaal `kaun kis se juda hai` roz chale. Menu aur balance us sawaal mein nahi hain. Jab team naya store maange, unse command likhwao. Command na bane to store ki zaroorat nahi. Yeh ek line interview mein bhi kaam karti hai, kyunki aap product ka naam ratta nahi maarte. Sawaal likhe bina Redis ya Kafka bolna adhoora jawab hai. Pehle yeh likho: main yeh fact kaise padhunga. Phir command likho. Naam uske baad aayega. Command ke bina naam yaad rakhna interview mein kamzor padta hai, kyunki sawaal tool ka nahi, fact ka hota hai. Fact ka naam lo, phir uski command likho.

## Example

Chaar commands, chaar sawaal. Pehle socho kaun si command balance hai.

```sql
CREATE TABLE accounts (id INTEGER PRIMARY KEY, balance INTEGER NOT NULL);
INSERT INTO accounts (id, balance) VALUES (7, 40);
SELECT balance FROM accounts WHERE id = 7;
```

```output
balance
40
```

```javascript
db.restaurants.findOne({ _id: "r1" }, { menu: 1 })
```

```sh
GET session:s1
```

```output
user42
```

```sh
kafka-console-consumer.sh --bootstrap-server localhost:9092 --topic orders --group billing --from-beginning
```

```output
created
paid
```

`SELECT` balance 40 deta hai. `findOne` menu laata hai. `GET` session ki user id deta hai. Consumer `created` phir `paid` dikhata hai, aur message nahi mitaata. Bill `SELECT` se aata hai, menu document se nahi.

Khud try karo. Session Redis mein hai aur balance bhi Redis mein rakh do. Kya galat ho sakta hai?

:::answer
Eviction ya EX session ki tarah balance ki key mita sakta hai. Paise gayab ho jaate hain. Session ka loss dubara login se theek hota hai. Balance ka loss theek nahi hota. Balance table mein rakho.
:::

## Common mistakes

- Chaaron facts ko ek product mein daal dena.
- Menu document se bill padhna jab balance table mein hai.
- Session ko table ki row bana dena.
- Events ko `LPOP` se padhna jab do consumers hain.
- Cache ki copy ko source keh dena.

## Summary

- **Sawaal.** Pehle command likho, phir product ka naam.
- **Balance.** `SELECT` table se aata hai, kyunki update galat nahi ho sakta.
- **Menu.** `findOne` ek document laata hai.
- **Session.** `GET session:s1` user id deta hai aur `EX` use mita sakta hai.
- **Events.** Consumer `paid` padhta hai aur message rakhta hai.

Agla chapter Cassandra hai, jahan partition key node chunti hai aur clustering rows ko order karti hai.

## Practice

1. Balance aur session alag stores mein kyun hain?

:::answer
Balance galat nahi ho sakta, isliye SELECT wali table use karti hai. Session ek key hai aur thodi der mein mar sakta hai, isliye GET aur EX theek hain. Redis eviction balance ke liye loss hai. Session ke liye dubara login kaafi hai.
:::

2. `o1` document aur table dono mein ho to bill kahan se padhoge?

:::answer
Table se. Document menu dikhane ke liye hai. Balance ki source table hai. Document se bill padhoge to purani price dikh sakti hai. Ek fact ki ek source rakho.
:::

## Interview Q&A

:::qa
Store chunne ka pehla kadam kya hai?
---
Roz wala sawaal likho aur uski command likho. Balance SELECT hai. Menu findOne hai. Session GET hai. Events consumer hain. Product ka naam command ke baad aata hai. Ek database charon sawaal ki majboori nahi hai.
:::

:::qa
Balance Redis mein kyun nahi?
---
Redis key eviction ya EX se mit sakti hai. Session ke liye yeh theek hai, kyunki user dubara login karta hai. Balance ke liye yeh paise gayab kar deta hai. Table transaction do updates ko ek saath rakhti hai. Shared balance document par bhi lost update ka risk hai.
:::

:::qa
Events list mein kyun nahi?
---
LPOP item mita deta hai. Billing aur analytics dono ko paid chahiye. Topic consumer message rakhta hai aur doosra group dubara padhta hai. Queue ek worker ke liye hai. Do readers ke liye log hai.
:::

:::qa
Ek id kai shapes mein ho to source kaun hai?
---
Har fact ki ek source. o1 ka balance table hai. Menu document hai. Cache copy ho sakti hai, source nahi. Log event ka record hai, balance ki jagah nahi. Do jagah se bill padhoge to do sach ban jaate hain.
:::
