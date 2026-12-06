---
title: SQL CRUD
slug: sql-crud
section: sql
description: A row-by-row dry run of CREATE, INSERT, SELECT, UPDATE, DELETE, and DROP.
tags: [sql, crud, insert, update, delete]
---

## Introduction

CRUD is four jobs: Create, Read, Update, and Delete. In SQL those jobs are `INSERT`, `SELECT`, `UPDATE`, and `DELETE`. `CREATE TABLE` builds the shape of the table, and that statement is DDL. Rows change through DML. The database in this chapter is small: three dishes, so each row is easy to see.

Five questions follow. What happens to a column list, and to a value you leave out of an insert? What does a `SELECT` alias change? Why does `UPDATE` without `WHERE` write every row? Which of `DELETE` and `DROP` leaves the table alive? Why is `TRUNCATE` missing in SQLite?

The scripts run on SQLite. The output boxes are what the build matches. `Dosa` at 80 rupees is a lesson price, not a menu from an app. Read [DBMS Basics](../dbms-basics/) first if NULL and schema are still new. Filters open in the next chapter, [Filtering & Sorting](../filtering-sorting/).

## 1. CREATE and INSERT

:::company
name: IRCTC
hi: IRCTC yeh khule mein karta hai: passenger train book karta hai aur site us booking ka PNR dikhati hai. Diagram yahi dikhata hai: ek nayi dish ko ek INSERT se menu table mein daal hai.
en: IRCTC adds a new dish with one INSERT into a menu table. In public, a passenger books a train and the site shows that booking's PNR.
:::

:::steps
title: A row is born
subtitle: Like IRCTC writing one dish row into the menu
nodes: CREATE | INSERT | Row
captions: shape | values | stored
pill: ok | 3 rows
step: 1. Shape | id, name, price, city | focus: 0
step: 2. Values | Dosa, Idli, Chai | focus: 1
step: 3. Missing city | Idli's city is NULL | focus: 2
:::

### 1.1 Shape first

:::steps
title: Shape first
subtitle: Like a worked trace of Shape first
nodes: CREATE TABLE | id INT PRIMARY KEY | name TEXT NOT NULL | price INT NOT NULL
captions: start | check | result | edge
pill: ok | trace
step: 1. CREATE TABLE | writes the columns, the types, and the rules. | focus: 0
step: 2. id INT PRIMARY KEY | makes each id distinct and required. | focus: 1
step: 3. name TEXT NOT NULL | leaves city optional, so NULL is allowed. | focus: 2
step: 4. price INT NOT NULL | A string literal uses single quotes: 'Dosa'. | focus: 3
:::

`CREATE TABLE` writes the columns, the types, and the rules. `id INT PRIMARY KEY` makes each id distinct and required. `name TEXT NOT NULL` blocks an empty name. `price INT NOT NULL` requires a price. `city TEXT` leaves city optional, so NULL is allowed.

A string literal uses single quotes: `'Dosa'`. A number does not: `80`. If you write `'80'`, that value is text. A comparison may still succeed, and later an index or a sum starts to break. A comment with `--` runs to the end of the line. The runner does not treat a comment as a query.

Insert the same `id` a second time and the engine says `UNIQUE constraint failed`. That script is not in a success box here, because it stops on the error. The right reaction is to give a new id, or to `UPDATE` the old row.

### 1.2 Column list, full row, and RETURNING

A column list lets you choose the order yourself, and a nullable column you skip becomes NULL. `INSERT INTO dish (id, name, price)` does not send city, so Idli's city is NULL. `INSERT INTO dish VALUES (...)` demands every column, in the table's order. One column too few, one too many, or the wrong order puts a value in the wrong cell. The list is longer, and it is safer.

`RETURNING` gives back the row that was inserted. It works from SQLite 3.35 onward. Older MySQL versions do not have it. It helps when the client needs a new id and the database creates that id. In this lesson the id is supplied by the lesson, and `RETURNING` is still here so you can see the result attached to the insert.

```sql
CREATE TABLE dish (
  id INT PRIMARY KEY,
  name TEXT NOT NULL,
  price INT NOT NULL,
  city TEXT
);
INSERT INTO dish (id, name, price, city) VALUES (1, 'Dosa', 80, 'Delhi');
INSERT INTO dish (id, name, price) VALUES (2, 'Idli', 40);
INSERT INTO dish VALUES (3, 'Chai', 20, 'Pune');
SELECT id, name, price, city FROM dish ORDER BY id;
```

**Expected output**

