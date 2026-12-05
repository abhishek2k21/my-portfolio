---
title: Transactions & ACID
slug: transactions-acid
section: sql
description: BEGIN, COMMIT, ROLLBACK, savepoints, ACID, and why the H2 box differs.
tags: [sql, transaction, acid, isolation, lock]
---

## Introduction

A transaction is a group. Several `UPDATE` statements can sit inside the group. Either the whole group stays, or the whole group disappears. `BEGIN` opens the group. `COMMIT` keeps it. `ROLLBACK` throws it away. Autocommit means that before `BEGIN`, each statement commits on its own.

This chapter answers five questions. Why does the transfer rollback restore 100 and 40? Why does a savepoint keep 70 and undo 10? What do the four ACID words, atomicity, consistency, isolation, and durability, mean in plain words? Which numbers do the isolation anomalies show: dirty read, non-repeatable read, phantom read, and lost update? How do a shared lock and an exclusive lock lead to a deadlock?

The SQL boxes run on SQLite. SQLite does not show a dirty read under its default lock. The Java box runs on H2, through `jdbc:h2`, and it does show the anomalies. Do not fold the two engines into one story. There is no crash demo. Balances are lesson numbers. The rules sit in [Keys & Constraints](../keys-constraints/). The Java connection goes deeper in [JDBC](../jdbc/).

## 1. BEGIN, COMMIT, ROLLBACK, and autocommit

:::company
name: Paytm
hi: Ek system jaise Paytm paise ek account se kaat ke doosre mein jod sakta hai, aur ROLLBACK dono ko wapas kar sakta hai. Yeh Paytm ka ledger nahi hai.
en: A system like Paytm could subtract money from one account and add it to another, and ROLLBACK can put both back. This is not Paytm's ledger.
:::

:::steps
title: Both sides or neither side
subtitle: Like Paytm moving 30 across and then rolling it back
nodes: 100 and 40 | 70 and 70 | rollback
captions: start | inside | restored
pill: ok | atomic
step: 1. Autocommit | Before BEGIN, 100 and 40 are already kept | focus: 0
step: 2. Inside | 30 moves from id 1 to id 2. The dry run is 70 and 70 | focus: 1
step: 3. ROLLBACK | Both updates disappear. 100 and 40 return | focus: 0
step: 4. rollback | This node is rollback. Its role in the picture is restored. | focus: 2
:::

### 1.1 Autocommit until BEGIN

:::steps
title: Autocommit until BEGIN
subtitle: Like a worked trace of Autocommit until BEGIN
nodes: BEGIN | INSERT | UPDATE | COMMIT
captions: start | check | result | edge
pill: ok | trace
step: 1. BEGIN | Until you write , each statement stands alone. | focus: 0
step: 2. INSERT | As soon as it succeeds, it is committed. | focus: 1
step: 3. UPDATE | That mode is called autocommit. | focus: 2
step: 4. COMMIT | The SQLite runner in this chapter uses that mode. | focus: 3
:::

Until you write `BEGIN`, each statement stands alone. As soon as it succeeds, it is committed. That mode is called autocommit. The SQLite runner in this chapter uses that mode. An `INSERT` that sits before `BEGIN` is already kept. `BEGIN` opens a group. The `UPDATE` statements after it are not final until `COMMIT`. `ROLLBACK` throws them away and brings autocommit back.

`COMMIT` keeps the group. The next `SELECT` sees the kept data. Durability, the promise that a crash still shows the row, belongs to a later section. This section does not crash anything. It only shows a rollback.

### 1.2 The transfer that must not tear

There are two accounts. Id 1 holds 100. Id 2 holds 40. The transfer subtracts 30 from id 1 and adds 30 to id 2. Inside the group, a `SELECT` would have seen 70 and 70. 100 minus 30 is 70. 40 plus 30 is 70. The script does not run that inner `SELECT`. It is a dry run in words. `ROLLBACK` undoes both updates. Outside, the balances are 100 and 40 again.

