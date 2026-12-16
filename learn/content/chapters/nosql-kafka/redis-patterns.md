---
title: "Cache, lock, rate"
slug: redis-patterns
section: nosql-kafka
description: "Cache-aside pehli baar miss karta hai, lock doosri request ko busy bolta hai, aur rate 2 ke baad rukta hai. Redis process nahi chal raha."
tags: ["redis", "cache-aside", "lock", "rate-limit"]
code: java
template: concept
---

## Why it matters

Menu har request par store se padhoge to store dukhega. Do log ek seat ek saath le lenge to booking do baar banegi. Ek user teesri request bhi bhej de to limit ka matlab khatam. Teen helpers roz kaam aate hain, aur teeno business row nahi hain. Interviewer miss, owner, aur fixed window ka burst maangta hai. Asli job mein screen cache se padhti hai, seat ek owner lock karti hai, aur pay route apni ginti rakhta hai.

## Definition

Cache-aside, lock, aur rate limit teen patterns hain. Cache-aside ka matlab hai app pehle cache dekhe, miss par store se padhe, aur cache bhar de. Lock ka matlab hai ek key ka ek owner, aur doosri request busy. Rate limit ka matlab hai ek window mein kitni requests allowed hain. English mein inhe cache-aside, lock, aur fixed window kehte hain.

Chhota example: `menu:1` pehli baar `miss` hai aur `idli` bharta hai. Doosri baar `hit` hai. `seat:A1` par `req-2` busy sunta hai. Teesri hit `rate limited` hai.

## How it works

### Pehle cache, phir store

Cache-aside mein cache khud store ko nahi jaanti. Application jaati hai. Isliye naam aside hai, cache ke bagal mein app. LRU wala get sirf andar dekhta tha aur miss par insert nahi karta tha. Yahan miss par store se bharte hain. LRU yeh decide karta hai kaun nikle. Cache-aside yeh decide karta hai miss par kya ho. Ek class dono rakh sakti hai. Pehle alag samjho. Pehli line `miss menu:1 fill=idli` hai. Doosri call hit hai kyunki pehli ne cache bhar di. Store dobara nahi padha gaya. Yahi fayda hai.

Nuksan yeh hai ki store badle aur cache purani value dikhaye. Stale ka matlab purana sach hai. TTL ya update par cache delete isko rokta hai. Is program mein TTL nahi hai aur store badalta nahi. Hit hamesha `idli` hai. Kitni der stale chalega, yeh product ka faisla hai. Yahan number nahi.

Agar aap cache mein likho aur store bhool jao, restart par data gaya. Write ka rule ulta hai read se: pehle store, phir cache key delete, ya store ke baad cache update. Delete safe hai kyunki agla read store se bharega. Cache khud update karoge to do writers do values likh sakte hain. Is program mein write hai hi nahi. Sirf read. Write-through alag pattern hai jismein cache store ko khud likhta hai. Hum woh nahi dikha rahe.

Stampede tab hota hai jab kai requests ek saath miss hon aur sab store par jaayein. Ek lock ya single flight isko rokta hai. Hamare paas ek thread hai, stampede nahi dikhega. Jab load ho, miss par sirf ek reader store ko chhue. Baaki wait karein. Yeh menu key par lock se judta hai. Abhi uska code nahi hai.

### Lock ki value owner hai

Lock ek key hai jiski value owner hai. `seat:A1` par `req-1` pehli baar ok hai. Doosri baar key maujood hai, busy. Unlock tabhi key mitaata hai jab owner `req-1` ho. Koi aur unlock kare to denied. Yeh seat booking wale race ko ek process mein rokta hai. Do machines par yahi map kaafi nahi, kyunki doosri machine ki map alag hai. Shared Redis tab lock banata hai jab sab usi key ko dekhen. Yahan ek map hai.

Lock ko TTL dena zaroori hai jab owner crash ho jaaye aur unlock na kare. Bina TTL ke seat hamesha busy rahegi. TTL is program mein nahi, clock ki wajah se. Expire ke baad doosra owner le sakta hai, chahe pehla abhi kaam kar raha ho. Yeh doosra risk hai. TTL chhota rakho aur kaam aisa rakho ki doosri baar nuksan na ho. Same kaam do baar safe ho, ise idempotent kehte hain.

