---
title: "JDBC"
slug: jdbc
section: sql
description: "Java reads the student table through H2, and a prepared statement does not glue the quote."
tags: ["sql","jdbc","prepared-statement"]
code: java
---

## Why it matters

This chapter is JDBC. The numbers are a small menu: dosa at 120 rupees and idli at 40, unless the script says otherwise. You should be able to point at the input grid, then at the query, then at the output grid, and say which row moved. JDBC is the Java API that talks to the database. The SQL above is the same two rows the Java program inserts. The bad query glues a quote into the SQL text, so both names come back. The prepared statement sends the quote as a value, so the count is 0. The transfer program rolls back and prints 100 then 40. MySQL and Postgres use different driver class names and URLs. The PreparedStatement calls are the same shape.

## Definition

A table is a set of rows that share columns. A query reads or changes those rows. The CI check is strict: the script runs on a new SQLite database, and the output fence must match stdout exactly. The build runs these scripts on SQLite, one fresh database per script. A statement that only creates or changes rows prints nothing. A query prints the column names, then one line per row, with a pipe between cells. NULL is the word NULL. That is the output table.

MySQL and Postgres agree on the shape of this lesson and disagree on a few rules. Postgres folds an unquoted name to lowercase. MySQL table-name case depends on the operating system and on lower_case_table_names. Postgres LIKE is case-sensitive, and ILIKE is the case-insensitive form. MySQL's usual utf8mb4 collation is case-insensitive, so LIKE 'd%' can match Dosa. SQLite's ASCII LIKE is also case-insensitive, which is why this CI run matches both spellings when the chapter asks that question. Postgres INSERT can use RETURNING. MySQL does not. String concatenation with || is Postgres and SQLite. MySQL wants CONCAT unless PIPES_AS_CONCAT is on.

Isolation is the sharp difference. Postgres treats READ UNCOMMITTED as READ COMMITTED, and READ COMMITTED is the default. A statement sees rows committed before that statement began. MySQL InnoDB's default is REPEATABLE READ. Its READ UNCOMMITTED can dirty-read. Its READ COMMITTED takes a fresh snapshot per statement and does not dirty-read. The H2 program in the transactions chapter shows the dirty 40, then the committed 100. Do not copy that 40 onto Postgres.

## Example

Brute force is remembering the output without the input. The better step writes the input grid first. The optimal step is the script the build runs, with the output table under it. If you cannot rebuild the output from the input and the query, the result is only a number you saw once.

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

Say the rows out loud before you trust the pipe table. For JDBC, start at the input grid and name every column. Then read the SQL from CREATE to the last SELECT. The build gives that script an empty database, so a table you forgot to create is an error, not an empty result. The header line of the output is the column list. Each later line is one row. A pipe is the border between cells. If you expected a row that is not there, the WHERE or the JOIN removed it. If you expected a number and see NULL, the right side of a join was missing. JDBC is done when you can rebuild that output from the input without looking back.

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

## Dry run

JDBC is the Java API that talks to the database. The SQL above is the same two rows the Java program inserts. The bad query glues a quote into the SQL text, so both names come back. The prepared statement sends the quote as a value, so the count is 0. The transfer program rolls back and prints 100 then 40. MySQL and Postgres use different driver class names and URLs. The PreparedStatement calls are the same shape.

## Common mistakes

- Reading the output before the input grid.
- Comparing with the wrong sign. SQL comparison is =, and assignment is SET.
- Expecting Postgres LIKE to match Dosa and dosa. It will not.
- Treating the H2 dirty read of 40 as the Postgres result. Postgres blocks that read.

## Summary

- The input table is the grid above the script. The output table is the pipe result the build checks.
- SQLite runs the script. Postgres and MySQL are named only where their rules differ.
- JDBC is the Java API that talks to the database. The SQL above is the same two rows the Java program inserts.
- A missing WHERE or a missing join condition changes every row, not the one row in the story.
- READ COMMITTED blocks a dirty read. Do not treat the H2 value 40 as a Postgres result.

## Practice

1. What is the first row of the input table in this chapter?

:::answer
The input table is written above the script. Read that grid before you read the SELECT. The output table is only the rows the query kept. JDBC is the Java API that talks to the database.
:::

2. Which engine runs the script in CI, and which engines are the comparison?

:::answer
SQLite runs the script. Postgres and MySQL are the comparison. Copy a difference only when the official page says it. The pipe table under the script is the SQLite result.
:::

3. What would a missing WHERE do on the change in this chapter?

:::answer
A missing WHERE applies the change to every row. These scripts name the row. The output would not match the printed table if the WHERE disappeared.
:::

## Interview Q&A

:::qa
Why is the input table not the same thing as the output table?
---
The input is the rows you inserted. The output is what the query returned. JDBC is the Java API that talks to the database. The SQL above is the same two rows the Java program inserts. The bad query glues a quote into the SQL text, so both names come back. The prepared statement sends the quote as a value, so the count is 0. The transfer program rolls back and prints 100 then 40. MySQL and Postgres use different driver class names and URLs. The PreparedStatement calls are the same shape.
:::

:::qa
Where do MySQL and Postgres disagree in this lesson?
---
They disagree on identifier case, on whether LIKE is case-sensitive, on RETURNING, on || versus CONCAT, and on the default isolation level. The script you can rerun is the SQLite one.
:::

:::qa
What does READ COMMITTED refuse?
---
It refuses a dirty read. Postgres treats READ UNCOMMITTED as READ COMMITTED. MySQL InnoDB READ COMMITTED also does not dirty-read. H2 READ UNCOMMITTED can show the uncommitted 40.
:::

:::qa
What is a primary key, and what is a foreign key?
---
A primary key names one row in its own table. A foreign key points at a primary key in another table. The sale points at the dish. The dish does not point at itself.
:::

:::qa
What does NULL mean in a LEFT JOIN?
---
NULL means the right-side row was missing. It is not zero and it is not an empty string. The runner prints the word NULL.
:::

## Problems

Read these next. They are the official pages for Postgres, MySQL, and the SQLite the build runs.

1. [PostgreSQL SQL commands](https://www.postgresql.org/docs/current/sql.html)
2. [PostgreSQL isolation](https://www.postgresql.org/docs/current/transaction-iso.html)
3. [PostgreSQL pattern matching](https://www.postgresql.org/docs/current/functions-matching.html)
4. [MySQL 8.4 SELECT](https://dev.mysql.com/doc/refman/8.4/en/select.html)
5. [MySQL 8.4 isolation](https://dev.mysql.com/doc/refman/8.4/en/innodb-transaction-isolation-levels.html)
6. [SQLite expressions](https://www.sqlite.org/lang_expr.html)
