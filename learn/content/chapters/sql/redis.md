---
title: "Redis"
slug: redis
section: sql
description: "Redis ek in-memory store hai. Key menu:1 ki value dosa hai. Table source rehti hai."
tags: ["sql","redis","cache"]
code: none
---

## Why it matters

Agar har request seedhe `users` table ko padhe, to database jaldi bottleneck ban jaata hai kyunki wahi rows baar-baar maangi jaati hain. Frequently read data ko memory mein ek key ke neeche rakhne se agali requests database tak jaaye bina hi jawab paa leti hain. Real-world job mein user profiles, menus, aur sessions isi cache layer se serve hote hain; interviews mein poochha jaata hai ki cache miss par kya hota hai aur table update hone ke baad bhi purani value cache mein kyun atki rehti hai.

## Definition

**Redis** ek in-memory key-value store hai jahan data RAM mein rehta hai—key ek lookup naam hai (jaise `menu:1`) aur value uske neeche store kiya gaya data hai (jaise `dosa`). Live Redis server par `GET menu:1` `dosa` lautaata hai, aur `SET` usi key par nayi value overwrite kar deta hai.

Kyunki is build mein Redis server nahi hai, isliye checked query ek SQL `cache` table use karti hai jahan `key` primary key hai aur `value` stored string. Bilkul jaise Redis mein `SET` nayi duplicate row jodne ke bajay existing key ki value replace karta hai (unlike `INSERT`), yahan bhi har key ke liye sirf ek hi row hoti hai.

Jab app cache se `user:7` maangti hai aur woh key nahi milti, to use **cache miss** kehte hain. Tab app `users` table se row padhti hai, use cache mein store karti hai, aur wapas lautaati hai. Cache kabhi bhi database table ki jagah nahi leta—MySQL ya Postgres hi source of truth rehte hain, aur Redis sirf unki tez copy hai.

Jab table mein data badal jaaye lekin cache mein purani value padi ho, to use **stale** cache kehte hain. Table update ke baad key ko `DEL` ya nayi value `SET` karni hoti hai, warna `GET` purana data dikhata rahega. `EXPIRE` se key par **TTL** (time-to-live) lagane par kuch seconds baad key khud mit jaati hai aur agla request fresh data laata hai. Is course mein asli source relational table hi hai.

:::diagram
title: Cache first, table on a miss
caption: The app asks the cache for user:7 first. On a miss it reads the users table, stores that row in the cache, and returns the row. The cache does not replace the table.
lane: app | cache user:7 | miss
lane: app | users table | fill cache | return row
:::

Redis ke core commands seedhe hain—`SET`, `GET`, `DEL`, aur `EXPIRE`—aur checked query `GET` ko SQL lookup ki tarah dikhati hai.

## Example

Brute force har request pe users table padhta hai. Better step value ko ek process ke variable mein yaad rakhta hai. Woh variable process ke saath mar jaata hai, aur doosra process use nahi dekhta. Optimal step shared in-memory store hai: ek key, ek value, aur miss pe table. Build jo chalati hai woh SQL lookup hai, `menu:1` se `dosa`.

Cache row jise SQL runner check kar sakta hai. Key menu:1 hai aur value dosa hai.

| key | value |
| --- | --- |
| menu:1 | dosa |

```sql
CREATE TABLE cache (key TEXT PRIMARY KEY, value TEXT NOT NULL);
INSERT INTO cache VALUES ('menu:1', 'dosa');
SELECT key, value FROM cache WHERE key = 'menu:1';
```

**Expected output**

```output
key|value
menu:1|dosa
```

CREATE TABLE cache banata hai. key primary key hai. value zaroori hai. INSERT `menu:1` aur `dosa` daalta hai. SELECT usi key se padhta hai. Output ek line hai. Redis server pe GET `menu:1` yahi `dosa` lautaata. Yahan server nahi hai, isliye pipe table proof hai.

Doosri SET `menu:1` ko `idli` kar degi. Primary key nayi row nahi banne deti. Value replace hoti hai. SELECT phir ek hi line dikhata, `idli`. INSERT same key pe error hai, kyunki key pehle se hai. SET error nahi deti. Woh likh deti hai.