```output
id|name|price|city
1|Dosa|80|Delhi
2|Idli|40|NULL
3|Chai|20|Pune
```

Dry run. After the first insert the table holds only Dosa, with city Delhi. The second insert adds Idli with no city. The cell is NULL, not an empty string. The third insert supplies all four values in VALUES order: id 3, name Chai, price 20, city Pune. `ORDER BY id` fixes the order as 1, 2, 3.

```sql
CREATE TABLE dish (
  id INT PRIMARY KEY,
  name TEXT NOT NULL,
  price INT NOT NULL
);
INSERT INTO dish (id, name, price) VALUES (4, 'Poha', 30) RETURNING id, name;
```

**Expected output**

```output
id|name
4|Poha
```

Several rows can also go in one statement: `VALUES (1, 'Dosa', 80), (2, 'Idli', 40)`. One statement is one round trip. The JDBC chapter will show a batch, which sends several statements together. SQL alone is enough here.

```java MenuInsert.java run
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.Statement;

public class MenuInsert {
    static Connection open() throws Exception {
        return DriverManager.getConnection("jdbc:h2:mem:MenuInsert;DB_CLOSE_DELAY=-1", "sa", "");
    }
    static String cell(ResultSet rs, int i) throws Exception {
        String value = rs.getString(i);
        return rs.wasNull() ? "NULL" : value;
    }

    public static void main(String[] args) throws Exception {
        // real insert on H2, including a NULL city
        try (Connection c = open(); Statement st = c.createStatement()) {
            st.execute("CREATE TABLE dish (id INT PRIMARY KEY, name VARCHAR(40), price INT, city VARCHAR(40))");
            try (PreparedStatement ps = c.prepareStatement("INSERT INTO dish (id, name, price, city) VALUES (?, ?, ?, ?)")) {
                Object[][] rows = {{1, "Dosa", 80, "Delhi"}, {2, "Idli", 40, null}, {3, "Chai", 20, "Pune"}};
                for (Object[] row : rows) {
                    ps.setInt(1, (int) row[0]);
                    ps.setString(2, (String) row[1]);
                    ps.setInt(3, (int) row[2]);
                    if (row[3] == null) ps.setNull(4, java.sql.Types.VARCHAR);
                    else ps.setString(4, (String) row[3]);
                    ps.executeUpdate();
                }
            }
            System.out.println("id|name|price|city");
            try (PreparedStatement ps = c.prepareStatement("SELECT id, name, price, city FROM dish ORDER BY id");
                 ResultSet rs = ps.executeQuery()) {
                while (rs.next()) {
                    System.out.println(rs.getInt(1) + "|" + rs.getString(2) + "|" + rs.getInt(3) + "|" + cell(rs, 4));
                }
            }
        }
    }

}
```

**Expected output**

```output
id|name|price|city
1|Dosa|80|Delhi
2|Idli|40|NULL
3|Chai|20|Pune
```

## 2. SELECT and aliases

:::company
name: Uber
hi: Uber yeh khule mein karta hai: rider trip maangta hai aur paas ka driver accept karta hai. Diagram yahi dikhata hai: price ko rupees naam se dikha hai, table ka column badle bina.
en: Uber shows price under the name rupees without changing the table column. In public, a rider requests a trip and a nearby driver accepts it.
:::

:::steps
title: Rename the heading
subtitle: Like Uber showing price under a rupees heading
nodes: price | AS | rupees
captions: column | alias | heading
pill: ok | same 80
step: 1. Column | The value of price is 80 | focus: 0
step: 2. AS | The heading becomes rupees | focus: 1
step: 1. Table | On disk the column is still price | focus: 0
step: 3. rupees | In "Rename the heading", rupees is the last stop, after AS. The note "heading" is what you check on this stop: rupees means heading at this moment. | focus: 2
:::

### 2.1 A list, not a star

:::steps
title: A list, not a star
subtitle: Like a worked trace of A list, not a star
nodes: SELECT name, price | SELECT * | WHERE id = 1 | WHERE
captions: start | check | result | edge
pill: ok | trace
step: 1. SELECT name, price | brings only those two columns. | focus: 0
step: 2. SELECT * | A star is fine for looking around in a lesson. | focus: 1
step: 3. WHERE id = 1 | In a service, write the names, so a new column does not shift your column numbers. | focus: 2
step: 4. WHERE | The next chapter goes deeper on WHERE. | focus: 3
:::

