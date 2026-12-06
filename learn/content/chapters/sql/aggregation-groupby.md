---
title: Aggregation & GROUP BY
slug: aggregation-groupby
section: sql
description: COUNT, SUM, AVG, GROUP BY, aur HAVING ka dry run. NULL total mein nahi jodta.
tags: [sql, group-by, having, count, null]
---

## Introduction

`SELECT` ek ek row laata hai. Kai sawal ek number maangte hain: kitni payments hain, total kitna hai, average kitna hai, sabse chhota amount kaun sa hai. In functions ko aggregate kehte hain. Aggregate ka matlab hai kai rows ko ek value mein sametna. `COUNT` ginnta hai. `SUM` jodta hai. `AVG` average nikalta hai, matlab jod ko known ginnti se baantna. `MIN` sabse chhoti known value hai. `MAX` sabse badi known value hai. `GROUP BY` wahi hisaab har city ke liye alag banata hai.

Is chapter mein paanch sawal hain. `COUNT(*)`, `COUNT(amount)`, aur `COUNT(DISTINCT user_name)` ek hi table pe alag kyun hain? `SUM`, `AVG`, `MIN`, aur `MAX` NULL ko kyun chhodte hain, aur 200 ko 3 se baantne pe `ROUND` 66.67 kyun dikhata hai? `GROUP BY city` Delhi aur Pune ko alag groups mein kaise baantta hai? `WHERE` rows ko group se pehle kyun kaatta hai, aur `HAVING` groups ko baad mein kyun rakhta hai? `SUM` ko `WHERE` mein likhne pe SQLite `misuse of aggregate: SUM()` kyun kehta hai, aur `SELECT` list mein kaun sa column allowed hai?

Scripts SQLite pe chalti hain. Amounts lesson numbers hain. Yeh kisi company ka ledger nahi hai. Pehle [Filtering & Sorting](../filtering-sorting/) mein unknown comparison dekho, kyunki `NULL >= 50` yahan bhi row giraata hai. [DBMS Basics](../dbms-basics/) ne NULL ko zero se alag rakha tha. [SQL CRUD](../sql-crud/) ne `SELECT` dikhaya tha. Agle chapter [Joins](../joins/) mein do tables judengi. Logical order yahi hai: `FROM`, `WHERE`, `GROUP BY`, `HAVING`, `SELECT`, `DISTINCT`, `ORDER BY`, `LIMIT`.

## 1. COUNT, SUM, AVG, MIN, and MAX

:::company
name: Google Maps
hi: Google Maps yeh khule mein karta hai: koi jagah search karta hai aur map route dikhata hai. Diagram yahi dikhata hai: ek din ki payments gin sake aur NULL amount ko total se bahar rakhe.
en: Google Maps counts a day's payments and leave a NULL amount out of the total. In public, a person searches a place and the map draws a route.
:::

:::steps
title: NULL is not zero
subtitle: Jaise Google Maps NULL amount ko jod mein na gine
nodes: 4 rows | NULL skip | 200
captions: all rows | amount only | sum
pill: warn | NULL skip
step: 1. COUNT star | Chaar rows, Rahul bhi hai | focus: 0
step: 2. COUNT amount | Teen, NULL bahar hai | focus: 1
step: 3. SUM aur AVG | 200 hai, baant 3 se hai | focus: 2
:::

### 1.1 Three counts

:::steps
title: Three counts
subtitle: Jaise Three counts ko chhote example se trace karo
nodes: COUNT | COUNT(*) | COUNT(amount) | amount
captions: shuru | check | result | edge
pill: ok | trace
step: 1. COUNT | Teen roop hain, aur teenon ka matlab alag hai. | focus: 0
step: 2. COUNT(*) | Star ka matlab hai row khud, koi ek column nahi. | focus: 1
step: 3. COUNT(amount) | Amount NULL ho tab bhi row ginnti mein hai. | focus: 2
step: 4. amount | sirf un rows ko ginnta hai jahan NULL nahi hai. | focus: 3
:::

`COUNT` ek aggregate hai. Teen roop hain, aur teenon ka matlab alag hai.

`COUNT(*)` har row ginnta hai. Star ka matlab hai row khud, koi ek column nahi. Amount NULL ho tab bhi row ginnti mein hai. `COUNT(amount)` sirf un rows ko ginnta hai jahan `amount` NULL nahi hai. NULL unknown hai, isliye woh is ginnti se bahar hai. `COUNT(DISTINCT user_name)` alag naam ginnta hai. Asha ki do rows hain, lekin naam ek hai, isliye Asha ek baar ginti hai.

Lesson table `pay` yeh hai.

| id | user_name | city | amount |
| --- | --- | --- | --- |
| 1 | Asha | Delhi | 100 |
| 2 | Rahul | Delhi | NULL |
| 3 | Asha | Pune | 40 |
| 4 | Neha | Pune | 60 |

Row 1, Asha, Delhi, 100. Yeh `COUNT(*)` mein hai, `COUNT(amount)` mein hai, aur naam Asha distinct list mein hai. Row 2, Rahul, Delhi, NULL. Yeh `COUNT(*)` mein hai kyunki row maujood hai. `COUNT(amount)` mein nahi hai kyunki amount unknown hai. Naam Rahul distinct list mein hai. Row 3, Asha, Pune, 40. Amount known hai, isliye dono counts mein hai. Naam Asha pehle se hai, distinct usse dobara nahi jodta. Row 4, Neha, Pune, 60. Amount known hai. Naam Neha naya hai.

Isliye `COUNT(*)` 4 hai. `COUNT(amount)` 3 hai. `COUNT(DISTINCT user_name)` 3 hai: Asha, Rahul, Neha. Agar kisi naam ki jagah NULL hota, `COUNT(DISTINCT user_name)` us NULL ko chhod deta. Is sample mein naam NULL nahi hai.

`COUNT(1)` bhi rows ginnta hai, `COUNT(*)` ki tarah. 1 ek column nahi hai, isliye NULL use khaali nahi karta. Interview mein farak `COUNT(*)` aur `COUNT(column)` ka hai. `COUNT(1)` aur `COUNT(*)` is table pe dono 4 hain.

### 1.2 Sum, average, min, and max

`SUM(amount)` known amounts ko jodta hai. NULL jod mein nahi aata. NULL zero nahi hai. Zero hota to jod mein 0 judta, aur `COUNT(amount)` us row ko ginnta. Yahan Rahul unknown hai, isliye jod sirf 100 + 40 + 60 hai. Total 200 hai. 200 mein NULL ka koi hissa nahi hai.

`AVG(amount)` average hai. Engine known jod ko known ginnti se baantti hai. Jod 200 hai. Ginnti `COUNT(amount)` hai, jo 3 hai, 4 nahi. 200 / 3 = 66.666..., lambi decimal. `ROUND(AVG(amount), 2)` do decimal pe round karti hai, isliye output 66.67 hai. `ROUND` aggregate nahi hai. Woh `AVG` ke result pe lagti hai. Bina `ROUND` ke raw average agle script mein 66.6666666667 dikhega.