Miss pe yeh row hoti hi nahi. App table padhti hai, phir INSERT ya SET se cache bharti hai. Diagram `user:7` ke liye yahi raasta dikhata hai. Cache hit pe table chup rehti hai. Hit tab hai jab key maujood ho aur value abhi bhi sach ho.

## Dry run

Key `menu:1`. Value `dosa`. SELECT WHERE key = 'menu:1' ek row laata hai. Header key|value hai. Line menu:1|dosa hai. Koi doosri key is script mein nahi hai.

App `user:7` maange aur cache khaali ho, to miss hai. App users table padhti hai, row cache mein rakhti hai, aur row lautaati hai. Agla GET seedha cache se aata hai. Beech mein table ka naam badla aur DEL nahi hua, to GET purana naam dega. EXPIRE ke baad key gayab hai. Agla GET miss hai, aur app table pe wapas jaati hai.

MySQL aur Postgres woh users table hain jise aap bharosa karte ho. Redis unki tez copy hai. SQLite is build mein cache table chalata hai, kyunki Redis server yahan nahi hai. Pipe table SQL ka result hai. GET Redis ka command hai.

## Common mistakes

- Redis ko akeli sachai maan lena. Table source hai. Cache copy hai. Crash pe copy jaa sakti hai.
- SET ko INSERT samajhna. SET usi key ki value badalti hai. Woh doosri row nahi jodti.
- Table update ke baad key chhod dena. GET purani value deta rahega. DEL ya naya SET chahiye.
- Is pipe table ko Redis server ka output keh dena. Build SQL check karti hai. GET tab chalta hai jab server ho.

## Summary

- Redis ek in-memory store hai. Key ke neeche value rehti hai. GET `menu:1` dosa lautaata.
- Is build mein server nahi hai. Checked query usi pair ki SQL lookup hai.
- Miss pe app table padhti hai, cache bharti hai, aur row lautaati hai. Cache table ki jagah nahi leti.
- Doosri SET value replace karti hai. INSERT ki tarah nayi row nahi jodti.
- Table badalne pe key DEL karo. MySQL aur Postgres source hain. Redis tez copy hai.

Agla course Spring hai. Wahan app database ko call karti hai, aur cache alag layer rehti hai.

## Practice

1. Is script ki output line kya hai?

:::answer
key menu:1 aur value dosa. SELECT usi key se padhta hai. Redis server hota to GET yahi dosa lautaata. Yahan proof SQL row hai.
:::

2. SET menu:1 idli kare to kitni rows bachti hain?

:::answer
Ek row. Primary key doosri row nahi banne deti. Value dosa se idli ho jaati hai. INSERT same key pe error deta hai. SET replace karti hai.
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
Redis kya hai?
---
Redis ek in-memory store hai. Data RAM mein rehta hai, key ke neeche. Is lesson mein key menu:1 hai aur value dosa hai. GET us value ko lautaata hai. Table ab bhi source hai.
:::

:::qa
GET menu:1 kya lautaata hai?
---
dosa. SQL lookup bhi wahi line dikhati hai, key menu:1 aur value dosa. Redis server is build mein nahi hai, isliye checked result pipe table hai. Server hota to GET wahi string deta.
:::

:::qa
Build SQL kyun chalati hai?
---
Is machine pe Redis server nahi hai. Jo pair server pe hota, wahi pair cache table mein hai. Build us SELECT ko check karti hai. GET ka matlab samajh aata hai, bina server ke.
:::

:::qa
user:7 pe miss kya hai?
---
App pehle cache se user:7 maangti hai. Key nahi milti. App users table padhti hai, row cache mein rakhti hai, aur row lautaati hai. Cache table ko replace nahi karti. Diagram yahi raasta dikhata hai.
:::

:::qa
Doosri SET kya karti hai?
---
Wahi key pe naya value likhti hai. Purana value hat jaata hai. Doosri row nahi banti, kyunki key primary hai. menu:1 dosa tha. SET idli kare to ab idli hai, ek hi row.
:::