That is atomicity. Both updates happen, or neither update happens. 70 beside 40 would be a torn transfer: money left one side and never arrived on the other. Rollback does not allow that ending. The output below is the restored pair.

```sql
CREATE TABLE acc (id INT PRIMARY KEY, bal INT NOT NULL);
INSERT INTO acc VALUES (1,100),(2,40);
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

`ORDER BY id` shows 1 first, then 2. 100 is the first row, and 40 is the second. The inner 70 values are not in this output, because rollback removed them before any commit. This is a SQLite box. It is not a dirty read. The `SELECT` runs after the rollback.

## 2. SAVEPOINT

:::company
name: Razorpay
hi: Ek system jaise Razorpay ek payment ke beech mein savepoint rakh sakta hai, taaki aakhri galat step undo ho aur pehla rahe. Yeh Razorpay ka flow nahi hai.
en: A system like Razorpay could keep a savepoint in the middle of a payment so the last bad step undoes and the earlier step stays. This is not Razorpay's flow.
:::

:::steps
title: Undo the step, keep the group
subtitle: Like Razorpay keeping 70 and undoing 10 from a savepoint
nodes: 100 | 70 | 10 then back
captions: start | kept | undone
pill: ok | 70
step: 1. Set 70 | This step sits before the savepoint | focus: 1
step: 2. SAVEPOINT sp | The bookmark is here. The group is still open | focus: 1
step: 3. Back from 10 | ROLLBACK TO sp, then COMMIT keeps 70 | focus: 1
step: 4. 100 | This node is 100. Its role in the picture is start. | focus: 0
step: 5. 10 then back | This node is 10 then back. Its role in the picture is undone. | focus: 2
:::

### 2.1 A bookmark is not a second transaction

:::steps
title: A bookmark is not a second transaction
subtitle: Like a worked trace of A bookmark is not a second transaction
nodes: SAVEPOINT sp | BEGIN | ROLLBACK TO sp | ROLLBACK
captions: start | check | result | edge
pill: ok | trace
step: 1. SAVEPOINT sp | places a name inside the open transaction. | focus: 0
step: 2. BEGIN | The group is still one group. | focus: 1
step: 3. ROLLBACK TO sp | undoes only the work after that name. | focus: 2
step: 4. ROLLBACK | The work before it stays in the group. | focus: 3
:::

`SAVEPOINT sp` places a name inside the open transaction. It is not a second `BEGIN`. The group is still one group. `ROLLBACK TO sp` undoes only the work after that name. The work before it stays in the group. A `ROLLBACK` without `TO` would undo the whole group, including 70. We do not do that. `COMMIT` is what closes the group.

A savepoint helps when a long transaction has only a last step that went wrong. The earlier steps do not need to be written again. The bookmark still holds them.

### 2.2 70 stayed and 10 was undone

The balance starts at 100, from an autocommit insert. After `BEGIN`, the script sets `bal = 70`. Then `SAVEPOINT sp`. Then `bal = 10`. That 10 is the bad step. `ROLLBACK TO sp` undoes 10 and leaves 70. `COMMIT` keeps 70. The `SELECT` shows 70.

10 never becomes the committed value. 70 is the committed value. The output is a single number, because the query asks only for `bal`.

```sql
CREATE TABLE acc (id INT PRIMARY KEY, bal INT NOT NULL);
INSERT INTO acc VALUES (1,100);
BEGIN;
UPDATE acc SET bal = 70 WHERE id = 1;
SAVEPOINT sp;
UPDATE acc SET bal = 10 WHERE id = 1;
ROLLBACK TO sp;
COMMIT;
SELECT bal FROM acc WHERE id = 1;
```

**Expected output**

```output
bal
70
```

If this were `ROLLBACK` without `TO`, 70 would disappear too and the `SELECT` would show 100. The script uses `ROLLBACK TO sp`, then `COMMIT`. That is why 70 survives. This is SQLite again. The H2 anomaly box is in the later sections.

## 3. ACID in plain words

:::company
name: Zerodha
hi: Ek system jaise Zerodha commit ke baad balance ko tikaya hua maan sakta hai, aur negative balance ko rule se rok sakta hai. Yeh Zerodha ka private book nahi hai.
en: A system like Zerodha could treat a balance as kept after commit, and a rule can refuse a negative balance. This is not Zerodha's private book.
:::

:::steps
title: Four promises, plain words
subtitle: Like Zerodha keeping the group, the rule, the other session, and the commit apart
nodes: A | C | I | D
captions: all or nothing | rules | hide | kept
pill: ok | ACID
step: 1. Atomicity | The transfer is both sides or neither side | focus: 0
step: 2. Consistency | Balance is not NULL, and the rule still holds | focus: 1
step: 3. Durability | After COMMIT a crash should still show the row. No demo | focus: 2
step: 4. D | This node is D. Its role in the picture is kept. | focus: 3
:::

### 3.1 Atomicity and consistency

:::steps
title: Atomicity and consistency
subtitle: Like a worked trace of Atomicity and consistency
nodes: bal INT NOT NULL | id | CHECK | Atomicity
captions: start | check | result | edge
pill: ok | trace
step: 1. bal INT NOT NULL | Atomicity: the group stays whole or disappears whole. | focus: 0
step: 2. id | The transfer above is that promise. | focus: 1
step: 3. CHECK | Inside, the balances were 70 and 70. | focus: 2
step: 4. Atomicity | After rollback, they are 100 and 40. | focus: 3
:::

ACID is four promises. Atomicity: the group stays whole or disappears whole. The transfer above is that promise. Inside, the balances were 70 and 70. After rollback, they are 100 and 40. The torn pair was not committed.

Consistency means the rules are still true when the transaction ends. This table has `bal INT NOT NULL` and a primary key on `id`. A balance that must not go negative can be a `CHECK`. A foreign key is the same family: a course cannot name an instructor who is absent from the instructor table. That split is in [Normalization](../normalization/). This chapter does not run a failing check. The idea is that a finished transaction does not leave with the rules broken. If a statement breaks a rule, the statement fails. The rule stays true.

### 3.2 Isolation and durability, with no crash demo

Isolation means how much of another transaction's unfinished work you are allowed to see. The level is the next section. For now, keep the name: isolation is the wall between two sessions, and the height of the wall changes with the level.

Durability means that after `COMMIT`, a crash should still show the row. That is a promise. This chapter does not kill the process. There is no crash demo. The savepoint script shows 70 from a `SELECT` after `COMMIT`, because the connection is still alive. That `SELECT` is not proof of a crash. It is only a read after commit. The crash part is the engine's promise, and we do not break the process to test it.

## 4. Isolation levels and anomalies

:::company
name: Amazon
hi: Ek system jaise Amazon do sessions ko ek hi row dikha sakta hai, aur level yeh tay karta hai ki adhi update dikhe ya nahi. Yeh Amazon ka lock trace nahi hai.
en: A system like Amazon could show the same row to two sessions, and the level decides whether a half-finished update is visible. This is not an Amazon lock trace.
:::

:::steps
title: Two engines, two stories
subtitle: Like Amazon showing a row to two sessions according to the level
nodes: dirty | committed | lost
captions: 40 then 100 | 100 then 70 | 100 to 90
pill: warn | H2
step: 1. SQLite | The default lock does not show a dirty read | focus: 0
step: 2. H2 uncommitted | B sees 40, then 100 after rollback | focus: 1
step: 3. H2 committed | 100 then 70, count 1 then 2, final 90 | focus: 1
step: 4. lost | This node is lost. Its role in the picture is 100 to 90. | focus: 2
:::

### 4.1 Four levels, named plainly

:::steps
title: Four levels, named plainly
subtitle: Like a worked trace of Four levels, named plainly
nodes: READ UNCOMMITTED | READ COMMITTED | REPEATABLE READ | SERIALIZABLE
captions: start | check | result | edge
pill: ok | trace
step: 1. READ UNCOMMITTED | can show another transaction's write before that write is committed. | focus: 0
step: 2. READ COMMITTED | If the writer later rolls back, what you saw was a dirty read. | focus: 1
step: 3. REPEATABLE READ | shows only committed data. | focus: 2
step: 4. SERIALIZABLE | If another commit lands between your two reads, the second read can change. | focus: 3
:::

`READ UNCOMMITTED` can show another transaction's write before that write is committed. If the writer later rolls back, what you saw was a dirty read. `READ COMMITTED` shows only committed data. If another commit lands between your two reads, the second read can change. That is a non-repeatable read. Under `REPEATABLE READ`, the same row, read twice in one transaction, stays the same value. A new row can still appear in a range. The textbook calls that new row a phantom read. `SERIALIZABLE` means the result matches some order of running the transactions one after another. Phantoms and lost updates do not slip through at that level. The engine takes more locks, or it aborts one transaction.

The Java program in this chapter sets only two levels: `READ UNCOMMITTED` first, then `READ COMMITTED`. It does not set `REPEATABLE READ` or `SERIALIZABLE`. Remember those two names from the textbook above. The numbers that actually run are the H2 numbers below.

### 4.2 SQLite does not show the dirty read

The SQL boxes in this chapter are SQLite. SQLite does not show a dirty read under its default lock. One writer holds the database. The other waits. The rollback `SELECT` runs after `ROLLBACK`, so 100 and 40 are committed values. Do not read them as a dirty look at 70. The Java box is H2. The build sees `jdbc:h2` and adds the H2 jar. Two connections share one in-memory database named `iso`, because the first URL keeps `DB_CLOSE_DELAY=-1`.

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

`dirty`, then `40`, then `100`. A has set bal to 40 and has not committed. B is on `READ UNCOMMITTED`, so B sees 40. That is a dirty read. A rolls back. B then sees 100, the committed value. `nonrepeatable`, then `100`, then `70`. Both connections are on `READ COMMITTED`. A reads 100 first. B writes 70 and commits. A reads again and sees 70. The same row, two values, inside one transaction. That is a non-repeatable read.

`phantom`, then `1`, then `2`. A sees a count of 1 inside its transaction. B inserts row 2 with autocommit. A counts again and sees 2. Under read committed this is phantom-style: a new row appeared. The textbook phantom is often told with repeatable read, where an old row's value stays fixed and a new row still shows up in the range. This program does not set that level. Read the printed count as phantom-style under read committed.

`lost`, then `100`, then `90`. Both sides read 100. A writes `seen - 30`, which is 70, and commits. B writes `seenB - 10` from the stale 100, which is 90, and commits. The final value is 90. A's 30 is lost, because B did not read 70. If B had read 70, B would have written 60. That did not happen. This is a lost update.

## 5. Locks and deadlock

:::company
name: Ola
hi: Ek system jaise Ola do bookings ko ek doosre ki row ka wait karwa sakta hai, jab tak engine ek ko victim na bana de. Yeh Ola ka deadlock log nahi hai.
en: A system like Ola could leave two bookings each waiting on the other's row until the engine picks a victim. This is not Ola's deadlock log.
:::

:::steps
title: Two waits, one circle
subtitle: Like Ola holding row 1 and row 2 in opposite hands
nodes: shared | exclusive | wait
captions: readers | writer | circle
pill: bad | deadlock
step: 1. A lock | Row 1 is exclusive, and row 2 is wanted | focus: 1
step: 2. B lock | Row 2 is exclusive, and row 1 is wanted | focus: 1
step: 3. Victim | Both wait. The engine aborts one, or a timeout fires | focus: 2
step: 4. shared | This node is shared. Its role in the picture is readers. | focus: 0
:::

### 5.1 Shared lock and exclusive lock

:::steps
title: Shared lock and exclusive lock
subtitle: Like a worked trace of Shared lock and exclusive lock
nodes: Shared | lock | and | exclusive
captions: start | check | result | edge
pill: ok | trace
step: 1. Shared | A shared lock is also called a read lock. | focus: 0
step: 2. lock | Several transactions can read the same row. | focus: 1
step: 3. and | An exclusive lock is also called a write lock. | focus: 2
step: 4. exclusive | One transaction is going to change the row. | focus: 3
:::

A shared lock is also called a read lock. Several transactions can read the same row. They are only reading. An exclusive lock is also called a write lock. One transaction is going to change the row. While that exclusive lock is held, a second exclusive lock is not granted. The other transaction waits, or the engine blocks it. Whether a reader can pass a writer depends on the engine and the level. Remember the names: shared is for reading, exclusive is for writing.

SQLite's default lock is often wider than one row. The rollback script above is not a story of two row locks. It is one writer's group, removed by rollback. The row-lock story below is a model, not a live lock.

### 5.2 A deadlock is a circle of waits

:::steps
title: A deadlock is a circle of waits
subtitle: Like a worked trace of A deadlock is a circle of waits
nodes: LOCK_TIMEOUT=3000 | lock | wait | SELECT
captions: start | check | result | edge
pill: ok | trace
step: 1. LOCK_TIMEOUT=3000 | Picture two transactions. | focus: 0
step: 2. lock | A takes an exclusive lock on row 1, then wants row 2. | focus: 1
step: 3. wait | B takes an exclusive lock on row 2, then wants row 1. | focus: 2
step: 4. SELECT | The engine picks a victim and rolls that transaction back, or a lock timeout fires. | focus: 3
:::

Picture two transactions. A takes an exclusive lock on row 1, then wants row 2. B takes an exclusive lock on row 2, then wants row 1. A waits for B. B waits for A. Neither one can move. The engine picks a victim and rolls that transaction back, or a lock timeout fires. The H2 URLs set `LOCK_TIMEOUT=3000`. That setting belongs to the other program. It is not part of this model.

The Java below does not take a live lock. It prints the words `lock` and `wait`, first for A, then for B. The comment says this is a model of the story.

```java LockWait.java run
public class LockWait {
    public static void main(String[] args) {
        // concept-model
        // commented model, not a live lock: A locks row 1 and waits for row 2, B locks row 2 and waits for row 1
        System.out.println("lock");
        System.out.println("wait");
        System.out.println("lock");
        System.out.println("wait");
    }
}
```

**Expected output**

```output
lock
wait
lock
wait
```

> Keep this: the SQLite boxes do not show a dirty read. The H2 box does. Rollback restores 100 and 40. The savepoint keeps 70. After commit, a crash should still show the row, and there is no demo. A deadlock is a circle of two waits.

## Summary

- **1. BEGIN, COMMIT, ROLLBACK, and autocommit.** Until you write `BEGIN`, each statement stands alone.
- **2. SAVEPOINT.** `SAVEPOINT sp` places a name inside the open transaction.
- **3. ACID in plain words.** Atomicity: the group stays whole or disappears whole.
- **4. Isolation levels and anomalies.** `READ UNCOMMITTED` can show another transaction's write before that write is committed.
- **5. Locks and deadlock.** A shared lock is also called a read lock.
- the SQLite boxes do not show a dirty read. The H2 box does. Rollback restores 100 and 40. The savepoint keeps 70. After commit, a crash should still show the row, and there is no demo. A deadlock is a circle of two waits.
## Practice Questions

1. Why is the dry run inside the transfer 70 and 70, and why does the `SELECT` show 100 and 40?

:::answer
Start from `SELECT`. The transfer subtracts 30 from id 1 and adds 30 to id 2. Inside the group, a `SELECT` would have seen 70 and 70. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

2. Why does `ROLLBACK TO sp` undo 10 and leave 70? What does `ROLLBACK` without `TO` do?

:::answer
Start from `ROLLBACK TO sp`, `ROLLBACK`, `TO`. Why does the transfer rollback restore 100 and 40? Why does a savepoint keep 70 and undo 10? Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

3. What is one line each for atomicity, consistency, isolation, and durability? Why is there no crash demo?

:::answer
Start from the sample in the question. Why does the transfer rollback restore 100 and 40? Why does a savepoint keep 70 and undo 10? Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

4. Why is the SQLite rollback box not a dirty read?

:::answer
Start from the sample in the question. 100 is the first row, and 40 is the second. The inner 70 values are not in this output, because rollback removed them before any commit. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

5. In the H2 output, what do 40 then 100, 100 then 70, 1 then 2, and a final 90 mean?

:::answer
Start from the sample in the question. Why does the transfer rollback restore 100 and 40? Why does a savepoint keep 70 and undo 10? Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

6. What is the difference between a shared lock and an exclusive lock, and who can become the victim in a deadlock?

:::answer
Start from the sample in the question. Why does the transfer rollback restore 100 and 40? Why does a savepoint keep 70 and undo 10? Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

## Assignment

Write `AfterRollback.java`. The first line is `atomic`. Then the balance of id 1 is `100`. Then the balance of id 2 is `40`. That is the pair that remains after rollback. The public class and the file name must match. Do not read input. Do not mix in the H2 value 40 as a dirty read. That is the other engine.

```text
atomic
100
40
```

## Q&A

:::qa
Where does ROLLBACK take the transfer?
---
At the start, 100 and 40 are committed, because the insert sat before `BEGIN` and autocommit already kept it. Inside, 30 leaves id 1 and joins id 2. The dry run is 70 and 70. `ROLLBACK` undoes both updates, so the `SELECT` shows 100 and 40 again.

Atomicity means a torn transfer is not committed. 70 and 40 do not survive together. This is a SQLite script. Do not call this `SELECT` a dirty read. It runs after the rollback, not on the unfinished 70.
:::

:::qa
How is a savepoint different from COMMIT?
---
`SAVEPOINT sp` is a bookmark inside the open group. `ROLLBACK TO sp` undoes the 10 that came after the bookmark and leaves the earlier 70. The group is still open. `COMMIT` closes it and keeps 70. The output is `bal` 70.

A `ROLLBACK` without `TO` would undo the whole group, including 70, and the balance would return to 100. The script does not do that. A savepoint is not a second transaction. It is a name inside the one transaction.
:::

:::qa
What are the four ACID words in plain language?
---
Atomicity: both updates, or neither update. Consistency: `NOT NULL`, a primary key, a foreign key, or a balance that must not go negative, stay true at the end. This chapter does not run a failing check. Isolation: the other session's unfinished work stays hidden according to the level. Durability: after `COMMIT`, a crash should still show the row.

There is no durability demo. The process is not killed. The `SELECT` after the savepoint is a read on a connection that is still alive, not proof of a crash. The promise is one thing. A crash we actually caused is another, and we do not cause one.
:::

:::qa
Why does the SQLite box hide a dirty read, and why does H2 show one?
---
Under SQLite's default lock, one writer holds the database. The other connection does not read the unfinished write. It waits. That is why the SQL boxes have no dirty read of 40. After rollback, 100 and 40 are committed.

The H2 program sets `READ UNCOMMITTED`. B sees 40 before A commits, then sees 100 after the rollback. That is a dirty read. Do not make the two engines one story. The comment in the Java file says the same thing.
:::

:::qa
What do the H2 numbers mean?
---
The dirty pair is 40 then 100: the uncommitted value, then the committed value after rollback. The non-repeatable pair is 100 then 70: on read committed, the same row shows two values, because B committed 70 in between. The count is 1 then 2: the other connection inserted a row, and the first connection's count changed. That is phantom-style under read committed. The program does not set repeatable read.

In the lost update, both sides read 100. A writes 70 and commits. B writes 90 from the stale 100 and commits. The end is 90. A's 30 is lost. 60 would appear only if B had read 70 and then subtracted 10. That did not happen.
:::

:::qa
How do you explain a deadlock and the locks?
---
A shared lock, or read lock, lets several readers hold the row together. An exclusive lock, or write lock, belongs to one writer. A second exclusive lock is not granted while the first is held. SQLite often locks a wider piece than one row, so do not read the rollback script as two row locks.

In a deadlock, A holds row 1 and wants row 2, and B holds row 2 and wants row 1. Each one waits. The engine rolls back a victim, or a timeout fires. `LockWait.java` only prints the words `lock` and `wait`. It is not a live lock.
:::
