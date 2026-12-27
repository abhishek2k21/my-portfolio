---
title: "Transactions aur ACID"
slug: transactions-acid
section: sql
description: "ACID transactions, isolation-level matrix, SELECT ... FOR UPDATE, aur deadlocks SQLite aur H2 ke saath samjhein."
tags: ["sql","transaction","acid","isolation","deadlock"]
code: java
---

## Why it matters

Do accounts ke beech paise transfer karte waqt ek se 30 ghatana aur doosre mein 30 jodna ek hi atomic unit hona chahiye. Agar beech mein server crash ho jaaye, to adhura transfer table mein nahi rehna chahiye. Production backends mein money transfers, seat bookings, aur inventory updates transactions par tikte hain—aur interviews mein isolation-level matrix, `SELECT ... FOR UPDATE`, aur deadlocks zaroor poochhe jaate hain.

## Definition

**Transaction** ko ek sealed bank-transfer voucher ki tarah samjhein: ya to debit aur credit dono ek saath stamp honge (`COMMIT`), ya poora voucher faad diya jaayega (`ROLLBACK`) taaki koi adhoora state na bache. Formally, transaction SQL statements ka ek group hai jo ya to poora saath mein commit hota hai ya poora roll back hota hai. **ACID** chaar guarantees ka naam hai:

- **Atomicity (A):** Ya to sab chalega ya kuch nahi (`COMMIT` sab save karta hai; `ROLLBACK` sab hataata hai; `SAVEPOINT` transaction ka sirf ek hissa undo karta hai).
- **Consistency (C):** Commit ke baad bhi constraints (`CHECK`, `PRIMARY KEY`, `FOREIGN KEY`) valid rehte hain.
- **Isolation (I):** Concurrent transactions **isolation level** ke hisaab se ek-doosre ke adhoore ya badalte kaam se bachte hain:

| Isolation level | Dirty read | Non-repeatable read | Phantom read | Engine note |
| --- | --- | --- | --- | --- |
| `READ UNCOMMITTED` | Possible | Possible | Possible | Postgres ise `READ COMMITTED` maanta hai |
| `READ COMMITTED` | Blocked | Possible | Possible | **PostgreSQL default** |
| `REPEATABLE READ` | Blocked | Blocked | SQL std mein possible | **MySQL InnoDB default** (gap locks phantoms rokte hain) |
| `SERIALIZABLE` | Blocked | Blocked | Blocked | Sabse strict; serialization failure par abort ho sakta hai |

- **Durability (D):** `COMMIT` safal hone ke baad changes crash aur restart ke baad bhi bache rehte hain.

:::diagram
title: READ COMMITTED blocks a dirty read
caption: Writer ne bal ko 40 set kiya hai aur commit nahi kiya. H2 par READ UNCOMMITTED 40 dikha sakta hai. READ COMMITTED aakhiri commit 100 dikhata hai, isliye dirty read ruk jaata hai. PostgreSQL READ UNCOMMITTED ko bhi READ COMMITTED maanta hai, isliye woh bhi 100 dikhata hai.
lane: Writer | bal = 40 | no COMMIT
lane: READ UNCOMMITTED | can see 40 | dirty read
lane: READ COMMITTED | sees 100 | dirty read blocked
:::

**Pessimistic locking (`SELECT ... FOR UPDATE`):** Sochiye do cashiers ek hi balance (`100`) padh kar apna-apna amount ghataate hain—jo baad mein likhega woh pehle wale ko overwrite kar dega (**lost update**). PostgreSQL aur MySQL mein `SELECT bal FROM acc WHERE id = 1 FOR UPDATE` us row ko `COMMIT` ya `ROLLBACK` tak lock kar deta hai, taaki doosra transaction purani value padhne ke bajay intezar kare.

**Deadlocks:** Sochiye do log ek table par ek-ek chopstick utha kar doosre ki chopstick ka intezar kar rahe hain—koi bhi khana nahi kha sakta. SQL mein agar Transaction A row 1 lock karke row 2 maange aur Transaction B row 2 lock karke row 1 maange, to dono atak jaate hain. Database is cycle ko pakad kar ek transaction ko abort (rollback) kar deta hai taaki doosra poora ho sake. Deadlock se bachne ke liye rows ko hamesha ek fix order mein lock karein (jaise chhoti `id` pehle).

## Example

Neeche teeno SQLite scripts is 5-row `acc` table par chalti hain jisme `CHECK (bal >= 0)` hai:

