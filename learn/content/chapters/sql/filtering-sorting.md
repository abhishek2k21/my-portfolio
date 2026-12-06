---
title: Filtering & Sorting
slug: filtering-sorting
section: sql
description: WHERE, AND, OR, NULL, LIKE, ORDER BY, aur LIMIT ka dry run.
tags: [sql, where, like, order-by, null]
---

## Introduction

`SELECT` bina filter ke poori table laata hai. Asal sawal ek hissa maangta hai: sirf Delhi, sirf veg, sirf top do. `WHERE` rows chunta hai. `ORDER BY` unhe lagata hai. `LIMIT` unki ginti kaat-ta hai. Teen kaam alag hain. Ek ko doosre ka kaam mat do.

Is chapter mein paanch sawal hain. Comparison NULL pe unknown kyun ho jaata hai? `AND`, `OR`, aur `NOT` kis order mein chalte hain, aur unknown unhe kaise todta hai? `IN`, `BETWEEN`, `LIKE`, aur `IS NULL` kab galat row chhodte hain? `DISTINCT`, `NULLS LAST`, `LIMIT`, aur `OFFSET` result ko kaise kaat-te hain? Engine `WHERE` ko `SELECT` se pehle kyun chalati hai?

Scripts SQLite pe chalti hain. Rating aur price lesson numbers hain. [SQL CRUD](../sql-crud/) ne `=` dikhaya tha. Aggregation agle chapter [Aggregation & GROUP BY](../aggregation-groupby/) mein `WHERE` aur `HAVING` ka farak kholti hai.

## 1. WHERE and comparisons

:::company
name: IRCTC
hi: IRCTC yeh khule mein karta hai: passenger train book karta hai aur site us booking ka PNR dikhati hai. Diagram yahi dikhata hai: sirf Delhi ke veg kitchens dikha hai.
en: IRCTC shows only the veg kitchens in Delhi. In public, a passenger books a train and the site shows that booking's PNR.
:::

:::steps
title: Keep the true rows
subtitle: Jaise IRCTC Delhi aur veg dono true maange
nodes: 4 rows | AND | id 1
captions: start | both true | kept
pill: ok | one row
step: 3. City | Delhi true hai id 1 aur 2 pe | focus: 2
step: 3. Veg | Sirf id 1 pe veg bhi 1 hai | focus: 2
step: 3. Result | Spice gir jaati hai | focus: 2
step: 1. 4 rows | "Keep the true rows" mein 4 rows pehla stop hai, AND se pehle. Neeche likha "start" batata hai ki is stop pe kya dekhna hai: 4 rows ka matlab yahan start hai. | focus: 0
step: 2. AND | "Keep the true rows" mein AND 4 rows aur id 1 ke beech hai. Neeche likha "both true" batata hai ki is stop pe kya dekhna hai: AND ka matlab yahan both true hai. | focus: 1
:::

### 1.1 Operators

:::steps
title: Operators
subtitle: Jaise Operators ko chhote example se trace karo
nodes: = | <> | != | <
captions: shuru | check | result | edge
pill: ok | trace
step: 1. = | aur dono "barabar nahi" hain. | focus: 0
step: 2. <> | Text pe order alphabet jaisa hota hai, isliye numbers ko text mat banao warna kabhi se bada dikhta hai. | focus: 1
step: 3. != | sirf true rows rakhta hai. | focus: 2
step: 4. < | False aur unknown dono girte hain. | focus: 3
:::

`=` barabar hai. `<>` aur `!=` dono "barabar nahi" hain. `<`, `>`, `<=`, `>=` order hain. Text pe order alphabet jaisa hota hai, isliye numbers ko text mat banao warna `'9'` kabhi `'10'` se bada dikhta hai. `WHERE` sirf true rows rakhta hai. False aur unknown dono girte hain.

Sample table `place`: Anand Delhi rating 5 veg 1, Spice Delhi rating 3 veg 0, Coast Pune rating NULL veg 1, Anand Pune rating 4 veg 1. `city = 'Delhi' AND veg = 1` sirf pehli row hai. Spice Delhi hai lekin veg 0 hai. Coast veg hai lekin Pune hai.

### 1.2 Unknown comparisons

`rating > 3` tab unknown hai jab rating NULL ho. Coast is test pe nahi chunega, chahe aap socho "NULL bada hoga". `NULL > 3` true nahi hai. `rating = NULL` bhi true nahi hai. `IS NULL` alag section mein hai.

`OR` ek true se poori condition true kar deta hai. `rating > 3 OR city = 'Pune'` Coast ko city ki wajah se rakhta hai, rating unknown hone ke bawajood. Id 4 ki city NULL hai lekin rating 4 hai, isliye pehla hissa true hai. Spice rating 3 hai aur city Delhi hai, dono hisse false, row girti hai.

```sql
CREATE TABLE place (
  id INT PRIMARY KEY,
  name TEXT NOT NULL,
  city TEXT,
  rating INT,
  veg INT NOT NULL
);
INSERT INTO place VALUES
  (1, 'Anand', 'Delhi', 5, 1),
  (2, 'Spice', 'Delhi', 3, 0),
  (3, 'Coast', 'Pune', NULL, 1),
  (4, 'Anand', 'Pune', 4, 1);
SELECT id, name FROM place WHERE city = 'Delhi' AND veg = 1 ORDER BY id;
```

**Expected output**

```output
id|name
1|Anand
```

