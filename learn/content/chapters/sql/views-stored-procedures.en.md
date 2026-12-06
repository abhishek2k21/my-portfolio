---
title: Views & Stored Procedures
slug: views-stored-procedures
section: sql
description: A view is a saved SELECT, not a copy of rows. The running cousin of a procedure is an H2 alias.
tags: [sql, view, stored-procedure, alias, trigger]
---

## Introduction

`CREATE VIEW` saves a `SELECT` under a name. It is not a copy of the rows. When you read the view, the engine runs that same `SELECT` against the base table. If salary is not in the view, the screen does not see salary, but the table still holds salary. A view is a hidden list, not a second store.

This chapter answers five questions. How does a simple view hide a column? How does an aggregate view save a `SUM`? Why does a base-table update show up in the view, and why does SQLite refuse `UPDATE` on the view? Why does MySQL `CREATE PROCEDURE` not run here, and what does the H2 alias run instead? What changes when the logic lives in the database rather than in the app?

The scripts run on SQLite. The salaries `900`, `700`, and `400` are lesson numbers, not a company payroll. Filtering was in [Filtering & Sorting](../filtering-sorting/). Plans open in [Query Optimization](../query-optimization/). A Java connection is in [JDBC](../jdbc/). The alias in this chapter also runs on a JDBC connection, but the topic is the view and the procedure.

## 1. A view is a saved SELECT

:::company
name: IRCTC
hi: IRCTC yeh khule mein karta hai: passenger train book karta hai aur site us booking ka PNR dikhati hai. Diagram yahi dikhata hai: delhi ke naam dikha hai aur salary column chhupa hai.
en: IRCTC shows Delhi names and hide the salary column. In public, a passenger books a train and the site shows that booking's PNR.
:::

:::steps
title: Hide the salary
subtitle: Like IRCTC showing Delhi names and hiding salary
nodes: emp | delhi view | names
captions: all rows | saved SELECT | no salary
pill: ok | names only
step: 1. Table | Three rows, and salary is in the table | focus: 0
step: 2. View | The SELECT keeps only id and name | focus: 1
step: 3. Read | Asha and Neha come back | focus: 2
:::

### 1.1 The select list is the screen

:::steps
title: The select list is the screen
subtitle: Like a worked trace of The select list is the screen
nodes: emp | 900 | 400 | 700
captions: start | check | result | edge
pill: ok | trace
step: 1. emp | The table has three rows. | focus: 0
step: 2. 900 | Asha is in Delhi with salary 900. | focus: 1
step: 3. 400 | Rahul is in Pune with salary 400. | focus: 2
step: 4. 700 | Neha is in Delhi with salary 700. | focus: 3
:::

The table `emp` has three rows. Asha is in Delhi with salary `900`. Rahul is in Pune with salary `400`. Neha is in Delhi with salary `700`. The view `delhi` keeps rows whose city is Delhi, and the select list has only `id` and `name`. Salary is not in that result. Rahul is out because his city is Pune.

The view does not write a second set of rows to disk. The base table is the only place the rows live. A view means: run this `SELECT` again under this name. Hiding a column is that select list. Salary is still in the table. The consumer of the view has no salary column, so that query cannot return the number. If you need salary, read `emp`, not the view.

### 1.2 Names, then city totals

The first script creates the table, creates the `delhi` view, and reads the names with `ORDER BY id`. Id `1` is Asha. Id `3` is Neha. Id `2` never enters the view. The first result is Asha, then Neha. The second result is `city_pay`. The next section opens that sum. Both results come from one script, because both views sit on the same `emp`.

`ORDER BY id` matters here. Without an order, the engine may return any sequence. In this sample Asha and Neha also fall in that order alphabetically, so the names alone do not show the difference. Write the rule anyway. A screen order is not a promise until `ORDER BY` is there.

