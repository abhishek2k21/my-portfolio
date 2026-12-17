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

Redis ek key-value store hai, lekin value ki shape command badal deti hai. Counter `INCR` maangta hai. User ka naam aur city `HSET` maangte hain. Queue `LPUSH` maangti hai. Score `ZADD` maangta hai. Galat command error deti hai, jaise list par `GET`. Interviewer paanch types aur unki ek command maangta hai. Asli job mein session string hai, profile hash hai, aur leaderboard sorted set hai.

## Definition

Redis type woh shape hai jo ek key ki value rakhti hai. English mein string, hash, list, set, aur sorted set kehte hain. String ek hi value hai, jaise `visits` ki ginti. Hash fields ka chhota map hai, jaise `user:7` ka name aur city. List dono ends se push aur pop karti hai. Sorted set member ko score se order karta hai.

Chhota example: `INCR visits` 1 se 2 karta hai. `HGETALL user:7` name aur city dono laata hai. Dono ek type nahi hain.

## How it works

### String counter aur expiry

`SET visits 1` key banata hai. `INCR visits` use 2 karta hai. `INCR` atomic hai, matlab do clients ek saath call karen to ginti ek ek badhti hai, ek update nahi khota. `GET visits` wahi number string ke roop mein laata hai. Redis numbers ko bhi string ki tarah rakhta hai, aur `INCR` unhe number ki tarah padhta hai.

`EXPIRE visits 60` key ko 60 second ka jeewan deta hai. `TTL visits` bacha hua time dikhata hai. Time khatam hone par key gayab ho jaati hai. Session isi tarah marta hai. Bina `EXPIRE` ke key tab tak rehti hai jab tak aap `DEL` na karo, ya memory ki policy use na hata de.

### Hash, list, aur sorted set

`HSET user:7 name Asha city Pune` do fields likhta hai. `HGET user:7 name` sirf Asha laata hai. `HGETALL` dono fields laata hai. Hash tab lo jab ek key ke neeche kuch fields hon aur aap ek field badalna chahte ho. Poori string dubara `SET` karna us ek field ke liye mehnga hai.

`LPUSH queue:orders fee` list ke left mein daalta hai. `LPOP` left se nikalta hai. Queue ka pop item ko mita deta hai. Do clients ek item do baar nahi padhte, kyunki pop use hata chuka hai. Yeh log nahi hai. Log agle chapter ke baad aata hai, Kafka mein, jahan padhne se message nahi mit-ta.

`ZADD scores 86 Meera` member Meera ko score 86 deta hai. `ZRANGE scores 0 -1 WITHSCORES` sab members score ke order mein laata hai. `0` pehla hai, `-1` aakhri hai. Leaderboard isi command se banta hai. Set bina score ke sirf unique members rakhta hai. Sorted set tab lo jab order score se aata hai.

| | String | Hash | List | Sorted set |
| --- | --- | --- | --- | --- |
| Kya hai | Ek value | Fields ka map | Ordered queue | Score se ordered members |
| Syntax | `INCR`, `GET` | `HSET`, `HGETALL` | `LPUSH`, `LPOP` | `ZADD`, `ZRANGE` |
| Kab use karo | Counter, session | Profile ki fields | Queue jo mita de | Leaderboard |
| Speed ya memory | Ek key | Ek field ka update | Ends par sasta | Score se order |
| Common pitfall | List par `GET` | Poori string SET | Pop ko log samajhna | Score bhoolna |

Kaun sa chunoon? Counter ke liye string, profile ke liye hash, queue ke liye list, leaderboard ke liye sorted set.

Key ka naam type bata sakta hai, jaise `visits` string hai, `user:7` hash hai, `queue:orders` list hai, aur `scores` sorted set hai. Yeh aapki convention hai. Redis key ke naam se type force nahi karta. Galat command phir bhi error deti hai. Ek key par pehle `SET` karoge aur baad mein `LPUSH`, to type badal nahi sakti jab tak aap `DEL` na karo. Isliye naam soch kar rakho. Streams aur bitmap bhi hain. Unhe tab lo jab sawal events ki ordered log ya bits ka ho. Is chapter ke chaar types roz ke screen ke liye kaafi hain. Memory ki policy, `maxmemory`, tab keys nikaalti hai jab RAM khatam ho. `EXPIRE` usse alag hai. Expire time se marta hai. Policy dabav se marti hai. Dono ko ek hi kaam mat samjho. Session ke liye EXPIRE lagao. Cache pressure ke liye policy alag se padho.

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
