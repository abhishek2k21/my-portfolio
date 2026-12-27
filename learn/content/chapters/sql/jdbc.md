---
title: "JDBC"
slug: jdbc
section: sql
description: "JDBC woh Java library hai jo SQL database ko bhejti hai. Prepared statement quote ko value maanti hai."
tags: ["sql","jdbc","prepared-statement"]
code: java
---

## Why it matters

Java program database table ko khud nahi padh sakta—woh driver ke zariye SQL bhejta hai aur jawab wapas leta hai. Agar aap JDBC ko sahi se use karne ke bajay user input ko seedhe SQL string mein jod dein, to ek single quote poori query ka matlab badal sakta hai. Real-world job mein login, search, aur fee updates sab isi layer se hokar guzarte hain; interviews mein poochha jaata hai ki `?` quote ko SQL syntax se alag kaise rakhta hai aur rollback paanchon balances (`100`, `40`, `80`, `60`, aur `20`) ko wapas kaise laata hai.

## Definition

**JDBC** woh standard Java library hai jo database ko SQL bhejti hai aur result wapas laati hai—aap Java mein rehte hain, database SQL mein rehta hai, aur JDBC dono ke beech pul ka kaam karta hai. Isme chaar main objects hote hain: `Connection` database se session kholta hai, `Statement` ek plain SQL string bhejta hai, `PreparedStatement` `?` placeholders wali query bhejta hai aur values alag se bind karta hai, aur `ResultSet` aayi hui rows ko padhta hai.

`Connection` ek JDBC URL se banta hai. Is chapter mein in-memory H2 database (`jdbc:h2:mem:...`) use hua hai jo process band hote hi mit jaata hai, jabki MySQL ka URL `jdbc:mysql://host/db` (`com.mysql.cj.jdbc.Driver`) aur Postgres ka `jdbc:postgresql://host/db` (`org.postgresql.Driver`) hota hai. JDBC API calls—jaise `PreparedStatement`, `setString`, aur `executeQuery`—teeno engines par same rehte hain, lekin aap jo SQL string bhejte hain uska dialect phir bhi engine ke hisaab se badalna padta hai (jaise Example 4 ka `INT AUTO_INCREMENT` H2/MySQL mein chalta hai, par PostgreSQL mein syntax error deta hai).

Placeholders (`?`) 1 se shuru hote hain (0 se nahi), isliye `setString(1, name)` pehle `?` mein value daalta hai. Driver value ko SQL string mein quotes laga kar nahi jodta, balki alag se bhejta hai taaki database use sirf data maane, command nahi. Unsafe version mein `x' OR '1'='1` jodne par SQL `WHERE name = 'x' OR '1'='1'` ban jaati hai, jahan pehla quote jaldi band ho jaata hai aur `OR '1'='1'` har row ke liye true hokar paanchon students (Asha, Rahul, Meera, Kabir, aur Sara) ko lauta deta hai. `PreparedStatement` mein wahi string ek literal naam ki tarah jaati hai, jisse koi student match nahi hota aur count `0` aata hai.

Java mein auto-commit by default on hota hai, jisse har statement apna alag transaction hota hai. `setAutoCommit(false)` call karke aap kai statements—jaise do `UPDATE`s—ko ek hi transaction mein daal sakte hain, jahan `rollback()` dono ko hata kar paanchon original balances (`100, 40, 80, 60, 20`) wapas laata hai (jabki `commit()` unhe save kar deta). H2 (MySQL ki tarah) DDL statements jaise `CREATE TABLE` chalne par open transaction ko implicitly **commit** kar deta hai—woh DDL ko roll back nahi karta, balki usse pehle ki uncommitted DML ko silently commit kar deta hai (jabki PostgreSQL transactional DDL support karta hai). Isliye `CREATE TABLE` pehle auto-commit on rehte hue chalta hai, phir `setAutoCommit(false)` ke baad batch `INSERT` chal kar `commit()` se save hota hai, aur aakhir mein do `UPDATE`s ke baad `rollback()` sirf un updates ko hatata hai.

