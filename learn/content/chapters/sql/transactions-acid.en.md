---
title: "Transactions and ACID"
slug: transactions-acid
section: sql
description: "ACID transactions, isolation-level matrix, SELECT ... FOR UPDATE, and deadlocks explained with SQLite and H2."
tags: ["sql","transaction","acid","isolation","deadlock"]
code: java
---

## Why it matters

When transferring money between two accounts, subtracting 30 from one and adding 30 to the other must happen as a single atomic unit. If the server crashes halfway through, a half-finished transfer must never remain in the table. In production backends, money transfers, seat reservations, and inventory deductions depend on transactions—and interviews routinely test the isolation-level matrix, `SELECT ... FOR UPDATE`, and how databases break deadlocks.

## Definition

Think of a **transaction** like a sealed bank-transfer voucher: either both the debit and the credit are stamped together (`COMMIT`), or the whole voucher is torn up (`ROLLBACK`) so no half-finished state leaks out. Formally, a transaction is a group of SQL statements that either all commit together or all roll back together. **ACID** names the four guarantees:

- **Atomicity (A):** All-or-nothing execution (`COMMIT` saves all writes; `ROLLBACK` undoes them; `SAVEPOINT` rolls back only part of a transaction).
- **Consistency (C):** Constraints (`CHECK`, `PRIMARY KEY`, `FOREIGN KEY`) remain valid after commit.
- **Isolation (I):** Concurrent transactions are shielded from each other's unfinished or conflicting work according to the **isolation level**:

| Isolation level | Dirty read | Non-repeatable read | Phantom read | Engine note |
| --- | --- | --- | --- | --- |
| `READ UNCOMMITTED` | Possible | Possible | Possible | Postgres treats as `READ COMMITTED` |
| `READ COMMITTED` | Blocked | Possible | Possible | **PostgreSQL default** |
| `REPEATABLE READ` | Blocked | Blocked | Possible in SQL std | **MySQL InnoDB default** (gap locks prevent phantoms) |
| `SERIALIZABLE` | Blocked | Blocked | Blocked | Strictest; may abort with serialization failure |

- **Durability (D):** Once `COMMIT` succeeds, changes survive crashes and restarts.

:::diagram
title: READ COMMITTED blocks a dirty read
caption: The writer has set bal to 40 and has not committed. On H2, READ UNCOMMITTED can return 40. READ COMMITTED returns the last commit, 100, so the dirty read is blocked. PostgreSQL treats READ UNCOMMITTED as READ COMMITTED, so it also returns 100.
lane: Writer | bal = 40 | no COMMIT
lane: READ UNCOMMITTED | can see 40 | dirty read
lane: READ COMMITTED | sees 100 | dirty read blocked
:::

**Pessimistic locking (`SELECT ... FOR UPDATE`):** Imagine two cashiers reading the same balance (`100`) and each subtracting a different amount—whichever writes second overwrites the first (**lost update**). In PostgreSQL and MySQL, `SELECT bal FROM acc WHERE id = 1 FOR UPDATE` locks that row until `COMMIT` or `ROLLBACK`, forcing the second transaction to wait instead of reading a stale value.

**Deadlocks:** Imagine two diners at a table where each picks up one chopstick and waits for the other's chopstick—neither can finish. In SQL, if Transaction A locks row 1 and requests row 2 while Transaction B locks row 2 and requests row 1, neither can proceed. The database detects the cycle and aborts one transaction (rolling it back with a deadlock error) so the other can finish. Always lock rows in a consistent order (e.g., lowest `id` first) to prevent deadlocks.

## Example

All three SQLite scripts below share this 5-row `acc` table with a `CHECK (bal >= 0)` constraint:

| id | owner | bal |
| --- | --- | --- |
| 1 | Asha | 100 |
| 2 | Bala | 40 |
| 3 | Chitra | 250 |
| 4 | Deepa | 80 |
| 5 | Esha | 15 |

### 1. Atomic transfer rolled back (Dialect: SQLite 3; compatible with PostgreSQL, MySQL)

```sql
-- Dialect: SQLite 3 (also PostgreSQL, MySQL)
CREATE TABLE acc (id INTEGER PRIMARY KEY, owner TEXT NOT NULL, bal INTEGER NOT NULL CHECK (bal >= 0));
INSERT INTO acc VALUES (1, 'Asha', 100), (2, 'Bala', 40), (3, 'Chitra', 250), (4, 'Deepa', 80), (5, 'Esha', 15);
BEGIN;
UPDATE acc SET bal = bal - 30 WHERE id = 1;
UPDATE acc SET bal = bal + 30 WHERE id = 2;
ROLLBACK;
SELECT id, owner, bal FROM acc ORDER BY id;
```

**Expected output**

```output
id|owner|bal
1|Asha|100
2|Bala|40
3|Chitra|250
4|Deepa|80
5|Esha|15
```

