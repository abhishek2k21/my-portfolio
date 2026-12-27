---
title: "JDBC"
slug: jdbc
section: sql
description: "JDBC is the Java library that sends SQL to a database. A prepared statement treats the quote as a value."
tags: ["sql","jdbc","prepared-statement"]
code: java
---

## Why it matters

A Java program cannot read database tables directly—it sends SQL over a driver and reads back the results. If you concatenate user input straight into a SQL string instead of using JDBC properly, a single quote can rewrite the meaning of the entire query. In a real-world job, every login, search, and fee update passes through this layer; in interviews, you will be asked why `?` keeps quotes out of the SQL syntax and why a rollback restores all 5 balances (`100`, `40`, `80`, `60`, and `20`).

## Definition

**JDBC** is the standard Java library for sending SQL to a database and reading back the response—you write Java, the database runs SQL, and JDBC bridges the two. Four core types do the work: `Connection` opens the session, `Statement` sends a plain SQL string, `PreparedStatement` sends a parameterized query with `?` placeholders and binds values separately, and `ResultSet` iterates over returned rows.

A `Connection` is opened from a JDBC URL. This chapter uses an in-memory H2 database (`jdbc:h2:mem:...`) that vanishes when the process exits, whereas MySQL uses `jdbc:mysql://host/db` (`com.mysql.cj.jdbc.Driver`) and Postgres uses `jdbc:postgresql://host/db` (`org.postgresql.Driver`). The JDBC API calls—such as `PreparedStatement`, `setString`, and `executeQuery`—stay identical across all three engines, but the SQL dialect inside your query strings still depends on the target database (for example, `INT AUTO_INCREMENT` in Example 4 works on H2/MySQL and is a syntax error on PostgreSQL).

Placeholders (`?`) are 1-indexed (not 0-indexed), so `setString(1, name)` binds `name` to the first `?`. Instead of splicing the string into SQL with quotes, the driver sends the bound value separately so the database treats it strictly as data. In the unsafe version, concatenating `x' OR '1'='1` produces `WHERE name = 'x' OR '1'='1'`, closing the quote early and making `OR '1'='1'` true for every row—returning all 5 students (Asha, Rahul, Meera, Kabir, and Sara). With `PreparedStatement`, that entire string is treated as a literal name, matching zero students and returning a count of `0`.

Auto-commit is enabled by default in Java, making each statement its own transaction. Calling `setAutoCommit(false)` groups multiple statements—such as two `UPDATE`s—into one transaction so `rollback()` undoes both (restoring the original 5 balances `100, 40, 80, 60, 20`), whereas `commit()` would save them. On H2 (just like MySQL), running DDL such as `CREATE TABLE` implicitly **commits** the open transaction—it does not roll back DDL, and the real danger is silently committing any prior uncommitted DML (unlike PostgreSQL, which supports transactional DDL). That is why `CREATE TABLE` runs first while auto-commit is on, then `setAutoCommit(false)` starts the batch `INSERT` which is saved with `commit()`, and finally the two `UPDATE`s run before `rollback()` undoes only those updates.

On a `ResultSet`, `next()` advances to the next row, and `getString`/`getInt` read 1-indexed columns. Wrapping resources in `try-with-resources` ensures the `Connection` and statements close automatically **when that block ends**. `SQLException` is a checked exception—while these demos declare `throws Exception` for brevity, production code catches it, logs details safely, and never leaks raw SQL to the user. Finally, remember that JDBC simply transports your SQL: MySQL and Postgres differences (identifier case, `LIKE`, default isolation) still apply.

Four more patterns matter in production JDBC apps:
- **Connection pooling (HikariCP):** Opening a fresh database connection per request is like hiring and firing a waiter for every single dish—slow and expensive. A connection pool keeps reusable `Connection` objects open; exiting `try-with-resources` returns the connection to the pool instead of tearing it down.
- **N+1 query problem:** Fetching 5 students in `1` query and then looping to run `5` separate queries for their payments (`1 + N = 6` round-trips) kills throughput. Fix it with one `JOIN` or `WHERE student_id IN (...)` query.
- **Batch updates:** Instead of 500 separate `executeUpdate()` round-trips, `ps.addBatch()` and `ps.executeBatch()` (with `setAutoCommit(false)`) send all writes in one batch.
- **Generated keys:** Pass `Statement.RETURN_GENERATED_KEYS` to `prepareStatement` and call `ps.getGeneratedKeys()` to read auto-increment/identity IDs created by the database.

