---
title: Indexes
slug: indexes
section: sql
description: B-trees, CREATE INDEX, the leftmost prefix, and when EXPLAIN shows a scan.
tags: [sql, index, explain, like, btree]
---

## Introduction

A `SELECT` with no index can read every row of the table. An index is an extra sorted list that takes the engine straight to the part where the value can sit. A B-tree is the plain shape of that list, not a theorem. Picture a board by the road: towns are lined up by letter, and you do not count every house.

This chapter answers five questions. How does the board explain a B-tree, and why is a primary key already an index? Why can the left column of a composite index search on its own, while score alone stays a scan? When do a function, a leading wildcard, and SQLite's default `LIKE` leave an index unused? What do low selectivity and the write cost mean? Why does the N+1 drawing separate one lookup from too many queries?

The scripts run on SQLite. The runner prints the `EXPLAIN QUERY PLAN` detail under the heading `plan`. Ids and scores are lesson numbers. [Filtering & Sorting](../filtering-sorting/) showed `LIKE`. The plan goes deeper in [Query Optimization](../query-optimization/). Sending the query from Java is [JDBC](../jdbc/). A primary key is already a rule in [Keys & Constraints](../keys-constraints/). Here that rule is also an index.

## 1. A sorted roadside index

:::company
name: IRCTC
hi: Ek system jaise IRCTC station ke naam ko sorted board pe dhoondh sakta hai, poori list padhe bina. Yeh IRCTC ka private index nahi hai.
en: A system like IRCTC could look up a station name on a sorted board without reading every line. This is not IRCTC's private index.
:::

:::steps
title: Jump by the first letter
subtitle: Like IRCTC opening a station board at the first letter
nodes: Board | Letter | Row
captions: sorted | jump | seat
pill: ok | search
step: 1. Board | Towns sit by letter, not house by house | focus: 0
step: 2. Letter | Names that start with A sit together | focus: 1
step: 3. Row | The pointer goes straight to that row | focus: 2
:::

### 1.1 The board, not a theorem

:::steps
title: The board, not a theorem
subtitle: Like a worked trace of The board, not a theorem
nodes: SEARCH | SCAN | EXPLAIN | The
captions: start | check | result | edge
pill: ok | trace
step: 1. SEARCH | The name B-tree (balanced tree) sounds heavy. | focus: 0
step: 2. SCAN | In this chapter it means one thing. | focus: 1
step: 3. EXPLAIN | A large board holds sorted keys. | focus: 2
step: 4. The | Each key points at the next smaller board, or straight at a row in the table. | focus: 3
:::

The name B-tree (balanced tree) sounds heavy. In this chapter it means one thing. A large board holds sorted keys. Each key points at the next smaller board, or straight at a row in the table. You jump to the middle part you need. You do not walk from the first row to the last row. The engine keeps that idea in pages. A page here means one piece of disk, not a page of a proof. This is a road, not a proof.

`SEARCH` means the planner jumped with an index. `SCAN` means the planner is reading the table, or the whole list. Both words show up in the plans in this chapter. They show up on a tiny table too. Fast or slow is not measured with a clock here. `EXPLAIN` shows a plan, not a time.

### 1.2 CREATE INDEX and the primary key

`CREATE INDEX idx_name ON t(name)` builds an extra sorted list of names. The table stays what it was. The index is a second object. `CREATE UNIQUE INDEX` refuses a second row with the same key. In this chapter's script `idx_name` is not unique. Two people can share a name. The unique job belongs to `id`.

Writing `id INT PRIMARY KEY` already builds a unique index on id. A primary key is not only a rule. It is an index. A second `CREATE INDEX` on id is not required. The queries in this chapter do not filter on id, so the plans below show `idx_city_score` and `idx_name`, not the primary key index. The key rule lives in [Keys & Constraints](../keys-constraints/). The point here is that a key gives a search path even without a separate `CREATE INDEX`.

## 2. Composite index and the leftmost prefix

:::company
name: Flipkart
hi: Ek system jaise Flipkart city aur score dono se ek row dhoondh sakta hai, jab index left se city se shuru ho. Yeh Flipkart ka catalog plan nahi hai.
en: A system like Flipkart could look up a row by city and score when the index starts with city on the left. This is not Flipkart's catalog plan.
:::

