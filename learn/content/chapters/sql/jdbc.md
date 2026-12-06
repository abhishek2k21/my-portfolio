---
title: JDBC
slug: jdbc
section: sql
description: Java se database: DriverManager, PreparedStatement, transaction, batch, aur pool.
tags: [sql, jdbc, prepared-statement, transaction, pool]
---

## Introduction

JDBC Java ko database se bolne ka API hai. `DriverManager` ek URL se `Connection` deta hai. `Statement` SQL text bhejta hai. `PreparedStatement` `?` pe value baad mein baandhta hai, isliye glued string query ka shape nahi badal sakti. `ResultSet` row par row chalta hai. `setAutoCommit`, `commit`, aur `rollback` transaction hain.

Is chapter mein paanch sawal hain. URL aur connection ka matlab kya hai? Galat naam do rows kyun laata hai aur placeholder `0` kyun? `getInt` `0` pe `wasNull` kyun chahiye, aur rollback `100` aur `40` kyun chhodta hai? Batch aur try-with-resources kis order mein band hote hain? Pool connection reuse kaise karta hai, aur Java loop N+1 kyun hai?

Programs H2 memory database pe chalte hain. Balances `100` aur `40`, aur pool size `10`, lesson numbers hain. Yeh kisi company ki setting nahi. Query ka N+1 [Query Optimization](../query-optimization/) mein tha. Yahan wahi ginti Java loop se dikhti hai. Views [Views & Stored Procedures](../views-stored-procedures/) mein the.

## 1. DriverManager and the URL

:::company
name: Swiggy
hi: Swiggy yeh khule mein karta hai: customer khana order karta hai, restaurant accept karta hai, aur delivery partner wahi order le jaata hai. Diagram yahi dikhata hai: java se database URL khol kar connection leta hai.
en: Swiggy opens a database URL from Java and takes a connection. In public, a customer places a food order, the restaurant accepts it, and a delivery partner carries that order.
:::

:::steps
title: Open a session
subtitle: Jaise Swiggy URL se connection khole
nodes: URL | DriverManager | Connection
captions: engine | lookup | session
pill: ok | in memory
step: 1. URL | jdbc:h2:mem naam aur jagah hai | focus: 0
step: 2. Open | getConnection session deta hai | focus: 1
step: 3. Close | Try-with-resources connection band karta hai | focus: 2
:::

### 1.1 The URL names the engine

:::steps
title: The URL names the engine
subtitle: Jaise The URL names the engine ko chhote example se trace karo
nodes: DriverManager.getConnection | jdbc:h2:mem:inj | inj | try
captions: shuru | check | result | edge
pill: ok | trace
step: 1. DriverManager.getConnection | jdbc:h2:mem:inj ka matlab hai: JDBC, engine H2, database memory mein, naam inj. | focus: 0
step: 2. jdbc:h2:mem:inj | Memory database last connection band hote hi gayab ho jaati hai. | focus: 1
step: 3. inj | Isliye har program apni table usi ke andar banata hai. | focus: 2
step: 4. try | Lesson file nahi chhodta, isliye hai. | focus: 3
:::

`DriverManager.getConnection` ek string leta hai. Woh string URL hai. `jdbc:h2:mem:inj` ka matlab hai: JDBC, engine H2, database memory mein, naam `inj`. Memory database last connection band hote hi gayab ho jaati hai. Isliye har program apni table usi `try` ke andar banata hai. File URL disk pe rehti. Lesson file nahi chhodta, isliye `mem` hai.

URL password ya host bhi rakh sakta hai. Yahan host nahi hai, kyunki database is process ke andar hai. `inj`, `tx`, aur `batch` teen alag memory names hain, taaki programs ek doosre ki rows na dekhein. Yeh lesson ke naam hain. Kisi company ka host yahan nahi likha.

### 1.2 A connection is one session

`Connection` ek session hai. Usi pe statement banta hai, auto-commit badalta hai, aur commit hota hai. Do connections do sessions hain. Ek ka rollback doosre ko nahi chhedta. Program khatam hote hi connection band hona chahiye, warna pool ho to woh connection wapas nahi jaata, aur bina pool ke socket latak sakta hai.

Try-with-resources yahi band karta hai. Jo resource `try (` ke andar declare hoti hai, block khatam hote hi band hoti hai, ulta order mein. Pehle connection likho, phir statement, to statement pehle band hota hai aur connection baad mein. Wahi order safe hai: result set, statement, connection. Section 4 is order ko programs se milata hai.

## 2. Statement and PreparedStatement

:::company
name: Netflix
hi: Netflix yeh khule mein karta hai: viewer play dabata hai aur woh title stream hona shuru hota hai. Diagram yahi dikhata hai: naam ko parameter bheje, SQL text mein jod kar nahi.
en: Netflix sends a name as a parameter instead of gluing it into the SQL text. In public, a viewer presses play and that title starts streaming.
:::

