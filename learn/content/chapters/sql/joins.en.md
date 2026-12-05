---
title: Joins
slug: joins
section: sql
description: A dry run of INNER, LEFT, RIGHT, FULL OUTER, CROSS, and self joins.
tags: [sql, join, left-join, inner-join, null]
---

## Introduction

A join brings rows from two tables together with a match rule. Without a join, users sit in one table and orders sit in another. The question "who ordered Dosa" needs both tables. `ON` is the match condition. An alias is a short name for a table, such as `u` and `o`, so two roles stay apart inside one query.

This chapter answers five questions. Why does `INNER JOIN` drop Rahul, Neha, and order 12, and why does Asha appear twice? Why does `LEFT JOIN` keep an unmatched user with a NULL order id, and why does `WHERE` cut that NULL and turn the join into an inner join? Why does `RIGHT JOIN` look like the left join in this sample, and why does `FULL OUTER JOIN` keep order 12 with a NULL name, with SQLite sorting that NULL name first? How does a self join read a boss name? Why does a one-to-many join multiply rows, and why is the old comma join dangerous?

The scripts run on SQLite. The names and items belong to the lesson. They are not a company order table. [Filtering & Sorting](../filtering-sorting/) shows the unknown comparison, which also breaks a match inside `ON`. [Aggregation & GROUP BY](../aggregation-groupby/) shows `COUNT` and `SUM`. After a join, that same count can multiply rows. Keys belong to the constraints chapter. Here `uid` is only a number that should meet `usr.id`.

## 1. INNER JOIN

:::company
name: Swiggy
hi: Ek system jaise Swiggy sirf un users ko rakhe jinka order match kare. Yeh Swiggy ka order table nahi hai.
en: A system like Swiggy could keep only the users whose orders match. This is not Swiggy's order table.
:::

:::steps
title: Keep only matches
subtitle: Like Swiggy keeping only the orders that match
nodes: Asha | Rahul | order 12
captions: two rows | drop | drop
pill: ok | inner
step: 1. Asha | Orders 10 and 11 both use id 1 | focus: 0
step: 2. Rahul and Neha | No order, so the row drops | focus: 1
step: 3. Idli | uid 4 matches no user | focus: 2
:::

### 1.1 The match, row by row

:::steps
title: The match, row by row
subtitle: Like a worked trace of The match, row by row
nodes: INNER JOIN | ON u.id = o.uid | uid | ord
captions: start | check | result | edge
pill: ok | trace
step: 1. INNER JOIN | Inner means both sides exist. | focus: 0
step: 2. ON u.id = o.uid | means the user's id equals the order's . | focus: 1
step: 3. uid | When they are not equal, the row is absent from the result. | focus: 2
step: 4. ord | The lesson users are id 1 Asha, id 2 Rahul, and id 3 Neha. | focus: 3
:::

`INNER JOIN` keeps only matches. Inner means both sides exist. `ON u.id = o.uid` means the user's id equals the order's `uid`. When they are not equal, the row is absent from the result.

The lesson users are id 1 Asha, id 2 Rahul, and id 3 Neha. The lesson orders are id 10 uid 1 item Dosa, id 11 uid 1 item Chai, and id 12 uid 4 item Idli. The table is named `ord`, not `order`, because `ORDER` is a keyword. `usr` is a lesson name too.

Asha has id 1. Order 10 has uid 1. That is a match. One result row: Asha, 10, Dosa. Order 11 also has uid 1. A second match. A second result row: Asha, 11, Chai. Asha appears twice because she has two orders. The name of that fact is row multiplication. One parent, many children, that many result rows. It is the right shape when the question is about each order. It is the wrong shape when you expected "Asha once".

Rahul has id 2. No order uses that id. Inner drops him. Neha has id 3. No order. Inner drops her too. Order 12 has uid 4. There is no user id 4. Inner drops that order as well. `ORDER BY o.id` places Dosa before Chai.

`JOIN` with the word `INNER` omitted is still an inner join. `INNER JOIN` is the clear spelling. The script in section 5 writes `JOIN`, and the meaning is the same inner join.

### 1.2 Both sides must exist

Inner is not "every user", and it is not "every order". It is the intersection of the two sets. When the question is "every user, even with no order", inner is the wrong join. That question wants a left join, which is the next section.

