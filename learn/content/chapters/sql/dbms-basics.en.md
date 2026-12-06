---
title: DBMS Basics
slug: dbms-basics
section: sql
description: A database, a table, a row, a column, NULL, and why a DBMS beats a shared file.
tags: [sql, dbms, null, schema]
---

## Introduction

A database is stored data. A DBMS (database management system) is the software that writes that data, reads it, and protects it. An RDBMS (relational DBMS) stores the data in tables. The SQL (Structured Query Language) in this course is the language of that table world. SQL is declarative: you say what you want, and the engine decides how to fetch it.

This chapter answers five questions. Why are a database and a DBMS different things? What do table, row, and column mean? Why does a shared file ledger break? Why is NULL neither zero nor an empty string? What do DDL, DML, DCL, and TCL each touch?

The SQL scripts below run on SQLite. `node learn/build.mjs` matches their output to these boxes. The numbers belong to the lesson. They are not a private company chart. The next chapter, [SQL CRUD](../sql-crud/), goes deeper on insert, update, and delete. Keys wait in [Keys & Constraints](../keys-constraints/). The bigger NULL story continues in filtering and aggregation.

## 1. Database and DBMS

:::company
name: Swiggy
hi: Swiggy yeh khule mein karta hai: customer khana order karta hai, restaurant accept karta hai, aur delivery partner wahi order le jaata hai. Diagram yahi dikhata hai: train code se ek row dhoondh hai, kyunki data ek DBMS ke table mein pada hai.
en: Swiggy looks up a train code because the data sits in a DBMS table. In public, a customer places a food order, the restaurant accepts it, and a delivery partner carries that order.
:::

:::steps
title: Ask, do not loop
subtitle: Like Swiggy, ask for a train code instead of scanning a file yourself
nodes: You | SQL | DBMS | Row
captions: question | language | engine | answer
pill: ok | one row
step: 1. The question | You want code 12301 | focus: 0
step: 2. SQL | SELECT writes that question | focus: 1
step: 3. The DBMS | The engine returns the row | focus: 2
step: 4. Row | In "Ask, do not loop", Row is the last stop, after DBMS. The note "answer" is what you check on this stop: Row means answer at this moment. | focus: 3
:::

### 1.1 Three words people mix up

:::steps
title: Three words people mix up
subtitle: Like a worked trace of Three words people mix up
nodes: 12301 | Howrah Rajdhani | Three | words
captions: start | check | result | edge
pill: ok | trace
step: 1. 12301 | A database is the stored set of those facts. | focus: 0
step: 2. Howrah Rajdhani | A DBMS is the program that looks after the database. | focus: 1
step: 3. Three | SQLite, MySQL, and PostgreSQL are three DBMSs. | focus: 2
step: 4. words | The file or disk blocks inside them are the database. | focus: 3
:::

Data is facts. `12301` and `Howrah Rajdhani` are data. A database is the stored set of those facts. A DBMS is the program that looks after the database. SQLite, MySQL, and PostgreSQL are three DBMSs. The file or disk blocks inside them are the database. Do not give both the same name.

When you write a query, you talk to the DBMS. The DBMS reads disk, takes locks, and returns rows. The application (Java, a website) is a client. The DBMS is the server, even when it runs on your own machine. SQLite runs inside one file, and it is still a DBMS: the rules live in its code, not in your notebook.

An RDBMS means the data lives in tables and the tables connect through keys. MongoDB stores documents. Redis stores key-value pairs. Those two come in later chapters. The model in this chapter is relational: rows and columns.

### 1.2 Schema and the rows of today

A schema is the shape. An instance is the rows that are in the table today. The shape changes slowly. The rows change on every order. Degree is the column count. Cardinality is the row count. Two trains and three columns means degree 3 and cardinality 2.

Metadata is data about the data. The table name, the column type, and the primary key live in the DBMS catalog. You do not only store trains. You also store the fact that a train table exists. Without a catalog, the engine would not know whether `seats` is a number or text.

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