`ResultSet` par `next()` agli row par jaata hai aur `getString`/`getInt` 1-indexed columns padhte hain. Resources ko `try-with-resources` mein rakhne se **us block ke khatam hote hi** `Connection` aur statements apne aap close ho jaate hain. `SQLException` ek checked exception hai—demo mein `throws Exception` likha hai, lekin production code ise catch karke safely handle karta hai aur user ko raw SQL nahi dikhata. Yaad rakhein ki JDBC sirf aapki SQL ko database tak pahunchata hai, isliye MySQL aur Postgres ke differences (identifier case, `LIKE`, default isolation) ab bhi laagu rehte hain.

Production apps mein chaar aur patterns bahut zaroori hain:
- **Connection pooling (HikariCP):** Har request par naya DB connection kholna har dish ke liye naya waiter hire karne jaisa hai—slow aur mehanga. Connection pool pehle se open `Connection` objects ka ek reusable set rakhta hai; jab `try-with-resources` block khatam hota hai, to connection close nahi hota balki pool mein wapas chala jaata hai.
- **N+1 query problem:** Pehle `1` query se 5 students laana aur phir loop mein har student ke liye `5` alag queries chalana (`1 + N = 6` round-trips) performance gira deta hai. Iska fix hai ek hi `JOIN` ya `WHERE student_id IN (...)` query chalana.
- **Batch updates:** 500 rows insert karne ke liye 500 baar `executeUpdate()` chalane ke bajay `ps.addBatch()` aur `ps.executeBatch()` (with `setAutoCommit(false)`) ek hi network trip mein saari rows bhej dete hain.
- **Generated keys:** Auto-increment/identity ID wapas paane ke liye `c.prepareStatement(sql, Statement.RETURN_GENERATED_KEYS)` chalakar `ps.getGeneratedKeys()` se naya ID padhte hain.

## Example

SQL string mein user input seedhe `+` se jodna unsafe hai, aur quotes ko haath se escape karna bhi adhura rehta hai. Sahi tarika hai `PreparedStatement` with `?` placeholders aur `setString`. Neeche 4 worked examples hain: pehle 2 SQLite par 5-row sample data dikhate hain (N+1 fix aur batch/filter), aur agle 2 Java JDBC (`H2` in-memory, `// concept-model`) par injection safety, transactions, batch updates, aur generated keys dikhate hain.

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

**Example 2 (SQLite — N+1 fix via single JOIN across 5 students & 5 payments):**

Har student ke liye loop mein alag `SELECT` chalane ke bajay ek hi `JOIN` query 5 students aur unke payments ek trip mein laati hai.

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

Unsafe string concatenation `OR '1'='1'` ko SQL command bana kar paanchon students lauta deta hai, jabki `PreparedStatement` us poori string ko ek literal naam maan kar `0` count deta hai.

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

`student` table mein 5 rows hain (`Asha`, `Rahul`, `Meera`, `Kabir`, `Sara`). Buri string `x' OR '1'='1` hai. Jodi hui query mein quote jaldi band hota hai, aur `OR '1'='1'` har row ko rakh leta hai, isliye paanchon naam print hote hain. Prepared statement mein wahi characters ek literal naam hain, jo kisi row se match nahi hota, isliye COUNT `0` aata hai.

`JdbcTx` mein `CREATE TABLE` auto-commit on rehte hue chalta hai, phir `setAutoCommit(false)` manual transactions shuru karta hai. Batch `INSERT` 5 rows (`100`, `40`, `80`, `60`, `20`) daalta hai, `ps.getGeneratedKeys()` `key:1` se `key:5` print karta hai, aur `c.commit()` unhe save karta hai. Uske baad `id = 1` se `30` ghatakar `id = 2` mein joda jaata hai, aur `c.rollback()` dono `UPDATE`s ko hata deta hai. Aakhiri `SELECT` `100`, `40`, `80`, `60`, `20` print karta hai. MySQL aur Postgres pe bhi JDBC calls (`setAutoCommit(false)`, `getGeneratedKeys()`, `rollback()`) isi shape mein chalenge—bas URL/driver class ke saath SQL dialect (`INT AUTO_INCREMENT` ki jagah Postgres mein `GENERATED ALWAYS AS IDENTITY`) badalna padega.