```sql
CREATE TABLE place (id INT PRIMARY KEY, city TEXT, rating INT, veg INT);
INSERT INTO place VALUES (1,'Delhi',5,1),(2,'Delhi',3,0),(3,'Pune',NULL,1),(4,NULL,4,1);
SELECT id FROM place WHERE rating > 3 OR city = 'Pune' ORDER BY id;
```

**Expected output**

```output
id
1
3
4
```

```java FilterRows.java run
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.Statement;

public class FilterRows {
    static Connection open() throws Exception {
        return DriverManager.getConnection("jdbc:h2:mem:FilterRows;DB_CLOSE_DELAY=-1", "sa", "");
    }
    static String cell(ResultSet rs, int i) throws Exception {
        String value = rs.getString(i);
        return rs.wasNull() ? "NULL" : value;
    }

    public static void main(String[] args) throws Exception {
        // city = Delhi AND veg = 1, read from H2
        try (Connection c = open(); Statement st = c.createStatement()) {
            st.execute("CREATE TABLE dish (id INT PRIMARY KEY, city VARCHAR(20), veg INT)");
            try (PreparedStatement ps = c.prepareStatement("INSERT INTO dish (id, city, veg) VALUES (?, ?, ?)")) {
                int[][] veg = {{1, 1}, {2, 0}, {3, 1}, {4, 1}};
                String[] city = {"Delhi", "Delhi", "Pune", "Pune"};
                for (int i = 0; i < veg.length; i++) {
                    ps.setInt(1, veg[i][0]); ps.setString(2, city[i]); ps.setInt(3, veg[i][1]); ps.executeUpdate();
                }
            }
            System.out.println("id");
            try (PreparedStatement ps = c.prepareStatement("SELECT id FROM dish WHERE city = ? AND veg = ? ORDER BY id")) {
                ps.setString(1, "Delhi");
                ps.setInt(2, 1);
                try (ResultSet rs = ps.executeQuery()) {
                    while (rs.next()) System.out.println(rs.getInt(1));
                }
            }
        }
    }

}
```

**Expected output**

```output
id
1
```

## 2. AND, OR, NOT, and three-valued logic

:::company
name: Uber
hi: Uber yeh khule mein karta hai: rider trip maangta hai aur paas ka driver accept karta hai. Diagram yahi dikhata hai: ek kitchen ko tab chune jab veg true ho aur band ka flag false ho.
en: Uber keeps a kitchen only when veg is true and the closed flag is false. In public, a rider requests a trip and a nearby driver accepts it.
:::

:::steps
title: Unknown is not false
subtitle: Jaise Uber unknown rating ko true na maane
nodes: true | unknown | false
captions: keep | drop | drop
pill: warn | 3 values
step: 2. AND | Dono true chahiye, unknown poori line gira deta hai | focus: 1
step: 2. OR | Ek true kaafi hai, unknown doosre pe depend karta hai | focus: 1
step: 2. NOT | NOT unknown bhi unknown hai | focus: 1
step: 1. true | "Unknown is not false" mein true pehla stop hai, unknown se pehle. Neeche likha "keep" batata hai ki is stop pe kya dekhna hai: true ka matlab yahan keep hai. | focus: 0
step: 3. false | "Unknown is not false" mein false aakhri stop hai, unknown ke baad. Neeche likha "drop" batata hai ki is stop pe kya dekhna hai: false ka matlab yahan drop hai. | focus: 2
:::

### 2.1 Precedence

:::steps
title: Precedence
subtitle: Jaise Precedence ko chhote example se trace karo
nodes: AND | OR | ka matlab hai | NOT
captions: shuru | check | result | edge
pill: ok | trace
step: 1. AND | se pehle banta hai, jaise gunah jod se pehle. | focus: 0
step: 2. OR | Jo aap soch rahe ho agar brackets na hon, woh aksar ulta hota hai. | focus: 1
step: 3. ka matlab hai | un rows ko rakhta hai jahan veg 1 nahi hai. | focus: 2
step: 4. NOT | Is sample mein sirf id 2. | focus: 3
:::

`AND` `OR` se pehle banta hai, jaise gunah jod se pehle. `city = 'Delhi' OR city = 'Pune' AND veg = 1` ka matlab hai `city = 'Delhi' OR (city = 'Pune' AND veg = 1)`. Jo aap soch rahe ho agar brackets na hon, woh aksar ulta hota hai. Brackets likho. `NOT` sabse pehle lagta hai. `NOT veg = 1` un rows ko rakhta hai jahan veg 1 nahi hai. Is sample mein sirf id 2.

`NOT` NULL pe unknown rehta hai. Agar veg NULL hota, `NOT veg = 1` us row ko nahi rakhta, kyunki result unknown hai. Log sochte hain NOT ka matlab "baaki sab". NULL baaki sab mein nahi aata. Use `IS NULL` se alag pakdo.

### 2.2 The truth table

SQLite true ko `1`, false ko `0`, aur unknown ko `NULL` dikhata hai. `1 AND NULL` NULL hai. `0 AND NULL` 0 hai, kyunki false AND kuch bhi false hai, doosra hissa dekhe bina. `1 OR NULL` 1 hai, kyunki true OR kuch bhi true hai. `0 OR NULL` NULL hai, kyunki false OR unknown ab bhi unknown hai. `WHERE` NULL predicate ko nahi rakhta. Isliye `OR` aapko NULL se kabhi kabhi bacha leta hai, aur `AND` aapko NULL se gira deta hai.

```sql
SELECT (1 AND NULL) AS a, (0 AND NULL) AS b, (1 OR NULL) AS c, (0 OR NULL) AS d;
```

