---
title: Query Optimization
slug: query-optimization
section: sql
description: Slow query ka plan, SELECT star, N+1, function, leading wildcard, aur keyset page.
tags: [sql, explain, index, n-plus-one, keyset]
---

## Introduction

Slow query ka pehla kaam andaza nahi, plan padhna hai. `EXPLAIN QUERY PLAN` batata hai ki engine scan kar rahi hai ya index se search. `SELECT *` extra columns khinchta hai aur ordinal tod sakta hai. N+1 ka matlab hai teen parents ke liye chaar round trips, jab ek join ek trip mein kaam khatam kar de.

Is chapter mein paanch sawal hain. City index search kyun hai, phir bhi `ORDER BY id` temp b-tree kyun maangta hai? Screen ko naam chahiye to salary result mein kyun aati hai? Teen orders aur har user ki alag query chaar trips kyun hai? `UPPER(city)` aur leading `%` index kyun chhodte hain? `OFFSET` skipped rows kyun chalta hai, aur keyset `id > ?` kyun seedha shuru hota hai?

Scripts SQLite pe chalti hain. Scores aur salaries lesson numbers hain. [Filtering & Sorting](../filtering-sorting/) ne `WHERE`, `LIKE`, aur `OFFSET` dikhaya tha. [Views & Stored Procedures](../views-stored-procedures/) ne saved `SELECT` dikhaya. Java loop [JDBC](../jdbc/) mein phir aata hai. Yahan ka hisaab kisi company ka production log nahi hai.

## 1. Read the slow query

:::company
name: Google Maps
hi: Google Maps yeh khule mein karta hai: koi jagah search karta hai aur map route dikhata hai. Diagram yahi dikhata hai: slow query ka plan padh kar scan aur search alag karta hai.
en: Google Maps reads a slow query plan and separate a scan from a search. In public, a person searches a place and the map draws a route.
:::

:::steps
title: Read the plan
subtitle: Jaise Google Maps plan mein scan aur search alag kare
nodes: SCAN | SEARCH | sort
captions: whole table | index | temp tree
pill: ok | idx_city
step: 1. Filter | city = Delhi index se search hai | focus: 0
step: 2. Order | ORDER BY id temp b-tree maangta hai | focus: 1
step: 3. Next index | (city, id) dono kaam kar sakta hai | focus: 2
:::

### 1.1 Scan, search, and rows you throw away

![Ek indexed lookup, kai chhoti queries ke bajaye](../../../assets/linkedin/n-plus-one-indexing.png)


Slow query padhte waqt teen cheezein dekho. Pehli, time. Doosri, kitni rows padhi gayin aur kitni rows result mein aayi. Teesri, plan: `SCAN` poori table hai, `SEARCH ... USING INDEX` index se kam rows hai. Bahut rows padhna aur thodi rows dena aksar slow ka matlab hai. Is lesson mein company ka timer nahi hai. Plan hi padhai hai.

Sample table `t` mein teen rows hain: id `1` aur `2` Delhi, scores `90` aur `80`, id `3` Pune score `70`. Index `idx_city` sirf `city` pe hai. `WHERE city = 'Delhi'` is index se search karti hai. Plan kehta hai `SEARCH t USING INDEX idx_city (city=?)`. `?` ka matlab hai value bind ho sakti hai. Yahan literal `'Delhi'` hai, lekin plan shape wahi hai.

### 1.2 The city index is not ordered by id

Doosri query wahi filter hai, plus `ORDER BY id`. Search ab bhi `idx_city` use karti hai. Uske baad line hai `USE TEMP B-TREE FOR ORDER BY`. Matlab city index Delhi ki rows id ke order mein nahi rakhta. Engine un rows ko ek temporary b-tree mein sort karti hai. Filter tez ho sakta hai aur sort phir bhi alag kaam hai.

Agla design composite index `(city, id)` hai. Woh pehle city se search kare, aur ek city ke andar id pehle se ordered ho. Neeche wahi index `idx_city_id` hai. Plan `SEARCH t USING COVERING INDEX idx_city_id (city=?)` hai, aur temp b-tree ki line nahi hai. Covering isliye hai kyunki query sirf `id` maangti hai aur `id` index mein hai. Yeh agla design hai, kisi live catalog ka plan nahi.

```sql
CREATE TABLE t (id INT PRIMARY KEY, city TEXT, score INT);
INSERT INTO t VALUES (1,'Delhi',90),(2,'Delhi',80),(3,'Pune',70);
CREATE INDEX idx_city ON t(city);
EXPLAIN QUERY PLAN SELECT id, city FROM t WHERE city = 'Delhi';
EXPLAIN QUERY PLAN SELECT id FROM t WHERE city = 'Delhi' ORDER BY id;
```

**Expected output**

```output
plan
SEARCH t USING INDEX idx_city (city=?)

plan
SEARCH t USING INDEX idx_city (city=?)
USE TEMP B-TREE FOR ORDER BY
```

```sql
CREATE TABLE t (id INT PRIMARY KEY, city TEXT, score INT);
INSERT INTO t VALUES (1,'Delhi',90),(2,'Delhi',80),(3,'Pune',70);
CREATE INDEX idx_city_id ON t(city, id);
EXPLAIN QUERY PLAN SELECT id FROM t WHERE city = 'Delhi' ORDER BY id;
```

**Expected output**

```output
plan
SEARCH t USING COVERING INDEX idx_city_id (city=?)
```

## 2. The cost of SELECT *

:::company
name: Zomato
hi: Zomato yeh khule mein karta hai: diner restaurant se order karta hai aur delivery partner wahi order laata hai. Diagram yahi dikhata hai: screen ke liye sirf naam maange, poori salary row nahi.
en: Zomato asks only for the name the screen needs, not every salary column. In public, a diner orders from a restaurant and a delivery partner brings that order.
:::