```sql
CREATE TABLE emp (id INT PRIMARY KEY, name TEXT, salary INT, city TEXT);
INSERT INTO emp VALUES (1,'Asha',900, 'Delhi'),(2,'Rahul',400,'Pune'),(3,'Neha',700,'Delhi');
CREATE VIEW delhi AS SELECT id, name FROM emp WHERE city = 'Delhi';
SELECT name FROM delhi ORDER BY id;
CREATE VIEW city_pay AS SELECT city, SUM(salary) AS total FROM emp GROUP BY city;
SELECT city, total FROM city_pay ORDER BY city;
```

**Expected output**

```output
name
Asha
Neha

city|total
Delhi|1600
Pune|400
```

## 2. An aggregate view

:::company
name: Uber
hi: Uber yeh khule mein karta hai: rider trip maangta hai aur paas ka driver accept karta hai. Diagram yahi dikhata hai: har city ka kul pay ek saved query se dikha hai.
en: Uber shows each city's total pay from one saved query. In public, a rider requests a trip and a nearby driver accepts it.
:::

:::steps
title: Sum by city
subtitle: Like Uber showing each city total from one view
nodes: rows | GROUP BY | total
captions: salaries | one city | sum
pill: ok | lesson totals
step: 1. Group | Delhi is one row, Pune is one row | focus: 0
step: 2. Sum | 900 and 700 add up to 1600 | focus: 1
step: 3. Read | ORDER BY city puts Delhi first | focus: 2
:::

### 2.1 One row per city

:::steps
title: One row per city
subtitle: Like a worked trace of One row per city
nodes: city_pay | SUM(salary) | total | 900
captions: start | check | result | edge
pill: ok | trace
step: 1. city_pay | Delhi has two salaries, 900 and 700. | focus: 0
step: 2. SUM(salary) | Pune has only Rahul, so the total is 400. | focus: 1
step: 3. total | puts Delhi first and Pune after it. | focus: 2
step: 4. 900 | This is not an employee list. | focus: 3
:::

`city_pay` holds `SUM(salary)` for each city. The column name is `total`. Delhi has two salaries, `900` and `700`. Their sum is `1600`. Pune has only Rahul, so the total is `400`. `ORDER BY city` puts Delhi first and Pune after it. This is not an employee list. It is a grouped result. Each city is one row.

An aggregate view helps when the screen wants the same sum every time and you want to give that `GROUP BY` a name. The consumer writes `SELECT city, total FROM city_pay`. They do not have to remember the `emp` schema. Every caller gets the calculation that lives in the view. If a salary changes, the next read shows the new sum, because the view is not a copy of the rows.

### 2.2 A sum is not a row you can edit

`1600` is not one person's salary. It is the sum of two rows. You cannot `UPDATE` that row into a new salary, because the engine would not know which part should change. A simple view is not writable in this lesson's SQLite either. The next section keeps that refusal in prose, with the exact message. The Java below only prints the totals the view already showed. It does not touch a database. It is a model, so the sums stay in front of you.

```java CityPay.java run
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.Statement;

public class CityPay {
    static Connection open() throws Exception {
        return DriverManager.getConnection("jdbc:h2:mem:CityPay;DB_CLOSE_DELAY=-1", "sa", "");
    }
    static String cell(ResultSet rs, int i) throws Exception {
        String value = rs.getString(i);
        return rs.wasNull() ? "NULL" : value;
    }

    public static void main(String[] args) throws Exception {
        // view city_pay: Delhi is 900 plus 700, Pune is 400
        try (Connection c = open(); Statement st = c.createStatement()) {
            st.execute("CREATE TABLE pay (city VARCHAR(20), amt INT)");
            st.execute("INSERT INTO pay VALUES ('Delhi',900),('Delhi',700),('Pune',400)");
            st.execute("CREATE VIEW city_pay AS SELECT city, SUM(amt) AS total FROM pay GROUP BY city");
            try (PreparedStatement ps = c.prepareStatement("SELECT city, total FROM city_pay ORDER BY city");
                 ResultSet rs = ps.executeQuery()) {
                while (rs.next()) {
                    System.out.println(rs.getString(1));
                    System.out.println(rs.getInt(2));
                }
            }
        }
    }

}
```

