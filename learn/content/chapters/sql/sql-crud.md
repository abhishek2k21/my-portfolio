---
title: SQL CRUD
slug: sql-crud
section: sql
description: CREATE, INSERT, SELECT, UPDATE, DELETE, aur DROP ka row-by-row dry run.
tags: [sql, crud, insert, update, delete]
---

## Introduction

CRUD chaar kaam hain: Create, Read, Update, Delete. SQL mein yeh `INSERT`, `SELECT`, `UPDATE`, aur `DELETE` hain. Table ka shape `CREATE TABLE` se banta hai, jo DDL hai. Rows DML se badalte hain. Is chapter ka database chhota hai: teen dishes, taaki har row aankh se dikhe.

Paanch sawal hain. Insert mein column list aur chhodi hui value ka kya hota hai? `SELECT` alias kya badalta hai? `UPDATE` bina `WHERE` ke saari rows kyun likh deta hai? `DELETE` aur `DROP` mein kaun table ko zinda chhodta hai? SQLite mein `TRUNCATE` kyun nahi milta?

Scripts SQLite pe chalti hain. Output boxes wahi hain jo build milata hai. `Dosa` 80 rupaye ek lesson price hai, kisi app ka menu nahi. Pehle [DBMS Basics](../dbms-basics/) padho agar NULL aur schema abhi naye hon. Filter agle chapter [Filtering & Sorting](../filtering-sorting/) mein khulega.

## 1. CREATE and INSERT

:::company
name: IRCTC
hi: IRCTC yeh khule mein karta hai: passenger train book karta hai aur site us booking ka PNR dikhati hai. Diagram yahi dikhata hai: ek nayi dish ko ek INSERT se menu table mein daal hai.
en: IRCTC adds a new dish with one INSERT into a menu table. In public, a passenger books a train and the site shows that booking's PNR.
:::

:::steps
title: A row is born
subtitle: Jaise IRCTC menu mein ek dish ki row likhe
nodes: CREATE | INSERT | Row
captions: shape | values | stored
pill: ok | 3 rows
step: 1. Shape | id, name, price, city | focus: 0
step: 2. Values | Dosa, Idli, Chai | focus: 1
step: 3. Missing city | Idli ki city NULL hai | focus: 2
:::

### 1.1 Shape first

:::steps
title: Shape first
subtitle: Jaise Shape first ko chhote example se trace karo
nodes: CREATE TABLE | id INT PRIMARY KEY | name TEXT NOT NULL | price INT NOT NULL
captions: shuru | check | result | edge
pill: ok | trace
step: 1. CREATE TABLE | columns, types, aur rules likhta hai. | focus: 0
step: 2. id INT PRIMARY KEY | har id ko alag aur zaroori banata hai. | focus: 1
step: 3. name TEXT NOT NULL | city ko optional chhodta hai, isliye NULL ja sakta hai. | focus: 2
step: 4. price INT NOT NULL | String literal single quote mein hota hai: 'Dosa'. | focus: 3
:::

`CREATE TABLE` columns, types, aur rules likhta hai. `id INT PRIMARY KEY` har id ko alag aur zaroori banata hai. `name TEXT NOT NULL` khaali naam rokta hai. `price INT NOT NULL` price maangta hai. `city TEXT` city ko optional chhodta hai, isliye NULL ja sakta hai.

String literal single quote mein hota hai: `'Dosa'`. Number quote mein nahi hota: `80`. Agar aap `'80'` likho to woh text hai. Compare kabhi chal bhi jaaye, index aur sum baad mein tadakna shuru kar dete hain. Comment `--` se line ke ant tak hota hai. Runner comment ko query nahi maanta.

Doosri baar wahi `id` insert karoge to engine `UNIQUE constraint failed` kehti hai. Woh script yahan success box mein nahi hai, kyunki woh error pe rukti hai. Sahi reaction yeh hai: naya id do, purani row ko `UPDATE` karo.

### 1.2 Column list, full row, and RETURNING

Column list likhne se aap order khud chunte ho, aur chhodi hui nullable column NULL ban jaati hai. `INSERT INTO dish (id, name, price)` city ko nahi bhejta, isliye Idli ki city NULL hai. `INSERT INTO dish VALUES (...)` har column maangta hai, table ke order mein. Ek column kam ya zyada, ya galat order, galat cell mein value daal deta hai. List likhna lambi hai aur surakshit hai.

