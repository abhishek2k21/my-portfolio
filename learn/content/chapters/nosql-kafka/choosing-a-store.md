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

Ek hi order mein balance, menu, session, aur events chaaron cheezein aati hain. Agar aap chaaron ko ek hi database mein daal denge, to ya to joins slow ho jayenge ya events ko dubara padhna toot jayega. Alag-alag sawalon ke liye alag data shapes chahiye hoti hain. Interviewer chaar facts sun kar chaar stores nahi maangta, woh yeh dekhta hai ki kaun sa fact kis command se seedha nikalta hai. Asli kaam mein bill table se aata hai, screen ka data document se, login session key se, aur `paid` event log se.

## Definition

Store chunne ka sahi tareeka hai ki roz chalne wale sawal ki command pehle likhein aur product ka naam baad mein sochein. Data modeling mein balance update ek row hai, menu ek JSON document hai, session ek key hai, aur events ek append-only log hain. Ek hi ID jaise `o1` alag-alag shapes mein ho sakti hai, par har fact ka source of truth ek hi hona chahiye.

Chhote example se samjhein: `SELECT balance FROM accounts WHERE id = 7` bill nikalta hai, `findOne` menu laata hai, `GET session:s1` login check karta hai, aur consumer `paid` event padhta hai.

## How it works

### Char sawaal

Balance kabhi galat nahi hona chahiye—agar do updates mein se ek kho gaya to paise ka hisaab bigad jayega, isliye table aur transaction hi ise bachate hain. Redis key yahan risky hai kyunki eviction use mita sakti hai, aur document par shared balance mein bhi lost update ka khatra rehta hai, isliye balance relational table mein hi rehta hai.

Menu ko ek screen par naam aur prices ek saath chahiye hote hain, jo `findOne` ek document mein de deta hai, jabki table mein wahi menu kai joins bana sakta hai. Document tab fit baithta hai jab menu chhota ho aur usi restaurant ka ho; agar city jaisa data shared ho to use ID se reference karein, jaisa pichhle chapter mein dekha tha.

Session ek key se ek user ID maangta hai, jiske liye `GET session:s1` bilkul seedha hai. Ise table mein rakhenge to har request par ek chhoti-umr wali row query karni padegi, jabki Redis key par `EX` laga dene se session khud expire ho jaata hai.

Events ko aksar ek se zyada consumers ko padhna hota hai—billing aur analytics dono `paid` chahte hain. `LPOP` message ek ko dekar mita deta hai, jabki topic padhne ke baad bhi message ko rakhta hai, isliye events log mein rehte hain.

### Ek id, ek source

`o1` ka balance table mein ho sakta hai aur menu document mein, par bill dono jagah se mat padhein. Menu ki price sirf screen par dikhane ke liye hai; pakka balance table mein hi rehta hai. Do sources banane se do alag sach ban jaate hain—cache sirf ek copy ho sakti hai, source nahi, aur log events ka record hai, balance rakhne ki jagah nahi.

Jab bhi koi naya feature aaye, pehle apna sawal likhein: "Kya ise ek se zyada consumers dubara padhenge?" matlab log; "Kya yeh ek key lookup hai?" matlab Redis; "Kya yeh ek screen ka record hai?" matlab document; aur "Kya galat update se bada nuksan hoga?" matlab table.

| | Table | Document | Key | Log |
| --- | --- | --- | --- | --- |
| Kya hai | Row aur transaction | JSON record | Ek key, ek value | Append-only events |
| Syntax | `SELECT` | `findOne` | `GET` | consumer |
| Kab use karo | Balance | Menu | Session | `paid` dubara |
| Speed ya memory | Update pakka | Ek read | Seedha | Do readers |
| Common pitfall | Menu ke liye paanch joins | Balance copy | City search | Log ko queue samajhna |

Kaun sa chunein? Har fact ka sawal alag likhein—ek hi database mein chaaron rakhne ki koi majboori nahi hai.

Ek chhote app mein aksar do stores kaafi hote hain: ek relational table aur Redis. Document store ya log tabhi jodein jab menu bada ho jaaye ya do consumers ko wahi events chahiye hon; day one par chaar products kholne se har store ka backup, password, aur on-call badhta hai. Agar `SELECT` aur `GET` se kaam chal raha hai to wahin ruk jaayein. Cassandra tab aata hai jab ek key ke neeche bahut saari ordered rows hon aur joins ki zaroorat na ho (jise agle chapter mein padhenge), aur graph tab jab roz ka sawal ho ki kaun kis se juda hai—menu aur balance us sawal mein nahi aate. Jab team naya store maange to unse pehle uski command likhwa kar dekhein; agar command na bane to naye store ki zaroorat nahi hai. Interview mein bhi bina sawal likhe Redis ya Kafka bolna adhoora jawab hai—pehle yeh bataein ki fact kaise padhenge, uske baad command aur store ka naam lein.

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