**Expected output**

```output
a|b|c|d
NULL|0|1|NULL
```

```sql
CREATE TABLE place (id INT PRIMARY KEY, city TEXT, rating INT, veg INT);
INSERT INTO place VALUES (1,'Delhi',5,1),(2,'Delhi',3,0),(3,'Pune',NULL,1),(4,NULL,4,1);
SELECT id FROM place WHERE NOT veg = 1 ORDER BY id;
SELECT id FROM place WHERE rating = NULL OR rating > 3 ORDER BY id;
```

**Expected output**

```output
id
2

id
1
4
```

Doosri query mein `rating = NULL` kabhi true nahi hota. Jo rows bachi hain woh sirf `rating > 3` se aayi hain. Coast (id 3) ki rating NULL hai, isliye `>` unknown hai aur `=` unknown hai. Dono milkar bhi unknown. Row girti hai. Yahi wajah hai ki NULL ko `OR` ke ek hisse mein `= NULL` se nahi pakad sakte. `rating IS NULL OR rating > 3` likhna padta hai.

## 3. IN, BETWEEN, LIKE, and IS NULL

:::company
name: Google Maps
hi: Google Maps yeh khule mein karta hai: koi jagah search karta hai aur map route dikhata hai. Diagram yahi dikhata hai: ek size range aur ek naam ke prefix se sku chun hai.
en: Google Maps picks a sku by a size range and a name prefix. In public, a person searches a place and the map draws a route.
:::

:::steps
title: Four filters
subtitle: Jaise Google Maps range, list, prefix, aur unknown alag rakhe
nodes: IN | BETWEEN | LIKE | IS NULL
captions: list | range | pattern | unknown
pill: ok | named tests
step: 2. IN aur BETWEEN | List aur band range, NULL dono se bahar | focus: 1
step: 3. LIKE | A% prefix hai, %a% beech mein hai | focus: 2
step: 4. IS NULL | Sirf unknown, barabar wala test nahi | focus: 3
step: 1. IN | "Four filters" mein IN pehla stop hai, BETWEEN se pehle. Neeche likha "list" batata hai ki is stop pe kya dekhna hai: IN ka matlab yahan list hai. | focus: 0
:::

### 3.1 Lists and ranges

:::steps
title: Lists and ranges
subtitle: Jaise Lists and ranges ko chhote example se trace karo
nodes: city IN ('Delhi','Pune') | IN | NOT IN | rating BETWEEN 4 AND 5
captions: shuru | check | result | edge
pill: ok | trace
step: 1. city IN ('Delhi','Pune') | un dono mein se koi bhi ho. | focus: 0
step: 2. IN | khali list pe alag engine alag error dete hain. | focus: 1
step: 3. NOT IN | agle subquery chapter mein NULL ki wajah se poori query khali kar sakta hai. | focus: 2
step: 4. rating BETWEEN 4 AND 5 | Yahan list mein NULL nahi hai. | focus: 3
:::

`city IN ('Delhi','Pune')` un dono mein se koi bhi ho. `IN` khali list pe alag engine alag error dete hain. `NOT IN` agle subquery chapter mein NULL ki wajah se poori query khali kar sakta hai. Yahan list mein NULL nahi hai. `rating BETWEEN 4 AND 5` ka matlab `rating >= 4 AND rating <= 5` hai. Range band hai: 4 aur 5 dono andar hain. NULL rating BETWEEN mein nahi aata. Coast isliye bahar hai. Spice ki 3 bhi bahar hai.

`IN` values ko `OR` ki tarah jodta hai. Lambi list readable rehti hai. Index tab madad karta hai jab column saaf ho. `IN` ke andar subquery hai to woh agla chapter hai.

### 3.2 Patterns and unknown

`LIKE 'A%'` ka `%` "kuch bhi, khali bhi" hai. `_` ek character hai. `A%` Anand ko pakadta hai, Spice ko nahi. `%a%` kahin bhi `a` dhundhta hai. SQLite ka default `LIKE` ASCII mein case ko ignore karta hai, isliye `a%` bhi Anand ko mila sakta hai. Is default ki wajah se index aksar use nahi hota. Indexes chapter `PRAGMA case_sensitive_like` dikhata hai. Leading `%` (`%ha`) index ko aur bhi bekaar karta hai, kyunki shuruaat pata nahi.

`IS NULL` unknown pakadta hai. `IS NOT NULL` baaki. `city IS NULL` tabhi row deta hai jab city sach mein NULL ho. Khaali string `''` is test mein nahi aati.

```sql
CREATE TABLE place (id INT PRIMARY KEY, name TEXT, city TEXT, rating INT);
INSERT INTO place VALUES (1,'Anand','Delhi',5),(2,'Spice','Delhi',3),(3,'Coast','Pune',NULL),(4,'Anand','Pune',4);
SELECT id FROM place WHERE city IN ('Delhi','Pune') AND rating BETWEEN 4 AND 5 ORDER BY id;
SELECT id, name FROM place WHERE name LIKE 'A%' ORDER BY id;
SELECT id, name FROM place WHERE name LIKE '%a%' ORDER BY id;
```

**Expected output**

```output
id
1
4

id|name
1|Anand
4|Anand

id|name
1|Anand
3|Coast
4|Anand
```

Spice mein `a` nahi hai, isliye teesri list mein nahi. Coast mein `a` hai. Dono Anand rows prefix se aati hain.

