---
title: "Redis ke types"
slug: redis-types
section: nosql-kafka
description: "String, list, hash, set, aur sorted set ko Java collections se dekho. Redis server nahi chal raha."
tags: [redis, string, list, hash, set]
---

## Introduction

Redis ek key-value store hai jiski value sirf ek blob nahi hoti. Value ka type hota hai. String ek text ya number hai, jaise visits 3. List order wali line hai, jaise queue. Hash ek chhoti map hai, jaise user ka name aur city. Set unique items hai, veg do baar daalne par size 1. Sorted set, jise zset kehte hain, member ke saath score rakhta hai, jaise idli score 10. PhonePe ka cache yeh file nahi hai. Program concept-model hai.

Doosra program INCR aur list dikhata hai. Visits 0 se do baar badh kar 2 hoti hai. List mein pehle a push, phir b push, left side se. LPOP b nikalta hai, kyunki b baad mein aaya aur left par hai. Bacha hua a hai. Yeh Redis commands ke naam hain, server ke bina. Java ArrayDeque left push karta hai. Jab aap asli redis-cli chalao, naam wahi rahenge. Yahan output fixed hai.

## 1. String aur list

:::company
name: PhonePe
url: https://www.phonepe.com
hi: PhonePe ki public site https://www.phonepe.com/ UPI payment ka public description deti hai. Is chapter ke numbers lesson values hain, PhonePe ka private data nahi.
en: PhonePe's public site at https://www.phonepe.com/ describes UPI payments a person sends from a phone. The numbers in this chapter are lesson values, not private data from PhonePe.
:::

:::steps
title: String aur list
subtitle: Jaise PhonePe visits aur queue ko alag type rakh kar dikhaye
nodes: Key | Value | Incr
captions: visits | 3 | plus one
pill: ok | focus
step: 1. Key | Key visits hai. | focus: 0
step: 2. Value | Value 3 text ki tarah store ho sakti hai. | focus: 1
step: 3. Incr | Incr use number maan kar ek badhata hai. | focus: 2
:::

### 1.1 String ek value

:::steps
title: String ek value
subtitle: Jaise PhonePe aur String ek value
nodes: Key | Value | Incr
captions: visits | 3 | plus one
pill: ok | focus
step: 1. Key | Key visits hai. | focus: 0
step: 2. Value | Value 3 text ki tarah store ho sakti hai. | focus: 1
step: 3. Incr | Incr use number maan kar ek badhata hai. | focus: 2
:::

Redis string command GET aur SET se chalti hai. INCR tab kaam karti hai jab value integer ho. Visits 3 par INCR 4 karegi. Hamare pehle print mein visits 3 seedha set hai, INCR doosre program mein 2 tak jaati hai. Dono ko mix mat karna. String tab sahi hai jab poori value ek saath chahiye. Andar ke field query nahi hoti. Yeh key-value wala nuksan yahin bhi hai. Session id ki poori value string mein rakh sakte ho. User ke das fields ke liye hash behtar hai.

TTL, time to live, string par lag sakta hai. Key kuch seconds baad mit jaati hai. Session ke liye yeh useful hai. Is program mein TTL nahi hai, kyunki clock test ko hila deta hai, jaise hold wale chapter mein. Jab TTL likho, expiry ko argument do, system clock andar mat padho. Abhi value tab tak rehti hai jab tak process chalta hai. Process khatam, map khatam. Redis disk par bhi rakh sakta hai. Yahan nahi.

### 1.2 List left aur right

:::steps
title: List left aur right
subtitle: Jaise PhonePe aur List left aur right
nodes: Push | Pop | Left
captions: b on left | lpop | a
pill: ok | focus
step: 1. Push | Push b ko left par rakhta hai, a ke baad. | focus: 0
step: 2. Pop | Pop left se b nikalta hai. | focus: 1
step: 3. Left | Left par a bachta hai. | focus: 2
:::

Redis list dono ends se push aur pop karti hai. LPUSH left par daalta hai. LPOP left se nikalta hai. RPUSH aur RPOP right ke liye hain. Hamara deque addFirst se left push karta hai. Pehle a, phir b. Left par b hai. LPOP b deta hai. Peek a dikhata hai. Print incr visits=2, lpop=b, left=a. Yeh queue bhi ho sakti hai aur stack bhi, is baat se ki aap kaun sa end use karte ho. Dono ends same use karo to stack. Ek end push aur doosra pop to queue. Naam bolo.

