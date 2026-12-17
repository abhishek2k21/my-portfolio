---
title: "Cassandra"
slug: cassandra
section: nosql-kafka
description: "The partition key picks the node. Clustering columns order the rows inside that partition."
tags: ["cassandra", "partition-key", "clustering"]
code: none
template: concept
---

## Why it matters

Without a partition key you cannot say which node holds the events for `user42`. Clustering columns write the order of the rows inside that partition onto disk, so a read does not need a separate sort. An interviewer asks for those two pieces apart, and also asks how ONE differs from QUORUM. Where you'll see this in a real job, one user's timeline comes from the node the partition key picks, and with DESC the newest event is the first row.

## Definition

Cassandra is a wide-column database. In English, the partition key is the column that picks the node for a row. Clustering columns order the rows inside that same partition. They do not order cells, and they do not order the list of columns. One row is one event. Two events are two rows under the same `user_id`.

A small example: the login row for `user42` and the later logout row live in one partition. `event_time DESC` keeps the logout on top, because the later time is the larger value.

## How it works

### The partition key picks the node

The inner parentheses of the primary key are the partition key. In `PRIMARY KEY ((user_id), event_time)` the column `user_id` is the whole partition key. Cassandra turns that value into a token, and the token ring gives that token to one node. You do not write an IP address in the query. The key itself picks the owner node. Every row for `user42` goes to that same owner. The token for `user99` can differ, so that user can land on another node. Your `INSERT` does not decide to park two users on one machine. The ring decides.

The extra parentheses matter when the partition key has more than one column. In `((user_id, day), event_time)` the pair `user_id` and `day` together pick the node. Without the inner parentheses the first column stays the partition key and the rest become clustering columns. In this table `user_id` is the whole partition key, so the parentheses wrap that one column. The wrong parentheses break the query, because the choice of node changes.

The replication factor says how many copies of one partition the cluster keeps. The lesson keyspace uses `SimpleStrategy` and factor `1`, because the sample talks about one copy. A real cluster often uses factor three. Then a copy remains somewhere else when one node is down. The factor counts copies. It does not count order. Order is the clustering column's job.

### Clustering orders the rows

`event_time` is the clustering column. It does not pick a node. It lays out the rows for `user42` on disk by `event_time`. `CLUSTERING ORDER BY (event_time DESC)` keeps the larger time first. Login is at `10:00`. Logout is at `11:05`. Logout happens later, so DESC writes that row on top and login underneath. Insert order is not result order. Writing login first does not keep login on top. The store sorts as it writes. A `SELECT` returns that stored order.

This is not an order of cells. Inside one row, `action` is one column. `login` and `logout` are the `action` values of two rows. Clustering lays those two rows out. A picture of a name cell and a city cell in one line is not the rule of this table. The question here is which event row comes first. `event_time` answers it.

A range works because of that same sort. Once `user_id` is fixed, `event_time > 10:30` can pick only the later rows inside that partition. The node reads a slice of sorted rows. The same range without `user_id` asks every node. The table is built from the query you will run every day. The daily read is the timeline for `user42`, so `user_id` is the partition key and time is the clustering column. If the daily read were only `action = login`, this table would not answer that question directly. A second table appears when a second query is a daily one.

A hot partition appears when one key grows huge. Crores of events on one `user_id` load one node. Keep the key as narrow as the query that reads it. Do not put a whole country's events on one key. A partition is a short timeline, not the whole cluster.

ONE returns when a single replica answers. The read is fast, and that one replica can hand back an old row.

QUORUM waits for a majority of the replicas, so the newly written data usually comes back. The wait is longer, because one replica's answer is not enough.

A delete does not wipe the row off disk at that moment. It writes a tombstone, and that marker stays until compaction so an old copy does not come back.

| | Partition key | Clustering column |
| --- | --- | --- |
| What it is | Picks the node | Order of rows inside the partition |
| Syntax | `PRIMARY KEY ((user_id), event_time)` | `CLUSTERING ORDER BY (event_time DESC)` |
| When to use | The column you look up every day | The column that must sort those rows |
| Speed or memory | One token, one owner | Sorted rows, no fresh sort on read |
| Common pitfall | A huge key, a hot partition | Treating it as an order of cells or columns |

Make the lookup column the partition key and the sort column the clustering column, because the first picks the node and the second only orders the rows in that partition.

This page does not start a Cassandra process.

## Example

Login is inserted first and logout comes later. Guess whether the top row will be login or logout before you read the result.

