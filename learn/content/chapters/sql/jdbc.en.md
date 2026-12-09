---
title: "JDBC"
slug: jdbc
section: sql
description: "JDBC is the Java library that sends SQL to a database. A prepared statement treats the quote as a value."
tags: ["sql","jdbc","prepared-statement"]
code: java
---

## Why it matters

A Java program does not read the table by itself. It writes SQL and takes the answer from the database. Without JDBC you glue strings and hand them to the driver, and one quote changes the meaning of the whole query. Where you'll see this in a real job: login, search, and a fee update all go through this call. An interviewer asks why `?` keeps the quote out of the SQL text, and why rollback brings back 100 and 40.

## Definition

JDBC is the Java library that sends SQL to a database. You stay in Java. The database stays in SQL. JDBC is the bridge between them. Remember four objects. Connection opens the talk with the database. Statement sends one SQL string. PreparedStatement sends a query with `?`, and it binds the value separately. ResultSet brings the rows back.

A connection is built from a URL. The URL in this chapter is an H2 memory database, `jdbc:h2:mem:...`. The database goes away when the process stops. A MySQL URL looks like `jdbc:mysql://host/db`. The driver class is `com.mysql.cj.jdbc.Driver`. A Postgres URL looks like `jdbc:postgresql://host/db`. The driver class is `org.postgresql.Driver`. The PreparedStatement calls keep the same shape. The jar and the URL change. `setString` and `executeQuery` look the same on both engines.

`?` is a placeholder. The number starts at 1. It does not start at 0. `setString(1, name)` puts the value in the first slot. The driver does not glue the value into the SQL text with quotes. It sends the value in a separate packet. The database treats it as data.

The bad query glues strings. The name is `x' OR '1'='1`. The SQL becomes `WHERE name = 'x' OR '1'='1'`. The first quote closes early. `OR '1'='1'` is true for every row. That is why Asha and Rahul both come back. The prepared statement sends that same name as a value. No student has that whole name. The count is 0.

Auto-commit is on by default in Java. Each statement is its own small group. `setAutoCommit(false)` opens one longer group. The two UPDATE statements sit in that group. `rollback()` removes both. The print is 100, then 40. `commit()` would keep the group. This program rolls back.

H2 can roll DDL back when it sits in the same transaction. That is why CREATE and INSERT run first, while auto-commit is still on. Then auto-commit turns off, and only the UPDATE statements enter the group. The comment in the program says this.

`next()` on a ResultSet moves to the next row. `getString` and `getInt` read a column. The column number starts at 1. try-with-resources closes the connection and the statement at the end of the method. A connection left open shrinks the pool later. This lesson has no pool. One connection is enough.

SQLException is a checked exception. This code says `throws Exception`, so main does not catch it. A real app catches it and does not show the SQL text to the user. A bad URL, a bad password, and a database that is down can all throw SQLException. Read the message. Do not run the query again blindly.

MySQL and Postgres agree on this Java shape. They still differ on identifier case, on LIKE, and on the default isolation, as earlier chapters said. JDBC does not hide those differences. It carries the SQL. Bad SQL comes back as a driver error. Good SQL comes back as rows.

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