```sql
CREATE TABLE place (id INT PRIMARY KEY, city TEXT, rating INT);
INSERT INTO place VALUES (1,'Delhi',5),(2,NULL,3),(3,'Pune',NULL);
SELECT id FROM place WHERE city IS NULL;
SELECT id FROM place WHERE rating IS NOT NULL ORDER BY id;
```

**Expected output**

```output
id
2

id
1
2
```

## 4. DISTINCT, ORDER BY, LIMIT, OFFSET

:::company
name: Zomato
hi: Zomato yeh khule mein karta hai: diner restaurant se order karta hai aur delivery partner wahi order laata hai. Diagram yahi dikhata hai: cities ki unique list banaye aur sabse unche fare wale do trip dikhaye.
en: Zomato builds a unique city list and show the two highest fares. In public, a diner orders from a restaurant and a delivery partner brings that order.
:::

:::steps
title: Sort, then cut
subtitle: Jaise Zomato pehle sort kare, phir do rows kaate
nodes: DISTINCT | ORDER | LIMIT
captions: unique | sequence | cut
pill: ok | top 2
step: 1. DISTINCT | Anand ek baar | focus: 0
step: 2. NULLS LAST | Unknown city ant mein | focus: 1
step: 3. LIMIT 2 | Sirf pehli do sorted rows | focus: 2
:::

### 4.1 Unique names and NULL order

:::steps
title: Unique names and NULL order
subtitle: Jaise Unique names and NULL order ko chhote example se trace karo
nodes: DISTINCT name | ORDER BY name | DISTINCT | SELECT DISTINCT city, name
captions: shuru | check | result | edge
pill: ok | trace
step: 1. DISTINCT name | do Anand ko ek kar deta hai. | focus: 0
step: 2. ORDER BY name | Order ke bina distinct ka order wada nahi hai. | focus: 1
step: 3. DISTINCT | Anand, Coast, Spice deta hai. | focus: 2
step: 4. SELECT DISTINCT city, name | poori selected row pe lagta hai. | focus: 3
:::

`DISTINCT name` do Anand ko ek kar deta hai. Order ke bina distinct ka order wada nahi hai. `ORDER BY name` Anand, Coast, Spice deta hai. `DISTINCT` poori selected row pe lagta hai. `SELECT DISTINCT city, name` tab do Anand alag rehte hain jab city alag ho. Sirf naam unique chahiye to sirf naam select karo, ya `GROUP BY` use karo jab aap count bhi maangte ho.

SQLite `ORDER BY city` mein NULL ko sabse chhota maanta hai, isliye ASC mein NULL pehle aata hai. `NULLS LAST` use ant mein le jaata hai. PostgreSQL mein aap `NULLS FIRST` ya `NULLS LAST` likh sakte ho. Default engine pe depend karta hai. Jo order chahiye, use likho. Andekha default test ko kal tod dega.

### 4.2 Pages

`ORDER BY rating DESC LIMIT 2` sabse unche do ratings deta hai: 5 aur 4, id 1 aur 4. NULL rating is DESC mein ant ki taraf jaata hai, isliye top 2 mein nahi aata. Ties ho to `LIMIT` bina doosre `ORDER BY` column ke koi bhi tied row kaat sakta hai. `ORDER BY rating DESC, id` tie ko pakka karta hai.

`LIMIT 2 OFFSET 1` pehli sorted row chhodta hai aur agli do leta hai. Id order mein rows 1, 2, 3, 4 hain. Offset 1 ke baad id 2 aur 3. Bada offset dheema hota hai, kyunki engine chhodi hui rows phir bhi padhta hai. Query optimization chapter keyset (`WHERE id > ?`) dikhata hai.

```sql
CREATE TABLE place (id INT PRIMARY KEY, name TEXT, city TEXT, rating INT);
INSERT INTO place VALUES (1,'Anand','Delhi',5),(2,'Spice','Delhi',3),(3,'Coast',NULL,NULL),(4,'Anand','Pune',4);
SELECT DISTINCT name FROM place ORDER BY name;
SELECT id, name, city FROM place ORDER BY city NULLS LAST, id;
SELECT id FROM place ORDER BY rating DESC LIMIT 2;
SELECT id FROM place ORDER BY id LIMIT 2 OFFSET 1;
```

**Expected output**

```output
name
Anand
Coast
Spice

id|name|city
1|Anand|Delhi
2|Spice|Delhi
4|Anand|Pune
3|Coast|NULL

id
1
4

id
2
3
```

```java SortLimit.java run
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.Statement;

public class SortLimit {
    static Connection open() throws Exception {
        return DriverManager.getConnection("jdbc:h2:mem:SortLimit;DB_CLOSE_DELAY=-1", "sa", "");
    }
    static String cell(ResultSet rs, int i) throws Exception {
        String value = rs.getString(i);
        return rs.wasNull() ? "NULL" : value;
    }

    public static void main(String[] args) throws Exception {
        // highest two known ratings. NULL sorts last in this ORDER BY.
        try (Connection c = open(); Statement st = c.createStatement()) {
            st.execute("CREATE TABLE rate (id INT PRIMARY KEY, stars INT)");
            try (PreparedStatement ps = c.prepareStatement("INSERT INTO rate (id, stars) VALUES (?, ?)")) {
                ps.setInt(1, 1); ps.setInt(2, 5); ps.executeUpdate();
                ps.setInt(1, 2); ps.setInt(2, 3); ps.executeUpdate();
                ps.setInt(1, 3); ps.setNull(2, java.sql.Types.INTEGER); ps.executeUpdate();
                ps.setInt(1, 4); ps.setInt(2, 4); ps.executeUpdate();
            }
            System.out.println("id");
            try (PreparedStatement ps = c.prepareStatement(
                    "SELECT id FROM rate WHERE stars IS NOT NULL ORDER BY stars DESC, id ASC LIMIT 2");
                 ResultSet rs = ps.executeQuery()) {
                while (rs.next()) System.out.println(rs.getInt(1));
            }
        }
    }

}
```