List ke beech mein index se padhna O of n ho sakta hai, lambi list par. Redis list head aur tail ke liye bani hai, random access ke liye nahi. Agar aap beech ka item roz dhoondhte ho, list galat type hai. Hash ya sorted set socho. Job queue list hai, kyunki aap sirf agla item chahte ho. Beech ki search nahi. Yeh type choose karne ka sawal hai, command ratne ka nahi.

INCR visits ko 2 karta hai. LPOP b nikalta hai aur a bachta hai.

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

**Expected output**

```output
incr visits=2
lpop=b
left=a
```

## 2. Hash aur set

:::company
name: PhonePe
url: https://www.phonepe.com
hi: PhonePe ki public site https://www.phonepe.com/ UPI payment ka public description deti hai. Is chapter ke numbers lesson values hain, PhonePe ka private data nahi.
en: PhonePe's public site at https://www.phonepe.com/ describes UPI payments a person sends from a phone. The numbers in this chapter are lesson values, not private data from PhonePe.
:::

:::steps
title: Hash aur set
subtitle: Jaise PhonePe user fields aur unique tag dikha kar dikhaye
nodes: Key | Field | Get
captions: user | name | Asha
pill: ok | focus
step: 1. Key | Key user hai, jaise ek redis key. | focus: 0
step: 2. Field | Field name aur city andar hain. | focus: 1
step: 3. Get | Get name Asha deta hai, poori value nahi. | focus: 2
:::

### 2.1 Hash chhoti map

:::steps
title: Hash chhoti map
subtitle: Jaise PhonePe aur Hash chhoti map
nodes: Key | Field | Get
captions: user | name | Asha
pill: ok | focus
step: 1. Key | Key user hai, jaise ek redis key. | focus: 0
step: 2. Field | Field name aur city andar hain. | focus: 1
step: 3. Get | Get name Asha deta hai, poori value nahi. | focus: 2
:::

Hash ek key ke neeche kai fields rakhta hai. HGET name sirf Asha laata hai, city ko chhede bina. HSET city badalta hai aur name rehti hai. String mein aap poora JSON replace karte. Hash mein ek field. Yeh tab behtar hai jab fields alag alag update hon. Print hash name=Asha city=Pune yahi dikhata hai. Document se farq: hash fields flat hain, nested array nahi. Menu ki list hash ka kaam nahi. Woh document ya JSON string hai.

Hash ki field ko query across users nahi milti. Matlab saari cities Pune dhundhna har key padhega. Secondary index nahi hai is simple model mein. Agar woh sawal roz ka hai, Redis hash galat primary store hai. Table ya document jiska index city par ho. Hash tab hai jab aap user id jaante ho aur uske fields chahiye. Id na pata ho to hash madad nahi karta.

### 2.2 Set unique

:::steps
title: Set unique
subtitle: Jaise PhonePe aur Set unique
nodes: Add | Again | Size
captions: veg | veg | 1
pill: ok | focus
step: 1. Add | Add veg pehli baar set mein jaata hai. | focus: 0
step: 2. Again | Again wahi veg doosri baar ignore hota hai. | focus: 1
step: 3. Size | Size 1 rehti hai. | focus: 2
:::

Set duplicate nahi rakhta. veg do baar add karo, size 1. Tags, unique visitors, aur processed ids yahan baithte hain. List duplicate rakhti hai. Set nahi. Order ka promise nahi hota simple set mein. Hamara LinkedHashSet print order rakh sakta hai, Redis set order nahi deta. Interview mein order ki guarantee mat de dena. Membership puchho: kya veg hai? Haan ya nahi. Wahi sawal hai.

SADD, SISMEMBER, SREM command naam hain. Intersection do sets ka common nikalta hai. Hamare program mein intersection nahi hai. Idea: veg aur spicy ka common. Jab aapko order chahiye, sorted set lo, set nahi. Jab aapko duplicate history chahiye, list lo. Type galat hone par aap baad mein poora data migrate karte ho. Pehle sawal: unique chahiye ya order ya fields?

## 3. Sorted set

:::company
name: PhonePe
url: https://www.phonepe.com
hi: PhonePe ki public site https://www.phonepe.com/ UPI payment ka public description deti hai. Is chapter ke numbers lesson values hain, PhonePe ka private data nahi.
en: PhonePe's public site at https://www.phonepe.com/ describes UPI payments a person sends from a phone. The numbers in this chapter are lesson values, not private data from PhonePe.
:::