:::steps
title: Ask for the columns you show
subtitle: Jaise Zomato sirf naam maange, salary nahi
nodes: SELECT * | name | ordinal
captions: extra columns | screen | position
pill: warn | salary rides along
step: 2. Star | id, name, aur salary teeno aate hain | focus: 1
step: 2. Need | Screen ko sirf name chahiye | focus: 1
step: 2. name | Column 2 tab tak name hai jab list na badle | focus: 1
step: 1. SELECT * | "Ask for the columns you show" mein SELECT * pehla stop hai, name se pehle. Neeche likha "extra columns" batata hai ki is stop pe kya dekhna hai: SELECT * ka matlab yahan extra columns hai. | focus: 0
step: 3. ordinal | "Ask for the columns you show" mein ordinal aakhri stop hai, name ke baad. Neeche likha "position" batata hai ki is stop pe kya dekhna hai: ordinal ka matlab yahan position hai. | focus: 2
:::

### 2.1 Extra columns travel with the row

:::steps
title: Extra columns travel with the row
subtitle: Jaise Extra columns travel with the row ko chhote example se trace karo
nodes: SELECT * | id | name | salary
captions: shuru | check | result | edge
pill: ok | trace
step: 1. SELECT * | table ke saare columns laata hai. | focus: 0
step: 2. id | Is sample mein id, name, aur salary hain. | focus: 1
step: 3. name | Screen agar sirf naam dikhati hai, to salary phir bhi result mein aati hai. | focus: 2
step: 4. salary | Woh network pe, memory mein, aur log mein extra hain. | focus: 3
:::

`SELECT *` table ke saare columns laata hai. Is sample mein `id`, `name`, aur `salary` hain. Screen agar sirf naam dikhati hai, to salary phir bhi result mein aati hai. `900` aur `400` lesson numbers hain. Woh network pe, memory mein, aur log mein extra hain. Chhoti table pe farak chhota hai. Lambi row aur bahut pages pe yahi star mehnga ho jaata hai, kyunki aap woh bytes padhte ho jo screen use nahi karti.

Doosri query `SELECT name` hai. Result mein salary hai hi nahi. Yahi view wala idea hai: jo column chahiye, wahi likho. [Views & Stored Procedures](../views-stored-procedures/) ne `delhi` se salary hataayi thi. Yahan wahi hisaab seedhi query pe hai. `ORDER BY id` dono results ko stable rakhta hai.

### 2.2 Positions break when the list changes

`SELECT *` ka column `2` aaj `name` hai, kyunki order `id`, `name`, `salary` hai. Java `getString(2)` aaj naam padhega. Kal koi `city` ko `name` se pehle laga de, to column `2` naam nahi rehta. Code chup chap galat field dikhaata hai. Yeh ordinal todna hai. `SELECT name` naam ko naam se pakadta hai. Position table ke order pe depend nahi karti.

Star ka doosra nuksaan yeh hai ki aap soch bhi nahi paate kaun sa column sensitive hai. Salary screen pe nahi hai, phir bhi result mein hai. Explicit list review mein dikhti hai. `*` review mein chhupti hai. Isliye list likho, star tab chhod do jab aap sach mein saari columns maangte ho.

```sql
CREATE TABLE t (id INT PRIMARY KEY, name TEXT, salary INT);
INSERT INTO t VALUES (1,'Asha',900),(2,'Rahul',400);
SELECT * FROM t ORDER BY id;
SELECT name FROM t ORDER BY id;
```

**Expected output**

```output
id|name|salary
1|Asha|900
2|Rahul|400

name
Asha
Rahul
```

## 3. N plus one round trips

:::company
name: Swiggy
hi: Swiggy yeh khule mein karta hai: customer khana order karta hai, restaurant accept karta hai, aur delivery partner wahi order le jaata hai. Diagram yahi dikhata hai: teen orders ke users ek join se laa hai.
en: Swiggy loads the users for three orders with one join. In public, a customer places a food order, the restaurant accepts it, and a delivery partner carries that order.
:::

:::steps
title: One join, one trip
subtitle: Jaise Swiggy teen orders ke users ek join se laaye
nodes: 1 list | 3 lookups | 1 join
captions: orders | per user | together
pill: bad | 4 trips
step: 1. Parents | Teen orders ek query hai | focus: 0
step: 2. Loop | Har user ki alag query teen aur hai | focus: 1
step: 3. Join | Wahi rows ek round trip mein | focus: 2
:::

### 3.1 Four trips, then one

Is lesson mein teen orders hain. Ek query orders laati hai. Phir loop har order ke user ke liye alag query chalaata hai. `1 + 3` matlab `4` round trips. Do orders ka user Asha hi ho, tab bhi naive loop teen baar poochhta hai. Woh repeat notice nahi karta. Ek join order aur user ek saath laata hai. App ek round trip karti hai. Yeh lesson ki ginti hai, kisi feed ka traffic nahi.

Picture wahi farak dikhati hai: kai chhoti queries ek taraf, ek indexed lookup doosri taraf.

![Many small queries beside one indexed lookup](../../../assets/linkedin/n-plus-one-indexing.png)

Java neeche wahi ginti print karti hai. `parents` `3` hai. `nplus1` `4` hai. `join` `1` hai. Database is program mein nahi hai. Yeh sirf round-trip ka model hai, taaki `4` aur `1` aankhon ke saamne rahein.

### 3.2 Same rows from a subquery or a join

Correlated subquery ek SQL statement hai, lekin andar ka `SELECT` bahar ki row se juda hai. Engine use har order pe dobara soch sakti hai. Join wahi kaam set ki tarah karta hai. Neeche dono queries same rows deti hain: order `10` Asha, `11` Rahul, `12` Asha. Neha `usr` mein hai, lekin uska order nahi hai, isliye result mein nahi. Inner join aur yeh subquery dono orders se shuru hote hain.

App wala N+1 alag hai. Wahan client teen extra statements bhejta hai. Yahan client ek statement bhejta hai, chahe andar correlation ho. Rewrite isliye join hai: ek plan, ek trip, wahi rows. JDBC chapter us Java loop ko alag dikhata hai. Yahan SQL dono shapes ko same output pe milaata hai.

