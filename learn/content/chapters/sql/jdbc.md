---
title: "JDBC"
slug: jdbc
section: sql
description: "JDBC woh Java library hai jo SQL database ko bhejti hai. Prepared statement quote ko value maanti hai."
tags: ["sql","jdbc","prepared-statement"]
code: java
---

## Why it matters

Java program database table ko khud nahi padh sakta—woh driver ke zariye SQL bhejta hai aur jawab wapas leta hai. Agar aap JDBC ko sahi se use karne ke bajay user input ko seedhe SQL string mein jod dein, to ek single quote poori query ka matlab badal sakta hai. Real-world job mein login, search, aur fee updates sab isi layer se hokar guzarte hain; interviews mein poochha jaata hai ki `?` quote ko SQL syntax se alag kaise rakhta hai aur rollback `100` aur `40` ko wapas kaise laata hai.

## Definition

**JDBC** woh standard Java library hai jo database ko SQL bhejti hai aur result wapas laati hai—aap Java mein rehte hain, database SQL mein rehta hai, aur JDBC dono ke beech pul ka kaam karta hai. Isme chaar main objects hote hain: `Connection` database se session kholta hai, `Statement` ek plain SQL string bhejta hai, `PreparedStatement` `?` placeholders wali query bhejta hai aur values alag se bind karta hai, aur `ResultSet` aayi hui rows ko padhta hai.

`Connection` ek JDBC URL se banta hai. Is chapter mein in-memory H2 database (`jdbc:h2:mem:...`) use hua hai jo process band hote hi mit jaata hai, jabki MySQL ka URL `jdbc:mysql://host/db` (`com.mysql.cj.jdbc.Driver`) aur Postgres ka `jdbc:postgresql://host/db` (`org.postgresql.Driver`) hota hai. Sirf JAR aur URL badalte hain; `PreparedStatement` ke calls jaise `setString` aur `executeQuery` teeno engines par bilkul same rehte hain.

Placeholders (`?`) 1 se shuru hote hain (0 se nahi), isliye `setString(1, name)` pehle `?` mein value daalta hai. Driver value ko SQL string mein quotes laga kar nahi jodta, balki alag se bhejta hai taaki database use sirf data maane, command nahi. Unsafe version mein `x' OR '1'='1` jodne par SQL `WHERE name = 'x' OR '1'='1'` ban jaati hai, jahan pehla quote jaldi band ho jaata hai aur `OR '1'='1'` har row ke liye true hokar Asha aur Rahul dono ko lauta deta hai. `PreparedStatement` mein wahi string ek literal naam ki tarah jaati hai, jisse koi student match nahi hota aur count `0` aata hai.

Java mein auto-commit by default on hota hai, jisse har statement apna alag transaction hota hai. `setAutoCommit(false)` call karke aap kai statements—jaise do `UPDATE`s—ko ek hi transaction mein daal sakte hain, jahan `rollback()` dono ko hata kar `100` aur `40` wapas laata hai (jabki `commit()` unhe save kar deta). Kyunki H2 ek hi transaction mein DDL ko bhi roll back kar sakta hai, isliye `CREATE` aur `INSERT` pehle auto-commit on rehte hue chalte hain, aur uske baad `setAutoCommit(false)` update transaction shuru karta hai.

`ResultSet` par `next()` agli row par jaata hai aur `getString`/`getInt` 1-indexed columns padhte hain. Resources ko `try-with-resources` mein rakhne se block khatam hote hi `Connection` aur statements apne aap close ho jaate hain (jisse pooled apps mein connection leak nahi hota). `SQLException` ek checked exception hai—demo mein `throws Exception` likha hai, lekin production code ise catch karke safely handle karta hai aur user ko raw SQL nahi dikhata. Yaad rakhein ki JDBC sirf aapki SQL ko database tak pahunchata hai, isliye MySQL aur Postgres ke differences (identifier case, `LIKE`, default isolation) ab bhi laagu rehte hain.

## Example

Brute force naam ko SQL string mein jod deta hai. Better step quote ko haath se escape karta hai, aur ek naya character chhoot jaata hai. Optimal step PreparedStatement hai, `?` ke saath, aur `setString`. Build pehle SQL script chalati hai, phir do Java programs.

Input table woh student list hai jo Java program banata hai: Asha aur Rahul.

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

CREATE student banata hai. INSERT Asha ko 1 deta hai aur Rahul ko 2. SELECT id ke order se dono naam dikhata hai. Yahi do rows InjectDemo bhi daalta hai. SQL box SQLite pe chalta hai. Java box H2 pe chalta hai. Numbers same hain. Engine alag hai.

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

Program pehle table banata hai aur do students daalta hai. `bad` wala hissa naam ko quotes ke beech jodta hai. `x' OR '1'='1` SQL ka hissa ban jaata hai. Dono naam print hote hain: Asha, phir Rahul. `safe` wala hissa `COUNT(*)` aur `?` use karta hai. `setString` poora naam value banata hai. Koi row nahi milti. Print 0 hai.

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

JdbcTx pehle table aur 100, 40 commit karta hai, kyunki auto-commit abhi on hai. Phir auto-commit band hota hai. Ek UPDATE 30 ghataata hai. Doosra 30 jodta hai. `rollback()` dono hata deta hai. SELECT 100 phir 40 print karta hai. Group adhura nahi rehta. Yahi transaction chapter wala rule hai, ab Java call ke saath.