:::steps
title: Left column opens the board
subtitle: Like Flipkart opening city first and score second
nodes: city | score | row
captions: left | inside | found
pill: ok | prefix
step: 1. City alone | All Delhi rows sit together | focus: 0
step: 2. City and score | 90 is found inside Delhi | focus: 1
step: 3. Score alone | It is not the left column, so the plan scans | focus: 2
:::

### 2.1 What the left column can open

![A left-column index instead of many round trips](../../../assets/linkedin/n-plus-one-indexing.png)


A composite index means more than one column together, in one order. `CREATE INDEX idx_city_score ON t(city, score)` sorts by city first, and by score inside one city. The leftmost prefix is the stretch you can use from the left without a gap. City alone is that left stretch. City plus score is the full prefix. Score alone is not the left stretch, because score is not the first column on the board.

So `WHERE city = 'Delhi'` is a search. `WHERE city = 'Delhi' AND score = 90` is a search too. `WHERE score = 90` is a scan. A score of 90 can sit inside any city. The board opens on city, not on score. If the index were `(score, city)`, the story would flip. We did not build that index. The plan below shows the index that exists.

### 2.2 Six plans, one table

Table `t` holds two lesson rows. Asha is in Delhi with score 90. Rahul is in Pune with score 70. `PRAGMA case_sensitive_like = ON` makes `LIKE` case sensitive in this script. The plan without that setting is in the next section. The six plans sit together here.

```sql
CREATE TABLE t (id INT PRIMARY KEY, city TEXT, name TEXT, score INT);
INSERT INTO t VALUES (1,'Delhi','Asha',90),(2,'Pune','Rahul',70);
CREATE INDEX idx_city_score ON t(city, score);
CREATE INDEX idx_name ON t(name);
PRAGMA case_sensitive_like = ON;
EXPLAIN QUERY PLAN SELECT * FROM t WHERE city = 'Delhi';
EXPLAIN QUERY PLAN SELECT * FROM t WHERE city = 'Delhi' AND score = 90;
EXPLAIN QUERY PLAN SELECT * FROM t WHERE score = 90;
EXPLAIN QUERY PLAN SELECT * FROM t WHERE name LIKE 'A%';
EXPLAIN QUERY PLAN SELECT * FROM t WHERE name LIKE '%ha';
EXPLAIN QUERY PLAN SELECT * FROM t WHERE UPPER(name) = 'ASHA';
```

**Expected output**

```output
plan
SEARCH t USING INDEX idx_city_score (city=?)

plan
SEARCH t USING INDEX idx_city_score (city=? AND score=?)

plan
SCAN t

plan
SEARCH t USING INDEX idx_name (name>? AND name<?)

plan
SCAN t

plan
SCAN t
```

The first plan is `SEARCH t USING INDEX idx_city_score (city=?)`. City alone is enough. The second plan is `city=? AND score=?`. Both columns sit from the left, so both take part in the search. The third plan is `SCAN t`. Score alone is not the left column. The fourth plan searches the name index, because `LIKE 'A%'` becomes a range when like is case sensitive: `name>? AND name<?`. The fifth plan, `LIKE '%ha'`, is a scan, because the start is unknown. The sixth plan, `UPPER(name)`, is a scan, because the index stores the name as it was written, not the function result. The next section opens those three name plans.

```java IndexPlans.java run
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.Statement;

public class IndexPlans {
    static Connection open() throws Exception {
        return DriverManager.getConnection("jdbc:h2:mem:IndexPlans;DB_CLOSE_DELAY=-1", "sa", "");
    }
    static String cell(ResultSet rs, int i) throws Exception {
        String value = rs.getString(i);
        return rs.wasNull() ? "NULL" : value;
    }

    static String kind(Connection c, String sql) throws Exception {
        try (PreparedStatement ps = c.prepareStatement("EXPLAIN " + sql);
             ResultSet rs = ps.executeQuery()) {
            StringBuilder plan = new StringBuilder();
            while (rs.next()) plan.append(rs.getString(1)).append('\n');
            return plan.indexOf("tableScan") >= 0 ? "scan" : "search";
        }
    }
    public static void main(String[] args) throws Exception {
        // H2 EXPLAIN: an index comment is search, tableScan is scan
        try (Connection c = open(); Statement st = c.createStatement()) {
            st.execute("CREATE TABLE t (id INT PRIMARY KEY, city VARCHAR(20), score INT, name VARCHAR(20))");
            st.execute("CREATE INDEX idx_city_score ON t(city, score)");
            st.execute("CREATE INDEX idx_name ON t(name)");
            st.execute("INSERT INTO t VALUES (1,'Delhi',90,'Asha'),(2,'Pune',10,'Neha')");
            String[] queries = {
                "SELECT * FROM t WHERE city = 'Delhi'",
                "SELECT * FROM t WHERE city = 'Delhi' AND score = 90",
                "SELECT * FROM t WHERE score = 90",
                "SELECT * FROM t WHERE name LIKE 'A%'",
                "SELECT * FROM t WHERE name LIKE '%ha'",
                "SELECT * FROM t WHERE UPPER(name) = 'ASHA'"
            };
            for (String sql : queries) System.out.println(kind(c, sql));
        }
    }

}
```