**Expected output**

```output
Delhi
1600
Pune
400
```

## 3. The view sees a base-table change

:::company
name: Google Maps
hi: Google Maps yeh khule mein karta hai: koi jagah search karta hai aur map route dikhata hai. Diagram yahi dikhata hai: base row badalne ke baad view mein naya naam dikha hai.
en: Google Maps shows a new name from a view after the base row changes. In public, a person searches a place and the map draws a route.
:::

:::steps
title: The view follows the table
subtitle: Like Google Maps showing a new name after the base row changes
nodes: emp update | delhi view | Asha K
captions: base row | same SELECT | new name
pill: ok | not a copy
step: 3. Update emp | The name on id 1 becomes Asha K | focus: 2
step: 2. Read view | The SELECT runs again | focus: 1
step: 3. No copy | The old name does not stay in the view | focus: 2
step: 1. emp update | In "The view follows the table", emp update is the first stop, before delhi view. The note "base row" is what you check on this stop: emp update means base row at this moment. | focus: 0
:::

### 3.1 Update emp, then read delhi

:::steps
title: Update emp, then read delhi
subtitle: Like a worked trace of Update emp, then read delhi
nodes: delhi | emp | 1 | Asha K
captions: start | check | result | edge
pill: ok | trace
step: 1. delhi | The second script builds the same table and the same view. | focus: 0
step: 2. emp | It then updates emp, not the view: the name on id 1 becomes Asha K. | focus: 1
step: 3. 1 | The view had not kept a copy of the old name. | focus: 2
step: 4. Asha K | The base row changed, and the saved shows the new name. | focus: 3
:::

The second script builds the same table and the same `delhi` view. It then updates `emp`, not the view: the name on id `1` becomes `Asha K`. After that, `SELECT name FROM delhi ORDER BY id` runs. The output is `Asha K` and `Neha`. The view had not kept a copy of the old name. The base row changed, and the saved `SELECT` shows the new name. Rahul is still in Pune, so he is still outside the view.

This test is the gap between "a copy" and "a saved query". If the view had copied the rows, an update to `emp` would leave the view alone. Here the update shows through. Do not treat a view as a cache. A cache can hold old data. A view sees the current rows on every read. Salary is still in the table. It is still absent from the view's select list. The name changed. The column list did not.

### 3.2 SQLite will not write through the view

If the statement is `UPDATE delhi SET name = 'Asha K' WHERE id = 1`, SQLite answers `cannot modify delhi because it is a view`. That failing `UPDATE` is not in a checked script in this chapter, because the script would stop there. The message stays in prose so you can remember it, and the script that does run can stay green.

Some engines update a simple view when the view is one base table, with no aggregate, no join, and no `DISTINCT`. MySQL and PostgreSQL can write through that kind of simple view. SQLite does not, even when `delhi` is a direct `SELECT` from one table. `city_pay` is usually not writable on those other engines either, because `total` is a sum. The rule in this lesson is the SQLite rule: read from the view, write on the base table.

```sql
CREATE TABLE emp (id INT PRIMARY KEY, name TEXT, salary INT, city TEXT);
INSERT INTO emp VALUES (1,'Asha',900,'Delhi'),(2,'Rahul',400,'Pune'),(3,'Neha',700,'Delhi');
CREATE VIEW delhi AS SELECT id, name FROM emp WHERE city = 'Delhi';
UPDATE emp SET name = 'Asha K' WHERE id = 1;
SELECT name FROM delhi ORDER BY id;
```

**Expected output**

```output
name
Asha K
Neha
```

## 4. Stored procedures and a running alias

:::company
name: Zomato
hi: Zomato yeh khule mein karta hai: diner restaurant se order karta hai aur delivery partner wahi order laata hai. Diagram yahi dikhata hai: ek chhota hisaab database ke paas rakhta hai.
en: Zomato keeps a small calculation next to the data. In public, a diner orders from a restaurant and a delivery partner brings that order.
:::