`PRIMARY KEY` means `code` is different on every row and cannot be empty. `NOT NULL` means `name` is required. `seats` does not have that rule, so the second row can store NULL. `ORDER BY code` lines the rows up by code, so the output stays the same every time. Without an order, the engine may return rows in any order. Do not trust that order.

A domain is the allowed values of one column. The domain of `seats` is integers, and NULL is also allowed until you forbid it. `512` is a value. NULL is the absence of a value: the seats are not known. A later section stays on that point.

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

The Java program reads those two rows from H2. The later JDBC chapter opens the connection further. The point here is that a row is one record: code, name, and seats together.

## 2. Tables, rows, and columns

:::company
name: Netflix
hi: Netflix yeh khule mein karta hai: viewer play dabata hai aur woh title stream hona shuru hota hai. Diagram yahi dikhata hai: ek order ko ek row maanta hai aur restaurant id ko ek column.
en: Netflix treats one order as one row and the restaurant id as one column. In public, a viewer presses play and that title starts streaming.
:::

:::steps
title: One order, one row
subtitle: Like Netflix keeping one order in one row
nodes: Row | code | name | seats
captions: record | key | text | number
pill: ok | degree 3
step: 1. Row | The whole record of one train | focus: 0
step: 2. Column | Each fact has its own slot | focus: 1
step: 3. Cell | The cross of one row and one column | focus: 2
step: 4. seats | In "One order, one row", seats is the last stop, after name. The note "number" is what you check on this stop: seats means number at this moment. | focus: 3
:::

### 2.1 Words for the same idea

:::steps
title: Words for the same idea
subtitle: Like a worked trace of Words for the same idea
nodes: 12301 | SELECT | SELECT name, code | SELECT *
captions: start | check | result | edge
pill: ok | trace
step: 1. 12301 | A table is also called a relation. | focus: 0
step: 2. SELECT | A row is also called a tuple or a record. | focus: 1
step: 3. SELECT name, code | A column is also called an attribute or a field. | focus: 2
step: 4. SELECT * | A cell is the meeting point of one row and one column. | focus: 3
:::

A table is also called a relation. A row is also called a tuple or a record. A column is also called an attribute or a field. A cell is the meeting point of one row and one column. Interviews rotate these four names. The meaning is the same.

One row is the whole record of one thing. The row for train `12301` holds its name and its seats together. If you keep the name in one file and the seats in another, the join becomes your job. The table keeps that connection already.

Column order depends on your `SELECT`. `SELECT name, code` shows the name first. The physical order inside the table is not your job. `SELECT *` returns every column, but production code should avoid it, because a new column tomorrow can break a program. The query optimization chapter comes back to that.

### 2.2 One-to-many, without a join yet

A link between two tables has three shapes. One-to-one: one person, one passport. One-to-many: one restaurant, many orders. Many-to-many: one student in many courses, one course with many students. Many-to-many usually needs a table in the middle. That is work for the join and keys chapters. For now, remember this: stuffing many values into one cell (such as `Rahul, Neha` in a single column) makes the relation messy. First normal form forbids that habit. The normalization chapter shows how to break it.

The header row is not data. `code|name|seats` are names. The lines under them are data. People sometimes treat the heading as the first row and count it. `COUNT(*)` does not count the heading. It counts data rows. This table's count is 2, not 3.

> Keep this: a schema is the shape, an instance is the rows. Degree is columns. Cardinality is rows. The header row is not part of the cardinality.

## 3. Why a file ledger breaks

:::company
name: IRCTC
hi: IRCTC yeh khule mein karta hai: passenger train book karta hai aur site us booking ka PNR dikhati hai. Diagram yahi dikhata hai: ek balance ko do logon se ek saath likhwane se rok hai.
en: IRCTC stops two writers from changing one balance at the same time. In public, a passenger books a train and the site shows that booking's PNR.
:::