**Expected output**

```output
search
search
scan
search
scan
scan
```

## 3. When an index is not used

:::company
name: Myntra
hi: Ek system jaise Myntra naam ke prefix se sku dhoondh sakta hai, lekin beech ka pattern poori list maangta hai. Yeh Myntra ka search plan nahi hai.
en: A system like Myntra could look up a sku by a name prefix, while a pattern in the middle asks for the whole list. This is not Myntra's search plan.
:::

:::steps
title: Three ways to miss the board
subtitle: Like Myntra giving the index a prefix and refusing a middle pattern
nodes: A% | %ha | UPPER
captions: range | no start | function
pill: warn | scan
step: 1. Prefix | Case-sensitive A% is a range, so the plan searches | focus: 0
step: 2. Leading % | The start is hidden, so the plan scans | focus: 1
step: 3. UPPER | The stored key is not the function, so the plan scans | focus: 2
:::

### 3.1 A function and a leading wildcard

:::steps
title: A function and a leading wildcard
subtitle: Like a worked trace of A function and a leading wildcard
nodes: UPPER(name) = 'ASHA' | Asha | SCAN t | WHERE name = 'Asha'
captions: start | check | result | edge
pill: ok | trace
step: 1. UPPER(name) = 'ASHA' | An index walks the stored value in sorted order. | focus: 0
step: 2. Asha | changes the column before the comparison. | focus: 1
step: 3. SCAN t | The planner cannot jump on that board. | focus: 2
step: 4. WHERE name = 'Asha' | The same reason applies to any function that changes the column first. | focus: 3
:::

An index walks the stored value in sorted order. `UPPER(name) = 'ASHA'` changes the column before the comparison. The board holds `Asha`, not `ASHA`. The planner cannot jump on that board. The plan is `SCAN t`. The same reason applies to any function that changes the column first. `WHERE name = 'Asha'` would be a different question, because that is the stored value. That query is not in this script. The `UPPER` query is, and it scans.

In `LIKE '%ha'`, `%` is at the start. Anything can come first, including an empty stretch or a long one. A sorted board opens at the start. When the start is unknown, there is no jump. The plan is `SCAN t` again. `LIKE 'A%'` is the other shape. `A` is the start, and `%` comes after. When case-sensitive like is on, the engine turns that into a range, so the plan is `SEARCH t USING INDEX idx_name (name>? AND name<?)`. That range is the plain form of "starts with A, and stops before the next letter". [Filtering & Sorting](../filtering-sorting/) showed what the pattern means. Here the plan shows up.

### 3.2 Default LIKE still scans A%

SQLite's default `LIKE` ignores the case of ASCII letters. Both `A%` and `a%` can accept Asha. The order inside the index does not ignore case. The planner therefore leaves `idx_name` unused, even when the pattern is a prefix. `PRAGMA case_sensitive_like = ON` turns that default off. In the first script the pragma was on, so `A%` was a search. The second script does not set the pragma. The table holds only Asha, and the index exists, and the plan is still a scan. That is not because of size. It is because of default like.

```sql
CREATE TABLE t (id INT PRIMARY KEY, name TEXT);
INSERT INTO t VALUES (1,'Asha');
CREATE INDEX idx_name ON t(name);
EXPLAIN QUERY PLAN SELECT * FROM t WHERE name LIKE 'A%';
```

**Expected output**

```output
plan
SCAN t
```

The line is `SCAN t` even with one row. Do not excuse a tiny table with "the index had to be used". Default like can keep a prefix on a scan. After the case-sensitive pragma, that same prefix can become a search. Both plans are in this chapter. Both are true. The setting is different.

