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

Card ki fee database mein rehti hai, aur har request par wahi row padhne se database par load badh jaata hai—isliye cache pehli miss ke baad uski copy rakh leta hai. Agar do requests ek saath card update karein to ek update doosre ko overwrite kar sakti hai, jabki distributed lock ek waqt mein ek ko hi andar aane deta hai. Aur agar login har second sau baar aaye, to rate limit us burst ko rokta hai. Interviews mein cache miss, `NX`, aur rate window ke baare mein poocha jaata hai, aur asli kaam mein yeh teenon patterns session storage ke saath chalte hain.

## Definition

*Cache-aside* mein aap pehle cache check karte hain, miss hone par database se padhte hain, aur phir cache ko bhar dete hain. *Lock* ek aisi key hai jo sirf tab set hoti hai jab woh pehle se maujood na ho. *Rate limit* yeh tay karta hai ki ek time window mein kitni calls allow hain.

Chhote example se samjhein: `GET card:1` `nil` deta hai, database `Meera` aur `40` laata hai, `SET card:1 Meera|40 EX 30` us copy ko save karta hai, aur doosri `GET` wahi cached copy lauta deti hai.

## How it works

### Miss, phir copy

Pehli `GET card:1` `nil` laati hai (cache miss), isliye aap database se row padh kar `SET card:1 Meera|40 EX 30` chalate hain. `EX 30` copy ko 30 second ka TTL deta hai taaki agli `GET` database ko na chhue, aur 30 second baad key expire ho jaati hai taaki purani fee hamesha cache mein na atki rahe.

Yaad rakhein ki database source of truth hai, cache nahi. Jab bhi fee badle to cache key ko `DEL` karein ya `EX` chhota rakhein, warna screen purani fee dikhati rahegi.

### Lock NX PX

`SET lock:card:1 token NX PX 5000` tabhi `OK` deta hai jab key pehle se na ho (`NX`) aur use 5000 milliseconds ke liye set karta hai (`PX 5000`). Doosri request wahi command chalane par `nil` paati hai, matlab lock busy hai. Kaam poora hone par pehli request apna token verify kar ke `DEL lock:card:1` karti hai, aur agar woh crash ho jaaye to `PX` timeout ke baad lock khud khul jaata hai.

Kyunki yeh ek shared Redis key hai, alag-alag app processes ise dekh sakte hain, jabki local variable doosre process ko nahi dikhta.

### Rate window

`INCR rate:user:7` ginti badhata hai, aur pehli call par `EXPIRE rate:user:7 60` 60-second ki window shuru karta hai. Ginti `2` se upar jaate hi request rok di jaati hai, aur 60 second baad key expire hote hi nayi window shuru hoti hai. Yeh fixed window hai (jo minute ke boundary par thoda burst allow kar sakti hai, par shuruat ke liye kaafi hai).

Java se Jedis yahi commands bhejta hai: `setex` `SET` aur `EX` ka kaam karta hai, aur `get` `GET` chalata hai.

| | Cache-aside | Lock | Rate limit |
| --- | --- | --- | --- |
| Kya hai | Copy, source database | Ek hi writer | Window mein had |
| Syntax | `GET` phir `SET EX` | `SET NX PX` | `INCR` aur `EXPIRE` |
| Kab use karo | Roz ki read | Ek card ka likhna | Login ya public API |
| Speed ya memory | Doosri read sasti | Ek key | Ek counter |
| Common pitfall | Purani fee chhod dena | Token check bhoolna | EXPIRE har INCR par |

Kaun sa chunein? Reads ke liye cache-aside, ek writer ke liye lock, aur burst rokne ke liye rate limit.

Teenon patterns alag key prefixes ke saath ek hi Redis par chal sakte hain: `card:1` cache ke liye, `lock:card:1` lock ke liye, aur `rate:user:7` counter ke liye. Jab poori value ek saath padhni ho to `Meera|40` string theek hai, jabki profile ke ek-ek field badalne ke liye hash chunein (jaisa pichhle chapter mein tha). Lock ki value `1` ke bajay ek unique token rakhein taaki aap sirf apna lock delete karein, aur rate-limit key har user ke hisaab se alag rakhein taaki ek bura client sabka login band na kar de. Production mein lock release karte waqt token check aur `DEL` ko ek Lua script mein run karte hain taaki beech mein lock expire hone par kisi aur ka lock na delete ho.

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
