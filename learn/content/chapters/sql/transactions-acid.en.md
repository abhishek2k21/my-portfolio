---
title: "Transactions and ACID"
slug: transactions-acid
section: sql
description: "A transaction is a group of writes that all succeed or all roll back. READ COMMITTED blocks a dirty read."
tags: ["sql","transaction","acid","isolation"]
code: java
---

## Why it matters

When you transfer money between two accounts, one write subtracts 30 and the other adds 30—both belong in a single atomic unit. If the process crashes halfway through, a half-finished balance must never remain in the table, which is why databases provide transactions. In a real-world job, money transfers, seat bookings, and inventory deductions all rely on transactions; in interviews, you will be asked what a dirty read is and why `READ COMMITTED` blocks it.

## Definition

A **transaction** is a group of writes that either all succeed together or all roll back together, ensuring a half-finished state is never committed. **ACID** summarizes the four guarantees a transaction provides:

- **Atomicity (A):** The group is all-or-nothing. In this script, 30 is subtracted from `id` 1 and added to `id` 2, and `ROLLBACK` undoes both updates.
- **Consistency (C):** Table constraints and rules still hold after commit; if a check fails, the commit is aborted.
- **Isolation (I):** Concurrent transactions do not expose unfinished work to each other at `READ COMMITTED`. Reading another transaction's uncommitted write that later rolls back is called a **dirty read**.
- **Durability (D):** Once `COMMIT` succeeds, the change is permanently recorded and survives process restarts.

Isolation levels control what concurrent transactions can see: `READ UNCOMMITTED` can allow dirty reads, `READ COMMITTED` only shows committed rows (blocking dirty reads), `REPEATABLE READ` gives a transaction a consistent snapshot so re-reading a row returns the same value, and `SERIALIZABLE` behaves as if transactions ran one after another.

Postgres and MySQL differ in their defaults here. Postgres defaults to `READ COMMITTED` and treats `READ UNCOMMITTED` the same way, so it never prints the uncommitted `40` and instead returns the last committed `100`. MySQL InnoDB defaults to `REPEATABLE READ`, so a dirty read can only occur on MySQL if you explicitly drop to `READ UNCOMMITTED`. In the Java example below, H2 opens two connections and can show the dirty `40` at `READ UNCOMMITTED`—treat that `40` as H2's `READ UNCOMMITTED` behavior, not Postgres.

This SQLite script uses a single connection where `SELECT` runs after `ROLLBACK`; demonstrating a dirty read requires a second concurrent connection mid-transaction, which the H2 Java program illustrates.

:::diagram
title: READ COMMITTED blocks a dirty read
caption: The writer has set bal to 40 and has not committed. On H2, READ UNCOMMITTED can return 40. READ COMMITTED returns the last commit, 100, so the dirty read is blocked. PostgreSQL treats READ UNCOMMITTED as READ COMMITTED, so it also returns 100.
lane: Writer | bal = 40 | no COMMIT
lane: READ UNCOMMITTED | can see 40 | dirty read
lane: READ COMMITTED | sees 100 | dirty read blocked
:::

`BEGIN` starts a transaction, `COMMIT` saves all its writes, and `ROLLBACK` undoes them. When auto-commit is enabled, every single statement is its own tiny transaction. In Java, auto-commit is on by default, so calling `setAutoCommit(false)` opens a multi-statement transaction—something you will see again in the JDBC chapter.

## Example

Brute force memorizes the output 100 and 40, and skips what ROLLBACK threw away. The better step writes both balances first, subtracts 30, adds 30, and then remembers that ROLLBACK removes both writes. The optimal step is the script the build runs. You can rebuild the output from the input.

Two accounts. Id 1 holds 100. Id 2 holds 40.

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

CREATE builds the table. INSERT stores 100 and 40. BEGIN opens the group. The first UPDATE turns 100 into 70. The second UPDATE turns 40 into 70. ROLLBACK removes both writes. The SELECT shows 100 and 40 again. This SELECT runs after the rollback, so it is a read of committed rows. The first line of the output is the column names. A pipe sits between cells.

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

The dirty section prints 40, then 100. The writer set 40 and did not commit. The reader at READ UNCOMMITTED sees 40. After ROLLBACK, 100 remains. READ COMMITTED blocks that 40.

The nonrepeatable section prints 100, then 70. Both connections use READ COMMITTED. In between, the other transaction commits 70. The phantom section prints 1, then 2, because a new row arrived in between. The lost section prints 100, then 90. Both read 100. The first writer commits 70. The second writer stores 90 from the old 100 and overwrites 70.

The second program writes `bal = bal - 30`, then rolls back. It prints 100, then 40.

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

Id 1 holds 100. Id 2 holds 40. After BEGIN the first write turns 100 into 70. The second write turns 40 into 70. COMMIT has not happened yet. ROLLBACK arrives. Both writes go away. The SELECT shows 100 and 40. The group stays whole, or the group goes away. That is atomicity.