A NULL key does not match. Inside `ON`, `NULL = 1` is unknown, and a join keeps only a true match. The unmatched order in this sample has uid 4, a real number that is absent from `usr`. If uid were NULL, it would also match no user. `NULL = NULL` is not true, so two unknown keys do not meet in an inner join either.

The Java program below runs that inner join on H2. uid 4 drops. Asha is printed twice, because she has two orders.

```java InnerKeep.java run
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.Statement;

public class InnerKeep {
    static Connection open() throws Exception {
        return DriverManager.getConnection("jdbc:h2:mem:InnerKeep;DB_CLOSE_DELAY=-1", "sa", "");
    }
    static String cell(ResultSet rs, int i) throws Exception {
        String value = rs.getString(i);
        return rs.wasNull() ? "NULL" : value;
    }

    public static void main(String[] args) throws Exception {
        // inner join on H2. Print a name once per matching order.
        try (Connection c = open(); Statement st = c.createStatement()) {
            st.execute("CREATE TABLE usr (id INT PRIMARY KEY, name VARCHAR(20))");
            st.execute("CREATE TABLE ord (id INT PRIMARY KEY, uid INT)");
            try (PreparedStatement ps = c.prepareStatement("INSERT INTO usr (id, name) VALUES (?, ?)")) {
                ps.setInt(1, 1); ps.setString(2, "Asha"); ps.executeUpdate();
                ps.setInt(1, 2); ps.setString(2, "Rahul"); ps.executeUpdate();
                ps.setInt(1, 3); ps.setString(2, "Neha"); ps.executeUpdate();
            }
            try (PreparedStatement ps = c.prepareStatement("INSERT INTO ord (id, uid) VALUES (?, ?)")) {
                ps.setInt(1, 10); ps.setInt(2, 1); ps.executeUpdate();
                ps.setInt(1, 11); ps.setInt(2, 1); ps.executeUpdate();
                ps.setInt(1, 12); ps.setInt(2, 4); ps.executeUpdate();
            }
            System.out.println("kept");
            try (PreparedStatement ps = c.prepareStatement(
                    "SELECT u.name FROM ord o JOIN usr u ON u.id = o.uid ORDER BY o.id");
                 ResultSet rs = ps.executeQuery()) {
                while (rs.next()) System.out.println(rs.getString(1));
            }
        }
    }

}
```

**Expected output**

```output
kept
Asha
Asha
```

## 2. LEFT JOIN and the WHERE trap

:::company
name: Zomato
hi: Ek system jaise Zomato har user ko rakhe, chahe order na ho, aur WHERE se us NULL ko na kaate. Yeh Zomato ka user list nahi hai.
en: A system like Zomato could keep every user even with no order, and avoid cutting that NULL with WHERE. This is not Zomato's user list.
:::

:::steps
title: Keep the left side
subtitle: Like Zomato keeping a user even with a NULL order
nodes: LEFT | NULL pad | WHERE cut
captions: all users | Rahul Neha | trap
pill: bad | WHERE trap
step: 1. LEFT | Rahul and Neha stay with a NULL id | focus: 0
step: 2. WHERE | o.id IS NOT NULL cuts those pads | focus: 1
step: 3. ON | An item test in ON can still keep the user | focus: 2
:::

### 2.1 Left keeps every user

:::steps
title: Left keeps every user
subtitle: Like a worked trace of Left keeps every user
nodes: LEFT JOIN | FROM usr u LEFT JOIN ord o | usr | ORDER BY u.name, o.id
captions: start | check | result | edge
pill: ok | trace
step: 1. LEFT JOIN | keeps every row of the left table. | focus: 0
step: 2. FROM usr u LEFT JOIN ord o | The left table is the one written before . | focus: 1
step: 3. usr | A user with no order gets NULL in the order columns. | focus: 2
step: 4. ORDER BY u.name, o.id | That NULL is called a pad. | focus: 3
:::

`LEFT JOIN` keeps every row of the left table. The left table is the one written before `LEFT JOIN`. In `FROM usr u LEFT JOIN ord o`, the left table is `usr`. A user with no order gets NULL in the order columns. That NULL is called a pad. A pad means "no match, and the left row still has to stay".

Asha has two orders, so Asha has two rows: id 10 and id 11. Rahul has no order, so one row has a NULL order id. Neha has no order either, so her order id is NULL too. Order 12 does not appear in the left join, because the left side is the users. The unmatched order is a leftover from the right side. A full outer join keeps it. A left join does not.

