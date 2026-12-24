---
title: "Redis"
slug: redis
section: sql
description: "Redis is an in-memory store. The key menu:1 holds dosa. The table stays the source."
tags: ["sql","redis","cache"]
code: none
---

## Why it matters

If every incoming request hits the `users` table directly, the database quickly becomes a bottleneck because the same rows are fetched over and over. Keeping frequently read items in memory under a fast lookup key lets subsequent requests skip the database entirely. In a real-world job, user profiles, menus, and sessions are served from this cache layer; in interviews, you will be asked what happens on a cache miss and why a stale value lingers after the underlying table changes.

## Definition

**Redis** is an in-memory key-value store where data lives in RAM—a key is a lookup name (such as `menu:1`), and a value is the data stored under it (such as `dosa`). On a live Redis server, `GET menu:1` returns `dosa`, and `SET` overwrites that key with a new value.

Because this build has no Redis server, the checked query uses a SQL `cache` table with `key` as the primary key and `value` as the stored string. Just like Redis `SET` replaces an existing key's value rather than adding a duplicate row (unlike `INSERT`), each key maps to at most one entry.

When the app checks the cache for `user:7` and the key is absent, that is a **cache miss**. The app falls back to the `users` table, writes the fetched row into the cache, and returns it. The cache never replaces the database table—MySQL or Postgres remains the source of truth, and Redis is simply the fast copy.

A cached value becomes **stale** when the table changes while the cache still holds the old string. After updating the table, you must either `DEL` the key or `SET` the updated value, or future `GET` calls will serve outdated data. You can also set a **TTL** (time-to-live) with `EXPIRE` so the key automatically vanishes after a number of seconds, forcing the next request to refresh from the table. While Redis supports disk persistence via RDB and AOF, the relational table remains the authoritative source here.

:::diagram
title: Cache first, table on a miss
caption: The app asks the cache for user:7 first. On a miss it reads the users table, stores that row in the cache, and returns the row. The cache does not replace the table.
lane: app | cache user:7 | miss
lane: app | users table | fill cache | return row
:::

The core commands are concise—`SET key value`, `GET key`, `DEL key`, and `EXPIRE key seconds`—and the checked query in this chapter mirrors `GET` as a simple SQL lookup.

## Example

Brute force reads the users table on every request. The better step remembers the value in a variable inside one process. That variable dies with the process, and a second process cannot see it. The optimal step is a shared in-memory store: one key, one value, and the table on a miss. What the build runs is the SQL lookup, from `menu:1` to `dosa`.

The cache row the SQL runner can check. The key is menu:1 and the value is dosa.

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

CREATE TABLE builds `cache`. INSERT stores `menu:1` and `dosa`. SELECT reads that key, and the pipe table is the proof. There is no Redis server here. A second SET would replace `dosa` with `idli` in that same row. INSERT on the same key errors. On a miss the row is absent, the app reads the users table, and then it fills the cache. The diagram shows that road for `user:7`.

## Dry run

The key is `menu:1`. The value is `dosa`. SELECT WHERE key = 'menu:1' returns one row. The header is key|value. The line is menu:1|dosa. This script has no second key.

The app asks for `user:7` and the cache is empty, so that is a miss. The app reads the users table, stores the row in the cache, and returns the row. The next GET comes straight from the cache. If the name in the table changed in between and nobody ran DEL, GET returns the old name. After EXPIRE the key is gone. The next GET is a miss, and the app goes back to the table.

MySQL and Postgres are the users table you trust. Redis is their fast copy. SQLite runs the cache table in this build, because there is no Redis server here. The pipe table is the SQL result. GET is the Redis command.

## Common mistakes

- Treating Redis as the only truth. The table is the source. The cache is a copy. A crash can take the copy.
- Treating SET as INSERT. SET changes the value of that key. It does not add a second row.
- Leaving the key after the table update. GET keeps returning the old value. You need DEL or a new SET.
- Calling this pipe table the output of a Redis server. The build checks SQL. GET runs when a server is there.

## Summary