```java RoundTrips.java run
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.Statement;

public class RoundTrips {
    static Connection open() throws Exception {
        return DriverManager.getConnection("jdbc:h2:mem:RoundTrips;DB_CLOSE_DELAY=-1", "sa", "");
    }
    static String cell(ResultSet rs, int i) throws Exception {
        String value = rs.getString(i);
        return rs.wasNull() ? "NULL" : value;
    }

    public static void main(String[] args) throws Exception {
        // 3 parents: one list query plus one query each is 4. One join is 1.
        try (Connection c = open(); Statement st = c.createStatement()) {
            st.execute("CREATE TABLE usr (id INT PRIMARY KEY, name VARCHAR(20))");
            st.execute("CREATE TABLE ord (id INT PRIMARY KEY, uid INT, amt INT)");
            st.execute("INSERT INTO usr VALUES (1,'Asha'),(2,'Rahul'),(3,'Neha')");
            st.execute("INSERT INTO ord VALUES (10,1,50),(11,2,20),(12,1,30)");
            int trips = 0;
            try (PreparedStatement list = c.prepareStatement("SELECT id FROM usr ORDER BY id");
                 ResultSet ids = list.executeQuery()) {
                trips++;
                try (PreparedStatement one = c.prepareStatement("SELECT COUNT(*) FROM ord WHERE uid = ?")) {
                    while (ids.next()) {
                        one.setInt(1, ids.getInt(1));
                        try (ResultSet rs = one.executeQuery()) { rs.next(); }
                        trips++;
                    }
                }
            }
            int joins = 0;
            try (PreparedStatement join = c.prepareStatement(
                    "SELECT u.name, o.id FROM usr u JOIN ord o ON u.id = o.uid");
                 ResultSet rs = join.executeQuery()) {
                while (rs.next()) { /* walk the one result */ }
                joins++;
            }
            System.out.println("nplus1");
            System.out.println(trips);
            System.out.println("join");
            System.out.println(joins);
        }
    }

}
```

**Expected output**

```output
nplus1
4
join
1
```

```sql
CREATE TABLE usr (id INT PRIMARY KEY, name TEXT);
CREATE TABLE ord (id INT PRIMARY KEY, user_id INT, amt INT);
INSERT INTO usr VALUES (1,'Asha'),(2,'Rahul'),(3,'Neha');
INSERT INTO ord VALUES (10,1,50),(11,2,20),(12,1,30);
SELECT o.id, (SELECT u.name FROM usr u WHERE u.id = o.user_id) AS name FROM ord o ORDER BY o.id;
SELECT o.id, u.name FROM ord o JOIN usr u ON u.id = o.user_id ORDER BY o.id;
```

**Expected output**

```output
id|name
10|Asha
11|Rahul
12|Asha

id|name
10|Asha
11|Rahul
12|Asha
```

## 4. Do not hide the indexed column

:::company
name: Netflix
hi: Netflix yeh khule mein karta hai: viewer play dabata hai aur woh title stream hona shuru hota hai. Diagram yahi dikhata hai: city column ko function mein lapet kar index chhod hai.
en: Netflix wraps a city column in a function and miss the index. In public, a viewer presses play and that title starts streaming.
:::

:::steps
title: Keep the column bare
subtitle: Jaise Netflix function se index na chhode
nodes: bare column | UPPER | %ha
captions: search | scan | scan
pill: warn | index missed
step: 1. Equal | city = Delhi idx_city se search hai | focus: 0
step: 2. Function | UPPER(city) poori table scan karti hai | focus: 1
step: 3. Wildcard | Leading % index ki shuruaat chhupa deta hai | focus: 2
:::

### 4.1 UPPER turns a search into a scan

:::steps
title: UPPER turns a search into a scan
subtitle: Jaise UPPER turns a search into a scan ko chhote example se trace karo
nodes: city = 'Delhi' | SEARCH t USING INDEX idx_cit | UPPER(city) = 'DELHI' | SCAN t
captions: shuru | check | result | edge
pill: ok | trace
step: 1. city = 'Delhi' | Index stored value pe sorted hai. | focus: 0
step: 2. SEARCH t USING INDEX idx_cit | us value ko seedha dhoondhti hai, isliye plan hai. | focus: 1
step: 3. UPPER(city) = 'DELHI' | har row pe function chalaati hai. | focus: 2
step: 4. SCAN t | Stored city ab key nahi rahi. | focus: 3
:::

Index stored value pe sorted hai. `city = 'Delhi'` us value ko seedha dhoondhti hai, isliye plan `SEARCH t USING INDEX idx_city` hai. `UPPER(city) = 'DELHI'` har row pe function chalaati hai. Stored city ab key nahi rahi. Plan `SCAN t` hai. Matlab index maujood hai aur phir bhi use nahi hua. Function ko column se hatao. Value ko query side pe badlo, column ko mat lapeto.

Default `LIKE` bhi is script mein scan hai, `As%` pe bhi aur `%ha` pe bhi. SQLite ka default `LIKE` ASCII case ignore karta hai, isliye prefix bhi aksar index nahi leta. Yeh wahi rule hai jo filtering chapter ne case ke baare mein kaha tha. Function aur default `LIKE` dono yahan scan dikhate hain. Equal city search hai.

### 4.2 The leading wildcard still scans

`PRAGMA case_sensitive_like = ON` ke baad `LIKE 'As%'` index use karti hai. Plan `SEARCH t USING INDEX idx_name (name>? AND name<?)` hai. Shuruaat `As` pata hai, isliye index ek range hai. `LIKE '%ha'` ab bhi `SCAN t` hai. Leading `%` shuruaat chhupa deta hai. Index sorted shuruaat se dhoondhta hai, beech ke pattern se nahi.

