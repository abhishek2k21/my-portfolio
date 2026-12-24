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

Without a partition key, you cannot tell which node holds the events for `user42`. Clustering columns write the sort order of rows inside that partition straight to disk, so reads do not need a separate sort step. Interviewers ask you to separate those two concepts and often follow up on how `ONE` differs from `QUORUM`. In production, a user's timeline comes from the node picked by the partition key, and `DESC` ordering puts the newest event in the first row.

## Definition

Cassandra is a wide-column database. The partition key is the column (or columns) that decides which node stores a row, while clustering columns define the sort order of rows inside that same partition. Clustering does not order cells or columns within a row; instead, each row represents an event, so two events become two rows under the same `user_id`.

For example, if `user42` has a login row and a later logout row in the same partition, `event_time DESC` keeps the logout row on top because the later timestamp is larger.

## How it works

### The partition key picks the node

The inner parentheses of the primary key define the partition key. In `PRIMARY KEY ((user_id), event_time)`, `user_id` is the entire partition key. Cassandra hashes that value into a token, and the token ring assigns that token to an owner node—you never write an IP address in your query because the key itself routes to the owner. Every row for `user42` lands on that same node, whereas `user99` can hash to a different token and live on another machine. Your `INSERT` does not choose where users sit; the ring does.

Those inner parentheses become essential when the partition key spans multiple columns. In `((user_id, day), event_time)`, the pair `user_id` and `day` together pick the node; without the inner parentheses, only the first column stays the partition key and the rest become clustering columns. Because `user_id` alone is the partition key here, wrapping it in parentheses makes that intent explicit, and getting those parentheses wrong changes which node owns the data.

The replication factor controls how many copies of each partition the cluster maintains. The lesson keyspace uses `SimpleStrategy` with factor `1` since the sample focuses on a single copy, whereas production clusters typically use factor `3` so a copy survives if one node goes down. Replication factor counts copies—it has nothing to do with row order, which is handled by clustering columns.

### Clustering orders the rows

`event_time` is the clustering column. Rather than picking a node, it lays out the rows for `user42` on disk sorted by `event_time`. With `CLUSTERING ORDER BY (event_time DESC)`, larger timestamps come first: since login happened at `10:00` and logout at `11:05`, `DESC` places logout on top and login underneath. Insert order does not dictate result order—even though login was inserted first, Cassandra sorts on write and `SELECT` returns that stored order.

This ordering applies to rows, not cells. Inside a single row, `action` is just a column, so `login` and `logout` are the `action` values of two separate rows that clustering arranges. It is not about arranging a name cell and a city cell on one line; the question here is which event row comes first, and `event_time` answers that.

Range queries work efficiently because of this on-disk sort. Once `user_id` is fixed, `event_time > 10:30` reads only a contiguous slice of sorted rows inside that partition, whereas running the same range without `user_id` forces Cassandra to ask every node. You design the table around your daily read: since you read `user42`'s timeline every day, `user_id` is the partition key and `event_time` is the clustering column. If your daily query were `action = login` instead, this table could not answer it directly—you would create a second table for that second daily query.

A hot partition forms when one partition key grows too large, such as putting crores of events under a single `user_id` and overloading one node. Keep your partition key as narrow as the query that reads it—a partition should hold a bounded timeline, not an entire country's traffic.

For reads, consistency level `ONE` returns as soon as a single replica responds, which is fast but can return stale data. `QUORUM` waits for a majority of replicas before answering, trading extra latency for fresher data.

Finally, a delete does not immediately erase a row from disk. It writes a marker called a tombstone, which remains until compaction so an older replica cannot resurrect the deleted row.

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
