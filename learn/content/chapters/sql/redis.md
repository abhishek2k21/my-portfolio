---
title: Redis
slug: redis
section: sql
description: Cache, key-value types, TTL, eviction, RDB, AOF, aur cache-aside.
tags: [sql, redis, cache, ttl, eviction]
---

## Introduction

Cache ek tez copy hai. Woh RAM mein rehti hai. RAM (random access memory) process ki tez memory hai, database ki disk nahi. Read disk se nahi, memory se ho sakti hai, isliye tez hoti hai. Copy galat ho sakti hai, kyunki database badal chuka ho aur cache purani value pakde ho. Copy khali bhi ho sakti hai, kyunki key kabhi store hi na hui ho, expire ho gayi ho, ya restart ne memory khali kar di ho. Galat ko stale kehte hain. Khali read ko miss kehte hain. Sahi maujood value ko hit kehte hain.

Redis ek in-memory data structure store hai. Log ise cache ki tarah use karte hain. Key-value ka matlab hai ek naam (key) aur uske neeche rakha data (value). `menu:1` ek key hai. Colon folder nahi hai. Yeh naam rakhne ki aadat hai. `dosa` us key ki string value hai.

Is chapter ke numbers lesson numbers hain. Yeh kisi company ka private count nahi hai. `SET menu:1 dosa` ke baad `GET` dosa deta hai. `INCR views` pehle 1, phir 2. `EXPIRE menu:1 30` key ko 30 second ka jeewan deta hai. Missing key ka `TTL` `-2` hota hai. `HSET user:1 city Delhi` field city ko Delhi karta hai. Java yahi numbers print karta hai. Yeh Redis server nahi hai. Is environment mein build ke liye Redis server zaroori nahi. Shell illustrative hai, yahan execute nahi hui. Jo build check karta hai woh Java ka output hai.

Is chapter mein paanch sawal hain. Cache RAM mein kyun hai, aur woh galat ya khali kyun ho sakti hai? String, list, hash, set, aur sorted set par `GET`, `SET`, `INCR`, `EXPIRE`, `TTL`, `LPUSH`, `HSET`, `SADD`, `ZADD` kya karte hain? `TTL` `-1` aur `-2` ka matlab kya hai, aur memory full hone par kaun si eviction policy kaun si key hataati hai? RDB aur AOF crash ke baad alag kyun hain? Cache-aside, stampede, aur invalidation mein app khud kya karta hai?

## 1. Why a cache is a key-value store

:::company
name: Swiggy
hi: Swiggy yeh khule mein karta hai: customer khana order karta hai, restaurant accept karta hai, aur delivery partner wahi order le jaata hai. Diagram yahi dikhata hai: dish ka naam ek chhoti key par memory mein rakhe.
en: Swiggy stores a dish name under a short key in memory. In public, a customer places a food order, the restaurant accepts it, and a delivery partner carries that order.
:::

:::steps
title: Tez copy
subtitle: Jaise Swiggy menu:1 par dosa rakhe
nodes: app | cache | database
captions: read | RAM | source
pill: ok | khali ho sakta
step: 1. Key | menu:1 value ka naam hai | focus: 0
step: 2. Hit ya miss | RAM galat ya khali ho sakti hai | focus: 1
step: 3. Database | Asal source disk par rehta hai | focus: 2
:::

### 1.1 RAM, key, and value

:::steps
title: RAM, key, and value
subtitle: Jaise RAM, key, and value ko chhote example se trace karo
nodes: menu:1 | dosa | SET | RAM
captions: shuru | check | result | edge
pill: ok | trace
step: 1. menu:1 | App ko dish ka naam chahiye. | focus: 0
step: 2. dosa | Database disk par source of truth hai. | focus: 1
step: 3. SET | Source of truth woh store hai jise aap tab maante ho jab cache galat ho ya khali ho. | focus: 2
step: 4. RAM | Har read disk par jaaye to dheemi hoti hai. | focus: 3
:::

App ko dish ka naam chahiye. Database disk par source of truth hai. Source of truth woh store hai jise aap tab maante ho jab cache galat ho ya khali ho. Har read disk par jaaye to dheemi hoti hai. Cache wahi naam RAM mein rakh deti hai. Key `menu:1` hai. Value `dosa` hai. Agli read cache se `dosa` le sakti hai, jab tak copy sahi ho.

Key-value store mein key unique naam hai. Doosri `SET` usi key par purani value hata kar nayi value rakhti hai. Value kai shapes mein ho sakti hai. Redis paanch common types rakhta hai: string, list, hash, set, aur sorted set. String text ya counter hai. List ordered sequence hai. Hash ek key ke andar chhote fields ka map hai. Set unique members ka group hai, order ka wada nahi. Sorted set members ko numeric score ke saath rakhta hai, score se order banta hai. Agle section in par commands kholta hai.

### 1.2 Empty and wrong

Edge case: pehli read par key cache mein nahi hoti. Yeh miss hai. Miss error nahi hota. App database se padhti hai. Agar database mein bhi row nahi, to app andaza laga kar value `SET` na kare. Hamare lesson database mein Delhi hai, isliye baad wala program Delhi store karta hai. Andaza yahan allowed nahi.

