---
title: "Cassandra"
slug: cassandra
section: nosql-kafka
description: "Partition key node chunti hai. Clustering columns usi partition ke andar rows ko order karti hain."
tags: ["cassandra", "partition-key", "clustering"]
code: none
template: concept
---

## Why it matters

Bina partition key ke aap yeh nahi bata sakte ki `user42` ki events kis node par padi hain. Clustering columns usi partition ke andar rows ka order disk par likh deti hain, isliye padhte waqt sort ki alag zaroorat nahi padti hai. Interviewer yeh do hisson ko alag poochta hai, aur ONE aur QUORUM ka farak bhi poochta hai. Asli job mein ek user ki timeline usi node se aati hai jise partition key chunti hai, aur DESC order mein sabse naya event pehli row hota hai.

## Definition

Cassandra ek wide-column database hai. English mein partition key woh column hai jo row ka node chunti hai. Clustering columns usi partition ke andar rows ko order karti hain. Woh cells ko order nahi karti hain, aur woh columns ki list ko bhi order nahi karti hain. Ek row ek event hai. Do events do rows hain, ek hi `user_id` ke neeche.

Chhota example: `user42` ki login row aur uske baad ki logout row ek hi partition mein rehti hain. `event_time DESC` logout ko upar rakhta hai, kyunki baad wala time bada hota hai.

## How it works

### Partition key node chunti hai

Primary key mein doosri parentheses partition key hain. `PRIMARY KEY ((user_id), event_time)` mein `user_id` akeli partition key hai. Cassandra us value ka token banati hai, aur token ring us token ko ek node deti hai. Aap query mein IP nahi likhte ho. Key khud owner node chunti hai. `user42` ki saari rows usi owner par jaati hain. `user99` ka token alag ho sakta hai, isliye woh doosre node par ja sakta hai. Do users ko ek hi machine par rakhna aapka `INSERT` decide nahi karta. Ring decide karti hai.

Double parentheses tab matter karte hain jab partition key ek se zyada column ho. `((user_id, day), event_time)` mein `user_id` aur `day` mil kar node chunte hain. Bina andar wali parentheses ke pehla column hi partition key rehta hai aur baaki clustering ban jaate hain. Is table mein `user_id` hi poori partition key hai, isliye parentheses usi ek column ko gherti hain. Galat parentheses query ko tod dete hain, kyunki node ka hisaab badal jaata hai.

Replication factor batata hai ki ek partition ki kitni copies cluster rakhega. Lesson keyspace `SimpleStrategy` aur factor `1` rakhta hai, kyunki sample ek copy ki baat karta hai. Asli cluster aksar factor teen rakhta hai. Tab ek node girne par copy doosri jagah rehti hai. Factor copies ginta hai. Woh order nahi ginta. Order clustering ka kaam hai.

### Clustering rows ko order karti hai

`event_time` clustering column hai. Woh node nahi chunti. Woh `user42` ki rows ko `event_time` ke hisaab se disk par sajati hai. `CLUSTERING ORDER BY (event_time DESC)` bada time pehle rakhta hai. Login `10:00` par hai. Logout `11:05` par hai. Logout baad mein hota hai, isliye DESC us row ko upar likhta hai aur login ko neeche. Insert ka order result ka order nahi hota. Pehle login likhne se login upar nahi tikti. Store likhte waqt sort kar ke rakhta hai. `SELECT` usi stored order ko lautata hai.

Yeh cells ka order nahi hai. Ek row ke andar `action` ek column hai. `login` aur `logout` do rows ke `action` values hain. Clustering un do rows ko sajati hai. Name cell aur city cell wali line is table ka rule nahi hai. Yahan sawal yeh hai ki kaun si event row pehle aati hai. Jawab `event_time` deta hai.

