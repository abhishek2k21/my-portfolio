---
title: "Cache, lock, aur rate"
slug: redis-patterns
section: nosql-kafka
description: "Pehli GET miss hoti hai, phir SET EX cache bharta hai. NX PX ek lock hai. INCR aur EXPIRE rate limit hai."
tags: ["redis", "cache", "lock", "rate-limit"]
code: none
template: concept
---

## Why it matters

Card ki fee database mein hai. Har request wahi row padhe to database thak jaata hai. Cache pehli miss ke baad copy rakhta hai. Do requests ek saath card likhein to ek update kho sakta hai. Lock ek ko andar aane deta hai. Login har second sau baar aaye to rate limit rukta hai. Interviewer miss, NX, aur window maangta hai. Asli job mein yeh teen patterns session ke bagal mein chalte hain.

## Definition

Cache-aside ka matlab hai pehle cache padho, miss ho to database padho, phir cache bharo. Lock ka matlab hai ek key jo sirf tab set hoti hai jab woh pehle se na ho. Rate limit ka matlab hai ek window mein kitni calls allow hain. English mein inhe cache-aside, lock, aur rate limit kehte hain.

Chhota example: `GET card:1` nil hai. Database Meera aur 40 deta hai. `SET card:1 Meera|40 EX 30` copy rakhta hai. Doosri GET wahi copy laati hai.

## How it works

### Miss, phir copy

Pehli `GET card:1` nil laati hai. Nil ka matlab key nahi hai. Aap database se row padhte ho. Phir `SET card:1 Meera|40 EX 30` likhte ho. `EX 30` copy ko 30 second deta hai. Doosri GET database ko nahi chhuti. Time khatam hone par key gayab hoti hai aur agli read phir miss hoti hai. Yeh jaan boojh kar hai. Purani fee hamesha cache mein mat rakho.

Cache source nahi hai. Database source hai. Fee badlo to cache ki key `DEL` karo, ya chhota `EX` rakho taaki purani copy jaldi mare. Dono na karo to screen purani fee dikhati hai.

### Lock NX PX

`SET lock:card:1 token NX PX 5000` tabhi OK deta hai jab key na ho. `NX` not exists hai. `PX 5000` 5000 millisecond ka jeewan hai. Doosri request wahi command chalati hai aur nil sunti hai, kyunki key pehle se hai. Nil ka matlab busy hai. Pehli request kaam karke `DEL lock:card:1` karti hai, lekin sirf tab jab value ab bhi uska token ho. Time khatam ho jaye to lock khud khul jaata hai, taaki crash ke baad key hamesha na atke.

Yeh ek hi Redis key hai. Do app processes isi key ko dekhte hain. Local variable doosri process ko nahi dikhta.

### Rate window

`INCR rate:user:7` ginti badhata hai. Pehli call par `EXPIRE rate:user:7 60` window shuru karta hai. Ginti 2 se zyada ho to request rukti hai. 60 second baad key marta hai aur window nayi hoti hai. Yeh fixed window hai. Sliding window is chapter mein nahi hai. Fixed window do minutes ke beech mein do guna allow kar sakti hai. Shuruat ke liye yahi kaafi hai.

Jedis yahi commands Java se bhejta hai. `setex` `SET` aur `EX` hai. `get` `GET` hai. CLI aur client ek hi server se baat karte hain.

| | Cache-aside | Lock | Rate limit |
| --- | --- | --- | --- |
| Kya hai | Copy, source database | Ek hi writer | Window mein had |
| Syntax | `GET` phir `SET EX` | `SET NX PX` | `INCR` aur `EXPIRE` |
| Kab use karo | Roz ki read | Ek card ka likhna | Login ya public API |
| Speed ya memory | Doosri read sasti | Ek key | Ek counter |
| Common pitfall | Purani fee chhod dena | Token check bhoolna | EXPIRE har INCR par |

Kaun sa chunoon? Read ke liye cache-aside, ek writer ke liye lock, had ke liye rate limit.

Teenon ek hi Redis par chal sakte hain, alag keys par. `card:1` cache hai. `lock:card:1` lock hai. `rate:user:7` counter hai. Naam mix mat karo. Cache ki value `Meera|40` ek string hai, kyunki is pattern ko sirf poori copy chahiye. Profile ke fields badalne hon to hash lo, yeh pichhla chapter tha. Lock ki value token honi chahiye, `1` nahi, taaki `DEL` se pehle aap apni value check kar sako. Rate key user ke hisaab se honi chahiye. Ek global key sab users ko ek window mein band kar deti hai. Login ka had user par lagao, poori duniya par nahi. Ek shared counter sabko ek saath rok deta hai. User key alag rakho, warna ek bura client sabka login band kar deta hai.