`ORDER BY u.name, o.id` lines the rows up by name. Asha, then Neha, then Rahul. Inside Asha the ids are 10, then 11. Neha and Rahul have NULL order ids, but their names differ, so the name separates them.

`LEFT OUTER JOIN` and `LEFT JOIN` are the same join. `OUTER` is an optional word. The script uses the short spelling `LEFT JOIN`.

### 2.2 WHERE after the left join deletes the pad

The third query adds `WHERE o.id IS NOT NULL` after the left join. Rahul's padded row has a NULL order id. `WHERE` cuts it. Neha's pad is cut too. The rows that remain are only Asha's, id 10 and 11. That result matches an inner join. The point of writing left was to keep the unmatched user. `WHERE` erased that point.

This is the trap. People write `LEFT JOIN` so a user with no order survives. Then they put a condition on the right table in `WHERE`. The pad's NULL fails the condition, and the unmatched rows disappear. "An order must exist" means an inner join. Write that with a plain inner join.

When the user must stay and the order test must also exist, write the test in `ON`. `ON` is part of the match. A left row that does not match still stays, with a NULL pad. The script below shows that gap. The first query puts `o.item = 'Dosa'` in `ON`. Asha has a Dosa, so the row is Asha|10. Chai is not part of this match. Rahul and Neha have no Dosa, so they stay with NULL. The second query puts the same item test in `WHERE`. Rahul and Neha are cut. Only Asha|10 remains.

```sql
CREATE TABLE usr (id INT PRIMARY KEY, name TEXT NOT NULL);
CREATE TABLE ord (id INT PRIMARY KEY, uid INT, item TEXT NOT NULL);
INSERT INTO usr VALUES (1,'Asha'),(2,'Rahul'),(3,'Neha');
INSERT INTO ord VALUES (10,1,'Dosa'),(11,1,'Chai'),(12,4,'Idli');
SELECT u.name, o.id FROM usr u LEFT JOIN ord o ON u.id = o.uid AND o.item = 'Dosa' ORDER BY u.name, o.id;
SELECT u.name, o.id FROM usr u LEFT JOIN ord o ON u.id = o.uid WHERE o.item = 'Dosa' ORDER BY u.name, o.id;
```

**Expected output**

```output
name|id
Asha|10
Neha|NULL
Rahul|NULL

name|id
Asha|10
```

The Java program runs the left join on H2 and prints the NULL pads. The name order is Asha, Neha, Rahul.

```java LeftNull.java run
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.Statement;

public class LeftNull {
    static Connection open() throws Exception {
        return DriverManager.getConnection("jdbc:h2:mem:LeftNull;DB_CLOSE_DELAY=-1", "sa", "");
    }
    static String cell(ResultSet rs, int i) throws Exception {
        String value = rs.getString(i);
        return rs.wasNull() ? "NULL" : value;
    }

    public static void main(String[] args) throws Exception {
        // left join on H2. A user with no order prints NULL.
        try (Connection c = open(); Statement st = c.createStatement()) {
            st.execute("CREATE TABLE usr (id INT PRIMARY KEY, name VARCHAR(20), pos INT)");
            st.execute("CREATE TABLE ord (id INT PRIMARY KEY, uid INT)");
            try (PreparedStatement ps = c.prepareStatement("INSERT INTO usr (id, name, pos) VALUES (?, ?, ?)")) {
                ps.setInt(1, 1); ps.setString(2, "Asha"); ps.setInt(3, 1); ps.executeUpdate();
                ps.setInt(1, 3); ps.setString(2, "Neha"); ps.setInt(3, 2); ps.executeUpdate();
                ps.setInt(1, 2); ps.setString(2, "Rahul"); ps.setInt(3, 3); ps.executeUpdate();
            }
            try (PreparedStatement ps = c.prepareStatement("INSERT INTO ord (id, uid) VALUES (?, ?)")) {
                ps.setInt(1, 10); ps.setInt(2, 1); ps.executeUpdate();
                ps.setInt(1, 11); ps.setInt(2, 1); ps.executeUpdate();
                ps.setInt(1, 12); ps.setInt(2, 4); ps.executeUpdate();
            }
            System.out.println("name|id");
            try (PreparedStatement ps = c.prepareStatement(
                    "SELECT u.name, o.id FROM usr u LEFT JOIN ord o ON u.id = o.uid ORDER BY u.pos, o.id");
                 ResultSet rs = ps.executeQuery()) {
                while (rs.next()) System.out.println(rs.getString(1) + "|" + cell(rs, 2));
            }
        }
    }

}
```