:::steps
title: Two clerks, one notebook
subtitle: Like IRCTC keeping one balance safe from two writers
nodes: Clerk A | File | Clerk B
captions: writes 70 | torn page | writes 90
pill: bad | lost write
step: 1. Both read | Both see balance 100 | focus: 0
step: 2. Both write | The last write wins | focus: 1
step: 3. The DBMS | A transaction finishes the write or rolls it back | focus: 2
:::

### 3.1 What a notebook cannot promise

:::steps
title: What a notebook cannot promise
subtitle: Like a worked trace of What a notebook cannot promise
nodes: 100 | 30 | 70 | 10
captions: start | check | result | edge
pill: ok | trace
step: 1. 100 | Two clerks open one file. | focus: 0
step: 2. 30 | The first subtracts 30 and writes 70. | focus: 1
step: 3. 70 | The second subtracts 10 from the old 100 and writes 90. | focus: 2
step: 4. 10 | The first subtraction vanished. | focus: 3
:::

Say the balance is `100`. Two clerks open one file. Both read `100`. The first subtracts `30` and writes `70`. The second subtracts `10` from the old `100` and writes `90`. The file keeps `90`. The first subtraction vanished. That is a lost update. The transactions chapter will catch it with locks and ACID. The problem here is that the file does not know two writes are erasing each other.

A file also cannot say that `code` must not repeat. You write that check yourself. Forget the check, and two rows share one train code. A primary key keeps that check inside the database. A bad insert fails. It does not quietly become a duplicate.

If the power fails, the last line of a file can be cut in half. A DBMS keeps a transaction atomic: the work commits as a whole, or rollback returns the old state. Durability means a committed change survives a crash. Those words open up later. For now it is enough that a file does not make this promise.

### 3.2 Query, safety, and many users

"Trains whose seats are unknown" means you read the whole file and write an if. In SQL the same question is one `WHERE seats IS NULL`. A new question does not need a new loop. That is why reports and products both sit on SQL.

Access is weak in a file too. Whoever can open the file can read every column. A DBMS can hide a column with a grant and a view. DCL (`GRANT`, `REVOKE`) is the language of that permission. The views chapter shows the other way to hide a column. The small lesson database does not run grants, because SQLite's permission model is not the one a server DBMS uses. The idea is the same.

Concurrency means many people at once. Isolation means one person does not see another person's half-finished work. That is also part of the transactions chapter. Remember only this for now: a DBMS exists because data does not stay single-user. Many readers and many writers arrive together.

## 4. Types and NULL

:::company
name: Uber
hi: Uber yeh khule mein karta hai: rider trip maangta hai aur paas ka driver accept karta hai. Diagram yahi dikhata hai: ek amount ko number rakhe aur ek pending payment ko NULL rakhe, zero nahi.
en: Uber stores an amount as a number and a pending payment as NULL, not as zero. In public, a rider requests a trip and a nearby driver accepts it.
:::

:::steps
title: Unknown is not zero
subtitle: Like Uber refusing to store a pending amount as zero
nodes: 512 | NULL | ''
captions: known seats | unknown | empty text
pill: warn | three meanings
step: 1. 512 | The seats are known | focus: 0
step: 2. NULL | The seats are unknown, and they are not zero | focus: 1
step: 3. Empty text | It is text of length zero, not unknown | focus: 2
:::

### 4.1 Common types

:::steps
title: Common types
subtitle: Like a worked trace of Common types
nodes: INT | INTEGER | TEXT | VARCHAR(n)
captions: start | check | result | edge
pill: ok | trace
step: 1. INT | In many engines is a maximum length. | focus: 0
step: 2. INTEGER | SQLite is loose about types, but you should still keep a firm meaning for each column. | focus: 1
step: 3. TEXT | is a number with a point. | focus: 2
step: 4. VARCHAR(n) | Do not store money in when you need exact paise, because a binary fraction can keep slightly crooked. | focus: 3
:::