:::steps
title: Bind the value
subtitle: Jaise Netflix naam ko parameter mein bheje
nodes: glued text | two names | placeholder
captions: bad | both rows | count 0
pill: bad | glued sql
step: 1. Glue | Quote SQL ka shape badal deta hai | focus: 0
step: 2. Bad read | Asha aur Rahul dono aate hain | focus: 1
step: 3. Placeholder | Poori string ek naam hai, count 0 hai | focus: 2
:::

### 2.1 The glued string changes the predicate

:::steps
title: The glued string changes the predicate
subtitle: Jaise The glued string changes the predicate ko chhote example se trace karo
nodes: Statement | badName | x' OR '1'='1 | x
captions: shuru | check | result | edge
pill: ok | trace
step: 1. Statement | SQL ko text ki tarah bhejta hai. | focus: 0
step: 2. badName | Program naam ko quotes ke beech jodta hai. | focus: 1
step: 3. x' OR '1'='1 | Jodne ke baad text yeh ban jaata hai: name equals x, phir OR '1'='1'. | focus: 2
step: 4. x | Doosra hissa hamesha true hai. | focus: 3
:::

`Statement` SQL ko text ki tarah bhejta hai. Program naam ko quotes ke beech jodta hai. Lesson ka `badName` hai `x' OR '1'='1`. Jodne ke baad text yeh ban jaata hai: name equals `x`, phir `OR '1'='1'`. Doosra hissa hamesha true hai. `WHERE` true rows rakhta hai, isliye dono students aate hain: Asha phir Rahul, `ORDER BY id` se. Yeh local H2 lesson hai, live attack nahi. Comment code mein yahi kehta hai.

`PreparedStatement` SQL mein `?` rakhta hai. `setString(1, badName)` poori string ko ek value banata hai, SQL ka hissa nahi. Engine naam dhoondhta hai jo exactly `x' OR '1'='1` ho. Aisi koi row nahi hai. `COUNT(*)` `0` hai. Value jitni bhi ajeeb ho, query ka shape nahi badalta. Isliye user input `Statement` ke string jod mein mat daalo.

### 2.2 What the program prints

Pehle line `bad` hai, phir do naam, phir `safe`, phir `0`. Table `student` mein sirf do rows hain, id `1` Asha aur id `2` Rahul. Program keyboard se nahi padhta. `badName` code mein hai. Try-with-resources connection, statement, aur result set band karta hai. Result set andar wale `try` mein hai, isliye woh pehle band hota hai.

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

## 3. ResultSet and transactions

:::company
name: IRCTC
hi: IRCTC yeh khule mein karta hai: passenger train book karta hai aur site us booking ka PNR dikhati hai. Diagram yahi dikhata hai: do balance updates ek saath commit kare ya dono rollback kare.
en: IRCTC commits two balance updates together, or roll both back. In public, a passenger books a train and the site shows that booking's PNR.
:::

:::steps
title: Roll both updates back
subtitle: Jaise IRCTC dono updates rollback kare
nodes: 100 and 40 | minus plus 30 | rollback
captions: start | uncommitted | still 100 and 40
pill: warn | not committed
step: 1. Rows first | Table commit ho chuki hoti hai | focus: 0
step: 2. Two updates | 30 ek se hat kar doosre pe jaata hai | focus: 1
step: 3. Rollback | Print 100 phir 40 hai | focus: 2
:::

### 3.1 next, getInt, and wasNull

:::steps
title: next, getInt, and wasNull
subtitle: Jaise next, getInt, and wasNull ko chhote example se trace karo
nodes: ResultSet.next() | true | false | getString(1)
captions: shuru | check | result | edge
pill: ok | trace
step: 1. ResultSet.next() | Row ho to true, khatam ho to false. | focus: 0
step: 2. true | Dono ek jaise dikhte hain. | focus: 1
step: 3. false | turant us ke baad bataata hai ki value NULL thi ya nahi. | focus: 2
step: 4. getString(1) | Is lesson ne H2 pe do rows check ki, program alag se chapter mein nahi hai. | focus: 3
:::

`ResultSet.next()` agli row pe jaata hai. Row ho to `true`, khatam ho to `false`. `getString(1)` pehla column text hai. `getInt(1)` pehla column int hai. `getInt` NULL pe bhi `0` deta hai. Stored `0` bhi `0` hai. Dono ek jaise dikhte hain. `wasNull()` turant us `get` ke baad bataata hai ki value NULL thi ya nahi.

