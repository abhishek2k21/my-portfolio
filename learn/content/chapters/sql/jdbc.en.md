---
title: "JDBC"
slug: jdbc
section: sql
description: "JDBC is the Java library that sends SQL to a database. A prepared statement treats the quote as a value."
tags: ["sql","jdbc","prepared-statement"]
code: java
---

## Why it matters

A Java program cannot read database tables directly—it sends SQL over a driver and reads back the results. If you concatenate user input straight into a SQL string instead of using JDBC properly, a single quote can rewrite the meaning of the entire query. In a real-world job, every login, search, and fee update passes through this layer; in interviews, you will be asked why `?` keeps quotes out of the SQL syntax and why a rollback restores `100` and `40`.

## Definition

**JDBC** is the standard Java library for sending SQL to a database and reading back the response—you write Java, the database runs SQL, and JDBC bridges the two. Four core types do the work: `Connection` opens the session, `Statement` sends a plain SQL string, `PreparedStatement` sends a parameterized query with `?` placeholders and binds values separately, and `ResultSet` iterates over returned rows.

A `Connection` is opened from a JDBC URL. This chapter uses an in-memory H2 database (`jdbc:h2:mem:...`) that vanishes when the process exits, whereas MySQL uses `jdbc:mysql://host/db` (`com.mysql.cj.jdbc.Driver`) and Postgres uses `jdbc:postgresql://host/db` (`org.postgresql.Driver`). Only the JAR and URL change; `PreparedStatement` calls like `setString` and `executeQuery` stay identical across all three engines.

Placeholders (`?`) are 1-indexed (not 0-indexed), so `setString(1, name)` binds `name` to the first `?`. Instead of splicing the string into SQL with quotes, the driver sends the bound value separately so the database treats it strictly as data. In the unsafe version, concatenating `x' OR '1'='1` produces `WHERE name = 'x' OR '1'='1'`, closing the quote early and making `OR '1'='1'` true for every row—returning both Asha and Rahul. With `PreparedStatement`, that entire string is treated as a literal name, matching zero students and returning a count of `0`.

Auto-commit is enabled by default in Java, making each statement its own transaction. Calling `setAutoCommit(false)` groups multiple statements—such as two `UPDATE`s—into one transaction so `rollback()` undoes both (restoring `100` and `40`), whereas `commit()` would save them. Because H2 can also roll back DDL inside a transaction, `CREATE` and `INSERT` run first while auto-commit is still on, before `setAutoCommit(false)` starts the update transaction.

On a `ResultSet`, `next()` advances to the next row, and `getString`/`getInt` read 1-indexed columns. Wrapping resources in `try-with-resources` ensures the `Connection` and statements close automatically when the block ends (preventing connection leaks in pooled apps). `SQLException` is a checked exception—while these demos declare `throws Exception` for brevity, production code catches it, logs details safely, and never leaks raw SQL to the user. Finally, remember that JDBC simply transports your SQL: MySQL and Postgres differences (identifier case, `LIKE`, default isolation) still apply.

## Example

Brute force glues the name into the SQL string. The better step escapes quotes by hand, and a new character still slips through. The optimal step is a PreparedStatement, with `?`, and `setString`. The build runs the SQL script first, then two Java programs.

The input table is the student list the Java program creates: Asha and Rahul.

| id | name |
| --- | --- |
| 1 | Asha |
| 2 | Rahul |

```sql
CREATE TABLE student (id INTEGER PRIMARY KEY, name TEXT NOT NULL);
INSERT INTO student VALUES (1, 'Asha'), (2, 'Rahul');
SELECT id, name FROM student ORDER BY id;
```

**Expected output**

```output
id|name
1|Asha
2|Rahul
```

CREATE builds student. INSERT gives Asha 1 and Rahul 2. SELECT shows both names in id order. InjectDemo inserts these same two rows. The SQL box runs on SQLite. The Java box runs on H2. The numbers match. The engines differ.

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

The program builds the table and inserts two students. The `bad` section glues the name between quotes. `x' OR '1'='1` becomes part of the SQL. Both names print: Asha, then Rahul. The `safe` section uses `COUNT(*)` and `?`. `setString` makes the whole name a value. No row matches. The print is 0.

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

JdbcTx commits the table and the balances 100 and 40 first, because auto-commit is still on. Then auto-commit turns off. One UPDATE subtracts 30. The other adds 30. `rollback()` removes both. The SELECT prints 100, then 40. The group does not stay half-finished. That is the rule from the transaction chapter, now with a Java call.