**Expected output**

```output
id
1
4
```

## 5. Logical order of a query

:::company
name: Swiggy
hi: Swiggy yeh khule mein karta hai: customer khana order karta hai, restaurant accept karta hai, aur delivery partner wahi order le jaata hai. Diagram yahi dikhata hai: hle filter kare, phir heading banaye, phir sort kare.
en: Swiggy filters first, build the heading second, and sort third. In public, a customer places a food order, the restaurant accepts it, and a delivery partner carries that order.
:::

:::steps
title: Written order is not run order
subtitle: Jaise Swiggy WHERE ko SELECT se pehle chalaye
nodes: FROM | WHERE | SELECT | ORDER | LIMIT
captions: rows | keep | headings | sort | cut
pill: ok | logical
step: 2. FROM aur WHERE | Rows chunti hain, alias abhi nahi | focus: 1
step: 3. SELECT | Heading aur expression | focus: 2
step: 5. ORDER BY phir LIMIT | Ant mein kaatna | focus: 4
step: 1. FROM | "Written order is not run order" mein FROM pehla stop hai, WHERE se pehle. Neeche likha "rows" batata hai ki is stop pe kya dekhna hai: FROM ka matlab yahan rows hai. | focus: 0
step: 4. ORDER | "Written order is not run order" mein ORDER SELECT aur LIMIT ke beech hai. Neeche likha "sort" batata hai ki is stop pe kya dekhna hai: ORDER ka matlab yahan sort hai. | focus: 3
:::

### 5.1 The sequence

:::steps
title: The sequence
subtitle: Jaise The sequence ko chhote example se trace karo
nodes: FROM | WHERE | GROUP BY | HAVING
captions: shuru | check | result | edge
pill: ok | trace
step: 1. FROM | Logical order yeh hai: FROM, WHERE, GROUP BY, HAVING, SELECT, DISTINCT, ORDER BY, LIMIT. | focus: 0
step: 2. WHERE | Is chapter mein group nahi hai, lekin order wahi hai. | focus: 1
step: 3. GROUP BY | Engine se shuru karti hai. | focus: 2
step: 4. HAVING | Isliye mein ka alias aksar nahi dikhta. | focus: 3
:::

Logical order yeh hai: `FROM`, `WHERE`, `GROUP BY`, `HAVING`, `SELECT`, `DISTINCT`, `ORDER BY`, `LIMIT`. Is chapter mein group nahi hai, lekin order wahi hai. Aap query `SELECT` se likhte ho. Engine `FROM` se shuru karti hai. Isliye `WHERE` mein `SELECT` ka alias aksar nahi dikhta. `ORDER BY` alias dekh sakta hai, kyunki woh `SELECT` ke baad aata hai. SQLite `ORDER BY` mein alias maan leta hai. `WHERE rupees > 3` fail ho sakta hai agar `rupees` sirf `AS` ho. Column ka asal naam `WHERE` mein likho.

`DISTINCT` `ORDER BY` se pehle hota hai. Aap unique rows banate ho, phir unhe sort karte ho. `LIMIT` sabse ant mein kaatta hai. Pehle sort, phir kaato. Ulta sochoge to "koi bhi do" milenge, "sabse unche do" nahi.

### 5.2 What the optimizer may change

:::steps
title: What the optimizer may change
subtitle: Jaise What the optimizer may change ko chhote example se trace karo
nodes: WHERE | LIMIT | EXPLAIN | = NULL
captions: shuru | check | result | edge
pill: ok | trace
step: 1. WHERE | Logical order matlab hai result ka matlab kya hai. | focus: 0
step: 2. LIMIT | Engine andar se index use karke kaam chhota kar sakti hai, jab tak result wahi rahe. | focus: 1
step: 3. EXPLAIN | Aap ko se pehle maan ke samajhte ho. | focus: 2
step: 4. = NULL | Planner scan chhod kar search kar sakti hai. | focus: 3
:::

Logical order matlab hai result ka matlab kya hai. Engine andar se index use karke kaam chhota kar sakti hai, jab tak result wahi rahe. Aap `WHERE` ko `LIMIT` se pehle maan ke samajhte ho. Planner scan chhod kar search kar sakti hai. Matlab nahi badalta. Plan badalta hai. `EXPLAIN` yeh plan dikhata hai. Woh indexes aur query optimization ke chapters ka tool hai.

> Yaad rakho: `WHERE` unknown ko nahi rakhta. `= NULL` mat likho. `AND` unknown se giraata hai jab doosra hissa true na ho. `LIMIT` sort ke baad kaatta hai.

## Summary