Range bhi isi sort ki wajah se chalti hai. `user_id` fix ho, tab `event_time > 10:30` sirf us partition ke andar baad ki rows ko chunta hai. Node sorted rows ka tukda padhta hai. Bina `user_id` ke wahi range har node ko poochti. Table isi liye us query se banti hai jo roz chalegi. Roz `user42` ki timeline chahiye, isliye `user_id` partition key hai aur time clustering hai. Roz sirf `action = login` chahiye, to yeh table woh sawal seedha nahi karti. Doosri table tab banti hai jab doosri query roz ki ho.

Hot partition tab banta hai jab ek hi key bahut badi ho. Ek `user_id` par karodon events ek node ko bhari kar dete hain. Key itni patli rakho jitni ek padhne wali query ho. Desh ki saari events ek key par mat daalo. Partition chhoti timeline hai, poora cluster nahi.

ONE ek replica ke jawab par return karta hai. Read tez hoti hai, aur woh ek replica purani row de sakta hai.

QUORUM majority replicas ka wait karta hai, isliye naya likha hua data zyada tar milta hai. Wait lamba hota hai, kyunki ek replica ka jawab kaafi nahi hota.

Delete row ko usi waqt disk se nahi mitaata hai. Woh tombstone likhta hai, aur woh marker compaction tak rehta hai taaki purani copy wapas na aaye.

| | Partition key | Clustering column |
| --- | --- | --- |
| Kya hai | Node chunti hai | Partition ke andar rows ka order |
| Syntax | `PRIMARY KEY ((user_id), event_time)` | `CLUSTERING ORDER BY (event_time DESC)` |
| Kab use karo | Jis column se roz dhoondhte ho | Jis column se wahi rows sajni hon |
| Speed ya memory | Ek token, ek owner | Sorted rows, read par naya sort nahi |
| Common pitfall | Bahut badi key, hot partition | Cells ya columns ka order samajh lena |

Lookup column ko partition key banao aur sort column ko clustering banao, kyunki pehli node chunti hai aur doosri sirf us partition ki rows ko order karti hai.

Yeh page Cassandra process start nahi karti.

## Example

Login pehle insert hota hai aur logout baad mein. Upar wali row login hogi ya logout, yeh pehle guess karo.

```cql
CREATE KEYSPACE lesson WITH replication = {'class': 'SimpleStrategy', 'replication_factor': 1};
CREATE TABLE lesson.events (
  user_id text,
  event_time timestamp,
  action text,
  PRIMARY KEY ((user_id), event_time)
) WITH CLUSTERING ORDER BY (event_time DESC);
INSERT INTO lesson.events (user_id, event_time, action)
VALUES ('user42', '2026-12-09 10:00:00', 'login');
INSERT INTO lesson.events (user_id, event_time, action)
VALUES ('user42', '2026-12-09 11:05:00', 'logout');
SELECT event_time, action FROM lesson.events WHERE user_id = 'user42';
```

Neeche ka result sample hai.

```output
2026-12-09 11:05:00 | logout
2026-12-09 10:00:00 | login
```

`user_id` `user42` node chunti hai. Dono rows usi partition mein hain. Logout ka time bada hai, isliye DESC use upar rakhta hai. Login pehle insert hui thi, phir bhi woh neeche hai. `action` row ka column hai. Clustering us column ke andar letters ko nahi sajati.

`10:30` ke baad kaun si row bachegi, yeh pehle guess karo.

```cql
SELECT event_time, action FROM lesson.events
WHERE user_id = 'user42' AND event_time > '2026-12-09 10:30:00';
```

```output
2026-12-09 11:05:00 | logout
```

Partition key pehle likhi hai, isliye Cassandra ek partition kholti hai. Clustering column sorted hai, isliye `10:30` ke baad sirf logout rehti hai. Login `10:00` par hai, isliye range use chhod deti hai. Bina `user_id` ke yeh `WHERE` node nahi chun paati.

Khud try karo. `user99` par ek login daal do aur `user42` wali query dubara chalao. `user99` ki row is result mein kyun nahi aati?