`RETURNING` insert ki hui row wapas deta hai. SQLite 3.35 ke baad yeh chalta hai. MySQL mein purane versions mein yeh nahi hota. Jab client ko nayi id chahiye ho aur id database banaye, tab yeh kaam aata hai. Is lesson mein id hum khud de rahe hain, phir bhi `RETURNING` dikhta hai taaki aap result ko insert se juda dekho.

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

Dry run. Pehli insert ke baad table mein sirf Dosa hai, city Delhi. Doosri insert Idli ko city ke bina daalti hai. Cell NULL hai, khaali string nahi. Teesri insert chaaron values VALUES order mein deti hai: id 3, name Chai, price 20, city Pune. `ORDER BY id` 1, 2, 3 pakka karta hai.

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

Kai rows ek statement mein bhi ja sakti hain: `VALUES (1, 'Dosa', 80), (2, 'Idli', 40)`. Ek statement ek round trip hai. JDBC chapter batch dikhayega, jo kai statements ko ek saath bhejta hai. Yahan SQL hi kaafi hai.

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
subtitle: Jaise Uber price ko rupees ke heading se dikhaye
nodes: price | AS | rupees
captions: column | alias | heading
pill: ok | same 80
step: 1. Column | price ki value 80 hai | focus: 0
step: 2. AS | Heading rupees ban jaati hai | focus: 1
step: 1. Table | Disk pe column ab bhi price hai | focus: 0
step: 3. rupees | "Rename the heading" mein rupees aakhri stop hai, AS ke baad. Neeche likha "heading" batata hai ki is stop pe kya dekhna hai: rupees ka matlab yahan heading hai. | focus: 2
:::

### 2.1 A list, not a star

:::steps
title: A list, not a star
subtitle: Jaise A list, not a star ko chhote example se trace karo
nodes: SELECT name, price | SELECT * | WHERE id = 1 | WHERE
captions: shuru | check | result | edge
pill: ok | trace
step: 1. SELECT name, price | sirf woh do columns laata hai. | focus: 0
step: 2. SELECT * | Star lesson mein dekhne ke liye theek hai. | focus: 1
step: 3. WHERE id = 1 | Service mein naam likho, taaki naya column aapke column number ko na khiska de. | focus: 2
step: 4. WHERE | Agle chapter mein gehra hoga. | focus: 3
:::

`SELECT name, price` sirf woh do columns laata hai. `SELECT *` sab laata hai. Star lesson mein dekhne ke liye theek hai. Service mein naam likho, taaki naya column aapke column number ko na khiska de. `WHERE id = 1` sirf ek row rakhta hai. Agle chapter mein `WHERE` gehra hoga. Yahan barabar wala test kaafi hai.

`AS` heading badalta hai, data nahi. `price AS rupees` ki value ab bhi 80 hai. Table ka column ab bhi `price` kehlata hai. Agli query `rupees` ko tab tak nahi pehchanti jab tak aap dubara alias na do. Alias result ka naam hai, schema ka nahi.

### 2.2 Expression in the list

`SELECT price, price + 10 AS with_tip` ek hisaab result mein karta hai aur table ko nahi chhedta. Update alag statement hai. Log in dono ko mila dete hain aur sochte hain SELECT ne price badal di. Nahi badli. Result ki doosri heading nayi hai. Disk pe purani price padi hai.

`ORDER BY` is chapter mein id se lagata hai taaki boxes stable rahein. Bina `ORDER BY` ke wahi rows ulta order mein aa sakti hain. Test ko us pe mat tikao.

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

`with_tip` 90 hai kyunki result ne 10 joda. `SELECT` ke baad table ki price ab bhi 80 hai. Agli section use badlegi, `UPDATE` se.

## 3. UPDATE and the missing WHERE

:::company
name: Google Maps
hi: Google Maps yeh khule mein karta hai: koi jagah search karta hai aur map route dikhata hai. Diagram yahi dikhata hai: ek payment ki amount sirf uski id pe badle, saari rows pe nahi.
en: Google Maps changes one payment amount by its id, not every row. In public, a person searches a place and the map draws a route.
:::

