---
title: "Redis"
slug: redis
section: sql
description: "Redis ek in-memory store hai. INSERT OR REPLACE ke baad menu:1 ki value masala-dosa hai. Table source rehti hai."
tags: ["sql","redis","cache"]
code: none
---

## Why it matters

Agar har request seedhe `users` table ko padhe, to database jaldi bottleneck ban jaata hai kyunki wahi rows baar-baar maangi jaati hain. Frequently read data ko memory mein ek key ke neeche rakhne se agali requests database tak jaaye bina hi jawab paa leti hain. Real-world job mein user profiles, menus, aur sessions isi cache layer se serve hote hain; interviews mein poochha jaata hai ki cache miss par kya hota hai aur table update hone ke baad bhi purani value cache mein kyun atki rehti hai.

## Definition

**Redis** ek in-memory key-value store hai jahan data RAM mein rehta hai—key ek lookup naam hai (jaise `menu:1`) aur value uske neeche store kiya gaya data hai (jaise `dosa`). Live Redis server par `GET menu:1` `dosa` lautaata hai, aur `SET` usi key par nayi value overwrite kar deta hai.

Kyunki is build mein Redis server nahi hai, isliye checked query ek SQL `cache` table use karti hai jahan `key` primary key hai aur `value` stored string. Bilkul jaise Redis mein `SET` nayi duplicate row jodne ke bajay existing key ki value replace karta hai (unlike `INSERT`), yahan bhi har key ke liye sirf ek hi row hoti hai.

Jab app cache se `user:7` maangti hai aur woh key nahi milti, to use **cache miss** kehte hain. Tab app `users` table se row padhti hai, use cache mein store karti hai, aur wapas lautaati hai. Jab Redis **cache layer** ke roop mein use hota hai, tab MySQL ya Postgres hi source of truth rehte hain; halanki RDB snapshots aur AOF persistence ke saath Redis specialized workloads (jaise sessions, rate limiters, ya real-time leaderboards) ke liye primary store bhi ban sakta hai.

Jab table mein data badal jaaye lekin cache mein purani value padi ho, to use **stale** cache kehte hain. Table update ke baad key ko `DEL` ya nayi value `SET` karni hoti hai, warna `GET` purana data dikhata rahega. `EXPIRE` se key par **TTL** (time-to-live) lagane par kuch seconds baad key khud mit jaati hai aur agla request fresh data laata hai.

Redis sirf plain strings nahi rakhta—iske 5 core **data structures** hain: `STRING` (`SET menu:1 dosa`), `HASH` (`HSET user:7 name Asha`), `LIST` (queue/feed ke liye `LPUSH`/`RPOP`), `SET` (unique tags ke liye `SADD`), aur **`ZSET` (Sorted Set)**—jo ek **live leaderboard** ki tarah har member ko uske numeric score ke hisaab se automatically sorted rakhta hai (`ZADD`, `ZRANGE ... REV WITHSCORES`). Jab RAM (`maxmemory`) bhar jaati hai, to **eviction policies** decide karti hain ki kya hatega: `allkeys-lru` sabse kam use hui keys hatata hai, `volatile-ttl` jiska TTL sabse kam bacha ho use hatata hai, aur `noeviction` nayi writes par error deta hai.

:::diagram
title: Cache first, table on a miss
caption: The app asks the cache for user:7 first. On a miss it reads the users table, stores that row in the cache, and returns the row. As a cache, Redis backs the table rather than replacing it.
lane: app | cache user:7 | miss
lane: app | users table | fill cache | return row
:::

Redis ke core commands seedhe hain—`SET`, `GET`, `DEL`, `EXPIRE`, `HSET`, aur `ZADD`—aur checked query `GET` ko SQL lookup ki tarah dikhati hai.

## Example

Har request par DB padhne ya ek hi process ke local variable mein data rakhne (jo doosre server ko nahi dikhta) ke bajay shared in-memory Redis store sabhi app servers ko ek hi tez copy deta hai. Neeche 5-item menu/leaderboard data par 4 worked examples hain (SQLite aur Redis CLI).

**Example 1 (SQLite — 5-row `cache` table & `INSERT OR REPLACE`):**

| key | value |
| --- | --- |
| menu:1 | dosa |
| menu:2 | idli |
| menu:3 | vada |
| menu:4 | thali |
| menu:5 | upma |

```sql
-- Dialect: SQLite
CREATE TABLE cache (key TEXT PRIMARY KEY, value TEXT NOT NULL);
INSERT INTO cache VALUES ('menu:1','dosa'),('menu:2','idli'),('menu:3','vada'),('menu:4','thali'),('menu:5','upma');
INSERT OR REPLACE INTO cache VALUES ('menu:1', 'masala-dosa');
SELECT key, value FROM cache WHERE key IN ('menu:1', 'menu:2', 'menu:4') ORDER BY key;
```

**Expected output**

```output
key|value
menu:1|masala-dosa
menu:2|idli
menu:4|thali
```

