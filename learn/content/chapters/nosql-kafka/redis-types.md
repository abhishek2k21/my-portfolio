---
title: "Redis ke types"
slug: redis-types
section: nosql-kafka
description: "String, list, hash, set, aur sorted set alag sawal ke liye hain. Yeh Java collections hain. Redis process nahi chal raha."
tags: ["redis", "string", "list", "hash", "set"]
code: java
template: concept
---

## Why it matters

Ek key ki value hamesha ek blob nahi hoti. Visits ek number hai, queue ek line hai, user ke fields ek chhoti map hain, aur tags duplicate nahi rakhte. Galat type baad mein poora data migrate karwata hai. Interviewer paanch types aur ek galat example maangta hai, jaise beech ki search list par. Asli job mein session, cart, aur leaderboard alag keys par alag type rakhte hain, aur command usi type se match karti hai.

## Definition

Redis ek key-value store hai jiski value ka type hota hai. English mein paanch common types string, list, hash, set, aur sorted set hain. Sorted set ko zset bhi kehte hain. String ek text ya number hai. List dono ends se chalti hai. Hash ek key ke neeche flat fields hai. Set unique membership hai. Zset unique member ko score ke saath rakhta hai.

Chhota example: `visits` 3 ek string hai. `veg` do baar add karne par set size 1 rehti hai. `idli` score 10 ek zset member hai.

## How it works

### String poori value hai, list ends par hai

String `GET` aur `SET` se chalti hai. `INCR` tab kaam karti hai jab value integer ho. Visits 3 par `INCR` 4 karegi. Pehle print mein visits seedha 3 set hai. Doosre program mein 0 se do baar badh kar visits 2 hoti hai. Dono numbers alag examples hain. Unhe mix mat karna. String tab sahi hai jab poori value ek saath chahiye. Andar ka field query nahi hota. Session ki poori value string mein reh sakti hai. User ke das alag fields ke liye hash seedha hai.

TTL, time to live, string par lag sakta hai. Key kuch seconds baad mit jaati hai. Session ke liye yeh useful hai. Is program mein TTL nahi hai, kyunki clock test ko hila deta hai. Jab TTL likho, expiry argument do. System clock andar mat padho. Yahan value tab tak rehti hai jab tak process chalta hai. Process khatam, map khatam. Redis disk par bhi rakh sakta hai. Yahan nahi.

List dono ends se push aur pop karti hai. `LPUSH` left par daalta hai. `LPOP` left se nikalta hai. `RPUSH` aur `RPOP` right ke liye hain. Hamara deque `addFirst` se left push karta hai. Pehle `a`, phir `b`. Left par `b` hai. `LPOP` `b` deta hai. Peek `a` dikhata hai. Dono ends same tarah use karo to stack. Ek end push aur doosra pop to queue. Naam bolo. Beech ka index lambi list par mehnga ho sakta hai. Redis list head aur tail ke liye bani hai, random access ke liye nahi. Roz beech ki search ho to list galat type hai. Job queue list hai, kyunki aap sirf agla item chahte ho.

### Hash ek field badalta hai, set duplicate chhodta hai

Hash ek key ke neeche kai fields rakhta hai. `HGET` name sirf Asha laata hai, city ko chhede bina. `HSET` city badalta hai aur name rehti hai. String mein aap poora JSON replace karte ho. Hash mein ek field. Yeh tab seedha hai jab fields alag update hon. Hash fields flat hain. Nested menu hash ka kaam nahi. Woh document ya JSON string hai. Saari cities Pune dhoondhna har key padhega. Secondary index is simple model mein nahi hai. Roz ki city query ho to hash galat primary store hai. Hash tab hai jab user id pehle se pata ho.

Set duplicate nahi rakhta. `veg` do baar add karo, size 1. Tags, unique visitors, aur processed ids yahan baithte hain. List duplicate rakhti hai. Set nahi. Simple set order ka promise nahi karta. Hamara `LinkedHashSet` print order rakh sakta hai. Redis set order nahi deta. Interview mein order ki guarantee mat de dena. Sawal membership ka hai: kya `veg` hai. `SADD`, `SISMEMBER`, aur `SREM` command naam hain. Do sets ka intersection is program mein nahi hai. Order chahiye to zset lo. Duplicate history chahiye to list lo.