Rows bhi yahi kehti hain. `As%` sirf Asha hai, id `1`. `%ha` Asha aur Neha hai, kyunki dono mein `ha` hai. Rahul mein `ha` nahi, isliye teesri row nahi aati. Prefix aur leading wildcard ka result alag hai, aur plan bhi alag hai jab case-sensitive like on ho. Default mode mein dono scan the. Isliye `LIKE` likhte waqt shuruaat saaf rakho, aur case rule yaad rakho.

```sql
CREATE TABLE t (id INT PRIMARY KEY, city TEXT, name TEXT, score INT);
INSERT INTO t VALUES (1,'Delhi','Asha',90),(2,'Delhi','Neha',80),(3,'Pune','Rahul',70);
CREATE INDEX idx_city ON t(city);
CREATE INDEX idx_name ON t(name);
EXPLAIN QUERY PLAN SELECT id FROM t WHERE city = 'Delhi';
EXPLAIN QUERY PLAN SELECT id FROM t WHERE UPPER(city) = 'DELHI';
EXPLAIN QUERY PLAN SELECT id FROM t WHERE name LIKE 'As%';
EXPLAIN QUERY PLAN SELECT id FROM t WHERE name LIKE '%ha';
```

**Expected output**

```output
plan
SEARCH t USING INDEX idx_city (city=?)

plan
SCAN t

plan
SCAN t

plan
SCAN t
```

```sql
CREATE TABLE t (id INT PRIMARY KEY, city TEXT, name TEXT);
INSERT INTO t VALUES (1,'Delhi','Asha'),(2,'Delhi','Neha'),(3,'Pune','Rahul');
CREATE INDEX idx_name ON t(name);
PRAGMA case_sensitive_like = ON;
EXPLAIN QUERY PLAN SELECT id FROM t WHERE name LIKE 'As%';
EXPLAIN QUERY PLAN SELECT id FROM t WHERE name LIKE '%ha';
SELECT id, name FROM t WHERE name LIKE 'As%' ORDER BY id;
SELECT id, name FROM t WHERE name LIKE '%ha' ORDER BY id;
```

**Expected output**

```output
plan
SEARCH t USING INDEX idx_name (name>? AND name<?)

plan
SCAN t

id|name
1|Asha

id|name
1|Asha
2|Neha
```

## 5. Keyset pages instead of OFFSET

:::company
name: IRCTC
hi: IRCTC yeh khule mein karta hai: passenger train book karta hai aur site us booking ka PNR dikhati hai. Diagram yahi dikhata hai: agli page ek id ke baad se shuru karta hai.
en: IRCTC starts the next page after an id. In public, a passenger books a train and the site shows that booking's PNR.
:::

:::steps
title: Start after the last id
subtitle: Jaise IRCTC agli page id ke baad se shuru kare
nodes: OFFSET | skip | id >
captions: walk | thrown away | keyset
pill: ok | ids 3 and 4
step: 1. Offset | Pehli do rows padhi jaati hain, phir phenk di jaati hain | focus: 0
step: 3. Keyset | id > 2 seedha agle id pe jaata hai | focus: 2
step: 3. Page | Neha aur Kabir, id 3 phir 4 | focus: 2
step: 2. skip | "Start after the last id" mein skip OFFSET aur id > ke beech hai. Neeche likha "thrown away" batata hai ki is stop pe kya dekhna hai: skip ka matlab yahan thrown away hai. | focus: 1
:::

### 5.1 OFFSET still walks the skipped rows

:::steps
title: OFFSET still walks the skipped rows
subtitle: Jaise OFFSET still walks the skipped rows ko chhote example se trace karo
nodes: LIMIT 2 OFFSET 2 | 3 | 4 | OFFSET 2
captions: shuru | check | result | edge
pill: ok | trace
step: 1. LIMIT 2 OFFSET 2 | is chaar-row table pe id aur deta hai, Neha aur Kabir. | focus: 0
step: 2. 3 | Wahi do rows keyset bhi deta hai. | focus: 1
step: 3. 4 | pehle sorted rows banata hai, do ko chhodta hai, phir agli do rakhta hai. | focus: 2
step: 4. OFFSET 2 | Engine chhodi hui rows phir bhi padhta hai. | focus: 3
:::

`LIMIT 2 OFFSET 2` is chaar-row table pe id `3` aur `4` deta hai, Neha aur Kabir. Wahi do rows keyset bhi deta hai. Printed result same hai. Kaam same nahi hai. `OFFSET 2` pehle sorted rows banata hai, do ko chhodta hai, phir agli do rakhta hai. Engine chhodi hui rows phir bhi padhta hai. Page jitni aage, utna pheka hua kaam. Is chhoti table pe time ka farak dikhta nahi. Shape dikhta hai.

Bada offset isi wajah se dheema hota hai. `OFFSET 10000` ka matlab hai das hazaar rows sort karke phenkna, phir agli page dena. Yeh lesson number hai, kisi listing ka page size nahi. Filtering chapter ne chhota offset dikhaya tha. Yahan uska cost wala hissa hai.

### 5.2 The next page is id greater than the last one

:::steps
title: The next page is id greater than the last one
subtitle: Jaise The next page is id greater than the last one ko chhote example se trace karo
nodes: id > 2 | ORDER BY id | LIMIT 2 | 1
captions: shuru | check | result | edge
pill: ok | trace
step: 1. id > 2 | Id Asha aur id Rahul pehle page man lo. | focus: 0
step: 2. ORDER BY id | Agli page unke baad shuru hoti hai. | focus: 1
step: 3. LIMIT 2 | Result id Neha aur id Kabir hai. | focus: 2
step: 4. 1 | Index primary key pe seedha us id ke baad ja sakta hai. | focus: 3
:::

Keyset kehta hai: `id > 2`, `ORDER BY id`, `LIMIT 2`. Id `1` Asha aur id `2` Rahul pehle page man lo. Agli page unke baad shuru hoti hai. Result id `3` Neha aur id `4` Kabir hai. Index primary key pe seedha us id ke baad ja sakta hai. Skipped rows ko banakar phenkna nahi padta. Yeh tab chalta hai jab order ek stable key ho. Sirf naam pe keyset hil sakta hai, kyunki do logon ka naam same ho sakta hai. Id stable hai.