Edge case: database ki city Delhi se Pune ho jaaye, aur cache ab bhi Delhi rakhe. Read hit hai, lekin value galat hai. Hit ka matlab sirf "key maujood hai", "value sach hai" nahi. Isliye cache kabhi source of truth nahi banti. TTL baad mein is copy ko hata sakta hai. Sirf TTL ka intezaar karna plan nahi hai. Woh baat invalidation section mein hai.

Edge case: Redis restart ho aur persistence band ho, to RAM khali ho sakti hai. Har read miss ban jaati hai. Database ab bhi sach rakhta hai. Cache khali hona data loss tab hai jab aapne cache ko hi asal register maan liya ho.

## 2. Data types and commands

:::company
name: Netflix
hi: Netflix yeh khule mein karta hai: viewer play dabata hai aur woh title stream hona shuru hota hai. Diagram yahi dikhata hai: views ko INCR se badhaye aur key par EXPIRE laga de.
en: Netflix raises a view count with INCR and put an EXPIRE on the key. In public, a viewer presses play and that title starts streaming.
:::

:::steps
title: Paanch types
subtitle: Jaise Netflix views ko INCR se badhaye
nodes: string | hash | TTL
captions: dosa | Delhi | -2
pill: ok | dosa
step: 1. SET aur GET | menu:1 dosa deta hai | focus: 0
step: 2. INCR | views 1, phir 2 | focus: 1
step: 3. HSET | user:1 city Delhi | focus: 2
:::

### 2.1 String, list, hash, set, sorted set

:::steps
title: String, list, hash, set, sorted set
subtitle: Jaise String, list, hash, set, sorted set ko chhote example se trace karo
nodes: SET menu:1 dosa | GET menu:1 | GET | INCR views
captions: shuru | check | result | edge
pill: ok | trace
step: 1. SET menu:1 dosa | String par value likhta hai. | focus: 0
step: 2. GET menu:1 | missing key par CLI mein nil dikhata hai, yaani khali. | focus: 1
step: 3. GET | App us khali read ko miss maane, city ka naam "nil" na samjhe. | focus: 2
step: 4. INCR views | counter mein 1 jodta hai. | focus: 3
:::

String par `SET menu:1 dosa` value likhta hai. `GET menu:1` dosa lautata hai. `GET` missing key par CLI mein nil dikhata hai, yaani khali. App us khali read ko miss maane, city ka naam "nil" na samjhe.

`INCR views` counter mein 1 jodta hai. Key missing ho to Redis use 0 maan kar 1 karta hai. Doosri `INCR` 2 karti hai. Java `incr|2` print karta hai, yaani do increments ke baad ki value. Shell dono kadam dikhati hai: pehle 1, phir 2.

`EXPIRE menu:1 30` us key ko 30 second ka jeewan deta hai. `TTL` bache hue seconds batata hai. `-1` ka matlab key maujood hai aur expiry nahi hai. `-2` ka matlab key missing hai. Java missing case print karta hai: `ttl-missing|-2`. Woh `-1` print nahi karta, lekin `-1` aapko yaad rakhna hai.

List par `LPUSH recent dosa` dosa ko list ke head (left) par daalta hai. Doosri `LPUSH` naya item aage rakhati hai. List duplicate allow karti hai. Set nahi karti.

Hash par `HSET user:1 city Delhi` key `user:1` ke andar field `city` ko Delhi karta hai. `HGET user:1 city` Delhi deta hai. Pehli `HSET` naye field par 1 return karti hai. Usi field ki doosri `HSET` 0 return karti hai, kyunki field pehle se tha, naya add nahi hua.

Set par `SADD tags veg` member `veg` add karta hai. Doosri `SADD tags veg` doosri copy nahi banati. Set unique rehta hai.

Sorted set par `ZADD price 80 dosa` member dosa ko score 80 deta hai. `ZADD price 90 dosa` score update karta hai. Doosra dosa insert nahi hota.

| TTL | Matlab |
| --- | --- |
| -1 | key hai, expiry nahi |
| -2 | key missing hai |
| 30 ya usse kam | EXPIRE menu:1 30 ke baad bache seconds |

### 2.2 The shell, the model, and type edges

Agli shell in commands ko lesson numbers ke saath dikhati hai. Java neeche wahi numbers print karta hai.

Illustrative. This shell was not executed by the site build. The Java program below prints the same lesson numbers.

```text
SET menu:1 dosa
GET menu:1 -> dosa
INCR views -> 1
INCR views -> 2
EXPIRE menu:1 30
TTL missing-key -> -2
HSET user:1 city Delhi
HGET user:1 city -> Delhi
```

`TypesTtl` string `dosa`, do increments ke baad `2`, hash city `Delhi`, missing TTL `-2`, aur ek policy naam `allkeys-lru` print karta hai. Yeh Redis server nahi hai. Aath eviction policies agle section mein hain. Program unmein se ek naam print karta hai, poori list nahi. Is environment mein build ke liye Redis server zaroori nahi. Shell yahan execute nahi hui. Build Java ka output check karta hai.

```java TypesTtl.java run
public class TypesTtl {
    public static void main(String[] args) {
        // concept-model
        // Model of a string, a counter, a hash, a missing-key TTL, and one eviction policy. This is not a Redis server.
        String menu = "dosa";
        int views = 0;
        views = views + 1;
        views = views + 1;
        String city = "Delhi";
        int ttlMissing = -2;
        String policy = "allkeys-lru";
        System.out.println("string|" + menu);
        System.out.println("incr|" + views);
        System.out.println("hash|" + city);
        System.out.println("ttl-missing|" + ttlMissing);
        System.out.println("evict|" + policy);
    }
}
```