## Example

Concatenating user input directly into a SQL string is unsafe, and manual quote escaping still misses edge cases. The right approach is `PreparedStatement` with `?` placeholders and `setString`. Below are 4 worked examples: the first two run on SQLite with 5-row sample data (filtering and fixing N+1), and the next two show Java JDBC (`H2` in-memory, `// concept-model`) for injection safety, transactions, batch inserts, and generated keys.

**Example 1 (SQLite — 5-row student table & safe filter):**

| id | name | fee |
| --- | --- | --- |
| 1 | Asha | 500 |
| 2 | Rahul | 600 |
| 3 | Meera | 550 |
| 4 | Kabir | 700 |
| 5 | Sara | 650 |

```sql
CREATE TABLE student (id INTEGER PRIMARY KEY, name TEXT NOT NULL, fee INTEGER NOT NULL);
INSERT INTO student VALUES (1, 'Asha', 500), (2, 'Rahul', 600), (3, 'Meera', 550), (4, 'Kabir', 700), (5, 'Sara', 650);
SELECT id, name, fee FROM student WHERE fee >= 600 ORDER BY id;
```

**Expected output**

```output
id|name|fee
2|Rahul|600
4|Kabir|700
5|Sara|650
```

**Example 2 (SQLite — fixing N+1 with one JOIN across 5 students & 5 payments):**

Instead of running a separate `SELECT` inside a loop for each student, a single `JOIN` fetches all 5 students and their payments in one round-trip.

| id | name | amount |
| --- | --- | --- |
| 1 | Asha | 500 |
| 2 | Rahul | 600 |
| 3 | Meera | 550 |
| 4 | Kabir | 700 |
| 5 | Sara | 650 |

```sql
CREATE TABLE student2 (id INTEGER PRIMARY KEY, name TEXT NOT NULL);
CREATE TABLE payment (id INTEGER PRIMARY KEY, student_id INTEGER NOT NULL, amount INTEGER NOT NULL);
INSERT INTO student2 VALUES (1,'Asha'),(2,'Rahul'),(3,'Meera'),(4,'Kabir'),(5,'Sara');
INSERT INTO payment VALUES (10,1,500),(11,2,600),(12,3,550),(13,4,700),(14,5,650);
SELECT s.id, s.name, p.amount
FROM student2 s
JOIN payment p ON p.student_id = s.id
ORDER BY s.id;
```

**Expected output**

```output
id|name|amount
1|Asha|500
2|Rahul|600
3|Meera|550
4|Kabir|700
5|Sara|650
```

**Example 3 (Java JDBC on H2 — SQL injection vs `PreparedStatement` on 5 students):**

```java InjectDemo.java run
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.Statement;

public class InjectDemo {
    public static void main(String[] args) throws Exception {
        // concept-model: requires H2 JDBC driver jar at runtime
        try (Connection c = DriverManager.getConnection("jdbc:h2:mem:inj");
             Statement st = c.createStatement()) {
            st.execute("CREATE TABLE student (id INT PRIMARY KEY, name VARCHAR(40))");
            st.execute("INSERT INTO student VALUES (1,'Asha'),(2,'Rahul'),(3,'Meera'),(4,'Kabir'),(5,'Sara')");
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
Meera
Kabir
Sara
safe
0
```

Unsafe string concatenation turns `OR '1'='1'` into SQL syntax and returns all 5 students, while `PreparedStatement` treats the whole string as a literal name and returns `0`.

**Example 4 (Java JDBC on H2 — Transaction rollback, batch insert & generated keys; H2/MySQL dialect `AUTO_INCREMENT`):**

```java JdbcTx.java run
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.Statement;

public class JdbcTx {
    public static void main(String[] args) throws Exception {
        // concept-model: requires H2 JDBC driver jar at runtime
        // Dialect note: INT AUTO_INCREMENT works on H2/MySQL; PostgreSQL uses INT GENERATED ALWAYS AS IDENTITY
        try (Connection c = DriverManager.getConnection("jdbc:h2:mem:tx")) {
            try (Statement st = c.createStatement()) {
                st.execute("CREATE TABLE acc (id INT AUTO_INCREMENT PRIMARY KEY, bal INT)");
            }
            c.setAutoCommit(false);
            try (PreparedStatement ps = c.prepareStatement("INSERT INTO acc (bal) VALUES (?)", Statement.RETURN_GENERATED_KEYS)) {
                for (int b : new int[]{100, 40, 80, 60, 20}) {
                    ps.setInt(1, b);
                    ps.addBatch();
                }
                ps.executeBatch();
                try (ResultSet keys = ps.getGeneratedKeys()) {
                    while (keys.next()) System.out.println("key:" + keys.getInt(1));
                }
                c.commit();
            }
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
key:1
key:2
key:3
key:4
key:5
100
40
80
60
20
```

