---
title: "Transactions aur ACID"
slug: transactions-acid
section: sql
description: "Transaction ek group of writes hai. Saare safal, ya ROLLBACK. READ COMMITTED dirty read rokta hai."
tags: ["sql","transaction","acid","isolation"]
code: java
---

## Why it matters

Jab aap do accounts ke beech paise transfer karte hain, to ek write 30 ghataata hai aur doosra write 30 jodta hai—dono ek hi unit ka hissa hone chahiye. Agar process beech mein ruk jaaye, to adhura balance table mein nahi rehna chahiye, aur isi liye database aapko transactions deta hai. Real-world job mein money transfers, seat bookings, aur inventory updates sab isi par tikte hain; interviews mein aksar poochha jaata hai ki dirty read kya hota hai aur `READ COMMITTED` use kaise rokta hai.

## Definition

**Transaction** writes ka ek group hai jo ya to poora saath mein commit hota hai ya poora roll back hota hai, taaki adhura state kabhi save na ho. **ACID** un chaar guarantees ka naam hai jo har transaction deta hai:

- **Atomicity (A):** Poora group ya to chalega ya bilkul nahi. Is script mein `id` 1 se 30 nikalta hai aur `id` 2 mein 30 judta hai, aur `ROLLBACK` dono updates ko hata deta hai.
- **Consistency (C):** Commit ke baad bhi table ke saare rules aur constraints valid rehte hain; agar koi check fail ho, to commit nahi hota.
- **Isolation (I):** Ek saath chalne wale transactions `READ COMMITTED` par ek-doosre ka adhura kaam nahi dekhte. Kisi doosre transaction ka uncommitted write padh lena jo baad mein roll back ho jaaye, **dirty read** kehlata hai.
- **Durability (D):** `COMMIT` ke baad change permanently record ho jaata hai aur process restart hone par bhi bana rehta hai.

Isolation levels decide karte hain ki concurrent transactions kya dekh sakte hain: `READ UNCOMMITTED` dirty reads allow kar sakta hai, `READ COMMITTED` sirf committed rows dikhata hai (dirty read rokta hai), `REPEATABLE READ` transaction ko ek consistent snapshot deta hai taaki ek hi row ko dubara padhne par purani value mile, aur `SERIALIZABLE` transactions ko aise chalata hai jaise woh ek ke baad ek chal rahe hon.

Postgres aur MySQL ke defaults yahan alag hain. Postgres ka default `READ COMMITTED` hai aur yeh `READ UNCOMMITTED` ko bhi `READ COMMITTED` ki tarah treat karta hai, isliye woh uncommitted `40` nahi balki last committed `100` dikhata hai. MySQL InnoDB ka default `REPEATABLE READ` hai, isliye MySQL par dirty read sirf tab ho sakta hai jab aap explicitly `READ UNCOMMITTED` set karein. Neeche diye Java example mein H2 do connections kholta hai aur `READ UNCOMMITTED` par dirty `40` dikha sakta hai—use H2 ka `READ UNCOMMITTED` behavior samjhein, Postgres ka nahi.

Is SQLite script mein sirf ek connection hai jahan `SELECT` `ROLLBACK` ke baad chalta hai; dirty read dikhane ke liye transaction ke beech ek doosre connection ki zaroorat hoti hai, jo H2 Java program mein dikhaya gaya hai.

:::diagram
title: READ COMMITTED blocks a dirty read
caption: The writer has set bal to 40 and has not committed. On H2, READ UNCOMMITTED can return 40. READ COMMITTED returns the last commit, 100, so the dirty read is blocked. PostgreSQL treats READ UNCOMMITTED as READ COMMITTED, so it also returns 100.
lane: Writer | bal = 40 | no COMMIT
lane: READ UNCOMMITTED | can see 40 | dirty read
lane: READ COMMITTED | sees 100 | dirty read blocked
:::

`BEGIN` transaction shuru karta hai, `COMMIT` saare changes save karta hai, aur `ROLLBACK` unhe hata deta hai. Jab auto-commit on ho, to har statement apna ek chhota transaction hota hai. Java mein auto-commit by default on rehta hai, isliye `setAutoCommit(false)` call karke aap ek multi-statement transaction shuru karte hain—yeh aap JDBC chapter mein dubara dekhenge.

## Example