`SELECT name, price` brings only those two columns. `SELECT *` brings every column. A star is fine for looking around in a lesson. In a service, write the names, so a new column does not shift your column numbers. `WHERE id = 1` keeps only one row. The next chapter goes deeper on `WHERE`. An equality test is enough here.

`AS` changes the heading, not the data. The value of `price AS rupees` is still 80. The table column is still called `price`. The next query does not recognize `rupees` until you write the alias again. An alias is a name on the result, not a name in the schema.

### 2.2 Expression in the list

`SELECT price, price + 10 AS with_tip` does the arithmetic in the result and leaves the table alone. Update is a separate statement. People mix the two and think SELECT changed the price. The price did not change. The second heading in the result is new. The old price is still on disk.

`ORDER BY` in this chapter sorts by id so the boxes stay stable. Without `ORDER BY`, the same rows can come back in the opposite order. Do not pin a test on that order.

```sql
CREATE TABLE dish (
  id INT PRIMARY KEY,
  name TEXT NOT NULL,
  price INT NOT NULL,
  city TEXT
);
INSERT INTO dish (id, name, price, city) VALUES (1, 'Dosa', 80, 'Delhi');
SELECT name AS dish_name, price AS rupees, price + 10 AS with_tip
FROM dish
WHERE id = 1;
```

**Expected output**

```output
dish_name|rupees|with_tip
Dosa|80|90
```

`with_tip` is 90 because the result added 10. After the `SELECT`, the price in the table is still 80. The next section changes it, with `UPDATE`.

## 3. UPDATE and the missing WHERE

:::company
name: Google Maps
hi: Google Maps yeh khule mein karta hai: koi jagah search karta hai aur map route dikhata hai. Diagram yahi dikhata hai: ek payment ki amount sirf uski id pe badle, saari rows pe nahi.
en: Google Maps changes one payment amount by its id, not every row. In public, a person searches a place and the map draws a route.
:::

:::steps
title: One row, or every row
subtitle: Like Google Maps changing the amount of only one payment id
nodes: WHERE id=1 | price 90 | other rows
captions: filter | new value | untouched
pill: warn | no WHERE
step: 2. With WHERE | Only id 1 has price 90 | focus: 1
step: 2. No match | id 99 changes nothing | focus: 1
step: 3. No WHERE | Every price becomes 10 | focus: 2
step: 1. WHERE id=1 | In "One row, or every row", WHERE id=1 is the first stop, before price 90. The note "filter" is what you check on this stop: WHERE id=1 means filter at this moment. | focus: 0
:::

### 3.1 A precise update

:::steps
title: A precise update
subtitle: Like a worked trace of A precise update
nodes: UPDATE dish SET price = 90 W | SET | WHERE | AND
captions: start | check | result | edge
pill: ok | trace
step: 1. UPDATE dish SET price = 90 W | does not sit between them. | focus: 0
step: 2. SET | This is an assignment, not a comparison. | focus: 1
step: 3. WHERE | means "make it 90", not "check that it is 90". | focus: 2
step: 4. AND | If matches no row, the statement quietly changes 0 rows. | focus: 3
:::

`UPDATE dish SET price = 90 WHERE id = 1` touches only id 1. `SET` is the new value. `WHERE` chooses the rows. `AND` does not sit between them. This is an assignment, not a comparison. `SET price = 90` means "make it 90", not "check that it is 90".

If `WHERE` matches no row, the statement quietly changes 0 rows. There is no error. After an update aimed at id 99, the price of id 1 is still 80. "The query ran" does not mean "the change you pictured happened". Read the later state with `SELECT`.

```sql
CREATE TABLE dish (id INT PRIMARY KEY, name TEXT NOT NULL, price INT NOT NULL);
INSERT INTO dish VALUES (1, 'Dosa', 80), (2, 'Idli', 40), (3, 'Chai', 20);
UPDATE dish SET price = 90 WHERE id = 1;
SELECT id, price FROM dish ORDER BY id;
```

**Expected output**

```output
id|price
1|90
2|40
3|20
```

Earlier state: 80, 40, 20. Later state: 90, 40, 20. Only the first row changed. Idli and Chai are the same.

```sql
CREATE TABLE dish (id INT PRIMARY KEY, price INT NOT NULL);
INSERT INTO dish VALUES (1, 80);
UPDATE dish SET price = 1 WHERE id = 99;
SELECT id, price FROM dish ORDER BY id;
```

**Expected output**

```output
id|price
1|80
```

### 3.2 The disaster