`INSERT OR REPLACE` SQL mein Redis ke `SET` ki tarah kaam karta hai: duplicate key par error dene ke bajay `menu:1` ki value overwrite kar deta hai.

**Example 2 (Redis CLI — `STRING` & `HASH` on 5 keys):**

```bash
# Engine: Redis CLI
SET menu:1 "dosa"
HSET user:7 name "Asha" role "pro" city "Pune"
GET menu:1
HGETALL user:7
```

```output
"dosa"
1) "name"
2) "Asha"
3) "role"
4) "pro"
5) "city"
6) "Pune"
```

**Example 3 (Redis CLI — `ZSET` Sorted Set leaderboard across 5 players):**

```bash
# Engine: Redis CLI
ZADD leaderboard 120 "Asha" 95 "Rahul" 150 "Meera" 80 "Kabir" 135 "Sara"
ZRANGE leaderboard 0 2 REV WITHSCORES
```

```output
1) "Meera"
2) "150"
3) "Sara"
4) "135"
5) "Asha"
6) "120"
```

`ZSET` har player ko score ke hisaab se sorted rakhta hai, isliye top-3 leaderboard query bina table scan ke turant result deti hai.

**Example 4 (Redis CLI — `EXPIRE` TTL & `allkeys-lru` eviction):**

```bash
# Engine: Redis CLI
SET session:42 "active" EX 300
CONFIG SET maxmemory 256mb
CONFIG SET maxmemory-policy allkeys-lru
```

`EX 300` key ko 300 seconds baad auto-delete kar deta hai, aur `allkeys-lru` RAM bharne par sabse kam recently used keys ko evict karta hai.

## Dry run

Example 1 mein `cache` table 5 keys (`menu:1` se `menu:5`) se shuru hoti hai. `INSERT OR REPLACE` `menu:1` ko `dosa` se `masala-dosa` mein update karta hai bina duplicate row banaye, isliye `SELECT` 3 rows lautaata hai: `menu:1|masala-dosa`, `menu:2|idli`, aur `menu:4|thali`.

App `user:7` maange aur cache khaali ho, to miss hai. App `users` table padhti hai, row cache mein rakhti hai, aur row lautaati hai. Agla `GET` seedha cache se aata hai. Beech mein table ka naam badla aur `DEL` nahi hua, to `GET` purana naam dega. `EXPIRE` ke baad key gayab hai; agla `GET` miss hai, aur app table pe wapas jaati hai.

MySQL aur Postgres woh `users` table hain jin par aap bharosa karte ho. Redis unki tez copy hai. SQLite is build mein `cache` table chalata hai kyunki Redis server yahan nahi hai.

## Common mistakes

- Redis ko akeli sachai maan lena. Table source hai. Cache copy hai. Crash pe copy jaa sakti hai.
- SET ko INSERT samajhna. SET usi key ki value badalti hai. Woh doosri row nahi jodti.
- Table update ke baad key chhod dena. GET purani value deta rahega. DEL ya naya SET chahiye.
- Is pipe table ko Redis server ka output keh dena. Build SQL check karti hai. GET tab chalta hai jab server ho.

## Summary

- Redis ek in-memory store hai. Key ke neeche value rehti hai—Example 1 mein `INSERT OR REPLACE` ke baad `menu:1` par `masala-dosa` rehta hai (bilkul jaise `SET` existing key ko overwrite karta hai).
- Is build mein Redis server nahi hai, isliye Example 1 SQLite `cache` table se `GET`/`SET` verify karta hai (`menu:1|masala-dosa`, `menu:2|idli`, `menu:4|thali`).
- Miss par app table padhti hai, cache bharti hai, aur row lautaati hai. Cache layer ke roop mein Redis table ki jagah nahi leta (halanki RDB/AOF ke saath specialized workloads ke liye primary store ho sakta hai).
- Doosri `SET` value replace karti hai, `INSERT` ki tarah nayi row nahi jodti.
- Table badalne par key `DEL` ya overwrite karo. MySQL aur Postgres source of truth hain; Redis tez copy hai.

## Practice

1. Example 1 ki output lines kya hain?

:::answer
Teen rows: `menu:1|masala-dosa`, `menu:2|idli`, aur `menu:4|thali`. `SELECT` chalne se pehle `INSERT OR REPLACE` ne `menu:1` ko `dosa` se `masala-dosa` mein update kar diya tha.
:::

2. SET menu:1 idli kare to kitni rows bachti hain?

:::answer
Ek row. Primary key doosri row nahi banne deti. Value masala-dosa se idli ho jaati hai. INSERT same key pe error deta hai. SET replace karti hai.
:::

3. user:7 cache mein na ho to app kya karti hai?

:::answer
Yeh miss hai. App users table padhti hai, row cache mein rakhti hai, aur wahi row lautaati hai. Cache table ki jagah nahi leti. Agla GET seedha key se aata hai.
:::

4. Table ka naam badla aur key chhod di. GET kya bolega?