## Common mistakes

- User ki string ko SQL mein `+` se jod dena. Quote command ban jaati hai. `?` aur `setString` value rakhte hain.
- `setString` ka index 0 se shuru karna. JDBC 1 se ginta hai. Pehla `?` index 1 hai.
- `setAutoCommit(false)` wale transaction mein uncommitted DML ke baad `CREATE TABLE` chala dena. H2 aur MySQL mein DDL open transaction ko implicitly commit kar deta hai—isliye DDL roll back nahi hota aur pichhli uncommitted DML bhi silently commit ho jaati hai.
- Auto-commit on chhod kar do UPDATE ko ek group samajhna. Group ke liye `setAutoCommit(false)` chahiye, phir rollback ya commit.

## Summary

- JDBC woh Java library hai jo SQL database ko bhejti hai. `Connection`, `Statement`/`PreparedStatement`, aur `ResultSet` usi pul pe hain.
- Unsafe query quote ko SQL text mein jodti hai, isliye paanchon students (`Asha`, `Rahul`, `Meera`, `Kabir`, `Sara`) aate hain.
- `PreparedStatement` `?` pe value baandhti hai, isliye us input par COUNT `0` hai.
- `JdbcTx` `getGeneratedKeys()` se `key:1`–`key:5` print karta hai, aur `rollback()` paanchon balances (`100`, `40`, `80`, `60`, `20`) wapas laata hai kyunki `CREATE` auto-commit mein chala aur batch `INSERT` `commit()` ho chuka tha.
- MySQL aur Postgres ka URL/driver alag hain aur SQL dialect (`AUTO_INCREMENT` vs `GENERATED ALWAYS AS IDENTITY`) bhi match karna padta hai, par `setString`, `getGeneratedKeys`, aur `rollback` ki JDBC shape wahi rehti hai.

## Practice

1. `InjectDemo` ki buri query paanchon students kyun print karti hai?

:::answer
Naam `x' OR '1'='1` SQL text mein jud jaata hai. Quote band hota hai aur `OR '1'='1'` har row ke liye sach ho jaata hai. Isliye paanchon naam (`Asha`, `Rahul`, `Meera`, `Kabir`, `Sara`) wapas aate hain.
:::

2. Safe hissa `0` kyun print karta hai?

:::answer
`PreparedStatement` `x' OR '1'='1` ko ek bound parameter value maanti hai, SQL command nahi. Kisi student ka naam `x' OR '1'='1` nahi hai, isliye `COUNT(*)` `0` aata hai.
:::

3. `JdbcTx` `rollback()` ke baad kya print karta hai, aur table tatha 5 rows kyun bachi rehti hain?

:::answer
Pehle `key:1` se `key:5` print hote hain (batch insert mein `getGeneratedKeys()` se), aur phir `100`, `40`, `80`, `60`, `20`. `CREATE TABLE` auto-commit on rehte hue chala tha, aur batch `INSERT` `c.commit()` se save ho chuka tha. `c.rollback()` sirf baad ke do `UPDATE`s ko hatata hai.
:::

4. MySQL URL badlega to `setString` kya karega?

:::answer
URL aur driver class badlenge. `prepareStatement`, `setString`, aur `executeQuery` ki shape wahi rahegi. Postgres pe bhi yahi calls hain. SQL text aap likhte ho, driver use le jaata hai.
:::

## Interview Q&A

:::qa
JDBC kya hai?
---
JDBC woh Java library hai jo SQL database ko bhejti hai. Connection baat kholta hai. Statement ya PreparedStatement SQL bhejta hai. ResultSet rows laata hai. Is chapter mein database H2 memory hai. MySQL aur Postgres alag URL aur alag driver lete hain.
:::

:::qa
Prepared statement quote ko command kyun nahi banne deti?
---
`?` jagah rakhta hai aur `setString` value ko alag se bhejta hai, isliye database use sirf data maanta hai. Unsafe concatenated string mein wahi quote SQL syntax ka hissa ban kar `OR '1'='1'` jod deta hai, jisse paanchon students aa jaate hain. `PreparedStatement` mein count `0` rehta hai.
:::