**Expected output**

```output
string|dosa
incr|2
hash|Delhi
ttl-missing|-2
evict|allkeys-lru
```

Edge case: `INCR` string `dosa` par fail hota hai, kyunki dosa integer nahi hai. Isliye counter alag key `views` hai, `menu:1` nahi. Edge case: `GET` hash ya list par wrong-type error hai. Jo type hai, wahi command use karo. `HGET` hash ke liye hai. Edge case: `SET` type bhi replace kar deta hai. Hash key par `SET` use string bana deta hai, purane fields gayab. Edge case: `EXPIRE` missing key par 0 return karta hai aur key create nahi karta. `TTL` phir bhi `-2` rehta hai. `EXPIRE` ke turant baad maujood key ka `TTL` 30 ya usse kam hota hai, aur neeche girta hai. Hum live countdown print nahi karte, kyunki shell execute nahi hui.

Edge case: hash key maujood ho sakti hai jab field missing ho. `HGET` us field par khali aata hai. Key ka `TTL` poori key ka hai, ek field ka nahi.

## 3. TTL and eviction

:::company
name: IRCTC
hi: IRCTC yeh khule mein karta hai: passenger train book karta hai aur site us booking ka PNR dikhati hai. Diagram yahi dikhata hai: mory bharne par ek eviction policy se keys hata hai.
en: IRCTC drops keys with an eviction policy when memory is full. In public, a passenger books a train and the site shows that booking's PNR.
:::

:::steps
title: Memory full
subtitle: Jaise IRCTC memory full hone par key chune
nodes: LRU | LFU | volatile
captions: purani use | kam use | TTL wali
pill: warn | aath policies
step: 1. -1 aur -2 | expiry nahi, ya key missing | focus: 0
step: 2. allkeys-lru | koi bhi key, sabse der se chhui | focus: 1
step: 3. volatile | sirf jinke paas TTL hai | focus: 2
:::

### 3.1 Eight policies

:::steps
title: Eight policies
subtitle: Jaise Eight policies ko chhote example se trace karo
nodes: noeviction | allkeys-lru | allkeys-lfu | volatile-lru
captions: shuru | check | result | edge
pill: ok | trace
step: 1. noeviction | Jab memory full ho, Redis ek eviction policy lagata hai. | focus: 0
step: 2. allkeys-lru | Eviction ka matlab hai jagah banane ke liye keys hataana. | focus: 1
step: 3. allkeys-lfu | Operator memory ki limit set karta hai. | focus: 2
step: 4. volatile-lru | Hum koi company ka byte number nahi de rahe. | focus: 3
:::

Jab memory full ho, Redis ek eviction policy lagata hai. Eviction ka matlab hai jagah banane ke liye keys hataana. Operator memory ki limit set karta hai. Hum koi company ka byte number nahi de rahe. Policy ke naam yeh hain: `noeviction`, `allkeys-lru`, `allkeys-lfu`, `volatile-lru`, `volatile-lfu`, `allkeys-random`, `volatile-random`, aur `volatile-ttl`.

LRU (least recently used) ka matlab hai jis key ko sabse lambe samay se read ya write nahi kiya gaya. LFU (least frequently used) ka matlab hai jis key ko sabse kam baar chhua gaya. Volatile ka matlab hai sirf woh keys jin par TTL hai. Jis key ka TTL `-1` hai, us par expiry nahi, isliye volatile policy use nahi chunti.

`noeviction` key delete nahi karti. Jo write aur memory maangta hai, woh fail hota hai. Pehle se maujood keys ki read chalti rehti hai. `allkeys-lru` kisi bhi key ko hata sakti hai, TTL ho ya na ho, aur sample mein sabse der se chhui key chunti hai. `allkeys-lfu` wahi pool hai, lekin sabse kam baar chhui key chunti hai. `volatile-lru` aur `volatile-lfu` sirf TTL wali keys dekhte hain. `allkeys-random` sab keys mein se random key hataati hai. `volatile-random` TTL wali keys mein se random key hataati hai. `volatile-ttl` TTL wali keys mein se woh key hataati hai jiska bacha hua time sabse chhota ho.

| Policy | Pool | Choice |
| --- | --- | --- |
| noeviction | none | write fail |
| allkeys-lru | every key | least recently used |
| allkeys-lfu | every key | least frequently used |
| volatile-lru | keys with a TTL | least recently used |
| volatile-lfu | keys with a TTL | least frequently used |
| allkeys-random | every key | random |
| volatile-random | keys with a TTL | random |
| volatile-ttl | keys with a TTL | shortest time left |

Java ki aakhri line `evict|allkeys-lru` hai. Yeh is list ka ek naam hai. Poori list yahin hai.

### 3.2 What the choice gets wrong

Key A ko kal 100 baar chhua, aaj nahi. Key B ko aaj ek baar chhua. LRU A ko pehle hataata hai, kyunki A kam recent hai. LFU B ko pehle hataata hai, kyunki B kam frequent hai. Dono policies alag victim chunti hain. Naam milte-julte hain, matlab alag hai.