Is lesson ne H2 pe do rows check ki, program alag se chapter mein nahi hai. Pehli row stored `0` hai: `getInt` `0` deta hai aur `wasNull` `false` hai. Doosri row NULL hai: `getInt` phir `0` hai aur `wasNull` `true` hai. Isliye `0` dekh kar mat samjho ki number zero hai. `wasNull` pucho. Warna NULL aur zero ek ho jaate hain, aur balance ya count galat padh leta hai.

### 3.2 Rollback leaves the starting balances

`JdbcTx` pehle table aur rows banata hai, jab auto-commit abhi on hai. Comment kehta hai: H2 DDL ko rollback kar sakta hai agar woh usi transaction mein ho. Isliye create aur insert alag `try` mein hain, commit ho chuke hain. Phir `setAutoCommit(false)`. Do updates hain: id `1` se `30` ghatao, id `2` pe `30` jodo. `rollback()` dono hata deta hai. Print `100` phir `40` hai, wahi shuruaat.

`commit()` isi pair pe `70` aur `70` rakhta hai. Yeh alag run pe check hua, printed program mein nahi. Printed program rollback hai, isliye output `100` aur `40` hai. Dono updates ek transaction hain. Ek ko rakhna aur doosre ko hatana yahan nahi hota. Ya dono commit, ya dono rollback. Screen ko adha transfer nahi dikhana.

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

## 4. Batch and close order

:::company
name: Uber
hi: Uber yeh khule mein karta hai: rider trip maangta hai aur paas ka driver accept karta hai. Diagram yahi dikhata hai: i dish rows ek batch mein bhej hai.
en: Uber sends many dish rows in one batch. In public, a rider requests a trip and a nearby driver accepts it.
:::

:::steps
title: Two inserts, one batch
subtitle: Jaise Uber do dishes ek batch mein bheje
nodes: addBatch | addBatch | executeBatch
captions: Dosa | Idli | length 2
pill: ok | sum 2
step: 1. First row | id 1 Dosa batch mein jaata hai | focus: 0
step: 2. Second row | id 2 Idli usi batch mein hai | focus: 1
step: 3. Execute | Array ki length 2 hai aur sum 2 hai | focus: 2
:::

### 4.1 One round trip for two inserts

![Ek round trip, loop of statements nahi](../../../assets/linkedin/n-plus-one-indexing.png)


`addBatch` statement ko list mein rakhta hai. `executeBatch` us list ko ek saath bhejta hai. Program do inserts karta hai: id `1` Dosa, id `2` Idli. `executeBatch` ek `int[]` deta hai. Lambai `2` hai, kyunki do commands the. H2 is insert pe har success ke liye `1` deta hai, isliye sum bhi `2` hai. Do lines yahi hain: pehle length, phir sum. Comment kehta hai do inserts ek batch mein travel karte hain.

Har row ka `setInt` aur `setString` batch se pehle hota hai. Values clear karke agli row bharo, phir `addBatch`. `executeUpdate` do baar alag round trip hota. Batch ek trip mein dono bhejta hai. Chhoti do rows pe farak chhota hai. Hazaar rows pe yahi pattern trips kaat-ta hai. `2` lesson ki ginti hai, kisi menu ka size nahi.

### 4.2 Close result set, then statement, then connection

Try-with-resources ulta band karta hai: jo baad mein declare hua, pehle band hota hai. Result set, statement, connection. `InjectDemo` mein result set andar ke `try` mein hai, statement bahar, connection sabse bahar. Band hote waqt pehle result set, phir statement, phir connection. `JdbcTx` ka result set statement ke `try` ke andar hai. `BatchDemo` pehle statement band karta hai, phir prepared statement, phir connection, kyunki andar wale `try` pehle khatam hote hain.

Connection pehle band karoge to baad ka `close` ek mare hue session pe jaata hai. Haath se order mat ulta karo. Try-with-resources woh order khud rakhta hai jab declaration ka order connection, phir statement, phir result set ho. Nested `try` bhi yahi karta hai: andar wala pehle band hota hai.

```java BatchDemo.java run
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;

public class BatchDemo {
    public static void main(String[] args) throws Exception {
        // two inserts travel in one batch
        try (Connection c = DriverManager.getConnection("jdbc:h2:mem:batch")) {
            try (java.sql.Statement st = c.createStatement()) {
                st.execute("CREATE TABLE dish (id INT PRIMARY KEY, name VARCHAR(20))");
            }
            try (PreparedStatement ps = c.prepareStatement("INSERT INTO dish (id, name) VALUES (?, ?)")) {
                ps.setInt(1, 1);
                ps.setString(2, "Dosa");
                ps.addBatch();
                ps.setInt(1, 2);
                ps.setString(2, "Idli");
                ps.addBatch();
                int[] n = ps.executeBatch();
                int sum = 0;
                for (int v : n) sum += v;
                System.out.println(n.length);
                System.out.println(sum);
            }
        }
    }
}
```