- **1. WHERE and comparisons.** Text pe order alphabet jaisa hota hai, isliye numbers ko text mat banao warna `'9'` kabhi `'10'` se bada dikhta hai.
- **2. AND, OR, NOT, and three-valued logic.** `AND` `OR` se pehle banta hai, jaise gunah jod se pehle.
- **3. IN, BETWEEN, LIKE, and IS NULL.** `city IN ('Delhi','Pune')` un dono mein se koi bhi ho.
- **4. DISTINCT, ORDER BY, LIMIT, OFFSET.** `DISTINCT name` do Anand ko ek kar deta hai.
- **5. Logical order of a query.** Logical order yeh hai: `FROM`, `WHERE`, `GROUP BY`, `HAVING`, `SELECT`, `DISTINCT`, `ORDER BY`, `LIMIT`.
- `WHERE` unknown ko nahi rakhta. `= NULL` mat likho. `AND` unknown se giraata hai jab doosra hissa true na ho. `LIMIT` sort ke baad kaatta hai.
## Practice Questions

1. `city = 'Delhi' AND veg = 1` sample mein sirf id 1 kyun hai? Spice kyun girti hai?

:::answer
**Jawab:** Sirf id `1`, naam Anand, is filter se aata hai. Spice Delhi mein hai, lekin `veg` `0` hai, isliye `AND` use gira deta hai.

1. `AND` tab true hota hai jab dono hisse true hon. `city = 'Delhi'` Anand aur Spice dono pe true hai.
2. `veg = 1` sirf Anand pe true hai. Spice ka `veg` `0` hai, yaani yeh row non-veg mark hai. Dono conditions ek saath Spice pe true nahi.
3. Coast aur Pune wala Anand Delhi nahi hain, isliye pehla hissa hi unhe gira deta hai.
4. `ORDER BY id` ek hi bachi row pe id `1` rakhta hai. Primary key `id` hai. Primary key woh column hai jo har row ko alag pehchanta hai.

```sql
CREATE TABLE place (
  id INT PRIMARY KEY,
  name TEXT NOT NULL,
  city TEXT,
  rating INT,
  veg INT NOT NULL
);
INSERT INTO place VALUES
  (1, 'Anand', 'Delhi', 5, 1),
  (2, 'Spice', 'Delhi', 3, 0),
  (3, 'Coast', 'Pune', NULL, 1),
  (4, 'Anand', 'Pune', 4, 1);
SELECT id, name FROM place WHERE city = 'Delhi' AND veg = 1 ORDER BY id;
```

**Expected output**

```output
id|name
1|Anand
```

**Edges:** Khali table sirf header deti hai. City NULL ho to `city = 'Delhi'` unknown hota hai aur row girti hai. `veg` NULL is table mein allowed nahi, kyunki column `NOT NULL` hai. Sirf `veg = 1` likhoge to Pune ki veg rows bhi aa jaayengi.
:::

2. `rating > 3 OR city = 'Pune'` Coast ko kyun rakhta hai jab rating NULL hai?

:::answer
**Jawab:** Ids `1`, `3`, aur `4` aate hain. Coast ki rating NULL hai, phir bhi woh rehta hai kyunki `city = 'Pune'` true hai aur `OR` ek true hissa kaafi maanta hai.

1. `OR` true hota hai jab kam se kam ek hissa true ho. Unknown tab bhi poori condition true ho sakti hai, agar doosra hissa true ho.
2. Id `1` ki rating `5` hai, jo `3` se badi hai. Delhi hone ke bawajood yeh row rehti hai.
3. Id `2` Spice ki rating `3` hai, `3` se badi nahi, aur city Delhi hai, Pune nahi. Dono hisse fail. Spice girta hai.
4. Id `3` Coast ki rating NULL hai. `NULL > 3` unknown hai. City Pune hai, jo true hai. `OR` row ko rakhta hai. Id `4` ki rating `4` hai aur city Pune hai, isliye woh bhi rehta hai.

```sql
CREATE TABLE place (
  id INT PRIMARY KEY,
  name TEXT NOT NULL,
  city TEXT,
  rating INT,
  veg INT NOT NULL
);
INSERT INTO place VALUES
  (1, 'Anand', 'Delhi', 5, 1),
  (2, 'Spice', 'Delhi', 3, 0),
  (3, 'Coast', 'Pune', NULL, 1),
  (4, 'Anand', 'Pune', 4, 1);
SELECT id, name FROM place WHERE rating > 3 OR city = 'Pune' ORDER BY id;
```

**Expected output**

```output
id|name
1|Anand
3|Coast
4|Anand
```

**Edges:** Khali table pe koi id nahi aati. Dono hisse unknown hon, jaise rating NULL aur city NULL, to `OR` unknown rehta hai aur `WHERE` row gira deta hai. `AND` yahan Coast ko gira deta, kyunki rating wala hissa unknown hai.
:::

3. `1 AND NULL`, `0 AND NULL`, `1 OR NULL`, aur `0 OR NULL` kya dete hain?

:::answer
**Jawab:** `1 AND NULL` NULL hai, `0 AND NULL` `0` hai, `1 OR NULL` `1` hai, aur `0 OR NULL` NULL hai.

1. SQL teen natije jaanta hai: true, false, aur unknown. NULL comparison ko unknown bana deta hai. Is select mein `1` true ki tarah hai aur `0` false ki tarah.
2. `AND` mein ek false poori condition ko false kar deta hai, chahe doosra hissa unknown ho. Isliye `0 AND NULL` number `0` hai.
3. `AND` mein true aur unknown milke unknown rehte hain. `1 AND NULL` NULL chhapta hai. Faisla abhi nahi ho sakta.
4. `OR` mein ek true kaafi hai. `1 OR NULL` number `1` hai. False aur unknown milke unknown rehte hain, isliye `0 OR NULL` NULL hai.