:::qa
SET aur INSERT mein farak kya hai?
---
INSERT nayi row jodta hai. Same primary key pe INSERT error deta hai. SET usi key ki value replace karti hai aur error nahi deti. Cache mein replace chahiye, doosri copy nahi.
:::

:::qa
Table source kyun rehti hai?
---
Cache copy hai. Woh khali ho sakti hai, purani ho sakti hai, aur crash pe jaa sakti hai. MySQL aur Postgres woh table hain jisme row pehle likhi gayi. Redis tez padhai hai. Bina table ke sach ka pata nahi.
:::

:::qa
MySQL aur Postgres is picture mein kahan hain?
---
Dono source ho sakte hain. App unse row padhti hai jab cache miss ho. Redis unki jagah nahi leta. URL aur SQL unka hai. Cache key alag store mein hai. Dono ko ek database mat banao.
:::

:::qa
TTL kya karta hai?
---
EXPIRE key ko seconds deta hai. Samay poora hote hi key gayab ho jaati hai. Agla GET kuch nahi lautaata. App table padhti hai aur cache phir bharti hai. Bina TTL ke purani value tab tak rehti hai jab tak DEL na ho.
:::

:::qa
Table badli aur key reh gayi to kya hota hai?
---
GET purani value deta hai. Use stale kehte hain. Update ke baad DEL karo, ya naya SET karo. Bhool gaye to screen purana naam dikhati hai, jab table naya naam rakh chuki ho.
:::

:::qa
DEL kya karta hai?
---
DEL key hata deta hai. Agla GET miss hai. App table se row laati hai. SET naya value likhta hai. DEL tab sahi hai jab aap naya value abhi nahi rakhna chahte, sirf purana hatana chahte ho.
:::

:::qa
Crash pe kya kho sakta hai?
---
Sirf memory wali value kho sakti hai. RDB aur AOF disk pe likhte hain, phir bhi is course mein source table hai. Cache jaldi bhar sakti hai. App ko table se sach milta hai jab key na ho.
:::

:::qa
Stale value kya hai?
---
Stale woh value hai jo cache mein hai aur table mein ab nahi hai. Naam badal gaya, key purana naam rakhe. GET jhoot bolta hai. DEL ya naya SET use sach karta hai. Miss alag hai: miss pe key hoti hi nahi.
:::

:::qa
SQL key primary key kyun hai?
---
Ek key ki ek row honi chahiye, jaise Redis mein ek key ki ek value. Doosri INSERT error degi. SET jaisa replace SQL mein UPDATE hai. Primary key do dosa rows ek hi menu:1 pe nahi rehne deti.
:::

:::qa
Miss pe app ko kya karna chahiye?
---
Table padho. Row cache mein rakho. Row caller ko do. Khali cache ko sach mat banao. Agla request GET se chal sakta hai, jab tak value stale na ho jaye ya TTL khatam na ho.
:::

:::qa
Kya Redis is course mein database ki jagah le sakta hai?
---
Nahi. Redis tez copy hai. MySQL aur Postgres source hain. Diagram kehta hai cache table ki jagah nahi leta. Miss pe table padhi jaati hai. Cache akeli reh gayi to row ka koi pukka ghar nahi.
:::

## Problems

Yeh pages us SQL lookup ke hain jo build check karti hai. Redis server yahan nahi chalta. Key, primary key, aur SELECT in docs mein hain. MySQL aur Postgres source table ke liye hain.

1. [SQLite CREATE TABLE](https://www.sqlite.org/lang_createtable.html)
2. [SQLite SELECT](https://www.sqlite.org/lang_select.html)
3. [PostgreSQL constraints](https://www.postgresql.org/docs/current/ddl-constraints.html)
4. [PostgreSQL SELECT](https://www.postgresql.org/docs/current/sql-select.html)
5. [MySQL SELECT](https://dev.mysql.com/doc/refman/8.4/en/select.html)
6. [MySQL CREATE TABLE](https://dev.mysql.com/doc/refman/8.4/en/create-table.html)