### 2. Atomic transfer committed (Dialect: SQLite 3; compatible with PostgreSQL, MySQL)

| id | owner | bal |
| --- | --- | --- |
| 1 | Asha | 100 |
| 2 | Bala | 40 |
| 3 | Chitra | 250 |
| 4 | Deepa | 80 |
| 5 | Esha | 15 |

```sql
-- Dialect: SQLite 3 (also PostgreSQL, MySQL)
CREATE TABLE acc (id INTEGER PRIMARY KEY, owner TEXT NOT NULL, bal INTEGER NOT NULL CHECK (bal >= 0));
INSERT INTO acc VALUES (1, 'Asha', 100), (2, 'Bala', 40), (3, 'Chitra', 250), (4, 'Deepa', 80), (5, 'Esha', 15);
BEGIN;
UPDATE acc SET bal = bal - 30 WHERE id = 1;
UPDATE acc SET bal = bal + 30 WHERE id = 2;
COMMIT;
SELECT id, owner, bal FROM acc ORDER BY id;
```

**Expected output**

```output
id|owner|bal
1|Asha|70
2|Bala|70
3|Chitra|250
4|Deepa|80
5|Esha|15
```

### 3. Partial undo with `SAVEPOINT` (Dialect: SQLite 3; compatible with PostgreSQL, MySQL)

| id | owner | bal |
| --- | --- | --- |
| 3 | Chitra | 250 |
| 5 | Esha | 15 |

```sql
-- Dialect: SQLite 3 (also PostgreSQL, MySQL)
CREATE TABLE acc (id INTEGER PRIMARY KEY, owner TEXT NOT NULL, bal INTEGER NOT NULL CHECK (bal >= 0));
INSERT INTO acc VALUES (1, 'Asha', 100), (2, 'Bala', 40), (3, 'Chitra', 250), (4, 'Deepa', 80), (5, 'Esha', 15);
BEGIN;
UPDATE acc SET bal = bal + 50 WHERE id = 3;
SAVEPOINT sp1;
UPDATE acc SET bal = bal - 10 WHERE id = 5;
ROLLBACK TO sp1;
COMMIT;
SELECT id, owner, bal FROM acc WHERE id IN (3, 5) ORDER BY id;
```

**Expected output**

```output
id|owner|bal
3|Chitra|300
5|Esha|15
```

### 4. Locking with `SELECT ... FOR UPDATE` and avoiding deadlocks (Dialect: PostgreSQL / MySQL InnoDB)

SQLite uses database-level write locks instead of row-level `FOR UPDATE`. In PostgreSQL and MySQL InnoDB, lock rows in ascending `id` order:

```sql illustrative
-- Dialect: PostgreSQL / MySQL InnoDB (not supported in SQLite)
BEGIN;
SELECT bal FROM acc WHERE id = 1 FOR UPDATE;
SELECT bal FROM acc WHERE id = 2 FOR UPDATE;
UPDATE acc SET bal = bal - 30 WHERE id = 1;
UPDATE acc SET bal = bal + 30 WHERE id = 2;
COMMIT;
```

### 5. Concurrent anomalies in Java with H2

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

In Query 1, `ROLLBACK` discards both `-30` and `+30`, restoring Asha to `100` and Bala to `40`. In Query 2, `COMMIT` persists the transfer so Asha becomes `70` and Bala becomes `70`. In Query 3, Chitra's `+50` happens before `SAVEPOINT sp1`, while Esha's `-10` happens after `sp1`; `ROLLBACK TO sp1` undoes Esha's update (`15`) while keeping Chitra's (`300`), and `COMMIT` saves `300`.

In `IsoLesson.java`, H2 demonstrates four concurrency anomalies: dirty read (`40` then `100`), non-repeatable read (`100` then `70`), phantom read (`1` then `2`), and lost update (`100` overwritten to `90` when two transactions compute new balances from stale reads without `FOR UPDATE` or atomic `bal = bal - 10`).

## Common mistakes

- Assuming PostgreSQL's `READ UNCOMMITTED` allows dirty reads like H2's `40`. PostgreSQL treats `READ UNCOMMITTED` as `READ COMMITTED` and blocks dirty reads.
- Performing read-modify-write in application memory without `SELECT ... FOR UPDATE`, causing lost updates (like the `90` in `IsoLesson.java`).
- Locking rows in arbitrary order across two transactions (A locks `id=1` then `id=2`; B locks `id=2` then `id=1`), triggering a deadlock.
- Leaving auto-commit enabled in JDBC and expecting two separate `UPDATE` calls to roll back together. Always call `setAutoCommit(false)`.

## Summary