:::qa
`setString` ka pehla number 1 kyun hai?
---
JDBC parameters 1 se ginta hai. Pehla `?` index 1 hai. Index 0 error hai. Do `?` hon to doosra index 2 hai. Order query mein `?` ke order jaisa hai.
:::

:::qa
`JdbcTx` mein paanchon balances (`100`, `40`, `80`, `60`, `20`) kyun wapas aate hain?
---
`CREATE TABLE` auto-commit on rehte hue chala tha, aur 5-row batch `INSERT` `getGeneratedKeys()` padhne ke baad `c.commit()` se save ho gaya tha. `setAutoCommit(false)` ke saath baad ke do `UPDATE`s ek naya transaction banate hain, isliye `c.rollback()` sirf un updates ko hata kar `100`, `40`, `80`, `60`, `20` wapas laata hai.
:::

:::qa
H2, MySQL, aur Postgres pe Java code kahan milta hai?
---
`Connection`, `PreparedStatement`, `setString`, `setAutoCommit`, aur `rollback` teeno pe same shape ke hain. URL badalta hai. Driver ka jar badalta hai. SQL ke apne farak, jaise isolation ka default, JDBC chhupata nahi. Galat SQL pe driver error laata hai.
:::

:::qa
try-with-resources yahan kya band karta hai?
---
`Connection` aur statement `try-with-resources` block ke end pe apne aap band hote hain, chahe beech mein exception aaye. Khula connection pool mein wapas nahi jaata aur baad ki requests ko block kar sakta hai. Connection pool (jaise HikariCP) mein `close()` connection ko todne ke bajay pool ko return kar deta hai.
:::

:::qa
N+1 query problem aur batch updates kya hote hain?
---
N+1 tab hota hai jab aap 1 query se N parent rows laakar loop mein har row ke liye 1 alag child query chalate hain—ise `JOIN` ya `IN (...)` se 1 query mein badla jaata hai. Batch updates (`addBatch()` + `executeBatch()`) kai writes ko ek hi network round-trip mein bhej kar latency kam karte hain.
:::

:::qa
Connection pooling aur `RETURN_GENERATED_KEYS` kyun zaroori hain?
---
Connection pool (jaise HikariCP) open connections ko reuse karta hai taaki har request par naya TCP/auth handshake na ho. Auto-increment/identity IDs insert ke baad turant padhne ke liye `prepareStatement(sql, Statement.RETURN_GENERATED_KEYS)` aur `getGeneratedKeys()` use hote hain.
:::

### Interview me ye bolo:

- "`PreparedStatement` `?` placeholders aur `setString` ke zariye values ko SQL syntax se alag rakhta hai, isliye `x' OR '1'='1` command nahi balki literal data banta hai."
- "H2 aur MySQL mein `CREATE TABLE` jaise DDL statements open transaction ko implicitly commit kar dete hain—woh roll back nahi hote aur pichhli uncommitted DML ko silently commit kar sakte hain."
- "JDBC API calls (`setAutoCommit(false)`, `getGeneratedKeys()`, `rollback()`) sabhi engines par same rehte hain, lekin SQL dialect (jaise `INT AUTO_INCREMENT` vs PostgreSQL `GENERATED ALWAYS AS IDENTITY`) target database ke hisaab se likhna padta hai."

## Problems

Yeh pages SQL transaction aur prepared statement ke hain, kyunki JDBC unhi ko bhejta hai. MySQL connector ka page driver ke calls dikhata hai. Postgres aur SQLite apna SQL side batate hain.

1. [PostgreSQL transactions](https://www.postgresql.org/docs/current/tutorial-transactions.html)
2. [PostgreSQL PREPARE](https://www.postgresql.org/docs/current/sql-prepare.html)
3. [MySQL prepared statements](https://dev.mysql.com/doc/refman/8.4/en/sql-prepared-statements.html)
4. [MySQL Connector/J](https://dev.mysql.com/doc/connector-j/en/connector-j-usagenotes-basic.html)
5. [MySQL COMMIT](https://dev.mysql.com/doc/refman/8.4/en/commit.html)
6. [SQLite transactions](https://www.sqlite.org/lang_transaction.html)