Edge case: Redis har key ki perfect clock nahi rakhta. Woh sample leta hai. Victim sample ki sabse kam used key hai, poori database ki perfect sort nahi. Nayi key bhi unlucky ho sakti hai. Policy idea ke liye chuno: recent, frequent, random, ya jaldi expire. Perfect global order expect mat karo.

Edge case: policy `volatile-lru`, `volatile-lfu`, `volatile-random`, ya `volatile-ttl` ho, aur kisi key par TTL na ho, to Redis hata nahi sakta. Write fail hota hai, `noeviction` jaisa. `allkeys-lru` aisi key bhi hata sakta hai jiska TTL `-1` hai. Woh key aapko ab bhi chahiye ho sakti hai. Volatile policies use nahi chhuengi.

Edge case: `EXPIRE` ke baad key mar jaaye to `GET` khali hai aur `TTL` `-2` hai, chahe database ki row ab bhi ho. Isliye TTL akela invalidation plan nahi hai. Woh backstop hai.

## 4. Persistence: RDB and AOF

:::company
name: Uber
hi: Uber yeh khule mein karta hai: rider trip maangta hai aur paas ka driver accept karta hai. Diagram yahi dikhata hai: cache ka snapshot ya write log rakhe, aur database ko source of truth maane.
en: Uber keeps a cache snapshot or a write log, and still treat the database as the source of truth. In public, a rider requests a trip and a nearby driver accepts it.
:::

:::steps
title: Snapshot ya log
subtitle: Jaise Uber snapshot aur write log alag rakhe
nodes: RDB | AOF | restart
captions: snapshot | write log | replay ya gap
pill: warn | crash gap
step: 1. RDB | Ek point-in-time snapshot | focus: 0
step: 2. AOF | Writes ka log | focus: 1
step: 3. Sirf cache | Restart par cache khali ho sakta hai | focus: 2
:::

### 4.1 Two ways to survive a restart

:::steps
title: Two ways to survive a restart
subtitle: Jaise Two ways to survive a restart ko chhote example se trace karo
nodes: Two | ways | survive | restart
captions: shuru | check | result | edge
pill: ok | trace
step: 1. Two | Persistence ka matlab hai data disk par likhna taaki restart use phir load kar sake. | focus: 0
step: 2. ways | RDB ek point-in-time snapshot hai. | focus: 1
step: 3. survive | Redis us pal ka compact dump likhta hai. | focus: 2
step: 4. restart | AOF (append-only file) writes ka log hai. | focus: 3
:::

Persistence ka matlab hai data disk par likhna taaki restart use phir load kar sake. Redis ke do modes hain. RDB ek point-in-time snapshot hai. Redis us pal ka compact dump likhta hai. AOF (append-only file) writes ka log hai. Restart par Redis log ko replay karta hai.

Dono ek saath chal sakte hain. Cache dono band bhi kar sakti hai. Band persistence ka matlab restart par khali cache hai, aur har read miss hai. Yeh tab theek hai jab database source of truth ho. Cache ko ledger mat banao.

RDB chhota hota hai aur load tez hota hai. AOF kam data kho sakti hai, aur disk aur replay par kharcha zyada hota hai. Dono mein se koi bhi tested backup ki jagah nahi. Jo snapshot aapne kabhi restore karke nahi dekha, woh recovery plan nahi hai.

### 4.2 The gap after a crash

Edge case: RDB snapshot ke baad aur crash se pehle ki writes restart par missing hoti hain. Snapshot us pal ka sach hai, uske baad ka nahi.

Edge case: AOF tabhi poori hai jab writes disk par flush ho chuki hon. Jab flush ek second mein ek baar ho, crash un writes ko kho sakta hai jo abhi flush nahi hui, aksar us aakhri second ke aas-paas. File badhti hai. Redis use chhote roop mein rewrite kar sakta hai. Rewrite ka matlab purani log ko chhota karna hai, database ko source of truth se hatana nahi.

Edge case: write-behind, jo agle section mein sirf naam se hai, crash se pehle database tak pahuncha hi nahi. RDB ya AOF cache process ko bacha sakte hain. Woh us baad wali database write ki jagah nahi le sakte jo abhi hui hi nahi.

## 5. Cache-aside, stampede, and invalidation

:::company
name: Google Maps
hi: Google Maps yeh khule mein karta hai: koi jagah search karta hai aur map route dikhata hai. Diagram yahi dikhata hai: hle cache padhe aur miss par database se city laaye.
en: Google Maps reads the cache first and load the city from the database on a miss. In public, a person searches a place and the map draws a route.
:::

:::steps
title: Pehle cache
subtitle: Jaise Google Maps pehle cache dekhe, phir database
nodes: miss | database | hit
captions: khali | Delhi | store
pill: bad | herd
step: 1. Miss | Pehli read Delhi laati hai | focus: 0
step: 2. Set | Cache Delhi store karta hai | focus: 1
step: 3. Lock | Teen waiters, ek rebuild | focus: 2
:::

### 5.1 The picture and the two reads

![Cache-aside: the app checks the cache, then the database on a miss](../../../assets/linkedin/redis-cache-aside.png)

Yeh picture cache-aside hai. App pehle cache check karti hai. Miss par database padhti hai, phir cache mein likhti hai. Hit par database ko nahi chhedti.

`CacheAside` yahi model hai, Redis server nahi. Pehli read par cache null hai, isliye `miss` print hota hai. Fake database mein Delhi hai, isliye `Delhi` print hota hai. Phir cache mein store hota hai: `set`, phir stored value `Delhi`. Doosri read hit hai, kyunki cache ab null nahi. `hit` aur phir `Delhi`. Yeh do network calls nahi hain. Ek program do reads model karta hai.