`INT` or `INTEGER` is a whole number. `TEXT` or `VARCHAR(n)` is text. In many engines `n` is a maximum length. SQLite is loose about types, but you should still keep a firm meaning for each column. `REAL` is a number with a point. Do not store money in `REAL` when you need exact paise, because a binary fraction can keep `0.1` slightly crooked. Seats in this lesson are integers, so that problem does not open here. In production, store money as integer paise or in an exact decimal type.

These scripts store a date as `TEXT` like `2026-12-05`, because each engine shows its date type differently. Comparison still works when the format is `YYYY-MM-DD`, because text order and calendar order agree. `12/05/2026` and `05/12/2026` break that order. Pick one format and stay with it.

SQLite stores a boolean as `0` and `1`. `1` is true and `0` is false. Some engines write `TRUE` and `FALSE`. The lesson scripts use `0` and `1` so the output stays plain.

### 4.2 NULL, empty, and zero

NULL means unknown or not applicable. It is not zero. Zero seats means the train is empty, and that fact is known. NULL seats means the fact is not known yet. The empty string `''` is text whose length is 0. That is not unknown either. They are three different facts.

In SQL, `NULL = NULL` is not true. The result is unknown. `WHERE` does not keep unknown. That is why `WHERE seats = NULL` returns no row. The right test is `IS NULL`. `IS NOT NULL` removes the unknown ones. This is three-valued logic: true, false, and unknown. The filtering chapter carries it into AND and OR.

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

The header is `code` and there is no data line under it. The comparison produced unknown, and `WHERE` dropped it. `12951` is in the table. It is missing from this result because `=` does not catch NULL.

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

The first result is the unknown city. The second result is empty text, length 0. `IS NULL` does not pick the second row. `city = ''` does not pick the first row. In aggregation, `COUNT(city)` skips NULL and `COUNT(*)` counts rows. That dry run belongs to the aggregation chapter. Take only this from here: do not replace NULL with a number or with empty text unless the business says that unknown means zero.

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

In Java, `null == null` is true. In SQL, the same comparison is unknown. That gap bites people who carry a Java habit into SQL. Write `IS NULL`. Do not write `= NULL`.

## 5. DDL, DML, DCL, and TCL

:::company
name: Google Maps
hi: Google Maps yeh khule mein karta hai: koi jagah search karta hai aur map route dikhata hai. Diagram yahi dikhata hai: hle table ka shape banaye, phir orders likhe, aur permission alag rakhe.
en: Google Maps creates the table shape first, write orders second, and keep permissions separate. In public, a person searches a place and the map draws a route.
:::

:::steps
title: Four families of SQL
subtitle: Like Google Maps keeping shape, rows, permission, and commit apart
nodes: DDL | DML | DCL | TCL
captions: shape | rows | rights | commit
pill: ok | four jobs
step: 1. DDL | CREATE and DROP change the shape | focus: 0
step: 2. DML | INSERT, UPDATE, DELETE, SELECT touch rows | focus: 1
step: 4. DCL and TCL | Rights, and COMMIT or ROLLBACK | focus: 3
step: 3. DCL | In "Four families of SQL", DCL sits between DML and TCL. The note "rights" is what you check on this stop: DCL means rights at this moment. | focus: 2
:::

### 5.1 What each family touches

:::steps
title: What each family touches
subtitle: Like a worked trace of What each family touches
nodes: CREATE TABLE | ALTER TABLE | DROP TABLE | INSERT
captions: start | check | result | edge
pill: ok | trace
step: 1. CREATE TABLE | DDL (data definition language) changes shape: CREATE TABLE, ALTER TABLE, DROP TABLE. | focus: 0
step: 2. ALTER TABLE | DML (data manipulation language) changes or reads rows: INSERT, UPDATE, DELETE, SELECT. | focus: 1
step: 3. DROP TABLE | Some people call its own query language. | focus: 2
step: 4. INSERT | Day to day it is read next to DML. | focus: 3
:::