```cql
CREATE KEYSPACE lesson WITH replication = {'class': 'SimpleStrategy', 'replication_factor': 1};
CREATE TABLE lesson.events (
  user_id text,
  event_time timestamp,
  action text,
  PRIMARY KEY ((user_id), event_time)
) WITH CLUSTERING ORDER BY (event_time DESC);
INSERT INTO lesson.events (user_id, event_time, action)
VALUES ('user42', '2026-12-09 10:00:00', 'login');
INSERT INTO lesson.events (user_id, event_time, action)
VALUES ('user42', '2026-12-09 11:05:00', 'logout');
SELECT event_time, action FROM lesson.events WHERE user_id = 'user42';
```

The result below is a sample.

```output
2026-12-09 11:05:00 | logout
2026-12-09 10:00:00 | login
```

`user_id` `user42` picks the node. Both rows sit in that partition. The logout time is larger, so DESC keeps it on top. Login was inserted first, and it is still underneath. `action` is a column of the row. Clustering does not sort the letters inside that column.

Guess which row remains after `10:30` before you read the next result.

```cql
SELECT event_time, action FROM lesson.events
WHERE user_id = 'user42' AND event_time > '2026-12-09 10:30:00';
```

```output
2026-12-09 11:05:00 | logout
```

The partition key is written first, so Cassandra opens one partition. The clustering column is sorted, so only logout remains after `10:30`. Login is at `10:00`, so the range leaves it out. Without `user_id` this `WHERE` cannot pick a node.

Try it yourself. Insert a login for `user99` and run the `user42` query again. Why is the `user99` row absent from this result?

:::answer
`user99` is a different partition key, so it can live on another node. `WHERE user_id = 'user42'` opens only the rows for `user42`. Clustering does not pull `user99` into the `user42` list. The other user's timeline needs another query whose partition key is `user99`.
:::

## Common mistakes

- Treating clustering as an order of cells or columns. It lays out the rows inside one partition.
- Treating insert order as result order. DESC keeps the larger `event_time` on top.
- Writing a `WHERE` with only `action`. Without the partition key there is no node to pick.
- Treating a delete as instant disappearance. The tombstone stays until compaction.
- Treating ONE as always-fresh data. One replica can return an old row.

## Summary

- **Partition key.** `user_id` picks the node, and both rows for `user42` stay on that owner.
- **Clustering.** `event_time DESC` orders the rows, so the later logout is on top and login is below.
- **Range.** After the partition key, a time range shortens that same sorted partition.
- **ONE and QUORUM.** ONE stops at one replica. QUORUM waits for a majority.
- **Tombstone.** A delete writes a marker, and an old copy can sit there until compaction.

The next chapter is RabbitMQ, where an exchange routes to a queue and `basicAck` acknowledges the message.

## Practice

1. `user42` has a login at `10:00` and a logout at `11:05`. Which row is first in a DESC result?

:::answer
The first row is logout, at `2026-12-09 11:05:00`. Clustering on `event_time DESC` keeps the larger time on top. Login was inserted first, but the smaller time stays below. Both rows share the partition key `user42`, so one node holds them.
:::

2. What is the difference between ONE and QUORUM on a read?

:::answer
ONE returns after one replica answers, so it is fast and can be stale. QUORUM waits for a majority of the replicas, so the new data usually comes back and the wait is longer. The two differ when the replication factor is greater than one.
:::

## Interview Q&A

:::qa
What is the difference between a partition key and a clustering column?
---
The partition key picks a node from the token. Every event row for `user42` stays on that owner. The clustering column writes the order of the rows inside that partition onto disk. `event_time DESC` keeps the later logout on top. It does not order cells. A query without the partition key cannot pick a node.
:::

:::qa
Why does the login that was inserted first not stay on top under DESC?
---
The store orders rows by `event_time`, not by the line that inserted them. Login is `10:00` and logout is `11:05`. DESC keeps the larger time first, so logout is on top. A `SELECT` returns that stored order. The opposite order means changing the table's clustering order, not running a large sort at read time.
:::

:::qa
What does a tombstone do?
---
A delete does not wipe the row off disk in that second. It writes a marker called a tombstone. The marker stays until compaction, so a later read does not bring the old value back. That is why an old copy can still show for a short time after the delete, until compaction clears the marker.
:::

:::qa
How would you say ONE and QUORUM out loud?
---
ONE returns when one replica answers. The read is fast, and that replica can hand back old data. QUORUM waits for a majority, so the answer is closer to the newly written data and the wait is longer. The difference matters when the partition has more than one copy.
:::