Stampede ka matlab hai kai misses ek saath usi key ko rebuild karein. Model mein teen waiters hain. Lock pehle waiter par lagta hai, `rebuilds` 1 hota hai, baaki do lock dekh kar rebuild nahi karte. Print `stampede` phir `1` hai. Bina lock ke wahi loop teen baar badhta aur 3 print karta. Hum 1 isliye print karte hain kyunki lock held hai.

```java CacheAside.java run
public class CacheAside {
    public static void main(String[] args) {
        // concept-model
        // Model of cache-aside with plain flags and ints, not a Redis server. First read misses, loads Delhi from the fake database, and stores it. Second read hits. A lock lets only one of three waiters rebuild.
        String cache = null;
        String database = "Delhi";
        boolean filled = cache != null;
        if (!filled) {
            System.out.println("miss");
            String loaded = database;
            System.out.println(loaded);
            cache = loaded;
            System.out.println("set");
            System.out.println(cache);
        }
        filled = cache != null;
        if (filled) {
            System.out.println("hit");
            System.out.println(cache);
        }
        boolean lockHeld = false;
        int rebuilds = 0;
        int waiters = 3;
        for (int i = 0; i < waiters; i++) {
            if (!lockHeld) {
                lockHeld = true;
                rebuilds = rebuilds + 1;
            }
        }
        System.out.println("stampede");
        System.out.println(rebuilds);
    }
}
```

**Expected output**

```output
miss
Delhi
set
Delhi
hit
Delhi
stampede
1
```

Edge case: database read ke baad aur cache write se pehle process mar jaaye, to agli read phir miss hai. Yeh dheema hai, aur safe hai, kyunki database ko jhoothi value nahi di gayi. Ulta order khatarnaak hai: cache mein woh value likhna jo database ne reject kar di.

### 5.2 Stampede, invalidation, and the other two names

![Cache-aside: miss pe database, phir cache](../../../assets/linkedin/redis-cache-aside.png)


Cache stampede (thundering herd) tab hota hai jab popular key expire ho aur kai requests ek saath miss hon, aur har request wahi database query chalaaye. Teen mitigations hain. Pehli: lock ya single flight. Ek request rebuild kare, baaki wait karein ya wahi result use karein. Java ka `1` yahi hai. Doosri: early expiry with jitter. Agar jeewan 30 second hai, to 30 se thodi der pehle refresh karo, aur ek-do second ka random offset jod do, taaki kai keys ek hi second par na maren. Jitter wahi random offset hai. Teesri: har request ko rebuild mat karne do. Rebuild pehle se chal rahi ho to baaki database par na jaayein.

Edge case: lock pakadne wala mar jaaye aur lock ka TTL na ho, to baaki hamesha wait karte hain. Lock par bhi expiry rakho.

Invalidation ka matlab hai database ki row badle to cache ki key delete karo ya nayi value se overwrite karo. City database mein Pune ho jaaye aur cache Delhi rakhe, to readers stale Delhi paate rahenge jab tak koi key hataaye na. TTL use baad mein hata dega. Woh backstop hai, akela plan nahi.

Pehle database likho, phir cache key delete karo. Edge case: ek reader purana Delhi pehle hi load kar chuka ho, aap delete kar do, phir woh reader `SET` se Delhi wapas likh de. Galat Delhi laut sakta hai. Chhota TTL us galat copy ki umar ko seema mein rakhta hai. Delete is race ko naamumkin nahi banata.

Write-through aur write-behind sirf naam se. Write-through mein app cache aur database dono likhti hai, phir caller ko jawab deti hai. Write-behind mein app cache likhti hai aur jawab de deti hai. Database write baad mein hoti hai. Us baad wali write se pehle crash ho to naya value kho sakta hai. Inhe yahan build nahi karna.

> Yaad rakho: cache galat ya khali ho sakti hai. `TTL` `-1` no expiry hai, `-2` missing key hai. `allkeys-lru` aath policies mein se ek hai. RDB snapshot hai, AOF write log hai. Picture cache-aside hai. Stampede par lock teen waiters ko 1 rebuild tak laata hai. TTL invalidation ka backstop hai, akela plan nahi.

## Summary

- **1. Why a cache is a key-value store.** Source of truth woh store hai jise aap tab maante ho jab cache galat ho ya khali ho.
- **2. Data types and commands.** String par `SET menu:1 dosa` value likhta hai.
- **3. TTL and eviction.** Jab memory full ho, Redis ek eviction policy lagata hai.
- **4. Persistence: RDB and AOF.** Persistence ka matlab hai data disk par likhna taaki restart use phir load kar sake.
- **5. Cache-aside, stampede, and invalidation.** ![Cache-aside: the app checks the cache, then the database on a miss](../../../assets/linkedin/redis-cache-aside.png)
- cache galat ya khali ho sakti hai. `TTL` `-1` no expiry hai, `-2` missing key hai. `allkeys-lru` aath policies mein se ek hai. RDB snapshot hai, AOF write log hai. Picture cache-aside hai. Stampede par lock teen waiters ko 1 rebuild tak laata hai. TTL invalidation ka backstop hai, akela plan nahi.
## Practice Questions