Leave out `WHERE` and `SET` applies to every row. Both dishes become price 10, even though they were 80 and 40. The engine does not treat that as a mistake. You asked it to set every price to 10. In production that one statement makes the whole menu cheap.

Ways to stay safe: first run `SELECT` with the same `WHERE` and count the rows. Then write the `UPDATE`. Run it in a transaction and commit after you have checked with `SELECT`. The transactions chapter shows `ROLLBACK`. Here the disaster is on sample data on purpose, so the danger is plain to see.

```sql
CREATE TABLE dish (id INT PRIMARY KEY, name TEXT NOT NULL, price INT NOT NULL);
INSERT INTO dish VALUES (1, 'Dosa', 80), (2, 'Idli', 40);
UPDATE dish SET price = 10;
SELECT id, price FROM dish ORDER BY id;
```

**Expected output**

```output
id|price
1|10
2|10
```

> Keep this: `UPDATE` without `WHERE` is the whole table. First count that same filter with `SELECT`.

## 4. DELETE, DROP, and TRUNCATE

:::company
name: Zomato
hi: Zomato yeh khule mein karta hai: diner restaurant se order karta hai aur delivery partner wahi order laata hai. Diagram yahi dikhata hai: ek band dish ki row hata hai aur menu table ko zinda rakhta hai.
en: Zomato removes one closed dish and leave the menu table in place. In public, a diner orders from a restaurant and a delivery partner brings that order.
:::

:::steps
title: Row gone, shape stays
subtitle: Like Zomato removing one dish and keeping the menu table
nodes: DELETE | empty | DROP
captions: one row | zero rows | no table
pill: bad | shape gone
step: 1. DELETE WHERE | Only id 3 goes | focus: 0
step: 1. DELETE all | Rows 0, the table stays | focus: 0
step: 3. DROP | No table remains in the catalog | focus: 2
step: 2. empty | In "Row gone, shape stays", empty sits between DELETE and DROP. The note "zero rows" is what you check on this stop: empty means zero rows at this moment. | focus: 1
:::

### 4.1 Delete is a row filter

:::steps
title: Delete is a row filter
subtitle: Like a worked trace of Delete is a row filter
nodes: DELETE FROM dish WHERE id =  | DELETE | UPDATE ... SET city = NULL | DELETE FROM dish
captions: start | check | result | edge
pill: ok | trace
step: 1. DELETE FROM dish WHERE id = | Clearing one column is UPDATE SET NULL, which is a different statement from delete. | focus: 0
step: 2. DELETE | without removes every row. | focus: 1
step: 3. UPDATE ... SET city = NULL | The table is still there. | focus: 2
step: 4. DELETE FROM dish | You can insert a new row. | focus: 3
:::

`DELETE FROM dish WHERE id = 3` removes only Chai. Dosa and Idli stay. `DELETE` has no column list. The whole row goes. Clearing one column is `UPDATE ... SET city = NULL`, which is a different statement from delete.

`DELETE FROM dish` without `WHERE` removes every row. `COUNT(*)` is 0. The table is still there. You can insert a new row. That is "empty the table, keep the shape".

```sql
CREATE TABLE dish (id INT PRIMARY KEY, name TEXT NOT NULL, price INT NOT NULL);
INSERT INTO dish VALUES (1, 'Dosa', 80), (2, 'Idli', 40), (3, 'Chai', 20);
DELETE FROM dish WHERE id = 3;
SELECT id, name FROM dish ORDER BY id;
```

**Expected output**

```output
id|name
1|Dosa
2|Idli
```

```sql
CREATE TABLE dish (id INT PRIMARY KEY, name TEXT);
INSERT INTO dish VALUES (1, 'Dosa'), (2, 'Idli');
DELETE FROM dish;
SELECT COUNT(*) AS n FROM dish;
```

**Expected output**

```output
n
0
```

### 4.2 DROP and the word TRUNCATE

`DROP TABLE dish` removes the shape from the catalog. After that, `SELECT` on that table fails. The script below does not fail, because it asks `sqlite_master` whether the name `dish` is still there. The result has a header and no data line. The table is gone.

`TRUNCATE TABLE` exists in MySQL and PostgreSQL. SQLite has no such command, so this page does not run it just to show an error. The idea is to empty the table and keep the shape, and on many engines it is faster than `DELETE` because it writes less row-by-row undo. In MySQL, `TRUNCATE` often commits implicitly, so an open transaction can end right there. In PostgreSQL, `TRUNCATE` can sit inside a transaction. Whether an identity column resets depends on the engine. On SQLite the same intent is `DELETE FROM dish`, with no promise that a counter resets.