`MIN(amount)` sabse chhoti known value hai. Known amounts 100, 40, 60 hain. Sabse chhota 40 hai. NULL sabse chhota number nahi hai. Engine NULL ko min ki race mein nahi daalti. `MAX(amount)` sabse badi known value hai. Woh 100 hai.

Agar Rahul ki amount 0 hoti, to `COUNT(amount)` 4 hota, `SUM` phir bhi 200 hota, aur `AVG` 200 / 4 = 50 hota. NULL aur zero ka farak average aur count pe dikhta hai. Jod aksar same rehta hai, isliye sirf `SUM` dekh kar NULL ko zero mat samjho. [DBMS Basics](../dbms-basics/) wahi baat seats pe karti hai.

```sql
CREATE TABLE pay (
  id INT PRIMARY KEY,
  user_name TEXT NOT NULL,
  city TEXT,
  amount INT
);
INSERT INTO pay VALUES (1,'Asha','Delhi',100),(2,'Rahul','Delhi',NULL),(3,'Asha','Pune',40),(4,'Neha','Pune',60);
SELECT COUNT(*) AS rows, COUNT(amount) AS with_amount, COUNT(DISTINCT user_name) AS users,
       SUM(amount) AS total, ROUND(AVG(amount), 2) AS avg_amount, MIN(amount) AS low, MAX(amount) AS high
FROM pay;
```

**Expected output**

```output
rows|with_amount|users|total|avg_amount|low|high
4|3|3|200|66.67|40|100
```

Ek aur gotcha integer division hai. `SUM(amount)` aur `COUNT(amount)` yahan integers hain. SQLite mein integer / integer fraction kaat deta hai. 200 / 3 us raaste se 66 ban jaata hai, 66.67 nahi. `AVG` fraction rakhti hai. `SUM(amount) * 1.0` jod ko real bana deta hai, phir baant 66.6666666667 hai. Lesson wala pehla script `ROUND` se 66.67 dikhata hai. Apne code mein average ke liye `AVG` likho, ya divide se pehle `* 1.0` likho. Integer divide se interview ka answer 66 reh jaata hai.

```sql
CREATE TABLE pay (id INT PRIMARY KEY, amount INT);
INSERT INTO pay VALUES (1,100),(2,NULL),(3,40),(4,60);
SELECT SUM(amount)/COUNT(amount) AS int_div, AVG(amount) AS avg_raw, (SUM(amount)*1.0)/COUNT(amount) AS real_div FROM pay;
```

**Expected output**

```output
int_div|avg_raw|real_div
66|66.6666666667|66.6666666667
```

Neeche ka Java program H2 se wahi teen numbers padhta hai: 4 rows, 3 known amounts, total 200. `COUNT(amount)` NULL ko chhodta hai.

```java PayTotals.java run
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.Statement;

public class PayTotals {
    static Connection open() throws Exception {
        return DriverManager.getConnection("jdbc:h2:mem:PayTotals;DB_CLOSE_DELAY=-1", "sa", "");
    }
    static String cell(ResultSet rs, int i) throws Exception {
        String value = rs.getString(i);
        return rs.wasNull() ? "NULL" : value;
    }

    public static void main(String[] args) throws Exception {
        // four payment rows, one NULL amount
        try (Connection c = open(); Statement st = c.createStatement()) {
            st.execute("CREATE TABLE pay (id INT PRIMARY KEY, amount INT)");
            try (PreparedStatement ps = c.prepareStatement("INSERT INTO pay (id, amount) VALUES (?, ?)")) {
                ps.setInt(1, 1); ps.setInt(2, 100); ps.executeUpdate();
                ps.setInt(1, 2); ps.setInt(2, 40); ps.executeUpdate();
                ps.setInt(1, 3); ps.setInt(2, 60); ps.executeUpdate();
                ps.setInt(1, 4); ps.setNull(2, java.sql.Types.INTEGER); ps.executeUpdate();
            }
            try (PreparedStatement ps = c.prepareStatement(
                    "SELECT COUNT(*), COUNT(amount), COALESCE(SUM(amount), 0) FROM pay");
                 ResultSet rs = ps.executeQuery()) {
                rs.next();
                System.out.println("rows");
                System.out.println(rs.getInt(1));
                System.out.println("with_amount");
                System.out.println(rs.getInt(2));
                System.out.println("total");
                System.out.println(rs.getInt(3));
            }
        }
    }

}
```

**Expected output**

```output
rows
4
with_amount
3
total
200
```

## 2. GROUP BY

:::company
name: Zomato
hi: Zomato yeh khule mein karta hai: diner restaurant se order karta hai aur delivery partner wahi order laata hai. Diagram yahi dikhata hai: har city ka alag total nikaal sake, ek hi lambi list ke bajay.
en: Zomato totals each city on its own instead of one long list. In public, a diner orders from a restaurant and a delivery partner brings that order.
:::

:::steps
title: One bucket per city
subtitle: Jaise Zomato Delhi aur Pune ko alag group banaye
nodes: Delhi | Pune | two sums
captions: 100 | 100 | groups
pill: ok | two groups
step: 1. Delhi | Do rows, paid 1, jod 100 hai | focus: 0
step: 2. Pune | Do rows, paid 2, jod 100 hai | focus: 1
step: 1. ORDER BY | Delhi pehle, phir Pune | focus: 0
step: 3. two sums | "One bucket per city" mein two sums aakhri stop hai, Pune ke baad. Neeche likha "groups" batata hai ki is stop pe kya dekhna hai: two sums ka matlab yahan groups hai. | focus: 2
:::

### 2.1 Buckets

:::steps
title: Buckets
subtitle: Jaise Buckets ko chhote example se trace karo
nodes: GROUP BY | GROUP BY city | COUNT(*) | COUNT(amount)
captions: shuru | check | result | edge
pill: ok | trace
step: 1. GROUP BY | rows ko groups mein baantta hai. | focus: 0
step: 2. GROUP BY city | Group ka matlab hai ek jaisi key wali rows ka bucket. | focus: 1
step: 3. COUNT(*) | ka matlab hai: jitni alag city values hain, utne buckets. | focus: 2
step: 4. COUNT(amount) | Har bucket ke andar aggregate alag chalta hai. | focus: 3
:::

`GROUP BY` rows ko groups mein baantta hai. Group ka matlab hai ek jaisi key wali rows ka bucket. `GROUP BY city` ka matlab hai: jitni alag city values hain, utne buckets. Har bucket ke andar aggregate alag chalta hai. Bina `GROUP BY` ke poori table ek hi bucket hai. Section 1 wahi ek bucket tha.

Delhi bucket, row by row. Asha, 100. Yeh row hai, amount known hai, jod mein 100 jaata hai. Rahul, NULL. Yeh row hai, isliye `COUNT(*)` badhta hai. Amount unknown hai, isliye `COUNT(amount)` nahi badhta aur `SUM` nahi badhta. Delhi ka hisaab: `n` 2, `paid` 1, `total` 100.