1. Cache RAM mein kyun rakhi jaati hai, aur hit hone ke baad bhi value galat kyun ho sakti hai?

:::answer
**Jawab:** Cache RAM mein isliye rakhi jaati hai kyunki wahan se padhai disk se tez hoti hai. Hit ke baad bhi value galat ho sakti hai, kyunki cache purani copy rakh sakti hai jab database badal chuka ho.

1. RAM process ke paas ki memory hai. Cache usme database ki copy rakhta hai taaki har read disk tak na jaaye.
2. Hit ka matlab hai key cache mein mil gayi. Miss ka matlab hai key nahi mili, database se padhna pada.
3. Hit sirf itna kehta hai ki copy mili. Woh yeh nahi kehta ki copy abhi ke database ke barabar hai. Database ki city Pune ho chuki ho aur cache Delhi rakhe, to hit Delhi dega.
4. Isliye cache ko source of truth mat maano. Database row sach hai. Cache tez padhai hai, aur purani ho sakti hai.

**Edges:** Khali cache pe har read miss hai. Restart memory mita de to saari keys miss ho jaati hain, chahe database mein rows hon. Do processes alag cache rakhen to ek ki update doosri ko dikhti nahi, jab tak dono database se na padhen. TTL baad mein purani key hata sakta hai, turant nahi.
:::

2. `SET menu:1 dosa` ke baad `GET` kya deta hai? `INCR views` do baar ke baad value kya hai, aur pehla INCR missing key par 1 kyun hai?

:::answer
**Jawab:** `SET menu:1 dosa` ke baad `GET` `dosa` deta hai. `INCR views` do baar ke baad value `2` hai. Pehla `INCR` missing key pe `1` isliye hai kyunki missing counter ko `0` maan kar ek jod diya jaata hai.

1. `SET` key `menu:1` pe string `dosa` rakhta hai. `GET` wahi string lautata hai. Yeh number nahi hai.
2. `INCR` integer counter badhata hai. Key `views` pehle maujood nahi. Redis use `0` ki tarah shuru karta hai aur `1` jodta hai, isliye pehli call `1` deti hai.
3. Doosri `INCR` `1` ko `2` bana deti hai. Do calls, value `2`.
4. `menu:1` aur `views` alag keys hain. Dosa wale string pe `INCR` nahi chalega. Counter ka apna naam hai.

**Edges:** `GET` missing key pe khali hota hai, `0` nahi. `INCR` dosa pe wrong-type error deta hai, kyunki value integer nahi. `DECR` missing key pe `-1` deta hai. `SET` usi key pe string likh de to purana integer mit jaata hai. Do clients ek saath `INCR` karein to result `2` hota hai, ek write doosri ko nahi dabaati, kyunki `INCR` atomic hai.
:::

3. `TTL` `-1` aur `-2` ka matlab kya hai? Missing key par `EXPIRE` kya karta hai? `INCR` dosa par kyun fail hota hai?

:::answer
**Jawab:** `TTL` `-1` ka matlab hai key hai aur expiry nahi. `-2` ka matlab hai key missing hai. Missing key pe `EXPIRE` `0` deta hai aur key nahi banata. `INCR` dosa pe fail hota hai kyunki `dosa` integer nahi hai.

1. `TTL` bacha hua waqt seconds mein batata hai. Expiry na ho to result `-1` hai. Key ho hi na to result `-2` hai.
2. `EXPIRE` maujood key pe timer lagata hai. Missing key pe woh `0` return karta hai. `TTL` uske baad bhi `-2` rehta hai.
3. `menu:1` ki value string `dosa` hai. `INCR` integer maangta hai. Wrong type pe command fail hoti hai, string `1` nahi banti.
4. Counter alag key `views` pe rakho. Menu ki string aur ginnti ko ek value mein mat jodo.

**Edges:** `EXPIRE` ke baad key mar jaaye to `GET` khali hai aur `TTL` `-2` ho jaata hai. `TTL` `-1` wali key ko volatile policy nahi chunti, kyunki uspe timer nahi. Hash pe `GET` bhi wrong type hai. `HGET` hash ke liye hai. `SET` hash key ko string bana kar purane fields mita deta hai.
:::

4. Aath eviction policies ke naam kya hain? LRU, LFU, aur volatile ka matlab kya hai? Kisi key par TTL na ho aur policy volatile-ttl ho to write kya karti hai?

:::answer
**Jawab:** Aath naam hain: `noeviction`, `allkeys-lru`, `allkeys-lfu`, `volatile-lru`, `volatile-lfu`, `allkeys-random`, `volatile-random`, aur `volatile-ttl`. LRU sabse der se chhui key hai, LFU sabse kam baar chhui key hai, volatile sirf TTL wali keys hain. Kisi key pe TTL na ho aur policy `volatile-ttl` ho to write fail hoti hai.

1. Memory full hone pe eviction kuch keys hata kar jagah banati hai. `noeviction` hataati nahi. Jo write memory maange, woh fail hoti hai. Purani keys ki read chalti rehti hai.
2. LRU (least recently used) us key ko chunta hai jise sabse lambe samay se read ya write nahi kiya gaya. LFU (least frequently used) us key ko chunta hai jise sabse kam baar chhua gaya.
3. Volatile ka matlab hai pool mein sirf woh keys hain jinpe TTL hai. `allkeys-*` har key ko hata sakta hai. `volatile-*` bina TTL wali key ko nahi chhedta.
4. `volatile-ttl` un TTL keys mein se sabse kam bacha waqt wali key hatati hai. Agar kisi key pe TTL hi na ho, to hatane ko kuch nahi. Write `noeviction` jaisi fail ho jaati hai.