```sql
CREATE TABLE dish (id INT PRIMARY KEY, name TEXT);
INSERT INTO dish VALUES (1, 'Dosa');
DROP TABLE dish;
SELECT name FROM sqlite_master WHERE type = 'table' AND name = 'dish';
```

**Expected output**

```output
name
```

```java DeleteOne.java run
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.Statement;

public class DeleteOne {
    static Connection open() throws Exception {
        return DriverManager.getConnection("jdbc:h2:mem:DeleteOne;DB_CLOSE_DELAY=-1", "sa", "");
    }
    static String cell(ResultSet rs, int i) throws Exception {
        String value = rs.getString(i);
        return rs.wasNull() ? "NULL" : value;
    }

    public static void main(String[] args) throws Exception {
        // delete id 3 on H2, then read who remains
        try (Connection c = open(); Statement st = c.createStatement()) {
            st.execute("CREATE TABLE dish (id INT PRIMARY KEY, name VARCHAR(40))");
            try (PreparedStatement ps = c.prepareStatement("INSERT INTO dish (id, name) VALUES (?, ?)")) {
                ps.setInt(1, 1); ps.setString(2, "Dosa"); ps.executeUpdate();
                ps.setInt(1, 2); ps.setString(2, "Idli"); ps.executeUpdate();
                ps.setInt(1, 3); ps.setString(2, "Chai"); ps.executeUpdate();
            }
            try (PreparedStatement ps = c.prepareStatement("DELETE FROM dish WHERE id = ?")) {
                ps.setInt(1, 3);
                ps.executeUpdate();
            }
            System.out.println("id|name");
            int left = 0;
            try (PreparedStatement ps = c.prepareStatement("SELECT id, name FROM dish ORDER BY id");
                 ResultSet rs = ps.executeQuery()) {
                while (rs.next()) {
                    System.out.println(rs.getInt(1) + "|" + rs.getString(2));
                    left++;
                }
            }
            System.out.println("left");
            System.out.println(left);
        }
    }

}
```

**Expected output**

```output
id|name
1|Dosa
2|Idli
left
2
```

## 5. A full CRUD story

:::company
name: Swiggy
hi: Swiggy yeh khule mein karta hai: customer khana order karta hai, restaurant accept karta hai, aur delivery partner wahi order le jaata hai. Diagram yahi dikhata hai: ek sku banaye, price badle, aur band size ki row hataye.
en: Swiggy creates a sku, change its price, and remove a closed size. In public, a customer places a food order, the restaurant accepts it, and a delivery partner carries that order.
:::

:::steps
title: One sku, three verbs
subtitle: Like Swiggy writing a sku, changing the price, then removing it
nodes: INSERT 500 | UPDATE 450 | DELETE
captions: created | priced | gone
pill: ok | final one row
step: 1. Insert | Kurta starts at 500 | focus: 0
step: 2. Update | Id 1 is now 450 | focus: 1
step: 3. Delete | Id 2 is gone, id 1 remains | focus: 2
:::

### 5.1 Before and after on paper

:::steps
title: Before and after on paper
subtitle: Like a worked trace of Before and after on paper
nodes: id | Before | and | after
captions: start | check | result | edge
pill: ok | trace
step: 1. id | After the insert there are two rows: Kurta at 500 and Shirt at 700. | focus: 0
step: 2. Before | The update sets id 1 to 450. | focus: 1
step: 3. and | The final table holds only Kurta at 450. | focus: 2
step: 4. after | Write the whole table after each verb. | focus: 3
:::

The table starts empty. After the insert there are two rows: Kurta at 500 and Shirt at 700. The update sets id 1 to 450. Shirt stays at 700. The delete removes id 2. The final table holds only Kurta at 450. Write the whole table after each verb. The output shows only the end. The middle states are yours to track, so you do not memorize only the last line.

`id` is the primary key, so the update and the delete pick by that key. Updating by name is dangerous when two rows share a name. Both rows would change. Picking by the key promises one row, as long as the key is truly unique.

### 5.2 What this chapter did not do

:::steps
title: What this chapter did not do
subtitle: Like a worked trace of What this chapter did not do
nodes: WHERE | = | AND | LIKE
captions: start | check | result | edge
pill: ok | trace
step: 1. WHERE | AND, LIKE, and IS NULL are in the next chapter. | focus: 0
step: 2. = | connects two tables later. | focus: 1
step: 3. AND | One UPDATE does not join two tables directly in SQLite the way some engines offer UPDATE FROM. | focus: 2
step: 4. LIKE | When two tables must change, first pull the ids with a select, then update, and keep the work in a transaction. | focus: 3
:::