**Expected output**

```output
2
2
```

## 5. Pools and the N plus one loop

:::company
name: Google Maps
hi: Google Maps yeh khule mein karta hai: koi jagah search karta hai aur map route dikhata hai. Diagram yahi dikhata hai: connections pool se reuse kare aur users ek join se laaye.
en: Google Maps reuses connections from a pool and load users with one join. In public, a person searches a place and the map draws a route.
:::

:::steps
title: Borrow, then return
subtitle: Jaise Google Maps connection pool mein wapas kare
nodes: pool | borrow | close
captions: reuse | one session | back in the pool
pill: ok | lesson size
step: 1. Pool | Connection dubara banane ke bajaye reuse hota hai | focus: 0
step: 2. Cap | maximumPoolSize lesson default hai | focus: 1
step: 3. Return | close connection ko pool mein wapas karta hai | focus: 2
:::

### 5.1 HikariCP reuses connections

:::steps
title: HikariCP reuses connections
subtitle: Jaise HikariCP reuses connections ko chhote example se trace karo
nodes: maximumPoolSize | connectionTimeout | 10 | 30000
captions: shuru | check | result | edge
pill: ok | trace
step: 1. maximumPoolSize | Pool khuli connections rakhta hai aur ek ko udhaar deta hai. | focus: 0
step: 2. connectionTimeout | Har request naya TCP handshake nahi karti. | focus: 1
step: 3. 10 | HikariCP is kaam ka common library hai. | focus: 2
step: 4. 30000 | In teen programs mein uska import nahi hai. | focus: 3
:::

Pool khuli connections rakhta hai aur ek ko udhaar deta hai. Har request naya TCP handshake nahi karti. HikariCP is kaam ka common library hai. In teen programs mein uska import nahi hai. Neeche ka fence text hai, Java class nahi, isliye compile nahi hota. `maximumPoolSize` cap hai. `connectionTimeout` woh wait hai jab saari connections bahar hon. Tutorial aksar chhote fixed size se shuru hota hai, jaise `10`. Yeh `10` lesson default hai, kisi company ki pool setting nahi. `30000` milliseconds bhi lesson default hai, tees second.

Connection band karna pool ko wapas dena hai. Try-with-resources yahi karta hai. Bina `close` ke connection busy rehti hai, aur agla request wait karta hai jab tak timeout na ho. Pool size badhana slow query ko nahi theek karta. Pehle plan padho. [Query Optimization](../query-optimization/) wahi plan dikhati hai.

```text
jdbcUrl=jdbc:h2:mem:pool
maximumPoolSize=10
connectionTimeout=30000
```

### 5.2 A loop of statements versus one join

N+1 Java mein ek `for` loop hai jo har id pe `Statement.executeQuery` chalaata hai. Teen orders: pehli query orders ki, phir teen queries users ki. Kul chaar round trips. Ek `JOIN` ek statement hai, ek trip. Picture kai chhoti queries ko ek indexed lookup ke saamne rakhti hai. Yeh wahi lesson ginti hai jo optimization chapter ne `4` aur `1` se dikhayi. Kisi company ka feed count nahi.

![Many small queries beside one indexed lookup](../../../assets/linkedin/n-plus-one-indexing.png)

Loop ka shape text hai, compiled program nahi. Har line alag `executeQuery` hai. Join ek SQL hai. Placeholder ho to `PreparedStatement` use karo, glued id nahi. Do orders ka user same ho to bhi yeh loop teen baar poochhta hai.

```text
Statement per id:
SELECT name FROM usr WHERE id = 10
SELECT name FROM usr WHERE id = 11
SELECT name FROM usr WHERE id = 12

One join:
SELECT o.id, u.name FROM ord o JOIN usr u ON u.id = o.user_id
```

> Yaad rakho: glued naam do rows laata hai, placeholder `0`. Rollback `100` aur `40` chhodta hai. Batch `2` aur `2` print karta hai. `getInt` ke `0` pe `wasNull` pucho. Pool wali `10` lesson default hai. Loop chaar trips hai, join ek.

## Summary

- **1. DriverManager and the URL.** `DriverManager.getConnection` ek string leta hai.
- **2. Statement and PreparedStatement.** `Statement` SQL ko text ki tarah bhejta hai.
- **3. ResultSet and transactions.** `ResultSet.next()` agli row pe jaata hai.
- **4. Batch and close order.** ![Ek round trip, loop of statements nahi](../../../assets/linkedin/n-plus-one-indexing.png)
- **5. Pools and the N plus one loop.** Pool khuli connections rakhta hai aur ek ko udhaar deta hai.
- glued naam do rows laata hai, placeholder `0`. Rollback `100` aur `40` chhodta hai. Batch `2` aur `2` print karta hai. `getInt` ke `0` pe `wasNull` pucho. Pool wali `10` lesson default hai. Loop chaar trips hai, join ek.
## Practice Questions