**Expected output**

```output
name|id
Asha|10
Asha|11
Neha|NULL
Rahul|NULL
```

## 3. RIGHT JOIN and FULL OUTER JOIN

:::company
name: Uber
hi: Ek system jaise Uber unmatched user aur unmatched order dono ko result mein rakhe. Yeh Uber ka trip table nahi hai.
en: A system like Uber could keep both an unmatched user and an unmatched order in the result. This is not Uber's trip table.
:::

:::steps
title: The other leftovers
subtitle: Like Uber keeping leftover rows from both sides
nodes: RIGHT | FULL | NULL name
captions: users | both | sort first
pill: warn | NULL first
step: 1. RIGHT | In this sample the result matches the left join | focus: 0
step: 2. FULL | Order 12 stays with a NULL name | focus: 1
step: 3. Sort | SQLite places the NULL name first | focus: 2
:::

### 3.1 RIGHT JOIN is the mirror

:::steps
title: RIGHT JOIN is the mirror
subtitle: Like a worked trace of RIGHT JOIN is the mirror
nodes: RIGHT JOIN | FROM ord o RIGHT JOIN usr u | usr | LEFT JOIN
captions: start | check | result | edge
pill: ok | trace
step: 1. RIGHT JOIN | keeps every row of the right table. | focus: 0
step: 2. FROM ord o RIGHT JOIN usr u | The right table is , because it is written after . | focus: 1
step: 3. usr | The unmatched order drops. | focus: 2
step: 4. LEFT JOIN | In this sample the result matches the left join: Asha 10, Asha 11, Neha NULL, Rahul NULL. | focus: 3
:::

`RIGHT JOIN` keeps every row of the right table. The script writes `FROM ord o RIGHT JOIN usr u`. The right table is `usr`, because it is written after `RIGHT JOIN`. Every user stays. The unmatched order drops. In this sample the result matches the left join: Asha 10, Asha 11, Neha NULL, Rahul NULL.

Right is the mirror of left. Swap the tables and write `LEFT JOIN`, and the meaning can be the same. Many teams write only `LEFT JOIN`, so the side that must stay is always on the left. Both spellings are valid. SQLite runs this `RIGHT JOIN`. Read the `FROM` line and see which table sits after the keyword. That table is the preserved side.

### 3.2 FULL OUTER and the NULL name

`FULL OUTER JOIN` keeps leftovers from both sides. A user with no order stays. An order with no user stays too. Asha stays twice. Rahul and Neha stay with a NULL order id. Order 12 stays, and its user name is NULL, because uid 4 matches no user.

`ORDER BY u.name, o.id` sorts by name. In ASC, SQLite treats NULL as smaller than every text, so the NULL name comes first. The first line is `NULL|12`. Then Asha, Neha, and Rahul. That is not a crash. It is NULL, and the lesson runner prints the word `NULL`. [Filtering & Sorting](../filtering-sorting/) shows `NULLS LAST` when you want NULL at the end. Without it, SQLite puts NULL at the start. The unmatched order of a full outer join therefore becomes the first line of the result.

The script below has six result sets. Read them against the story above. The first is inner. The second is left. The third is left plus `WHERE o.id IS NOT NULL`, which cuts the pads and matches an inner join. The fourth is right, which matches the second set in this sample. The fifth is full outer, with the NULL name first. The sixth is `CROSS JOIN`, and the count is 9. Cross opens in the next section. `3 * 3 = 9`, because there are three users and three orders, and a cross join does not care about a match.

```sql
CREATE TABLE usr (id INT PRIMARY KEY, name TEXT NOT NULL);
CREATE TABLE ord (id INT PRIMARY KEY, uid INT, item TEXT NOT NULL);
INSERT INTO usr VALUES (1,'Asha'),(2,'Rahul'),(3,'Neha');
INSERT INTO ord VALUES (10,1,'Dosa'),(11,1,'Chai'),(12,4,'Idli');
SELECT u.name, o.id, o.item FROM usr u INNER JOIN ord o ON u.id = o.uid ORDER BY o.id;
SELECT u.name, o.id FROM usr u LEFT JOIN ord o ON u.id = o.uid ORDER BY u.name, o.id;
SELECT u.name, o.id FROM usr u LEFT JOIN ord o ON u.id = o.uid WHERE o.id IS NOT NULL ORDER BY u.name, o.id;
SELECT u.name, o.id FROM ord o RIGHT JOIN usr u ON u.id = o.uid ORDER BY u.name, o.id;
SELECT u.name, o.id FROM usr u FULL OUTER JOIN ord o ON u.id = o.uid ORDER BY u.name, o.id;
SELECT COUNT(*) AS pairs FROM usr CROSS JOIN ord;
```

