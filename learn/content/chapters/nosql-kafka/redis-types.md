---
title: "Redis ke types"
slug: redis-types
section: nosql-kafka
description: "String, hash, list, aur sorted set alag commands maangte hain. INCR string par chalta hai, HSET hash par."
tags: ["redis", "string", "hash", "sorted-set"]
code: none
template: concept
---

## Why it matters

Redis ek key-value store hai, par value ki shape tay karti hai ki kaun si command chalegi. Counter `INCR` maangta hai, user ka naam aur city `HSET` maangte hain, queue `LPUSH` maangti hai, aur leaderboard score `ZADD` maangta hai—agar aapne list par `GET` chala diya to error aayega. Interviews mein paanchon types aur unki ek-ek command poochi jaati hai, aur asli kaam mein session string hota hai, profile hash hota hai, aur leaderboard sorted set hota hai.

## Definition

Redis type batata hai ki ek key ke neeche value kis structure mein rakhi hai: *string*, *hash*, *list*, *set*, ya *sorted set*. String ek akeli value rakhta hai jaise `visits` counter, hash `user:7` ke `name` aur `city` jaise fields ka map hai, list dono ends se push aur pop karti hai, aur sorted set members ko score ke hisaab se sort karta hai.

Chhote example se samjhein: `INCR visits` `1` ko `2` karta hai, jabki `HGETALL user:7` `name` aur `city` dono laata hai—dono alag types hain.

## How it works

### String counter aur expiry

`SET visits 1` key banata hai aur `INCR visits` use `2` kar deta hai. `INCR` atomic hai, isliye do clients ek saath call karein tab bhi ginti bina update khoye ek-ek badhti hai, aur `GET visits` wahi number string ke roop mein laata hai.

`EXPIRE visits 60` key ko 60 second ka TTL deta hai aur `TTL visits` bacha hua time dikhata hai; time poora hote hi key gayab ho jaati hai, aur sessions isi tarah expire hote hain. Bina `EXPIRE` ke key tab tak rehti hai jab tak aap `DEL` na karein ya memory policy use hata na de.

### Hash, list, aur sorted set

`HSET user:7 name Asha city Pune` ek key mein do fields likhta hai, `HGET user:7 name` sirf `Asha` laata hai, aur `HGETALL` dono fields dikhata hai. Hash tab chunein jab ek key mein kuch fields hon aur aapko poori JSON string dubara `SET` karne ke bajay sirf ek field update karna ho.

`LPUSH queue:orders fee` list ke left mein daalta hai aur `LPOP` left se nikaal kar item ko mita deta hai. Kyunki pop item ko hata deta hai, do consumers ek hi item nahi padh sakte—yeh Kafka log (jo aage aayega) se alag hai jahan padhne par message bana rehta hai.

`ZADD scores 86 Meera` member `Meera` ko score `86` deta hai, aur `ZRANGE scores 0 -1 WITHSCORES` sabhi members ko score ke order mein laata hai (`0` se `-1` poori list hai). Bina score wala set sirf unique members rakhta hai, jabki leaderboard ke liye sorted set chahiye.

| | String | Hash | List | Sorted set |
| --- | --- | --- | --- | --- |
| Kya hai | Ek value | Fields ka map | Ordered queue | Score se ordered members |
| Syntax | `INCR`, `GET` | `HSET`, `HGETALL` | `LPUSH`, `LPOP` | `ZADD`, `ZRANGE` |
| Kab use karo | Counter, session | Profile ki fields | Queue jo mita de | Leaderboard |
| Speed ya memory | Ek key | Ek field ka update | Ends par sasta | Score se order |
| Common pitfall | List par `GET` | Poori string SET | Pop ko log samajhna | Score bhoolna |

Kaun sa chunein? Counter ke liye string, profile ke liye hash, queue ke liye list, aur leaderboard ke liye sorted set—aur `TYPE key` se kisi bhi key ka exact type check kiya ja sakta hai.

`visits`, `user:7`, `queue:orders`, aur `scores` jaise naam sirf aapki convention hain taaki type pehchana ja sake—Redis naam se type force nahi karta, aur agar aapne `SET` ki hui key par `LPUSH` chalaya to `DEL` karne tak wrong-type error aayega. Streams aur bitmaps bhi ordered logs aur bit arrays ke liye exist karte hain, par roz ki screens ke liye yeh chaar types kaafi hain. Yaad rakhein ki `EXPIRE` time poora hone par key hatata hai, jabki `maxmemory` eviction policy RAM bharne par keys hatati hai—isliye sessions ke liye `EXPIRE` lagayein aur cache pressure ke liye eviction policy ko alag se configure karein taaki zaroori keys achanak gayab na hon. Production mein keys dhoondhne ke liye `KEYS *` ki jagah `SCAN` use karein kyunki `KEYS *` poore single-threaded Redis server ko block kar sakta hai aur baaki requests ko rok deta hai.