Java wahi page print karti hai: ids `3` aur `4`. Loop `id > 2` rakhta hai aur do ke baad rukta hai. SQL script wahi rows name ke saath dikhati hai. Dono ko milao. Offset wala script same names deta hai, taaki farak result mein nahi, walk mein ho.

```sql
CREATE TABLE t (id INT PRIMARY KEY, name TEXT);
INSERT INTO t VALUES (1,'Asha'),(2,'Rahul'),(3,'Neha'),(4,'Kabir');
SELECT id, name FROM t WHERE id > 2 ORDER BY id LIMIT 2;
```

**Expected output**

```output
id|name
3|Neha
4|Kabir
```

```sql
CREATE TABLE t (id INT PRIMARY KEY, name TEXT);
INSERT INTO t VALUES (1,'Asha'),(2,'Rahul'),(3,'Neha'),(4,'Kabir');
SELECT id, name FROM t ORDER BY id LIMIT 2 OFFSET 2;
```

**Expected output**

```output
id|name
3|Neha
4|Kabir
```

```java KeysetPage.java run
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.Statement;

public class KeysetPage {
    static Connection open() throws Exception {
        return DriverManager.getConnection("jdbc:h2:mem:KeysetPage;DB_CLOSE_DELAY=-1", "sa", "");
    }
    static String cell(ResultSet rs, int i) throws Exception {
        String value = rs.getString(i);
        return rs.wasNull() ? "NULL" : value;
    }

    public static void main(String[] args) throws Exception {
        // keyset page: id greater than 2, limit 2, in id order
        try (Connection c = open(); Statement st = c.createStatement()) {
            st.execute("CREATE TABLE item (id INT PRIMARY KEY)");
            try (PreparedStatement ps = c.prepareStatement("INSERT INTO item (id) VALUES (?)")) {
                for (int id : new int[]{1, 2, 3, 4}) { ps.setInt(1, id); ps.executeUpdate(); }
            }
            try (PreparedStatement ps = c.prepareStatement("SELECT id FROM item WHERE id > ? ORDER BY id LIMIT 2")) {
                ps.setInt(1, 2);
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
3
4
```

> Yaad rakho: `idx_city` search karta hai, `ORDER BY id` temp b-tree maangta hai. `SELECT *` salary bhi laata hai. Teen orders ka loop chaar trips hai, join ek. Function aur leading `%` scan karte hain. Keyset `id > 2` hai.

## Summary

- **1. Read the slow query.** ![Ek indexed lookup, kai chhoti queries ke bajaye](../../../assets/linkedin/n-plus-one-indexing.png)
- **2. The cost of SELECT *.** `SELECT *` table ke saare columns laata hai.
- **3. N plus one round trips.** Phir loop har order ke user ke liye alag query chalaata hai.
- **4. Do not hide the indexed column.** `city = 'Delhi'` us value ko seedha dhoondhti hai, isliye plan `SEARCH t USING INDEX idx_city` hai.
- **5. Keyset pages instead of OFFSET.** `LIMIT 2 OFFSET 2` is chaar-row table pe id `3` aur `4` deta hai, Neha aur Kabir.
- `idx_city` search karta hai, `ORDER BY id` temp b-tree maangta hai. `SELECT *` salary bhi laata hai. Teen orders ka loop chaar trips hai, join ek. Function aur leading `%` scan karte hain. Keyset `id > 2` hai.
## Practice Questions

1. Pehli plan line `SEARCH t USING INDEX idx_city` kyun hai, aur doosri plan mein temp b-tree kyun hai?

:::answer
**Jawab:** Pehli plan line `SEARCH t USING INDEX idx_city (city=?)` hai, kyunki `city = 'Delhi'` index ke column se milta hai. Doosri plan mein temp b-tree hai, kyunki wahi filter `ORDER BY id` maangta hai aur `idx_city` id ka order nahi rakhta.

1. Index `idx_city` sirf `city` pe hai. Index woh structure hai jo column ki value se row tak jump karta hai. `Delhi` us jump se mil sakta hai, isliye pehli line search hai, scan nahi.
2. Doosri query wahi city filter rakhti hai aur `ORDER BY id` jodti hai. Search phir `idx_city` se hota hai.
3. Us index ke andar Delhi ki rows id ke order mein hone ka wada nahi. Engine alag se sort karta hai. Agli line `USE TEMP B-TREE FOR ORDER BY` hai.
4. Temp b-tree us sort ki temporary structure hai. Woh index nahi jo aapne `CREATE INDEX` se banaya. Primary key `id` alag index hai. Primary key woh column hai jo row ko pehchanta hai.

```sql
CREATE TABLE t (id INT PRIMARY KEY, city TEXT, score INT);
INSERT INTO t VALUES (1, 'Delhi', 90), (2, 'Delhi', 80), (3, 'Pune', 70);
CREATE INDEX idx_city ON t(city);
EXPLAIN QUERY PLAN SELECT id, city FROM t WHERE city = 'Delhi';
EXPLAIN QUERY PLAN SELECT id FROM t WHERE city = 'Delhi' ORDER BY id;
```

**Expected output**

```output
plan
SEARCH t USING INDEX idx_city (city=?)

plan
SEARCH t USING INDEX idx_city (city=?)
USE TEMP B-TREE FOR ORDER BY
```

**Edges:** Khali table pe bhi yahi do plans chhapte hain. `ORDER BY city` is index pe temp b-tree na maange, kyunki order index ke barabar hai. `UPPER(city)` search ko scan bana deta hai. Bahut saari Delhi rows pe bhi sort ki line reh sakti hai. Plan yeh nahi batata ki result mein kitni rows aayengi.
:::

2. `(city, id)` wale plan mein temp b-tree ki line kyun nahi hai?