DDL (data definition language) changes shape: `CREATE TABLE`, `ALTER TABLE`, `DROP TABLE`. DML (data manipulation language) changes or reads rows: `INSERT`, `UPDATE`, `DELETE`, `SELECT`. Some people call `SELECT` its own query language. Day to day it is read next to DML. DCL (data control language) gives rights: `GRANT`, `REVOKE`. TCL (transaction control language) makes work final or cancels it: `BEGIN`, `COMMIT`, `ROLLBACK`.

`CREATE` built `train` above. `INSERT` put the rows in. `SELECT` read them. `DROP TABLE train` removes the shape itself. `DELETE` removes rows and leaves the table. The CRUD chapter shows that difference with a before and an after.

`ALTER TABLE` can add a column. Old rows usually get NULL in the new column, unless there is a `DEFAULT`. NULL is not only a mistake. It is also what a new column holds until you backfill it.

### 5.2 Who runs which statement

:::steps
title: Who runs which statement
subtitle: Like a worked trace of Who runs which statement
nodes: DROP | SELECT | INSERT | = NULL
captions: start | check | result | edge
pill: ok | trace
step: 1. DROP | An application user should not receive for daily work. | focus: 0
step: 2. SELECT | That user can have SELECT and a limited INSERT. | focus: 1
step: 3. INSERT | That split saves production later. | focus: 2
step: 4. = NULL | The lesson scripts run everything on one connection so the example stays small. | focus: 3
:::

An application user should not receive `DROP` for daily work. That user can have `SELECT` and a limited `INSERT`. An admin has DDL. That split saves production later. The lesson scripts run everything on one connection so the example stays small. A real service uses separate logins.

The client sends SQL. The engine builds a plan, reads data, and returns a result. You do not write the loop. You write the condition. There is still a loop, but it is inside the engine. An index can make that loop smaller. The indexes chapter shows when the engine scans the whole table and when it jumps to a slot.

> Keep this: a database is data, a DBMS is software, and SQL is the language. NULL is unknown. `= NULL` returns no rows. `IS NULL` does.

## 6. MySQL and Postgres, the dialects a backend meets

:::company
name: Zomato
hi: Zomato wahi sawal MySQL pe aur Postgres pe thode alag likhta hai. Table ka matlab same rehta hai. Yeh khule mein dikhta hai: diner restaurant se order karta hai aur delivery partner wahi order laata hai.
en: Zomato asks the same question on MySQL and on Postgres with a slightly different spelling. The table means the same thing. In public, a diner orders from a restaurant and a delivery partner brings that order.
:::

:::steps
title: Same question, two spellings
subtitle: Like Zomato writing a limit in two dialects
nodes: LIMIT | FETCH | IDENTITY
captions: MySQL | Postgres | both
pill: ok | dialect
step: 1. LIMIT | MySQL cuts the first rows with LIMIT 2 | focus: 0
step: 2. FETCH | Postgres also knows the standard FETCH FIRST 2 ROWS ONLY | focus: 1
step: 3. IDENTITY | Both can fill a new id, and the keyword differs | focus: 2
:::

H2 runs the Java programs in this chapter. On a job the table is often MySQL or Postgres. The question is the same. The spelling changes a little.

### 6.1 Limit, identity, and quotes

MySQL cuts a short list with `LIMIT 2`. Postgres knows `LIMIT 2` too, and it also knows the standard form `FETCH FIRST 2 ROWS ONLY`. Both mean the first two rows once `ORDER BY` has run.

A new id on MySQL is often `AUTO_INCREMENT`. On Postgres the standard form is `GENERATED BY DEFAULT AS IDENTITY`. The older `SERIAL` still shows up. H2 runs `GENERATED BY DEFAULT AS IDENTITY`, so that form sits closest to the Java samples.

