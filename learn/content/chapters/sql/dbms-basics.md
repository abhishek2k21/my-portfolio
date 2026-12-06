---
title: DBMS Basics
slug: dbms-basics
section: sql
description: Database, table, row, column, NULL, aur DBMS file se behtar kyun hai.
tags: [sql, dbms, null, schema]
---

## Introduction

Database ek jagah rakha hua data hai. DBMS (database management system) woh software hai jo us data ko likhta hai, padhta hai, aur uski hifazat karta hai. RDBMS (relational DBMS) data ko tables mein rakhta hai. Is course ka SQL (Structured Query Language) usi table wale duniya ki bhasha hai. SQL declarative hai: aap batate ho kya chahiye, engine decide karti hai kaise nikalna hai.

Is chapter mein paanch sawal hain. Database aur DBMS alag cheezein kyun hain? Table, row, aur column ka matlab kya hai? Ek shared file ledger kyun toot jaati hai? NULL zero ya khaali string kyun nahi hai? DDL, DML, DCL, aur TCL kaun sa kaam karte hain?

Neeche ki SQL scripts SQLite pe chalti hain. `node learn/build.mjs` unke output ko inhi boxes se milata hai. Numbers lesson ke hain. Yeh kisi company ka private chart nahi hai. Agle chapter [SQL CRUD](../sql-crud/) mein insert, update, aur delete gehraai se aayenge. Keys [Keys & Constraints](../keys-constraints/) mein hain. NULL ka bada jhaar filtering aur aggregation mein phir khulega.

## 1. Database and DBMS

:::company
name: Swiggy
hi: Swiggy yeh khule mein karta hai: customer khana order karta hai, restaurant accept karta hai, aur delivery partner wahi order le jaata hai. Diagram yahi dikhata hai: train code se ek row dhoondh hai, kyunki data ek DBMS ke table mein pada hai.
en: Swiggy looks up a train code because the data sits in a DBMS table. In public, a customer places a food order, the restaurant accepts it, and a delivery partner carries that order.
:::

:::steps
title: Ask, do not loop
subtitle: Jaise Swiggy se train code poochho, file khud mat ghumao
nodes: You | SQL | DBMS | Row
captions: question | language | engine | answer
pill: ok | one row
step: 1. Sawal | Code 12301 chahiye | focus: 0
step: 2. SQL | SELECT woh sawal likhta hai | focus: 1
step: 3. DBMS | Engine row laata hai | focus: 2
step: 4. Row | "Ask, do not loop" mein Row aakhri stop hai, DBMS ke baad. Neeche likha "answer" batata hai ki is stop pe kya dekhna hai: Row ka matlab yahan answer hai. | focus: 3
:::

### 1.1 Three words people mix up

:::steps
title: Three words people mix up
subtitle: Jaise Three words people mix up ko chhote example se trace karo
nodes: 12301 | Howrah Rajdhani | Three | words
captions: shuru | check | result | edge
pill: ok | trace
step: 1. 12301 | Database un facts ka rakha hua set hai. | focus: 0
step: 2. Howrah Rajdhani | DBMS woh program hai jo database ko sambhalta hai. | focus: 1
step: 3. Three | SQLite, MySQL, aur PostgreSQL teen DBMS hain. | focus: 2
step: 4. words | Unke andar jo file ya disk block pada hai, woh database hai. | focus: 3
:::

Data facts hain. `12301` aur `Howrah Rajdhani` data hain. Database un facts ka rakha hua set hai. DBMS woh program hai jo database ko sambhalta hai. SQLite, MySQL, aur PostgreSQL teen DBMS hain. Unke andar jo file ya disk block pada hai, woh database hai. Dono ko ek naam mat do.

Aap jab query likhte ho, aap DBMS se baat karte ho. DBMS disk padhta hai, lock lagata hai, aur rows lautata hai. Application (Java, website) ek client hai. DBMS server hai, chahe woh aapki machine pe hi kyun na chal raha ho. SQLite ek file ke andar chalta hai, phir bhi woh DBMS hai: rules uske code mein hain, aapki notebook mein nahi.

RDBMS ka matlab hai data tables mein hai aur tables keys se judte hain. MongoDB document rakhta hai. Redis key-value rakhta hai. Woh dono baad ke chapters hain. Is chapter ka model relational hai: row aur column.

### 1.2 Schema and the rows of today

Schema shape hai. Instance woh rows hain jo aaj table mein hain. Shape dheere badalti hai. Rows har order pe badal sakti hain. Degree column count hai. Cardinality row count hai. Do trains aur teen columns ka matlab hai degree 3, cardinality 2.

Metadata data ke baare mein data hai. Table ka naam, column ka type, aur primary key DBMS ke catalog mein rehte hain. Aap sirf trains nahi rakhte. Aap yeh bhi rakhte ho ki train table maujood hai. Bina catalog ke engine ko pata hi nahi hota ki `seats` number hai ya text.

```sql
CREATE TABLE train (
  code TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  seats INT
);
INSERT INTO train (code, name, seats) VALUES ('12301', 'Howrah Rajdhani', 512);
INSERT INTO train (code, name, seats) VALUES ('12951', 'Mumbai Rajdhani', NULL);
SELECT code, name, seats FROM train ORDER BY code;
```

**Expected output**

```output
code|name|seats
12301|Howrah Rajdhani|512
12951|Mumbai Rajdhani|NULL
```

`PRIMARY KEY` ka matlab hai `code` har row pe alag hai aur khaali nahi ho sakta. `NOT NULL` ka matlab hai `name` likhna zaroori hai. `seats` pe yeh rule nahi hai, isliye doosri row mein NULL ja sakta hai. `ORDER BY code` rows ko code ke hisaab se lagata hai, taaki output har baar same rahe. Bina order ke engine rows ko kisi bhi order mein de sakti hai. Us order pe bharosa mat karo.

