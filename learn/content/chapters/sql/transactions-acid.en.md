---
title: "Transactions and ACID"
slug: transactions-acid
section: sql
description: "ROLLBACK restores 100 and 40. H2 shows the dirty 40 that READ COMMITTED blocks."
tags: ["sql","transaction","acid","isolation"]
code: java
---

## Why it matters

This chapter is Transactions and ACID. The numbers are a small menu: dosa at 120 rupees and idli at 40, unless the script says otherwise. You should be able to point at the input grid, then at the query, then at the output grid, and say which row moved. BEGIN opens a group. COMMIT keeps it. ROLLBACK throws the group away. The transfer subtracts 30 from id 1 and adds 30 to id 2. After ROLLBACK the output is the input again: 100 and 40. That is atomicity. Both updates stay, or neither stays. The SELECT runs after the rollback, so it is not a dirty read. SQLite will not show a dirty read in this script. The H2 program does. READ UNCOMMITTED on H2 prints 40 while the writer has not committed. READ COMMITTED then shows the non-repeatable change from 100 to 70. Postgres would not print that dirty 40: its READ UNCOMMITTED behaves as READ COMMITTED. MySQL InnoDB can print a dirty read only at READ UNCOMMITTED, and its default is REPEATABLE READ.

## Definition

A table is a set of rows that share columns. A query reads or changes those rows. The CI check is strict: the script runs on a new SQLite database, and the output fence must match stdout exactly. The build runs these scripts on SQLite, one fresh database per script. A statement that only creates or changes rows prints nothing. A query prints the column names, then one line per row, with a pipe between cells. NULL is the word NULL. That is the output table.

MySQL and Postgres agree on the shape of this lesson and disagree on a few rules. Postgres folds an unquoted name to lowercase. MySQL table-name case depends on the operating system and on lower_case_table_names. Postgres LIKE is case-sensitive, and ILIKE is the case-insensitive form. MySQL's usual utf8mb4 collation is case-insensitive, so LIKE 'd%' can match Dosa. SQLite's ASCII LIKE is also case-insensitive, which is why this CI run matches both spellings when the chapter asks that question. Postgres INSERT can use RETURNING. MySQL does not. String concatenation with || is Postgres and SQLite. MySQL wants CONCAT unless PIPES_AS_CONCAT is on.

Isolation is the sharp difference. Postgres treats READ UNCOMMITTED as READ COMMITTED, and READ COMMITTED is the default. A statement sees rows committed before that statement began. MySQL InnoDB's default is REPEATABLE READ. Its READ UNCOMMITTED can dirty-read. Its READ COMMITTED takes a fresh snapshot per statement and does not dirty-read. The H2 program in the transactions chapter shows the dirty 40, then the committed 100. Do not copy that 40 onto Postgres.

:::diagram
title: READ COMMITTED blocks a dirty read
caption: The writer has set bal to 40 and has not committed. On H2, READ UNCOMMITTED can return 40. READ COMMITTED returns the last commit, 100, so the dirty read is blocked. PostgreSQL treats READ UNCOMMITTED as READ COMMITTED, so it also returns 100.
lane: Writer | bal = 40 | no COMMIT
lane: READ UNCOMMITTED | can see 40 | dirty read
lane: READ COMMITTED | sees 100 | dirty read blocked
:::

## Example

Brute force is remembering the output without the input. The better step writes the input grid first. The optimal step is the script the build runs, with the output table under it. If you cannot rebuild the output from the input and the query, the result is only a number you saw once.

Two accounts before the transfer. 1 holds 100. 2 holds 40.

| id | bal |
| --- | --- |
| 1 | 100 |
| 2 | 40 |

```sql
CREATE TABLE acc (id INTEGER PRIMARY KEY, bal INTEGER NOT NULL);
INSERT INTO acc VALUES (1, 100), (2, 40);
BEGIN;
UPDATE acc SET bal = bal - 30 WHERE id = 1;
UPDATE acc SET bal = bal + 30 WHERE id = 2;
ROLLBACK;
SELECT id, bal FROM acc ORDER BY id;
```

**Expected output**

```output
id|bal
1|100
2|40
```

Say the rows out loud before you trust the pipe table. For Transactions and ACID, start at the input grid and name every column. Then read the SQL from CREATE to the last SELECT. The build gives that script an empty database, so a table you forgot to create is an error, not an empty result. The header line of the output is the column list. Each later line is one row. A pipe is the border between cells. If you expected a row that is not there, the WHERE or the JOIN removed it. If you expected a number and see NULL, the right side of a join was missing. Transactions and ACID is done when you can rebuild that output from the input without looking back.