Galat unlock tab hota hai jab aap bina owner dekhe `DEL` kar do. Pehla lock expire hua, doosra owner aa gaya, pehla process jaag kar `DEL` kar de aur doosre ka lock gir jaaye. Isliye value owner honi chahiye aur delete compare ke saath. Redis mein yeh Lua ya atomic command se hota hai, taaki beech mein koi aur na chale. Hamari ek thread mein beech nahi hai. Phir bhi compare rakha hai taaki rule dikhe. Atomic ka matlab ek saath hai, beech ka state bahar na dikhe. `synchronized` ek process ke andar hai. Redis lock kai processes ke liye hai. Yeh distributed lock ka model hai, distributed system nahi. Do JVM nahi chale. Ek class chali.

### Fixed window ki ginti 2 hai

Fixed window ek ginti hai jo window ke shuru mein zero hoti hai aur limit tak badhti hai. Limit 2 hai. Pehli hit `allowed 1/2` hai, doosri `allowed 2/2`, teesri `rate limited` aur ginti nahi badhti. Window ka time is program mein nahi hai. Hum sirf count dikha rahe hain. Asli window ek second ya ek minute hoti hai aur phir count reset. Clock yahan nahi. Yeh count hai, time window ka simulation nahi.

Window ke kinare par burst hota hai. Do request window ke aakhri millisecond mein aur do agle window ke pehle millisecond mein, limit 2 hone par bhi chaar paas ho sakti hain. Yeh fixed window ka known nuksan hai. Sliding window har request ka time rakh kar yeh burst kam karti hai. Humne sliding nahi likhi. Naam bolo aur nuksan bolo.

Rate key jaan bujh kar banao. `user:7` alag hai `user:8` se. Warna ek user doosre ko limit kar dega. `/pay` aur `/menu` alag ho sakte hain jab unki limit alag ho. Hamara demo ek hi counter hai, koi user id nahi. Key ka format `rate:user:7:pay` ho sakta hai. Window id bhi key mein aa sakti hai, jaise minute number, taaki reset nayi key ho. Purani key TTL se mite. Woh clock hai, code mein nahi. Limit cross par 429, queue, ya drop alag faisla hai. Hamara print `rate limited` hai, HTTP status nahi. Retry seconds clock maangte hain.

| | Cache-aside | Lock | Fixed window |
| --- | --- | --- | --- |
| Kya hai | Miss par store se bharo | Ek key, ek owner | Ek ginti, limit tak |
| Syntax | `miss` phir `hit menu:1=idli` | `lock ok` phir `lock busy` | `allowed 1/2` phir `rate limited` |
| Kab use karo | Same read baar baar | Ek seat ek owner | Ek user ki request ginti |
| Speed ya memory | Doosri read store nahi chhuti | Ek map, kai machines nahi | Sirf count, time nahi |
| Common pitfall | Stale value, cache source nahi | Bina owner ke `DEL` | Kinare par chaar request |

Kaun sa chunoon? Tez repeat read ke liye cache-aside, store ko source rakho. Ek shared seat ke liye owner wala lock. Ek window ki ginti ke liye fixed window, aur burst ka nuksan bolo.

Teen natije yaad rakho. `menu:1` miss phir hit. `seat:A1` ok phir busy phir unlock. Allowed do baar phir limited. Inke peeche ek Java map hai. Kai servers ka Redis nahi. Stampede, sliding window, aur TTL ka code nahi hai. Cache copy hai. Store source of truth hai. Lock booking ki row nahi hai. Rate payment ki row nahi hai. Teeno helpers hain. 2 padhai ki limit hai.

## Example

Pehli read store ko chhuegi. Doosri line hit hogi ya phir se miss, guess karo.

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

Doosri line `hit` hai ya `miss`? Guess karo.
**Expected output**

```output
miss menu:1 fill=idli
hit menu:1=idli
```

Pehli call cache mein key nahi paati, store se `idli` padhti hai, aur cache bhar deti hai. Doosri call cache se `idli` laati hai. Store dobara nahi chhuta. Cache khud store ke paas nahi gayi. App gayi.

Lock pehle `req-1` ko milta hai. `req-2` ok sunega ya busy, guess karo.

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

Teesri rate line allowed hogi ya limited? Guess karo.
**Expected output**