**Expected output**

```output
name|id|item
Asha|10|Dosa
Asha|11|Chai

name|id
Asha|10
Asha|11
Neha|NULL
Rahul|NULL

name|id
Asha|10
Asha|11

name|id
Asha|10
Asha|11
Neha|NULL
Rahul|NULL

name|id
NULL|12
Asha|10
Asha|11
Neha|NULL
Rahul|NULL

pairs
9
```

## 4. Self join, CROSS JOIN, and the old comma

:::company
name: LinkedIn
hi: Ek system jaise LinkedIn ek employee table ko usi table se jod kar boss ka naam nikaale. Yeh LinkedIn ka org chart nahi hai.
en: A system like LinkedIn could join an employee table to itself to read a boss name. This is not LinkedIn's org chart.
:::

:::steps
title: Same table, two names
subtitle: Like LinkedIn reading a boss name from the same table
nodes: self | cross | comma
captions: boss | 9 pairs | old risk
pill: warn | comma
step: 1. Self | Asha's boss is NULL, and Rahul's boss is Asha | focus: 0
step: 2. CROSS | 3 times 3 is 9, with no match | focus: 1
step: 3. Comma | The same 9 without WHERE, and an inner join once WHERE is added | focus: 2
:::

### 4.1 A table joined to itself

:::steps
title: A table joined to itself
subtitle: Like a worked trace of A table joined to itself
nodes: emp e | emp b | ON e.boss_id = b.id | LEFT JOIN
captions: start | check | result | edge
pill: ok | trace
step: 1. emp e | A self join means using one table twice in one query. | focus: 0
step: 2. emp b | Two aliases are required, or the two roles share one name. | focus: 1
step: 3. ON e.boss_id = b.id | matches the employee's boss id to the boss's id. | focus: 2
step: 4. LEFT JOIN | The lesson rows are Asha id 1 with boss id NULL, Rahul id 2 with boss id 1, Neha id 3 with boss id 1, and Kabir id 4 with boss id 2. | focus: 3
:::

A self join means using one table twice in one query. Two aliases are required, or the two roles share one name. `emp e` is the employee. `emp b` is the boss. `ON e.boss_id = b.id` matches the employee's boss id to the boss's id.

The lesson rows are Asha id 1 with boss_id NULL, Rahul id 2 with boss_id 1, Neha id 3 with boss_id 1, and Kabir id 4 with boss_id 2.

The join is a `LEFT JOIN` so that Asha stays. Her `boss_id` is NULL. NULL equals no id, so the boss name is NULL. Rahul's boss_id is 1, which is Asha. Neha's boss_id is also 1, which is Asha. Kabir's boss_id is 2, which is Rahul. `ORDER BY e.id` keeps Asha, Rahul, Neha, Kabir.

An inner self join would drop Asha, because her boss is NULL and no match forms. The top of the tree would then vanish from the result. The question "every employee, even with no boss" is a left self join.

```sql
CREATE TABLE emp (id INT PRIMARY KEY, name TEXT NOT NULL, boss_id INT);
INSERT INTO emp VALUES (1,'Asha',NULL),(2,'Rahul',1),(3,'Neha',1),(4,'Kabir',2);
SELECT e.name AS emp, b.name AS boss FROM emp e LEFT JOIN emp b ON e.boss_id = b.id ORDER BY e.id;
```

**Expected output**

```output
emp|boss
Asha|NULL
Rahul|Asha
Neha|Asha
Kabir|Rahul
```

### 4.2 CROSS JOIN and the comma

`CROSS JOIN` pairs every left row with every right row. There are three users and three orders. `3 * 3 = 9`. There is no `ON`. 9 does not mean 9 real orders. It means every combination, such as Rahul with Dosa and Asha with Idli. The last result of the script above, `pairs` 9, is that count.