| id | owner | bal |
| --- | --- | --- |
| 1 | Asha | 100 |
| 2 | Bala | 40 |
| 3 | Chitra | 250 |
| 4 | Deepa | 80 |
| 5 | Esha | 15 |

### 1. Atomic transfer jo roll back hua (Dialect: SQLite 3; PostgreSQL, MySQL compatible)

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

### 2. Atomic transfer jo commit hua (Dialect: SQLite 3; PostgreSQL, MySQL compatible)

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

### 3. `SAVEPOINT` se partial undo (Dialect: SQLite 3; PostgreSQL, MySQL compatible)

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

### 4. `SELECT ... FOR UPDATE` se locking aur deadlock se bachav (Dialect: PostgreSQL / MySQL InnoDB)

SQLite row-level `FOR UPDATE` ke bajay database-level write lock use karta hai. PostgreSQL aur MySQL InnoDB mein rows ko ascending `id` order mein lock karein:

```sql illustrative
-- Dialect: PostgreSQL / MySQL InnoDB (not supported in SQLite)
BEGIN;
SELECT bal FROM acc WHERE id = 1 FOR UPDATE;
SELECT bal FROM acc WHERE id = 2 FOR UPDATE;
UPDATE acc SET bal = bal - 30 WHERE id = 1;
UPDATE acc SET bal = bal + 30 WHERE id = 2;
COMMIT;
```

### 5. H2 ke saath Java mein concurrent anomalies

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

Query 1 mein `ROLLBACK` `-30` aur `+30` dono ko hata kar Asha ko `100` aur Bala ko `40` par wapas laata hai. Query 2 mein `COMMIT` transfer ko save karta hai jisse Asha `70` aur Bala `70` ho jaate hain. Query 3 mein Chitra ka `+50` `SAVEPOINT sp1` se pehle chalta hai, jabki Esha ka `-10` `sp1` ke baad; `ROLLBACK TO sp1` Esha ka update (`15`) hata deta hai par Chitra ka (`300`) rakhta hai, aur `COMMIT` `300` save karta hai.

`IsoLesson.java` mein H2 chaar concurrency anomalies dikhata hai: dirty read (`40` phir `100`), non-repeatable read (`100` phir `70`), phantom read (`1` phir `2`), aur lost update (`100` overwrite hokar `90`, jab do transactions `FOR UPDATE` ya atomic `bal = bal - 10` ke bina purani read se naya balance likh dete hain).

## Common mistakes

- Yeh samajhna ki PostgreSQL ka `READ UNCOMMITTED` H2 ke `40` ki tarah dirty read dikhayega. PostgreSQL `READ UNCOMMITTED` ko `READ COMMITTED` maanta hai aur dirty read rokta hai.
- App memory mein read-modify-write karna bina `SELECT ... FOR UPDATE` ke, jisse lost update hota hai (`IsoLesson.java` mein `90`).
- Do transactions mein alag-alag order mein rows lock karna (A `id=1` phir `id=2`; B `id=2` phir `id=1`), jisse deadlock ho jaata hai.
- JDBC mein auto-commit on chhod kar do alag `UPDATE` calls ke saath roll back hone ki ummeed rakhna. Hamesha `setAutoCommit(false)` call karein.

## Summary

- **ACID.** Transactions Atomicity (`COMMIT`/`ROLLBACK`), Consistency, Isolation, aur Durability ki guarantee dete hain.
- **Isolation matrix.** High isolation levels dirty reads (`READ COMMITTED`), non-repeatable reads (`REPEATABLE READ`), aur phantom reads (`SERIALIZABLE`) rokte hain.
- **Engine defaults.** PostgreSQL ka default `READ COMMITTED` hai; MySQL InnoDB ka default `REPEATABLE READ` hai.
- **`SELECT ... FOR UPDATE`.** PostgreSQL/MySQL mein selected rows ko commit tak lock karta hai taaki concurrent writers purani reads overwrite na karein.
- **Deadlocks.** Cyclic lock wait ki wajah se hote hain; fix order mein locks le kar inse bachein, aur victim abort hone par retry karein.

## Practice

1. Query 3 mein Chitra ka balance `300` kaise hua jabki Esha ka `15` hi raha?

:::answer
Chitra ka update `SAVEPOINT sp1` se pehle chala tha, jabki Esha ka update `sp1` ke baad. `ROLLBACK TO sp1` ne sirf savepoint ke baad ka kaam undo kiya, aur `COMMIT` ne Chitra ka `300` save kar diya.
:::