```sql
SELECT (1 AND NULL) AS one_and_null,
       (0 AND NULL) AS zero_and_null,
       (1 OR NULL) AS one_or_null,
       (0 OR NULL) AS zero_or_null;
```

**Expected output**

```output
one_and_null|zero_and_null|one_or_null|zero_or_null
NULL|0|1|NULL
```

**Edges:** `WHERE` unknown ko false ki tarah gira deta hai, chahe result NULL dikhe. `NULL AND NULL` bhi NULL hai. `1 OR 1` seedha `1` hai, unknown aata hi nahi. Khali table is expression ko nahi badalti, kyunki yahan koi row padhi hi nahi.
:::

4. `rating BETWEEN 4 AND 5` mein 4 shamil hai ya nahi? NULL rating kyun bahar hai?

:::answer
**Jawab:** `BETWEEN 4 AND 5` mein `4` shamil hai. Ids `1` aur `4` aate hain. Coast ki NULL rating bahar hai.

1. `BETWEEN 4 AND 5` ka matlab hai `rating >= 4 AND rating <= 5`. Dono kinare shamil hain. Id `4` ki rating `4` hai, isliye woh andar hai. Id `1` ki rating `5` hai, woh bhi andar hai.
2. Id `2` ki rating `3` hai. `3` chhote kinare se bahar hai.
3. Id `3` ki rating NULL hai. `NULL >= 4` unknown hai. `WHERE` unknown ko nahi rakhta, isliye Coast is range mein nahi aata.
4. Range band hai. `4` ko chhodna ho to `rating > 4 AND rating <= 5` likho. `BETWEEN` yeh kaam khud nahi karta.

```sql
CREATE TABLE place (
  id INT PRIMARY KEY,
  name TEXT NOT NULL,
  city TEXT,
  rating INT,
  veg INT NOT NULL
);
INSERT INTO place VALUES
  (1, 'Anand', 'Delhi', 5, 1),
  (2, 'Spice', 'Delhi', 3, 0),
  (3, 'Coast', 'Pune', NULL, 1),
  (4, 'Anand', 'Pune', 4, 1);
SELECT id FROM place WHERE rating BETWEEN 4 AND 5 ORDER BY id;
SELECT id FROM place WHERE rating IS NULL ORDER BY id;
```

**Expected output**

```output
id
1
4

id
3
```

**Edges:** Khali table dono queries pe sirf header deti hai. Rating `6` range se bahar hai. `BETWEEN 5 AND 4` ulta likha ho to SQLite koi row nahi deta, kyunki neeche wala kinara upar wale se bada hai. NULL ko range mein laane ka koi `BETWEEN` nahi hai. Alag se `IS NULL` chahiye.
:::

5. `LIKE 'A%'` aur `LIKE '%a%'` mein kaun sa leading wildcard hai, aur default case rule kya hai?

:::answer
**Jawab:** `LIKE '%a%'` wale pattern mein leading wildcard hai. `LIKE 'A%'` prefix hai, leading wildcard nahi. SQLite ka default `LIKE` ASCII letters pe case nahi dekhta, isliye `'Anand' LIKE 'a%'` true hai.

1. `%` koi bhi lambai ka tukda hai, khali tukda bhi. `A%` ka matlab hai pehla character `A` ho, baaki kuch bhi. Leading wildcard nahi hai, kyunki pattern letter se shuru hota hai.
2. `%a%` kahin bhi `a` dhoondhta hai. Yahan `%` shuru mein hai, yahi leading wildcard hai. Index is pattern pe seedha jump nahi kar pata.
3. `A%` dono Anand rows deta hai, id `1` aur `4`. Spice aur Coast `A` se shuru nahi hote.
4. `%a%` Anand aur Coast rakhta hai, kyunki un naam mein `a` hai. Spice mein `a` nahi hai, isliye woh girta hai. Default rule case-blind hai, isliye `A` aur `a` ek jaise maane jaate hain.

```sql
CREATE TABLE place (
  id INT PRIMARY KEY,
  name TEXT NOT NULL,
  city TEXT,
  rating INT,
  veg INT NOT NULL
);
INSERT INTO place VALUES
  (1, 'Anand', 'Delhi', 5, 1),
  (2, 'Spice', 'Delhi', 3, 0),
  (3, 'Coast', 'Pune', NULL, 1),
  (4, 'Anand', 'Pune', 4, 1);
SELECT id, name FROM place WHERE name LIKE 'A%' ORDER BY id;
SELECT id, name FROM place WHERE name LIKE '%a%' ORDER BY id;
SELECT 'Anand' LIKE 'a%' AS default_like_ignores_ascii_case;
```

**Expected output**

```output
id|name
1|Anand
4|Anand

id|name
1|Anand
3|Coast
4|Anand

default_like_ignores_ascii_case
1
```

**Edges:** Khali table pe naam wali dono queries sirf header deti hain. NULL naam `LIKE` se match nahi hota. `PRAGMA case_sensitive_like = ON` ke baad `'Anand' LIKE 'a%'` false ho jaata hai. `_` sirf ek character hai, `%` se alag.
:::

6. `ORDER BY rating DESC LIMIT 2` id 1 aur 4 kyun hai? `OFFSET 1` agli query mein id 2 aur 3 kyun hai?

:::answer
**Jawab:** `ORDER BY rating DESC LIMIT 2` id `1` aur id `4` deta hai. Agli query `ORDER BY id LIMIT 2 OFFSET 1` id `2` aur id `3` deti hai.