## Example

Pehle socho: pehli GET nil hai ya value.

```sh
GET card:1
SET card:1 Meera|40 EX 30
GET card:1
SET lock:card:1 token NX PX 5000
SET lock:card:1 other NX PX 5000
INCR rate:user:7
EXPIRE rate:user:7 60
INCR rate:user:7
```

Sample:

```output
(nil)
OK
Meera|40
OK
(nil)
(integer) 1
(integer) 1
(integer) 2
```

Pehli GET nil hai, miss. SET copy bharta hai. Doosri GET Meera|40 hai, hit. Pehla lock OK hai. Doosra nil hai, busy. Rate 1 phir 2 hai.

Java client wahi do calls karta hai.

```java
try (Jedis jedis = new Jedis("localhost", 6379)) {
    jedis.setex("card:1", 30, "Meera|40");
    String value = jedis.get("card:1");
}
```

`setex` ka 30 second wahi `EX 30` hai. `get` doosri read hai.

Khud try karo. Fee database mein 50 ho gayi aur cache mein ab bhi `Meera|40` hai. Screen kya dikhati hai, aur fix kya hai?

:::answer
Screen 40 dikhati hai, kyunki GET cache padhti hai aur database ko nahi chhuti. Fix DEL card:1 hai, ya EX ko chhota rakho taaki copy jaldi mare. Agli GET miss hogi aur nayi fee 50 cache mein aayegi.
:::

## Common mistakes

- Cache ko source maan lena aur database update ke baad `DEL` na karna.
- `EXPIRE` har `INCR` par lagana, taaki window kabhi khatam na ho.
- Lock par `NX` bhoolna, taaki doosri request bhi OK paaye.
- `DEL` bina token check ke, taaki aap doosre ka lock mita do.
- Local `HashMap` ko lock kehna. Doosri process use nahi dekhti.

## Summary

- **Miss.** Pehli `GET card:1` nil hai. Database Meera aur 40 deta hai.
- **Hit.** `SET ... EX 30` ke baad doosri GET wahi copy laati hai.
- **Lock.** `SET key token NX PX 5000` sirf pehli request ko OK deta hai.
- **Rate.** `INCR` ginti hai. `EXPIRE` 60 second ki window hai.
- **Client.** Jedis `setex` aur `get` wahi commands hain jo CLI chalati hai.

Agla chapter Topic ek log hai, jahan message padhne par nahi mit-ta aur offset 0 se shuru hota hai.

## Practice

1. Do `SET lock:card:1 token NX PX 5000` chalenge. Doosra jawab kya hai?

:::answer
nil. Pehli command key banati hai aur OK deti hai. Doosri NX fail hoti hai, kyunki key maujood hai. nil ka matlab busy hai. PX 5000 ke baad key khud mit-ti hai.
:::

2. Rate key par har INCR ke saath EXPIRE kyun nahi lagate?

:::answer
Har INCR window ko phir se 60 second kar deta hai. Ginti badhti rehti hai aur key kabhi marti nahi. EXPIRE sirf pehli call par lagao, jab key nayi bani ho. Tab window sach mein khatam hoti hai.
:::

## Interview Q&A

:::qa
Cache-aside ka order kya hai?
---
Pehle GET. Nil ho to database padho, phir SET with EX. Doosri GET copy laati hai aur database ko nahi chhuti. Database source rehta hai. Fee badle to DEL karo, warna screen purani fee dikhati hai jab tak EX khatam na ho.
:::

:::qa
NX aur PX ka matlab kya hai?
---
NX tabhi set karta hai jab key na ho. Doosri request nil sunti hai. PX milliseconds mein jeewan deta hai. 5000 ka matlab paanch second. Crash ke baad lock khud khul jaata hai. DEL sirf tab karo jab value aapka token ho.
:::

:::qa
Fixed window rate limit kaise banta hai?
---
INCR rate:user:7 ginti badhata hai. Pehli call EXPIRE 60 lagati hai. Ginti had se badi ho to request rukti hai. 60 second baad key marta hai. Window ke dono kinaron par do guna allow ho sakta hai. Sliding window is chapter mein nahi hai.
:::

:::qa
Jedis aur redis-cli ka rishta kya hai?
---
Dono ek hi server se baat karte hain. setex("card:1", 30, "Meera|40") wahi hai jo SET card:1 Meera|40 EX 30 hai. get wahi GET hai. CLI se seekho, phir wahi command client mein likho.
:::