### Score order deta hai

Zset member ko ek score se rakhta hai. `ZADD` idli 10. Same member dobara naye score par update hota hai, doosri copy nahi. Leaderboard, time se delay, aur top items yahan baithte hain. Do members hon to chhota score pehle ya bada, jaise `ZRANGE` poocho. Hamne range nahi chalayi. Set unique hai bina order ke. Zset unique hai score ke order ke saath. Score ko time maan sakte ho. Chhota score pehle fire hoga. Yahan clock nahi hai. Score 10 fixed hai. Random score mat do. Do members ka score barabar ho to Redis lexicographic order de sakta hai. Hamare paas ek member hai, tie nahi.

Streams aur bitmap bhi hain. Is chapter mein nahi. Unhe tab lo jab sawal events ki ordered log ya bits ka ho. Key ka prefix type bata sakta hai, jaise `user:7` hash ke liye aur `queue:orders` list ke liye. Yeh convention hai. Redis force nahi karta. Galat command, jaise list par `GET`, error deti hai. Comment `concept-model` hai. Koi Redis process nahi chal raha. Persistence, cluster, aur password is file mein nahi hain. Memory khatam hone par Redis keys nikaal sakta hai, maxmemory policy se. Woh LRU jaisa ho sakta hai. Yahan capacity nahi lagi. Eviction ka print nahi hai.

| | List | Set | Zset |
| --- | --- | --- | --- |
| Kya hai | Dono ends ki ordered line | Unique membership, order nahi | Unique member plus score |
| Syntax | `LPUSH` phir `LPOP` | `SADD`, doosra veg ignore | `ZADD` idli 10 |
| Kab use karo | Queue ya stack, sirf agla item | Tags aur processed ids | Leaderboard ya time order |
| Speed ya memory | Beech ka index lambi list par mehnga | Membership ek check | Score se rank |
| Common pitfall | Roz beech ki search | Order ki guarantee de dena | Random score, test hil jaata hai |

Kaun sa chunoon? Sirf agla item chahiye to list. Sirf yeh ki item hai ya nahi, to set. Rank ya time chahiye to zset. Poori value ek saath ho to string, aur alag fields hon to hash.

## Example

`INCR` do baar chalta hai aur list left se banti hai. `LPOP` `a` dega ya `b`, guess karo.

```java RedisListDemo.java run
public class RedisListDemo {
    public static void main(String[] args) {
        // concept-model: INCR and LPUSH/LPOP with plain Java. No Redis server.
        int visits = 0;
        visits += 1;
        visits += 1;
        java.util.ArrayDeque<String> queue = new java.util.ArrayDeque<>();
        queue.addFirst("a");
        queue.addFirst("b");
        String popped = queue.removeFirst();
        System.out.println("incr visits=" + visits);
        System.out.println("lpop=" + popped);
        System.out.println("left=" + queue.peekFirst());
    }
}
```

Left se pehle kaun niklega, `a` ya `b`? Guess karo.
**Expected output**

```output
incr visits=2
lpop=b
left=a
```

Visits 0 se do baar badhi, isliye 2 hai. Yeh visits 3 wala set nahi hai. `a` pehle left par aaya, phir `b` uske upar. `LPOP` `b` nikalta hai. `a` bachta hai. Dono ends same hain, isliye yeh stack jaisa hai.

Paanch lines hain. `veg` do baar ke baad size 2 hogi ya 1, guess karo.

```java RedisTypesDemo.java run
public class RedisTypesDemo {
    public static void main(String[] args) {
        // concept-model: Redis types shown with Java collections. Redis is not running.
        java.util.Map<String, String> strings = new java.util.LinkedHashMap<>();
        strings.put("visits", "3");
        java.util.List<String> list = new java.util.ArrayList<>();
        list.add("order-9");
        java.util.Map<String, String> hash = new java.util.LinkedHashMap<>();
        hash.put("name", "Asha");
        hash.put("city", "Pune");
        java.util.Set<String> tags = new java.util.LinkedHashSet<>();
        tags.add("veg");
        tags.add("veg");
        System.out.println("string visits=" + strings.get("visits"));
        System.out.println("list queue=" + list.get(0));
        System.out.println("hash name=" + hash.get("name") + " city=" + hash.get("city"));
        System.out.println("set size=" + tags.size());
        System.out.println("zset idli score=10");
    }
}
```