Quoting a name differs. MySQL uses backticks. Postgres uses double quotes, and an unquoted name is folded to lower case. A column `User` on Postgres is `"User"`. Otherwise it becomes `user`.

```sql illustrative
-- MySQL
SELECT name FROM dish ORDER BY id LIMIT 2;
CREATE TABLE dish (id INT PRIMARY KEY AUTO_INCREMENT, name VARCHAR(40));
-- Postgres
SELECT name FROM dish ORDER BY id FETCH FIRST 2 ROWS ONLY;
CREATE TABLE dish (id INT GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY, name VARCHAR(40));
```

### 6.2 LIKE, booleans, and RETURNING

MySQL `LIKE` depends on the collation for case. On Postgres `LIKE` is case-sensitive and `ILIKE` is case-blind. H2 knows `ILIKE` too. That is why the index chapter can run an `ILIKE` sample on H2.

A boolean on MySQL often shows up as `TINYINT` 0 or 1. Postgres has a real `BOOLEAN`, `TRUE` and `FALSE`.

`INSERT ... RETURNING id` exists on Postgres and on H2. Older MySQL had no returning. MySQL added `RETURNING` after 8.0.21. The [MySQL manual](https://dev.mysql.com/doc/refman/8.0/en/insert.html) and the [Postgres manual](https://www.postgresql.org/docs/current/sql-insert.html) say so. Until you know the version, take the new id with `getGeneratedKeys`. That JDBC call works on all three.

> Keep this: keep the logic the same and change the spelling for the dialect. `LIMIT` and `FETCH` are the first rows. The identity keyword differs. `ILIKE` belongs to Postgres and H2. Do not assume `RETURNING` without a version.

## Summary

- **1. Database and DBMS.** A database is the stored set of those facts.
- **2. Tables, rows, and columns.** A row is also called a tuple or a record.
- **3. Why a file ledger breaks.** The first subtracts `30` and writes `70`.
- **4. Types and NULL.** SQLite is loose about types, but you should still keep a firm meaning for each column.
- **5. DDL, DML, DCL, and TCL.** DDL (data definition language) changes shape: `CREATE TABLE`, `ALTER TABLE`, `DROP TABLE`.
- **6. MySQL and Postgres, the dialects a backend meets.** H2 runs the Java programs in this chapter.
- a schema is the shape, an instance is the rows. Degree is columns. Cardinality is rows. The header row is not part of the cardinality.
- a database is data, a DBMS is software, and SQL is the language. NULL is unknown. `= NULL` returns no rows. `IS NULL` does.
## Practice Questions

1. What is the difference between a database, a DBMS, and SQL? What extra promise does an RDBMS make?

:::answer
**Answer:** A database is the stored data, a DBMS is the software that reads and writes that data, and SQL is the language you send to that software. An RDBMS adds the promise that the data lives in tables and each row can be identified by a key.

1. The database is the saved facts. A train code, a name, and a seat count are data. The program that holds them is separate.
2. A DBMS (database management system) is the program that keeps the data, lets several readers in, and can refuse a write that breaks a rule.
3. SQL (structured query language) is the text you send. `SELECT` is a question. The DBMS runs that question.
4. An RDBMS (relational DBMS) promises tables. Every row of one table has the same columns. A primary key is the column that tells one row from the others, so a repeated code can be rejected.

**Edges:** An empty database can hold a table with zero rows and still be a database. SQL with no DBMS is only text. A store that does not keep a shared column shape is outside this RDBMS promise.
:::

2. Why are schema and instance different? What do degree and cardinality count?

:::answer
**Answer:** The schema is the shape of the table, and the instance is the rows stored today. This train table has degree `3` and cardinality `2`.

1. The schema is the decision written before any row arrives: each column name and its type. `code`, `name`, and `seats` are that shape.
2. The instance is the rows sitting in the table now. Two trains are stored, so the cardinality is `2`. Cardinality means the count of rows. The header line is not a row.
3. Degree means the count of columns. `pragma_table_info` returns one line per column, and `COUNT(*)` counts those lines. Three columns give degree `3`.
4. The primary key is `code`. A primary key is the column that tells one row from another. Inserting a train changes the cardinality. The degree stays until a column is added.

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

**Edges:** Zero rows leave the cardinality at `0` while the degree stays `3`, because the shape is still there. A row whose seats are NULL still counts in the cardinality. Adding a column raises the degree, and older rows often get NULL in that new column.
:::

3. If two clerks subtract `30` and `10` from a file balance of `100`, why can the final value become `90`?

:::answer
**Answer:** The final balance can become `90` because the second clerk writes `100 - 10` from a stale read, and the first clerk's `70` is covered by that later write.

1. Both clerks read `100` from the file. The first wants to subtract `30`. The second wants to subtract `10`.
2. The first write stores `100 - 30`, which is `70`. The honest next step would be `70 - 10 = 60`.
3. The second clerk still uses the old reading. That write stores `100 - 10`, which is `90`. The file now says `90`. The subtraction of `30` is gone.
4. A plain file does not hold a lock. The later write wins. A DBMS can stop the second write from landing on top of the first when both lock the same row inside a transaction. A transaction is a group of writes that commit together or roll back together.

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

**Edges:** If the second clerk reads `70` first, the stored result is `60`. An empty table has no balance, so this race never starts. The primary key keeps a single row, so the second write replaces the value instead of adding a row. A primary key is the column that identifies one row.
:::

4. Why does `seats = NULL` return no row, even though train `12951` has unknown seats?

:::answer
**Answer:** `seats = NULL` returns no data row. Train `12951` has unknown seats, and that row appears only with `IS NULL`.

1. The table holds two rows. `12301` has `512` seats. `12951` has NULL seats. NULL means the value is unknown. It is not zero.
2. `WHERE seats = NULL` is a comparison. In SQL, `NULL = NULL` is not true. The result is unknown. `WHERE` keeps only true rows, so the first result is the header `code` and no train.
3. `IS NULL` is the test written for this unknown. The second query returns `12951`. The value `512` fails that test because it is known.
4. The primary key is `code`, not the seat count. A primary key is the column that identifies the row. Unknown seats do not remove the row.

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

**Edges:** On an empty table both queries print only the header. A stored `0` is not chosen by `IS NULL`, because zero is known. `IS NOT NULL` keeps only `12301`. In Java, `null == null` is true. The SQL comparison stays unknown.
:::

5. Why are NULL, `0`, and `''` three different facts? What is `length('')`?

:::answer
**Answer:** NULL is unknown, `0` is a known number, and `''` is empty text. `length('')` is `0`.

1. Row `1` stores NULL in `city`. `IS NULL` selects that row. NULL means the value is unknown, or the fact does not apply to this row.
2. Row `2` stores `''`. That is a real text value with zero characters. `length('')` returns the number `0`. `IS NULL` does not select this row.
3. Row `3` stores the text `'0'`. `length` is `1` here, because one character is present. That is not the number zero.
4. Do not treat the three as one test. `WHERE city = ''` matches the blank text. It does not match NULL. A numeric `0` belongs in a number column, not in this text.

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

**Edges:** An empty table makes all three queries print only a header. A city of one space is not `''`, and its length is `1`. Two NULL rows both match `IS NULL`. `COUNT(city)` skips NULL and still counts `''`.
:::

6. Which of DDL and DML changes shape, and which changes rows? Which of `DROP` and `DELETE` leaves the table in place?

:::answer
**Answer:** DDL changes the shape, and DML changes rows. `DELETE` leaves the table in place and `COUNT(*)` becomes `0`. `DROP` removes the table from the catalog.

1. DDL (data definition language) is the language of shape: `CREATE TABLE`, `ALTER TABLE`, `DROP TABLE`. DML (data manipulation language) is the language of rows: `INSERT`, `UPDATE`, `DELETE`, `SELECT`.
2. `DELETE FROM dish` with no `WHERE` removes every row. After that, `COUNT(*)` is `0`. `sqlite_master` still lists the name `dish`, so the table is alive and empty.
3. `DROP TABLE dish` removes the shape. The same catalog query then prints only the header `name`. There is no data line, because the name is gone.
4. `SELECT` is still DML when it changes nothing. It reads. `DROP` does not read the rows. It removes the object.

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

**Edges:** A `DELETE` that matches no row leaves the table as it is and raises no error. A second `DROP` fails because the name is already gone. `TRUNCATE` is not a SQLite command. The message is `near "TRUNCATE": syntax error`, so this script does not run it.
:::

## Assignment

Write `StationBoard.java`. Keep three arrays: codes `12301` and `12951`, names `Howrah Rajdhani` and `Mumbai Rajdhani`, seats `512` and `NULL`. Print the header `code|name|seats` first. Then print both rows. After that, print one line `unknown` if the second seats value is null. The file name and the public class must match. Run the SQL `IS NULL` query yourself on SQLite or H2 and check that only `12951` comes back.

```text
code|name|seats
12301|Howrah Rajdhani|512
12951|Mumbai Rajdhani|NULL
unknown
```

## Q&A

:::qa
What is the difference between a DBMS and a database?
---
A database is stored data. A DBMS is the software that reads and writes that data under rules. MySQL is a DBMS. The orders sitting inside it are a database. SQL is the language you use to ask the DBMS to do work.

People call all three "the database". Keep them apart in an interview. "We installed MySQL" is the DBMS. "The orders table has ten rows" is an instance of the database.
:::

:::qa
Why is NULL not zero?
---
Zero is a known value. NULL means the value is not known, or the column does not apply to this row. Seats `0` means no seat is left. Seats NULL means nobody knows yet. The decision on the two facts is different. An average also skips NULL and does not skip zero. The aggregation chapter shows that with numbers.

The empty string is a third case. It is text, not unknown. `IS NULL` does not select it. `length` on it is `0`.
:::

:::qa
Why does WHERE seats = NULL stay empty?
---
SQL knows three values: true, false, and unknown. `NULL = NULL` is unknown, not true. `WHERE` keeps only true rows. Unknown falls away. A comparison therefore does not find NULL.

`IS NULL` exists for this case. `IS NOT NULL` returns the other rows. A Java habit is wrong here, because in Java `null == null` is true. In SQL the same question is unknown.
:::

:::qa
How does a schema change hit old rows?
---
When `ALTER` adds a column, old rows usually hold NULL in that column unless you set a default. That NULL was not typed on purpose. It is there because the old row was written before the fact existed. A backfill means filling the real value later.

An application should still expect NULL on a column that looks required. The required rule may have started yesterday. Older rows are from before that rule.
:::

:::qa
What does a DBMS add when a file is not enough?
---
Integrity: a primary key can stop a repeated code. Concurrency: two writes do not quietly overwrite each other when a transaction and a lock are in place. Query: a new question does not need a new program. Recovery: work that was committed comes back after a crash, and half-finished work can roll back.

Later chapters turn these promises into code. It is enough here to know that a file does not make any of them by itself. You would have to write each promise, and one miss breaks the data.
:::

:::qa
Why should daily queries avoid SELECT *?
---
`SELECT *` returns every column that exists today. If a column is added tomorrow, the shape of the result changes. A Java reader that treats column number 3 as seats will be shifted by the new column. Reading a column by name avoids that shift.

A star also sends extra bytes on the network. In a short lesson, a star is sometimes fine, because the table is small and you want to see all of it. In a service query, write the column names.
:::