:::answer
GET purana naam bolega. Value stale hai. DEL key hata deta hai, ya SET naya naam likh deta hai. Bina uske cache jhoot bolti rehti hai.
:::

## Interview Q&A

:::qa
Example 1 `menu:1` ke liye kya lautaata hai?
---
`INSERT OR REPLACE` ke `menu:1` ko overwrite karne ke baad, Example 1 `menu:1|masala-dosa` (aur `menu:2|idli`, `menu:4|thali`) lautaata hai, jo dikhata hai ki `GET` se pehle `SET` value replace karta hai.
:::

:::qa
Doosri SET aur INSERT mein farak kya hai?
---
`INSERT` duplicate key par error deta hai, jabki `SET` usi key ki value overwrite karta hai.
:::

:::qa
user:7 par cache miss kya hai?
---
Key cache mein nahi milti, isliye app `users` table padh kar cache bharti hai aur row lautaati hai.
:::

:::qa
Stale value kya hoti hai?
---
Jab table update ho jaaye aur cache mein purani value atki rahe, to use stale kehte hain.
:::

:::qa
DEL aur EXPIRE mein farak kya hai?
---
`DEL` key turant hatata hai, jabki `EXPIRE` seconds ka TTL lagakar key ko baad mein auto-delete karta hai.
:::

:::qa
Redis mein STRING aur HASH kab use karte hain?
---
`STRING` single value (`menu:1`) ke liye aur `HASH` object fields (`user:7` ke `name`, `role`) ke liye use hota hai.
:::

:::qa
LIST aur SET mein farak kya hai?
---
`LIST` ordered queue/feed (`LPUSH`/`RPOP`) rakhti hai, jabki `SET` unordered unique items (`SADD`) rakhta hai.
:::

:::qa
ZSET (Sorted Set) kab kaam aata hai?
---
`ZSET` har member ko score ke hisaab se sorted rakhta hai, jo live leaderboards (`ZADD`, `ZRANGE ... REV WITHSCORES`) ke liye ideal hai.
:::

:::qa
Eviction policies kya karti hain?
---
`maxmemory` bharne par `allkeys-lru` kam use hui keys hatata hai, `volatile-ttl` jald expire hone wali keys hatata hai, aur `noeviction` error deta hai.
:::

:::qa
Crash par kya kho sakta hai?
---
Sirf RAM mein rakha data kho sakta hai; RDB snapshots aur AOF logs disk persistence dete hain.
:::

:::qa
MySQL aur Postgres is architecture mein kahan hain?
---
Cache pattern mein woh source of truth rehte hain jinhe app cache miss par padhti hai.
:::

:::qa
SQL cache table mein key primary key kyun hai?
---
Taaki har key ke liye sirf ek row rahe, bilkul Redis key-value pair ki tarah; duplicate `INSERT` error deta hai jabki `INSERT OR REPLACE` value overwrite karta hai.
:::

:::qa
Build SQLite query kyun chalati hai?
---
CI runner mein Redis server nahi hai, isliye SQL lookup `GET` ka behavior model karta hai.
:::

:::qa
Kya Redis database ki jagah le sakta hai?
---
Cache layer ke roop mein MySQL/Postgres source rehte hain, lekin RDB/AOF ke saath Redis sessions, rate limiters, ya leaderboards ke liye primary store bhi ban sakta hai.
:::

:::qa
Cached keys par TTL (`EXPIRE`) kyun lagana chahiye?
---
TTL lagane se agar kabhi invalidation `DEL` miss bhi ho jaaye to key apne aap expire ho jaati hai, jisse stale data zyada der nahi rehta aur RAM bhi free hoti rehti hai.
:::

### Interview me ye bolo:

- "Redis ek in-memory key-value store hai jo cache-aside pattern mein cache miss par MySQL/Postgres se data laakar cache bharta hai—table source of truth rehti hai."
- "Table update hone par cache stale ho sakti hai, isliye `DEL`/`SET` se invalidate karein aur safety net ke liye `EXPIRE` TTL lagayein."
- "Redis ke 5 core structures (`STRING`, `HASH`, `LIST`, `SET`, `ZSET`) hain—`ZSET` score-ordered leaderboards ke liye aur `allkeys-lru` `maxmemory` eviction ke liye use hota hai."

## Problems

Yeh pages us SQL lookup ke hain jo build check karti hai. Redis server yahan nahi chalta. Key, primary key, aur SELECT in docs mein hain. MySQL aur Postgres source table ke liye hain.

1. [SQLite CREATE TABLE](https://www.sqlite.org/lang_createtable.html)
2. [SQLite SELECT](https://www.sqlite.org/lang_select.html)
3. [PostgreSQL constraints](https://www.postgresql.org/docs/current/ddl-constraints.html)
4. [PostgreSQL SELECT](https://www.postgresql.org/docs/current/sql-select.html)
5. [MySQL SELECT](https://dev.mysql.com/doc/refman/8.4/en/select.html)
6. [MySQL CREATE TABLE](https://dev.mysql.com/doc/refman/8.4/en/create-table.html)