- **ACID.** Transactions guarantee Atomicity (`COMMIT`/`ROLLBACK`), Consistency, Isolation, and Durability.
- **Isolation matrix.** Higher isolation levels block dirty reads (`READ COMMITTED`), non-repeatable reads (`REPEATABLE READ`), and phantom reads (`SERIALIZABLE`).
- **Engine defaults.** PostgreSQL defaults to `READ COMMITTED`; MySQL InnoDB defaults to `REPEATABLE READ`.
- **`SELECT ... FOR UPDATE`.** Locks selected rows in PostgreSQL/MySQL until commit so concurrent writers cannot overwrite stale reads.
- **Deadlocks.** Caused by cyclic lock waits; prevent them by acquiring locks in a consistent order, and retry if the engine aborts a victim transaction.

## Practice

1. In Query 3, why did Chitra's balance become `300` while Esha's stayed `15`?

:::answer
Chitra's update ran before `SAVEPOINT sp1`, whereas Esha's update ran after `sp1`. `ROLLBACK TO sp1` only undid work after the savepoint, and `COMMIT` saved Chitra's `300`.
:::

2. How does `SELECT ... FOR UPDATE` prevent the lost update shown in `IsoLesson.java`?

:::answer
When Transaction A runs `SELECT bal FROM acc WHERE id = 1 FOR UPDATE`, it acquires an exclusive row lock. Transaction B's `FOR UPDATE` waits until A commits `70`, so B reads `70` instead of the stale `100`.
:::

3. How do two transactions cause a deadlock, and how do you prevent it?

:::answer
Transaction A locks row 1 and waits for row 2, while Transaction B locks row 2 and waits for row 1. Prevent it by always locking rows in a consistent order (such as ascending `id`).
:::

4. Which isolation level is the default in PostgreSQL vs MySQL InnoDB?

:::answer
PostgreSQL defaults to `READ COMMITTED` (and treats `READ UNCOMMITTED` as `READ COMMITTED`). MySQL InnoDB defaults to `REPEATABLE READ`.
:::

## Interview Q&A

:::qa
What four guarantees does ACID provide?
---
Atomicity makes a transaction all-or-nothing (`COMMIT` or `ROLLBACK`). Consistency ensures constraints hold after commit. Isolation shields concurrent transactions from each other's uncommitted or conflicting state. Durability ensures committed data survives crashes.
:::

:::qa
What are dirty reads, non-repeatable reads, and phantom reads?
---
A dirty read sees another transaction's uncommitted write that may roll back. A non-repeatable read sees the same row return a different committed value on a second read. A phantom read sees a range query return new rows inserted by another committed transaction.
:::

:::qa
What is the difference between `READ COMMITTED` and `REPEATABLE READ`?
---
`READ COMMITTED` (PostgreSQL's default) gives each statement a fresh snapshot of committed data, allowing non-repeatable reads. `REPEATABLE READ` (MySQL InnoDB's default) keeps a transaction-wide snapshot so re-reading a row returns the same value.
:::

:::qa
When do you use `SELECT ... FOR UPDATE`?
---
Use it in PostgreSQL or MySQL when you need to read a row, check a condition or compute a value, and update it within the same transaction without another transaction modifying that row in between (preventing lost updates).
:::

:::qa
What is a deadlock and how does the database handle it?
---
A deadlock occurs when two or more transactions hold locks the others need in a cycle. The database's deadlock detector breaks the cycle by aborting and rolling back one victim transaction so the other can complete.
:::

:::qa
What does `SAVEPOINT` do inside a transaction?
---
`SAVEPOINT name` marks a point inside an active transaction so `ROLLBACK TO name` can undo only the statements after that point without aborting the entire transaction.
:::

### Say this in the interview:

- "ACID guarantees all-or-nothing execution (`Atomicity`), valid constraints (`Consistency`), concurrent safety (`Isolation`), and crash persistence (`Durability`)."
- "PostgreSQL defaults to `READ COMMITTED` and MySQL InnoDB defaults to `REPEATABLE READ`; prevent lost updates with `SELECT ... FOR UPDATE` and prevent deadlocks by locking rows in a consistent order."

## Problems

Read these official pages for transactions, isolation levels, `FOR UPDATE`, and deadlocks across PostgreSQL, MySQL, and SQLite.

1. [PostgreSQL transactions](https://www.postgresql.org/docs/current/tutorial-transactions.html)
2. [PostgreSQL isolation](https://www.postgresql.org/docs/current/transaction-iso.html)
3. [PostgreSQL explicit locking](https://www.postgresql.org/docs/current/explicit-locking.html)
4. [MySQL COMMIT](https://dev.mysql.com/doc/refman/8.4/en/commit.html)
5. [MySQL InnoDB isolation levels](https://dev.mysql.com/doc/refman/8.4/en/innodb-transaction-isolation-levels.html)
6. [SQLite transactions](https://www.sqlite.org/lang_transaction.html)
