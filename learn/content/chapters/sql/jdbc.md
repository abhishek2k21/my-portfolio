---
title: "JDBC"
slug: jdbc
section: sql
description: "JDBC woh Java library hai jo SQL database ko bhejti hai. Prepared statement quote ko value maanti hai."
tags: ["sql","jdbc","prepared-statement"]
code: java
---

## Why it matters

Java program table ko khud nahi padhti. Woh SQL likhti hai aur database se jawab leti hai. Bina JDBC ke aap string jod kar driver ko bhejte ho, aur ek quote poori query ka matlab badal deta hai. Asli job mein login, search, aur fee update isi call se jaate hain. Interviewer poochta hai ki `?` quote ko SQL text se alag kyun rakhta hai, aur rollback 100 aur 40 kyun wapas laata hai.

## Definition

JDBC woh Java library hai jo SQL database ko bhejti hai. Aap Java mein rehte ho. Database SQL mein rehta hai. JDBC beech ka pul hai. Char objects yaad rakho. Connection database se baat kholta hai. Statement ek SQL string bhejta hai. PreparedStatement `?` wali query bhejta hai, aur value alag se baandhta hai. ResultSet rows wapas laata hai.

Connection URL se banta hai. Is chapter ka URL H2 memory database hai, `jdbc:h2:mem:...`. Process band hote hi woh database jaata hai. MySQL ka URL `jdbc:mysql://host/db` jaisa hota hai. Driver class `com.mysql.cj.jdbc.Driver` hai. Postgres ka URL `jdbc:postgresql://host/db` jaisa hota hai. Driver class `org.postgresql.Driver` hai. PreparedStatement ke calls ki shape wahi rehti hai. Badalta hai jar aur URL. `setString` aur `executeQuery` dono engines pe same dikhte hain.

`?` placeholder hai. Number 1 se shuru hota hai, 0 se nahi. `setString(1, name)` pehli jagah pe value rakhta hai. Driver value ko SQL text mein quote karke nahi jodta. Woh value ko alag packet mein bhejta hai. Database use data maanta hai, command nahi.

Buri query string jodti hai. Naam hai `x' OR '1'='1`. SQL ban jaata hai `WHERE name = 'x' OR '1'='1'`. Pehla quote band ho jaata hai. `OR '1'='1'` hamesha sach hai. Isliye Asha aur Rahul dono wapas aate hain. Prepared statement wahi naam value ki tarah bhejti hai. Koi student us poore naam se nahi hai. COUNT 0 hai.

Auto-commit Java mein default on hota hai. Har statement apna chhota group hota hai. `setAutoCommit(false)` ek lamba group kholta hai. Do UPDATE us group mein hain. `rollback()` dono hata deta hai. Print 100 phir 40 hai. `commit()` group ko rakhta. Is program mein commit nahi hai, rollback hai.

H2 DDL ko usi transaction mein roll back kar sakta hai. Isliye CREATE aur INSERT pehle chalte hain, jab auto-commit abhi on hai. Phir auto-commit band hota hai, aur sirf UPDATE group mein aate hain. Comment program mein yahi kehta hai.

ResultSet pe `next()` agali row pe le jaata hai. `getString` aur `getInt` column padhte hain. Column number 1 se shuru hota hai. try-with-resources connection aur statement band karta hai, method ke end pe. Khula connection pool baad mein chhota pad jaata hai. Is lesson mein pool nahi hai. Ek connection kaafi hai.

SQLException checked exception hai. Is code mein `throws Exception` hai, isliye main use pakadta nahi. Asli app use pakadti hai aur user ko SQL text nahi dikhati. Galat URL, galat password, aur band database teeno SQLException de sakte hain. Message padho. Query ko andha dobara mat chalao.

MySQL aur Postgres is Java shape pe agree karte hain. Woh identifier case, LIKE, aur default isolation pe alag hain, jaise pehle chapters mein tha. JDBC un farak ko chhupata nahi. Woh sirf SQL ko safar karata hai. SQL galat ho to driver error laata hai. SQL sahi ho to rows aati hain.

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