:::steps
title: One row, or every row
subtitle: Jaise Google Maps sirf ek payment id ka amount badle
nodes: WHERE id=1 | price 90 | other rows
captions: filter | new value | untouched
pill: warn | no WHERE
step: 2. With WHERE | Sirf id 1 ki price 90 | focus: 1
step: 2. No match | id 99 kuch nahi badalta | focus: 1
step: 3. No WHERE | Har price 10 ho jaati hai | focus: 2
step: 1. WHERE id=1 | "One row, or every row" mein WHERE id=1 pehla stop hai, price 90 se pehle. Neeche likha "filter" batata hai ki is stop pe kya dekhna hai: WHERE id=1 ka matlab yahan filter hai. | focus: 0
:::

### 3.1 A precise update

:::steps
title: A precise update
subtitle: Jaise A precise update ko chhote example se trace karo
nodes: UPDATE dish SET price = 90 W | SET | WHERE | AND
captions: shuru | check | result | edge
pill: ok | trace
step: 1. UPDATE dish SET price = 90 W | Yeh assignment hai, comparison nahi. | focus: 0
step: 2. SET | ka matlab "90 kar do" hai, "check karo 90 hai" nahi. | focus: 1
step: 3. WHERE | Agar kisi row se na miley, statement chup chaap 0 rows badalti hai. | focus: 2
step: 4. AND | Id 99 pe update ke baad id 1 ki price 80 hi rehti hai. | focus: 3
:::

`UPDATE dish SET price = 90 WHERE id = 1` sirf id 1 ko chhuta hai. `SET` nayi value hai. `WHERE` kaun si rows. Dono ke beech `AND` nahi aata. Yeh assignment hai, comparison nahi. `SET price = 90` ka matlab "90 kar do" hai, "check karo 90 hai" nahi.

Agar `WHERE` kisi row se na miley, statement chup chaap 0 rows badalti hai. Error nahi. Id 99 pe update ke baad id 1 ki price 80 hi rehti hai. Isliye "query chali" ka matlab "jo tum soch rahe the woh hua" nahi hai. `SELECT` se baad ki state dekho.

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

Pehle state: 80, 40, 20. Baad ki state: 90, 40, 20. Sirf pehli row badli. Idli aur Chai wahi hain.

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

`WHERE` bhool gaye to `SET` har row pe lagta hai. Do dishes ki price 10 ho jaati hai, chahe pehle 80 aur 40 thi. Engine yeh galat nahi maanti. Aapne kaha tha: sabki price 10 karo. Production mein yeh ek hi statement poora menu sasta kar deti hai.

Bachtne ke tareeke: pehle `SELECT` usi `WHERE` ke saath chalao aur rows gino. Phir `UPDATE` likho. Transaction mein chalao aur `SELECT` ke baad commit karo. Transactions chapter `ROLLBACK` dikhata hai. Yahan hum disaster ko sample data pe jaan boojh kar dikha rahe hain, taaki darr seedha dikhe.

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

> Yaad rakho: `UPDATE` bina `WHERE` ke poori table hai. Pehle wahi filter `SELECT` se gino.

## 4. DELETE, DROP, and TRUNCATE

:::company
name: Zomato
hi: Zomato yeh khule mein karta hai: diner restaurant se order karta hai aur delivery partner wahi order laata hai. Diagram yahi dikhata hai: ek band dish ki row hata hai aur menu table ko zinda rakhta hai.
en: Zomato removes one closed dish and leave the menu table in place. In public, a diner orders from a restaurant and a delivery partner brings that order.
:::

:::steps
title: Row gone, shape stays
subtitle: Jaise Zomato ek dish hataye aur menu table rakhe
nodes: DELETE | empty | DROP
captions: one row | zero rows | no table
pill: bad | shape gone
step: 1. DELETE WHERE | Sirf id 3 jaati hai | focus: 0
step: 1. DELETE all | Rows 0, table rehti hai | focus: 0
step: 3. DROP | Catalog mein table nahi bachti | focus: 2
step: 2. empty | "Row gone, shape stays" mein empty DELETE aur DROP ke beech hai. Neeche likha "zero rows" batata hai ki is stop pe kya dekhna hai: empty ka matlab yahan zero rows hai. | focus: 1
:::

### 4.1 Delete is a row filter