A comma join is the old spelling. `FROM usr, ord` with no `WHERE` is a cross join. On this sample the count is 9 again. Add `WHERE u.id = o.uid` and it behaves as an inner join: only Asha's two rows, with order 12 outside. The query runs quietly. If the `WHERE` is forgotten, the rows multiply, and there is no error. Write `INNER JOIN ... ON` instead. The match sits next to the table names. A comma hides the match farther down.

```sql
CREATE TABLE usr (id INT PRIMARY KEY, name TEXT NOT NULL);
CREATE TABLE ord (id INT PRIMARY KEY, uid INT, item TEXT NOT NULL);
INSERT INTO usr VALUES (1,'Asha'),(2,'Rahul'),(3,'Neha');
INSERT INTO ord VALUES (10,1,'Dosa'),(11,1,'Chai'),(12,4,'Idli');
SELECT COUNT(*) AS pairs FROM usr, ord;
SELECT u.name, o.id FROM usr u, ord o WHERE u.id = o.uid ORDER BY o.id;
```

**Expected output**

```output
pairs
9

name|id
Asha|10
Asha|11
```

Write a cross join only when every combination is the question, such as every city with every month. When a match was required and the condition fell off, that same 9 is a bug.

## 5. Row multiplication

:::company
name: Myntra
hi: Ek system jaise Myntra ek sku ko kai sizes se jod kar teen rows bana de. Yeh Myntra ka catalog nahi hai.
en: A system like Myntra could join one sku to many sizes and turn one row into three. This is not Myntra's catalog.
:::

:::steps
title: One parent, many children
subtitle: Like Myntra multiplying one sku by three sizes
nodes: id 1 | id 2 | count 3
captions: three children | no match | not 1
pill: warn | fan-out
step: 1. Inner | id 2 is absent, because it has no child | focus: 1
step: 2. COUNT star | Three child rows, not a count of one parent | focus: 1
step: 3. LEFT count | The pad shows 1, and COUNT of the child id shows 0 | focus: 2
step: 4. id 1 | This node is id 1. Its role in the picture is three children. | focus: 0
:::

### 5.1 The inner count is 3

:::steps
title: The inner count is 3
subtitle: Like a worked trace of The inner count is 3
nodes: a | b | aid | JOIN
captions: start | check | result | edge
pill: ok | trace
step: 1. a | Table holds id 1 and id 2. | focus: 0
step: 2. b | Table holds three rows, and each has 1. | focus: 1
step: 3. aid | Id 1 matches three times. | focus: 2
step: 4. JOIN | Id 2 matches zero times, so the inner join drops it. | focus: 3
:::

Table `a` holds id 1 and id 2. Table `b` holds three rows, and each has `aid` 1. Id 2 has no child.

`JOIN` here is an inner join. Id 1 matches three times. Id 2 matches zero times, so the inner join drops it. Id 2 is absent from the result. `COUNT(*)` runs after the join. It is not counting the parent once. It is counting child rows. Id 1 has `n` 3. If the question were "how many parents", id 1 would be one without the join. The join repeated it three times. The count after the join is 3. A parent-only count would have stayed 1.

If the parent row held an amount and you took `SUM` of that amount after the join, the same amount would be added three times. The name of that bug is fan-out. Aggregate the child side on its own first, then join to the parent. That shape belongs to the subquery chapter. The script here shows the count, so the repeat is visible. When `n` is 3, a later `SUM` on the parent column can be tripled too.

```sql
CREATE TABLE a (id INT PRIMARY KEY);
CREATE TABLE b (id INT PRIMARY KEY, aid INT);
INSERT INTO a VALUES (1),(2);
INSERT INTO b VALUES (10,1),(11,1),(12,1);
SELECT a.id, COUNT(*) AS n FROM a JOIN b ON a.id = b.aid GROUP BY a.id ORDER BY a.id;
```

**Expected output**

```output
id|n
1|3
```

### 5.2 COUNT star on a left join counts the pad

:::steps
title: COUNT star on a left join counts the pad
subtitle: Like a worked trace of COUNT star on a left join counts the pad
nodes: LEFT JOIN | COUNT(*) | star_n | COUNT(b.id)
captions: start | check | result | edge
pill: ok | trace
step: 1. LEFT JOIN | brings id 2 back with a pad. | focus: 0
step: 2. COUNT(*) | treats that pad as one row, so id 2 has 1. | focus: 1
step: 3. star_n | That is not three children, and it is not zero children. | focus: 2
step: 4. COUNT(b.id) | skips a NULL id, so id 2 has 0. | focus: 3
:::