**Edges:** Key A kal sau baar chhui aur aaj nahi, key B aaj ek baar chhui. LRU A ko pehle hatata hai. LFU B ko pehle hatata hai. Redis perfect global sort nahi rakhta, sample se victim chunta hai. `allkeys-lru` aisi key bhi hata sakta hai jiska `TTL` `-1` hai. Khali database pe pehli write bhi tab fail hoti hai jab memory full ho aur hatane ko koi key na ho.
:::

5. RDB aur AOF crash ke baad alag kya kho sakte hain? Persistence band ho to restart par reads kyun miss hoti hain?

:::answer
**Jawab:** RDB last snapshot ke baad ki likhai kho sakta hai. AOF aakhri flush se pehle ka chhota hissa kho sakta hai. Persistence band ho to restart pe memory khali hoti hai, isliye reads miss hoti hain.

1. RDB ek point-in-time snapshot hai. Crash us snapshot ke baad ki writes ko le jaata hai. Snapshot se pehle ka data laut sakta hai.
2. AOF writes ka log hai. `appendfsync` kitni jaldi disk pe likhe, utna kam loss. Phir bhi abhi buffer mein pada aakhri tukda crash mein ja sakta hai.
3. Persistence off ka matlab hai na snapshot, na log. Restart process ki RAM mita deta hai. Cache ki saari keys gayab.
4. Uske baad `GET` miss hai. Database ki row ab bhi ho sakti hai. Cache khali hai, isliye pehli read database tak jaati hai.

**Edges:** Snapshot ke turant baad crash ho to loss chhota hai. AOF on ho aur RDB off ho to replay log se zyada writes lauta sakta hai, buffer wala tukda phir bhi ja sakta hai. Khali cache pe miss hoti hai, database khali ho to miss ke baad bhi value nahi milti. Cache ko database ka backup mat samjho.
:::

6. Cache-aside ki pehli read `miss` aur doosri `hit` kyun hai? Teen waiters aur lock par stampede count `1` kyun hai, aur bina lock ke kya hota?

:::answer
**Jawab:** Pehli cache-aside read `miss` hai, kyunki key abhi cache mein nahi. Doosri `hit` hai, kyunki miss ne database se padh kar key rakh di. Teen waiters aur lock pe stampede count `1` hai. Bina lock ke teen waiters teen database reads karte.

1. Cache-aside pehle cache dekhta hai. Key na ho to database padho, phir cache mein `SET` karo, phir value do.
2. Pehli read miss chhapti hai aur Delhi database se aata hai. `SET` ke baad key maujood hai. Doosri read hit hai aur phir Delhi deti hai.
3. Stampede tab hota hai jab key expire ho aur kai requests ek saath miss hon. Lock ya single flight ek request ko rebuild karne deta hai. Baaki wait karte hain. Teen waiters, ek rebuild, count `1`.
4. Bina lock ke har waiter khud database padhta hai. Teen waiters, teen reads. Lock wale waiter ka TTL na ho aur woh mar jaaye, to baaki hamesha wait karte hain.

**Edges:** Database read ke baad aur cache `SET` se pehle process mar jaaye to agli read phir miss hai. Ulta order khatarnaak hai: database ne value reject ki ho aur cache use rakh le. Khali database pe miss ke baad cache mein khali value mat likho, warna agli hit jhooth bolti hai. Lock pe expiry rakho.
:::

7. Database ki city Pune ho jaaye aur aap sirf TTL ka intezaar karo to readers Delhi kyun dekhte rehte hain?

:::answer
**Jawab:** Readers Delhi dekhte rehte hain kyunki cache purani copy pakde hai. Database Pune ho chuka hai. Sirf TTL ka intezaar tab tak Delhi deta rehta hai jab tak key expire na ho.

1. Invalidation ka matlab hai database badle to cache ki key turant delete karo ya nayi value se likho.
2. Sirf TTL ka plan key ko apni umar tak zinda rakhta hai. Umar poori hone se pehle har hit purana Delhi deta hai.
3. TTL backstop hai. Woh akela plan nahi, kyunki beech ka samay galat city dikhata hai.
4. Sahi order: pehle database mein Pune likho, phir cache ki key hatao. Agla reader miss karega aur Pune database se laayega.

**Edges:** TTL `0` ya pehle se expired key turant miss hai, Delhi nahi deti. Reader purana Delhi load kar chuka ho, aap key delete karo, aur woh reader `SET` se Delhi wapas likh de, to galat copy laut sakti hai. Chhota TTL us galat copy ki umar ko seema mein rakhta hai. Khali cache pe koi Delhi dikhta hi nahi. Do keys hon, ek update ho aur doosri reh jaaye, to doosri key purana sheher deti rehti hai.
:::

## Assignment

`AsideTrace.java` likho, ya kaagaz par trace karo. Pehle cache null rakho aur fake database mein Delhi rakho. Pehli read `miss`, phir `Delhi`, phir `set`, phir `Delhi` print kare. Doosri read `hit` aur `Delhi` print kare. Phir teen waiters par ek boolean lock lagao, taaki rebuild sirf ek baar ho, aur `stampede` ke baad `1` print ho. Public class ka naam file jaisa rakho. Comment mein likho ki yeh model hai, Redis server nahi.