```java IsoLesson.java run
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.ResultSet;

public class IsoLesson {
    static int one(Connection c, String sql) throws Exception {
        try (ResultSet rs = c.createStatement().executeQuery(sql)) {
            rs.next();
            return rs.getInt(1);
        }
    }

    public static void main(String[] args) throws Exception {
        // H2 lesson only. SQLite boxes in this chapter do not show a dirty read.
        Connection a = DriverManager.getConnection("jdbc:h2:mem:iso;DB_CLOSE_DELAY=-1;LOCK_TIMEOUT=3000");
        Connection b = DriverManager.getConnection("jdbc:h2:mem:iso;LOCK_TIMEOUT=3000");
        a.createStatement().execute("CREATE TABLE acc (id INT PRIMARY KEY, bal INT)");
        a.createStatement().execute("INSERT INTO acc VALUES (1, 100)");
        a.setAutoCommit(false);
        a.createStatement().execute("UPDATE acc SET bal = 40 WHERE id = 1");
        b.setTransactionIsolation(Connection.TRANSACTION_READ_UNCOMMITTED);
        b.setAutoCommit(false);
        System.out.println("dirty");
        System.out.println(one(b, "SELECT bal FROM acc WHERE id = 1"));
        a.rollback();
        System.out.println(one(b, "SELECT bal FROM acc WHERE id = 1"));
        b.rollback();
        a.setTransactionIsolation(Connection.TRANSACTION_READ_COMMITTED);
        b.setTransactionIsolation(Connection.TRANSACTION_READ_COMMITTED);
        a.setAutoCommit(false);
        b.setAutoCommit(false);
        System.out.println("nonrepeatable");
        System.out.println(one(a, "SELECT bal FROM acc WHERE id = 1"));
        b.createStatement().execute("UPDATE acc SET bal = 70 WHERE id = 1");
        b.commit();
        System.out.println(one(a, "SELECT bal FROM acc WHERE id = 1"));
        a.commit();
        a.setAutoCommit(false);
        System.out.println("phantom");
        System.out.println(one(a, "SELECT COUNT(*) FROM acc"));
        b.setAutoCommit(true);
        b.createStatement().execute("INSERT INTO acc VALUES (2, 5)");
        System.out.println(one(a, "SELECT COUNT(*) FROM acc"));
        a.commit();
        a.setAutoCommit(true);
        a.createStatement().execute("UPDATE acc SET bal = 100 WHERE id = 1");
        a.setTransactionIsolation(Connection.TRANSACTION_READ_COMMITTED);
        b.setTransactionIsolation(Connection.TRANSACTION_READ_COMMITTED);
        a.setAutoCommit(false);
        b.setAutoCommit(false);
        System.out.println("lost");
        int seen = one(a, "SELECT bal FROM acc WHERE id = 1");
        int seenB = one(b, "SELECT bal FROM acc WHERE id = 1");
        System.out.println(seen);
        a.createStatement().execute("UPDATE acc SET bal = " + (seen - 30) + " WHERE id = 1");
        a.commit();
        b.createStatement().execute("UPDATE acc SET bal = " + (seenB - 10) + " WHERE id = 1");
        b.commit();
        a.setAutoCommit(true);
        System.out.println(one(a, "SELECT bal FROM acc WHERE id = 1"));
        a.close();
        b.close();
    }
}
```

**Expected output**

```output
dirty
40
100
nonrepeatable
100
70
phantom
1
2
lost
100
90
```

```java Balances.java run
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.ResultSet;

public class Balances {
    public static void main(String[] args) throws Exception {
        // committed balances after the transfer is rolled back
        try (Connection c = DriverManager.getConnection("jdbc:h2:mem:bal")) {
            c.createStatement().execute("CREATE TABLE acc (id INT PRIMARY KEY, bal INT)");
            c.createStatement().execute("INSERT INTO acc VALUES (1,100),(2,40)");
            c.setAutoCommit(false);
            c.createStatement().execute("UPDATE acc SET bal = bal - 30 WHERE id = 1");
            c.createStatement().execute("UPDATE acc SET bal = bal + 30 WHERE id = 2");
            c.rollback();
            try (ResultSet rs = c.createStatement().executeQuery("SELECT bal FROM acc ORDER BY id")) {
                while (rs.next()) System.out.println(rs.getInt(1));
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

BEGIN opens a group. COMMIT keeps it. ROLLBACK throws the group away. The transfer subtracts 30 from id 1 and adds 30 to id 2. After ROLLBACK the output is the input again: 100 and 40. That is atomicity. Both updates stay, or neither stays. The SELECT runs after the rollback, so it is not a dirty read. SQLite will not show a dirty read in this script. The H2 program does. READ UNCOMMITTED on H2 prints 40 while the writer has not committed. READ COMMITTED then shows the non-repeatable change from 100 to 70. Postgres would not print that dirty 40: its READ UNCOMMITTED behaves as READ COMMITTED. MySQL InnoDB can print a dirty read only at READ UNCOMMITTED, and its default is REPEATABLE READ.

## Common mistakes

- Reading the output before the input grid.
- Comparing with the wrong sign. SQL comparison is =, and assignment is SET.
- Expecting Postgres LIKE to match Dosa and dosa. It will not.
- Treating the H2 dirty read of 40 as the Postgres result. Postgres blocks that read.

## Summary

- The input table is the grid above the script. The output table is the pipe result the build checks.
- SQLite runs the script. Postgres and MySQL are named only where their rules differ.
- BEGIN opens a group. COMMIT keeps it. ROLLBACK throws the group away. The transfer subtracts 30 from id 1 and adds 30 to id 2.
- A missing WHERE or a missing join condition changes every row, not the one row in the story.
- READ COMMITTED blocks a dirty read. Do not treat the H2 value 40 as a Postgres result.

## Practice

1. What is the first row of the input table in this chapter?

:::answer
The input table is written above the script. Read that grid before you read the SELECT. The output table is only the rows the query kept. BEGIN opens a group.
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
The input is the rows you inserted. The output is what the query returned. BEGIN opens a group. COMMIT keeps it. ROLLBACK throws the group away. The transfer subtracts 30 from id 1 and adds 30 to id 2. After ROLLBACK the output is the input again: 100 and 40. That is atomicity. Both updates stay, or neither stays. The SELECT runs after the rollback, so it is not a dirty read. SQLite will not show a dirty read in this script. The H2 program does. READ UNCOMMITTED on H2 prints 40 while the writer has not committed. READ COMMITTED then shows the non-repeatable change from 100 to 70. Postgres would not print that dirty 40: its READ UNCOMMITTED behaves as READ COMMITTED. MySQL InnoDB can print a dirty read only at READ UNCOMMITTED, and its default is REPEATABLE READ.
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
