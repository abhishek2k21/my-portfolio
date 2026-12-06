---
title: "Cache, lock, rate"
slug: redis-patterns
section: nosql-kafka
description: "Cache-aside pehli baar miss karta hai, lock doosri request ko busy bolta hai, aur rate 2 ke baad rokta hai."
tags: [redis, cache-aside, lock, rate-limit]
---

## Introduction

Redis types ke baad teen patterns aate hain jo roz dikhte hain. Cache-aside ka matlab hai app pehle cache dekhe, miss par store se padhe, aur cache bhar de. Lock ka matlab hai ek key ka ek owner, doosri request busy. Rate limit ka matlab hai ek window mein kitni requests allowed hain. Yahan window 2 hai. Razorpay ka gateway yeh code nahi hai. Dono programs concept-model hain. Redis server nahi chal raha.

Pehla program menu:1 pehli baar miss karta hai aur idli store se bharata hai. Doosri baar hit menu:1=idli. Doosra program seat:A1 par req-1 lock leta hai, req-2 busy sunta hai, phir unlock. Uske baad allowed 1/2, allowed 2/2, aur rate limited. Fixed window hai, sliding window nahi. Ek process ki map hai, kai machines ka shared Redis nahi. Yeh seema pehle bolo.

## 1. Cache-aside

:::company
name: Razorpay
url: https://razorpay.com
hi: Razorpay ki public site https://razorpay.com/ payment links aur orders ka public description deti hai. Is chapter ke numbers lesson values hain, Razorpay ka private data nahi.
en: Razorpay's public site at https://razorpay.com/ describes payment links and orders a business can create. The numbers in this chapter are lesson values, not private data from Razorpay.
:::

:::steps
title: Cache-aside
subtitle: Jaise Razorpay menu:1 ko miss ke baad hit banakar dikhaye
nodes: Look | Miss | Fill
captions: cache | store | put
pill: ok | focus
step: 1. Look | Look cache mein key dhoondhta hai. | focus: 0
step: 2. Miss | Miss par store se idli aata hai. | focus: 1
step: 3. Fill | Fill us value ko cache mein rakh deta hai. | focus: 2
:::

### 1.1 Pehle cache, phir store

:::steps
title: Pehle cache, phir store
subtitle: Jaise Razorpay aur Pehle cache, phir store
nodes: Look | Miss | Fill
captions: cache | store | put
pill: ok | focus
step: 1. Look | Look cache mein key dhoondhta hai. | focus: 0
step: 2. Miss | Miss par store se idli aata hai. | focus: 1
step: 3. Fill | Fill us value ko cache mein rakh deta hai. | focus: 2
:::

Cache-aside mein cache khud store ko nahi jaanti. Application jaati hai. Isliye naam aside hai, cache ke bagal mein app. LRU chapter ka get sirf andar dekhta tha aur miss par insert nahi karta tha. Yahan miss par store se bharte hain. Dono alag hain. LRU yeh decide karta hai kaun nikle. Cache-aside yeh decide karta hai miss par kya ho. Ek class dono rakh sakti hai. Pehle alag samjho. Print pehli line miss menu:1 fill=idli hai.

Doosri call hit hai kyunki pehli ne cache bhar di. Store dobara nahi padha gaya. Yahi fayda hai. Nuksan yeh hai ki store badle aur cache purani value dikhaye. TTL ya update par cache delete isko rokta hai. Is program mein TTL nahi hai aur store badalta nahi. Hit hamesha idli hai. Interview mein bolo: aside tez padhta hai aur stale ho sakta hai. Stale ka matlab purana sach. Kitni der stale chalega, yeh product ka faisla hai, yahan number nahi.

Pehli read miss karke idli bharti hai. Doosri read hit hai.

```java CacheAsideDemo.java run
public class CacheAsideDemo {
    public static void main(String[] args) {
        // concept-model: cache-aside. Miss reads the store, then fills the cache.
        java.util.Map<String, String> cache = new java.util.HashMap<>();
        java.util.Map<String, String> store = new java.util.HashMap<>();
        store.put("menu:1", "idli");
        System.out.println(read(cache, store, "menu:1"));
        System.out.println(read(cache, store, "menu:1"));
    }

    static String read(java.util.Map<String, String> cache, java.util.Map<String, String> store, String key) {
        if (cache.containsKey(key)) return "hit " + key + "=" + cache.get(key);
        String value = store.get(key);
        cache.put(key, value);
        return "miss " + key + " fill=" + value;
    }
}
```