1. `jdbc:h2:mem:inj` mein `mem` ka matlab kya hai, aur table program ke andar kyun banti hai?

:::answer
**Jawab:** `mem` ka matlab hai database is process ki RAM mein hai, disk pe file nahi. Table program ke andar isliye banti hai kyunki connection band hote hi woh memory mit jaati hai aur agli run ko purani table nahi milti.

1. URL `jdbc:h2:mem:inj` teen tukde batata hai. `jdbc` protocol hai. `h2` engine hai. `mem:inj` memory database hai jiska naam `inj` hai.
2. File URL disk pe rehti hai. `mem` nahi rehti. Aakhri connection band hote hi H2 us memory ko hata deta hai.
3. Isliye `CREATE TABLE` usi `try` ke andar hai jo connection kholta hai. Program khud rows banata hai, kisi purani file se nahi padhta.
4. `inj`, `tx`, aur `batch` alag memory names hain. Ek ka table doosre connection ko nahi dikhta. Primary key baad ki table mein row pehchanti hai. Primary key woh column hai jo ek row ko alag rakhta hai.

**Edges:** URL galat ho to connection khulta hi nahi, table banne ka sawal nahi. Doosri baar wahi `mem:inj` tabhi purani rows dikhata hai jab pehla connection abhi khula ho. Khali program jo sirf URL khole, bina `CREATE` ke, usme koi table nahi. `DB_CLOSE_DELAY=-1` memory ko zyada der rok sakta hai. Is sawal wale URL mein woh delay nahi hai.
:::

2. Glued `badName` Asha aur Rahul kyun laata hai, aur `PreparedStatement` count `0` kyun hai?

:::answer
**Jawab:** Glued `badName` Asha aur Rahul dono laata hai, kyunki quote SQL ko tod kar `OR '1'='1'` jod deta hai. `PreparedStatement` count `0` hai, kyunki poori string ek naam hai aur aisa naam kisi row pe nahi.

1. Table mein do students hain, id `1` Asha aur id `2` Rahul. `badName` text hai `x' OR '1'='1`.
2. String jodne ke baad query ka shape yeh ban jaata hai: name `x` ke barabar ho, ya `'1'='1'`. Doosra hissa hamesha true hai. `WHERE` true rows rakhta hai, isliye `ORDER BY id` pehle Asha phir Rahul chhapta hai.
3. `PreparedStatement` SQL mein `?` rakhta hai. `setString` value ko SQL ka hissa nahi banata. Engine woh naam dhoondhta hai jo exactly `x' OR '1'='1` ho.
4. Aisi koi row nahi. `COUNT(*)` `0` hai. Quote ab command nahi, naam ka character hai.

```java JdbcAnsGlue.java run
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.Statement;

public class JdbcAnsGlue {
    public static void main(String[] args) throws Exception {
        // The quote in the glued name changes the SQL. The placeholder keeps one value.
        try (Connection c = DriverManager.getConnection("jdbc:h2:mem:JdbcAnsGlue");
             Statement st = c.createStatement()) {
            st.execute("CREATE TABLE student (id INT PRIMARY KEY, name VARCHAR(40))");
            try (PreparedStatement ins = c.prepareStatement(
                    "INSERT INTO student (id, name) VALUES (?, ?)")) {
                ins.setInt(1, 1);
                ins.setString(2, "Asha");
                ins.executeUpdate();
                ins.setInt(1, 2);
                ins.setString(2, "Rahul");
                ins.executeUpdate();
            }
            String badName = "x' OR '1'='1";
            System.out.println("bad");
            try (ResultSet rs = st.executeQuery(
                    "SELECT name FROM student WHERE name = '" + badName + "' ORDER BY id")) {
                while (rs.next()) {
                    System.out.println(rs.getString(1));
                }
            }
            System.out.println("safe");
            try (PreparedStatement ps = c.prepareStatement(
                    "SELECT COUNT(*) FROM student WHERE name = ?")) {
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

**Edges:** Khali student table pe glued query koi naam nahi chhapti, phir bhi `OR` wala hissa dangerous rehta hai agar baad mein rows aa jaayein. Naam exactly `x' OR '1'='1` store ho to prepared count `1` ho jaata hai. Do students ka naam same ho to glued list do barabar lines deti hai. NULL naam `=` se match nahi hota.
:::

3. `getInt` `0` de to `wasNull` kyun chahiye? Stored zero aur NULL ka farak kya hai?

:::answer
**Jawab:** `getInt` stored zero aur NULL dono pe `0` deta hai. `wasNull` zero pe `false` hai aur NULL pe `true` hai, isliye `0` dekh kar number aur unknown ko alag pehchano.

1. Pehli row amount `0` store karti hai. Yeh jaani hui sankhya hai. `getInt` `0` deta hai. Turant baad `wasNull` `false` hai.
2. Doosri row amount NULL store karti hai. NULL ka matlab hai value unknown hai, zero nahi. `getInt` phir bhi `0` deta hai, kyunki Java int mein NULL nahi hota.
3. `wasNull` usi `get` ke baad pucho. Doosri line `true` hai. Bina is call ke dono rows ek jaisi lagti hain.
4. `PreparedStatement` amount ko `setInt` ya `setNull` se bhejta hai. NULL ko `setInt(0)` se mat bhejo, warna unknown zero ban jaata hai.

```java JdbcAnsNull.java run
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.Statement;
import java.sql.Types;

