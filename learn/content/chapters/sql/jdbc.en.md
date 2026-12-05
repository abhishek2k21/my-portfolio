---
title: JDBC
slug: jdbc
section: sql
description: Java to a database: DriverManager, PreparedStatement, transactions, batch, and a pool.
tags: [sql, jdbc, prepared-statement, transaction, pool]
---

## Introduction

JDBC is the API Java uses to talk to a database. `DriverManager` returns a `Connection` from a URL. A `Statement` sends SQL text. A `PreparedStatement` binds a value onto `?` later, so a glued string cannot change the shape of the query. A `ResultSet` walks row by row. `setAutoCommit`, `commit`, and `rollback` are the transaction.

This chapter answers five questions. What do the URL and the connection mean? Why does the bad name return two rows, and why does the placeholder return `0`? Why call `wasNull` when `getInt` returns `0`, and why does rollback leave `100` and `40`? In what order do a batch and try-with-resources close? How does a pool reuse a connection, and why is a Java loop N+1?

The programs run on an H2 memory database. The balances `100` and `40`, and the pool size `10`, are lesson numbers. They are not a company setting. The SQL side of N+1 was in [Query Optimization](../query-optimization/). Here the same count shows up as a Java loop. Views were in [Views & Stored Procedures](../views-stored-procedures/).

## 1. DriverManager and the URL

:::company
name: Paytm
hi: Ek system jaise Paytm Java se database URL khol kar connection le sakta hai. Yeh Paytm ka connection string nahi hai.
en: A system like Paytm could open a database URL from Java and take a connection. This is not Paytm's connection string.
:::

:::steps
title: Open a session
subtitle: Like Paytm opening a connection from a URL
nodes: URL | DriverManager | Connection
captions: engine | lookup | session
pill: ok | in memory
step: 1. URL | jdbc:h2:mem is the engine and the place | focus: 0
step: 2. Open | getConnection returns the session | focus: 1
step: 3. Close | Try-with-resources closes the connection | focus: 2
:::

### 1.1 The URL names the engine

:::steps
title: The URL names the engine
subtitle: Like a worked trace of The URL names the engine
nodes: DriverManager.getConnection | jdbc:h2:mem:inj | inj | try
captions: start | check | result | edge
pill: ok | trace
step: 1. DriverManager.getConnection | means JDBC, engine H2, database in memory, name . | focus: 0
step: 2. jdbc:h2:mem:inj | A memory database disappears when the last connection closes. | focus: 1
step: 3. inj | That is why each program creates its table inside the same . | focus: 2
step: 4. try | A file URL would stay on disk. | focus: 3
:::

`DriverManager.getConnection` takes a string. That string is the URL. `jdbc:h2:mem:inj` means JDBC, engine H2, database in memory, name `inj`. A memory database disappears when the last connection closes. That is why each program creates its table inside the same `try`. A file URL would stay on disk. The lesson leaves no file, so it uses `mem`.

A URL can also hold a password or a host. There is no host here, because the database lives inside this process. `inj`, `tx`, and `batch` are three different memory names, so the programs do not see each other's rows. These are lesson names. No company host is written here.

### 1.2 A connection is one session

A `Connection` is one session. Statements are created on it, auto-commit changes on it, and commit happens on it. Two connections are two sessions. A rollback on one does not touch the other. The connection should close when the program is done. With a pool, an unclosed connection never returns. Without a pool, a socket can sit open.

Try-with-resources does that close. A resource declared in `try (` closes when the block ends, in reverse order. Write the connection first and the statement second, and the statement closes first and the connection after it. That order is the safe one: result set, statement, connection. Section 4 matches this order to the programs.

## 2. Statement and PreparedStatement

:::company
name: PhonePe
hi: Ek system jaise PhonePe naam ko parameter bheje, SQL text mein jod kar nahi. Yeh PhonePe ka login query nahi hai.
en: A system like PhonePe could send a name as a parameter instead of gluing it into the SQL text. This is not PhonePe's login query.
:::