:::steps
title: Delete is a row filter
subtitle: Jaise Delete is a row filter ko chhote example se trace karo
nodes: DELETE FROM dish WHERE id =  | DELETE | UPDATE ... SET city = NULL | WHERE
captions: shuru | check | result | edge
pill: ok | trace
step: 1. DELETE FROM dish WHERE id = | Dosa aur Idli rehte hain. | focus: 0
step: 2. DELETE | ka koi column list nahi hota. | focus: 1
step: 3. UPDATE ... SET city = NULL | Ek column khali karna hai, delete nahi. | focus: 2
step: 4. WHERE | Bina ke har row hata deta hai. | focus: 3
:::

`DELETE FROM dish WHERE id = 3` sirf Chai hatati hai. Dosa aur Idli rehte hain. `DELETE` ka koi column list nahi hota. Poori row jaati hai. Ek column khali karna `UPDATE ... SET city = NULL` hai, delete nahi.

Bina `WHERE` ke `DELETE FROM dish` har row hata deta hai. `COUNT(*)` 0 hota hai. Table phir bhi maujood hai. Aap nayi insert kar sakte ho. Yahi "empty the table, keep the shape" hai.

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

`DROP TABLE dish` shape ko catalog se hata deta hai. Uske baad `SELECT` us table pe fail hota hai. Neeche wala script fail nahi hota, kyunki woh `sqlite_master` se poochta hai ki naam `dish` bacha hai ya nahi. Result ka header hai aur koi data line nahi. Table gayab hai.

`TRUNCATE TABLE` MySQL aur PostgreSQL mein hota hai. SQLite mein yeh command nahi hai, isliye yahan chala kar error nahi dikhaya ja raha. Matlab: table khali karo, shape rakho, aur kai engines mein yeh `DELETE` se tez hota hai kyunki woh row-by-row undo kam likhta hai. MySQL mein `TRUNCATE` aksar implicitly commit ho jaata hai, yaani pehle ka transaction wahin band ho sakta hai. PostgreSQL mein `TRUNCATE` transaction ke andar ho sakta hai. Identity column reset hona engine pe depend karta hai. SQLite pe wahi irada `DELETE FROM dish` hai, bina reset ke wade ke.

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
subtitle: Jaise Swiggy ek sku likhe, price badle, phir hataye
nodes: INSERT 500 | UPDATE 450 | DELETE
captions: created | priced | gone
pill: ok | final one row
step: 1. Insert | Kurta 500 se shuru | focus: 0
step: 2. Update | Id 1 ab 450 | focus: 1
step: 3. Delete | Id 2 hat gayi, id 1 bachi | focus: 2
:::

### 5.1 Before and after on paper

:::steps
title: Before and after on paper
subtitle: Jaise Before and after on paper ko chhote example se trace karo
nodes: id | Before | and | after
captions: shuru | check | result | edge
pill: ok | trace
step: 1. id | Shuru ki table khali hai. | focus: 0
step: 2. Before | Insert ke baad do rows: Kurta 500, Shirt 700. | focus: 1
step: 3. and | Update id 1 ko 450 karta hai. | focus: 2
step: 4. after | Aakhri table mein sirf Kurta 450 hai. | focus: 3
:::

Shuru ki table khali hai. Insert ke baad do rows: Kurta 500, Shirt 700. Update id 1 ko 450 karta hai. Shirt 700 rehti hai. Delete id 2 hatata hai. Aakhri table mein sirf Kurta 450 hai. Har verb ke baad poori table likho. Output sirf ant dikhata hai. Beech ki state aapki zimmedari hai, taaki aap sirf last line yaad na kar lo.

`id` primary key hai, isliye update aur delete usi se chunte hain. Naam se update karna tab khatarnak hai jab do rows ka naam milta ho. Dono badal jayengi. Key se chunna ek row ka wada hai, jab tak key sach mein unique ho.

### 5.2 What this chapter did not do

:::steps
title: What this chapter did not do
subtitle: Jaise What this chapter did not do ko chhote example se trace karo
nodes: WHERE | = | AND | LIKE
captions: shuru | check | result | edge
pill: ok | trace
step: 1. WHERE | AND, LIKE, aur IS NULL agle chapter mein hain. | focus: 0
step: 2. = | do tables ko baad mein jodta hai. | focus: 1
step: 3. AND | Ek do tables ko SQLite mein seedha nahi jodta us tarah jaise kuch engines dete hain. | focus: 2
step: 4. LIKE | Jab do tables badalni hon, pehle select se ids nikaalo, phir update karo, aur transaction mein rakho. | focus: 3
:::