public class JdbcAnsNull {
    public static void main(String[] args) throws Exception {
        // getInt prints 0 for a stored zero and for NULL. wasNull tells them apart.
        try (Connection c = DriverManager.getConnection("jdbc:h2:mem:JdbcAnsNull");
             Statement st = c.createStatement()) {
            st.execute("CREATE TABLE pay (id INT PRIMARY KEY, amount INT)");
            try (PreparedStatement ins = c.prepareStatement(
                    "INSERT INTO pay (id, amount) VALUES (?, ?)")) {
                ins.setInt(1, 1);
                ins.setInt(2, 0);
                ins.executeUpdate();
                ins.setInt(1, 2);
                ins.setNull(2, Types.INTEGER);
                ins.executeUpdate();
            }
            try (PreparedStatement ps = c.prepareStatement(
                    "SELECT amount FROM pay ORDER BY id");
                 ResultSet rs = ps.executeQuery()) {
                while (rs.next()) {
                    int value = rs.getInt(1);
                    System.out.println(value + "|" + rs.wasNull());
                }
            }
        }
    }
}
```

**Expected output**

```output
0|false
0|true
```

**Edges:** Khali table pe loop ek baar bhi nahi chalta, koi `0` nahi chhapta. `getString` NULL pe Java `null` deta hai, `wasNull` phir bhi `true` hai. `wasNull` ko `get` se pehle bulaoge to pichhli value ka jawab milta hai, is row ka nahi. Do stored zeros dono `false` dete hain.
:::

4. `JdbcTx` create ko updates se pehle kyun karta hai, aur rollback ke baad balances kya hain? `commit` isi pair pe kya rakhta?

:::answer
**Jawab:** Create updates se pehle isliye hai kyunki H2 usi transaction ki DDL ko rollback kar sakta hai. Rollback ke baad balances `100` aur `40` hain. Commit isi pair ko `70` aur `70` rakhta, jo open print mein dikhte hain.

1. Pehla `try` table aur rows banata hai jab auto-commit on hai. `100` aur `40` commit ho chuke hain. Primary key `id` hai. Primary key woh column hai jo row ko pehchanta hai.
2. Phir `setAutoCommit(false)`. Do `PreparedStatement` updates hain: id `1` se `30` ghatao, id `2` pe `30` jodo. Abhi commit nahi hua.
3. Open read `70` aur `70` dikhati hai. Yahi woh pair hai jo `commit()` rakh leta. Printed program commit nahi karta.
4. `rollback()` dono updates hata deta hai. Rolled read phir `100` aur `40` hai. Aadha transfer nahi bachta. Ya dono likhai, ya dono wapas.

```java JdbcAnsRoll.java run
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.Statement;