## Dry run

The `student` table holds 5 rows (`Asha`, `Rahul`, `Meera`, `Kabir`, `Sara`). The bad string is `x' OR '1'='1`. In the concatenated query the quote closes early, and `OR '1'='1'` keeps every row, so all 5 names print. Inside the prepared statement those same characters are bound as one literal name, which matches no row, so the count is `0`.

In `JdbcTx`, `CREATE TABLE` runs while auto-commit is still on, then `setAutoCommit(false)` starts manual transactions. The batch `INSERT` adds 5 rows (`100`, `40`, `80`, `60`, `20`), `ps.getGeneratedKeys()` prints `key:1` through `key:5`, and `c.commit()` saves them. Next, `30` is subtracted from `id = 1` and added to `id = 2`, then `c.rollback()` undoes both `UPDATE`s. The final `SELECT` prints `100`, `40`, `80`, `60`, `20`. On MySQL and Postgres, the JDBC calls (`setAutoCommit(false)`, `getGeneratedKeys()`, `rollback()`) work in this same shape—just update the URL/driver class and adapt dialect-specific DDL (`INT AUTO_INCREMENT` becomes `GENERATED ALWAYS AS IDENTITY` on Postgres).

## Common mistakes

- Gluing a user's string into SQL with `+`. The quote becomes a command. `?` and `setString` keep a value.
- Starting `setString` at index 0. JDBC counts from 1. The first `?` is index 1.
- Running `CREATE TABLE` after uncommitted DML inside a `setAutoCommit(false)` transaction on H2 or MySQL. DDL implicitly commits the open transaction—it does not roll back, and it silently commits prior uncommitted writes.
- Leaving auto-commit on and treating two UPDATE statements as one group. A group needs `setAutoCommit(false)`, then rollback or commit.

## Summary

- JDBC is the Java library that sends SQL to a database. `Connection`, `Statement`/`PreparedStatement`, and `ResultSet` form that bridge.
- The unsafe query glues a quote into the SQL text, so all 5 students (`Asha`, `Rahul`, `Meera`, `Kabir`, `Sara`) come back.
- `PreparedStatement` binds the value at `?`, so the count for that same input is `0`.
- `JdbcTx` prints generated keys `key:1`–`key:5` from `getGeneratedKeys()`, then `rollback()` restores all 5 balances (`100`, `40`, `80`, `60`, `20`) because `CREATE` ran under auto-commit and the batch `INSERT` was already committed.
- The MySQL and Postgres URL, driver, and SQL dialect (`AUTO_INCREMENT` vs `GENERATED ALWAYS AS IDENTITY`) differ, while `setString`, `getGeneratedKeys`, and `rollback` keep the same JDBC shape.

## Practice

1. Why does the unsafe query in `InjectDemo` print all 5 students?

:::answer
The name `x' OR '1'='1` is concatenated into the SQL text. The single quote closes early and `OR '1'='1'` evaluates to true for every row, so all 5 names (`Asha`, `Rahul`, `Meera`, `Kabir`, `Sara`) are returned.
:::

2. Why does the safe section print `0`?

:::answer
`PreparedStatement` sends `x' OR '1'='1` as a bound parameter value, not as SQL syntax. No student is literally named `x' OR '1'='1`, so `COUNT(*)` returns `0`.
:::

3. What does `JdbcTx` print after `rollback()`, and why do the table and 5 rows remain?

:::answer
It prints `key:1` through `key:5` (from `getGeneratedKeys()` during the batch insert) followed by `100`, `40`, `80`, `60`, and `20`. `CREATE TABLE` ran while auto-commit was on, and the batch `INSERT` was saved by `c.commit()`. `c.rollback()` only undoes the two `UPDATE` statements that ran afterward.
:::