**Expected output**

```output
miss menu:1 fill=idli
hit menu:1=idli
```

### 1.2 Write cache-aside nahi hai

:::steps
title: Write cache-aside nahi hai
subtitle: Jaise Razorpay aur Write cache-aside nahi hai
nodes: Read | Write | Delete
captions: fill | store first | drop key
pill: ok | focus
step: 1. Read | Read aside miss par bharta hai. | focus: 0
step: 2. Write | Write pehle store mein hona chahiye. | focus: 1
step: 3. Delete | Delete cache key taaki agla read naya sach laaye. | focus: 2
:::

Agar aap cache mein likho aur store bhool jao, restart par data gaya. Cache-aside write ka rule ulta hai read se: pehle store, phir cache key delete, ya store ke baad cache update. Delete safe hai kyunki agla read store se bharega. Update cache khud karoge to do writers do values likh sakte hain. Is program mein write hai hi nahi. Sirf read. Bolo yeh seema. Write-through alag pattern hai jismein cache store ko khud likhta hai. Hum woh nahi dikha rahe.

Stampede tab hota hai jab kai requests ek saath miss hon aur sab store par jaayein. Ek lock ya single flight isko rokta hai. Hamare paas ek thread hai, stampede nahi dikhega. Naam yaad rakho. Jab load ho, miss par sirf ek reader store ko chhue. Baaki wait karein. Yeh agle section ke lock se judta hai, menu key par. Abhi code nahi.

## 2. Lock

:::company
name: Razorpay
url: https://razorpay.com
hi: Razorpay ki public site https://razorpay.com/ payment links aur orders ka public description deti hai. Is chapter ke numbers lesson values hain, Razorpay ka private data nahi.
en: Razorpay's public site at https://razorpay.com/ describes payment links and orders a business can create. The numbers in this chapter are lesson values, not private data from Razorpay.
:::

:::steps
title: Lock
subtitle: Jaise Razorpay seat:A1 ko ek owner dekar dikhaye
nodes: First | Second | Free
captions: req-1 | busy | unlock
pill: ok | focus
step: 1. First | First req-1 lock le leta hai. | focus: 0
step: 2. Second | Second req-2 busy sunta hai. | focus: 1
step: 3. Free | Free unlock tabhi hai jab owner wahi ho. | focus: 2
:::

### 2.1 Ek owner

:::steps
title: Ek owner
subtitle: Jaise Razorpay aur Ek owner
nodes: First | Second | Free
captions: req-1 | busy | unlock
pill: ok | focus
step: 1. First | First req-1 lock le leta hai. | focus: 0
step: 2. Second | Second req-2 busy sunta hai. | focus: 1
step: 3. Free | Free unlock tabhi hai jab owner wahi ho. | focus: 2
:::

Lock ek key hai jiski value owner hai. seat:A1 par req-1 pehli baar ok. Doosri baar key maujood hai, busy. Unlock tabhi key mitaata hai jab owner req-1 ho. Koi aur unlock kare to denied, hamare code mein. Print lock ok, lock busy, unlock. Yeh seat booking wale race ko ek process mein rokta hai. Do machines par yahi map kaafi nahi, kyunki doosri machine ki map alag hai. Shared Redis tab lock banata hai jab sab usi key ko dekhen. Yahan ek map hai. Bolo yeh.

Lock ko TTL dena zaroori hai jab owner crash ho jaaye aur unlock na kare. Bina TTL ke seat hamesha busy rahegi. TTL is program mein nahi, clock ki wajah se. Interview mein bolo: lock key expire honi chahiye. Expire ke baad doosra owner le sakta hai, chahe pehla abhi kaam kar raha ho. Yeh doosra risk hai. Kam TTL aur kaam ko idempotent rakho, taaki doosri baar nuksan na ho. Idempotent ka matlab same kaam do baar safe ho. Payment chapter isko baad mein chhuega.

### 2.2 Compare aur delete

:::steps
title: Compare aur delete
subtitle: Jaise Razorpay aur Compare aur delete
nodes: Check | Owner | Deny
captions: same | req-1 | other
pill: ok | focus
step: 1. Check | Check unlock se pehle owner padhta hai. | focus: 0
step: 2. Owner | Owner match kare tab hi key mitao. | focus: 1
step: 3. Deny | Deny tab jab koi aur mitaane aaye. | focus: 2
:::