On H2 the dirty lines are 40, then 100 after the rollback. READ UNCOMMITTED saw the unfinished write. READ COMMITTED does not return that 40. It returns the last commit, 100. Postgres runs READ UNCOMMITTED the same way, so Postgres also returns 100. MySQL InnoDB can return the dirty 40 only at READ UNCOMMITTED.

The nonrepeatable lines are 100, then 70. The phantom lines are 1, then 2. The lost lines are 100, then 90. The final 90 happens because the second writer subtracts 10 from the stale 100 and overwrites the cell. The first writer's minus 30 disappears in that overwrite. The safe write is `bal = bal - 10`, so the engine applies the delta on the current row.

## Common mistakes

- Calling the SELECT after ROLLBACK a dirty read. The rollback has already finished. You are looking at the committed 100 and 40.
- Copying H2's uncommitted 40 onto Postgres. Postgres runs like READ COMMITTED and blocks that 40.
- Reading a balance in the app and writing a new absolute number. The other transaction's delta disappears. The final 90 in this program is that mistake.
- Leaving auto-commit on in Java and treating two UPDATE statements as one group. A group needs `setAutoCommit(false)`, then COMMIT or ROLLBACK.

## Summary

- A transaction is a group of writes that all succeed or all roll back.
- ACID names the four promises: atomicity, consistency, isolation, and durability.
- A dirty read is another transaction's write that later rolls back. READ COMMITTED blocks it.
- ROLLBACK in this script brings the balances back to 100 and 40. The SELECT runs after that.
- The H2 lost update ends at 90 because the second writer stores a new number from the stale 100.

The next chapter is normalization. One fact lives in one place there.

## Practice

1. After ROLLBACK, what is the balance of id 1 and id 2?

:::answer
Id 1 holds 100 and id 2 holds 40. The 30 moved after BEGIN, and ROLLBACK removed both writes. The SELECT shows the committed rows.
:::

2. In the H2 dirty section, what is the first number, and what follows the rollback?

:::answer
The first number is 40. The writer had not committed, and the reader was at READ UNCOMMITTED. After ROLLBACK the number is 100. The 40 was the value that rolled back.
:::

3. Why does the nonrepeatable section show 100 and then 70?

:::answer
Both sides use READ COMMITTED. The first read is 100. The other transaction commits 70. The second read inside the still-open transaction sees 70. The row is the same, and the committed value changed.
:::

4. Why is the lost update's final balance 90?

:::answer
Both sides read 100. The first writer commits 70. The second writer subtracts 10 from the old 100 and writes 90. The 70 is overwritten. An UPDATE that applies a delta avoids that loss.
:::

## Interview Q&A

:::qa
What is a transaction?
---
A transaction is a group of writes that all succeed or all roll back. In this script, 30 leaves one account and arrives in the other. ROLLBACK removes both writes, so the balances stay 100 and 40.
:::

:::qa
What four promises does ACID name?
---
ACID names the four promises. Atomicity keeps the group whole or removes it. Consistency keeps the rules true after commit. Isolation hides another transaction's unfinished write. Durability keeps a committed change after a restart.
:::

:::qa
What is a dirty read, and what does READ COMMITTED do?
---
A dirty read is seeing another transaction's write that later rolls back. READ COMMITTED shows the last commit. On H2 the uncommitted 40 is a dirty read. READ COMMITTED returns 100 instead. Postgres also refuses that 40.
:::

:::qa
Where is the non-repeatable read in the H2 program?
---
At READ COMMITTED the first read is 100. The other transaction commits 70. The second read in the same transaction is 70. Same row, new committed value. The MySQL InnoDB default is REPEATABLE READ, so a snapshot there often keeps showing the old 100.
:::

:::qa
How does the lost update become 90?
---
Both readers see 100. The first commits 70. The second subtracts 10 from the old 100, writes 90, and commits. The first delta is overwritten. `SET bal = bal - 10` applies to the current row, so it does not lose the other write that way.
:::

:::qa
Where do MySQL and Postgres differ on isolation?
---
The Postgres default is READ COMMITTED, and Postgres also runs READ UNCOMMITTED as READ COMMITTED. The MySQL InnoDB default is REPEATABLE READ. Both block a dirty read at READ COMMITTED. H2's uncommitted 40 belongs to the demo where the level is READ UNCOMMITTED.
:::

## Problems

These official pages cover transactions and isolation. SQLite is the engine this build runs. The MySQL and Postgres pages state each product's own default.

1. [PostgreSQL transactions](https://www.postgresql.org/docs/current/tutorial-transactions.html)
2. [PostgreSQL isolation](https://www.postgresql.org/docs/current/transaction-iso.html)
3. [PostgreSQL BEGIN](https://www.postgresql.org/docs/current/sql-begin.html)
4. [MySQL COMMIT](https://dev.mysql.com/doc/refman/8.4/en/commit.html)
5. [MySQL isolation](https://dev.mysql.com/doc/refman/8.4/en/innodb-transaction-isolation-levels.html)
6. [SQLite transactions](https://www.sqlite.org/lang_transaction.html)