:::steps
title: Procedure versus alias
subtitle: Like Zomato keeping a small calculation next to the data
nodes: MySQL text | not run | H2 alias
captions: illustrative | skipped | 42
pill: warn | not SQLite
step: 1. Procedure | CREATE PROCEDURE is not executed here | focus: 0
step: 2. Alias | H2 DOUBLE_IT does run | focus: 1
step: 3. Result | Twice 21 is 42 | focus: 2
:::

### 4.1 The MySQL block was not executed

:::steps
title: The MySQL block was not executed
subtitle: Like a worked trace of The MySQL block was not executed
nodes: SELECT | CREATE PROCEDURE | IN | OUT
captions: start | check | result | edge
pill: ok | trace
step: 1. SELECT | A stored procedure is a saved program inside the database. | focus: 0
step: 2. CREATE PROCEDURE | The caller uses its name instead of repeating a whole SELECT. | focus: 1
step: 3. IN | IN is the input, OUT is the output, and the body builds the value with SET. | focus: 2
step: 4. OUT | That syntax is not SQLite. | focus: 3
:::

A stored procedure is a saved program inside the database. The caller uses its name instead of repeating a whole `SELECT`. MySQL writes `CREATE PROCEDURE`. `IN` is the input, `OUT` is the output, and the body builds the value with `SET`. That syntax is not SQLite. SQLite does not run this statement as a procedure.

The next block is illustrative. This lesson did not execute it. There is no output box, because no result was produced. Read it so the MySQL shape is familiar. Do not paste it into the checked SQL of this chapter. It has `BEGIN` and `END`, and the body holds a semicolon. That semicolon can split a checked script if you send it through the SQLite splitter. The fence stays separate, and it was not executed.

```sql illustrative
CREATE PROCEDURE double_it(IN x INT, OUT y INT)
BEGIN
  SET y = x * 2;
END
```

### 4.2 The alias that actually runs

The piece that really runs in this lesson is H2 `CREATE ALIAS`. A Java method becomes a SQL function. `DOUBLE_IT(21)` returns `42`. That is the running cousin of a stored procedure: a small piece of logic next to the connection, without MySQL `CREATE PROCEDURE`. The comment in the code says the same thing.

The program opens the in-memory database `jdbc:h2:mem:alias`. The alias is created on that connection. `SELECT DOUBLE_IT(21)` returns one row. `rs.next()` moves to that row, and `getInt(1)` reads the first column. Try-with-resources closes the connection and the statement. There is no `System.in`. The input `21` is in the code, not on the keyboard. The only output is `42`.

```java AliasFun.java run
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.ResultSet;
import java.sql.Statement;

public class AliasFun {
    public static void main(String[] args) throws Exception {
        // H2 stored routine. MySQL would say CREATE PROCEDURE. This lesson runs the alias.
        try (Connection c = DriverManager.getConnection("jdbc:h2:mem:alias");
             Statement st = c.createStatement()) {
            st.execute("CREATE ALIAS DOUBLE_IT AS 'int doubleIt(int x) { return x * 2; }'");
            try (ResultSet rs = st.executeQuery("SELECT DOUBLE_IT(21)")) {
                rs.next();
                System.out.println(rs.getInt(1));
            }
        }
    }
}
```

**Expected output**

```output
42
```

## 5. Where the logic lives

:::company
name: Swiggy
hi: Swiggy yeh khule mein karta hai: customer khana order karta hai, restaurant accept karta hai, aur delivery partner wahi order le jaata hai. Diagram yahi dikhata hai: logic ko app ke saath ship karta hai ya database mein rakhta hai.
en: Swiggy ships logic with the app or keep it in the database. In public, a customer places a food order, the restaurant accepts it, and a delivery partner carries that order.
:::

:::steps
title: Where the rule lives
subtitle: Like Swiggy shipping the rule with the app
nodes: database | app | release
captions: near data | near tests | one deploy
pill: ok | ship with app
step: 1. In the database | Close to the data, harder to test | focus: 0
step: 2. In the app | Versioned with the service | focus: 1
step: 3. Trigger | It runs on insert, update, or delete | focus: 2
:::