Galat unlock tab hota hai jab aap bina owner dekhe DEL kar do. Pehla lock expire hua, doosra owner aa gaya, pehla process jaag kar DEL kar de aur doosre ka lock gir jaaye. Isliye value owner honi chahiye aur delete compare ke saath. Hamara unlock yahi karta hai. Redis mein yeh Lua ya atomic command se hota hai taaki beech mein koi aur na chale. Hamari ek thread mein beech nahi hai. Phir bhi compare rakha hai taaki rule dikhe. Atomic ka matlab ek saath, beech ka state bahar na dikhe.

Lock ko business lock aur thread lock mat milao. synchronized ek process ke andar hai. Redis lock kai processes ke liye hai. Yahan hum Redis lock ka shape ek map se dikha rahe hain, processes kai nahi hain. Naam bolo: yeh distributed lock ka model hai, distributed system nahi. Do JVMs nahi chale. Ek class chali. Interview mein diagram par do boxes tab banao jab aap sach mein do processes ki baat karo.

## 3. Rate limit

:::company
name: Razorpay
url: https://razorpay.com
hi: Razorpay ki public site https://razorpay.com/ payment links aur orders ka public description deti hai. Is chapter ke numbers lesson values hain, Razorpay ka private data nahi.
en: Razorpay's public site at https://razorpay.com/ describes payment links and orders a business can create. The numbers in this chapter are lesson values, not private data from Razorpay.
:::

:::steps
title: Rate limit
subtitle: Jaise Razorpay do allows ke baad teesri request rok kar dikhaye
nodes: One | Two | Stop
captions: 1/2 | 2/2 | limited
pill: ok | focus
step: 1. One | One pehli request allowed hai. | focus: 0
step: 2. Two | Two doosri bhi allowed hai. | focus: 1
step: 3. Stop | Stop teesri rate limited hai. | focus: 2
:::

### 3.1 Fixed window 2

:::steps
title: Fixed window 2
subtitle: Jaise Razorpay aur Fixed window 2
nodes: One | Two | Stop
captions: 1/2 | 2/2 | limited
pill: ok | focus
step: 1. One | One pehli request allowed hai. | focus: 0
step: 2. Two | Two doosri bhi allowed hai. | focus: 1
step: 3. Stop | Stop teesri rate limited hai. | focus: 2
:::

Fixed window ek ginti hai jo window ke shuru mein zero hoti hai aur limit tak badhti hai. Limit 2 hai. Pehli hit allowed 1/2, doosri allowed 2/2, teesri rate limited aur ginti nahi badhti. Print yahi hai, lock ke baad. Window ka time is program mein nahi hai. Hum sirf count dikha rahe hain. Asli window 1 second ya 1 minute hoti hai aur phir count reset. Clock yahan nahi. Bolo: yeh count hai, time window ka simulation nahi.

Window ke kinare par burst hota hai. 2 request window ke aakhri millisecond mein aur 2 agle window ke pehle millisecond mein, limit 2 hone par bhi 4 paas ho sakti hain. Yeh fixed window ka known nuksan hai. Sliding window yeh kam karti hai, har request ka time rakh kar. Hamne sliding nahi likhi. Naam bolo aur nuksan bolo. Sirf allowed 2 mat bolo. Razorpay jaisa system aisi ginti rakh sakta hai. Hum unka limit number nahi likh rahe. Hamara 2 padhai hai.

Lock pehle req-1 ko deta hai aur req-2 ko busy. Phir rate 2 ke baad teesri request rukti hai.

```java RateLimitDemo.java run
public class RateLimitDemo {
    public static void main(String[] args) {
        // concept-model: a lock key, then a fixed window of 2 allows. No Redis server.
        java.util.Map<String, String> keys = new java.util.LinkedHashMap<>();
        System.out.println(lock(keys, "seat:A1", "req-1"));
        System.out.println(lock(keys, "seat:A1", "req-2"));
        System.out.println(unlock(keys, "seat:A1", "req-1"));
        int used = 0;
        used = hit(used, 2);
        used = hit(used, 2);
        hit(used, 2);
    }

    static String lock(java.util.Map<String, String> keys, String key, String owner) {
        if (keys.containsKey(key)) return "lock busy " + key;
        keys.put(key, owner);
        return "lock ok " + key + " owner=" + owner;
    }

    static String unlock(java.util.Map<String, String> keys, String key, String owner) {
        if (!owner.equals(keys.get(key))) return "unlock denied";
        keys.remove(key);
        return "unlock " + key;
    }

    static int hit(int used, int limit) {
        if (used >= limit) {
            System.out.println("rate limited");
            return used;
        }
        used += 1;
        System.out.println("allowed " + used + "/" + limit);
        return used;
    }
}
```