:::steps
title: Bind the value
subtitle: Like PhonePe sending the name as a parameter
nodes: glued text | two names | placeholder
captions: bad | both rows | count 0
pill: bad | glued sql
step: 1. Glue | The quote changes the shape of the SQL | focus: 0
step: 2. Bad read | Both Asha and Rahul come back | focus: 1
step: 3. Placeholder | The whole string is one name, and the count is 0 | focus: 2
:::

### 2.1 The glued string changes the predicate

:::steps
title: The glued string changes the predicate
subtitle: Like a worked trace of The glued string changes the predicate
nodes: Statement | badName | x' OR '1'='1 | x
captions: start | check | result | edge
pill: ok | trace
step: 1. Statement | The program glues the name between quotes. | focus: 0
step: 2. badName | After the glue, the text is: name equals , then . | focus: 1
step: 3. x' OR '1'='1 | The second part is always true. | focus: 2
step: 4. x | keeps true rows, so both students come back: Asha then Rahul, because of . | focus: 3
:::

A `Statement` sends SQL as text. The program glues the name between quotes. The lesson's `badName` is `x' OR '1'='1`. After the glue, the text is: name equals `x`, then `OR '1'='1'`. The second part is always true. `WHERE` keeps true rows, so both students come back: Asha then Rahul, because of `ORDER BY id`. This is a local H2 lesson, not a live attack. The comment in the code says that.

A `PreparedStatement` keeps `?` in the SQL. `setString(1, badName)` makes the whole string one value, not part of the SQL. The engine looks for a name that is exactly `x' OR '1'='1`. No row has that name. `COUNT(*)` is `0`. However odd the value is, the shape of the query does not change. Do not put user input into a `Statement` by gluing strings.

### 2.2 What the program prints

The first line is `bad`, then the two names, then `safe`, then `0`. The table `student` has only two rows, id `1` Asha and id `2` Rahul. The program does not read the keyboard. `badName` is in the code. Try-with-resources closes the connection, the statement, and the result set. The result set is in the inner `try`, so it closes first.

```java InjectDemo.java run
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.Statement;

public class InjectDemo {
    public static void main(String[] args) throws Exception {
        // Local H2 only. The bad string is a lesson, not a live attack.
        try (Connection c = DriverManager.getConnection("jdbc:h2:mem:inj");
             Statement st = c.createStatement()) {
            st.execute("CREATE TABLE student (id INT PRIMARY KEY, name VARCHAR(40))");
            st.execute("INSERT INTO student VALUES (1,'Asha'),(2,'Rahul')");
            String badName = "x' OR '1'='1";
            String badSql = "SELECT name FROM student WHERE name = '" + badName + "' ORDER BY id";
            System.out.println("bad");
            try (ResultSet rs = st.executeQuery(badSql)) {
                while (rs.next()) System.out.println(rs.getString(1));
            }
            System.out.println("safe");
            try (PreparedStatement ps = c.prepareStatement("SELECT COUNT(*) FROM student WHERE name = ?")) {
                ps.setString(1, badName);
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
bad
Asha
Rahul
safe
0
```

## 3. ResultSet and transactions

:::company
name: Razorpay
hi: Ek system jaise Razorpay do balance updates ek saath commit kare ya dono rollback kare. Yeh Razorpay ka payment code nahi hai.
en: A system like Razorpay could commit two balance updates together, or roll both back. This is not Razorpay's payment code.
:::

:::steps
title: Roll both updates back
subtitle: Like Razorpay rolling both updates back
nodes: 100 and 40 | minus plus 30 | rollback
captions: start | uncommitted | still 100 and 40
pill: warn | not committed
step: 1. Rows first | The table is already committed | focus: 0
step: 2. Two updates | 30 leaves one row and lands on the other | focus: 1
step: 3. Rollback | The print is 100 then 40 | focus: 2
:::

### 3.1 next, getInt, and wasNull