`LEFT JOIN` brings id 2 back with a pad. `COUNT(*)` treats that pad as one row, so id 2 has `star_n` 1. That is not three children, and it is not zero children. It is the pad. `COUNT(b.id)` skips a NULL id, so id 2 has `child_n` 0. Id 1 has three real child ids, so both counts are 3.

[Aggregation & GROUP BY](../aggregation-groupby/) repeats the rule: `COUNT(*)` counts rows, and `COUNT(column)` skips NULL. After a join, that same gap is the gap between a pad and a real child. The inner script leaves id 2 absent and shows 3 for id 1. The left script shows id 2, and it tells you which count is the pad.

```sql
CREATE TABLE a (id INT PRIMARY KEY);
CREATE TABLE b (id INT PRIMARY KEY, aid INT);
INSERT INTO a VALUES (1),(2);
INSERT INTO b VALUES (10,1),(11,1),(12,1);
SELECT a.id, COUNT(*) AS star_n, COUNT(b.id) AS child_n FROM a LEFT JOIN b ON a.id = b.aid GROUP BY a.id ORDER BY a.id;
```

**Expected output**

```output
id|star_n|child_n
1|3|3
2|1|0
```

> Keep this: inner keeps only matches. Left gives an unmatched left row a NULL pad. `WHERE` cuts that pad and turns left into inner. SQLite sorts a full-outer NULL name first. A one-to-many `COUNT(*)` counts children.

## Summary

- **1. INNER JOIN.** `ON u.id = o.uid` means the user's id equals the order's `uid`.
- **2. LEFT JOIN and the WHERE trap.** `LEFT JOIN` keeps every row of the left table.
- **3. RIGHT JOIN and FULL OUTER JOIN.** `RIGHT JOIN` keeps every row of the right table.
- **4. Self join, CROSS JOIN, and the old comma.** A self join means using one table twice in one query.
- **5. Row multiplication.** Table `b` holds three rows, and each has `aid` 1.
- inner keeps only matches. Left gives an unmatched left row a NULL pad. `WHERE` cuts that pad and turns left into inner. SQLite sorts a full-outer NULL name first. A one-to-many `COUNT(*)` counts children.
## Practice Questions

1. Why does Asha appear twice in the inner result? Why are Rahul, Neha, and order 12 absent?

:::answer
Start from the sample in the question. Why does `INNER JOIN` drop Rahul, Neha, and order 12, and why does Asha appear twice? Why does `LEFT JOIN` keep an unmatched user with a NULL order id, and why does `WHERE` cut that NULL and turn the join into an inner join? Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

2. With what value does the left join keep Rahul and Neha? Why is order 12 absent from that result?

:::answer
Start from the sample in the question. Why does `INNER JOIN` drop Rahul, Neha, and order 12, and why does Asha appear twice? Why does `LEFT JOIN` keep an unmatched user with a NULL order id, and why does `WHERE` cut that NULL and turn the join into an inner join? Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

3. What does `WHERE o.id IS NOT NULL` erase after a left join? Why does `item = 'Dosa'` inside `ON` keep Neha?

:::answer
Start from `WHERE o.id IS NOT NULL`, `item = 'Dosa'`, `ON`. Why does `INNER JOIN` drop Rahul, Neha, and order 12, and why does Asha appear twice? Why does `LEFT JOIN` keep an unmatched user with a NULL order id, and why does `WHERE` cut that NULL and turn the join into an inner join? Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

4. Why does the right join match the left join in this sample? Why is the first full-outer line `NULL|12`?

:::answer
Start from `NULL|12`. The third is left plus `WHERE o.id IS NOT NULL`, which cuts the pads and matches an inner join. The fourth is right, which matches the second set in this sample. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

5. Why is Asha's boss NULL in the self join? Why is Kabir's boss Rahul?

:::answer
Start from the sample in the question. Why does `INNER JOIN` drop Rahul, Neha, and order 12, and why does Asha appear twice? Why does `LEFT JOIN` keep an unmatched user with a NULL order id, and why does `WHERE` cut that NULL and turn the join into an inner join? Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

6. Why is `CROSS JOIN` 9? Why is the comma `FROM usr, ord` also 9 when `WHERE` is missing?