**Expected output**

```output
lock ok seat:A1 owner=req-1
lock busy seat:A1
unlock seat:A1
allowed 1/2
allowed 2/2
rate limited
```

### 3.2 Kaun si key

:::steps
title: Kaun si key
subtitle: Jaise Razorpay aur Kaun si key
nodes: User | Route | Share
captions: who | what | one counter
pill: ok | focus
step: 1. User | User alag ho to alag counter. | focus: 0
step: 2. Route | Route alag ho to alag counter, agar rule alag ho. | focus: 1
step: 3. Share | Share ek counter tab jab sab par ek limit ho. | focus: 2
:::

Rate key soch kar banao. user:7 alag hai user:8 se. Warna ek user doosre ko limit kar dega. Route /pay aur /menu alag ho sakte hain agar unki limit alag ho. Hamara demo ek hi counter hai, koi user id nahi. Yeh chhota hai. Interview mein key ka format bolo: rate:user:7:pay. Window id bhi key mein aa sakti hai, jaise minute number, taaki reset nayi key ho. Purani key TTL se mite. TTL phir se clock hai, code mein nahi.

Limit cross par kya karna hai, yeh alag faisla hai. 429 jaisa response, ya queue, ya drop. Hamara print rate limited hai, HTTP status nahi. Client ko retry ka time dena ho to window ka bacha hua second chahiye. Woh clock ke bina nahi nikalta. Isliye hum sirf shabd dete hain. Algorithm fixed window hai. Behavior, client kya kare, product ka hai. Dono ko ek function mein mat gholna.

## 4. Teen patterns, ek process

:::company
name: Razorpay
url: https://razorpay.com
hi: Razorpay ki public site https://razorpay.com/ payment links aur orders ka public description deti hai. Is chapter ke numbers lesson values hain, Razorpay ka private data nahi.
en: Razorpay's public site at https://razorpay.com/ describes payment links and orders a business can create. The numbers in this chapter are lesson values, not private data from Razorpay.
:::

:::steps
title: Teen patterns, ek process
subtitle: Jaise Razorpay map ko cluster mat keh kar dikhaye
nodes: Aside | Lock | Rate
captions: hit | busy | 2
pill: ok | focus
step: 1. Aside | Aside doosri read store nahi chhuti. | focus: 0
step: 2. Lock | Lock doosre owner ko busy kehta hai. | focus: 1
step: 3. Rate | Rate teesri request ko rokta hai. | focus: 2
:::

### 4.1 Kya sach hai

:::steps
title: Kya sach hai
subtitle: Jaise Razorpay aur Kya sach hai
nodes: Aside | Lock | Rate
captions: hit | busy | 2
pill: ok | focus
step: 1. Aside | Aside doosri read store nahi chhuti. | focus: 0
step: 2. Lock | Lock doosre owner ko busy kehta hai. | focus: 1
step: 3. Rate | Rate teesri request ko rokta hai. | focus: 2
:::

Teen natije yaad rakho. menu:1 miss phir hit. seat:A1 ok phir busy phir unlock. allowed do baar phir limited. Inke peeche ek hi Java map hai. Kai servers ka Redis nahi. Stampede ka code nahi. Sliding window ka code nahi. TTL ka code nahi. In naam ko jhoot mein mat badalna. Naam bolo aur code mein kya hai woh bolo. Interviewer ko yahi chahiye.

Cache ko source of truth mat banao. Store source hai, cache copy hai. Lock source of booking nahi, woh mutual exclusion hai. Rate source of payment nahi, woh ginti hai. Teeno helpers hain. Business row kahin aur hai. Razorpay jaisa system in helpers ko rakh sakta hai. Hum unka traffic number nahi likh rahe. 2 ek padhai ki limit hai.

### 4.2 Agla log hai

:::steps
title: Agla log hai
subtitle: Jaise Razorpay aur Agla log hai
nodes: Topic | Keep | Go
captions: append | three | kafka
pill: ok | focus
step: 1. Topic | Topic agle chapter mein ek list hai jo sirf aage badhti hai. | focus: 0
step: 2. Keep | Keep teen patterns ke numbers yaad rakho. | focus: 1
step: 3. Go | Go Redis server ke bina bhi shapes ke saath. | focus: 2
:::