### 5.1 Close to the data, or close to the service

:::steps
title: Close to the data, or close to the service
subtitle: Like a worked trace of Close to the data, or close to the service
nodes: DOUBLE_IT | SELECT | GROUP BY | Close
captions: start | check | result | edge
pill: ok | trace
step: 1. DOUBLE_IT | Logic in the database sits close to the data. | focus: 0
step: 2. SELECT | Every app can call the same rule, whether the client is Java or something else. | focus: 1
step: 3. GROUP BY | is a small model of that idea: the calculation sits next to the SQL. | focus: 2
step: 4. Close | The cost is that the rule is not versioned with the service release. | focus: 3
:::

Logic in the database sits close to the data. Every app can call the same rule, whether the client is Java or something else. `DOUBLE_IT` is a small model of that idea: the calculation sits next to the SQL. The cost is that the rule is not versioned with the service release. Tests are harder too, because you need a database, and the procedure diff shows up in git only when someone saves it on purpose. Two services can see an old rule and a new rule at the same time, and it is unclear which one is running.

Shipping the logic in the app is direct. The code, the tests, and the release live in one place. The database stays for rows, keys, and constraints. A view is a good fit when it is only a saved `SELECT`: hide a column, or hand every caller the same `GROUP BY`. A procedure gets heavy when a business rule hides inside it and the app tests never touch it. The small doubling is shown here as an alias so the shape is clear. In production a calculation that small usually stays in the app, not next to the data.

### 5.2 One sentence on triggers

:::steps
title: One sentence on triggers
subtitle: Like a worked trace of One sentence on triggers
nodes: SELECT | cannot modify delhi because  | CREATE PROCEDURE | 21
captions: start | check | result | edge
pill: ok | trace
step: 1. SELECT | A trigger runs on insert, update, or delete. | focus: 0
step: 2. cannot modify delhi because | This lesson does not include a trigger body. | focus: 1
step: 3. CREATE PROCEDURE | Semicolons inside a body become extra statements in the middle of a checked script. | focus: 2
step: 4. 21 | Only the timing is here: the database fires it on a write. | focus: 3
:::

A trigger runs on insert, update, or delete.

This lesson does not include a trigger body. Semicolons inside a body become extra statements in the middle of a checked script. Only the timing is here: the database fires it on a write. A view is a saved `SELECT` for a read. A trigger is a saved action for a write. Do not use one in place of the other.

> Keep this: a view is not a copy of rows. SQLite does not modify a view, and the message is `cannot modify delhi because it is a view`. `CREATE PROCEDURE` was not executed here. The running cousin is the H2 alias, and twice `21` is `42`.

## Summary

- **1. A view is a saved SELECT.** The view `delhi` keeps rows whose city is Delhi, and the select list has only `id` and `name`.
- **2. An aggregate view.** `city_pay` holds `SUM(salary)` for each city.
- **3. The view sees a base-table change.** The second script builds the same table and the same `delhi` view.
- **4. Stored procedures and a running alias.** A stored procedure is a saved program inside the database.
- **5. Where the logic lives.** Logic in the database sits close to the data.
- a view is not a copy of rows. SQLite does not modify a view, and the message is `cannot modify delhi because it is a view`. `CREATE PROCEDURE` was not executed here. The running cousin is the H2 alias, and twice `21` is `42`.
## Practice Questions

1. Why is salary absent from the `delhi` view, and why is Rahul absent from the result?

:::answer
**Answer:** Salary is absent from the `delhi` view because the `SELECT` takes only `id, name`. Rahul is absent from the result because his city is Pune. The names are Asha and Neha.