Here `WHERE` is only `=`. `AND`, `LIKE`, and `IS NULL` are in the next chapter. `JOIN` connects two tables later. One `UPDATE` does not join two tables directly in SQLite the way some engines offer `UPDATE ... FROM`. When two tables must change, first pull the ids with a select, then update, and keep the work in a transaction.

Autocommit means each statement is its own commit. The lesson scripts run in that mode. A wrong update becomes final at once. `BEGIN` stops that final step and leaves room for a rollback. That belongs to the transactions chapter.

```sql
CREATE TABLE sku (
  id INT PRIMARY KEY,
  name TEXT NOT NULL,
  price INT NOT NULL
);
INSERT INTO sku VALUES (1, 'Kurta', 500), (2, 'Shirt', 700);
UPDATE sku SET price = 450 WHERE id = 1;
DELETE FROM sku WHERE id = 2;
SELECT id, name, price FROM sku ORDER BY id;
```

**Expected output**

```output
id|name|price
1|Kurta|450
```

> Keep this: INSERT creates a row, SELECT reads, UPDATE changes, DELETE removes a row, and DROP removes the table. Update and delete without WHERE apply to every row.

## Summary

- **1. CREATE and INSERT.** `CREATE TABLE` writes the columns, the types, and the rules.
- **2. SELECT and aliases.** `SELECT name, price` brings only those two columns.
- **3. UPDATE and the missing WHERE.** `UPDATE dish SET price = 90 WHERE id = 1` touches only id 1.
- **4. DELETE, DROP, and TRUNCATE.** `DELETE FROM dish WHERE id = 3` removes only Chai.
- **5. A full CRUD story.** After the insert there are two rows: Kurta at 500 and Shirt at 700.
- `UPDATE` without `WHERE` is the whole table. First count that same filter with `SELECT`.
- INSERT creates a row, SELECT reads, UPDATE changes, DELETE removes a row, and DROP removes the table. Update and delete without WHERE apply to every row.
## Practice Questions

1. Why is city NULL in `INSERT INTO dish (id, name, price) VALUES (2, 'Idli', 40)`?

:::answer
**Answer:** City is NULL because the `INSERT` never listed the `city` column. Idli's row is `2|Idli|40|NULL`.

1. The table has `city`, and that column has no default. A column left out of the insert list, with no default, stays NULL. NULL means no value was given. It is not an empty string.
2. The statement writes `(id, name, price)` and the values `(2, 'Idli', 40)`. Three values go into three columns. City is not in that mapping.
3. `NOT NULL` is on name and price, not on city. A missing city is allowed. The primary key is `id`. A primary key is the column that identifies a row.
4. The second result line is this Idli. Dosa's city is Delhi because that insert supplied a city. Chai's city is Pune because `VALUES` filled all four columns.

```sql
CREATE TABLE dish (
  id INT PRIMARY KEY,
  name TEXT NOT NULL,
  price INT NOT NULL,
  city TEXT
);
INSERT INTO dish (id, name, price, city) VALUES (1, 'Dosa', 80, 'Delhi');
INSERT INTO dish (id, name, price) VALUES (2, 'Idli', 40);
INSERT INTO dish VALUES (3, 'Chai', 20, 'Pune');
SELECT id, name, price, city FROM dish ORDER BY id;
```

**Expected output**

```output
id|name|price|city
1|Dosa|80|Delhi
2|Idli|40|NULL
3|Chai|20|Pune
```

**Edges:** Supplying `''` for city stores empty text, not NULL. Leaving out a `NOT NULL` column raises `NOT NULL constraint failed`. A default of `Delhi` makes a missing city Delhi, not NULL. A second Idli with the same id raises `UNIQUE constraint failed`.
:::

2. Does `price AS rupees` change the table column name, or only the result heading?

:::answer
**Answer:** `price AS rupees` changes only the result heading. The table column stays `price`, and the value `80` is the same in both queries.

1. `AS` gives the result column a new name. The first query's heading is `rupees`. That does not edit the table definition.
2. The second query, with no `AS`, shows the heading `price`. The value is `80` again. The name on disk is `price`.
3. `price + 10` is a new figure, `90`, and it exists only in the result. There was no `UPDATE`.
4. `WHERE id = 1` selects Dosa. Idli is not in this result. The primary key is `id`. A primary key is the column that identifies a row.