Pune bucket, row by row. Asha, 40. Row hai, amount known hai, jod mein 40 hai. Neha, 60. Row hai, amount known hai, jod mein 60 hai. Pune ka hisaab: `n` 2, `paid` 2, `total` 100. 40 + 60 = 100. Dono cities ka total 100 hai, lekin paid count alag hai. Delhi mein ek amount unknown hai. Pune mein dono known hain.

Asha dono cities mein hai. `GROUP BY city` naam se group nahi banata. Asha ki Delhi wali payment aur Pune wali payment alag buckets mein hain. Isliye Asha ek row mein nahi simatti. Agar `COUNT(DISTINCT user_name)` city ke andar chale, Delhi mein Asha aur Rahul do hain, Pune mein Asha aur Neha do hain. Pehla grouped query `COUNT(*)` use karti hai, distinct naam nahi.

`ORDER BY city` Delhi ko Pune se pehle rakhta hai, kyunki D, P se pehle aata hai. Bina `ORDER BY` ke group ka order wada nahi hai. Screen pe order chahiye to likho.

### 2.2 Groups the table does not invent

Jo city table mein hai hi nahi, uska group nahi banta. Mumbai ki koi row nahi hai, isliye Mumbai `n` 0 ke saath nahi aati. `GROUP BY` sirf maujood rows se buckets banata hai. Zero wala city chahiye ho to city ki list alag honi chahiye, phir `LEFT JOIN`. Woh [Joins](../joins/) ka kaam hai.

`NULL` city ho to woh rows ek bucket mein jaati hain. `WHERE` mein `NULL = NULL` unknown hota hai, lekin `GROUP BY` un NULL cities ko ek group maanta hai. Is sample mein city NULL nahi hai. Dono naam likhe hue hain: Delhi aur Pune.

`GROUP BY` mein jitne columns, utne chhote groups. `GROUP BY city, user_name` chaar buckets banata: Asha-Delhi, Rahul-Delhi, Asha-Pune, Neha-Pune. Ek column bada group hai. Do columns bareek group hain. Sawal dekho. "Har city ka total" ek column hai. "Har naam ka total har city mein" do columns hain.

Agle section ka pehla result set yahi do lines hai: Delhi 2, 1, 100 aur Pune 2, 2, 100. `WHERE` aur `HAVING` usi script ki doosri aur teesri queries hain.

## 3. WHERE before the group, HAVING after

:::company
name: Swiggy
hi: Swiggy yeh khule mein karta hai: customer khana order karta hai, restaurant accept karta hai, aur delivery partner wahi order le jaata hai. Diagram yahi dikhata hai: hle chhoti payments hata sake, phir city total par HAVING laga sake.
en: Swiggy drops small payments first and then keep city totals with HAVING. In public, a customer places a food order, the restaurant accepts it, and a delivery partner carries that order.
:::

:::steps
title: Cut rows, then cut groups
subtitle: Jaise Swiggy WHERE ko group se pehle chalaye
nodes: WHERE | GROUP BY | HAVING
captions: rows | buckets | groups
pill: warn | order
step: 1. WHERE | NULL >= 50 unknown hai, Rahul girta hai | focus: 0
step: 2. GROUP BY | Delhi ki ginnti 1 reh jaati hai | focus: 1
step: 3. HAVING | Dono cities ka jod 100 hai | focus: 2
:::

### 3.1 WHERE drops rows before buckets exist

:::steps
title: WHERE drops rows before buckets exist
subtitle: Jaise WHERE drops rows before buckets exist ko chhote example se trace karo
nodes: WHERE | GROUP BY | SUM | WHERE amount >= 50
captions: shuru | check | result | edge
pill: ok | trace
step: 1. WHERE | Jo row yahan girti hai, woh kisi bucket mein nahi jaati, aur uska amount kisi mein nahi jaata. | focus: 0
step: 2. GROUP BY | Doosri query hai: WHERE amount >= 50, phir GROUP BY city, phir COUNT(*). | focus: 1
step: 3. SUM | Row 2, Rahul, Delhi, NULL. | focus: 2
step: 4. WHERE amount >= 50 | Filtering & Sorting (../filtering-sorting/) wahi rule batati hai: sirf true rakhta hai. | focus: 3
:::

`WHERE` row filter hai. Yeh `GROUP BY` se pehle chalta hai. Jo row yahan girti hai, woh kisi bucket mein nahi jaati, aur uska amount kisi `SUM` mein nahi jaata.

Doosri query hai: `WHERE amount >= 50`, phir `GROUP BY city`, phir `COUNT(*)`.

Row 1, Asha, Delhi, 100. `100 >= 50` true hai. Row rehti hai. Row 2, Rahul, Delhi, NULL. `NULL >= 50` unknown hai. [Filtering & Sorting](../filtering-sorting/) wahi rule batati hai: `WHERE` sirf true rakhta hai. Unknown girta hai. Rahul isliye girta hai. Yeh "chhota amount" nahi hai. Yeh unknown hai. Row 3, Asha, Pune, 40. `40 >= 50` false hai. Row girti hai. Row 4, Neha, Pune, 60. `60 >= 50` true hai. Row rehti hai.

Filter ke baad do rows bachi hain: Delhi 100, aur Pune 60. Groups ab in do rows se bante hain. Delhi ka `COUNT(*)` 1 hai. Pune ka `COUNT(*)` 1 hai. Pehle query mein Delhi 2 tha, kyunki Rahul abhi table mein tha. `WHERE` ne use group se pehle hata diya, isliye Delhi ki ginnti 1 ho gayi.

Agar aap socho ki group pehle banega aur Rahul Delhi ke `n` mein rahega, woh ulta order hai. Engine pehle rows kaat-ti hai.

### 3.2 HAVING sees the group sum

`HAVING` group filter hai. Yeh `GROUP BY` ke baad chalta hai. Iske paas row nahi, bucket ka aggregate hota hai.

Teesri query mein `WHERE` nahi hai. Chaaron rows groups mein jaati hain. Delhi ka `SUM(amount)` 100 hai. Pune ka `SUM(amount)` 100 hai. `HAVING SUM(amount) >= 100` dono groups ko rakhta hai, kyunki dono jod 100 ke barabar hain. `>=` barabar ko andar rakhta hai. Agar condition `> 100` hoti, dono groups girte, aur result khali hota. `HAVING` ek row ko nahi dekh raha. Woh group ke jod ko dekh raha hai.

`WHERE SUM(amount) >= 100` likhna galat jagah hai. `WHERE` tab chalta hai jab groups abhi bane hi nahi. `SUM` ko group chahiye. SQLite is failing statement pe error text `misuse of aggregate: SUM()` deta hai. Yeh khali result nahi hai. Yeh error hai. Woh failing line is chapter ke success script mein nahi hai, kyunki script ko chalna hai. Theek likhai `HAVING SUM(amount) >= 100` hai.

Dono filters ek query mein ek saath reh sakte hain. `WHERE amount >= 50` pehle chhoti aur unknown rows hataata hai. Phir `GROUP BY` buckets banata hai. Phir `HAVING` un buckets ko rakhta hai jinka naya jod condition pass kare. Jo row `WHERE` ne kaat di, woh jod mein nahi hai. `HAVING` use dekh hi nahi sakta.