Redis patterns yahin khatam. Cache-aside read hai. Lock ek owner hai. Rate ek ginti hai. Agla hissa Kafka hai, jo log hai, cache nahi. Topic append-only hota hai. Redis list pop karti hai, topic nahi pop karta consumers ke liye usi tarah. Woh farq agle chapter mein khulega. Yahan pop aur hit ko topic mat kehna.

Agar aapko sirf ek key ka latest value chahiye, Redis kaafi hai. Agar aapko saari purani events dubara padhni hain, log chahiye. Yeh choosing baad mein aayega. Abhi itna: teen patterns ek process mein sahi hain, cluster ka proof nahi. Comment concept-model dono files mein hai, isliye page server ka claim nahi karegi.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: Cache-aside misses once, fills idli, and the next read is a hit. | Cache-aside ek baar miss karta hai, idli bharta hai, agla read hit hai.
line: The second lock request is busy. Only the owner unlocks. | Doosri lock request busy hai. Sirf owner unlock karta hai.
line: After two allows, the third request is rate limited. | Do allows ke baad teesri request rate limited hai.
line: A fixed window can let a burst through at the boundary. | Fixed window boundary par burst nikal sakta hai.
line: The cache is a copy. The store is the source of truth. | Cache copy hai. Store source of truth hai.
line: This is one process map. It is not a Redis cluster. | Yeh ek process ki map hai. Yeh Redis cluster nahi hai.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Cache-aside.** Cache-aside mein cache khud store ko nahi jaanti. Application jaati hai. Isliye naam aside hai, cache ke bagal mein app. LRU chapter ka get sirf andar dekhta tha aur miss par insert nahi karta tha. Yahan miss par store se bharte hain. Dono alag hain. LRU yeh decide karta hai kaun nikle. Cache-aside yeh decide karta hai miss par kya ho. Ek class dono rakh sakti hai. Pehle alag samjho. Print pehli line miss menu:1 fill=idli hai.
- **2. Lock.** Lock ek key hai jiski value owner hai. seat:A1 par req-1 pehli baar ok. Doosri baar key maujood hai, busy. Unlock tabhi key mitaata hai jab owner req-1 ho. Koi aur unlock kare to denied, hamare code mein. Print lock ok, lock busy, unlock. Yeh seat booking wale race ko ek process mein rokta hai. Do machines par yahi map kaafi nahi, kyunki doosri machine ki map alag hai. Shared Redis tab lock banata hai jab sab usi key ko dekhen. Yahan ek map hai. Bolo yeh.
- **3. Rate limit.** Fixed window ek ginti hai jo window ke shuru mein zero hoti hai aur limit tak badhti hai. Limit 2 hai. Pehli hit allowed 1/2, doosri allowed 2/2, teesri rate limited aur ginti nahi badhti. Print yahi hai, lock ke baad. Window ka time is program mein nahi hai. Hum sirf count dikha rahe hain. Asli window 1 second ya 1 minute hoti hai aur phir count reset. Clock yahan nahi. Bolo: yeh count hai, time window ka simulation nahi.
- **4. Teen patterns, ek process.** Teen natije yaad rakho. menu:1 miss phir hit. seat:A1 ok phir busy phir unlock. allowed do baar phir limited. Inke peeche ek hi Java map hai. Kai servers ka Redis nahi. Stampede ka code nahi. Sliding window ka code nahi. TTL ka code nahi. In naam ko jhoot mein mat badalna. Naam bolo aur code mein kya hai woh bolo. Interviewer ko yahi chahiye.

## Practice Questions

1. menu:1 ki do calls kya print karti hain?

:::answer
**Jawab:** Pehli miss fill=idli. Doosri hit menu:1=idli.

1. Store sirf miss par padha jaata hai.
2. Cache app bharti hai, cache khud nahi.
3. Stale tab hota hai jab store badle aur cache na mite.

**Edges:** TTL is program mein nahi hai.
:::

2. Doosri lock request kya sunti hai?

:::answer
**Jawab:** lock busy seat:A1. Unlock sirf req-1 kar sakta hai.

1. Pehli line lock ok owner=req-1 hai.
2. Value owner hai, khaali flag nahi.
3. Ek map hai, do machines nahi.