2. `SELECT ... FOR UPDATE` `IsoLesson.java` mein dikhaye gaye lost update ko kaise rokta hai?

:::answer
Jab Transaction A `SELECT bal FROM acc WHERE id = 1 FOR UPDATE` chalata hai, to use exclusive row lock milta hai. Transaction B ka `FOR UPDATE` A ke `70` commit karne tak rukta hai, isliye B purane `100` ke bajay `70` padhta hai.
:::

3. Do transactions deadlock kaise banate hain, aur usse kaise bachte hain?

:::answer
Transaction A row 1 lock karke row 2 ka intezar karta hai, aur Transaction B row 2 lock karke row 1 ka intezar karta hai. Hamesha ek fix order mein (jaise ascending `id`) locks le kar deadlock se bachte hain.
:::

4. PostgreSQL aur MySQL InnoDB ke default isolation levels kya hain?

:::answer
PostgreSQL ka default `READ COMMITTED` hai (aur yeh `READ UNCOMMITTED` ko bhi `READ COMMITTED` maanta hai). MySQL InnoDB ka default `REPEATABLE READ` hai.
:::

## Interview Q&A

:::qa
ACID kaun si chaar guarantees deta hai?
---
Atomicity transaction ko all-or-nothing banati hai (`COMMIT` ya `ROLLBACK`). Consistency commit ke baad constraints valid rakhti hai. Isolation concurrent transactions ko ek-doosre ke adhoore kaam se bachati hai. Durability committed data ko crash ke baad bhi safe rakhti hai.
:::

:::qa
Dirty read, non-repeatable read, aur phantom read kya hain?
---
Dirty read doosre transaction ka uncommitted write dekhna hai jo baad mein roll back ho sakta hai. Non-repeatable read mein ek hi row dubara padhne par alag committed value milti hai. Phantom read mein range query mein kisi doosre committed transaction ki nayi inserted rows dikh jaati hain.
:::

:::qa
`READ COMMITTED` aur `REPEATABLE READ` mein kya farak hai?
---
`READ COMMITTED` (PostgreSQL ka default) har statement ko committed data ka naya snapshot deta hai, jisse non-repeatable reads ho sakte hain. `REPEATABLE READ` (MySQL InnoDB ka default) poore transaction ke liye ek snapshot rakhta hai taaki row dubara padhne par wahi value mile.
:::

:::qa
`SELECT ... FOR UPDATE` kab use karte hain?
---
PostgreSQL ya MySQL mein jab aapko ek hi transaction ke andar koi row padh kar check karni ho aur phir update karni ho, taaki beech mein koi doosra transaction us row ko badal na de (lost update rokne ke liye).
:::

:::qa
Deadlock kya hai aur database ise kaise handle karta hai?
---
Deadlock tab hota hai jab do ya zyada transactions ek cycle mein ek-doosre ke locks ka intezar karte hain. Database ka deadlock detector ek victim transaction ko abort aur roll back karke cycle todta hai taaki doosra transaction poora ho sake.
:::

:::qa
Transaction ke andar `SAVEPOINT` kya karta hai?
---
`SAVEPOINT name` chal rahe transaction mein ek checkpoint banata hai taaki `ROLLBACK TO name` poora transaction abort kiye bina sirf us point ke baad ke statements ko undo kar sake.
:::

### Interview me ye bolo:

- "ACID all-or-nothing execution (`Atomicity`), valid constraints (`Consistency`), concurrent safety (`Isolation`), aur crash persistence (`Durability`) ki guarantee deta hai."
- "PostgreSQL ka default `READ COMMITTED` hai aur MySQL InnoDB ka `REPEATABLE READ`; lost updates `SELECT ... FOR UPDATE` se aur deadlocks fix order mein locks le kar rokte hain."

## Problems

PostgreSQL, MySQL, aur SQLite par transactions, isolation levels, `FOR UPDATE`, aur deadlocks ke liye yeh official pages padhein.

1. [PostgreSQL transactions](https://www.postgresql.org/docs/current/tutorial-transactions.html)
2. [PostgreSQL isolation](https://www.postgresql.org/docs/current/transaction-iso.html)
3. [PostgreSQL explicit locking](https://www.postgresql.org/docs/current/explicit-locking.html)
4. [MySQL COMMIT](https://dev.mysql.com/doc/refman/8.4/en/commit.html)
5. [MySQL InnoDB isolation levels](https://dev.mysql.com/doc/refman/8.4/en/innodb-transaction-isolation-levels.html)
6. [SQLite transactions](https://www.sqlite.org/lang_transaction.html)