## Example

Pehle socho: doosri `INCR` ke baad visits kya hogi.

```sh
SET visits 1
INCR visits
GET visits
EXPIRE visits 60
TTL visits
```

Sample:

```output
OK
(integer) 2
"2"
(integer) 1
(integer) 60
```

`TTL` sample mein 60 hai jab expire abhi laga ho. Thodi der baad number chhota hota hai.

Hash, list, aur sorted set.

```sh
HSET user:7 name Asha city Pune
HGETALL user:7
LPUSH queue:orders fee
LPUSH queue:orders tax
LPOP queue:orders
ZADD scores 86 Meera
ZADD scores 91 Asha
ZRANGE scores 0 -1 WITHSCORES
```

Sample:

```output
(integer) 2
name
Asha
city
Pune
(integer) 1
(integer) 2
tax
1) "Meera"
2) "86"
3) "Asha"
4) "91"
```

`LPUSH` left mein daalta hai, isliye doosra item `tax` pehle pop hota hai. `ZRANGE` score ke order mein Meera phir Asha dikhata hai. `HGETALL` fields ke joode laata hai.

Khud try karo. `GET queue:orders` kyun galat hai?

:::answer
queue:orders ek list hai. GET string maangta hai. Redis wrong type ka error deta hai. List ko LPOP ya LRANGE se padho. GET visits par theek hai, kyunki visits string hai.
:::

## Common mistakes

- List key par `GET` chalana.
- `LPOP` ko log samajhna. Pop item mita deta hai.
- Profile ki ek field ke liye poori string dubara `SET` karna.
- `ZADD` mein score bhoolna aur set se kaam chalana jab order chahiye.
- `EXPIRE` na lagana aur session ko hamesha zinda chhod dena.

## Summary

- **String.** `INCR visits` 1 ko 2 banata hai. `EXPIRE` aur `TTL` jeewan dikhate hain.
- **Hash.** `HSET user:7` name aur city rakhta hai. `HGETALL` dono laata hai.
- **List.** `LPUSH` left mein daalta hai. `LPOP` us item ko mita kar laata hai.
- **Sorted set.** `ZADD` score rakhta hai. `ZRANGE` order mein laata hai.
- **Galat type.** List par `GET` error hai. Command value ki shape se milni chahiye.

Agla chapter Cache, lock, rate hai, jahan pehli read miss hoti hai aur doosri request busy sun-ti hai.

## Practice

1. `SET visits 1` ke baad do `INCR` chalte hain. `GET` kya laata hai?

:::answer
"3". SET 1 rakhta hai. Pehla INCR 2 karta hai. Doosra INCR 3 karta hai. GET wahi string laata hai. Do clients ek saath INCR karen to bhi har call ek jodti hai.
:::

2. `LPUSH` do baar, phir `LPOP`, kaun sa item aata hai?

:::answer
Jo baad mein LPUSH hua, woh pehle pop hota hai, kyunki LPUSH left mein daalta hai aur LPOP left se nikalta hai. fee phir tax push ho to pop tax deta hai. fee list mein rehta hai.
:::

## Interview Q&A

:::qa
Redis ke paanch types kaun se hain?
---
String, hash, list, set, aur sorted set. String ek value hai, INCR us par chalta hai. Hash fields rakhta hai, HSET aur HGETALL. List LPUSH aur LPOP se queue banati hai. Set unique members rakhta hai. Sorted set ZADD se score rakhta hai aur ZRANGE se order laata hai.
:::

:::qa
INCR atomic kyun kehte hain?
---
Do clients ek saath INCR karen to har call ek jodti hai. Ek client purana number padh kar doosre ka update nahi mitaata. GET baad mein wahi total dikhata hai. Aap khud padhna aur likhna alag commands se mat karo, kyunki woh race hai.
:::

:::qa
Hash kab string se behtar choice hai?
---
Jab ek key ke neeche kuch fields hon aur aap ek field badalna chahte ho. HSET user:7 city Pune sirf city badalta hai. Poori profile ko SET se dubara likhna baaki fields ko bhi chhoo leta hai. Ek hi value ho to string kaafi hai.
:::

:::qa
List aur log mein farak kya hai?
---
LPOP item ko mita deta hai. Doosra client wahi item nahi padhta. Log, jaise Kafka ka topic, padhne par message nahi mitaata. Offset se aap dubara padh sakte ho. Queue ke liye list lo. Dubara padhne ke liye log lo.
:::