```java LikePlans.java run
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.Statement;

public class LikePlans {
    static Connection open() throws Exception {
        return DriverManager.getConnection("jdbc:h2:mem:LikePlans;DB_CLOSE_DELAY=-1", "sa", "");
    }
    static String cell(ResultSet rs, int i) throws Exception {
        String value = rs.getString(i);
        return rs.wasNull() ? "NULL" : value;
    }

    static String kind(String plan) {
        int hint = plan.indexOf("/*");
        int end = plan.indexOf("*/");
        String index = hint >= 0 && end > hint ? plan.substring(hint, end) : "";
        if (plan.contains("tableScan") || !index.contains("=")) return "scan";
        return "search";
    }
    public static void main(String[] args) throws Exception {
        // LIKE 'A%' can use a range. ILIKE does not give the index a range.
        try (Connection c = open(); Statement st = c.createStatement()) {
            st.execute("CREATE TABLE t (name VARCHAR(20))");
            st.execute("CREATE INDEX idx_name ON t(name)");
            st.execute("INSERT INTO t VALUES ('Asha'),('asha')");
            for (String sql : new String[]{"SELECT * FROM t WHERE name LIKE 'A%'", "SELECT * FROM t WHERE name ILIKE 'A%'"}) {
                try (PreparedStatement ps = c.prepareStatement("EXPLAIN " + sql);
                     ResultSet rs = ps.executeQuery()) {
                    StringBuilder plan = new StringBuilder();
                    while (rs.next()) plan.append(rs.getString(1));
                    System.out.println(kind(plan.toString()));
                }
            }
        }
    }

}
```

**Expected output**

```output
search
scan
```

## 4. Selectivity and the cost of writes

:::company
name: PhonePe
hi: Ek system jaise PhonePe ek status column pe index bana sakta hai, lekin jab lagbhag har row match kare to planner index chhod sakta hai. Yeh PhonePe ka metric nahi hai.
en: A system like PhonePe could index a status column, and the planner may skip that index when almost every row matches. This is not a PhonePe metric.
:::

:::steps
title: A match that is almost everyone
subtitle: Like PhonePe when almost every row is the same and the board helps less
nodes: many hits | planner | scan or search
captions: wide | choice | plan
pill: warn | maybe skip
step: 1. Many matches | Read the index, then almost every row | focus: 0
step: 2. Planner | A scan can be the cheaper road | focus: 1
step: 3. Tiny table | Our EXPLAIN can still say SEARCH | focus: 2
:::

### 4.1 Almost every row is a hit

:::steps
title: Almost every row is a hit
subtitle: Like a worked trace of Almost every row is a hit
nodes: SEARCH | SCAN | EXPLAIN | Almost
captions: start | check | result | edge
pill: ok | trace
step: 1. SEARCH | Selectivity means how many rows a filter lets through. | focus: 0
step: 2. SCAN | If almost every row matches, a jump through the index still leaves you reading almost the whole table. | focus: 1
step: 3. EXPLAIN | The extra read of the index can be wasted work. | focus: 2
step: 4. Almost | The planner may then ignore the index and choose a plain scan. | focus: 3
:::

Selectivity means how many rows a filter lets through. If almost every row matches, a jump through the index still leaves you reading almost the whole table. The extra read of the index can be wasted work. The planner may then ignore the index and choose a plain scan. This is a "may". It is not a promise on every engine. The engine, the statistics, and the query decide together.

The table in this chapter has two rows. The Delhi query's plan says `SEARCH`. The score-only query's plan says `SCAN` because of the left column, not because of selectivity. The default like scan is not about selectivity either. On a tiny table, `EXPLAIN` can still say `SEARCH` when an index is used. Do not read that plan as if the planner skipped the index. Do not take a skip lesson from a tiny table. The skip lesson belongs to a large table, where the match is so wide that a scan is cheaper. That scene is not what ran here.

### 4.2 Every write touches the index

An index helps a read and adds work to a write. `INSERT` stores the row in the table and also updates every index. `DELETE` removes the key from every index too. `UPDATE` touches the indexes that contain the changed column. `idx_city_score` changes when city or score changes. `idx_name` changes when the name changes. The primary key index stays with id.

So do not build an index on every column. An index earns its place when a query can search by the left prefix. A query that uses a function, a leading `%`, or a very wide match still pays for the index on every write, even if the read never uses it. An unused index is still a write cost. The read does not stop. [Query Optimization](../query-optimization/) opens this plan on more queries.

## 5. Many queries beside one lookup