:::answer
Start from `CROSS JOIN`, `FROM usr, ord`, `WHERE`. `FROM usr, ord` with no `WHERE` is a cross join. Add `WHERE u.id = o.uid` and it behaves as an inner join: only Asha's two rows, with order 12 outside. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

7. Why is id 2 absent from the inner count, and why is id 1's `n` 3? On the left join, why does `COUNT(*)` show 1 for id 2 when `COUNT(b.id)` is 0?

:::answer
Start from `n`, `COUNT(*)`, `COUNT(b.id)`. `ON u.id = o.uid` means the user's id equals the order's `uid`. When they are not equal, the row is absent from the result. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

## Assignment

Write `JoinStory.java`. Picture users Asha, Neha, and Rahul. Orders 10 and 11 belong only to Asha. Print `inner` first, then print `Asha` twice, because there are two matching orders. Then print `left`, then `Asha|10`, `Asha|11`, `Neha|NULL`, and `Rahul|NULL`. The public class name must match the file name. This is arrays and prints. It is not a database engine. Run the SQL left result yourself and line up the NULL pads.

```text
inner
Asha
Asha
left
Asha|10
Asha|11
Neha|NULL
Rahul|NULL
```

## Q&A

:::qa
Why does INNER JOIN drop unmatched rows?
---
Inner means a match on both sides. Asha's id 1 meets orders 10 and 11, so she appears twice. Rahul and Neha have no order, so they drop. Order 12 has uid 4, which meets no user, so that order drops too.

A NULL key also fails to match, because a comparison inside `ON` is unknown. When the question is "every user", inner is the wrong tool. The tool for that question is a left join.
:::

:::qa
How does WHERE turn a left join into an inner join?
---
A left join gives an unmatched user a NULL pad. `WHERE o.id IS NOT NULL` treats that pad as a failure, because the id is NULL. Rahul and Neha are cut. The rows that remain are the rows the inner join had. The benefit of writing left is gone.

An item test inside `ON` limits the match and does not erase the user. Dosa inside `ON` gives Asha the row 10 and keeps Neha and Rahul with NULL. The same test inside `WHERE` leaves only Asha|10.
:::

:::qa
Why does a NULL name sort first in FULL OUTER?
---
A full outer join keeps order 12, because uid 4 has no user. That row's name is NULL. `ORDER BY u.name` in SQLite treats NULL as smaller than every value, so `NULL|12` is the first line. Asha, Neha, and Rahul follow.

That cell is not an empty string, and it is not a crash. When NULL should sit at the end, write `NULLS LAST`, which the filtering chapter shows. Do not trust the default without that word.
:::

:::qa
Why is a self join not two tables?
---
A self join is one table with two aliases. `e` is the employee and `b` is the boss. `e.boss_id = b.id` reads the boss name. Rahul and Neha have boss Asha. Kabir has boss Rahul. Asha's boss_id is NULL, so the left join keeps her boss as NULL.

Without an alias both roles are named `emp`, and the query cannot say which copy is the boss. An inner self join drops Asha, because NULL does not match.
:::

:::qa
Why does a comma join create extra rows?
---
`FROM usr, ord` is the old cross join. Three users and three orders make 9 pairs, with no match at all. Add `WHERE u.id = o.uid` and only Asha's two rows remain. Forget the `WHERE` and the query does not error. It returns those 9 rows.

`INNER JOIN ... ON` writes the match beside the tables. A comma hides the match farther down. Write a cross join only when every combination really is the question.
:::

:::qa
Why is COUNT 3 after the join when the parent is one row?
---
Id 1 has three children. The inner join builds three rows. `COUNT(*)` counts those three rows. It is not a count of one parent. Id 2 has no child, so the inner join leaves it out. The printed `n` is 3.

A left join gives id 2 one pad. `COUNT(*)` counts that pad as 1. `COUNT(b.id)` skips NULL and counts 0. A `SUM` of a parent amount after the join can triple. Aggregate first, then join.
:::

:::qa
Why does RIGHT JOIN match LEFT in this sample?
---
A right join keeps every row of the right table. In the script the right table is `usr`. Every user stays, and order 12 drops because it has no user. Those are the same rows the left join returns, where the left table is the users.

That is the mirror. The preserved side is the table after the keyword in a right join, and the table before the keyword in a left join. Teams often write only left, so a reader watches one direction.
:::