:::steps
title: next, getInt, and wasNull
subtitle: Like a worked trace of next, getInt, and wasNull
nodes: ResultSet.next() | true | false | getString(1)
captions: start | check | result | edge
pill: ok | trace
step: 1. ResultSet.next() | It returns when a row is there and when the rows are finished. | focus: 0
step: 2. true | reads column 1 as an int. | focus: 1
step: 3. false | right after that says whether the value was NULL. | focus: 2
step: 4. getString(1) | This lesson checked two rows on H2. | focus: 3
:::

`ResultSet.next()` moves to the next row. It returns `true` when a row is there and `false` when the rows are finished. `getString(1)` reads column 1 as text. `getInt(1)` reads column 1 as an int. `getInt` also returns `0` for NULL. A stored `0` is `0` too. The two look the same. `wasNull()` right after that `get` says whether the value was NULL.

This lesson checked two rows on H2. That program is not a fourth file in the chapter. The first row is a stored `0`: `getInt` returns `0` and `wasNull` is `false`. The second row is NULL: `getInt` is `0` again and `wasNull` is `true`. Do not treat a `0` as proof that the number is zero. Ask `wasNull`. Otherwise NULL and zero collapse, and a balance or a count is read wrong.

### 3.2 Rollback leaves the starting balances

`JdbcTx` creates the table and the rows first, while auto-commit is still on. The comment says H2 can roll DDL back if it sits in the same transaction. That is why create and insert are in a separate `try`, already committed. Then `setAutoCommit(false)`. Two updates follow: subtract `30` from id `1`, add `30` to id `2`. `rollback()` removes both. The print is `100` then `40`, the same start.

`commit()` on this same pair would keep `70` and `70`. That was checked on a separate run, not in the printed program. The printed program is the rollback, so the output is `100` and `40`. The two updates are one transaction. Keeping one and dropping the other does not happen here. Either both commit, or both roll back. The screen should not show half a transfer.

```java JdbcTx.java run
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.ResultSet;
import java.sql.Statement;

public class JdbcTx {
    public static void main(String[] args) throws Exception {
        // Create the rows first. H2 can roll DDL back if it sits in the same transaction.
        try (Connection c = DriverManager.getConnection("jdbc:h2:mem:tx")) {
            try (Statement st = c.createStatement()) {
                st.execute("CREATE TABLE acc (id INT PRIMARY KEY, bal INT)");
                st.execute("INSERT INTO acc VALUES (1,100),(2,40)");
            }
            c.setAutoCommit(false);
            try (Statement st = c.createStatement()) {
                st.execute("UPDATE acc SET bal = bal - 30 WHERE id = 1");
                st.execute("UPDATE acc SET bal = bal + 30 WHERE id = 2");
                c.rollback();
                try (ResultSet rs = st.executeQuery("SELECT bal FROM acc ORDER BY id")) {
                    while (rs.next()) System.out.println(rs.getInt(1));
                }
            }
        }
    }
}
```

**Expected output**

```output
100
40
```

## 4. Batch and close order

:::company
name: Zomato
hi: Ek system jaise Zomato kai dish rows ek batch mein bhej sakta hai. Yeh Zomato ka menu insert nahi hai.
en: A system like Zomato could send many dish rows in one batch. This is not Zomato's menu insert.
:::

:::steps
title: Two inserts, one batch
subtitle: Like Zomato sending two dishes in one batch
nodes: addBatch | addBatch | executeBatch
captions: Dosa | Idli | length 2
pill: ok | sum 2
step: 1. First row | id 1 Dosa goes into the batch | focus: 0
step: 2. Second row | id 2 Idli is in the same batch | focus: 1
step: 3. Execute | The array length is 2 and the sum is 2 | focus: 2
:::

### 4.1 One round trip for two inserts

![One round trip, not a loop of statements](../../../assets/linkedin/n-plus-one-indexing.png)