:::company
name: Amazon
hi: Ek system jaise Amazon har order ke liye alag query bhej sakta hai. Index ek lookup mein madad karta hai, par queries ki ginti alag sawal hai. Yeh Amazon ka trace nahi hai.
en: A system like Amazon could send a separate query for every order. An index helps one lookup, and the count of queries is a different question. This is not an Amazon trace.
:::

:::steps
title: Fix the count, then the lookup
subtitle: Like Amazon not sending one extra query for every order
nodes: 1 query | N queries | index seek
captions: parents | loop | one lookup
pill: warn | N+1
step: 1. Parents | The first query loads the order list | focus: 0
step: 2. Loop | One more query goes out for each order | focus: 1
step: 3. Index | One lookup can seek. The count is separate | focus: 2
:::

### 5.1 What the drawing shows

The drawing below is a lesson drawing. It is not a private trace from a company. In the left panel a service loops over orders. First there is one query for the orders, then a separate `SELECT` for each order id. The drawing calls the total 1 + N queries. The right panel shows a fetch in one go, or a few `IN` queries, and an index on `order_id` so the database seeks matching rows instead of scanning the table. Four habits sit along the bottom: count the queries, load what the page needs, index the columns you filter and join, and line a composite index up with `WHERE` and `ORDER BY`.

![Many small queries beside one indexed lookup](../../../assets/linkedin/n-plus-one-indexing.png)

One query for each parent row is the N+1 pattern. The first query loads the parents. The loop then runs one more query for each parent. An index helps that single lookup: a seek, not a scan. The index does not erase the extra queries. The drawing shows both facts together. Too many queries is one problem. The plan of one lookup is another problem. Do not fold them into one idea.

### 5.2 Where the next chapters go

:::steps
title: Where the next chapters go
subtitle: Like a worked trace of Where the next chapters go
nodes: EXPLAIN QUERY PLAN | % | LIKE 'A%' | SEARCH
captions: start | check | result | edge
pill: ok | trace
step: 1. EXPLAIN QUERY PLAN | says whether one query is a search or a scan, and which index it used. | focus: 0
step: 2. % | It does not say that one request sent a hundred queries. | focus: 1
step: 3. LIKE 'A%' | The count lives in your loop. | focus: 2
step: 4. SEARCH | Query Optimization (../query-optimization/) reads the plan and the slow query. | focus: 3
:::

`EXPLAIN QUERY PLAN` says whether one query is a search or a scan, and which index it used. It does not say that one request sent a hundred queries. The count lives in your loop. [Query Optimization](../query-optimization/) reads the plan and the slow query. [JDBC](../jdbc/) shows how those queries leave Java. This index chapter stops here: the right column, the left prefix, and fewer queries. The caption with 50 on the drawing is the drawing's own example. Do not treat it as a company number.

> Keep this: the left column can search. A function and a leading `%` scan. Default `LIKE 'A%'` also scans until case-sensitive like is on. `SEARCH` on a tiny table is not proof that the planner skipped an index.

## Summary

- **1. A sorted roadside index.** The name B-tree (balanced tree) sounds heavy.
- **2. Composite index and the leftmost prefix.** ![A left-column index instead of many round trips](../../../assets/linkedin/n-plus-one-indexing.png)
- **3. When an index is not used.** An index walks the stored value in sorted order.
- **4. Selectivity and the cost of writes.** Selectivity means how many rows a filter lets through.
- **5. Many queries beside one lookup.** It is not a private trace from a company.
- the left column can search. A function and a leading `%` scan. Default `LIKE 'A%'` also scans until case-sensitive like is on. `SEARCH` on a tiny table is not proof that the planner skipped an index.
## Practice Questions

1. Why is the primary key an index even though no separate `CREATE INDEX` was written on id?

:::answer
Start from `CREATE INDEX`. Writing `id INT PRIMARY KEY` already builds a unique index on id. A second `CREATE INDEX` on id is not required. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

2. On `idx_city_score`, why is city alone a search and score alone a scan?

:::answer
Start from `idx_city_score`. The first plan is `SEARCH t USING INDEX idx_city_score (city=?)`. Both columns sit from the left, so both take part in the search. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

3. Why does case-sensitive `LIKE 'A%'` show a range, and why does `LIKE '%ha'` scan?

:::answer
Start from `LIKE 'A%'`, `LIKE '%ha'`. The first plan is `SEARCH t USING INDEX idx_city_score (city=?)`. Both columns sit from the left, so both take part in the search. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