1. A view is a saved query. `delhi` means the `emp` rows whose city is Delhi, and from those rows only id and name.
2. Salary is not in the view's list. Asha's salary in the base table is `900`, and this query does not ask for that column.
3. Rahul's city is Pune. `WHERE city = 'Delhi'` leaves him out. The two Delhi rows are Asha and Neha.
4. `ORDER BY id` places Asha first, then Neha. The primary key is `id`. A primary key is the column that identifies a row.

```sql
CREATE TABLE emp (id INT PRIMARY KEY, name TEXT, salary INT, city TEXT);
INSERT INTO emp VALUES (1, 'Asha', 900, 'Delhi'), (2, 'Rahul', 400, 'Pune'), (3, 'Neha', 700, 'Delhi');
CREATE VIEW delhi AS SELECT id, name FROM emp WHERE city = 'Delhi';
SELECT name FROM delhi ORDER BY id;
```

**Expected output**

```output
name
Asha
Neha
```

**Edges:** An empty `emp` makes the view print only a header. A NULL Delhi salary still returns the name, because the view never reads salary. A second Rahul who lives in Delhi would add a third name. `SELECT *` from the view still returns only id and name, not salary.
:::

2. How do Delhi `1600` and Pune `400` get built in `city_pay`? Which city does `ORDER BY city` put first?

:::answer
**Answer:** Delhi is `1600`, because `900 + 700`. Pune is `400`, Rahul's salary. `ORDER BY city` places Delhi first, then Pune.

1. View `city_pay` computes `SUM(salary)` for each city. A view is a saved query, not a separate copy of the rows.
2. Delhi holds Asha `900` and Neha `700`. `900 + 700 = 1600`.
3. Pune holds only Rahul `400`. The total is `400`.
4. `ORDER BY city` is text order. `Delhi` comes before `Pune`, not because of the size of the total.

```sql
CREATE TABLE emp (id INT PRIMARY KEY, name TEXT, salary INT, city TEXT);
INSERT INTO emp VALUES (1, 'Asha', 900, 'Delhi'), (2, 'Rahul', 400, 'Pune'), (3, 'Neha', 700, 'Delhi');
CREATE VIEW city_pay AS SELECT city, SUM(salary) AS total FROM emp GROUP BY city;
SELECT city, total FROM city_pay ORDER BY city;
```

**Expected output**

```output
city|total
Delhi|1600
Pune|400
```

**Edges:** An empty table makes the view print only a header, with no city line of `0`. A NULL salary does not enter the sum. A NULL city becomes its own group. Another Delhi row of `100` would make Delhi `1700`. A `HAVING` written inside the view can drop a small city from the result.
:::

3. Why does `delhi` show `Asha K` after the name update on `emp`? What would a copy have kept?

:::answer
**Answer:** As soon as the `emp` name becomes `Asha K`, the `delhi` view shows `Asha K`. If the view were a copy, the old name `Asha` would still be sitting there.

1. A view is not a second copy of the rows. On a read, the engine runs the query against the current `emp` rows.
2. `UPDATE emp SET name = 'Asha K' WHERE id = 1` changes the base table. Id `1` is still in Delhi.
3. `SELECT name FROM delhi` now returns `Asha K` on the first line. Neha is the second line. Rahul is still outside the view.
4. If `delhi` had copied the rows, the first name would stay `Asha` after the base update. The new name shows up at once, so this is not a copy.

```sql
CREATE TABLE emp (id INT PRIMARY KEY, name TEXT, salary INT, city TEXT);
INSERT INTO emp VALUES (1, 'Asha', 900, 'Delhi'), (2, 'Rahul', 400, 'Pune'), (3, 'Neha', 700, 'Delhi');
CREATE VIEW delhi AS SELECT id, name FROM emp WHERE city = 'Delhi';
UPDATE emp SET name = 'Asha K' WHERE id = 1;
SELECT name FROM delhi ORDER BY id;
```

**Expected output**

```output
name
Asha K
Neha
```

**Edges:** An update of id `99` touches `0` rows and the view keeps the old name. Moving Asha's city to Pune removes her from `delhi`. On an empty table the update is quiet and the view prints only a header. A direct update of the view is a different question. SQLite refuses it.
:::