Yahan `WHERE` sirf `=` hai. `AND`, `LIKE`, aur `IS NULL` agle chapter mein hain. `JOIN` do tables ko baad mein jodta hai. Ek `UPDATE` do tables ko SQLite mein seedha nahi jodta us tarah jaise kuch engines `UPDATE ... FROM` dete hain. Jab do tables badalni hon, pehle select se ids nikaalo, phir update karo, aur transaction mein rakho.

Autocommit ka matlab hai har statement apna commit hai. Lesson scripts isi mode mein chalti hain. Galat update turant pakka ho jaata hai. `BEGIN` us pakke ko rok kar rollback ka mauka deta hai. Woh transactions chapter hai.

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

> Yaad rakho: INSERT row banata hai, SELECT padhta hai, UPDATE badalta hai, DELETE row hatata hai, DROP table hatata hai. Bina WHERE ke update aur delete sab par lagte hain.

## Summary

- **1. CREATE and INSERT.** `CREATE TABLE` columns, types, aur rules likhta hai.
- **2. SELECT and aliases.** `SELECT name, price` sirf woh do columns laata hai.
- **3. UPDATE and the missing WHERE.** `UPDATE dish SET price = 90 WHERE id = 1` sirf id 1 ko chhuta hai.
- **4. DELETE, DROP, and TRUNCATE.** `DELETE FROM dish WHERE id = 3` sirf Chai hatati hai.
- **5. A full CRUD story.** Insert ke baad do rows: Kurta 500, Shirt 700.
- `UPDATE` bina `WHERE` ke poori table hai. Pehle wahi filter `SELECT` se gino.
- INSERT row banata hai, SELECT padhta hai, UPDATE badalta hai, DELETE row hatata hai, DROP table hatata hai. Bina WHERE ke update aur delete sab par lagte hain.
## Practice Questions

1. `INSERT INTO dish (id, name, price) VALUES (2, 'Idli', 40)` city NULL kyun hai?

:::answer
**Jawab:** City NULL hai kyunki `INSERT` ne column list mein `city` likha hi nahi. Idli ki row `2|Idli|40|NULL` hai.

1. Table mein `city` hai, aur uspe default nahi. Jo column insert ki list mein na ho, aur default na ho, woh NULL rehta hai. NULL ka matlab hai value nahi di gayi, khali string nahi.
2. Statement `(id, name, price)` likhta hai aur values `(2, 'Idli', 40)`. Teen values teen columns mein jaati hain. City us mapping mein nahi.
3. `NOT NULL` name aur price pe hai, city pe nahi. Isliye missing city allowed hai. Primary key `id` hai. Primary key woh column hai jo row ko pehchanta hai.
4. Result ki doosri line yahi Idli hai. Dosa ki city Delhi hai, kyunki us insert ne city di thi. Chai ki city Pune hai, kyunki `VALUES` ne chaaron columns bhare.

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

**Edges:** `city` ko `''` doge to NULL nahi, khali text save hota hai. Column `NOT NULL` ho aur use chhod do, to `NOT NULL constraint failed` aata hai. Default `Delhi` ho to missing city NULL nahi, Delhi hoti hai. Doosri Idli same id pe `UNIQUE constraint failed` deti hai.
:::

2. `price AS rupees` table ke column ka naam badalta hai ya sirf result ki heading?

:::answer
**Jawab:** `price AS rupees` sirf result ki heading badalta hai. Table ka column `price` rehta hai, aur value `80` dono queries mein wahi hai.

1. `AS` result ke column ko naya naam deta hai. Pehli query ki heading `rupees` hai. Yeh table ki definition nahi badalta.
2. Doosri query bina `AS` ke `price` heading dikhati hai. Value phir `80` hai. Disk pe column ka naam `price` hai.
3. `price + 10` naya hisaab hai, `90`, aur woh bhi sirf result mein hai. `UPDATE` nahi hua.
4. `WHERE id = 1` Dosa chunta hai. Idli is result mein nahi. Primary key `id` hai. Primary key woh column hai jo row ko pehchanta hai.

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

**Edges:** Khali table pe dono queries sirf header deti hain, heading `rupees` phir bhi usi query ki hoti hai. `AS` ke baad `UPDATE dish SET rupees = 1` fail hota hai, kyunki table mein `rupees` naam ka column nahi. NULL price is table mein allowed nahi. Do rows pe `AS` har result row ki heading same rakhta hai.
:::