```sql
CREATE TABLE dish (
  id INT PRIMARY KEY,
  name TEXT NOT NULL,
  price INT NOT NULL,
  city TEXT
);
INSERT INTO dish (id, name, price, city) VALUES (1, 'Dosa', 80, 'Delhi');
SELECT name AS dish_name, price AS rupees, price + 10 AS with_tip
FROM dish
WHERE id = 1;
SELECT price FROM dish WHERE id = 1;
```

**Expected output**

```output
dish_name|rupees|with_tip
Dosa|80|90

price
80
```

**Edges:** An empty table prints only headers for both queries, and the heading `rupees` still belongs to that query. `UPDATE dish SET rupees = 1` after `AS` fails, because the table has no column named `rupees`. A NULL price is not allowed in this table. On two rows, `AS` keeps the same heading for every result row.
:::

3. After `UPDATE dish SET price = 90 WHERE id = 1`, what price does Idli keep if it was 40 before?

:::answer
**Answer:** Idli's price stays `40`. The `UPDATE` sets only id `1` to `90`, and that row is Dosa.

1. At the start, id `1` has price `80` and id `2` has price `40`. Id `2` is Idli.
2. `UPDATE dish SET price = 90 WHERE id = 1` touches rows whose id is `1`. Only Dosa matches.
3. Idli's id is `2`. The `WHERE` never selects her, so `40` stays as it was.
4. The result is `1|90` and `2|40`. The primary key `id` keeps the update on one row. A primary key is the column that identifies a row.

```sql
CREATE TABLE dish (id INT PRIMARY KEY, name TEXT NOT NULL, price INT NOT NULL);
INSERT INTO dish VALUES (1, 'Dosa', 80), (2, 'Idli', 40);
UPDATE dish SET price = 90 WHERE id = 1;
SELECT id, name, price FROM dish ORDER BY id;
```

**Expected output**

```output
id|name|price
1|Dosa|90
2|Idli|40
```

**Edges:** Remove the `WHERE` and Idli becomes `90` too. On an empty table the update touches `0` rows. Setting id `1` to `90` a second time leaves the value as it is. Setting `price` to NULL raises `NOT NULL constraint failed` and leaves the old `40` in place.
:::

4. If `WHERE id = 99` matches no row, does the update raise an error or stay quiet?

:::answer
**Answer:** The update stays quiet. There is no error. `rows_changed` is `0` and the price stays `80`.

1. The table holds only id `1`, price `80`. `WHERE id = 99` matches no row.
2. `UPDATE` does not throw when nothing matches. It writes zero rows. `changes()` reports that statement's count as `0`.
3. The later `SELECT` still shows `1|80`. No new row `99` was created.
4. Staying quiet is success, not a signal that a row was found. The count of changed rows has to be read separately.

```sql
CREATE TABLE dish (id INT PRIMARY KEY, price INT NOT NULL);
INSERT INTO dish VALUES (1, 80);
UPDATE dish SET price = 1 WHERE id = 99;
SELECT changes() AS rows_changed;
SELECT id, price FROM dish ORDER BY id;
```

**Expected output**

```output
rows_changed
0

id|price
1|80
```

**Edges:** An empty table also reports `rows_changed` `0` and no error. An update of id `1` reports `1`. An update that breaks a `CHECK` does not stay quiet. It raises an error and leaves the old price. Two rows that both miss id `99` still report `0`.
:::

5. After `DELETE FROM dish` with no `WHERE`, what is `COUNT(*)`, and where is the table?

:::answer
**Answer:** `COUNT(*)` is `0`. The table is still present in `sqlite_master` under the name `dish`. The rows are gone and the shape remains.

1. `DELETE FROM dish` with no `WHERE` removes every row. Both Dosa and Idli go.
2. `COUNT(*)` counts the rows that remain. There are zero rows, so the count is `0`. An empty table's count is `0`, not NULL.
3. `sqlite_master` is the catalog. A line with `type = 'table'` and name `dish` is still there. This was not a `DROP`.
4. A later `INSERT` can use this same table. Building a new table is not required.

```sql
CREATE TABLE dish (id INT PRIMARY KEY, name TEXT);
INSERT INTO dish VALUES (1, 'Dosa'), (2, 'Idli');
DELETE FROM dish;
SELECT COUNT(*) AS n FROM dish;
SELECT name FROM sqlite_master WHERE type = 'table' AND name = 'dish';
```

**Expected output**

```output
n
0

name
dish
```