`addBatch` keeps the statement on a list. `executeBatch` sends that list together. The program inserts two rows: id `1` Dosa, id `2` Idli. `executeBatch` returns an `int[]`. The length is `2`, because there were two commands. H2 returns `1` for each successful insert here, so the sum is `2` as well. The two lines are that: length first, then the sum. The comment says the two inserts travel in one batch.

`setInt` and `setString` happen before each `addBatch`. Fill the values, add the batch, then fill the next row. Calling `executeUpdate` twice would be two round trips. The batch sends both in one trip. On two tiny rows the gap is small. On a thousand rows the same pattern cuts the trips. `2` is the lesson count, not the size of a menu.

### 4.2 Close result set, then statement, then connection

Try-with-resources closes in reverse: what was declared later closes first. Result set, then statement, then connection. In `InjectDemo` the result set is in the inner `try`, the statement is outside it, and the connection is the outermost. On the way out, the result set closes, then the statement, then the connection. In `JdbcTx` the result set is inside the statement `try`. `BatchDemo` closes the statement first, then the prepared statement, then the connection, because the inner `try` blocks end first.

Close the connection first and a later `close` runs on a dead session. Do not reverse that order by hand. Try-with-resources keeps the order when the declaration order is connection, then statement, then result set. A nested `try` does the same thing: the inner one closes first.

```java BatchDemo.java run
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;

public class BatchDemo {
    public static void main(String[] args) throws Exception {
        // two inserts travel in one batch
        try (Connection c = DriverManager.getConnection("jdbc:h2:mem:batch")) {
            try (java.sql.Statement st = c.createStatement()) {
                st.execute("CREATE TABLE dish (id INT PRIMARY KEY, name VARCHAR(20))");
            }
            try (PreparedStatement ps = c.prepareStatement("INSERT INTO dish (id, name) VALUES (?, ?)")) {
                ps.setInt(1, 1);
                ps.setString(2, "Dosa");
                ps.addBatch();
                ps.setInt(1, 2);
                ps.setString(2, "Idli");
                ps.addBatch();
                int[] n = ps.executeBatch();
                int sum = 0;
                for (int v : n) sum += v;
                System.out.println(n.length);
                System.out.println(sum);
            }
        }
    }
}
```

**Expected output**

```output
2
2
```

## 5. Pools and the N plus one loop

:::company
name: Ola
hi: Ek system jaise Ola connections pool se reuse kare aur users ek join se laaye. Yeh Ola ka pool size nahi hai.
en: A system like Ola could reuse connections from a pool and load users with one join. This is not Ola's pool size.
:::

:::steps
title: Borrow, then return
subtitle: Like Ola returning a connection to the pool
nodes: pool | borrow | close
captions: reuse | one session | back in the pool
pill: ok | lesson size
step: 1. Pool | A connection is reused instead of opened again | focus: 0
step: 2. Cap | maximumPoolSize is a lesson default | focus: 1
step: 3. Return | close puts the connection back in the pool | focus: 2
:::

### 5.1 HikariCP reuses connections

:::steps
title: HikariCP reuses connections
subtitle: Like a worked trace of HikariCP reuses connections
nodes: maximumPoolSize | connectionTimeout | 10 | 30000
captions: start | check | result | edge
pill: ok | trace
step: 1. maximumPoolSize | A pool keeps open connections and lends one out. | focus: 0
step: 2. connectionTimeout | Each request does not pay for a new TCP handshake. | focus: 1
step: 3. 10 | HikariCP is a common library for that job. | focus: 2
step: 4. 30000 | These three programs do not import it. | focus: 3
:::

A pool keeps open connections and lends one out. Each request does not pay for a new TCP handshake. HikariCP is a common library for that job. These three programs do not import it. The fence below is text, not a Java class, so it is not compiled. `maximumPoolSize` is the cap. `connectionTimeout` is how long a borrower waits when every connection is already out. A tutorial often starts near a small fixed size such as `10`. That `10` is a lesson default, not a company pool setting. `30000` milliseconds is a lesson default too, thirty seconds.