3. `UPDATE dish SET price = 90 WHERE id = 1` ke baad Idli ki price kya rehti hai, agar woh pehle 40 thi?

:::answer
**Jawab:** Idli ki price `40` rehti hai. `UPDATE` sirf id `1` ko `90` karta hai, jo Dosa hai.

1. Shuruaat mein id `1` ki price `80` hai aur id `2` ki `40`. Id `2` Idli hai.
2. `UPDATE dish SET price = 90 WHERE id = 1` un rows ko chhedta hai jinka id `1` hai. Sirf Dosa match karti hai.
3. Idli ka id `2` hai. `WHERE` use chunta hi nahi, isliye `40` waisi hi rehti hai.
4. Result `1|90` aur `2|40` hai. Primary key `id` ek row tak update ko simat-ti hai. Primary key woh column hai jo row ko pehchanta hai.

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

**Edges:** `WHERE` hata do to Idli bhi `90` ho jaati hai. Khali table pe update `0` rows chhedta hai. Id `1` do baar `90` karo to doosri baar value wahi rehti hai. `price` NULL set karoge to `NOT NULL constraint failed` aata hai aur purani `40` rehti hai.
:::

4. `WHERE id = 99` kisi row se na miley to update error deta hai ya chup rehta hai?

:::answer
**Jawab:** Update chup rehta hai. Error nahi aata. `rows_changed` `0` hai aur price `80` rehti hai.

1. Table mein sirf id `1` hai, price `80`. `WHERE id = 99` kisi row se nahi milta.
2. `UPDATE` match na hone pe exception nahi phenkta. Woh zero rows likhta hai. `changes()` us statement ki ginnti `0` batata hai.
3. Baad ki `SELECT` wahi `1|80` dikhati hai. Koi nayi row `99` nahi bani.
4. Chup rehna success hai, "row mil gayi" ka signal nahi. Kitni rows badlin, yeh alag se ginna padta hai.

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

**Edges:** Khali table pe bhi `rows_changed` `0` hai aur koi error nahi. Id `1` pe update `1` dikhata hai. `CHECK` todne wala update chup nahi rehta, woh error deta hai aur purani price rehti hai. Do rows id `99` se na milen to phir bhi `0` hai.
:::

5. Bina `WHERE` ke `DELETE FROM dish` ke baad `COUNT(*)` kya hai, aur table kahan hai?

:::answer
**Jawab:** `COUNT(*)` `0` hai. Table `sqlite_master` mein ab bhi `dish` naam se maujood hai. Rows gayi, shape raha.

1. `DELETE FROM dish` bina `WHERE` ke har row hataata hai. Dosa aur Idli dono jaate hain.
2. `COUNT(*)` bachi rows ginnta hai. Zero rows hain, isliye `0`. Khali table ka count `0` hai, NULL nahi.
3. `sqlite_master` catalog hai. `type = 'table'` aur naam `dish` ki line ab bhi aati hai. `DROP` nahi hua.
4. Agli `INSERT` isi table mein chal sakti hai. Nayi table banana zaroori nahi.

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

**Edges:** `WHERE id = 99` wali delete bhi chup rehti hai aur count `2` rehta hai. Doosri baar bina `WHERE` ke delete phir `0` deta hai, error nahi. Primary key ki gayi id dubara insert ho sakti hai, jab tak auto-increment ka alag rule na ho. Primary key woh column hai jo row ko pehchanta hai. `DROP` ke baad yahi catalog query sirf header deti hai.
:::

6. `DROP TABLE` ke baad `sqlite_master` mein `dish` kyun nahi dikhti? `TRUNCATE` SQLite mein kyun nahi chala?

:::answer
**Jawab:** `DROP TABLE` ke baad `sqlite_master` mein `dish` nahi dikhti. Query sirf header `name` deti hai. `TRUNCATE` SQLite mein nahi chala, kyunki message `near "TRUNCATE": syntax error` aata hai.