1. Ratings `5`, `3`, NULL, aur `4` hain. `DESC` badi rating pehle rakhta hai. SQLite NULL ko numbers se chhota maanta hai, isliye `DESC` mein NULL aakhri taraf jaata hai.
2. Pehli do rows id `1` (rating `5`) aur id `4` (rating `4`) hain. Spice rating `3` teesri jagah reh jaata hai. Coast ki NULL rating is cut mein nahi aati.
3. Doosri query id se sort karti hai: `1`, `2`, `3`, `4`. `OFFSET 1` pehli row chhodta hai. `LIMIT 2` agle do leta hai. Bachte hain id `2` aur id `3`.
4. `LIMIT` kaatne se pehle `ORDER BY` lagna chahiye. Bina order ke "pehli do" ka matlab engine ke plan pe depend karta hai.

```sql
CREATE TABLE place (
  id INT PRIMARY KEY,
  name TEXT NOT NULL,
  city TEXT,
  rating INT,
  veg INT NOT NULL
);
INSERT INTO place VALUES
  (1, 'Anand', 'Delhi', 5, 1),
  (2, 'Spice', 'Delhi', 3, 0),
  (3, 'Coast', 'Pune', NULL, 1),
  (4, 'Anand', 'Pune', 4, 1);
SELECT id, name, rating FROM place ORDER BY rating DESC LIMIT 2;
SELECT id FROM place ORDER BY id LIMIT 2 OFFSET 1;
```

**Expected output**

```output
id|name|rating
1|Anand|5
4|Anand|4

id
2
3
```

**Edges:** Khali table dono queries pe sirf header deti hai. `OFFSET 10` itni rows na hon to sirf header bachta hai, error nahi. Do rows ki rating same ho to `DESC` unka aapas ka order pakka nahi, jab tak doosra column `ORDER BY` mein na ho. `LIMIT 0` koi data row nahi deta.
:::

## Assignment

`TopRated.java` likho. Chaar ratings socho: id 1 par 5, id 2 par 3, id 3 unknown, id 4 par 4. Unknown ko top list mein mat lo. Sabse bade do ids print karo, pehle 1 phir 4. Usse pehle ek line `kept` aur `2` print karo. Public class aur file ka naam same rakho. SQL wala `LIMIT` query khud chala ke milao.

```text
kept
2
1
4
```

## Q&A

:::qa
WHERE NULL comparison ko true kyun nahi maanta?
---
SQL teen values rakhta hai: true, false, unknown. Kisi bhi comparison mein ek taraf NULL ho to result unknown hota hai, true nahi. `WHERE` sirf true rakhta hai, isliye row girti hai. `rating > 3` unknown rating pe row nahi deta.

`IS NULL` isi gap ke liye hai. `= NULL` likhne se query chal padti hai aur chup chaap khali rehti hai. Yeh syntax error nahi hai. Yeh galat result hai, jo test ke bina dikhta nahi.
:::

:::qa
AND aur OR unknown ke saath kaise judte hain?
---
False AND kuch bhi false hai, chahe doosra unknown ho. True OR kuch bhi true hai, chahe doosra unknown ho. True AND unknown unknown rehta hai. False OR unknown unknown rehta hai. `NOT` unknown ko unknown hi chhodta hai.

Isliye `OR` kabhi kabhi NULL wali row ko doosri true condition se bacha leta hai, jaise Coast `city = 'Pune'` se bachi. `AND` usi row ko gira deta hai agar doosri condition rating pe ho aur rating NULL ho.
:::

:::qa
LIKE par index kyun nahi lagta?
---
Leading `%` shuruaat chhupa deta hai. Index sorted shuruaat se dhoondhta hai. Beech ya ant ka pattern poori list maangta hai. SQLite ka default `LIKE` case ignore karta hai, isliye `A%` bhi aksar scan rehta hai jab tak case-sensitive like on na ho.

Function bhi index todta hai: `UPPER(name) = 'ASHA'` column ki stored value nahi padhta. Indexes chapter in plans ko `EXPLAIN` se dikhata hai.
:::

:::qa
DISTINCT aur GROUP BY mein abhi kya farak hai?
---
`DISTINCT` duplicate selected rows hataata hai. Woh count nahi deta. `GROUP BY` groups banata hai taaki `COUNT` ya `SUM` har group ka alag ho. Sirf unique naam chahiye to `DISTINCT` chhota hai. Har naam ke saath kitni rows hain, yeh `GROUP BY` hai.

Dono ke baad `ORDER BY` lagao agar screen ka order pakka chahiye. Unique ka matlab sorted nahi hota.
:::

:::qa
OFFSET badi page pe dheema kyun hai?
---
`OFFSET 10000` ka matlab hai pehli das hazaar sorted rows banao aur phenk do. Engine woh kaam karta hai, phir aapko agli bees deta hai. Page jitna aage, utna pheka hua kaam.

Keyset isse bachta hai: "id 10000 se badi agli bees". Index seedha us id pe ja sakta hai. Yeh tab chalta hai jab order ek stable key ho. Optimization chapter us query ko chalata hai.
:::

:::qa
SELECT ka alias WHERE mein kyun nahi milta?
---
Logical order mein `WHERE` `SELECT` se pehle hai. Alias abhi bana hi nahi. `ORDER BY` `SELECT` ke baad hai, isliye SQLite wahan alias maan leta hai. `WHERE` mein table ke column ka naam likho.

Agar expression lamba hai aur use filter bhi karna hai, to subquery ya CTE mein pehle expression banao, bahar `WHERE` likho. Agle chapter CTE yahi kaam aasaan banati hai.
:::