- Redis is an in-memory store. A value lives under a key. GET `menu:1` returns dosa.
- This build has no server. The checked query is the SQL lookup of that same pair.
- On a miss the app reads the table, fills the cache, and returns the row. The cache does not take the table's place.
- A second SET replaces the value. It does not add a new row the way INSERT does.
- DEL the key after the table changes. MySQL and Postgres are the source. Redis is the fast copy.

The next course is Spring. The app calls the database there, and the cache stays a separate layer.

## Practice

1. What is the output line of this script?

:::answer
The key is menu:1 and the value is dosa. The SELECT reads that key. On a Redis server, GET would return this dosa. The proof here is the SQL row.
:::

2. If SET turns menu:1 into idli, how many rows remain?

:::answer
One row. The primary key blocks a second row. The value changes from dosa to idli. INSERT on the same key is an error. SET replaces.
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
What is Redis?
---
Redis is an in-memory store. The data lives in RAM under a key. In this lesson menu:1 holds dosa, and the table is still the source.
:::

:::qa
What does GET menu:1 return?
---
It returns dosa. The SQL lookup shows the same line. This build has no Redis server, so the checked result is the pipe table.
:::

:::qa
Why does the build run SQL?
---
There is no Redis server here. The pair that would live on the server lives in the cache table, and the build checks that SELECT.
:::

:::qa
What is a miss on user:7?
---
The app asks the cache first and the key is absent. It reads the users table, stores the row, and returns it. The cache does not replace the table.
:::

:::qa
What does a second SET do?
---
It writes a new value on the same key. menu:1 was dosa. After SET idli it is idli, still one row, because the key is primary.
:::

:::qa
What is the difference between SET and INSERT?
---
INSERT adds a row and errors on a duplicate primary key. SET replaces the value of that key. A cache wants the replace.
:::

:::qa
Why does the table stay the source?
---
The cache can be empty, old, or lost in a crash. MySQL and Postgres hold the row that was written first. Redis is the fast read.
:::

:::qa
Where do MySQL and Postgres sit in this picture?
---
Either one can be the source the app reads on a miss. Redis does not take their place. The cache key lives in a separate store.
:::

:::qa
What does TTL do?
---
EXPIRE gives the key a number of seconds. When the time is up, the key is gone and the next GET returns nothing. The app reads the table again.
:::

:::qa
What happens when the table changes and the key remains?
---
GET returns the old value, so the value is stale. After the update, DEL the key or SET the new name. Otherwise the screen shows the old name.
:::

:::qa
What does DEL do?
---
DEL removes the key. The next GET is a miss, and the app loads the row from the table. SET is the call that writes a new value instead.
:::

:::qa
What can a crash lose?
---
A value that lives only in memory can disappear. RDB and AOF write to disk, and in this course the source is still the table.
:::

:::qa
What is a stale value?
---
A stale value sits in the cache after the table has moved on. The name changed and the key still holds the old name. A miss is a key that is absent.
:::

:::qa
Why is the SQL key a primary key?
---
One key should have one row, the way one Redis key has one value. A second INSERT errors. UPDATE is the SQL form of replacing the value.
:::

:::qa
What should the app do on a miss?
---
Read the table, store the row in the cache, and return the row. An empty cache is not the truth. The next request can use GET until the value goes stale.
:::

:::qa
Can Redis replace the database in this course?
---
Redis is the fast copy. MySQL and Postgres are the source. On a miss the table is read. The cache does not take the table's place.
:::

## Problems

These pages cover the SQL lookup the build checks. A Redis server does not run here. The key, the primary key, and SELECT are in these docs. MySQL and Postgres are here for the source table.

1. [SQLite CREATE TABLE](https://www.sqlite.org/lang_createtable.html)
2. [SQLite SELECT](https://www.sqlite.org/lang_select.html)
3. [PostgreSQL constraints](https://www.postgresql.org/docs/current/ddl-constraints.html)
4. [PostgreSQL SELECT](https://www.postgresql.org/docs/current/sql-select.html)
5. [MySQL SELECT](https://dev.mysql.com/doc/refman/8.4/en/select.html)
6. [MySQL CREATE TABLE](https://dev.mysql.com/doc/refman/8.4/en/create-table.html)