1. `DROP TABLE` object ko catalog se hataata hai. Rows ke saath shape bhi jaati hai.
2. `SELECT name FROM sqlite_master ...` tab chalti hai jab table ja chuki ho. Koi data line nahi. Naam match nahi hua.
3. `DELETE` sirf rows hatata hai aur naam catalog mein chhodta hai. `DROP` naam bhi le jaata hai. Isliye dono alag hain.
4. `TRUNCATE TABLE` MySQL aur PostgreSQL ka khali karne wala command hai. SQLite is shabd ko jaanti nahi, isliye syntax error pe rukti hai. Yeh failing statement checked script mein nahi hai. SQLite pe khali karne ka chalta hua roop `DELETE FROM dish` hai.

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

**Edges:** Doosri baar `DROP TABLE dish` `no such table` deta hai. `DROP TABLE IF EXISTS dish` doosri baar chup rehta hai. Khali table ko drop karoge to bhi catalog se naam jaata hai. View ka naam `type = 'table'` filter mein nahi aata. `DELETE` ke baad yahi query `dish` dikhati hai.
:::

## Assignment

`SkuStory.java` likho. Paper pe teen states likho, phir code sirf aakhri state print kare. Insert: id 1 Kurta 500, id 2 Shirt 700. Update: id 1 ki price 450. Delete: id 2. Output mein sirf bachi hui row ho, phir ek line `rows` aur `1`. Public class aur file ka naam same rakho.

```text
id|name|price
1|Kurta|450
rows
1
```

## Q&A

:::qa
INSERT mein column list kyun likhein jab VALUES bina list ke chalta hai?
---
Bina list ke VALUES table ke har column ko usi order mein maangta hai. Koi beech mein naya column aa gaya to aapka purana statement galat cell mein value daal dega, ya fail ho jayega. List likhne se aap naam se value jodte ho.

Nullable column ko list se chhodoge to NULL jaati hai. NOT NULL column chhodoge to insert fail hota hai. Chhodna tabhi surakshit hai jab NULL ya default sach mein theek ho.
:::

:::qa
UPDATE chala, phir bhi price purani kyun hai?
---
`WHERE` ne shayad koi row nahi chuni. Id galat ho, ya type na miley, to zero rows update hoti hain aur koi error nahi aata. "Statement success" sirf itna kehta hai ki syntax theek tha.

Hamesha usi filter ka `SELECT` pehle chalao. Kitni rows aati hain, wahi kitni update hongi. Ek row sochi thi aur das aayi, to `WHERE` bahut dhila hai. Tab update mat chalao.
:::

:::qa
DELETE aur DROP mein farak kya hai?
---
`DELETE` rows hatata hai. Table, columns, aur indexes rehte hain. Bina WHERE ke bhi shape rehti hai aur count zero ho jaata hai. `DROP TABLE` shape ko catalog se mita deta hai. Agli SELECT us naam pe fail hoti hai.

`TRUNCATE` kai server engines mein tez khali karne ka naam hai. SQLite use nahi jaanta. Wahan `DELETE FROM table` wahi irada hai. MySQL pe TRUNCATE commit bhi kar sakta hai. Use transaction ke beech mein andekha mat chalao.
:::

:::qa
SELECT ne price + 10 dikhaya. Table kyun nahi badli?
---
`SELECT` padhta hai. Expression result ki ek column hai. Disk pe row waisi hi rehti hai. Badalne ke liye `UPDATE ... SET` chahiye, aur uske saath `WHERE`.

Yahi wajah hai ki report query se darr kam hai, aur update se darr zyada. Report galat number dikha sakti hai. Update galat number likh deta hai. Likhai se pehle filter gino.
:::

:::qa
Primary key doosri baar same id pe kya karti hai?
---
Insert fail hota hai. SQLite ka message `UNIQUE constraint failed` hota hai. Do rows ek id share nahi kar sakti. Aapko naya id dena hoga, ya purani row ko update karna hoga.

Application ko yeh error pakadna chahiye. Chup chaap retry bina nayi id ke wahi fail dohrayega. JDBC chapter `SQLException` dikhata hai. Yahan itna kaafi hai ki rule database ke andar hai, aapke if ke bharose nahi.
:::

:::qa
RETURNING kis kaam aata hai?
---
Insert ya update ke baad client ko wahi row chahiye hoti hai jo abhi likhi gayi. Doosri SELECT race kar sakti hai agar koi aur beech mein badal de. `RETURNING` usi statement ka result hai.

SQLite ise support karta hai. Purana MySQL nahi karta tha. Jab aap ek engine se doosre pe jao, is clause ko check karo. Lesson ne `Poha` ki id aur naam isi clause se wapas liye.
:::