4. Why does `UPPER(name) = 'ASHA'` scan when `idx_name` exists?

:::answer
Start from `UPPER(name) = 'ASHA'`, `idx_name`. SQLite's default `LIKE` ignores the case of ASCII letters. The order inside the index does not ignore case. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

5. Why does default `LIKE 'A%'` scan even on a one-row table?

:::answer
Start from `LIKE 'A%'`. SQLite's default `LIKE` ignores the case of ASCII letters. The order inside the index does not ignore case. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

6. Why does `SEARCH` on a tiny table fail to prove a selectivity skip, and why does the N+1 drawing not remove extra queries with an index?

:::answer
Start from `SEARCH`. How does the board explain a B-tree, and why is a primary key already an index? Why can the left column of a composite index search on its own, while score alone stays a scan? Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

## Assignment

Write `PlanWords.java`. Print two lines. The first line is `search`, matching a city lookup plan. The second line is `scan`, matching a score-only lookup plan. The public class and the file name must match. Do not read input. Compare with the six plans above, and keep the default like scan as a separate case.

```text
search
scan
```

## Q&A

:::qa
Why do we not study the B-tree as a theorem?
---
In this chapter a B-tree is a sorted roadside board. Towns sit in letter order. Each name points at the next smaller board, or straight at the row. You do not count every house. The engine stores sorted keys in pages and jumps to the middle. That is a picture, not a proof, so there is no formula to memorize.

In an interview, say that an index is sorted, that it opens from the left, and that the wrong question still scans. `EXPLAIN QUERY PLAN` shows that jump. The word balanced means the board does not grow wildly lopsided, and the arithmetic of that balance is outside this chapter.
:::

:::qa
What is the difference between a primary key and CREATE INDEX?
---
`CREATE INDEX` builds an extra sorted list. If it is not unique, the same key can sit on two rows. `CREATE UNIQUE INDEX` refuses the second copy. A `PRIMARY KEY` is a unique index that appears when the table is created. That is why this chapter has no separate `CREATE INDEX` on id.

The plans do not show the id index, because the queries do not filter on id. They show `idx_city_score` and `idx_name`. The other meaning of a key, such as a foreign key, is in [Keys & Constraints](../keys-constraints/). Here only the search path matters.
:::

:::qa
How does the leftmost prefix break?
---
An index on `(city, score)` is a dictionary that opens on city first. All Delhi rows sit together, and score is sorted inside them. `city = 'Delhi'` lands on that group. `city` and `score` together land on one score inside that group. Both plans are `SEARCH`.

`score = 90` cannot find such a group, because 90 sits in a different place inside each city. Score is not the left column. The plan is `SCAN t`. Change the column order and you change which question can search. In this script, city comes first.
:::

:::qa
When do LIKE and UPPER leave the index unused?
---
`LIKE 'A%'` is a range when like is case sensitive, so `idx_name` is a search. `LIKE '%ha'` hides the start, so it scans. `UPPER(name)` does not read the stored name. The function result is not written on the board, so the plan scans.

SQLite's default `LIKE` ignores case. Then even `A%` stays a scan, index or not. The second script shows that: one row, an index, and still `SCAN t`. The pragma `case_sensitive_like = ON` makes the first script a search. Do not treat the two outputs as the same fact.
:::

:::qa
When may the planner skip an index, and why is a write more expensive?
---
When almost every row matches, a jump through the index still leaves almost the whole table to read. The planner may choose a scan. This is a may. Do not use this chapter's two-row `EXPLAIN` as proof of that skip. The Delhi plan still says `SEARCH`. A tiny table is the wrong place to watch a skip.

Every `INSERT`, every `DELETE`, and every `UPDATE` of an indexed column also writes each related index. An index that no query uses still makes each write heavier. Build an index for a question that can search by the left prefix.
:::

:::qa
What does the N+1 drawing say about an index, and what does it not say?
---
The drawing is a lesson, not a company trace. On the left, each parent row gets one more query. That is N+1: one query for the parents, then N queries for the children. On the right, an index can make that single lookup a seek instead of a scan. The index does not end the count of queries.

Cutting the count is a separate job: one fetch together, or a few `IN` queries. [Query Optimization](../query-optimization/) reads the plan. [JDBC](../jdbc/) shows the Java loop. The caption with 50 at the bottom of the drawing is the drawing's own example. Do not treat it as a private number.
:::