Domain ek column ki allowed values hai. `seats` ka domain integers hai, lekin NULL bhi allowed hai jab tak aap mana na karo. `512` ek value hai. NULL value ki kami hai: seats pata nahi. Yeh baad mein alag section hai.

```java TrainRows.java run
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.Statement;

public class TrainRows {
    static Connection open() throws Exception {
        return DriverManager.getConnection("jdbc:h2:mem:TrainRows;DB_CLOSE_DELAY=-1", "sa", "");
    }
    static String cell(ResultSet rs, int i) throws Exception {
        String value = rs.getString(i);
        return rs.wasNull() ? "NULL" : value;
    }

    public static void main(String[] args) throws Exception {
        // same two rows as the SQL result, read back from H2
        try (Connection c = open(); Statement st = c.createStatement()) {
            st.execute("CREATE TABLE train (code VARCHAR(10) PRIMARY KEY, name VARCHAR(40), seats INT)");
            try (PreparedStatement ps = c.prepareStatement("INSERT INTO train (code, name, seats) VALUES (?, ?, ?)")) {
                ps.setString(1, "12301"); ps.setString(2, "Howrah Rajdhani"); ps.setInt(3, 512); ps.executeUpdate();
                ps.setString(1, "12951"); ps.setString(2, "Mumbai Rajdhani"); ps.setNull(3, java.sql.Types.INTEGER); ps.executeUpdate();
            }
            System.out.println("code|name|seats");
            try (PreparedStatement ps = c.prepareStatement("SELECT code, name, seats FROM train ORDER BY code");
                 ResultSet rs = ps.executeQuery()) {
                while (rs.next()) System.out.println(rs.getString(1) + "|" + rs.getString(2) + "|" + cell(rs, 3));
            }
        }
    }

}
```

**Expected output**

```output
code|name|seats
12301|Howrah Rajdhani|512
12951|Mumbai Rajdhani|NULL
```

Java program H2 se wahi do rows padhta hai. Baad ka JDBC chapter connection ko aur kholega. Yahan maksad yeh hai ki row ek record hai: code, name, seats ek saath.

## 2. Tables, rows, and columns

:::company
name: Netflix
hi: Netflix yeh khule mein karta hai: viewer play dabata hai aur woh title stream hona shuru hota hai. Diagram yahi dikhata hai: ek order ko ek row maanta hai aur restaurant id ko ek column.
en: Netflix treats one order as one row and the restaurant id as one column. In public, a viewer presses play and that title starts streaming.
:::

:::steps
title: One order, one row
subtitle: Jaise Netflix ek order ko ek row mein rakhe
nodes: Row | code | name | seats
captions: record | key | text | number
pill: ok | degree 3
step: 1. Row | Ek train ka poora record | focus: 0
step: 2. Column | Har fact ka apna slot | focus: 1
step: 3. Cell | Ek row aur ek column ka cross | focus: 2
step: 4. seats | "One order, one row" mein seats aakhri stop hai, name ke baad. Neeche likha "number" batata hai ki is stop pe kya dekhna hai: seats ka matlab yahan number hai. | focus: 3
:::

### 2.1 Words for the same idea

:::steps
title: Words for the same idea
subtitle: Jaise Words for the same idea ko chhote example se trace karo
nodes: 12301 | SELECT | SELECT name, code | SELECT *
captions: shuru | check | result | edge
pill: ok | trace
step: 1. 12301 | Table ko relation bhi kehte hain. | focus: 0
step: 2. SELECT | Row ko tuple ya record kehte hain. | focus: 1
step: 3. SELECT name, code | Column ko attribute ya field kehte hain. | focus: 2
step: 4. SELECT * | Cell ek row aur ek column ka meeting point hai. | focus: 3
:::

Table ko relation bhi kehte hain. Row ko tuple ya record kehte hain. Column ko attribute ya field kehte hain. Cell ek row aur ek column ka meeting point hai. Interview mein yeh chaar naam ghoomte hain. Matlab ek hi hai.

Ek row ek cheez ka poora record hai. Train `12301` ki row mein uska naam aur seats saath hain. Aap naam ko alag file mein aur seats ko alag file mein rakhoge to judna aapke code pe aa jayega. Table woh judav pehle se rakhta hai.

Column ka order aapke `SELECT` pe depend karta hai. `SELECT name, code` naam pehle dikhata hai. Table ke andar physical order aapki zimmedari nahi. `SELECT *` saare columns laata hai, lekin production mein usse bachna behtar hai, kyunki kal koi naya column aa gaya to aapka program toot sakta hai. Woh baat query optimization chapter mein phir aayegi.

### 2.2 One-to-many, without a join yet

Do tables ka rishta teen tarah ka hota hai. One-to-one: ek aadmi ka ek passport. One-to-many: ek restaurant ke kai orders. Many-to-many: ek student kai courses, ek course ke kai students. Many-to-many ko aksar beech ki table chahiye. Woh join aur keys ke chapters ka kaam hai. Yahan sirf itna yaad rakho: ek cell mein kai values thonpna (jaise `Rahul, Neha` ek hi column mein) relation ko ganda karta hai. Usse first normal form mana karta hai. Normalization chapter us aadat ko todna sikhata hai.

Header row data nahi hai. `code|name|seats` naam hain. Unke neeche ki lines data hain. Log kabhi heading ko pehli row samajh lete hain aur use count kar lete hain. `COUNT(*)` heading nahi ginnta. Woh data rows ginnta hai. Is table mein count 2 hoga, 3 nahi.

> Yaad rakho: schema shape hai, instance rows hain. Degree columns hain. Cardinality rows hain. Header row cardinality mein nahi aati.

## 3. Why a file ledger breaks