Closing the connection returns it to the pool. Try-with-resources does that. Without `close`, the connection stays busy, and the next request waits until the timeout. Raising the pool size does not fix a slow query. Read the plan first. [Query Optimization](../query-optimization/) shows that plan.

```text
jdbcUrl=jdbc:h2:mem:pool
maximumPoolSize=10
connectionTimeout=30000
```

### 5.2 A loop of statements versus one join

N+1 in Java is a `for` loop that calls `Statement.executeQuery` per id. Three orders: one query for the orders, then three queries for the users. Four round trips in total. One `JOIN` is one statement and one trip. The picture puts many small queries beside one indexed lookup. This is the same lesson count the optimization chapter showed as `4` and `1`. It is not a company's feed count.

![Many small queries beside one indexed lookup](../../../assets/linkedin/n-plus-one-indexing.png)

The shape of the loop is text, not a compiled program. Each line is a separate `executeQuery`. The join is one SQL statement. When there is a placeholder, use a `PreparedStatement`, not a glued id. Even when two orders share a user, this loop still asks three times.

```text
Statement per id:
SELECT name FROM usr WHERE id = 10
SELECT name FROM usr WHERE id = 11
SELECT name FROM usr WHERE id = 12

One join:
SELECT o.id, u.name FROM ord o JOIN usr u ON u.id = o.user_id
```

> Keep this: the glued name returns two rows, and the placeholder returns `0`. Rollback leaves `100` and `40`. The batch prints `2` and `2`. After `getInt` returns `0`, call `wasNull`. The pool `10` is a lesson default. The loop is four trips, and the join is one.

## Summary

- **1. DriverManager and the URL.** `DriverManager.getConnection` takes a string.
- **2. Statement and PreparedStatement.** The program glues the name between quotes.
- **3. ResultSet and transactions.** `ResultSet.next()` moves to the next row.
- **4. Batch and close order.** ![One round trip, not a loop of statements](../../../assets/linkedin/n-plus-one-indexing.png)
- **5. Pools and the N plus one loop.** A pool keeps open connections and lends one out.
- the glued name returns two rows, and the placeholder returns `0`. Rollback leaves `100` and `40`. The batch prints `2` and `2`. After `getInt` returns `0`, call `wasNull`. The pool `10` is a lesson default. The loop is four trips, and the join is one.
## Practice Questions

1. What does `mem` mean in `jdbc:h2:mem:inj`, and why is the table created inside the program?

:::answer
Start from `mem`, `jdbc:h2:mem:inj`. `DriverManager.getConnection` takes a string. `jdbc:h2:mem:inj` means JDBC, engine H2, database in memory, name `inj`. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

2. Why does the glued `badName` return Asha and Rahul, and why is the `PreparedStatement` count `0`?