## Dry run

Students: id 1 Asha, id 2 Rahul. Buri string `x' OR '1'='1` hai. Jodi hui query mein quote jaldi band hota hai, aur `OR '1'='1'` har row ko rakh leta hai. Output Asha aur Rahul hai. Prepared statement mein wahi characters ek naam hain. Table mein woh naam nahi hai. COUNT 0 hai.

Transfer: id 1 pe 100, id 2 pe 40. Group ke andar 100 se 30 ghata, 40 mein 30 joda. Rollback dono writes hataata hai. Print 100, phir 40. CREATE is group mein nahi tha, isliye table rollback ke baad bhi maujood hai. MySQL aur Postgres pe bhi `setAutoCommit(false)` aur `rollback()` isi shape mein chalenge. URL aur driver class badlenge.

## Common mistakes

- User ki string ko SQL mein `+` se jod dena. Quote command ban jaati hai. `?` aur `setString` value rakhte hain.
- `setString` ka index 0 se shuru karna. JDBC 1 se ginta hai. Pehla `?` index 1 hai.
- CREATE ko usi transaction mein daal dena jise aap roll back karoge. H2 DDL ko bhi roll back kar sakta hai, aur table gayab ho jaati hai.
- Auto-commit on chhod kar do UPDATE ko ek group samajhna. Group ke liye `setAutoCommit(false)` chahiye, phir rollback ya commit.

## Summary

- JDBC woh Java library hai jo SQL database ko bhejti hai. Connection, statement, aur ResultSet usi pul pe hain.
- Buri query quote ko SQL text mein jodti hai, isliye Asha aur Rahul dono aate hain.
- PreparedStatement `?` pe value baandhti hai. Wahi naam par COUNT 0 hai.
- Rollback wala program 100 phir 40 print karta hai. CREATE us group se pehle commit ho chuka hota hai.
- MySQL aur Postgres ka URL aur driver alag hain. `setString` aur `rollback` ki shape wahi rehti hai.

Agla chapter NoSQL aur MongoDB hai. Wahan document ek JSON object hota hai, aur yeh SQL row ab bhi ek sahi tool rehti hai.

## Practice

1. Buri query Asha aur Rahul dono kyun print karti hai?

:::answer
Naam `x' OR '1'='1` SQL text mein jud jaata hai. Quote band hota hai aur `OR '1'='1'` har row ke liye sach ho jaata hai. Isliye dono naam wapas aate hain.
:::

2. Safe hissa 0 kyun print karta hai?

:::answer
PreparedStatement wahi characters value maanti hai, SQL command nahi. Koi student ka naam `x' OR '1'='1` nahi hai. COUNT 0 hai.
:::

3. JdbcTx rollback ke baad kya print karta hai, aur table kyun bachi rehti hai?

:::answer
100 phir 40. CREATE aur INSERT auto-commit on rehte hue chal chuke the. Rollback sirf do UPDATE hatata hai. Table us group ka hissa nahi thi.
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
`?` jagah rakhta hai. `setString` value ko alag se bhejta hai. Database use data maanta hai. Buri string mein wahi quote SQL text ka hissa ban kar `OR '1'='1'` jod deta hai, isliye dono students aate hain. Safe count 0 rehta hai.
:::

:::qa
`setString` ka pehla number 1 kyun hai?
---
JDBC parameters 1 se ginta hai. Pehla `?` index 1 hai. Index 0 error hai. Do `?` hon to doosra index 2 hai. Order query mein `?` ke order jaisa hai.
:::

:::qa
Is transfer program mein 100 aur 40 kyun wapas aate hain?
---
Auto-commit band hai. Do UPDATE ek group hain. `rollback()` group hata deta hai. CREATE pehle commit ho chuka tha, isliye table rehti hai. Balances 100 aur 40 hain, transfer se pehle jaise.
:::

:::qa
H2, MySQL, aur Postgres pe Java code kahan milta hai?
---
`Connection`, `PreparedStatement`, `setString`, `setAutoCommit`, aur `rollback` teeno pe same shape ke hain. URL badalta hai. Driver ka jar badalta hai. SQL ke apne farak, jaise isolation ka default, JDBC chhupata nahi. Galat SQL pe driver error laata hai.
:::

:::qa
try-with-resources yahan kya band karta hai?
---
Connection aur statement method ke end pe band hote hain, chahe beech mein exception aaye. Khula connection baad ki request ke liye ruk jaata hai. Is lesson mein ek connection hai. Pool wali app mein bhi close zaroori hai, warna pool khali ho jaata hai.
:::

## Problems

Yeh pages SQL transaction aur prepared statement ke hain, kyunki JDBC unhi ko bhejta hai. MySQL connector ka page driver ke calls dikhata hai. Postgres aur SQLite apna SQL side batate hain.

1. [PostgreSQL transactions](https://www.postgresql.org/docs/current/tutorial-transactions.html)
2. [PostgreSQL PREPARE](https://www.postgresql.org/docs/current/sql-prepare.html)
3. [MySQL prepared statements](https://dev.mysql.com/doc/refman/8.4/en/sql-prepared-statements.html)
4. [MySQL Connector/J](https://dev.mysql.com/doc/connector-j/en/connector-j-usagenotes-basic.html)
5. [MySQL COMMIT](https://dev.mysql.com/doc/refman/8.4/en/commit.html)
6. [SQLite transactions](https://www.sqlite.org/lang_transaction.html)