:::company
name: IRCTC
hi: IRCTC yeh khule mein karta hai: passenger train book karta hai aur site us booking ka PNR dikhati hai. Diagram yahi dikhata hai: ek balance ko do logon se ek saath likhwane se rok hai.
en: IRCTC stops two writers from changing one balance at the same time. In public, a passenger books a train and the site shows that booking's PNR.
:::

:::steps
title: Two clerks, one notebook
subtitle: Jaise IRCTC ek balance ko do likhai se bachaye
nodes: Clerk A | File | Clerk B
captions: writes 70 | torn page | writes 90
pill: bad | lost write
step: 1. Dono padhte hain | Dono ko balance 100 dikhta hai | focus: 0
step: 2. Dono likhte hain | Aakhri likhai jeet ti hai | focus: 1
step: 3. DBMS | Transaction ek likhai ko poora ya rollback karta hai | focus: 2
:::

### 3.1 What a notebook cannot promise

:::steps
title: What a notebook cannot promise
subtitle: Jaise What a notebook cannot promise ko chhote example se trace karo
nodes: 100 | 30 | 70 | 10
captions: shuru | check | result | edge
pill: ok | trace
step: 1. 100 | Do clerks ek hi file kholte hain. | focus: 0
step: 2. 30 | Pehla kaat ke likhta hai. | focus: 1
step: 3. 70 | Doosra purane se kaat ke likhta hai. | focus: 2
step: 4. 10 | Isse lost update kehte hain. | focus: 3
:::

Socho balance `100` hai. Do clerks ek hi file kholte hain. Dono `100` padhte hain. Pehla `30` kaat ke `70` likhta hai. Doosra purane `100` se `10` kaat ke `90` likhta hai. File mein `90` bachega. Pehli katoti gayab hai. Isse lost update kehte hain. Transactions chapter ise lock aur ACID se pakdega. Yahan masla yeh hai ki file ko pata hi nahi ki do likhai ek dusre ko kaat rahi hain.

File yeh bhi nahi keh sakti ki `code` do baar repeat na ho. Aap khud check likhte ho. Check bhool gaye to do rows ek hi train code rakh leti hain. Primary key woh check database ke andar rakhta hai. Galat insert fail hota hai, chup chaap dohra nahi banta.

Beech mein bijli gayi to file ka aakhri line aadha ho sakta hai. DBMS transaction ko atomic rakhta hai: ya to poora kaam commit hota hai, ya rollback se purani state laut aati hai. Durability ka matlab hai commit ke baad crash aane pe woh kaam mitt na jaaye. Yeh shabd baad mein khulenge. Abhi itna kaafi hai ki file yeh wada nahi karti.

### 3.2 Query, safety, and many users

"Jin trains ke seats unknown hain" file pe aap poori file padhoge aur khud if likhoge. SQL mein wahi sawal ek `WHERE seats IS NULL` hai. Naya sawal naya loop nahi maangta. Yahi wajah hai ki reporting aur product dono SQL pe tikte hain.

Access bhi file mein kamzor hota hai. Jo file khol sakta hai, woh sab columns padh sakta hai. DBMS grant aur view se column chhupa sakta hai. DCL (GRANT, REVOKE) us permission ki bhasha hai. Views chapter chhupane ka doosra raasta dikhata hai. Ek chhote lesson database mein hum grant nahi chala rahe, kyunki SQLite ka permission model server DBMS jaisa nahi hai. Idea phir bhi wahi hai.

Concurrency ka matlab hai kai log ek saath. Isolation ka matlab hai ek ko doosre ka adhura kaam na dikhe. Woh bhi transactions chapter ka hissa hai. Yahan sirf yaad rakho: DBMS isliye hai kyunki data ikala nahi rehta. Kai readers aur kai writers ek saath aate hain.

## 4. Types and NULL

:::company
name: Uber
hi: Uber yeh khule mein karta hai: rider trip maangta hai aur paas ka driver accept karta hai. Diagram yahi dikhata hai: ek amount ko number rakhe aur ek pending payment ko NULL rakhe, zero nahi.
en: Uber stores an amount as a number and a pending payment as NULL, not as zero. In public, a rider requests a trip and a nearby driver accepts it.
:::

:::steps
title: Unknown is not zero
subtitle: Jaise Uber pending amount ko zero na likhe
nodes: 512 | NULL | ''
captions: known seats | unknown | empty text
pill: warn | three meanings
step: 1. 512 | Seats pata hain | focus: 0
step: 2. NULL | Seats pata nahi, zero nahi | focus: 1
step: 3. Empty text | Text hai, lambai zero, unknown nahi | focus: 2
:::

### 4.1 Common types

:::steps
title: Common types
subtitle: Jaise Common types ko chhote example se trace karo
nodes: INT | INTEGER | TEXT | VARCHAR(n)
captions: shuru | check | result | edge
pill: ok | trace
step: 1. INT | kai engines mein maximum length hai. | focus: 0
step: 2. INTEGER | SQLite type ko loosely rakhta hai, lekin aap ko column ka matlab pakka rakhna chahiye. | focus: 1
step: 3. TEXT | decimal jaisa point wala number hai. | focus: 2
step: 4. VARCHAR(n) | Paise ko mein mat rakho agar aapko exact paise chahiye, kyunki binary fraction ko thoda tedha rakh sakta hai. | focus: 3
:::

`INT` ya `INTEGER` poora number hai. `TEXT` ya `VARCHAR(n)` text hai. `n` kai engines mein maximum length hai. SQLite type ko loosely rakhta hai, lekin aap ko column ka matlab pakka rakhna chahiye. `REAL` decimal jaisa point wala number hai. Paise ko `REAL` mein mat rakho agar aapko exact paise chahiye, kyunki binary fraction `0.1` ko thoda tedha rakh sakta hai. Lesson mein seats integer hain, isliye yeh masla yahan nahi khulta. Production mein paise ko integer paise (rupee ka sauwa hissa) ya ek exact decimal type mein rakho.

