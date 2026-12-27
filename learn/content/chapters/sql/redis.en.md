---
title: "Redis"
slug: redis
section: sql
description: "Redis is an in-memory store. After INSERT OR REPLACE, menu:1 holds masala-dosa. The table stays the source."
tags: ["sql","redis","cache"]
code: none
---

## Why it matters

If every incoming request hits the `users` table directly, the database quickly becomes a bottleneck because the same rows are fetched over and over. Keeping frequently read items in memory under a fast lookup key lets subsequent requests skip the database entirely. In a real-world job, user profiles, menus, and sessions are served from this cache layer; in interviews, you will be asked what happens on a cache miss and why a stale value lingers after the underlying table changes.

## Definition

**Redis** is an in-memory key-value store where data lives in RAM—a key is a lookup name (such as `menu:1`), and a value is the data stored under it (such as `dosa`). On a live Redis server, `GET menu:1` returns `dosa`, and `SET` overwrites that key with a new value.

Because this build has no Redis server, the checked query uses a SQL `cache` table with `key` as the primary key and `value` as the stored string. Just like Redis `SET` replaces an existing key's value rather than adding a duplicate row (unlike `INSERT`), each key maps to at most one entry.

When the app checks the cache for `user:7` and the key is absent, that is a **cache miss**. The app falls back to the `users` table, writes the fetched row into the cache, and returns it. When used as a **cache layer**, Redis backs MySQL or Postgres rather than replacing the relational source of truth—though with RDB snapshots and AOF persistence, teams also use Redis as a primary store for specialized workloads like sessions, rate limiters, and real-time leaderboards.

A cached value becomes **stale** when the table changes while the cache still holds the old string. After updating the table, you must either `DEL` the key or `SET` the updated value, or future `GET` calls will serve outdated data. You can also set a **TTL** (time-to-live) with `EXPIRE` so the key automatically vanishes after a number of seconds, forcing the next request to refresh from the table.

Redis supports five core **data structures** (not just plain strings): `STRING` (`SET menu:1 dosa`), `HASH` (`HSET user:7 name Asha`), `LIST` (`LPUSH`/`RPOP` for queues), `SET` (`SADD` for unique tags), and **`ZSET` (Sorted Set)**—which works like a **live leaderboard**, keeping members sorted by numeric score (`ZADD`, `ZRANGE ... REV WITHSCORES`). When RAM fills up (`maxmemory`), **eviction policies** decide what to drop: `allkeys-lru` evicts least recently used keys, `volatile-ttl` drops keys closest to expiring, and `noeviction` returns errors on new writes.

:::diagram
title: Cache first, table on a miss
caption: The app asks the cache for user:7 first. On a miss it reads the users table, stores that row in the cache, and returns the row. As a cache, Redis backs the table rather than replacing it.
lane: app | cache user:7 | miss
lane: app | users table | fill cache | return row
:::

The core commands are concise—`SET`, `GET`, `DEL`, `EXPIRE`, `HSET`, and `ZADD`—and the checked query in this chapter mirrors `GET` as a simple SQL lookup.

## Example

Instead of hitting the database on every request or caching in a single-process variable (which other app servers cannot see), a shared in-memory Redis store gives every server the same fast copy. Below are 4 worked examples on 5-item menu and leaderboard data (SQLite and Redis CLI).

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

`INSERT OR REPLACE` mirrors Redis `SET` in SQL: instead of failing on a duplicate key, it overwrites `menu:1`.

**Example 2 (Redis CLI — `STRING` & `HASH` across 5 keys):**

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

`ZSET` keeps all 5 players sorted by score automatically, so top-3 queries return immediately without a table scan.

**Example 4 (Redis CLI — `EXPIRE` TTL & `allkeys-lru` eviction):**

```bash
# Engine: Redis CLI
SET session:42 "active" EX 300
CONFIG SET maxmemory 256mb
CONFIG SET maxmemory-policy allkeys-lru
```

`EX 300` auto-deletes the key after 300 seconds, and `allkeys-lru` evicts the least recently used keys when RAM hits `maxmemory`.

## Dry run

In Example 1, `cache` starts with 5 keys (`menu:1` through `menu:5`). `INSERT OR REPLACE` updates `menu:1` from `dosa` to `masala-dosa` without adding a duplicate row, so `SELECT` returns 3 rows: `menu:1|masala-dosa`, `menu:2|idli`, and `menu:4|thali`.

The app asks for `user:7` and the cache is empty, so that is a miss. The app reads the `users` table, stores the row in the cache, and returns the row. The next `GET` comes straight from the cache. If the name in the table changed in between and nobody ran `DEL`, `GET` returns the old name. After `EXPIRE`, the key is gone; the next `GET` is a miss, and the app goes back to the table.

MySQL and Postgres are the `users` table you trust. Redis is their fast copy. SQLite runs the `cache` table in this build because there is no Redis server here.

## Common mistakes

- Treating Redis as the only truth. The table is the source. The cache is a copy. A crash can take the copy.
- Treating SET as INSERT. SET changes the value of that key. It does not add a second row.
- Leaving the key after the table update. GET keeps returning the old value. You need DEL or a new SET.
- Calling this pipe table the output of a Redis server. The build checks SQL. GET runs when a server is there.

## Summary