:::steps
title: Sorted set
subtitle: Jaise PhonePe idli ko score 10 ke saath rakh kar dikhaye
nodes: Member | Score | Rank
captions: idli | 10 | by score
pill: ok | focus
step: 1. Member | Member idli hai. | focus: 0
step: 2. Score | Score 10 us member ka number hai. | focus: 1
step: 3. Rank | Rank score ke hisaab se nikalta hai, insert order se nahi. | focus: 2
:::

### 3.1 Score order deta hai

:::steps
title: Score order deta hai
subtitle: Jaise PhonePe aur Score order deta hai
nodes: Member | Score | Rank
captions: idli | 10 | by score
pill: ok | focus
step: 1. Member | Member idli hai. | focus: 0
step: 2. Score | Score 10 us member ka number hai. | focus: 1
step: 3. Rank | Rank score ke hisaab se nikalta hai, insert order se nahi. | focus: 2
:::

Zset member ko ek score se rakhta hai. ZADD idli 10. Same member dobara naye score par update hota hai, doosri copy nahi. Leaderboard, delay queue by time, aur top items yahan baithte hain. Print zset idli score=10 ek member dikhata hai. Do members hote to chhota score pehle ya bada, jaise aap ZRANGE poochho. Hamne range nahi chalayi. Naam itna hai ki set unique hai bina order ke, zset unique hai score ke order ke saath.

Score ko time maan sakte ho, milliseconds. Chhota score pehle fire hoga. Yeh delay ka idea hai. Clock yahan nahi hai, score 10 fixed hai. Random score mat do, test hil jaayega. Jab do members same score hon, Redis lexicographic order de sakta hai. Hamare paas ek member hai, tie nahi. Tie ki guarantee tab padho jab do scores barabar hon. Abhi ek line kaafi hai.

### 3.2 Paanch types ek print

:::steps
title: Paanch types ek print
subtitle: Jaise PhonePe aur Paanch types ek print
nodes: String | List | Hash
captions: visits | queue | user
pill: ok | focus
step: 1. String | String visits 3 hai. | focus: 0
step: 2. List | List queue order-9 hai. | focus: 1
step: 3. Hash | Hash name aur city ek saath dikhte hain. | focus: 2
:::

RedisTypesDemo paanch lines print karta hai. Set size 1 isliye hai ki veg do baar add hua. Zset ki line score dikhati hai. Yeh paanch Redis ke common types hain. Streams aur bitmap bhi hain, is chapter mein nahi. Unhe tab lo jab sawal events ki ordered log ya bits ka ho. Abhi paanch kaafi hain ek interview ke liye. Galat type choose karna baad mein migration hai. Pehle sawal likho, phir type.

Key ka prefix type bata sakta hai, jaise user:7 hash ke liye aur queue:orders list ke liye. Yeh convention hai, Redis force nahi karta. Galat command, jaise list par GET, error degi. Type ko key ke naam se yaad rakho taaki team mix na kare. Hamare print mein prefix simple hai. Production mein team ek page par prefixes likhti hai. Woh page yahan nahi hai.

Paanch types print hote hain. Set size 1 hai kyunki veg do baar aaya.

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

**Expected output**

```output
string visits=3
list queue=order-9
hash name=Asha city=Pune
set size=1
zset idli score=10
```

## 4. Server nahi hai

:::company
name: PhonePe
url: https://www.phonepe.com
hi: PhonePe ki public site https://www.phonepe.com/ UPI payment ka public description deti hai. Is chapter ke numbers lesson values hain, PhonePe ka private data nahi.
en: PhonePe's public site at https://www.phonepe.com/ describes UPI payments a person sends from a phone. The numbers in this chapter are lesson values, not private data from PhonePe.
:::

:::steps
title: Server nahi hai
subtitle: Jaise PhonePe collections ko Redis mat keh kar chalana dikhaye
nodes: Map | Port | Name
captions: java | closed | commands
pill: ok | focus
step: 1. Map | Map Java ki hai. | focus: 0
step: 2. Port | Port Redis ka nahi khula. | focus: 1
step: 3. Name | Name commands wahi hain jo cli use karti hai. | focus: 2
:::

### 4.1 Concept model

:::steps
title: Concept model
subtitle: Jaise PhonePe aur Concept model
nodes: Map | Port | Name
captions: java | closed | commands
pill: ok | focus
step: 1. Map | Map Java ki hai. | focus: 0
step: 2. Port | Port Redis ka nahi khula. | focus: 1
step: 3. Name | Name commands wahi hain jo cli use karti hai. | focus: 2
:::