:::answer
Start from `badName`, `PreparedStatement`, `0`. public class InjectDemo { public static void main(String[] args) throws Exception { // Local H2 only. The bad string is a lesson, not a live attack. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

3. Why call `wasNull` when `getInt` returns `0`? What is the gap between a stored zero and NULL?

:::answer
Start from `wasNull`, `getInt`, `0`. Why does the bad name return two rows, and why does the placeholder return `0`? Why call `wasNull` when `getInt` returns `0`, and why does rollback leave `100` and `40`? Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

4. Why does `JdbcTx` create the rows before the updates, and what are the balances after rollback? What would `commit` keep on this same pair?

:::answer
Start from `JdbcTx`, `commit`. `commit()` on this same pair would keep `70` and `70`. That was checked on a separate run, not in the printed program. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

5. Why is the `executeBatch` array length `2` and the sum `2`? In what order does try-with-resources close?

:::answer
Start from `executeBatch`, `2`, `2`. Why does the bad name return two rows, and why does the placeholder return `0`? Why call `wasNull` when `getInt` returns `0`, and why does rollback leave `100` and `40`? Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

6. How does a pool reuse a connection, whose number is `10`, and how many trips does the loop make for three orders?

:::answer
Start from `10`. Why does the bad name return two rows, and why does the placeholder return `0`? Why call `wasNull` when `getInt` returns `0`, and why does rollback leave `100` and `40`? Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

## Assignment

Write `SafeTrace.java`. Do not open a database and do not read from the keyboard. First print the InjectDemo lines: `bad`, `Asha`, `Rahul`, `safe`, `0`. Then the rollback balances `100` and `40`. Then the two batch lines `2` and `2`. The public class and the file name must match. This is a trace of the lesson, not a client for a live query. Do not write the pool size `10` in this file.

```text
bad
Asha
Rahul
safe
0
100
40
2
2
```

## Q&A

:::qa
Why are DriverManager, the URL, and Connection different jobs?
---
The URL is the name of the engine and the database. `jdbc:h2:mem:inj` tells H2 to use the memory database `inj`. `DriverManager.getConnection` opens a session from that URL. A `Connection` is the handle for that session. A statement is created on that handle.

A memory database goes away when the connection closes, so the program creates the table inside the same `try`. Two URLs are two databases. `inj`, `tx`, and `batch` are separate so one program's rows do not show up in another. These are lesson names, not the address of a host.
:::

:::qa
Why does the glued string return two names and the placeholder return zero?
---
`badName` contains a quote. A `Statement` glues it into the SQL text, so the predicate becomes `name = 'x' OR '1'='1'`. The second part is true, both rows come back, Asha then Rahul. This is a local lesson. Do not leave that glue in place on a live system.

A `PreparedStatement` keeps `?` and `setString` makes the whole string one value. No student has that name, so `COUNT(*)` is `0`. The shape of the SQL stays fixed. Send user input this way, not by gluing strings.
:::

:::qa
Why is getInt of zero wrong without wasNull?
---
`getInt` turns NULL into `0`. A stored zero is `0` too. The two prints look the same. `wasNull()` is true just after that get when the value was NULL. In this lesson's H2 check the first row was `0` with `wasNull` false, and the second was `0` with `wasNull` true.

Without `wasNull`, a NULL balance looks like zero. A transfer and a count can both be read wrong. `getString` returns a null reference for NULL, which looks different. `getInt` hides it. On an int column, call `wasNull` when zero is a valid stored value.
:::

:::qa
Why are the balances still 100 and 40 after rollback?
---
Create and insert finish while auto-commit is still on. H2 can roll DDL back if it sits in the same transaction, so that work ends first. Then the two updates are one transaction: `30` moves from one account to the other. `rollback()` removes both updates. The start, `100` and `40`, remains.

`commit()` would keep this same pair as `70` and `70`. That is not the printed program. The printed program is the rollback. Half a transfer does not survive. Either both updates remain, or neither does.
:::

:::qa
What is the try-with-resources close order?
---
Close is the reverse of declaration. The result set first, then the statement, then the connection. The inner `try` ends first, so the `InjectDemo` result set closes before the statement. The connection is last. Close the connection first and the other closes run on a session that is already shut.

The batch does the same. The statement that builds the table closes at the end of its `try`. The prepared statement closes at the end of its `try`. The connection closes at the end of the outer `try`. With a pool, that `close` returns the connection to the pool. Without close, it stays out on loan.
:::

:::qa
What is the link between pool size 10 and the N+1 loop?
---
`maximumPoolSize=10` is this chapter's lesson default. It is not a company pool setting. `connectionTimeout=30000` is a lesson default too. A pool reuses connections. `close` returns one. Raising the size does not make slow SQL fast. Read the plan separately.

The loop for three orders is `1 + 3` trips, which is `4`. One join is `1` trip. The picture shows that. The loop calls `executeQuery` per id, even when the user repeats. The join is one statement. Send a placeholder on that join, or on that lookup, with a `PreparedStatement`.
:::