## Dry run

The students are id 1 Asha and id 2 Rahul. The bad string is `x' OR '1'='1`. In the glued query the quote closes early, and `OR '1'='1'` keeps every row. The output is Asha and Rahul. Inside the prepared statement those same characters are one name. The table has no such name. The count is 0.

The transfer: id 1 holds 100, id 2 holds 40. Inside the group, 30 leaves 100 and 30 joins 40. Rollback removes both writes. The print is 100, then 40. CREATE was outside this group, so the table is still there after rollback. On MySQL and on Postgres, `setAutoCommit(false)` and `rollback()` run in this same shape. The URL and the driver class change.

## Common mistakes

- Gluing a user's string into SQL with `+`. The quote becomes a command. `?` and `setString` keep a value.
- Starting `setString` at index 0. JDBC counts from 1. The first `?` is index 1.
- Putting CREATE in the same transaction you plan to roll back. H2 can roll DDL back too, and the table disappears.
- Leaving auto-commit on and treating two UPDATE statements as one group. A group needs `setAutoCommit(false)`, then rollback or commit.

## Summary

- JDBC is the Java library that sends SQL to a database. Connection, statement, and ResultSet sit on that bridge.
- The bad query glues a quote into the SQL text, so Asha and Rahul both come back.
- PreparedStatement binds a value at `?`. The count for that same name is 0.
- The rollback program prints 100, then 40. CREATE was committed before that group.
- The MySQL and Postgres URL and driver differ. The shape of `setString` and `rollback` stays the same.

The next chapter is NoSQL and MongoDB. A document is one JSON object there, and this SQL row is still a sound tool.

## Practice

1. Why does the bad query print both Asha and Rahul?

:::answer
The name `x' OR '1'='1` is glued into the SQL text. The quote closes, and `OR '1'='1'` is true for every row. Both names come back.
:::

2. Why does the safe section print 0?

:::answer
The PreparedStatement treats those characters as a value, and the database does not run them as SQL. No student's name is `x' OR '1'='1`. The count is 0.
:::

3. What does JdbcTx print after rollback, and why does the table remain?

:::answer
100, then 40. CREATE and INSERT already ran while auto-commit was on. Rollback removes only the two UPDATE statements. The table was outside that group.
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
`?` holds a slot. `setString` sends the value separately. The database treats it as data. In the bad string that same quote becomes part of the SQL text and adds `OR '1'='1'`, so both students come back. The safe count stays 0.
:::

:::qa
Why is the first number in `setString` 1?
---
JDBC counts parameters from 1. The first `?` is index 1. Index 0 is an error. With two `?` marks, the second is index 2. The order follows the order of `?` in the query.
:::

:::qa
Why do 100 and 40 come back in this transfer program?
---
Auto-commit is off. The two UPDATE statements are one group. `rollback()` removes the group. CREATE had already committed, so the table remains. The balances are 100 and 40, as they were before the transfer.
:::

:::qa
Where does the Java code match on H2, MySQL, and Postgres?
---
`Connection`, `PreparedStatement`, `setString`, `setAutoCommit`, and `rollback` have the same shape on all three. The URL changes. The driver jar changes. SQL differences, such as the default isolation, stay visible. JDBC does not hide them. Bad SQL comes back as a driver error.
:::

:::qa
What does try-with-resources close here?
---
The connection and the statement close at the end of the method, even when an exception happens in the middle. A connection left open waits there and blocks a later request. This lesson has one connection. A pooled app still needs the close, or the pool runs empty.
:::

## Problems

These pages cover the SQL transaction and the prepared statement, because JDBC sends those. The MySQL connector page shows the driver calls. Postgres and SQLite state their SQL side.

1. [PostgreSQL transactions](https://www.postgresql.org/docs/current/tutorial-transactions.html)
2. [PostgreSQL PREPARE](https://www.postgresql.org/docs/current/sql-prepare.html)
3. [MySQL prepared statements](https://dev.mysql.com/doc/refman/8.4/en/sql-prepared-statements.html)
4. [MySQL Connector/J](https://dev.mysql.com/doc/connector-j/en/connector-j-usagenotes-basic.html)
5. [MySQL COMMIT](https://dev.mysql.com/doc/refman/8.4/en/commit.html)
6. [SQLite transactions](https://www.sqlite.org/lang_transaction.html)