4. What exact message does SQLite return for `UPDATE delhi`, and why is that statement not in a checked script?

:::answer
**Answer:** SQLite's exact message is `cannot modify delhi because it is a view`. That `UPDATE` is absent from the checked script because the runner stops at the first error and the rest of the script never runs.

1. `sqlite_master` shows that `delhi` has type `view`, not `table`. A view is a saved query.
2. The statement `UPDATE delhi SET name = 'Asha K' WHERE id = 1` tries to write the view as if it were a table. SQLite does not modify a view of this shape.
3. The error text is exactly `cannot modify delhi because it is a view`. No row changes.
4. An update of the base table `emp` does run, and the view shows the new name on the next read. Putting the failing statement in the success script stops the run on this message.

```sql
CREATE TABLE emp (id INT PRIMARY KEY, name TEXT, city TEXT);
INSERT INTO emp VALUES (1, 'Asha', 'Delhi');
CREATE VIEW delhi AS SELECT id, name FROM emp WHERE city = 'Delhi';
SELECT type, name FROM sqlite_master WHERE name = 'delhi';
```

**Expected output**

```output
type|name
view|delhi
```

**Edges:** A wrong view name produces `no such table`, not the view message. An empty base table does not change the error. After `DROP VIEW` the name leaves the catalog. Some engines update a simple view. The message for this SQLite script is the one quoted above.
:::

5. Why did this lesson not execute the `CREATE PROCEDURE` block, and what does `DOUBLE_IT(21)` print?

:::answer
**Answer:** The lesson did not execute `CREATE PROCEDURE`, because SQLite stops with `near "PROCEDURE": syntax error`. The H2 alias `DOUBLE_IT(21)` prints `42`.

1. A MySQL procedure is written with `CREATE PROCEDURE`, plus `IN` and `OUT`. That syntax is not SQLite. Putting it in the checked SQL makes the runner stop on the error.
2. What runs here is H2's `CREATE ALIAS`. A Java method becomes a SQL function. That is a working cousin of a stored procedure, not the same MySQL statement.
3. `DOUBLE_IT` doubles its argument. `21 * 2 = 42`. The `PreparedStatement` binds `21` to `?`.
4. The program prints only `42`. The memory database `jdbc:h2:mem:ViewAnsDouble` ends with the connection.

```java ViewAnsDouble.java run
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.Statement;

public class ViewAnsDouble {
    public static void main(String[] args) throws Exception {
        // H2 alias stands in for a procedure. The argument 21 comes back doubled.
        try (Connection c = DriverManager.getConnection("jdbc:h2:mem:ViewAnsDouble");
             Statement st = c.createStatement()) {
            st.execute("CREATE ALIAS DOUBLE_IT AS 'int doubleIt(int x) { return x * 2; }'");
            try (PreparedStatement ps = c.prepareStatement("SELECT DOUBLE_IT(?)")) {
                ps.setInt(1, 21);
                try (ResultSet rs = ps.executeQuery()) {
                    rs.next();
                    System.out.println(rs.getInt(1));
                }
            }
        }
    }
}
```

**Expected output**

```output
42
```

**Edges:** `DOUBLE_IT(0)` returns `0`. A negative argument `-21` returns `-42`. An alias with a bad Java type fails and does not print `42`. The same alias statement does not run on a SQLite connection. A NULL argument can come back as NULL in H2. It does not become zero times two.
:::

6. Why are tests and versions harder when logic lives in the database? On which writes does a trigger run?

:::answer
**Answer:** Logic kept in the database needs a database for a test, and the rule does not version itself with the git release. The trigger runs on the insert write. The audit line would be `insert Asha`.

1. An application function can be called directly from a test. A database procedure runs only when a connection and a schema exist. Two services can see an old rule and a new rule at the same time.
2. The procedure's diff shows up when someone saves it in a file. A rule that lives only in the database can miss code review.
3. A trigger is a saved action the engine runs by itself on a write. This one is `AFTER INSERT ON emp`. As soon as Asha is inserted, the trigger writes `insert Asha` into `audit`.
4. `SELECT` does not fire the trigger. Only a write does. An update or a delete does not fire this trigger, because it was created for `INSERT`.