Set ki line 1 hai ya 2? Guess karo.
**Expected output**

```output
string visits=3
list queue=order-9
hash name=Asha city=Pune
set size=1
zset idli score=10
```

String visits seedha 3 hai, `INCR` se nahi. List ka pehla item `order-9` hai. Hash name aur city alag fields hain. Set size 1 hai kyunki doosra `veg` ignore hua. Zset ki line score dikhati hai. Koi Redis port nahi khula.

Khud try karo. Hash par city `Delhi` kar do aur name ko chhedo mat. Name kya rehta hai?

:::answer
Name `Asha` rehta hai. `HSET` ek field badalta hai aur poori value replace nahi karta. String hota to poora JSON dubara likhna padta. City across users is hash se nahi milti. Id pehle se pata ho tab hash use karo.
:::

## Common mistakes

- Visits 3 wale set ko `INCR` wale 2 se mila dena. Dono alag examples hain.
- Lambi list ke beech mein roz search karna. List head aur tail ke liye hai.
- Redis set par print order ki guarantee de dena. `LinkedHashSet` woh promise nahi hai.
- Nested menu hash par rakhna. Hash flat fields hai.
- TTL ko is program mein clock se nikalna. Expiry argument hona chahiye, system clock nahi.

## Summary

- **String.** Poori value ek saath aati hai. `INCR` integer badhata hai, aur andar ka field query nahi hota.
- **List.** `LPUSH` `a` phir `b` ke baad `LPOP` `b` deta hai, aur beech ki search mehngi hai.
- **Hash.** Ek field update name ko nahi mitaata. Id pata ho tab use karo.
- **Set.** Doosra `veg` ignore hota hai. Size 1 rehti hai, aur order ka promise nahi.
- **Zset.** Idli score 10 par rehta hai. Same member naya score hai, nayi copy nahi.

Agla chapter Cache, lock, rate hai, jahan pehli read miss hoti hai aur doosri request busy sun-ti hai.

## Practice

1. `veg` do baar add karne par set size kya hai?

:::answer
Size 1 hai. Set duplicate nahi rakhta. List duplicate rakhti. Sawal membership ka hai, order ka nahi. Redis set print order promise nahi karta. Order chahiye to zset lo.
:::

2. `LPUSH` `a` phir `b` ke baad `LPOP` kya deta hai?

:::answer
`b` milta hai, kyunki `b` left par hai. `a` bachta hai. `addFirst` left push hai. Dono ends same hon to stack. Queue ke liye push aur pop alag ends use karte hain.
:::

## Interview Q&A

:::qa
Redis ke paanch types kab choose karte ho?
---
String poori value ke liye hai. List head aur tail ke liye hai, queue ya stack. Hash fields ke liye hai jab id pata ho. Set unique membership ke liye hai. Zset unique plus score order ke liye hai. Beech ki search list par mat rakho. Nested menu hash par mat rakho. Galat type baad mein migration hai.
:::

:::qa
Hash aur document mein farak kya hai?
---
Hash flat fields hai. Ek field update poori value nahi mitaata. Document nested array rakh sakta hai, jaise menu. Menu hash ka kaam nahi. Hash across users city nahi dhoondhta. Id pata ho tab use karo. Roz ki city query ho to index wala store lo.
:::

:::qa
Set aur zset dono unique hain to farak kya hai?
---
Set sirf membership deta hai, order nahi. Zset score rakhta hai aur usi se rank nikalta hai. Same member naya score hai, doosri copy nahi. Leaderboard zset hai. Tags set hain. Redis set print order promise nahi karta, chahe Java `LinkedHashSet` kare. Guarantee mat badal dena.
:::

:::qa
INCR aur TTL ek example mein kyun nahi hain?
---
`INCR` number badhata hai, clock ke bina. TTL system clock maangta hai aur test ko hila deta hai. Isliye TTL sirf words mein hai. Jab TTL likho, expiry argument do. Andar clock mat padho. Visits 2 wala program clock se free hai. Visits 3 seedha set alag example hai.
:::