Date ko is course ki scripts `TEXT` mein `2026-12-05` ki tarah rakhti hain, kyunki har engine ka date type alag dikhta hai. Compare tab bhi sahi chalta hai jab format `YYYY-MM-DD` ho, kyunki text order aur calendar order milte hain. `12/05/2026` aur `05/12/2026` is order ko tod dete hain. Ek format chuno aur usi pe tike raho.

Boolean ko SQLite `0` aur `1` ki tarah rakhta hai. `1` true hai, `0` false hai. Kuch engines `TRUE` aur `FALSE` likhte hain. Lesson scripts `0` aur `1` use karti hain taaki output seedha dikhe.

### 4.2 NULL, empty, and zero

NULL ka matlab unknown ya not applicable hai. Woh zero nahi hai. Zero seats ka matlab hai train khali hai, pata hai. NULL seats ka matlab hai abhi pata nahi. Khaali string `''` ek text hai jiski lambai 0 hai. Woh bhi unknown nahi hai. Teen alag facts hain.

SQL mein `NULL = NULL` true nahi hota. Result unknown hota hai. `WHERE` unknown ko nahi chunta. Isliye `WHERE seats = NULL` koi row nahi deta. Sahi test `IS NULL` hai. `IS NOT NULL` unknown ko hata deta hai. Yeh three-valued logic hai: true, false, aur unknown. Filtering chapter ise AND aur OR tak le jayega.

```sql
CREATE TABLE train (
  code TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  seats INT
);
INSERT INTO train (code, name, seats) VALUES ('12301', 'Howrah Rajdhani', 512);
INSERT INTO train (code, name, seats) VALUES ('12951', 'Mumbai Rajdhani', NULL);
SELECT code FROM train WHERE seats = NULL;
```

**Expected output**

```output
code
```

Header `code` hai aur uske neeche koi data line nahi. Comparison ne unknown diya, aur `WHERE` ne use chhod diya. `12951` table mein maujood hai. Woh is result mein isliye nahi aaya kyunki `=` NULL ko nahi pakadta.

```sql
CREATE TABLE train (
  code TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  seats INT
);
INSERT INTO train (code, name, seats) VALUES ('12301', 'Howrah Rajdhani', 512);
INSERT INTO train (code, name, seats) VALUES ('12951', 'Mumbai Rajdhani', NULL);
SELECT code FROM train WHERE seats IS NULL;
```

**Expected output**

```output
code
12951
```

```sql
CREATE TABLE note (
  id INT PRIMARY KEY,
  city TEXT
);
INSERT INTO note VALUES (1, NULL);
INSERT INTO note VALUES (2, '');
SELECT id, city FROM note WHERE city IS NULL;
SELECT id, length(city) AS len FROM note WHERE city = '';
```

**Expected output**

```output
id|city
1|NULL

id|len
2|0
```

Pehla result unknown city hai. Doosra result khaali text hai, lambai 0. `IS NULL` doosri row ko nahi chunta. `city = ''` pehli row ko nahi chunta. Aggregation mein `COUNT(city)` NULL ko chhod deta hai aur `COUNT(*)` rows ginnta hai. Woh agle aggregation chapter ka dry run hai. Yahan se sirf yeh le jao: NULL ko kisi number ya khaali text se replace mat karo jab tak business yeh na kahe ki unknown ka matlab zero hai.

```java NullCell.java run
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.Statement;

public class NullCell {
    static Connection open() throws Exception {
        return DriverManager.getConnection("jdbc:h2:mem:NullCell;DB_CLOSE_DELAY=-1", "sa", "");
    }
    static String cell(ResultSet rs, int i) throws Exception {
        String value = rs.getString(i);
        return rs.wasNull() ? "NULL" : value;
    }

    public static void main(String[] args) throws Exception {
        // Java null is not SQL NULL. Ask H2 whether NULL = NULL keeps a row.
        Integer seats = null;
        String city = "";
        System.out.println(seats == null ? "unknown" : "known");
        System.out.println(city.isEmpty() ? "empty text" : "text");
        try (Connection c = open(); Statement st = c.createStatement()) {
            st.execute("CREATE TABLE cell (id INT PRIMARY KEY)");
            st.execute("INSERT INTO cell VALUES (1)");
            try (PreparedStatement ps = c.prepareStatement("SELECT COUNT(*) FROM cell WHERE NULL = NULL");
                 ResultSet rs = ps.executeQuery()) {
                rs.next();
                System.out.println(rs.getInt(1) == 0 ? "sql-equals-null-is-unknown" : "sql-equals-null-kept-a-row");
            }
        }
    }

}
```

**Expected output**

```output
unknown
empty text
sql-equals-null-is-unknown
```

Java mein `null == null` true hota hai. SQL mein wahi comparison unknown hota hai. Yeh farak logon ko kat-ta hai jab woh Java ki aadat SQL mein le aate hain. `IS NULL` likho. `= NULL` mat likho.

## 5. DDL, DML, DCL, and TCL

:::company
name: Google Maps
hi: Google Maps yeh khule mein karta hai: koi jagah search karta hai aur map route dikhata hai. Diagram yahi dikhata hai: hle table ka shape banaye, phir orders likhe, aur permission alag rakhe.
en: Google Maps creates the table shape first, write orders second, and keep permissions separate. In public, a person searches a place and the map draws a route.
:::

:::steps
title: Four families of SQL
subtitle: Jaise Google Maps shape, rows, permission, aur commit alag rakhe
nodes: DDL | DML | DCL | TCL
captions: shape | rows | rights | commit
pill: ok | four jobs
step: 1. DDL | CREATE aur DROP shape badalte hain | focus: 0
step: 2. DML | INSERT, UPDATE, DELETE, SELECT rows | focus: 1
step: 4. DCL aur TCL | Rights, aur COMMIT ya ROLLBACK | focus: 3
step: 3. DCL | "Four families of SQL" mein DCL DML aur TCL ke beech hai. Neeche likha "rights" batata hai ki is stop pe kya dekhna hai: DCL ka matlab yahan rights hai. | focus: 2
:::