:::answer
**Jawab:** `(city, id)` wale plan mein temp b-tree ki line nahi hai, kyunki index pehle city se Delhi chunta hai aur uske andar id ka order pehle se hai.

1. `idx_city_id` do columns pe hai, pehle `city`, phir `id`. Left prefix `city = 'Delhi'` search karta hai.
2. Us prefix ke andar rows id ke hisaab se rakhi hain. `ORDER BY id` wahi order maangta hai. Alag sort ki zaroorat nahi.
3. Plan `SEARCH t USING COVERING INDEX idx_city_id (city=?)` hai. Covering ka matlab hai yeh query jo columns maangti hai, woh index mein hi hain, table pe wapas jaane ki zaroorat nahi.
4. `USE TEMP B-TREE FOR ORDER BY` is plan mein nahi aata. Sirf city wala index yeh line maangta tha, kyunki usme id ka order nahi tha.

```sql
CREATE TABLE t (id INT PRIMARY KEY, city TEXT, score INT);
INSERT INTO t VALUES (1, 'Delhi', 90), (2, 'Delhi', 80), (3, 'Pune', 70);
CREATE INDEX idx_city_id ON t(city, id);
EXPLAIN QUERY PLAN SELECT id FROM t WHERE city = 'Delhi' ORDER BY id;
```

**Expected output**

```output
plan
SEARCH t USING COVERING INDEX idx_city_id (city=?)
```

**Edges:** `ORDER BY id DESC` is covering index pe bhi temp b-tree laa sakta hai, kyunki stored order ulta hai. `SELECT score` covering tod sakta hai, kyunki score index mein nahi. Khali table pe plan wahi rehta hai. `WHERE id = 1` bina city ke is index ka left prefix nahi hai, scan ho sakta hai.
:::

3. `SELECT *` salary kyun laata hai jab screen ko naam chahiye, aur column `2` kab galat field ban jaata hai?

:::answer
**Jawab:** `SELECT *` salary laata hai, chahe screen ko sirf naam chahiye. Aaj column `2` naam hai. Beech mein naya column aa jaaye to number `2` galat field ban jaata hai.

1. Table ke columns `id`, `name`, `salary` hain. `SELECT *` teeno laata hai. Pehli result mein Asha ki salary `900` aur Rahul ki `400` bhi hain.
2. Screen naam chahati hai. Doosri query `SELECT name` sirf `Asha` aur `Rahul` deti hai. Salary network pe nahi jaati.
3. Star result mein column `1` id hai, column `2` name hai, column `3` salary hai. Reader agar number `2` ko hamesha naam maane, to aaj sahi hai.
4. `ALTER` se `id` aur `name` ke beech naya column aa jaaye to number `2` us naye column pe khisak jaata hai. Naam se padhna is khisak se bachata hai.

```sql
CREATE TABLE t (id INT PRIMARY KEY, name TEXT, salary INT);
INSERT INTO t VALUES (1, 'Asha', 900), (2, 'Rahul', 400);
SELECT * FROM t ORDER BY id;
SELECT name FROM t ORDER BY id;
```

**Expected output**

```output
id|name|salary
1|Asha|900
2|Rahul|400

name
Asha
Rahul
```

**Edges:** Khali table pe star sirf teen columns ka header deta hai, salary phir bhi us shape mein hai. Ek hi column ki table pe `SELECT *` aur naam wali query ek jaisi hoti hain. NULL salary star result mein `NULL` chhapti hai. `SELECT *` view pe view ke columns deta hai, base table ke chhupe columns nahi.
:::

4. Teen orders pe N+1 `4` kyun hai aur join `1` kyun hai? Do orders ka user same ho to naive loop kya karta hai?

:::answer
**Jawab:** Teen orders pe N+1 `4` hai, kyunki ek list query aur har order ki ek lookup mil kar chaar trips hain. Join `1` hai, kyunki ek statement teen naam laati hai. Do orders ka user Asha ho to naive loop Asha ko do baar poochta hai. `asha_lookups` `2` hai.

1. Orders `10` aur `12` uid `1` Asha pe hain. Order `11` uid `2` Rahul pe hai. Neha ka order nahi.
2. Naive loop pehle orders ki list leta hai, yeh ek trip hai. Phir har uid ki alag query chalata hai. Teen orders, teen lookups. Kul `4`.
3. Asha do orders pe hai. Loop yaad nahi rakhta. Woh uid `1` do baar poochta hai, isliye `asha_lookups` `2` hai.
4. Join do tables ki rows ko condition pe jodata hai. Ek `JOIN` teen lines laata hai: `10` Asha, `11` Rahul, `12` Asha. Client ki trips `1` hain. SQL wahi teen lines do shapes se dikhata hai, ginnti Java model dikhati hai.

```sql
CREATE TABLE usr (id INT PRIMARY KEY, name TEXT);
CREATE TABLE ord (id INT PRIMARY KEY, user_id INT, amt INT);
INSERT INTO usr VALUES (1, 'Asha'), (2, 'Rahul'), (3, 'Neha');
INSERT INTO ord VALUES (10, 1, 50), (11, 2, 20), (12, 1, 30);
SELECT o.id, u.name FROM ord o JOIN usr u ON u.id = o.user_id ORDER BY o.id;
```

**Expected output**

```output
id|name
10|Asha
11|Rahul
12|Asha
```