**Edges:** TTL ke bina crash hui owner seat busy chhod dega.
:::

3. Rate 2 par teesri request kya hai?

:::answer
**Jawab:** rate limited. Ginti 2 par rukti hai.

1. Pehli allowed 1/2.
2. Doosri allowed 2/2.
3. Time window simulate nahi hui.

**Edges:** Fixed window ke kinare par burst ho sakta hai.
:::

4. Cache-aside aur LRU alag kaise hain?

:::answer
**Jawab:** LRU kaun nikle. Aside miss par store se bharo.

1. LRU get insert nahi karta tha.
2. Yahan pehli read insert karti hai.
3. Ek class dono ho sakti hai, pehle alag.

**Edges:** Write pehle store, cache source nahi.
:::

5. Unlock bina owner ke kyun kharab hai?

:::answer
**Jawab:** Expire ke baad doosra owner aa sakta hai. Purana DEL uska lock gira dega.

1. Value owner honi chahiye.
2. Delete compare ke saath ho.
3. Ek thread mein bhi rule dikhaya hai.

**Edges:** Yeh distributed system nahi, ek class hai.
:::

6. 429 is print mein kyun nahi hai?

:::answer
**Jawab:** Print rate limited kehta hai. HTTP status product ka faisla hai.

1. Retry seconds clock maangte hain.
2. Algorithm aur client behavior alag hain.
3. Limit 2 padhai hai.

**Edges:** User key alag honi chahiye taaki ek doosre ko na roke.
:::

## Assignment

Cache-aside likho: store mein menu:1 = idli. Pehli read miss aur fill, doosri hit. Phir ek lock map: pehla owner ok, doosra busy, galat owner unlock denied. Rate count 2 ke baad teesri line rate limited. Comment mein likho yeh ek process hai, sliding window nahi, aur TTL nahi. Socket mat kholo.

## Q&A

:::qa
Cache-aside ka flow kya hai?
---
App pehle cache dekhti hai. Miss par store padhti hai aur cache mein value rakh deti hai. Doosri baar hit hota hai aur store nahi chhuta. Cache khud store ko nahi jaanti.

Fayda tez read hai. Nuksan stale value hai jab store badle aur cache na mite. TTL ya delete isko rokta hai. Is program mein TTL nahi hai aur store badalta nahi. Hit hamesha idli hai.
:::

:::qa
Lock ki value sirf 1 kyun nahi honi chahiye?
---
Owner ka naam value mein hona chahiye. Bina owner ke DEL kisi aur ka lock gira sakta hai, expire ke baad. Compare karke delete karo.

TTL chahiye taaki crash hua owner seat hamesha busy na chhode. TTL ke baad doosra kaam idempotent hona chahiye. Yeh code ek map hai, kai machines nahi.
:::

:::qa
Fixed window ka burst kya hai?
---
Window ke aakhri pal mein 2 aur agle window ke pehle pal mein 2, limit 2 hone par bhi 4 paas ho sakti hain. Yeh known nuksan hai.

Sliding window har request ka time rakhti hai aur yeh burst kam karti hai. Humne sirf count dikhaya hai, time nahi. 2 padhai ki limit hai, kisi company ka number nahi.
:::

:::qa
Stampede kya hai?
---
Kai requests ek saath miss hoti hain aur sab store par jaati hain. Ek reader store ko chhue, baaki wait karein. Is program mein ek thread hai, stampede nahi dikhta.

Yeh lock se judta hai, menu key par. Code abhi nahi hai. Naam bolo jab load ki baat ho. Ek user ke demo mein yeh chhupa rehta hai.
:::

:::qa
Cache source of truth kyun nahi hai?
---
Restart par cache khali ho sakti hai. Store asal data hai. Write pehle store mein hona chahiye. Cache key delete kar do taaki agla read naya sach laaye.

Lock booking ki row nahi hai. Rate payment ki row nahi hai. Teeno helpers hain. Business row kahin aur rakho.
:::

:::qa
Yeh shared Redis kyun nahi hai?
---
Ek Java map hai. Doosri machine ise nahi dekhti. Distributed lock ka shape hai, do processes nahi chale. Comment concept-model hai.

Sliding window, TTL, aur HTTP 429 code mein nahi hain. Unke naam bolo aur yeh bhi bolo ki clock nahi hai. Company ka traffic number yahan nahi hai.
:::