### 5.1 What each family touches

:::steps
title: What each family touches
subtitle: Jaise What each family touches ko chhote example se trace karo
nodes: CREATE TABLE | ALTER TABLE | DROP TABLE | INSERT
captions: shuru | check | result | edge
pill: ok | trace
step: 1. CREATE TABLE | DDL (data definition language) shape badalta hai: CREATE TABLE, ALTER TABLE, DROP TABLE. | focus: 0
step: 2. ALTER TABLE | DML (data manipulation language) rows badalta ya padhta hai: INSERT, UPDATE, DELETE, SELECT. | focus: 1
step: 3. DROP TABLE | Kuch log ko alag query language kehte hain. | focus: 2
step: 4. INSERT | Rozmarra mein use DML ke saath hi padhte hain. | focus: 3
:::

DDL (data definition language) shape badalta hai: `CREATE TABLE`, `ALTER TABLE`, `DROP TABLE`. DML (data manipulation language) rows badalta ya padhta hai: `INSERT`, `UPDATE`, `DELETE`, `SELECT`. Kuch log `SELECT` ko alag query language kehte hain. Rozmarra mein use DML ke saath hi padhte hain. DCL (data control language) haq deta hai: `GRANT`, `REVOKE`. TCL (transaction control language) kaam ko pakka ya radd karta hai: `BEGIN`, `COMMIT`, `ROLLBACK`.

`CREATE` ne upar `train` banaya. `INSERT` ne rows daali. `SELECT` ne padha. `DROP TABLE train` shape ko hi hata deta hai. `DELETE` rows hatata hai, table rehti hai. Dono ka farak CRUD chapter mein table ke before aur after se dikhega.

`ALTER TABLE` column jod sakta hai. Purani rows mein naye column ki value aksar NULL hoti hai, jab tak `DEFAULT` na ho. Isliye NULL sirf "bhool" nahi hota. Woh naya column bhi hota hai jab tak aap backfill na karo.

### 5.2 Who runs which statement

:::steps
title: Who runs which statement
subtitle: Jaise Who runs which statement ko chhote example se trace karo
nodes: DROP | SELECT | INSERT | = NULL
captions: shuru | check | result | edge
pill: ok | trace
step: 1. DROP | Ek application user ko roz nahi dena chahiye. | focus: 0
step: 2. SELECT | Uske paas aur limited ho sakta hai. | focus: 1
step: 3. INSERT | Admin ke paas DDL hota hai. | focus: 2
step: 4. = NULL | Yeh separation baad mein production ko bachati hai. | focus: 3
:::

Ek application user ko roz `DROP` nahi dena chahiye. Uske paas `SELECT` aur limited `INSERT` ho sakta hai. Admin ke paas DDL hota hai. Yeh separation baad mein production ko bachati hai. Lesson scripts ek hi connection se sab chalati hain, taaki example chhota rahe. Asal service mein login alag hote hain.

Client SQL bhejta hai. Engine plan banati hai, data padhti hai, aur result lautati hai. Aap loop nahi likhte. Aap condition likhte ho. Yeh tab bhi loop hai, lekin loop engine ke andar hai. Index us loop ko chhota kar sakta hai. Indexes chapter yeh dikhata hai ki kab engine poori table scan karti hai aur kab seedha slot pe jaati hai.

> Yaad rakho: database data hai, DBMS software hai, SQL bhasha hai. NULL unknown hai. `= NULL` rows nahi laata. `IS NULL` laata hai.

## 6. MySQL and Postgres, the dialects a backend meets

:::company
name: Zomato
hi: Zomato wahi sawal MySQL pe aur Postgres pe thode alag likhta hai. Table ka matlab same rehta hai. Yeh khule mein dikhta hai: diner restaurant se order karta hai aur delivery partner wahi order laata hai.
en: Zomato asks the same question on MySQL and on Postgres with a slightly different spelling. The table means the same thing. In public, a diner orders from a restaurant and a delivery partner brings that order.
:::

:::steps
title: Same question, two spellings
subtitle: Jaise Zomato limit ko do dialect mein likhe
nodes: LIMIT | FETCH | IDENTITY
captions: MySQL | Postgres | both
pill: ok | dialect
step: 1. LIMIT | MySQL pehli rows LIMIT 2 se kaat-ta hai | focus: 0
step: 2. FETCH | Postgres standard FETCH FIRST 2 ROWS ONLY bhi jaanta hai | focus: 1
step: 3. IDENTITY | Dono naya id khud bhar sakte hain, keyword alag hai | focus: 2
:::

H2 is chapter ke Java programs chalata hai. Job pe table aksar MySQL ya Postgres hota hai. Sawal same hota hai. Likhne ka tarika thoda badalta hai.

### 6.1 Limit, identity, and quotes

MySQL chhoti list `LIMIT 2` se kaat-ta hai. Postgres bhi `LIMIT 2` jaanta hai, aur standard form `FETCH FIRST 2 ROWS ONLY` bhi. Dono ka matlab pehli do rows hai jab `ORDER BY` pehle lag chuka ho.

Naya id MySQL mein aksar `AUTO_INCREMENT` hota hai. Postgres mein `GENERATED BY DEFAULT AS IDENTITY` standard hai. Purana `SERIAL` ab bhi milta hai. H2 `GENERATED BY DEFAULT AS IDENTITY` chalata hai, isliye yahi form Java sample ke kareeb hai.