:::answer
`user99` doosri partition key hai, isliye woh doosra node ho sakta hai. `WHERE user_id = 'user42'` sirf `user42` ki rows kholti hai. Clustering `user99` ko `user42` ki list mein nahi khinchti. Doosre user ki timeline ke liye doosri query chahiye, jiski partition key `user99` ho.
:::

## Common mistakes

- Clustering ko cells ya columns ka order samajh lena. Woh ek partition ke andar rows ko sajati hai.
- Insert order ko result ka order maan lena. DESC bada `event_time` upar rakhta hai.
- `WHERE` mein sirf `action` likhna. Bina partition key ke node nahi chunta.
- Delete ko turant gayab samajhna. Tombstone compaction tak rehta hai.
- ONE ko hamesha naya data maan lena. Ek replica purani row de sakta hai.

## Summary

- **Partition key.** `user_id` node chunti hai, aur `user42` ki dono rows usi owner par rehti hain.
- **Clustering.** `event_time DESC` rows ko sajata hai, isliye baad wala logout upar hai aur login neeche hai.
- **Range.** Partition key ke baad time ki range usi sorted partition ko chhoti karti hai.
- **ONE aur QUORUM.** ONE ek replica par rukta hai. QUORUM majority ka wait karta hai.
- **Tombstone.** Delete marker likhta hai, aur purani copy compaction tak dabi reh sakti hai.

Agla chapter RabbitMQ hai, jahan exchange queue tak route karta hai aur `basicAck` message ko acknowledge karta hai.

## Practice

1. `user42` par login `10:00` hai aur logout `11:05` hai. DESC result mein pehli row kaun si hai?

:::answer
Pehli row logout hai, `2026-12-09 11:05:00`. Clustering `event_time DESC` bada time upar rakhti hai. Login pehle insert hui thi, par chhota time neeche rehta hai. Dono rows ek hi partition key `user42` par hain, isliye ek hi node unhe rakhta hai.
:::

2. ONE aur QUORUM mein read ka farak kya hai?

:::answer
ONE ek replica ka jawab le kar return karta hai, isliye tez hota hai aur purana ho sakta hai. QUORUM majority replicas ka wait karta hai, isliye naya data zyada tar milta hai aur wait lamba hota hai. Dono tab alag dikhte hain jab replication factor ek se bada ho.
:::

## Interview Q&A

:::qa
Partition key aur clustering column ka farak kya hai?
---
Partition key token se node chunti hai. `user42` ki saari event rows usi owner par rehti hain. Clustering column us partition ke andar rows ka order disk par likhti hai. `event_time DESC` baad wali logout ko upar rakhta hai. Woh cells ko order nahi karta. Bina partition key ke query node nahi chun paati.
:::

:::qa
DESC mein pehle insert hui login upar kyun nahi rehti?
---
Store rows ko `event_time` se sajata hai, insert ki line se nahi. Login `10:00` hai aur logout `11:05` hai. DESC bada time pehle rakhta hai, isliye logout upar hai. `SELECT` wahi stored order lautata hai. Ulta order chahiye ho to table ka clustering order badalna padta hai, read par ek badi sort se nahi.
:::

:::qa
Tombstone kya karta hai?
---
Delete row ko usi second disk se nahi mitaata. Woh tombstone naam ka marker likhta hai. Marker compaction tak rehta hai, taaki baad ki read purani value wapas na le aaye. Isliye delete ke turant baad bhi purani copy thodi der dikh sakti hai, jab tak compaction us marker ko saaf na kare.
:::

:::qa
ONE aur QUORUM interview mein kaise bolo?
---
ONE ek replica ke jawab par laut aata hai. Read tez hoti hai, aur woh replica purana data de sakta hai. QUORUM majority ka wait karta hai, isliye jawab naye likhe data ke kareeb hota hai aur wait lamba hota hai. Yeh farak tab matlab rakhta hai jab partition ki ek se zyada copies hon.
:::