Comment concept-model hai. Page yeh nahi kahegi ki redis-server chala. Aap types pehchan rahe ho. Jab aap local Redis chalao, INCR aur LPUSH wahi kaam karenge jo yahan numbers dikhate hain, agar aap wahi order do. Persistence, cluster, aur password is file mein nahi hain. Unhe tab padho jab data process ke baad bhi chahiye. Abhi process ke andar ka map hai.

Memory khatam hone par Redis keys nikaal sakta hai, maxmemory policy se. Woh LRU jaisa ho sakta hai. Hamne capacity nahi lagayi. Types ka chapter eviction ka chapter nahi hai. LRU pehle aa chuka hai, apni cache mein. Redis ki policy alag setting hai. Dono ko ek number mat bana dena. Yahan koi eviction print nahi hai.

### 4.2 Agla pattern hai

:::steps
title: Agla pattern hai
subtitle: Jaise PhonePe aur Agla pattern hai
nodes: Aside | Lock | Limit
captions: miss fill | seat | two
pill: ok | focus
step: 1. Aside | Aside cache miss par store se bharta hai. | focus: 0
step: 2. Lock | Lock ek seat ko ek owner deta hai. | focus: 1
step: 3. Limit | Limit do allows ke baad rokta hai. | focus: 2
:::

Types ke baad pattern aate hain. Cache-aside, lock, aur rate limit agle chapter mein code honge, phir bhi bina Redis server ke. Wahan menu:1 pehli baar miss hoga aur doosri baar hit. Seat lock doosri request ko busy bolega. Rate 2 ke baad limited. Types yahan band hote hain. String, list, hash, set, zset. INCR 2. LPOP b.

Interview mein type choose karte waqt ek galat example bhi bolo. Beech ki search list par nahi. Unique order set par nahi, zset par. Fields hash par, poora JSON string par. Yeh teen mana karna aapko strong banata hai. PhonePe jaisa system in types ko alag keys par rakh sakta hai. Hum unki key list nahi likh rahe.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: A Redis string is one value. INCR adds one when it is an integer. | Redis string ek value hai. INCR ek badhata hai jab woh integer ho.
line: LPUSH on the left, then LPOP, returns the latest push. | Left par LPUSH, phir LPOP, latest push lautata hai.
line: A hash updates one field. A string replaces the whole value. | Hash ek field update karta hai. String poori value badalta hai.
line: A set ignores the second veg. The size stays one. | Set doosra veg ignore karta hai. Size ek rehti hai.
line: A sorted set keeps idli with score ten. | Sorted set idli ko score das ke saath rakhta hai.
line: These collections are a concept model. Redis is not running. | Yeh collections concept-model hain. Redis nahi chal raha.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. String aur list.** Redis string command GET aur SET se chalti hai. INCR tab kaam karti hai jab value integer ho. Visits 3 par INCR 4 karegi. Hamare pehle print mein visits 3 seedha set hai, INCR doosre program mein 2 tak jaati hai. Dono ko mix mat karna. String tab sahi hai jab poori value ek saath chahiye. Andar ke field query nahi hoti. Yeh key-value wala nuksan yahin bhi hai. Session id ki poori value string mein rakh sakte ho. User ke das fields ke liye hash behtar hai.
- **2. Hash aur set.** Hash ek key ke neeche kai fields rakhta hai. HGET name sirf Asha laata hai, city ko chhede bina. HSET city badalta hai aur name rehti hai. String mein aap poora JSON replace karte. Hash mein ek field. Yeh tab behtar hai jab fields alag alag update hon. Print hash name=Asha city=Pune yahi dikhata hai. Document se farq: hash fields flat hain, nested array nahi. Menu ki list hash ka kaam nahi. Woh document ya JSON string hai.
- **3. Sorted set.** Zset member ko ek score se rakhta hai. ZADD idli 10. Same member dobara naye score par update hota hai, doosri copy nahi. Leaderboard, delay queue by time, aur top items yahan baithte hain. Print zset idli score=10 ek member dikhata hai. Do members hote to chhota score pehle ya bada, jaise aap ZRANGE poochho. Hamne range nahi chalayi. Naam itna hai ki set unique hai bina order ke, zset unique hai score ke order ke saath.
- **4. Server nahi hai.** Comment concept-model hai. Page yeh nahi kahegi ki redis-server chala. Aap types pehchan rahe ho. Jab aap local Redis chalao, INCR aur LPUSH wahi kaam karenge jo yahan numbers dikhate hain, agar aap wahi order do. Persistence, cluster, aur password is file mein nahi hain. Unhe tab padho jab data process ke baad bhi chahiye. Abhi process ke andar ka map hai.

## Practice Questions

