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

Bina partition key ke aap yeh nahi bata sakte ki `user42` ke events kis node par rakhe hain. Clustering columns usi partition ke andar rows ka sort order disk par likh deti hain, isliye padhte waqt alag se sort karne ki zaroorat nahi padti. Interviewer in dono hisson ko alag-alag poochta hai, aur saath hi `ONE` aur `QUORUM` ka farak bhi poochta hai. Asli kaam mein ek user ki timeline usi node se aati hai jise partition key chunti hai, aur `DESC` order mein sabse naya event pehli row hota hai.

## Definition

Cassandra ek wide-column database hai. Partition key woh column hota hai jo decide karta hai ki row kis node par jayegi, jabki clustering columns usi partition ke andar rows ko sort karti hain. Clustering ek row ke andar cells ya columns ko order nahi karti—yahan ek row ek event hai, isliye do events ek hi `user_id` ke neeche do rows bante hain.

Chhote example se samjhein: `user42` ki login row aur uske baad ki logout row ek hi partition mein rehti hain, aur `event_time DESC` logout ko upar rakhta hai kyunki baad wala timestamp bada hota hai.

## How it works

### Partition key node chunti hai

Primary key ke andar wale parentheses partition key batate hain. `PRIMARY KEY ((user_id), event_time)` mein `user_id` poori partition key hai. Cassandra is value ka token banati hai aur token ring us token ko ek owner node de deti hai—aap query mein IP address nahi likhte, key khud node chunti hai. `user42` ki saari rows usi owner node par jaati hain, jabki `user99` ka token alag ho sakta hai aur woh kisi doosre node par ja sakta hai. Do users kis machine par baithenge yeh aapka `INSERT` nahi, balki ring decide karti hai.

Andar wale parentheses tab aur zaroori ho jaate hain jab partition key mein ek se zyada columns hon. `((user_id, day), event_time)` mein `user_id` aur `day` mil kar node chunte hain; bina andar wale parentheses ke sirf pehla column partition key rehta aur baaki clustering columns ban jaate. Is table mein `user_id` akeli partition key hai, isliye parentheses usi ko gherte hain, aur galat parentheses lagane se node ka hisaab badal kar query toot jaati hai.

Replication factor batata hai ki cluster ek partition ki kitni copies rakhega. Lesson keyspace mein `SimpleStrategy` aur factor `1` hai kyunki sample ek copy ki baat karta hai, jabki asli clusters aksar factor `3` rakhte hain taaki ek node girne par bhi data surakshit rahe. Factor sirf copies ginta hai, row order nahi—order ka kaam clustering column ka hai.

### Clustering rows ko order karti hai

`event_time` clustering column hai. Yeh node nahi chunti, balki `user42` ki rows ko `event_time` ke hisaab se disk par sort kar ke rakhti hai. `CLUSTERING ORDER BY (event_time DESC)` bada timestamp upar rakhta hai: login `10:00` par hua aur logout `11:05` par, isliye `DESC` logout ko upar aur login ko neeche rakhta hai. Insert ka order result ka order nahi hota—login pehle insert hone ke baad bhi neeche rehta hai kyunki store likhte waqt hi sort kar deta hai aur `SELECT` wahi stored order lautata hai.

Yeh rows ka order hai, cells ka nahi. Ek row ke andar `action` ek column hai, aur `login` ya `logout` do alag rows ki `action` values hain jinhe clustering sajati hai. Iska matlab ek line mein name cell aur city cell ko sajana nahi hai; yahan sawal yeh hai ki kaun si event row pehle aati hai, aur uska jawab `event_time` deta hai.

Range queries bhi isi on-disk sort ki wajah se tez chalti hain. Jab `user_id` fix ho, to `event_time > 10:30` sirf us partition ke sorted rows ka ek hissa padhta hai, jabki bina `user_id` ke wahi range har node se poochta. Table hamesha roz chalne wali query ke hisaab se banti hai: roz `user42` ki timeline chahiye, isliye `user_id` partition key hai aur time clustering. Agar roz sirf `action = login` dekhna hota, to yeh table seedha jawab nahi de paati aur uske liye ek doosri table banani padti.

Hot partition tab banta hai jab ek hi key par bahut zyada data aa jaaye, jaise ek `user_id` par karodon events ek hi node par bhar daal dein. Isliye partition key utni hi patli rakhein jitni aapki read query hai—partition ek chhoti timeline honi chahiye, poore desh ka traffic nahi.

Reads mein `ONE` ek replica ka jawab milte hi return kar deta hai, jo tez hai par purani row de sakta hai. Wahin `QUORUM` majority replicas ka wait karta hai, isliye thoda zyada time le kar naya data laata hai.

Delete karne par row turant disk se nahi mit-ti, balki ek marker likha jaata hai jise tombstone kehte hain; yeh compaction tak rehta hai taaki koi purana replica us row ko wapas zinda na kar de.

| | Partition key | Clustering column |
| --- | --- | --- |
| Kya hai | Node chunti hai | Partition ke andar rows ka order |
| Syntax | `PRIMARY KEY ((user_id), event_time)` | `CLUSTERING ORDER BY (event_time DESC)` |
| Kab use karo | Jis column se roz dhoondhte ho | Jis column se wahi rows sajni hon |
| Speed ya memory | Ek token, ek owner | Sorted rows, read par naya sort nahi |
| Common pitfall | Bahut badi key, hot partition | Cells ya columns ka order samajh lena |

Lookup column ko partition key banao aur sort column ko clustering banao, kyunki pehli node chunti hai aur doosri sirf us partition ki rows ko order karti hai.

Is page par Cassandra process start nahi hota.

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