`HAVING` sirf `SUM` ke liye nahi hai. `HAVING COUNT(*) >= 2` un cities ko rakhta hai jinmein kam se kam do rows hon. Rule wahi hai: group ki condition `HAVING` mein, row ki condition `WHERE` mein.

```sql
CREATE TABLE pay (id INT PRIMARY KEY, user_name TEXT, city TEXT, amount INT);
INSERT INTO pay VALUES (1,'Asha','Delhi',100),(2,'Rahul','Delhi',NULL),(3,'Asha','Pune',40),(4,'Neha','Pune',60);
SELECT city, COUNT(*) AS n, COUNT(amount) AS paid, SUM(amount) AS total
FROM pay GROUP BY city ORDER BY city;
SELECT city, COUNT(*) AS n FROM pay WHERE amount >= 50 GROUP BY city ORDER BY city;
SELECT city, COUNT(*) AS n, SUM(amount) AS total FROM pay GROUP BY city HAVING SUM(amount) >= 100 ORDER BY city;
```

**Expected output**

```output
city|n|paid|total
Delhi|2|1|100
Pune|2|2|100

city|n
Delhi|1
Pune|1

city|n|total
Delhi|2|100
Pune|2|100
```

Pehla result set section 2 ke buckets hai. Doosra result set `WHERE` ke baad hai: Delhi 1, Pune 1. Teesra result set `HAVING` ke baad hai: dono cities, kyunki dono ka total 100 hai.

Java program wahi `WHERE` H2 pe chalata hai. Delhi ki paid ginnti 1 hai, kyunki 100 rehta hai aur NULL hatt jaata hai.

```java DelhiPaid.java run
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.Statement;

public class DelhiPaid {
    static Connection open() throws Exception {
        return DriverManager.getConnection("jdbc:h2:mem:DelhiPaid;DB_CLOSE_DELAY=-1", "sa", "");
    }
    static String cell(ResultSet rs, int i) throws Exception {
        String value = rs.getString(i);
        return rs.wasNull() ? "NULL" : value;
    }

    public static void main(String[] args) throws Exception {
        // WHERE amount >= 50 drops unknown, so the Delhi paid count is 1
        try (Connection c = open(); Statement st = c.createStatement()) {
            st.execute("CREATE TABLE pay (id INT PRIMARY KEY, city VARCHAR(20), amount INT)");
            try (PreparedStatement ps = c.prepareStatement("INSERT INTO pay (id, city, amount) VALUES (?, ?, ?)")) {
                Object[][] rows = {{1, "Delhi", 100}, {2, "Delhi", null}, {3, "Pune", 40}, {4, "Pune", 60}};
                for (Object[] row : rows) {
                    ps.setInt(1, (int) row[0]);
                    ps.setString(2, (String) row[1]);
                    if (row[2] == null) ps.setNull(3, java.sql.Types.INTEGER);
                    else ps.setInt(3, (int) row[2]);
                    ps.executeUpdate();
                }
            }
            try (PreparedStatement ps = c.prepareStatement(
                    "SELECT COUNT(*) FROM pay WHERE city = ? AND amount >= ?")) {
                ps.setString(1, "Delhi");
                ps.setInt(2, 50);
                try (ResultSet rs = ps.executeQuery()) {
                    rs.next();
                    System.out.println("delhi_paid");
                    System.out.println(rs.getInt(1));
                }
            }
        }
    }

}
```

**Expected output**

```output
delhi_paid
1
```

## 4. What the SELECT list may hold

:::company
name: Netflix
hi: Netflix yeh khule mein karta hai: viewer play dabata hai aur woh title stream hona shuru hota hai. Diagram yahi dikhata hai: har city ki line par sirf city aur uske totals dikha sake, koi random naam nahi.
en: Netflix shows only the city and its totals on each city line, not a random name. In public, a viewer presses play and that title starts streaming.
:::

:::steps
title: Grouped column or aggregate
subtitle: Jaise Netflix city line par random naam na dikhaye
nodes: city | SUM | illegal name
captions: grouped | aggregate | not grouped
pill: bad | one name
step: 1. Allowed | city GROUP BY mein hai | focus: 0
step: 2. Allowed | SUM aggregate hai | focus: 1
step: 3. Not allowed | user_name ek group mein do baar hai | focus: 2
:::

### 4.1 Grouped columns or aggregates