```java OptAnsTrips.java run
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.Statement;

public class OptAnsTrips {
    public static void main(String[] args) throws Exception {
        // Three orders: one list plus one lookup each is 4. Orders 10 and 12 both ask for Asha.
        try (Connection c = DriverManager.getConnection("jdbc:h2:mem:OptAnsTrips");
             Statement st = c.createStatement()) {
            st.execute("CREATE TABLE usr (id INT PRIMARY KEY, name VARCHAR(20))");
            st.execute("CREATE TABLE ord (id INT PRIMARY KEY, uid INT)");
            st.execute("INSERT INTO usr VALUES (1,'Asha'),(2,'Rahul'),(3,'Neha')");
            st.execute("INSERT INTO ord VALUES (10,1),(11,2),(12,1)");
            int trips = 0;
            int ashaLookups = 0;
            try (PreparedStatement list = c.prepareStatement("SELECT uid FROM ord ORDER BY id");
                 ResultSet ids = list.executeQuery()) {
                trips++;
                try (PreparedStatement one = c.prepareStatement(
                        "SELECT name FROM usr WHERE id = ?")) {
                    while (ids.next()) {
                        int uid = ids.getInt(1);
                        one.setInt(1, uid);
                        try (ResultSet rs = one.executeQuery()) {
                            rs.next();
                        }
                        trips++;
                        if (uid == 1) {
                            ashaLookups++;
                        }
                    }
                }
            }
            int joins = 0;
            try (PreparedStatement join = c.prepareStatement(
                    "SELECT o.id, u.name FROM ord o JOIN usr u ON u.id = o.uid");
                 ResultSet rs = join.executeQuery()) {
                while (rs.next()) {
                    // one statement walks every order name
                }
                joins++;
            }
            System.out.println("nplus1");
            System.out.println(trips);
            System.out.println("asha_lookups");
            System.out.println(ashaLookups);
            System.out.println("join");
            System.out.println(joins);
        }
    }
}
```

**Expected output**

```output
nplus1
4
asha_lookups
2
join
1
```

**Edges:** Zero orders pe loop sirf ek list trip hai, `1`, lookups `0`. Khali `usr` pe join koi naam nahi deta, statement phir bhi ek hai. Loop agar user id ko map mein rakh le to Asha ki doosri lookup nahi jaati, trips `3` ho jaati hain: list aur do alag users. Index har lookup ko tez kar sakta hai, trips ki ginnti nahi mitaata.
:::

5. `UPPER(city)` scan kyun hai, aur `LIKE '%ha'` case-sensitive like on hone ke baad bhi scan kyun rehta hai?

:::answer
**Jawab:** `UPPER(city)` scan hai, kyunki function column ko dhak deta hai aur `idx_city` `Delhi` store karta hai, `DELHI` nahi. `LIKE '%ha'` case-sensitive like on hone ke baad bhi scan rehta hai, kyunki leading `%` prefix nahi deta.

1. `city = 'Delhi'` search hai: `SEARCH t USING INDEX idx_city`. Index stored value se jump karta hai.
2. `UPPER(city) = 'DELHI'` pehle har city ko badalta hai. Index ki entry `Delhi` hai. Plan `SCAN t` hai.
3. `PRAGMA case_sensitive_like = ON` ke baad `LIKE 'As%'` range search hai, `name>? AND name<?`. Prefix `As` Asha ko chunta hai.
4. `LIKE '%ha'` shuru mein `%` rakhta hai. Case-sensitive setting range tab banati hai jab pattern letter se shuru ho. Leading wildcard pe plan `SCAN t` rehta hai. Rows phir bhi Asha aur Neha hain, kyunki dono `ha` pe khatam hote hain.

```sql
CREATE TABLE t (id INT PRIMARY KEY, city TEXT, name TEXT, score INT);
INSERT INTO t VALUES (1, 'Delhi', 'Asha', 90), (2, 'Delhi', 'Neha', 80), (3, 'Pune', 'Rahul', 70);
CREATE INDEX idx_city ON t(city);
CREATE INDEX idx_name ON t(name);
EXPLAIN QUERY PLAN SELECT id FROM t WHERE city = 'Delhi';
EXPLAIN QUERY PLAN SELECT id FROM t WHERE UPPER(city) = 'DELHI';
PRAGMA case_sensitive_like = ON;
EXPLAIN QUERY PLAN SELECT id FROM t WHERE name LIKE 'As%';
EXPLAIN QUERY PLAN SELECT id FROM t WHERE name LIKE '%ha';
SELECT id, name FROM t WHERE name LIKE 'As%' ORDER BY id;
SELECT id, name FROM t WHERE name LIKE '%ha' ORDER BY id;
```

**Expected output**

```output
plan
SEARCH t USING INDEX idx_city (city=?)

plan
SCAN t

plan
SEARCH t USING INDEX idx_name (name>? AND name<?)

plan
SCAN t

id|name
1|Asha

id|name
1|Asha
2|Neha
```

**Edges:** Khali table pe scan aur search wahi rehte hain, selects sirf header dete hain. `LIKE 'as%'` case-sensitive mode mein Asha ko nahi chunta. NULL city pe `UPPER` NULL hai aur `= 'DELHI'` use nahi rakhta. Beech ka `%`, jaise `A%a`, prefix se shuru ho to search reh sakta hai.
:::

6. `OFFSET 2` aur `id > 2` is chhoti table pe same rows kyun dete hain, aur bada offset dheema kyun hai?

:::answer
**Jawab:** Is chhoti table pe `OFFSET 2` aur `id > 2` dono id `3` Neha aur id `4` Kabir dete hain. Ids `1, 2, 3, 4` mein koi gap nahi, isliye pehli do rows chhodna aur `id > 2` ek jaise hain. Bada offset dheema hai kyunki engine chhodi hui rows phir bhi padhta hai.

1. Rows id order mein Asha, Rahul, Neha, Kabir hain. `LIMIT 2 OFFSET 2` do rows chhod kar agle do leta hai. `id > 2` bhi Neha aur Kabir deta hai.
2. Barabar isliye hai kyunki pehli do ids exactly woh hain jo `2` se bade nahi. Gap nahi hai.
3. Id `2` delete ke baad order `1, 3, 4` hai. `OFFSET 2` Asha aur Neha chhod kar sirf Kabir deta hai. `id > 2` Neha aur Kabir deta hai. Ab dono alag hain.
4. Bada offset, jaise `OFFSET 10000`, un das hazaar rows ko walk karke phenkta hai. Keyset `id > last` seedha agle id se shuru hota hai, chhodi hui pages ko nahi ginta.