4. If the MySQL URL changes, what happens to `setString`?

:::answer
The URL and the driver class change. The shape of `prepareStatement`, `setString`, and `executeQuery` stays. Postgres uses these same calls. You write the SQL text. The driver carries it.
:::

## Interview Q&A

:::qa
What is JDBC?
---
JDBC is the Java library that sends SQL to a database. Connection opens the talk. Statement or PreparedStatement sends the SQL. ResultSet brings the rows back. The database in this chapter is H2 in memory. MySQL and Postgres take a different URL and a different driver.
:::

:::qa
Why does a prepared statement keep the quote from becoming a command?
---
`?` holds a slot and `setString` sends the value separately, so the database treats it strictly as data. In the unsafe concatenated string, that quote becomes part of the SQL syntax and adds `OR '1'='1'`, returning all 5 students. With `PreparedStatement`, the count stays `0`.
:::

:::qa
Why is the first number in `setString` 1?
---
JDBC counts parameters from 1. The first `?` is index 1. Index 0 is an error. With two `?` marks, the second is index 2. The order follows the order of `?` in the query.
:::

:::qa
Why do all 5 balances (`100`, `40`, `80`, `60`, `20`) come back in `JdbcTx`?
---
`CREATE TABLE` ran while auto-commit was on, and the 5-row batch `INSERT` was saved with `c.commit()` after reading `getGeneratedKeys()`. With `setAutoCommit(false)` still active, the two `UPDATE`s form a new transaction, so `c.rollback()` undoes only those updates and restores `100`, `40`, `80`, `60`, and `20`.
:::

:::qa
Where does the Java code match on H2, MySQL, and Postgres?
---
`Connection`, `PreparedStatement`, `setString`, `setAutoCommit`, and `rollback` have the same shape on all three. The URL changes. The driver jar changes. SQL differences, such as the default isolation, stay visible. JDBC does not hide them. Bad SQL comes back as a driver error.
:::

:::qa
What does try-with-resources close here?
---
The `Connection` and the statement close automatically at the end of the `try-with-resources` block, even when an exception happens. In a connection pool (like HikariCP), closing returns the connection to the pool instead of leaving it leaked and starving later requests.
:::

:::qa
What are the N+1 problem and batch updates in JDBC?
---
The N+1 problem happens when 1 query loads N parent rows and a loop runs N separate child queries; fix it with a single `JOIN` or `IN (...)` query. Batch updates (`addBatch()` + `executeBatch()`) send many writes in one network round-trip to cut latency.
:::

:::qa
Why do production apps use connection pooling and `RETURN_GENERATED_KEYS`?
---
A connection pool (such as HikariCP) reuses open `Connection` objects so requests avoid repeated TCP/auth handshakes. Passing `Statement.RETURN_GENERATED_KEYS` to `prepareStatement` and calling `getGeneratedKeys()` lets you read database-generated auto-increment IDs right after insert.
:::

### Say this in the interview:

- "`PreparedStatement` separates `?` placeholders from bound values via `setString`, so `x' OR '1'='1` is treated as literal data rather than SQL syntax."
- "On H2 and MySQL, DDL like `CREATE TABLE` implicitly commits the open transaction—it does not roll back, and it silently commits any prior uncommitted DML."
- "JDBC calls (`setAutoCommit(false)`, `getGeneratedKeys()`, `rollback()`) stay the same across engines, but the SQL dialect inside your strings (such as `INT AUTO_INCREMENT` vs PostgreSQL `GENERATED ALWAYS AS IDENTITY`) must still match the target database."

## Problems

These pages cover the SQL transaction and the prepared statement, because JDBC sends those. The MySQL connector page shows the driver calls. Postgres and SQLite state their SQL side.

1. [PostgreSQL transactions](https://www.postgresql.org/docs/current/tutorial-transactions.html)
2. [PostgreSQL PREPARE](https://www.postgresql.org/docs/current/sql-prepare.html)
3. [MySQL prepared statements](https://dev.mysql.com/doc/refman/8.4/en/sql-prepared-statements.html)
4. [MySQL Connector/J](https://dev.mysql.com/doc/connector-j/en/connector-j-usagenotes-basic.html)
5. [MySQL COMMIT](https://dev.mysql.com/doc/refman/8.4/en/commit.html)
6. [SQLite transactions](https://www.sqlite.org/lang_transaction.html)