- Redis is an in-memory store. A value lives under a key—after `INSERT OR REPLACE` in Example 1, `menu:1` holds `masala-dosa` (just like `SET` overwrites an existing key).
- This build has no Redis server, so Example 1 verifies `GET`/`SET` behavior with a SQLite `cache` table (`menu:1|masala-dosa`, `menu:2|idli`, `menu:4|thali`).
- On a cache miss the app reads the table, fills the cache, and returns the row. As a cache layer, Redis does not replace the table (though with RDB/AOF it can serve as a primary store for specialized workloads).
- A second `SET` replaces the value instead of adding a duplicate row the way `INSERT` would.
- `DEL` or overwrite the key after the table changes; MySQL and Postgres are the source of truth, and Redis is the fast copy.

## Practice

1. What are the output lines of Example 1?

:::answer
Three rows: `menu:1|masala-dosa`, `menu:2|idli`, and `menu:4|thali`. `INSERT OR REPLACE` updated `menu:1` from `dosa` to `masala-dosa` before the `SELECT` ran.
:::

2. If SET turns menu:1 into idli, how many rows remain?

:::answer
One row. The primary key blocks a second row. The value changes from masala-dosa to idli. INSERT on the same key is an error. SET replaces.
:::

3. What does the app do when user:7 is absent from the cache?

:::answer
That is a miss. The app reads the users table, stores the row in the cache, and returns that row. The cache does not take the table's place. The next GET comes from the key.
:::

4. The name in the table changed and the key was left behind. What does GET say?

:::answer
GET says the old name. The value is stale. DEL removes the key, or SET writes the new name. Without that, the cache keeps lying.
:::

## Interview Q&A

:::qa
What does Example 1 return for `menu:1`?
---
After `INSERT OR REPLACE` overwrites `menu:1`, Example 1 returns `menu:1|masala-dosa` (along with `menu:2|idli` and `menu:4|thali`), modeling how Redis `SET` replaces a key's value before `GET`.
:::

:::qa
How do SET and INSERT differ?
---
`INSERT` fails on a duplicate primary key, whereas `SET` overwrites the existing key's value.
:::

:::qa
What is a cache miss on user:7?
---
The key is absent from cache, so the app reads the `users` table, fills the cache, and returns the row.
:::

:::qa
What is a stale value?
---
A value left in cache after the underlying table updated; fix it with `DEL`, `SET`, or a TTL.
:::

:::qa
How do DEL and EXPIRE differ?
---
`DEL` removes a key immediately, while `EXPIRE` sets a TTL in seconds so the key auto-deletes later.
:::

:::qa
When do you use STRING vs HASH in Redis?
---
Use `STRING` for a single value (`menu:1`) and `HASH` for object fields (`user:7` name and role).
:::

:::qa
How do LIST and SET differ?
---
`LIST` stores an ordered queue or feed (`LPUSH`/`RPOP`), while `SET` stores unique unordered items (`SADD`).
:::

:::qa
When is ZSET (Sorted Set) useful?
---
`ZSET` keeps members sorted by numeric score, ideal for live leaderboards (`ZADD`, `ZRANGE ... REV WITHSCORES`).
:::

:::qa
What do eviction policies do?
---
When `maxmemory` fills up, `allkeys-lru` drops least recently used keys, `volatile-ttl` drops keys nearest expiration, and `noeviction` errors on new writes.
:::

:::qa
What can a crash lose?
---
Data only in RAM can be lost on crash; RDB snapshots and AOF logs add disk persistence.
:::

:::qa
Where do MySQL and Postgres fit in this architecture?
---
In a cache-aside setup, they remain the source of truth that the app reads on a cache miss.
:::

:::qa
Why is key the primary key in the SQL cache table?
---
So each key maps to at most one row, matching Redis key-value uniqueness; duplicate `INSERT` errors while `INSERT OR REPLACE` overwrites.
:::

:::qa
Why does the build run SQLite here?
---
There is no Redis server in CI, so the SQLite `cache` table lookup models `GET` and `SET` behavior deterministically.
:::

:::qa
Can Redis replace the database?
---
As a cache layer, MySQL or Postgres stays the source of truth; with RDB/AOF persistence, Redis can also serve as a primary store for sessions, rate limiters, or leaderboards.
:::

:::qa
Why should cached keys use a TTL (`EXPIRE`)?
---
Setting a TTL ensures keys auto-expire even if an invalidation `DEL` is missed, capping how long stale data can linger and freeing RAM automatically.
:::

### Say this in the interview:

- "Redis is an in-memory store that acts as a cache-aside layer over MySQL or Postgres—on a cache miss, the app reads the table, populates Redis, and returns the row."
- "When the database changes, cached keys become stale unless you invalidate them with `DEL`/`SET` and cap staleness with `EXPIRE` TTLs."
- "Redis provides five core data structures (`STRING`, `HASH`, `LIST`, `SET`, `ZSET`)—for example, `ZSET` powers score-sorted leaderboards, and `allkeys-lru` evicts least-recently-used keys at `maxmemory`."

## Problems

These pages cover the SQL lookup the build checks. A Redis server does not run here. The key, the primary key, and SELECT are in these docs. MySQL and Postgres are here for the source table.

1. [SQLite CREATE TABLE](https://www.sqlite.org/lang_createtable.html)
2. [SQLite SELECT](https://www.sqlite.org/lang_select.html)
3. [PostgreSQL constraints](https://www.postgresql.org/docs/current/ddl-constraints.html)
4. [PostgreSQL SELECT](https://www.postgresql.org/docs/current/sql-select.html)
5. [MySQL SELECT](https://dev.mysql.com/doc/refman/8.4/en/select.html)
6. [MySQL CREATE TABLE](https://dev.mysql.com/doc/refman/8.4/en/create-table.html)