:::steps
title: Grouped columns or aggregates
subtitle: Jaise Grouped columns or aggregates ko chhote example se trace karo
nodes: SELECT | GROUP BY | SELECT city, COUNT(*) , SUM( | city
captions: shuru | check | result | edge
pill: ok | trace
step: 1. SELECT | Jab ho, to list mein sirf woh columns hon jo mein hain, ya aggregate hon. | focus: 0
step: 2. GROUP BY | grouped nahi hai, aur aggregate bhi nahi hai. | focus: 1
step: 3. SELECT city, COUNT(*) , SUM( | Delhi mein do naam hain, Asha aur Rahul. | focus: 2
step: 4. city | Ek result row pe kaun sa naam aaye? | focus: 3
:::

`SELECT` list ka rule seedha hai. Jab `GROUP BY` ho, to list mein sirf woh columns hon jo `GROUP BY` mein hain, ya aggregate hon. `SELECT city, COUNT(*) , SUM(amount)` theek hai. `city` grouped hai. Baaki functions hain.

`SELECT city, user_name, SUM(amount) FROM pay GROUP BY city` standard rule todta hai. `user_name` grouped nahi hai, aur aggregate bhi nahi hai. Delhi mein do naam hain, Asha aur Rahul. Ek result row pe kaun sa naam aaye? Sawal ka ek jawab nahi hai. PostgreSQL is query ko reject karti hai. MySQL `ONLY_FULL_GROUP_BY` mode mein bhi reject karti hai.

SQLite ka default is query ko chala deta hai aur group mein se ek naam chun leta hai. Is insert order pe dono groups mein woh pick Asha ho sakti hai, kyunki Asha har city ki pehli row hai. Yeh wada nahi hai. Doosra engine error dega. Doosra SQLite plan doosra naam de sakta hai. Isliye yeh bad query is chapter ke success script mein nahi hai. Naam chahiye to `GROUP BY city, user_name` likho. Naam nahi chahiye to `user_name` ko `SELECT` se hata do.

Yaad rakho wali line yahi hai: grouped column, ya aggregate. Teesra option nahi.

### 4.2 Aliases, DISTINCT, and missing groups

Alias `AS` se banta hai. `SUM(amount) AS total` mein `total` ek heading ka naam hai. Alias `SELECT` mein janam leta hai. Logical order mein `HAVING` `SELECT` se pehle hai. Portable query `HAVING SUM(amount) >= 100` likhti hai, alias nahi. SQLite is lesson pe `HAVING total >= 100` bhi maan leta hai aur dono cities lauta deta hai. Doosra engine alias ko `HAVING` mein na pahchane. Wahi aggregate dobara likho. `ORDER BY` `SELECT` ke baad hai, isliye `ORDER BY total` alias ke liye sahi jagah hai. SQLite wahan alias maan leta hai. `WHERE` alias nahi dekhta, aur `WHERE` aggregate bhi nahi dekhta.

`DISTINCT` `SELECT` ke baad lagta hai, `ORDER BY` se pehle. `SELECT DISTINCT` duplicate selected rows hataata hai. Woh `GROUP BY` ki jagah nahi hai. `GROUP BY` buckets banata hai taaki `COUNT` aur `SUM` har bucket ka alag ho. Sirf unique city chahiye, bina count ke, to `DISTINCT city` chhota hai. Har city ka total chahiye to `GROUP BY` hai.

Khali group emit nahi hota. `WHERE` agar Delhi ki dono rows kaat de, to Delhi result mein aati hi nahi. Woh `SUM` NULL ya 0 ke saath nahi aati. `HAVING` us city ko wapas nahi la sakta jo `WHERE` ne poori tarah hata di. Zero count chahiye ho to pehle saari cities ki list chahiye, phir join. Sirf `GROUP BY` se zero nahi milta.

`GROUP BY 1` pehla `SELECT` column maanta hai. Yeh chalta hai, lekin `SELECT` list badli to group ka matlab badal jaata hai. Column ka naam likho. `GROUP BY city` padhne mein saaf hai.

## 5. Logical order of a grouped query

:::company
name: IRCTC
hi: IRCTC yeh khule mein karta hai: passenger train book karta hai aur site us booking ka PNR dikhati hai. Diagram yahi dikhata hai: hle rows kaate, phir groups banaye, phir group filter kare.
en: IRCTC cuts rows first, build groups second, and filter groups third. In public, a passenger books a train and the site shows that booking's PNR.
:::

:::steps
title: Written order is not run order
subtitle: Jaise IRCTC WHERE ko GROUP BY se pehle chalaye
nodes: FROM | WHERE | GROUP | HAVING | SELECT
captions: rows | keep | buckets | groups | headings
pill: ok | logical
step: 2. FROM aur WHERE | Rows chunti hain, SUM abhi nahi | focus: 1
step: 4. GROUP BY phir HAVING | Pehle bucket, phir group filter | focus: 3
step: 5. SELECT, ORDER BY, LIMIT | Heading, phir sort, phir kaat | focus: 4
step: 1. FROM | "Written order is not run order" mein FROM pehla stop hai, WHERE se pehle. Neeche likha "rows" batata hai ki is stop pe kya dekhna hai: FROM ka matlab yahan rows hai. | focus: 0
step: 3. GROUP | "Written order is not run order" mein GROUP WHERE aur HAVING ke beech hai. Neeche likha "buckets" batata hai ki is stop pe kya dekhna hai: GROUP ka matlab yahan buckets hai. | focus: 2
:::

### 5.1 The sequence

:::steps
title: The sequence
subtitle: Jaise The sequence ko chhote example se trace karo
nodes: FROM | WHERE | GROUP BY | HAVING
captions: shuru | check | result | edge
pill: ok | trace
step: 1. FROM | Logical order yeh hai: FROM, WHERE, GROUP BY, HAVING, SELECT, DISTINCT, ORDER BY, LIMIT. | focus: 0
step: 2. WHERE | Matlab se shuru hota hai. | focus: 1
step: 3. GROUP BY | Teesri query ko is order mein padho. | focus: 2
step: 4. HAVING | nahi hai, isliye chaaron rehti hain. | focus: 3
:::

Logical order yeh hai: `FROM`, `WHERE`, `GROUP BY`, `HAVING`, `SELECT`, `DISTINCT`, `ORDER BY`, `LIMIT`. Aap query `SELECT` se likhte ho. Matlab `FROM` se shuru hota hai. Isliye `SUM` `WHERE` mein misuse hai. Group abhi hai hi nahi.

Teesri query ko is order mein padho. `FROM pay` chaar rows deta hai. `WHERE` nahi hai, isliye chaaron rehti hain. `GROUP BY city` do buckets banata hai. `HAVING SUM(amount) >= 100` dono ko rakhta hai, kyunki dono jod 100 hai. `SELECT` headings banata hai: `city`, `n`, `total`. `DISTINCT` nahi hai. `ORDER BY city` Delhi phir Pune karta hai. `LIMIT` nahi hai.

Doosri query mein `WHERE amount >= 50` `GROUP BY` se pehle do rows chhodta hai. Phir buckets bante hain, isliye `n` 1 aur 1 hai. `HAVING` nahi hai, isliye jo bucket bana, woh result mein hai.

`LIMIT` sabse ant mein kaatta hai. "Sabse bade total wali ek city" ka matlab `ORDER BY SUM(amount) DESC LIMIT 1` hai. Pehle groups, phir sort, phir ek row. Bina `ORDER BY` ke `LIMIT 1` koi bhi group de sakta hai. [Filtering & Sorting](../filtering-sorting/) yahi `LIMIT` rule bina group ke dikhati hai. Yahan group pehle banta hai, cut baad mein hota hai.

### 5.2 How to read a wrong number

:::steps
title: How to read a wrong number
subtitle: Jaise How to read a wrong number ko chhote example se trace karo
nodes: COUNT(*) | COUNT(amount) | SUM | WHERE
captions: shuru | check | result | edge
pill: ok | trace
step: 1. COUNT(*) | Jab number galat lage, query ko likhai ke order mein mat padho. | focus: 0
step: 2. COUNT(amount) | Engine ke order mein padho. | focus: 1
step: 3. SUM | Dono alag hon to beech mein NULL hai. | focus: 2
step: 4. WHERE | chhota lage to dekho kahin ne rows pehle kaat to nahi di. | focus: 3
:::

Jab number galat lage, query ko likhai ke order mein mat padho. Engine ke order mein padho.

`COUNT(*)` rows hai. `COUNT(amount)` known amounts hain. Dono alag hon to beech mein NULL hai. `SUM` chhota lage to dekho kahin `WHERE` ne rows pehle kaat to nahi di. `AVG` ajeeb lage to dekho baant 4 se ho rahi hai ya 3 se. NULL baant ko chhota karta hai, kyunki woh ginnti mein nahi aata. Integer divide 66 de to `AVG` ya `* 1.0` use karo.

Group ki condition `WHERE` mein hai to error `misuse of aggregate: SUM()` aata hai. Use `HAVING` mein le jao. `SELECT` mein aisa column hai jo na group mein hai na aggregate hai, to use hatao ya `GROUP BY` mein jod do. SQLite chup chap ek naam de de to bhi use wada mat samjho.

> Yaad rakho: `COUNT(*)` rows ginnta hai, `COUNT(column)` NULL chhodta hai. `SUM` aur `AVG` NULL ko zero nahi maante. `WHERE` pehle rows kaatta hai. `HAVING` baad mein groups kaatta hai. `SUM` `WHERE` mein nahi likhte.

## Summary

- **1. COUNT, SUM, AVG, MIN, and MAX.** Teen roop hain, aur teenon ka matlab alag hai.
- **2. GROUP BY.** `GROUP BY` rows ko groups mein baantta hai.
- **3. WHERE before the group, HAVING after.** Jo row yahan girti hai, woh kisi bucket mein nahi jaati, aur uska amount kisi `SUM` mein nahi jaata.
- **4. What the SELECT list may hold.** Jab `GROUP BY` ho, to list mein sirf woh columns hon jo `GROUP BY` mein hain, ya aggregate hon.
- **5. Logical order of a grouped query.** Logical order yeh hai: `FROM`, `WHERE`, `GROUP BY`, `HAVING`, `SELECT`, `DISTINCT`, `ORDER BY`, `LIMIT`.
- `COUNT(*)` rows ginnta hai, `COUNT(column)` NULL chhodta hai. `SUM` aur `AVG` NULL ko zero nahi maante. `WHERE` pehle rows kaatta hai. `HAVING` baad mein groups kaatta hai. `SUM` `WHERE` mein nahi likhte.
## Practice Questions

1. `pay` mein chaar rows hain. `COUNT(*)` 4 kyun hai aur `COUNT(amount)` 3 kyun hai? Kaun si row farak banati hai?

:::answer
**Jawab:** `COUNT(*)` `4` hai aur `COUNT(amount)` `3` hai. Farq Rahul ki row banati hai, kyunki uski amount NULL hai.

1. Chaar rows hain: Asha `100`, Rahul NULL, Asha `40`, Neha `60`. `COUNT(*)` row ginnta hai, column ki value nahi. NULL amount wali row bhi ek row hai, isliye `4`.
2. `COUNT(amount)` sirf un rows ko ginnta hai jahan amount NULL nahi. Rahul ki amount unknown hai. NULL ka matlab hai value pata nahi, zero nahi. Woh ginnti se bahar hai, isliye `3`.
3. Khali table `empty_pay` pe dono counts `0` hain. Wahan koi row hi nahi, isliye NULL skip karne ko bhi kuch nahi.
4. `SUM` khali table pe NULL hai. Zero rows ka jod `0` nahi likha jaata. Koi known amount hi nahi thi.

```sql
CREATE TABLE pay (
  id INT PRIMARY KEY,
  user_name TEXT NOT NULL,
  city TEXT,
  amount INT
);
INSERT INTO pay VALUES
  (1, 'Asha', 'Delhi', 100),
  (2, 'Rahul', 'Delhi', NULL),
  (3, 'Asha', 'Pune', 40),
  (4, 'Neha', 'Pune', 60);
SELECT COUNT(*) AS rows, COUNT(amount) AS with_amount FROM pay;
CREATE TABLE empty_pay (id INT PRIMARY KEY, amount INT);
SELECT COUNT(*) AS rows, COUNT(amount) AS with_amount, SUM(amount) AS total FROM empty_pay;
```

**Expected output**

```output
rows|with_amount
4|3

rows|with_amount|total
0|0|NULL
```

**Edges:** Amount `0` ho to `COUNT(amount)` us row ko ginnta hai, kyunki zero known hai. Do NULL amounts `COUNT(*)` mein `2` hain aur `COUNT(amount)` mein `0`. `COUNT(DISTINCT user_name)` Asha ko ek baar ginnta hai, chahe uski do rows hon. Primary key `id` har row ko alag rakhti hai. Primary key woh column hai jo ek row ko pehchanta hai.
:::

2. `SUM(amount)` 200 kyun hai? `AVG` 50 kyun nahi hai, aur `ROUND` 66.67 kyun dikhata hai?

:::answer
**Jawab:** `SUM(amount)` `200` hai. `AVG` `50` isliye nahi hai kyunki NULL wali row baant mein nahi aati. `ROUND` `66.67` dikhata hai.

1. Known amounts `100`, `40`, aur `60` hain. `100 + 40 + 60 = 200`. Rahul ki NULL amount jod mein nahi jaati. NULL zero hota to jod phir bhi `200` rehta, lekin ginnti badal jaati.
2. `AVG` known jod ko known ginnti se baantta hai. Ginnti `COUNT(amount)` hai, jo `3` hai, `4` nahi. `200 / 3` lambi decimal hai.
3. `ROUND(AVG(amount), 2)` us decimal ko do ankhon pe ghumata hai. Result `66.67` hai. `50` tab banta agar `200` ko `4` se baanto, yaani NULL ko ek row maan lo. Woh average galat sawal hai.
4. Doosri line wahi galat baant `50` dikhati hai, taaki farq seedha dikhe. Sahi rounded average pehli line ka `66.67` hai.

```sql
CREATE TABLE pay (
  id INT PRIMARY KEY,
  user_name TEXT NOT NULL,
  city TEXT,
  amount INT
);
INSERT INTO pay VALUES
  (1, 'Asha', 'Delhi', 100),
  (2, 'Rahul', 'Delhi', NULL),
  (3, 'Asha', 'Pune', 40),
  (4, 'Neha', 'Pune', 60);
SELECT SUM(amount) AS total, ROUND(AVG(amount), 2) AS rounded
FROM pay;
SELECT ROUND(SUM(amount) * 1.0 / COUNT(*), 2) AS if_null_row_counted FROM pay;
```

**Expected output**

```output
total|rounded
200|66.67

if_null_row_counted
50
```

**Edges:** Khali table pe `SUM` aur `AVG` dono NULL hote hain. Sirf NULL amounts hon to bhi `AVG` NULL hai, kyunki baantne ko koi number nahi. Amount `0` jod ko nahi badalta aur average ko ghata deta hai. `ROUND` bina `AVG` ke alag hisaab hai.
:::

3. `MIN(amount)` 40 kyun hai, NULL kyun nahi? `MAX` 100 kyun hai?

:::answer
**Jawab:** `MIN(amount)` `40` hai, NULL nahi. `MAX(amount)` `100` hai.

1. Known amounts `100`, `40`, aur `60` hain. Sabse chhota known number `40` hai. Sabse bada `100` hai.
2. Rahul ki amount NULL hai. NULL unknown hai, sabse chhota number nahi. `MIN` unknown ko race mein nahi daalta, isliye result NULL nahi hai.
3. `MAX` bhi unknown ko chhodta hai. `100` badi known value hai. NULL "sabse bada" bhi nahi hota.
4. Agar Rahul ki jagah `0` hota, to `MIN` `0` ho jaata. Abhi `MIN` `40` isliye hai kyunki zero store hi nahi hua.

```sql
CREATE TABLE pay (
  id INT PRIMARY KEY,
  user_name TEXT NOT NULL,
  city TEXT,
  amount INT
);
INSERT INTO pay VALUES
  (1, 'Asha', 'Delhi', 100),
  (2, 'Rahul', 'Delhi', NULL),
  (3, 'Asha', 'Pune', 40),
  (4, 'Neha', 'Pune', 60);
SELECT MIN(amount) AS low, MAX(amount) AS high FROM pay;
```

**Expected output**

```output
low|high
40|100
```

**Edges:** Khali table pe `MIN` aur `MAX` NULL hote hain. Sirf ek known amount ho to `MIN` aur `MAX` dono wahi number hain. Do NULL rows milke bhi min NULL rehta hai. Negative amount, jaise `-5`, `40` se chhota hai aur `MIN` ban jaata hai.
:::

4. Pehli grouped query mein Delhi ka `n` 2 hai. `WHERE amount >= 50` ke baad Delhi ka `n` 1 kyun ho jaata hai?

:::answer
**Jawab:** Pehle Delhi ka `n` `2` hai. `WHERE amount >= 50` ke baad Delhi ka `n` `1` ho jaata hai, kyunki Rahul ki NULL amount group se pehle gir jaati hai.

1. Bina filter ke Delhi mein do rows hain, Asha aur Rahul. Pune mein Asha aur Neha hain. `GROUP BY city` har city ka alag hisaab banata hai. `COUNT(*)` un rows ko ginnta hai, isliye Delhi `2` aur Pune `2`.
2. `WHERE` group se pehle chalta hai. `amount >= 50` sirf `100` aur `60` pe true hai. `40` chhota hai. `NULL >= 50` unknown hai, isliye Rahul girta hai.
3. Group dobara banta hai. Delhi mein ab sirf Asha ki `100` bachi hai, isliye `n` `1` hai. Pune mein sirf Neha ki `60` bachi hai, `n` `1`.
4. NULL zero nahi hai. Zero hota aur `50` se chhota hota, to bhi yeh row girti. Yahan wajah unknown comparison hai.

```sql
CREATE TABLE pay (
  id INT PRIMARY KEY,
  user_name TEXT NOT NULL,
  city TEXT,
  amount INT
);
INSERT INTO pay VALUES
  (1, 'Asha', 'Delhi', 100),
  (2, 'Rahul', 'Delhi', NULL),
  (3, 'Asha', 'Pune', 40),
  (4, 'Neha', 'Pune', 60);
SELECT city, COUNT(*) AS n FROM pay GROUP BY city ORDER BY city;
SELECT city, COUNT(*) AS n FROM pay WHERE amount >= 50 GROUP BY city ORDER BY city;
```

**Expected output**

```output
city|n
Delhi|2
Pune|2

city|n
Delhi|1
Pune|1
```

**Edges:** Khali table koi group row nahi deti, sirf header. Saari amounts `50` se chhoti hon to doosri query bhi sirf header deti hai. City NULL wali rows ek alag NULL group banaati hain. `HAVING` baad mein group kaat-ta hai. `WHERE` row kaat-ta hai.
:::

5. Dono cities ka `SUM` 100 hai. `HAVING SUM(amount) >= 100` dono ko kyun rakhta hai?

:::answer
**Jawab:** Dono cities ka `SUM` `100` hai, isliye `HAVING SUM(amount) >= 100` Delhi aur Pune dono ko rakhta hai.

1. Delhi ki known amount sirf `100` hai. Rahul ki NULL jod mein nahi aati. Delhi ka total `100` hai.
2. Pune ki amounts `40` aur `60` hain. `40 + 60 = 100`. Pune ka total bhi `100` hai.
3. `GROUP BY` pehle groups banata hai. `HAVING` uske baad groups ko test karta hai. `100 >= 100` dono pe true hai, isliye dono lines rehti hain.
4. `ORDER BY city` Delhi ko Pune se pehle rakhta hai. Barabar total hone se koi city nahi girti.

```sql
CREATE TABLE pay (
  id INT PRIMARY KEY,
  user_name TEXT NOT NULL,
  city TEXT,
  amount INT
);
INSERT INTO pay VALUES
  (1, 'Asha', 'Delhi', 100),
  (2, 'Rahul', 'Delhi', NULL),
  (3, 'Asha', 'Pune', 40),
  (4, 'Neha', 'Pune', 60);
SELECT city, SUM(amount) AS total
FROM pay
GROUP BY city
HAVING SUM(amount) >= 100
ORDER BY city;
```

**Expected output**

```output
city|total
Delhi|100
Pune|100
```

**Edges:** Khali table pe koi group nahi banta, isliye `HAVING` ke paas rakhne ko kuch nahi. Total `99` ho to woh city girti hai. `HAVING SUM(amount) > 100` is sample mein dono cities gira deta hai, kyunki `100 > 100` false hai. NULL city ka group alag hota hai aur uska sum alag test hota hai.
:::

6. `WHERE SUM(amount) >= 100` success script mein kyun nahi hai? SQLite ka error text kya hai?

:::answer
**Jawab:** `WHERE SUM(amount) >= 100` success script mein isliye nahi hai kyunki SQLite error dekar ruk jaati hai. Error text `misuse of aggregate: SUM()` hai.

1. `WHERE` ek ek row pe chalta hai, group banne se pehle. `SUM` tab tak nahi banta jab tak group ki saari rows na aa jaayein.
2. Row ke filter mein group ka total maangna galat jagah hai. Engine isse aggregate ka galat istemal maanti hai aur statement chhod deti hai. Koi result table nahi banti.
3. Jo kaam chahiye woh `HAVING` pe hai. Neeche wali query wahi test groups pe karti hai. Delhi `100` aur Pune `100` dono rehte hain.
4. Checked script mein failing `WHERE` nahi daala jaata, kyunki runner pehli error pe ruk jaata hai. Message prose mein rakha hai, aur chalti hui query `HAVING` hai.

```sql
CREATE TABLE pay (
  id INT PRIMARY KEY,
  user_name TEXT NOT NULL,
  city TEXT,
  amount INT
);
INSERT INTO pay VALUES
  (1, 'Asha', 'Delhi', 100),
  (2, 'Rahul', 'Delhi', NULL),
  (3, 'Asha', 'Pune', 40),
  (4, 'Neha', 'Pune', 60);
SELECT city, SUM(amount) AS total
FROM pay
GROUP BY city
HAVING SUM(amount) >= 100
ORDER BY city;
```

**Expected output**

```output
city|total
Delhi|100
Pune|100
```

**Edges:** Khali table pe `HAVING` sirf header deta hai, error nahi. `SUM` ko `SELECT` list mein likhna theek hai. `SUM` ko `WHERE` mein likhna is sample ke alawa bhi fail hota hai, chahe table mein ek hi row ho. `WHERE amount >= 100` alag sawal hai, woh row filter hai aur chalta hai.
:::

7. `GROUP BY city` ke saath `SELECT` mein `user_name` kyun dangerous hai, chahe SQLite ek naam dikha de?

:::answer
**Jawab:** `user_name` group ka fact nahi hai. Is run mein Delhi aur Pune dono pe naam `Asha` chhapa, jabki Pune mein Neha bhi hai. Woh naam bharosemand nahi.

1. `GROUP BY city` ek city ki kai rows ko ek line mein samet-ta hai. Delhi mein Asha aur Rahul hain. Pune mein Asha aur Neha hain.
2. `SUM(amount)` group ka ek number hai. `user_name` group ka ek number nahi hai. Ek city ke do naam ho sakte hain.
3. SQLite is query ko rokta nahi. Woh group ki kisi ek row ka naam chhod deta hai. Is insert order pe dono lines `Asha` dikhati hain. Pune ka total `100` sahi hai, lekin `Asha` yeh nahi kehta ki Pune mein sirf Asha hai.
4. Safe list woh hai jismein `GROUP BY` wala column ho, ya `SUM` jaisa aggregate. Naam chahiye to alag column mat chhodo. `GROUP BY city, user_name` likho, ya naam ko query se hatao.

```sql
CREATE TABLE pay (
  id INT PRIMARY KEY,
  user_name TEXT NOT NULL,
  city TEXT,
  amount INT
);
INSERT INTO pay VALUES
  (1, 'Asha', 'Delhi', 100),
  (2, 'Rahul', 'Delhi', NULL),
  (3, 'Asha', 'Pune', 40),
  (4, 'Neha', 'Pune', 60);
SELECT city, user_name, SUM(amount) AS total
FROM pay
GROUP BY city
ORDER BY city;
```

**Expected output**

```output
city|user_name|total
Delhi|Asha|100
Pune|Asha|100
```

**Edges:** Insert order ulta karo, pehle Neha phir Rahul, to isi query mein naam `Rahul` aur `Neha` chhap sakte hain. Total wahi rehta hai. Khali table sirf header deti hai. Strict mode yeh query error se rok deta hai. Do users ka naam same ho to bhi `SUM` unki amounts jod deta hai, naam unique nahi hai. Primary key `id` hai, naam nahi. Primary key woh column hai jo row ko pehchanta hai.
:::

## Assignment

`GroupCity.java` likho. Chaar lesson payments socho: Delhi 100, Delhi unknown, Pune 40, Pune 60. Pehli line `groups` print karo. Phir `Delhi 2 100` print karo. Phir `Pune 2 100` print karo. Unknown amount jod mein nahi jaata, lekin row ginnti mein jaata hai. Public class ka naam file ke naam jaisa rakho. Yeh plain Java hai, jo grouped story print karti hai. Yeh database engine nahi hai. SQL wala teesra result khud chala ke `HAVING` wala hisaab alag se milao.

```text
groups
Delhi 2 100
Pune 2 100
```

## Q&A

:::qa
COUNT star, COUNT column, aur COUNT DISTINCT mein kya farak hai?
---
`COUNT(*)` har row ginnta hai, chahe amount NULL ho. Is table pe woh 4 hai. `COUNT(amount)` sirf known amount ginnta hai, isliye Rahul bahar hai aur number 3 hai. `COUNT(DISTINCT user_name)` alag naam ginnta hai. Asha do rows mein hai, phir bhi ek naam hai, isliye users 3 hain.

`COUNT(1)` is table pe `COUNT(*)` jaisa hai, kyunki 1 kabhi NULL nahi hota. Interview ka farak column wale count ka hai. Jo column NULL ho sakta hai, uspe `COUNT(column)` rows se chhota hota hai.
:::

:::qa
SUM, AVG, MIN, aur MAX NULL ko zero kyun nahi maante?
---
NULL unknown hai. Zero ek jaani hui value hai. `SUM` unknown ko jod mein nahi laata, isliye 100 + 40 + 60 = 200 hai. `AVG` usi known jod ko known ginnti se baantta hai, 200 / 3. `MIN` 40 hai, kyunki NULL sabse chhota number nahi hota. `MAX` 100 hai.

Agar unknown ko 0 bana doge, `COUNT(amount)` 4 ho jaayega aur average 50 ho jaayega. Jod 200 hi reh sakta hai, isliye sirf total dekh kar yeh faisla mat karo. Business yeh kahe tabhi `COALESCE(amount, 0)` likho.
:::

:::qa
WHERE aur HAVING mein farak kya hai?
---
`WHERE` ek row ko dekhta hai, aur `GROUP BY` se pehle chalta hai. `amount >= 50` Rahul ko gira deta hai kyunki `NULL >= 50` unknown hai. Delhi ka `COUNT(*)` isliye 2 se 1 ho jaata hai. Jo row yahan giri, woh baad ke `SUM` mein nahi hai.

`HAVING` group banne ke baad chalta hai. `SUM(amount) >= 100` Delhi aur Pune dono ko rakhta hai, kyunki dono ka jod 100 hai. Row ki condition `WHERE` mein likho. Group ki condition `HAVING` mein likho.
:::

:::qa
WHERE SUM likhne pe SQLite kya error deta hai?
---
`WHERE SUM(amount) >= 100` isliye fail hota hai kyunki `WHERE` groups se pehle chalta hai. `SUM` ko group chahiye, aur group abhi bana nahi hai. SQLite ka error text `misuse of aggregate: SUM()` hai. Yeh syntax ka general message nahi hai. Yeh aggregate ki galat jagah hai.

Success script mein woh line nahi hai, kyunki woh chalti nahi. Theek query wahi `SELECT` hai jismein `GROUP BY city` ho aur `HAVING SUM(amount) >= 100` ho. Filter group ke baad likho.
:::

:::qa
SELECT list mein user_name GROUP BY city ke saath kyun nahi likhte?
---
Ek group ki ek result row hoti hai. Delhi mein Asha aur Rahul dono hain. `user_name` na to `GROUP BY` mein hai, na aggregate hai. Ek cell mein do naam nahi aa sakte. Standard SQL is query ko reject karti hai.

SQLite default ek naam chun kar query chala deta hai. Is insert pe woh pick Asha ho sakti hai. Yeh wada nahi hai. Naam chahiye to use `GROUP BY` mein jod do. Report mein sirf city aur totals chahiye to naam hata do.
:::

:::qa
Logical order mein SUM WHERE se pehle kyun nahi chal sakta?
---
Order yeh hai: `FROM`, `WHERE`, `GROUP BY`, `HAVING`, `SELECT`, `DISTINCT`, `ORDER BY`, `LIMIT`. `WHERE` tab rows chunta hai jab buckets nahi bane. Aggregate bucket ka number hai. Isliye `SUM` `WHERE` mein misuse hai, aur `HAVING` mein legal hai.

Aap `SELECT` pehli line pe likhte ho, isliye lagta hai ki heading pehle banti hai. Matlab ulta hai. Alias bhi `SELECT` mein banta hai, isliye `WHERE` use nahi dekhta. `ORDER BY` use dekh sakta hai.
:::

:::qa
AVG 66.67 hai aur integer divide 66 kyun hai?
---
`AVG` known jod 200 ko known ginnti 3 se baantta hai. Result real number hai, 66.6666666667. `ROUND(..., 2)` use 66.67 bana deta hai. Wahi pehle script ka `avg_amount` hai. NULL is baant mein nahi hai, isliye 4 se divide nahi hota.

`SUM(amount) / COUNT(amount)` SQLite mein integer divide hai, kyunki dono integers hain. 200 / 3 kaat kar 66 ho jaata hai. Average chahiye to `AVG` likho, ya jod ko `* 1.0` se real bana kar baanto.
:::