1. veg do baar add karne par set size kya hai?

:::answer
**Jawab:** 1. Set duplicate nahi rakhta.

1. List duplicate rakhti.
2. Set membership ka sawal hai.
3. Order ki guarantee simple set par mat do.

**Edges:** Order chahiye to zset.
:::

2. LPUSH a phir b ke baad LPOP kya deta hai?

:::answer
**Jawab:** b. Left par b hai. a bachta hai.

1. addFirst left push hai.
2. Dono ends same hon to stack.
3. Queue ke liye push aur pop alag ends.

**Edges:** Beech ki search lambi list par mehngi hai.
:::

3. Hash string se behtar kab hai?

:::answer
**Jawab:** Jab fields alag update hon. HSET city name ko nahi mitaata.

1. String poora JSON replace karti hai.
2. Hash flat fields hai, nested menu nahi.
3. City across users hash nahi dhoondhta.

**Edges:** Id pata ho tab hash.
:::

4. INCR visits do baar par kya hai?

:::answer
**Jawab:** 2. Shuru 0 thi.

1. Value integer honi chahiye.
2. Pehle print mein visits 3 seedha set hai.
3. Dono numbers alag examples hain.

**Edges:** TTL is program mein nahi, clock ki wajah se.
:::

5. Zset set se alag kaise hai?

:::answer
**Jawab:** Dono unique hain. Zset score se order deta hai. Set order nahi deta.

1. idli score 10 hai.
2. Same member naya score, nayi copy nahi.
3. Leaderboard yahan baithta hai.

**Edges:** Random score mat do.
:::

6. Yeh redis-server kyun nahi hai?

:::answer
**Jawab:** Java collections hain. Port nahi khula. Comment concept-model hai.

1. Commands ke naam wahi hain.
2. Persistence is file mein nahi.
3. Eviction yahan print nahi hoti.

**Edges:** Key prefix convention hai, force nahi.
:::

## Assignment

Concept-model likho: string visits INCR do baar, list mein LPUSH a phir b aur LPOP, hash user name Asha city Pune, set mein veg do baar aur size 1, zset idli score 10. Output wahi rakho jo chapter ke programs ka hai. Comment mein likho list par beech ki search kyun galat hai. Socket mat kholo.

## Q&A

:::qa
Redis ke paanch types kab choose karte hain?
---
String poori value ke liye. List head aur tail ke liye, queue ya stack. Hash fields ke liye jab id pata ho. Set unique membership ke liye. Zset unique plus score order ke liye.

Beech ki search list par mat rakho. Order set par mat maango. Nested menu hash par mat rakho. Galat type baad mein migration hai. Pehle sawal, phir type.
:::

:::qa
LPUSH aur LPOP ka order kya hai?
---
Pehle a left par, phir b left par a ke upar. LPOP b nikalta hai. a bachta hai. Dono ends same hon to stack. Alag ends queue.

Lambi list ke beech ka index mehnga ho sakta hai. Job queue theek hai kyunki aap sirf agla item chahte ho. Random access ke liye list mat chuno.
:::

:::qa
Hash aur document mein farq kya hai?
---
Hash flat fields hai. Ek field update poori value nahi mitaata. Document nested array rakh sakta hai, jaise menu. Menu hash ka kaam nahi.

Hash across users city nahi dhoondhta. Id pata ho tab use karo. Roz ki city query ho to index wala store lo.
:::

:::qa
Set aur zset dono unique hain to farq kya hai?
---
Set sirf membership deta hai, order nahi. Zset score rakhta hai aur usi se rank nikalta hai. Same member naya score hai, doosri copy nahi.

Leaderboard zset hai. Tags set hain. Redis set print order promise nahi karta, chahe Java LinkedHashSet kare. Guarantee mat badal dena.
:::

:::qa
INCR aur TTL ko ek example mein kyun nahi milaya?
---
INCR number badhata hai, clock ke bina. TTL system clock maangta hai aur test ko hila deta hai. Isliye TTL sirf words mein hai.

Jab TTL likho, expiry argument do. Andar clock mat padho. Visits 2 wala program clock se free hai. Visits 3 seedha set alag example hai.
:::

:::qa
Yeh Redis server kyun nahi hai?
---
Java map, list, aur set hain. Port nahi khula. Comment concept-model hai. Commands ke naam cli jaisa hai, process Redis nahi.

Persistence aur cluster is file mein nahi. Eviction bhi nahi. LRU alag chapter tha. Types yahan khatam. Agla chapter cache-aside, lock, aur rate limit hai.
:::

