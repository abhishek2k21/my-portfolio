---
title: "Cassandra wide columns"
slug: cassandra
section: nosql-kafka
description: "The partition key chooses the machine. Clustering columns order the cells inside that partition. There is no join. No Cassandra process is running."
tags: ["cassandra", "partition-key", "wide-column"]
code: java
template: concept
---

## Why it matters

A document brings the whole record at once. A table joins Asha from two cities into one answer. In Cassandra that same name under two partition keys is two rows, and nothing joins them. Write the query first and the table second, or the answer is not there at read time. An interviewer asks for the partition key, clustering, and ONE versus QUORUM. Where you'll see this in a real job, user42's name and city stay on one machine group, because the partition key chooses that machine.

## Definition

Cassandra is a wide-column store. That is the English name. The partition key is the column that says which machine holds the row. Clustering columns order the cells inside that partition. There are no joins. So the table is built for one query, not as one shared shape for many queries.

A small example: partition `user42` holds `name=Asha` and `city=Pune`. If the same name sits under the partition keys `pune` and `delhi`, the row count is 2. Nothing joins those rows.

## How it works

### The partition key chooses the machine

Wide-column means many cells under one partition key. Each cell's name and value are written apart. An empty cell is not stored. `user42` has only name and city, so a read brings those two cells. The partition key `user42` tells the cluster which machines will hold a copy of this row. Every cell with that same key stays on those machines. A different key can land on a different machine group.

Clustering columns give the order inside that partition. The cells of `user42` come back as name then city, because the store kept that order. If the clustering column is time, events come back oldest first or newest first, the way you declared the table. The order does not come from a sort at read time. It is fixed when you write. The wrong clustering makes you write the table again later.

A query needs the partition key. Without the key, every machine has to be read. This model does not do that scan. `user42` returns its row directly. A hot partition appears when one key is huge, such as every event for one country. Two cells are a small row. A thousand cells make one machine heavy. Do not make the key that broad.

### No join, so one query is one table

Asha is on the `pune` partition and Asha is also on the `delhi` partition. The size of those two rows is 2. No join gathers them into one list of the name. A relational table can use `WHERE name = Asha` and combine both cities. Cassandra makes that question direct only when name is the partition key, or when you already wrote a second table for that query. One query, one table. The rule exists because no join engine sits there at read time.

A document store brings one JSON record, such as a menu. A relational table joins rows and keeps a balance inside a transaction. Take Cassandra when you want ordered cells from one key, and you do not want a join. A whole nested menu in one read fits a document. A balance across many rows fits a table. A user's timeline, with the user id as the partition key and time as clustering, is a Cassandra question.

A delete does not wipe the cell at once. It writes a marker called a tombstone, and that marker stays until compaction so a later read does not bring the old value back.

Replication factor is how many copies of a partition the cluster keeps. Factor three means three machines hold that partition, so one machine can be down and the data is still there.

ONE returns after a single replica answers, so the read is fast and can be stale. QUORUM waits for a majority of the replicas, so the answer is newer and the wait is longer.

| | Cassandra | Document store | Relational table |
| --- | --- | --- | --- |
| What it is | Wide-column, the partition key chooses the machine | A whole JSON record | Rows and joins |
| Syntax | partition `user42`, cells name and city | an embedded menu | `WHERE name = Asha` |
| When to use | One key, ordered cells, no join | One screen, one read | A balance and many rows |
| Speed or memory | Direct from the key, a wide partition is heavy | The whole document is lifted | The join does the work at read time |
| Common pitfall | Asha under two keys is not combined | A shared balance | A new column for every query |

Which one should you pick? If the query wants ordered cells from one partition key and does not want a join, pick Cassandra. If you want a whole menu in one read, pick a document. If you want a balance across many rows, pick a relational table.

Write the table before you hope for the query. If you want every row named Asha and the partition key is the city, you get two rows and nothing joins them. Build a second table whose partition key is the name, when that second query is daily. The application writes both tables. The database will not join them.

The comment says `concept-model`. It is a Java map. No Cassandra process is running. Compaction, the factor, and quorum do not print numbers here. They are the two-sentence rules above.

## Example

Partition `user42` has two cells. Is the first line the name or the city? Guess.