Brute force output `100` aur `40` yaad kar leta hai, bina yeh dekhe ki ROLLBACK ne kya phenka. Better step pehle dono balances likhta hai, phir `30` ghataata hai, phir `30` jodta hai, phir yaad karta hai ki ROLLBACK woh dono writes hata deta hai. Optimal step woh script hai jo build chalati hai. Aap input se output khud bana sakte ho.

Do accounts hain. Id 1 pe 100 hai. Id 2 pe 40 hai.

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

CREATE table banata hai. INSERT 100 aur 40 daalta hai. BEGIN group kholta hai. Pehla UPDATE 100 ko 70 karta hai. Doosra UPDATE 40 ko 70 karta hai. ROLLBACK dono writes hata deta hai. SELECT phir 100 aur 40 dikhata hai. Yeh SELECT rollback ke baad hai, isliye yeh dirty read nahi hai. Output ki pehli line column names hain. Pipe cells ke beech hai.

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

Dirty hissa 40 phir 100 hai. Writer ne 40 commit nahi kiya. Reader READ UNCOMMITTED pe 40 dekh leta hai. ROLLBACK ke baad 100 bacha hai. READ COMMITTED woh 40 rokta hai.

Nonrepeatable hissa 100 phir 70 hai. Dono READ COMMITTED pe hain. Beech mein doosri transaction 70 commit karti hai. Phantom hissa 1 phir 2 hai, kyunki beech mein nayi row aayi. Lost hissa 100 phir 90 hai. Dono ne 100 padha. Pehla 70 commit karta hai. Doosra purane 100 se 90 likh kar 70 ko overwrite kar deta hai.

Doosra program `bal = bal - 30` likhta hai, phir ROLLBACK. Print 100 phir 40 hai.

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

Id 1 pe 100 hai. Id 2 pe 40 hai. BEGIN ke baad pehla write 100 ko 70 karta hai. Doosra write 40 ko 70 karta hai. Abhi tak COMMIT nahi hua. ROLLBACK aata hai. Dono writes hat jaate hain. SELECT 100 aur 40 dikhata hai. Group ya to poora rehta, ya poora jaata hai. Yahi atomicity hai.

H2 dirty line pe 40 aata hai, phir rollback ke baad 100. READ UNCOMMITTED ne adhura write dekh liya. READ COMMITTED woh 40 nahi deta. Woh last commit 100 deta hai. Postgres READ UNCOMMITTED ko bhi isi tarah chalata hai, isliye Postgres bhi 100 deta hai. MySQL InnoDB dirty 40 sirf READ UNCOMMITTED pe de sakta hai.

Nonrepeatable lines 100 phir 70 hain. Phantom lines 1 phir 2 hain. Lost lines 100 phir 90 hain. 90 isliye hai kyunki doosra writer purane 100 pe minus 10 laga kar cell ko overwrite karta hai. Pehle writer ka minus 30 us overwrite mein kho jaata hai. Sahi write `bal = bal - 10` hota hai, taaki engine current row pe delta lagaye.

## Common mistakes

- ROLLBACK ke baad wale SELECT ko dirty read keh dena. Rollback ho chuka hota hai. Aap committed 100 aur 40 dekh rahe ho.
- H2 ka uncommitted 40 Postgres pe copy kar dena. Postgres READ COMMITTED ki tarah chalta hai aur woh 40 rok deta hai.
- App mein balance padh kar naya number likh dena. Doosri transaction ka delta kho jaata hai. Is program mein final 90 yahi galti hai.
- Java mein auto-commit on chhod dena, phir sochna ki do UPDATE ek group hain. Group ke liye `setAutoCommit(false)` chahiye, phir COMMIT ya ROLLBACK.

## Summary

- Transaction ek group of writes hai. Saare writes safal hote hain, ya saare roll back ho jaate hain.
- ACID chaar promises ka naam hai: atomicity, consistency, isolation, durability.
- Dirty read doosri transaction ka woh write hai jo baad mein roll back ho jaata hai. READ COMMITTED use rokta hai.
- Is script ka ROLLBACK balances 100 aur 40 pe wapas le aata hai. SELECT uske baad chalta hai.
- H2 ka lost update 90 pe khatam hota hai, kyunki doosra writer purane 100 se naya number likhta hai.

Agla chapter normalization hai. Wahan ek fact ek hi jagah rehta hai.

## Practice

1. ROLLBACK ke baad id 1 aur id 2 ka balance kya hai?