Naam quote karna alag hai. MySQL backticks use karta hai. Postgres double quotes use karta hai, aur unquote naam ko lower case bana deta hai. Ek column `User` Postgres mein `"User"` hai, warna woh `user` ban jaata hai.

```sql illustrative
-- MySQL
SELECT name FROM dish ORDER BY id LIMIT 2;
CREATE TABLE dish (id INT PRIMARY KEY AUTO_INCREMENT, name VARCHAR(40));
-- Postgres
SELECT name FROM dish ORDER BY id FETCH FIRST 2 ROWS ONLY;
CREATE TABLE dish (id INT GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY, name VARCHAR(40));
```

### 6.2 LIKE, booleans, and RETURNING

MySQL ka `LIKE` default case pe depend karta hai, collation se. Postgres mein `LIKE` case-sensitive hai aur `ILIKE` case-blind hai. H2 bhi `ILIKE` jaanta hai. Isliye index wale chapter ka `ILIKE` sample H2 pe chala.

Boolean MySQL mein aksar `TINYINT 0/1` dikhta hai. Postgres mein asli `BOOLEAN` hai, `TRUE` aur `FALSE`.

`INSERT ... RETURNING id` Postgres aur H2 dono mein hai. Purane MySQL mein returning nahi tha. MySQL 8.0.21 ke baad `RETURNING` aa gaya hai. [MySQL ka public manual](https://dev.mysql.com/doc/refman/8.0/en/insert.html) aur [Postgres ka public manual](https://www.postgresql.org/docs/current/sql-insert.html) yeh likhte hain. Jab tak aap version na jaano, naya id `getGeneratedKeys` se lo. Woh JDBC call teenon pe chalti hai.

> Yaad rakho: logic same rakho, spelling dialect ke hisaab se. `LIMIT` aur `FETCH` pehli rows hain. Identity keyword alag hai. `ILIKE` Postgres aur H2 ka hai. `RETURNING` ko version ke bina mat maano.

## Summary

- **1. Database and DBMS.** DBMS woh program hai jo database ko sambhalta hai.
- **2. Tables, rows, and columns.** Cell ek row aur ek column ka meeting point hai.
- **3. Why a file ledger breaks.** Doosra purane `100` se `10` kaat ke `90` likhta hai.
- **4. Types and NULL.** SQLite type ko loosely rakhta hai, lekin aap ko column ka matlab pakka rakhna chahiye.
- **5. DDL, DML, DCL, and TCL.** DDL (data definition language) shape badalta hai: `CREATE TABLE`, `ALTER TABLE`, `DROP TABLE`.
- **6. MySQL and Postgres, the dialects a backend meets.** H2 is chapter ke Java programs chalata hai.
- schema shape hai, instance rows hain. Degree columns hain. Cardinality rows hain. Header row cardinality mein nahi aati.
- database data hai, DBMS software hai, SQL bhasha hai. NULL unknown hai. `= NULL` rows nahi laata. `IS NULL` laata hai.
## Practice Questions

1. Database, DBMS, aur SQL mein farak kya hai? RDBMS ka extra wada kya hai?

:::answer
**Jawab:** Database rakha hua data hai, DBMS woh software hai jo data ko padhta aur likhta hai, aur SQL us software ki bhasha hai. RDBMS ka extra wada yeh hai ki data tables mein rahega aur har row ek key se alag pehchani ja sakti hai.

1. Database ka matlab hai jo facts save hain. Train ka code, naam, aur seats isi data ke hain. Software alag cheez hai.
2. DBMS (database management system) woh program hai jo data ko disk pe rakhta hai, kai readers ko ek saath aane deta hai, aur galat likhai rok sakta hai.
3. SQL (structured query language) woh text hai jo aap DBMS ko bhejte ho. `SELECT` ek sawal hai. DBMS us sawal ko chalaata hai.
4. RDBMS (relational DBMS) tables ka wada jodta hai. Har row ka column shape same hota hai. Primary key woh column hai jo ek row ko baaki rows se alag pehchanta hai, isliye dohra code reject ho sakta hai.

**Edges:** Khali database mein table ho sakti hai aur usme zero rows. Woh phir bhi database hai. SQL bina DBMS ke sirf text hai, woh khud nahi chalta. Jo store tables ka shape na maane, woh is RDBMS wade mein nahi aata.
:::

2. Schema aur instance alag kyun hain? Degree aur cardinality kis cheez ko ginte hain?

:::answer
**Jawab:** Schema table ka shape hai, instance aaj ki rows hain. Is train table ki degree `3` hai aur cardinality `2` hai.

1. Schema woh faisla hai jo rows aane se pehle likha jaata hai: column ka naam aur uska type. `code`, `name`, aur `seats` schema hain.
2. Instance woh rows hain jo abhi table mein pari hain. Do trains hain, isliye cardinality `2` hai. Cardinality ka matlab hai rows ki ginnti. Header row is ginnti mein nahi aata.
3. Degree ka matlab hai columns ki ginnti. `pragma_table_info` har column ki ek line deta hai, aur `COUNT(*)` un lines ko ginnta hai. Teen columns hain, isliye degree `3` hai.
4. Primary key `code` pe hai. Primary key woh column hai jo ek row ko doosri row se alag pehchanta hai. Nayi train insert karoge to cardinality badlegi, degree tab tak nahi badlegi jab tak column na jode.

```sql
CREATE TABLE train (
  code TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  seats INT
);
INSERT INTO train VALUES ('12301', 'Howrah Rajdhani', 512);
INSERT INTO train VALUES ('12951', 'Mumbai Rajdhani', NULL);
SELECT COUNT(*) AS cardinality FROM train;
SELECT COUNT(*) AS degree FROM pragma_table_info('train');
```

**Expected output**

```output
cardinality
2

degree
3
```

**Edges:** Zero rows pe cardinality `0` hoti hai aur degree `3` rehti hai, kyunki shape ab bhi wahi hai. NULL seats wali row cardinality mein ginnti hai. Column add karoge to degree badhegi, purani rows us naye column pe aksar NULL leke aati hain.
:::

3. Do clerks ek file mein balance `100` se `30` aur `10` alag alag kaatein to aakhri value `90` kyun ban sakti hai?

:::answer
**Jawab:** Aakhri balance `90` isliye ban sakta hai kyunki doosra clerk purane `100` se `10` kaat kar likhta hai, aur pehle clerk ka `70` us likhai ke neeche dab jaata hai.

1. Dono clerks file mein `100` padhte hain. Pehla `30` kaatna chahta hai. Doosra `10` kaatna chahta hai.
2. Pehli likhai `100 - 30` karke `70` rakh deti hai. Sahi agla kadam `70 - 10 = 60` hota.
3. Doosra clerk apni purani reading use karta hai. Woh `100 - 10` likhta hai, jo `90` hai. File mein ab `90` hai. `30` wala kaat gayab hai.
4. File lock nahi rakhti. Jo baad mein likhe, uski value jeet jaati hai. DBMS transaction se yeh doosri likhai ko pehli ke upar chup chaap nahi baithne deta, agar dono ek hi row ko lock karein.

```sql
CREATE TABLE ledger (
  id INT PRIMARY KEY,
  bal INT NOT NULL
);
INSERT INTO ledger VALUES (1, 100);
UPDATE ledger SET bal = 100 - 30 WHERE id = 1;
UPDATE ledger SET bal = 100 - 10 WHERE id = 1;
SELECT bal FROM ledger WHERE id = 1;
```

**Expected output**

```output
bal
90
```

**Edges:** Agar doosra clerk pehle `70` padh le, to woh `60` likhega. Khali table pe koi balance nahi hota, isliye yeh race shuru hi nahi hoti. Primary key ek hi row rakhti hai, isliye doosri likhai nayi row nahi banati, purani value ko replace karti hai. Primary key woh column hai jo ek row ko alag pehchanta hai.
:::

4. `seats = NULL` koi row kyun nahi deta, jabki `12951` ki seats unknown hain?

:::answer
**Jawab:** `seats = NULL` koi data row nahi deta. `12951` ki seats unknown hain, aur woh row sirf `IS NULL` se aati hai.

1. Table mein do rows hain. `12301` ki seats `512` hain. `12951` ki seats NULL hain. NULL ka matlab hai value unknown hai, zero nahi.
2. `WHERE seats = NULL` comparison hai. SQL mein `NULL = NULL` true nahi hota. Woh unknown hota hai. `WHERE` sirf true rows rakhta hai, isliye pehli query ka header `code` aata hai aur koi train nahi.
3. `IS NULL` isi unknown ke liye bana test hai. Doosri query `12951` deti hai. `512` is test mein nahi aata, kyunki woh jaani hui value hai.
4. Primary key `code` pe hai, seats pe nahi. Primary key woh column hai jo row ko pehchanta hai. Unknown seats row ko mitati nahi.

```sql
CREATE TABLE train (
  code TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  seats INT
);
INSERT INTO train (code, name, seats) VALUES ('12301', 'Howrah Rajdhani', 512);
INSERT INTO train (code, name, seats) VALUES ('12951', 'Mumbai Rajdhani', NULL);
SELECT code FROM train WHERE seats = NULL;
SELECT code FROM train WHERE seats IS NULL;
```

**Expected output**

```output
code

code
12951
```

**Edges:** Khali table pe dono queries sirf header deti hain. Seats `0` ho to `IS NULL` us row ko nahi chunta, kyunki zero pata hai. `IS NOT NULL` sirf `12301` rakhta hai. Java mein `null == null` true hota hai. SQL ka comparison wahan unknown hai.
:::

5. NULL, `0`, aur `''` teen alag facts kyun hain? `length('')` kya hai?

:::answer
**Jawab:** NULL unknown hai, `0` jaani hui sankhya hai, aur `''` khali text hai. `length('')` ka result `0` hai.

1. Row `1` ki city NULL hai. `IS NULL` usi row ko chunta hai. NULL ka matlab hai pata nahi, ya yeh fact is row pe lagu nahi.
2. Row `2` ki city `''` hai. Yeh asli text hai jiske andar zero characters hain. `length('')` number `0` deta hai. `IS NULL` is row ko nahi chunta.
3. Row `3` ki city text `'0'` hai. `length` yahan `1` hai, kyunki ek character hai. Yeh number zero nahi hai.
4. Teenon ko ek `WHERE city = ''` mein mat milaao. Khali text match hota hai. NULL match nahi hota. Number `0` alag column ka fact hota, text ka nahi.

```sql
CREATE TABLE note (
  id INT PRIMARY KEY,
  city TEXT
);
INSERT INTO note VALUES (1, NULL);
INSERT INTO note VALUES (2, '');
INSERT INTO note VALUES (3, '0');
SELECT id, city FROM note WHERE city IS NULL;
SELECT id, length(city) AS len FROM note WHERE city = '';
SELECT id, length(city) AS len FROM note WHERE city = '0';
```

**Expected output**

```output
id|city
1|NULL

id|len
2|0

id|len
3|1
```

**Edges:** Khali table pe teeno queries sirf header deti hain. Sirf space wali city `''` nahi hai, uski length `1` hai. Do NULL rows dono `IS NULL` mein aati hain. `COUNT(city)` NULL ko chhod deta hai, `''` ko ginnta hai.
:::

6. DDL aur DML mein se kaun shape badalta hai, aur kaun rows badalta hai? `DROP` aur `DELETE` mein se kaun table ko rehne deta hai?

:::answer
**Jawab:** DDL shape badalta hai, DML rows badalta hai. `DELETE` table ko rehne deta hai aur `COUNT(*)` `0` hota hai. `DROP` table ko catalog se hata deta hai.

1. DDL (data definition language) shape ki bhasha hai: `CREATE TABLE`, `ALTER TABLE`, `DROP TABLE`. DML (data manipulation language) rows ki bhasha hai: `INSERT`, `UPDATE`, `DELETE`, `SELECT`.
2. `DELETE FROM dish` bina `WHERE` ke har row hataata hai. Uske baad `COUNT(*)` `0` hai. `sqlite_master` mein naam `dish` ab bhi hai, isliye table zinda hai, khali hai.
3. `DROP TABLE dish` shape ko hataata hai. Uske baad wahi catalog query sirf header `name` deti hai. Koi data line nahi, kyunki naam bacha hi nahi.
4. `SELECT` DML hai, chahe woh row na badle. Woh padhta hai. `DROP` padhta nahi, woh object mitaata hai.

```sql
CREATE TABLE dish (
  id INT PRIMARY KEY,
  name TEXT NOT NULL
);
INSERT INTO dish VALUES (1, 'Dosa');
DELETE FROM dish;
SELECT COUNT(*) AS n FROM dish;
SELECT name FROM sqlite_master WHERE type = 'table' AND name = 'dish';
DROP TABLE dish;
SELECT name FROM sqlite_master WHERE type = 'table' AND name = 'dish';
```

**Expected output**

```output
n
0

name
dish

name
```

**Edges:** `DELETE` jismein koi row match na ho, table ko waise hi chhodta hai aur error nahi deta. Doosri baar `DROP` karoge to error aata hai, kyunki naam pehle hi gayab hai. `TRUNCATE` SQLite ka command nahi hai. Message `near "TRUNCATE": syntax error` hota hai, isliye yeh script use chalaati nahi.
:::

## Assignment

`StationBoard.java` likho. Teen arrays rakho: code `12301` aur `12951`, name `Howrah Rajdhani` aur `Mumbai Rajdhani`, seats `512` aur `NULL`. Pehle header `code|name|seats` print karo. Phir dono rows. Uske baad ek line `unknown` print karo agar doosri seats null ho. File ka naam aur public class same rakho. SQL wala `IS NULL` query khud SQLite ya H2 pe chala ke dekho ki sirf `12951` aata hai.

```text
code|name|seats
12301|Howrah Rajdhani|512
12951|Mumbai Rajdhani|NULL
unknown
```

## Q&A

:::qa
DBMS aur database mein farak kya hai?
---
Database rakha hua data hai. DBMS woh software hai jo us data ko rules ke saath padhta aur likhta hai. MySQL ek DBMS hai. Uske andar jo orders pade hain, woh database hain. SQL woh bhasha hai jisse aap DBMS se kaam karwate ho.

Log teeno ko "database" keh dete hain. Interview mein alag rakhna. "Humne MySQL install kiya" DBMS hai. "Orders table mein das rows hain" database ka instance hai.
:::

:::qa
NULL zero kyun nahi hai?
---
Zero ek jaani hui value hai. NULL ka matlab hai value nahi pata, ya yeh column is row pe lagu nahi hota. Seats `0` ka matlab hai koi seat nahi bachi. Seats NULL ka matlab hai abhi pata hi nahi. Dono pe alag faisla hota hai. Average bhi NULL ko chhod deta hai, zero ko nahi. Woh aggregation chapter mein number ke saath dikhega.

Khaali string teesra case hai. Woh text hai, unknown nahi. `IS NULL` use nahi chunta. `length` uspe `0` deta hai.
:::

:::qa
WHERE seats = NULL khali kyun rehta hai?
---
SQL teen values jaanta hai: true, false, aur unknown. `NULL = NULL` unknown hai, true nahi. `WHERE` sirf true rows rakhta hai. Unknown gir jaata hai. Isliye comparison se NULL nahi milta.

`IS NULL` isi case ke liye bana hai. `IS NOT NULL` baaki rows deta hai. Java ki aadat yahan galat hai, kyunki Java mein `null == null` true hota hai. SQL mein wahi sawal unknown hai.
:::

:::qa
Schema change purani rows ko kaise chheti hai?
---
Naya column `ALTER` se judta hai to purani rows ke paas us column ki value aksar NULL hoti hai, jab tak default na do. Woh NULL jaan boojh kar nahi aaya. Woh isliye aaya kyunki purani row us fact ke bina likhi gayi thi. Backfill ka matlab hai baad mein sahi value bharna.

Isliye application ko NULL se darna chahiye tab bhi jab column "required" lage. Required rule kal laga hoga. Purani rows usse pehle ki hain.
:::

:::qa
File ruk jaaye to DBMS kya extra deta hai?
---
Integrity: primary key dohra code rok sakti hai. Concurrency: do likhai ek doosre ko chup chap overwrite nahi karti, jab transaction aur lock lage hon. Query: naya sawal naya program nahi maangta. Recovery: commit ke baad crash aane pe kaam laut aata hai, aur beech ka adhura kaam rollback ho sakta hai.

Yeh wade baad ke chapters mein code banenge. Yahan yeh jaan lena kaafi hai ki file in mein se koi wada khud nahi karti. Aapko har wada khud likhna padta hai, aur ek bhool data ko tod deti hai.
:::

:::qa
SELECT * roz kyun nahi likhna chahiye?
---
`SELECT *` aaj ke saare columns laata hai. Kal koi column badh gaya to result ki shape badal jaati hai. Java ka reader agar column number 3 ko seats maanta hai, to naya column us number ko khiska deta hai. Naam se column lena is khiske se bachata hai.

Star se network pe extra bytes bhi jaati hain. Chhote lesson mein star kabhi kabhi theek hai, kyunki table chhoti hai aur aap saara dekhna chahte ho. Service ke query mein columns ke naam likho.
:::