public class JdbcAnsRoll {
    public static void main(String[] args) throws Exception {
        // Create first, then show 70 and 70, then roll both updates back to 100 and 40.
        try (Connection c = DriverManager.getConnection("jdbc:h2:mem:JdbcAnsRoll")) {
            try (Statement st = c.createStatement()) {
                st.execute("CREATE TABLE acc (id INT PRIMARY KEY, bal INT)");
                st.execute("INSERT INTO acc VALUES (1,100),(2,40)");
            }
            c.setAutoCommit(false);
            try (PreparedStatement down = c.prepareStatement(
                    "UPDATE acc SET bal = bal - ? WHERE id = ?");
                 PreparedStatement up = c.prepareStatement(
                    "UPDATE acc SET bal = bal + ? WHERE id = ?")) {
                down.setInt(1, 30);
                down.setInt(2, 1);
                down.executeUpdate();
                up.setInt(1, 30);
                up.setInt(2, 2);
                up.executeUpdate();
                System.out.println("open");
                try (PreparedStatement read = c.prepareStatement(
                        "SELECT bal FROM acc ORDER BY id");
                     ResultSet rs = read.executeQuery()) {
                    while (rs.next()) {
                        System.out.println(rs.getInt(1));
                    }
                }
                c.rollback();
                System.out.println("rolled");
                try (PreparedStatement read = c.prepareStatement(
                        "SELECT bal FROM acc ORDER BY id");
                     ResultSet rs = read.executeQuery()) {
                    while (rs.next()) {
                        System.out.println(rs.getInt(1));
                    }
                }
            }
        }
    }
}
```

**Expected output**

```output
open
70
70
rolled
100
40
```

**Edges:** Khali `acc` pe updates `0` rows chhedti hain aur read kuch nahi chhapta. `WHERE id = 99` ek update ko chup chap chhod deta hai, doosra chal sakta hai, isliye pair toot sakta hai. Connection band bina commit ya rollback ke, engine uncommitted kaam hata deta hai. Doosra connection in `70` ko tab tak nahi dekhta jab tak pehla commit na kare, default isolation pe.
:::

5. `executeBatch` ki array length `2` aur sum `2` kyun hai? Try-with-resources kis order mein band karta hai?

:::answer
**Jawab:** `executeBatch` ki array length `2` hai aur sum `2` hai, kyunki do inserts hain aur har success `1` deta hai. Try-with-resources ulta band karta hai: baad mein declare hui cheez pehle band hoti hai, yaani result set, phir statement, phir connection.

1. Do rows batch mein jaati hain. Pehle id `1` Dosa, phir id `2` Idli. `addBatch` unhe list mein rakhta hai. `executeBatch` list ek saath bhejta hai.
2. Wapas aayi array ki lambai commands ki lambai hai. Do commands, length `2`. H2 har insert pe `1` deta hai. `1 + 1 = 2`, yahi sum hai.
3. Try-with-resources un resources ko band karta hai jo `try (` mein declare hon. Order ulta hai. Andar wala `try` bahar wale se pehle khatam hota hai.
4. Is program mein prepared statement connection ke andar declare hai. Band hote waqt pehle prepared statement, phir connection. Result set ho to woh statement se pehle band hota hai, kyunki woh sabse andar hota hai.

```java JdbcAnsBatch.java run
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.Statement;

public class JdbcAnsBatch {
    public static void main(String[] args) throws Exception {
        // Two inserts travel in one batch. Close runs from the inner try outward.
        try (Connection c = DriverManager.getConnection("jdbc:h2:mem:JdbcAnsBatch")) {
            try (Statement st = c.createStatement()) {
                st.execute("CREATE TABLE dish (id INT PRIMARY KEY, name VARCHAR(20))");
            }
            try (PreparedStatement ps = c.prepareStatement(
                    "INSERT INTO dish (id, name) VALUES (?, ?)")) {
                ps.setInt(1, 1);
                ps.setString(2, "Dosa");
                ps.addBatch();
                ps.setInt(1, 2);
                ps.setString(2, "Idli");
                ps.addBatch();
                int[] counts = ps.executeBatch();
                int sum = 0;
                for (int value : counts) {
                    sum += value;
                }
                System.out.println(counts.length);
                System.out.println(sum);
            }
        }
    }
}
```

**Expected output**

```output
2
2
```

**Edges:** Khali batch, bina `addBatch` ke, length `0` aur sum `0` deta hai. Ek insert constraint se fail ho to poora batch exception pe ruk sakta hai, aadhi array ke saath shant result nahi. Doosri baar wahi primary key bhejoge to duplicate key batch ko fail karti hai. `executeUpdate` do baar do trips hain. Batch ek trip hai.
:::

6. Pool connection reuse kaise karta hai, `10` kiska number hai, aur teen orders ka loop kitni trips hai?

:::answer
**Jawab:** Pool ek khuli connection ko dobara udhaar deta hai, har request pe naya handshake nahi. `10` lesson ka `maximumPoolSize` hai, kisi company ki setting nahi. Teen orders ka naive loop `4` trips hai, ek join `1` trip hai.

1. Pool kuch connections pehle se khol kar rakhta hai. Request ek leti hai. `close` use todta nahi, wapas pool mein rakh deta hai. Bina `close` ke woh connection busy rehti hai.
2. `maximumPoolSize=10` ka matlab hai ek waqt pe zyada se zyada das connections bahar ho sakti hain. `10` is lesson ki chhoti default hai. `connectionTimeout=30000` tees second ka wait hai, milliseconds mein.
3. N+1 loop pehle orders ki ek query chalata hai, phir har order ke user ki alag query. Teen orders, teen extra queries. Kul `1 + 3 = 4`.
4. Ek `JOIN` wahi naam ek statement mein laata hai. Join ka matlab hai do tables ki rows ko condition pe jodna. Trip ek hai. Do orders ka user same ho to bhi naive loop har order pe alag poochhta hai. Woh Asha ko yaad nahi rakhta.

**Edges:** Pool size `1` pe doosri request pehli ke `close` tak wait karti hai. Size badhaane se dheemi query tez nahi hoti. Zero orders pe loop sirf ek list query hai, extra trip nahi. Khali user table pe join koi naam nahi deta, trip phir bhi ek hai. Teen orders mein se do ka user missing ho to loop phir bhi teen lookups bhejta hai.
:::

## Assignment

`SafeTrace.java` likho. Database mat kholo aur keyboard se mat padho. Pehle InjectDemo ki lines print karo: `bad`, `Asha`, `Rahul`, `safe`, `0`. Phir rollback balances `100` aur `40`. Phir batch ki do lines `2` aur `2`. Public class aur file ka naam same rakho. Yeh lesson ka trace hai, kisi live query ka client nahi. `10` pool size is file mein mat likho.

```text
bad
Asha
Rahul
safe
0
100
40
2
2
```

## Q&A

:::qa
DriverManager, URL, aur Connection alag kaam kyun hain?
---
URL engine aur database ka naam hai. `jdbc:h2:mem:inj` H2 ko memory database `inj` batata hai. `DriverManager.getConnection` us URL se session kholta hai. `Connection` us session ka handle hai. Statement isi handle pe banta hai.

Memory database connection band hote hi jaati hai, isliye program table usi `try` mein banata hai. Do URLs do databases hain. `inj`, `tx`, aur `batch` isliye alag hain taaki ek program ki rows doosre mein na dikhen. Yeh lesson names hain, kisi host ka address nahi.
:::

:::qa
Glued string do naam kyun laati hai aur placeholder zero kyun?
---
`badName` ke andar quote hai. `Statement` use SQL text mein jodta hai, isliye predicate `name = 'x' OR '1'='1'` ban jaata hai. Doosra hissa true hai, dono rows aati hain, Asha phir Rahul. Yeh local lesson hai. Live system pe yahi jod mat chhodna.

`PreparedStatement` `?` rakhta hai aur `setString` poori string ko ek value banata hai. Koi student is naam se nahi hai, isliye `COUNT(*)` `0` hai. Shape SQL ka fixed rehta hai. User input isi tarah bhejo, string jod se nahi.
:::

:::qa
wasNull ke bina getInt zero galat kyun hai?
---
`getInt` NULL ko `0` bana kar deta hai. Stored zero bhi `0` hai. Dono print ek jaise hain. `wasNull()` usi get ke baad true hota hai jab value NULL thi. Is lesson ki H2 check mein pehli row `0 false` thi aur doosri `0 true`.

Bina `wasNull` ke NULL balance zero dikhega. Transfer aur count dono galat ho sakte hain. `getString` NULL pe null reference deta hai, jo alag dikhta hai. `getInt` chhupa leta hai. Isliye int column pe `wasNull` pucho jab zero valid ho.
:::

:::qa
Rollback ke baad 100 aur 40 kyun rehte hain?
---
Create aur insert auto-commit on rehte hue ho chuke hain. H2 DDL ko rollback kar sakta hai agar woh usi transaction mein ho, isliye woh kaam pehle khatam hai. Phir do updates ek transaction mein hain: `30` ek account se doosre pe. `rollback()` dono updates hata deta hai. Shuruaat `100` aur `40` rehti hai.

`commit()` isi pair ko `70` aur `70` rakhta. Woh printed program nahi hai. Printed program rollback hai. Adha transfer nahi bachta. Ya dono updates rehte hain, ya dono nahi.
:::

:::qa
Try-with-resources close order kya hai?
---
Band hona ulta hai declaration ke. Result set pehle, phir statement, phir connection. Andar wala `try` pehle khatam hota hai, isliye `InjectDemo` ka result set statement se pehle band hota hai. Connection sabse baad mein. Connection pehle band karoge to baaki close ek band session pe jaayenge.

Batch mein bhi yahi hai. Table wala statement apne `try` ke end pe band hota hai. Prepared statement apne `try` ke end pe. Connection bahar wale `try` ke end pe. Pool ho to yahi `close` connection wapas pool mein karta hai. Bina close ke woh udhaar pe atki rehti hai.
:::

:::qa
Pool size 10 aur N+1 loop ka rishta kya hai?
---
`maximumPoolSize=10` is chapter ka lesson default hai. Yeh kisi company ki pool setting nahi. `connectionTimeout=30000` bhi lesson default hai. Pool connection reuse karta hai. `close` use wapas karta hai. Size badhaane se slow SQL tez nahi hoti. Plan alag se padho.

Teen orders ka loop `1 + 3` trips hai, matlab `4`. Ek join `1` trip hai. Picture wahi dikhati hai. Loop har id pe alag `executeQuery` hai, chahe user repeat ho. Join ek statement hai. Placeholder us join ya us lookup pe `PreparedStatement` se bhejo.
:::