Alag se aath policy naam likho: `noeviction`, `allkeys-lru`, `allkeys-lfu`, `volatile-lru`, `volatile-lfu`, `allkeys-random`, `volatile-random`, `volatile-ttl`. Program wali line `allkeys-lru` hai. Ek line mein RDB ko snapshot aur AOF ko write log kaho. Ek line mein likho ki `TTL` `-2` missing key hai aur `-1` no expiry hai.

```text
miss
Delhi
set
Delhi
hit
Delhi
stampede
1
```

## Q&A

:::qa
Cache tez kyun hai, aur phir bhi galat ya khali kyun ho sakti hai?
---
Cache RAM mein copy hai. RAM disk se tez hoti hai, isliye hit wali read database ko skip kar sakti hai. Key `menu:1` naam hai. Value `dosa` us naam ke neeche data hai. Source of truth database hai, cache nahi.

Copy khali hoti hai jab key store na hui ho, expire ho gayi ho, ya restart ne memory khali kar di ho. Copy galat hoti hai jab database badal jaaye aur cache purani value hit kare. Hit ka matlab maujood hai, sach nahi. Database mein row na ho to andaza `SET` mat karo.
:::

:::qa
TTL -1 aur -2 mein kya farak hai?
---
`TTL` bache hue seconds hai. `-1` ka matlab key maujood hai aur us par expiry nahi. `-2` ka matlab key missing hai. Java `ttl-missing|-2` print karta hai. `EXPIRE menu:1 30` maujood key ko 30 second deta hai. Uske baad `GET` khali hota hai aur `TTL` `-2` ho jaata hai. Turant baad wala `TTL` 30 ya kam hota hai aur girta hai. Shell execute nahi hui, isliye hum countdown ka naap nahi dikhate.

Missing key par `EXPIRE` 0 deta hai aur key nahi banata. `TTL` `-2` rehta hai. `INCR` missing counter ko 1 banata hai, phir 2. `INCR` dosa par fail hai, kyunki woh integer nahi. `SET` purani type ko replace kar deta hai.
:::

:::qa
Memory full hone par kaun si policies hain, aur LRU LFU se alag kaise hai?
---
Naam yeh hain: `noeviction`, `allkeys-lru`, `allkeys-lfu`, `volatile-lru`, `volatile-lfu`, `allkeys-random`, `volatile-random`, aur `volatile-ttl`. LRU least recently used hai. LFU least frequently used hai. Volatile sirf un keys ko dekhta hai jin par TTL hai. `noeviction` delete nahi karti, write fail hoti hai. `allkeys-*` kisi bhi key ko hata sakte hain. `volatile-*` sirf TTL wali keys ko.

Key A kal 100 baar chhui, aaj nahi. Key B aaj ek baar chhui. LRU A hataata hai. LFU B hataata hai. Java `evict|allkeys-lru` sirf ek naam hai. Agar koi key TTL na rakhe aur policy volatile ho, to write fail hoti hai. Redis sample se victim chunta hai, perfect global sort se nahi.
:::

:::qa
RDB aur AOF crash ke baad kya alag rakhte hain?
---
RDB point-in-time snapshot hai. Snapshot ke baad ki writes crash par kho sakti hain. AOF writes ka log hai. Restart par log replay hoti hai. Flush agar ek second mein ek baar ho, to abhi flush na hui writes kho sakti hain, aksar us aakhri second ke aas-paas. AOF file badhti hai aur rewrite ho sakti hai.

Dono saath chal sakte hain. Cache dono band kar sakti hai. Tab restart par cache khali hoti hai aur har read miss hoti hai. Yeh tab theek hai jab database source of truth ho. Na snapshot na log tested backup ki jagah hai.
:::

:::qa
Cache-aside mein Delhi ki do reads aur stampede 1 kaise bante hain?
---
Picture cache-aside hai: app cache check karti hai, miss par database. Program mein cache null hai, isliye `miss`. Fake database Delhi deta hai, woh print hota hai. `set` ke baad stored `Delhi` print hota hai. Doosri read `hit` hai aur phir `Delhi`. Yeh do network calls nahi, ek model ki do reads hain.

Stampede mein teen waiters hain. Lock pehle par lagta hai, `rebuilds` 1 rehta hai, baaki do rebuild nahi karte. Bina lock ke count 3 hota. `1` isliye hai kyunki lock held hai. Lock par TTL na ho aur holder mar jaaye, to baaki atak sakte hain.
:::

:::qa
Sirf TTL se invalidation kyun poori nahi hoti?
---
Row badle to key delete karo ya overwrite karo. Database Pune ho aur cache Delhi ho, to hit purana Delhi deta rahega jab tak key hate na. TTL use baad mein hataata hai. Woh backstop hai. Pehle database likho, phir cache delete karo.

Race reh jaati hai: reader purana Delhi load kar chuka ho, aap delete kar do, woh `SET` se Delhi wapas likh de. Chhota TTL us window ko chhota rakhta hai. Write-through ka matlab hai cache aur database dono likh kar jawab dena. Write-behind ka matlab hai cache likh kar jawab dena, database baad mein. Baad wali write se pehle crash value kho sakta hai.
:::