```output
lock ok seat:A1 owner=req-1
lock busy seat:A1
unlock seat:A1
allowed 1/2
allowed 2/2
rate limited
```

`req-1` owner banta hai. `req-2` key maujood paata hai, isliye busy. Unlock sirf `req-1` karta hai, compare ke saath. Phir ginti 1, phir 2, phir ruk jaati hai. Time window simulate nahi hui. Koi Redis process nahi chala.

Khud try karo. `req-2` unlock kare, jab owner `req-1` ho. Print kya hoga?

:::answer
`unlock denied` hoga. Value owner hai, khaali flag nahi. Bina compare ke `DEL` doosre ka lock gira sakta hai, expire ke baad. Is demo mein woh galat owner call print nahi hoti, par method wahi string deta hai.
:::

## Common mistakes

- Cache ko source of truth bana dena. Restart par copy khali ho sakti hai, store asal data hai.
- Lock ki value sirf `1` rakhna. Bina owner ke `DEL` doosre ka lock gira deta hai.
- TTL bhool jaana. Crash hua owner seat hamesha busy chhod deta hai.
- Ek hi rate key sab users par lagana, taaki ek user doosre ko rok de.
- Fixed window ke kinare wale burst ko chhupa dena. Chaar request limit 2 par bhi paas ho sakti hain.

## Summary

- **Cache-aside.** Pehli read `miss` karke `idli` bharti hai. Doosri read `hit` hai aur store nahi chhuti.
- **Stale.** Store badle aur cache na mite to purana sach dikhta hai. Is program mein TTL nahi hai.
- **Lock.** `req-1` owner hai, `req-2` busy hai, aur unlock compare ke saath hota hai.
- **Rate.** Do allows ke baad teesri line `rate limited` hai. Yeh count hai, clock nahi.
- **Helpers.** Cache, lock, aur rate business row nahi hain. Store, booking, aur payment kahin aur hain.

Agla chapter Topic ek log hai, jahan message padhne par nahi mit-ta aur offset 0 se shuru hota hai.

## Practice

1. `menu:1` ki do calls kya print karti hain?

:::answer
Pehli `miss menu:1 fill=idli` hai. Doosri `hit menu:1=idli` hai. Store sirf miss par padha jaata hai. Cache app bharti hai. Stale tab hota hai jab store badle aur cache na mite. TTL is program mein nahi hai.
:::

2. Rate 2 par teesri request kya hai, aur lock ki doosri line kya hai?

:::answer
Teesri request `rate limited` hai. Ginti 2 par rukti hai. Lock ki doosri line `lock busy seat:A1` hai. Unlock sirf `req-1` kar sakta hai. Time window simulate nahi hui. Fixed window ke kinare par burst ho sakta hai.
:::

## Interview Q&A

:::qa
Cache-aside ka flow kya hai?
---
App pehle cache dekhti hai. Miss par store padhti hai aur cache mein value rakh deti hai. Doosri baar hit hota hai aur store nahi chhuta. Cache khud store ko nahi jaanti. Fayda tez read hai. Nuksan stale value hai jab store badle aur cache na mite. Is program mein TTL nahi hai aur store badalta nahi, isliye hit hamesha idli hai.
:::

:::qa
Lock ki value sirf 1 kyun nahi honi chahiye?
---
Owner ka naam value mein hona chahiye. Bina owner ke `DEL` kisi aur ka lock gira sakta hai, expire ke baad. Compare karke delete karo. TTL chahiye taaki crash hua owner seat hamesha busy na chhode. Yeh code ek map hai, kai machines nahi. Do JVM nahi chale.
:::

:::qa
Fixed window ka burst kya hai?
---
Window ke aakhri pal mein do aur agle window ke pehle pal mein do, limit 2 hone par bhi chaar paas ho sakti hain. Yeh known nuksan hai. Sliding window har request ka time rakhti hai aur yeh burst kam karti hai. Humne sirf count dikhaya hai, time nahi. 2 padhai ki limit hai.
:::

:::qa
Yeh shared Redis kyun nahi hai?
---
Ek Java map hai. Doosri machine ise nahi dekhti. Distributed lock ka shape hai, do processes nahi chale. Comment `concept-model` hai. Sliding window, TTL, aur HTTP 429 code mein nahi hain. Cache copy hai aur store source hai. Business row in helpers mein nahi hai.
:::