```java WideRowDemo.java run
public class WideRowDemo {
    public static void main(String[] args) {
        // concept-model: partition user42 holds name and city. No Cassandra process.
        java.util.Map<String, String> user42 = new java.util.LinkedHashMap<>();
        user42.put("name", "Asha");
        user42.put("city", "Pune");
        System.out.println("name=" + user42.get("name"));
        System.out.println("city=" + user42.get("city"));
    }
}
```

Is the first line `Asha` or `Pune`? Guess.
**Expected output**

```output
name=Asha
city=Pune
```

The partition key is `user42`. The clustering order is name then city, the insert order of this map. Both cells sit on that one partition, so one machine group will hold them. An empty cell did not print. No Cassandra process ran.

The same name is in two cities. Will the print be 1 or 2? Guess.

```java NoJoinDemo.java run
public class NoJoinDemo {
    public static void main(String[] args) {
        // concept-model: the same name under two partition keys is two rows. Nothing joins them.
        java.util.Map<String, String> byCity = new java.util.LinkedHashMap<>();
        byCity.put("pune", "Asha");
        byCity.put("delhi", "Asha");
        System.out.println(byCity.size());
    }
}
```

Is the size 1 because the name matches, or 2 because the keys differ? Guess.
**Expected output**

```output
2
```

`pune` and `delhi` are two partition keys. Both hold the name Asha. The size is 2. No join gathers those two rows into one list. If you want every Asha by name, make name the partition key, or write a second table. This map does not do that join.

Try it yourself. Put Asha under a third key, `mumbai`, as well. What will the size be, and will any line join the three by name?

:::answer
The size will be 3. Three partition keys are three rows, even when the name matches. Cassandra will not join them. A query by name needs another table whose partition key is the name. This program does not build that second table.
:::

## Common mistakes

- Writing the table before the query, then looking for a join at read time. There is no join.
- Making city the partition key and then asking for every Asha by name. The two rows stay apart.
- Making a partition so broad that every event for one country lands on one machine.
- Treating a delete as gone at once. The tombstone stays until compaction.
- Treating ONE as always a fresh answer. One replica can be stale. QUORUM waits for a majority.

## Summary

- **Partition key.** `user42` chooses the machine group. Name and city sit on that same partition.
- **Clustering.** Cells inside the partition come back in the written order, not from a sort at read time.
- **No join.** Asha under `pune` and `delhi` is two rows. The size is 2. Nothing joins them.
- **One query.** The table is built for that one question. A second query wants a second table.
- **Copies.** Replication factor counts copies. ONE is fast and can be stale. QUORUM waits for a majority.

The next chapter is RabbitMQ, where an exchange routes to a queue and the message leaves when one consumer acks.

## Practice

1. What are the name and the city on partition `user42`?

:::answer
`name=Asha` and `city=Pune`. Both cells share one partition key, so one machine group holds them. The clustering order is name then city. No Cassandra process ran.
:::

2. If Asha is under both `pune` and `delhi`, what prints, and why is there no join?

:::answer
The print is 2. Two partition keys are two rows, even when the name matches. Cassandra does not join those rows. If you want every Asha by name, write a separate table whose partition key is the name.
:::

## Interview Q&A

:::qa
What is the difference between a partition key and a clustering column?
---
The partition key says which machine holds the row. The name and city of `user42` stay on that group. Clustering columns fix the order of cells inside that partition. The order does not come from a sort at read time. The wrong clustering makes you write the table again later. A query without the partition key reads every machine.
:::

:::qa
Why does Cassandra not join?
---
No join engine sits there at read time. Asha under `pune` and Asha under `delhi` are two rows, size 2, and nothing gathers them. The table is written for one query. If you want every Asha by name, make name the partition key, or keep a second table. A relational table does that join at read time.
:::

:::qa
What are a tombstone and a replication factor?
---
A tombstone is the marker a delete writes. It does not wipe the cell at once, and it stays until compaction so the old value does not come back. Replication factor counts the copies of one partition. Factor three means three machines hold that data, so one machine can be down and a copy is still there.
:::

:::qa
What is the difference between ONE and QUORUM?
---
ONE returns after one replica answers. The read is fast and can be stale. QUORUM waits for a majority of the replicas. The answer is newer and the wait is longer. This chapter's program does not print that wait. Those are two-sentence rules, not a running cluster.
:::