**Edges:** A delete with `WHERE id = 99` also stays quiet, and the count stays `2`. A second `DELETE` with no `WHERE` returns `0` again and no error. An id removed from a primary key can be inserted again, unless a separate auto-increment rule says otherwise. A primary key is the column that identifies a row. After `DROP`, this same catalog query prints only a header.
:::

6. Why does `dish` not show in `sqlite_master` after `DROP TABLE`? Why does `TRUNCATE` not run in SQLite?

:::answer
**Answer:** After `DROP TABLE`, `dish` does not show in `sqlite_master`. The query prints only the header `name`. `TRUNCATE` does not run in SQLite, because the message is `near "TRUNCATE": syntax error`.

1. `DROP TABLE` removes the object from the catalog. The shape goes with the rows.
2. `SELECT name FROM sqlite_master ...` still runs after the table is gone. There is no data line. The name did not match.
3. `DELETE` removes only rows and leaves the name in the catalog. `DROP` takes the name as well. That is why the two are different.
4. `TRUNCATE TABLE` is the emptying command in MySQL and PostgreSQL. SQLite does not know that word, so it stops with a syntax error. That failing statement is not in the checked script. The form that runs in SQLite is `DELETE FROM dish`.

```sql
CREATE TABLE dish (id INT PRIMARY KEY, name TEXT);
INSERT INTO dish VALUES (1, 'Dosa');
DROP TABLE dish;
SELECT name FROM sqlite_master WHERE type = 'table' AND name = 'dish';
```

**Expected output**

```output
name
```

**Edges:** A second `DROP TABLE dish` says `no such table`. `DROP TABLE IF EXISTS dish` stays quiet the second time. Dropping an empty table still removes the name from the catalog. A view name does not pass the `type = 'table'` filter. After `DELETE`, this same query still shows `dish`.
:::

## Assignment

Write `SkuStory.java`. Write the three states on paper, then let the code print only the final state. Insert: id 1 Kurta 500, id 2 Shirt 700. Update: the price of id 1 becomes 450. Delete: id 2. The output should hold only the remaining row, then a line `rows` and `1`. Keep the public class name and the file name the same.

```text
id|name|price
1|Kurta|450
rows
1
```

## Q&A

:::qa
Why write a column list in INSERT when VALUES works without a list?
---
Without a list, VALUES demands every column of the table, in that order. If a new column appears in the middle, your old statement puts a value in the wrong cell, or it fails. A list ties each value to a name.

Leave a nullable column off the list and NULL is stored. Leave off a NOT NULL column and the insert fails. Leaving a column out is safe only when NULL or a default is truly acceptable.
:::

:::qa
The UPDATE ran. Why is the price still the old one?
---
`WHERE` may have chosen no row. A wrong id, or a type that does not match, updates zero rows and raises no error. "Statement success" only says the syntax was fine.

Always run `SELECT` with that same filter first. The number of rows you see is the number that will be updated. If you expected one row and ten came back, the `WHERE` is too loose. Do not run the update then.
:::

:::qa
What is the difference between DELETE and DROP?
---
`DELETE` removes rows. The table, the columns, and the indexes stay. Even without WHERE, the shape stays and the count becomes zero. `DROP TABLE` erases the shape from the catalog. The next SELECT on that name fails.

`TRUNCATE` is the name many server engines use for a fast empty. SQLite does not know that command. There, `DELETE FROM table` is the same intent. On MySQL, TRUNCATE can also commit. Do not run it unnoticed in the middle of a transaction.
:::

:::qa
SELECT showed price + 10. Why did the table not change?
---
`SELECT` reads. An expression is one column of the result. The row on disk stays as it was. Changing it needs `UPDATE ... SET`, and that statement needs a `WHERE`.

That is why a report query is the smaller risk, and an update is the larger one. A report can show a wrong number. An update writes a wrong number. Count the filter before you write.
:::

:::qa
What does a primary key do the second time you use the same id?
---
The insert fails. SQLite's message is `UNIQUE constraint failed`. Two rows cannot share one id. You must supply a new id, or update the old row.

The application should catch that error. A quiet retry without a new id repeats the same failure. The JDBC chapter shows `SQLException`. Here it is enough to know the rule lives inside the database, not only inside an if in your code.
:::

:::qa
What is RETURNING for?
---
After an insert or an update, the client wants the row that was just written. A second SELECT can race if someone else changes the row in between. `RETURNING` is the result of that same statement.

SQLite supports it. Older MySQL did not. When you move from one engine to another, check this clause. The lesson fetched the id and the name of `Poha` with this clause.
:::