```sql
CREATE TABLE t (id INT PRIMARY KEY, name TEXT);
INSERT INTO t VALUES (1, 'Asha'), (2, 'Rahul'), (3, 'Neha'), (4, 'Kabir');
SELECT id, name FROM t ORDER BY id LIMIT 2 OFFSET 2;
SELECT id, name FROM t WHERE id > 2 ORDER BY id LIMIT 2;
DELETE FROM t WHERE id = 2;
SELECT id, name FROM t ORDER BY id LIMIT 2 OFFSET 2;
SELECT id, name FROM t WHERE id > 2 ORDER BY id LIMIT 2;
```

**Expected output**

```output
id|name
3|Neha
4|Kabir

id|name
3|Neha
4|Kabir

id|name
4|Kabir

id|name
3|Neha
4|Kabir
```

**Edges:** Khali table chaaron queries pe sirf header deti hai. `OFFSET` rows se bada ho to sirf header, error nahi. Duplicate id primary key reject karti hai, isliye do rows ek id pe offset ko confuse nahi karti. `ORDER BY` hata do to offset ka matlab plan pe depend karta hai. NULL id is table mein allowed nahi.
:::

## Assignment

`PageIds.java` likho. Ids `1, 2, 3, 4` mein se keyset page print karo: `id > 2`, limit `2`, order id. Sirf `3` phir `4` print karo. Usse pehle lesson ki round-trip lines print karo: `nplus1`, `4`, `join`, `1`. Teen parents ka yeh hisaab hai. Public class aur file ka naam same rakho. Keyboard se mat padho. SQL keyset script se naam Neha aur Kabir milao.

```text
nplus1
4
join
1
3
4
```

## Q&A

:::qa
SEARCH USING INDEX aur SCAN mein farak kya hai?
---
`SEARCH t USING INDEX` ka matlab hai engine index se un rows tak pahunchti hai jo condition pe fit hain. `SCAN t` ka matlab hai poori table padhi jaati hai. `city = 'Delhi'` is lesson mein `idx_city` se search hai. `UPPER(city) = 'DELHI'` scan hai, kyunki function stored key ko chhupa deta hai.

Slow query padhte waqt yahi pehli line hai. Time akela yeh nahi batata ki index laga ya nahi. Plan batata hai. Is chapter ke plans lesson tables pe hain, kisi company ke log pe nahi.
:::

:::qa
ORDER BY id temp b-tree kyun maangta hai jab city index lag chuka hai?
---
`idx_city` city se sorted hai, id se nahi. Delhi ki do rows index mein id order ka wada nahi karti. Engine unhe ek temporary b-tree mein sort karti hai. Isliye plan mein search ke baad `USE TEMP B-TREE FOR ORDER BY` hai. Filter index se ho sakta hai aur sort alag kaam reh sakta hai.

Composite index `(city, id)` pehle city, phir id rakhta hai. Is lesson ka plan `SEARCH t USING COVERING INDEX idx_city_id (city=?)` hai, bina temp b-tree line ke. Yahi agla design hai jab filter aur order dono chahiye.
:::

:::qa
SELECT * ordinal kyun todta hai?
---
`SELECT *` table ke column order pe result banata hai. Is sample mein column `1` id hai, column `2` name hai, column `3` salary hai. `getString(2)` aaj naam hai. Name se pehle naya column aa jaaye to position `2` kisi aur field pe chali jaati hai. Program error nahi deta. Woh galat value dikhata hai.

Screen ko naam chahiye to `SELECT name` likho. Salary result mein nahi aati. Explicit list review mein dikhti hai. Star chhupa leti hai ki salary bhi saath aa rahi hai. Extra column chhoti table pe sasta lagta hai aur badi row pe bytes badhaata hai.
:::

:::qa
N+1 aur correlated subquery ek hi cheez kyun nahi hain?
---
N+1 app ke round trips hain. Teen orders ki ek query, phir har order ke user ki ek query, kul `4`. Join ek statement hai, ek trip. Picture kai chhoti queries ko ek lookup ke saamne rakhti hai. Do orders ka user same ho to bhi naive loop teen baar poochhta hai.

Correlated subquery ek hi SQL statement hai. Andar ka `SELECT` bahar ki row se juda hai, isliye engine use har row pe dohra sakti hai. Join wahi rows ek set mein deta hai. Is chapter ki dono queries order `10`, `11`, `12` pe same names deti hain. Client trips tab ginti hain jab Java loop alag statements bheje. Woh loop JDBC chapter mein hai.
:::

:::qa
Leading wildcard index kyun nahi leta?
---
Index value ki shuruaat se dhoondhta hai. `LIKE '%ha'` shuruaat chhupa deta hai, isliye range nahi banti aur plan scan rehta hai. `LIKE 'As%'` shuruaat jaanta hai. SQLite ka default `LIKE` case ignore karta hai, isliye prefix bhi aksar scan rehta hai. `PRAGMA case_sensitive_like = ON` ke baad `As%` index range `name>? AND name<?` ban jaati hai, aur `%ha` scan hi rehta hai.

Rows: `As%` sirf Asha hai. `%ha` Asha aur Neha hai. Rahul mein `ha` nahi. Function bhi yahi family hai. `UPPER(city)` stored city nahi padhta, isliye `idx_city` chhoot jaata hai.
:::

:::qa
Keyset OFFSET se behtar kab hai?
---
Is chaar-row table pe `LIMIT 2 OFFSET 2` aur `WHERE id > 2 ORDER BY id LIMIT 2` dono Neha aur Kabir dete hain. Result same hai. `OFFSET` pehli do sorted rows bana kar phenkta hai. Keyset last id ke baad se shuru hota hai, isliye skipped rows ko banakar phenkna nahi padta. Bada page isliye offset pe dheema hota hai.

Keyset tab safe hai jab order ek stable key ho. Id primary key hai, isliye `id > 2` agli page ko pakka karta hai. Sirf naam pe agla page hil sakta hai. Java `3` aur `4` print karti hai. SQL un ids ke naam bhi dikhati hai.
:::