**Edges:** With no insert, `emp` is empty and `audit` stays empty too. A second insert builds a second audit row. An insert that fails a constraint does not fire an `AFTER INSERT` trigger. If `NEW.name` is NULL and the column allows it, the action can join an empty tail after `insert `. Forget the trigger and the write still succeeds quietly, with no audit line.
:::

## Assignment

Write `CityEcho.java`. First print the two Delhi names, `Asha` then `Neha`. Then print the city totals: a line `Delhi`, a line `1600`, a line `Pune`, and a line `400`. Do not put salary in the name list. The public class and the file name must match. Do not read from the keyboard. Run both view scripts yourself and match these lines. `1600` is the lesson sum, not a company total.

```text
Asha
Neha
Delhi
1600
Pune
400
```

## Q&A

:::qa
Why is a view not a copy of the rows?
---
A view is a saved `SELECT`. On every read the engine runs that query against the base table. The second script in this chapter changes a name in `emp` and then reads `Asha K` from `delhi`. If the view had copied the rows, the old name would have stayed. The new name shows up because there was no copy.

Salary is not in the view's select list, but it is still in `emp`. Hiding a column does not delete storage. Hiding a column removes it from that result. A client that only reads the view never receives the salary number from this query.
:::

:::qa
Why is an aggregate view not something you update?
---
One row of `city_pay` is a `SUM` across employees. Delhi's `1600` is built from both Asha and Neha. If you `UPDATE` that single number, the engine does not know which salary should change. An aggregate view is a report, not an editable table.

A simple view is not writable in this SQLite lesson either. The message is `cannot modify delhi because it is a view`. Some other engines update a simple view on one base table when there is no aggregate, no join, and no `DISTINCT`. That path is not available here. When you need to write, write on `emp`.
:::

:::qa
Why is CREATE PROCEDURE not in the checked SQL?
---
A MySQL procedure is created with `CREATE PROCEDURE`, with `IN` and `OUT`. That syntax is not SQLite. The illustrative fence shows the shape, and the paragraph before it says the block was not executed. Putting it in a checked script would stop SQLite on an error.

The running cousin is H2 `CREATE ALIAS`. `AliasFun` runs `DOUBLE_IT(21)` and prints `42`. The idea is the same: a small program next to the database connection. The syntax is not the one MySQL writes.
:::

:::qa
When does logic in the database become a problem?
---
Logic next to the database is close to the data, and every client can call the same rule. Tests get harder, because the rule is not in the app test suite. Versions get harder too, because a procedure change does not travel automatically with the service release. Two apps can be looking at different rules.

Shipping the logic in the app is direct. The code and the tests leave together. Keep a view as a saved `SELECT`. Keep a business rule in the app when every deploy must test it. The alias here is only the lesson's running model.
:::

:::qa
What is the difference between a trigger and a view?
---
A trigger runs on insert, update, or delete. It is a saved action that fires on a write. A view is a saved `SELECT` for a read. A view does not run by itself on a write. Both can live in the database, but their timing is different.

This chapter has no trigger body. Inner semicolons would break a checked script. Remember the timing, and do not write the body here. When a rule must run on a write and must be tested, that rule usually lives in the app, not in a hidden trigger.
:::

:::qa
Why is selecting only the name from delhi enough to hide salary?
---
`SELECT id, name` never builds a salary column in the result. A client can read only the columns that are there. A column that is not in the result cannot be pulled out of this query. Salary is still on the base table, so a different query can still read it. Hide does not mean a full permission system. Hide means this view's select list.

If someone can read `emp` directly, the view does not stop them. The view helps when the app queries only the view. Security is a separate topic. The goal here is to give the column list and the `WHERE` a name, so the Delhi names are not rewritten by hand every time.
:::