:::answer
Id 1 pe 100 hai aur id 2 pe 40 hai. BEGIN ke baad 30 move hua tha, phir ROLLBACK ne dono writes hata diye. SELECT committed rows dikhata hai.
:::

2. H2 ke dirty hissa mein pehli line kya hai, aur rollback ke baad kya hai?

:::answer
Pehli line 40 hai. Writer ne commit nahi kiya tha, aur reader READ UNCOMMITTED pe tha. ROLLBACK ke baad line 100 hai. 40 woh value thi jo roll back ho gayi.
:::

3. Nonrepeatable hissa 100 phir 70 kyun dikhata hai?

:::answer
Dono READ COMMITTED pe hain. Pehli read 100 hai. Doosri transaction 70 commit karti hai. Usi open transaction ki doosri read 70 dekhti hai. Row wahi hai, committed value badal gayi hai.
:::

4. Lost update ka final 90 kyun hai?

:::answer
Dono ne 100 padha. Pehla writer 70 commit karta hai. Doosra writer purane 100 mein se 10 ghata kar 90 likhta hai. 70 overwrite ho jaata hai. Delta wala UPDATE yeh loss rokta hai.
:::

## Interview Q&A

:::qa
Transaction kya hota hai?
---
Transaction ek group of writes hai. Saare writes safal hote hain, ya saare roll back ho jaate hain. Is script mein 30 ek account se nikalta hai aur doosre mein judta hai. ROLLBACK dono writes hata deta hai, isliye balances 100 aur 40 rehte hain.
:::

:::qa
ACID kaun se chaar promises hain?
---
ACID chaar promises ka naam hai. Atomicity group ko poora rakhti hai ya poora hata deti hai. Consistency rules ko commit ke baad bhi true rakhti hai. Isolation doosre ka adhura write chhupati hai. Durability committed change ko restart ke baad bhi rakhti hai.
:::

:::qa
Dirty read kya hai, aur READ COMMITTED kya karta hai?
---
Dirty read ka matlab hai aap doosri transaction ka write dekh lete ho, aur woh write baad mein roll back ho jaata hai. READ COMMITTED last commit dikhata hai. H2 pe uncommitted 40 dirty read hai. READ COMMITTED uski jagah 100 deta hai. Postgres bhi woh 40 nahi deta.
:::

:::qa
Is H2 program mein non-repeatable read kahan hai?
---
READ COMMITTED pe pehli read 100 hai. Doosri transaction 70 commit karti hai. Usi transaction ki doosri read 70 hai. Wahi row, naya committed value. MySQL InnoDB ka default REPEATABLE READ hai, isliye wahan snapshot aksar purana 100 dikhata rehta hai.
:::

:::qa
Lost update 90 kaise banta hai?
---
Dono readers 100 dekhte hain. Pehla 70 commit karta hai. Doosra purane 100 se 10 ghata kar 90 likhta hai aur commit karta hai. Pehla delta overwrite ho jaata hai. `SET bal = bal - 10` current row pe lagta hai, isliye woh yeh loss nahi karta.
:::

:::qa
MySQL aur Postgres isolation pe kahan alag hain?
---
Postgres ka default READ COMMITTED hai, aur woh READ UNCOMMITTED ko bhi READ COMMITTED ki tarah chalata hai. MySQL InnoDB ka default REPEATABLE READ hai. Dono READ COMMITTED pe dirty read rokte hain. H2 ka uncommitted 40 sirf us demo ka hai jahan level READ UNCOMMITTED hai.
:::

## Problems

Yeh official pages transaction aur isolation ke liye hain. SQLite woh engine hai jise yeh build chalata hai. MySQL aur Postgres ke pages unka apna default batate hain.

1. [PostgreSQL transactions](https://www.postgresql.org/docs/current/tutorial-transactions.html)
2. [PostgreSQL isolation](https://www.postgresql.org/docs/current/transaction-iso.html)
3. [PostgreSQL BEGIN](https://www.postgresql.org/docs/current/sql-begin.html)
4. [MySQL COMMIT](https://dev.mysql.com/doc/refman/8.4/en/commit.html)
5. [MySQL isolation](https://dev.mysql.com/doc/refman/8.4/en/innodb-transaction-isolation-levels.html)
6. [SQLite transactions](https://www.sqlite.org/lang_transaction.html)
