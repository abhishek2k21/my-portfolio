---
title: Subqueries & CTEs
slug: subqueries-cte
section: sql
description: Scalar subquery, IN, NOT IN, EXISTS, CTE, aur window functions ka dry run.
tags: [sql, subquery, exists, cte, window]
---

## Introduction

Subquery ka matlab hai ek `SELECT` doosri SQL line ke andar. Jo query bahar hai, use outer kehte hain. Jo brackets mein hai, use inner kehte hain. Is chapter mein paanch sawal hain. Scalar subquery kya hai, aur `IN` kaun se naam rakhta hai? `NOT IN` khali kyun ho jaata hai jab city ki list mein NULL ho? Correlated `EXISTS` `IN` se kaise alag hai, aur pehli match pe kyun ruk sakta hai? `FROM` wali subquery aur `WITH` CTE result ko naam kaise dete hain, aur recursive CTE boss ki chain ko kaise chalti hai? `ROW_NUMBER`, `RANK`, `DENSE_RANK`, aur `SUM() OVER` har row kyun rakhte hain jab `GROUP BY` rows ko ek row mein jod deta hai?

Scripts SQLite pe chalti hain. Amount lesson numbers hain. Yeh kisi company ka private report nahi hai. Table ka naam `ord` hai kyunki `order` ek keyword hai. NULL comparison unknown rehta hai, yeh [Filtering & Sorting](../filtering-sorting/) dikha chuka hai. Recursive walk ke andar wala `JOIN` wahi [Joins](../joins/) hai. `SUM` aur `GROUP BY` [Aggregation & GROUP BY](../aggregation-groupby/) mein hain. Galat row ko rokne wale rules [Keys & Constraints](../keys-constraints/) mein hain.

## 1. Scalar subquery, IN, and the NOT IN trap

:::company
name: PhonePe
hi: Ek system jaise PhonePe sirf un users ko rakh sakta hai jinka order id list mein hai. Yeh PhonePe ka payment code nahi hai.
en: A system like PhonePe could keep only the users whose id sits in the order list. This is not PhonePe's payment code.
:::

:::steps
title: IN keeps a match
subtitle: Jaise PhonePe order list mein id dhundhe
nodes: outer id | IN list | keep
captions: user | orders | names
pill: bad | NULL trap
step: 1. IN | Id 1 aur 2 order mein hain, isliye Asha aur Rahul rehte hain | focus: 0
step: 2. NOT IN | City list mein NULL hai, isliye koi data row nahi | focus: 1
step: 3. SUM | NULL amount nahi judta, 100+40 = 140 | focus: 2
:::

### 1.1 One value, or a list

:::steps
title: One value, or a list
subtitle: Jaise One value, or a list ko chhote example se trace karo
nodes: SUM | WHERE | IN | id IN (SELECT uid FROM ord)
captions: shuru | check | result | edge
pill: ok | trace
step: 1. SUM | Scalar subquery ka matlab hai inner query se ek value. | focus: 0
step: 2. WHERE | Do columns pe SQLite error deta hai: . | focus: 1
step: 3. IN | Zero rows ka result NULL hota hai. | focus: 2
step: 4. id IN (SELECT uid FROM ord) | Ek se zyada rows pe SQLite error nahi deta. | focus: 3
:::

Scalar subquery ka matlab hai inner query se ek value. Ek column hona chahiye. Do columns pe SQLite error deta hai: `sub-select returns 2 columns - expected 1`. Zero rows ka result NULL hota hai. Ek se zyada rows pe SQLite error nahi deta. Woh ek row utha leta hai, aur yeh nahi batata kaun si. Is pe bharosa mat karo. `SUM`, ya primary key pe `WHERE`, inner query ko ek row par rakhta hai.

`IN` list se match karta hai. Neeche users hain: 1 Asha Delhi, 2 Rahul Pune, 3 Neha aur uski city NULL. Orders hain: 10 uid 1 amount 100, 11 uid 1 amount 40, 12 uid 2 amount NULL. `id IN (SELECT uid FROM ord)` ki list 1 aur 2 hai. Asha aur Rahul rehte hain. Neha isliye girti hai kyunki id 3 order mein nahi hai. Uski NULL city is query ka reason nahi hai. `ORDER BY name` Asha ko Rahul se pehle rakhta hai.

### 1.2 Unknown poisons NOT IN

`city NOT IN (SELECT city FROM usr)` ka matlab hai city list ki har value se alag ho. List mein Delhi, Pune, aur NULL hain. `x <> NULL` true nahi hota. Woh unknown hota hai. Agar list mein kahin bhi NULL hai, to poora `NOT IN` har row ke liye unknown ya false ho jaata hai. `WHERE` sirf true rakhta hai, isliye koi data row nahi aati. Header `name` phir bhi chhapta hai, kyunki query chali hai. Yeh trap hai. Log `NOT IN` ko "baaki sab" padhte hain. NULL list mein ho to "baaki sab" unknown hai.

`SUM` NULL ko chhodta hai. 100 aur 40 judte hain, NULL order nahi judta, isliye grand 140 hai. Doosri query `EXISTS` hai. Woh agle section mein khulegi. Yahan sirf itna: amount 50 se bada sirf Asha ke paas hai.

```sql
CREATE TABLE usr (id INT PRIMARY KEY, name TEXT, city TEXT);
CREATE TABLE ord (id INT PRIMARY KEY, uid INT, amount INT);
INSERT INTO usr VALUES (1,'Asha','Delhi'),(2,'Rahul','Pune'),(3,'Neha',NULL);
INSERT INTO ord VALUES (10,1,100),(11,1,40),(12,2,NULL);
SELECT name FROM usr WHERE id IN (SELECT uid FROM ord) ORDER BY name;
SELECT name FROM usr u WHERE EXISTS (SELECT 1 FROM ord o WHERE o.uid = u.id AND o.amount > 50) ORDER BY name;
SELECT name FROM usr WHERE city NOT IN (SELECT city FROM usr);
SELECT (SELECT SUM(amount) FROM ord) AS grand;
```

**Expected output**

```output
name
Asha
Rahul

name
Asha

name

grand
140
```

Teesri list mein sirf header hai. Wahan koi naam nahi hai. Yeh error nahi hai. Yeh NULL trap ka khali result hai. Fix likhna ho to NULL ko list se hatao: `city IS NOT NULL AND city NOT IN (SELECT city FROM usr WHERE city IS NOT NULL)`. Bina is filter ke `NOT IN` pe bharosa mat karo.

```java InList.java run
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.Statement;

public class InList {
    static Connection open() throws Exception {
        return DriverManager.getConnection("jdbc:h2:mem:InList;DB_CLOSE_DELAY=-1", "sa", "");
    }
    static String cell(ResultSet rs, int i) throws Exception {
        String value = rs.getString(i);
        return rs.wasNull() ? "NULL" : value;
    }

    public static void main(String[] args) throws Exception {
        // names in the order list, then a sum that ignores NULL
        try (Connection c = open(); Statement st = c.createStatement()) {
            st.execute("CREATE TABLE usr (id INT PRIMARY KEY, name VARCHAR(20))");
            st.execute("CREATE TABLE ord (id INT PRIMARY KEY, uid INT, amt INT)");
            st.execute("INSERT INTO usr VALUES (1,'Asha'),(2,'Rahul'),(3,'Neha')");
            st.execute("INSERT INTO ord VALUES (10,1,100),(11,2,40),(12,1,NULL)");
            System.out.println("name");
            try (PreparedStatement ps = c.prepareStatement(
                    "SELECT name FROM usr WHERE id IN (SELECT uid FROM ord) ORDER BY name");
                 ResultSet rs = ps.executeQuery()) {
                while (rs.next()) System.out.println(rs.getString(1));
            }
            try (PreparedStatement ps = c.prepareStatement("SELECT COALESCE(SUM(amt), 0) FROM ord");
                 ResultSet rs = ps.executeQuery()) {
                rs.next();
                System.out.println("grand");
                System.out.println(rs.getInt(1));
            }
        }
    }

}
```

**Expected output**

```output
name
Asha
Rahul
grand
140
```

## 2. Correlated subqueries and EXISTS

:::company
name: Razorpay
hi: Ek system jaise Razorpay har user ke liye pooch sakta hai ki koi payment 50 se badi hai. Yeh Razorpay ka live query nahi hai.
en: A system like Razorpay could ask, for each user, whether any payment is above 50. This is not Razorpay's live query.
:::

:::steps
title: Once per outer row
subtitle: Jaise Razorpay har user pe payment dekhe
nodes: outer row | inner probe | stop
captions: user | match | first hit
pill: ok | EXISTS
step: 1. Asha | 100 > 50 true hai, pehli match pe ruk jao | focus: 0
step: 2. Rahul | NULL > 50 unknown hai, koi row nahi | focus: 1
step: 3. Neha | Order hai hi nahi, EXISTS false hai | focus: 2
:::

### 2.1 The inner query sees the outer row

:::steps
title: The inner query sees the outer row
subtitle: Jaise The inner query sees the outer row ko chhote example se trace karo
nodes: EXISTS | o.uid = u.id | u | u.id
captions: shuru | check | result | edge
pill: ok | trace
step: 1. EXISTS | Correlated subquery ka matlab hai inner query outer row ka column use karti hai. | focus: 0
step: 2. o.uid = u.id | Yeh inner query akeli nahi chal sakti, kyunki tab pata chalta hai jab outer row haath mein ho. | focus: 1
step: 3. u | Teen users hain, isliye inner query teen baar chalti hai. | focus: 2
step: 4. u.id | Matlab ek baar har outer row pe. | focus: 3
:::

Correlated subquery ka matlab hai inner query outer row ka column use karti hai. `EXISTS` wali query mein `o.uid = u.id` hai. `u` outer hai. Yeh inner query akeli nahi chal sakti, kyunki `u.id` tab pata chalta hai jab outer row haath mein ho. Teen users hain, isliye inner query teen baar chalti hai. Matlab ek baar har outer row pe.

Asha ki pehli order 100 hai. `100 > 50` true hai. `EXISTS` pehli match pe ruk sakta hai. Use 40 wali doosri row ki zaroorat nahi. Rahul ki amount NULL hai. `NULL > 50` unknown hai, true nahi. Inner query koi row nahi deti, isliye `EXISTS` false hai. Neha ki koi order nahi hai. Inner query khali hai. Woh bhi false hai. Result mein sirf Asha hai.

### 2.2 EXISTS is not the same test as IN

`id IN (SELECT uid FROM ord)` Rahul ko rakhta hai, kyunki uid 2 list mein hai. `EXISTS` use isliye giraata hai kyunki filter `amount > 50` hai, `EXISTS` ke naam ki wajah se nahi. `IN` list banata hai. `EXISTS` poochta hai: kya koi row hai? `IN` ki list mein NULL ho to woh bhi unknown ho sakta hai, jaise id 3 `IN (1, NULL)` unknown hai aur `WHERE` use gira deta hai. Hamari uid list mein NULL nahi hai, isliye pehli query seedhi hai.

Neeche wali query bhi correlated hai. Har user ke liye `SUM` usi user ki orders ka hai. Asha ka sum 140 hai, 140 > 50 true hai. Rahul ka `SUM` sirf NULL pe NULL hota hai. Neha ki koi row nahi, `SUM` NULL hota hai. `NULL > 50` unknown hai. Dono girte hain. Yeh `EXISTS` nahi hai, lekin outer row pe depend karta hai, isliye yeh bhi correlated hai.

```sql
CREATE TABLE usr (id INT PRIMARY KEY, name TEXT);
CREATE TABLE ord (id INT PRIMARY KEY, uid INT, amount INT);
INSERT INTO usr VALUES (1,'Asha'),(2,'Rahul'),(3,'Neha');
INSERT INTO ord VALUES (10,1,100),(11,1,40),(12,2,NULL);
SELECT name FROM usr u
WHERE (SELECT SUM(o.amount) FROM ord o WHERE o.uid = u.id) > 50
ORDER BY name;
```

**Expected output**

```output
name
Asha
```

## 3. Subquery in FROM and a CTE

:::company
name: Amazon
hi: Ek system jaise Amazon pehle per-user total bana kar us table ko bahar se padh sakta hai. Yeh Amazon ka order code nahi hai.
en: A system like Amazon could build a per-user total first and then read that result as a table. This is not Amazon's order code.
:::

:::steps
title: Name the inner result
subtitle: Jaise Amazon total ko table ki tarah padhe
nodes: inner SELECT | alias | outer read
captions: group | per | totals
pill: ok | one name
step: 1. Group | uid 1 ka total 140 hai, uid 2 ka NULL hai | focus: 0
step: 2. Alias | Derived table ka naam per hai | focus: 1
step: 3. WITH | CTE wahi result ko upar naam deti hai | focus: 2
:::

### 3.1 The inner query becomes a table

:::steps
title: The inner query becomes a table
subtitle: Jaise The inner query becomes a table ko chhote example se trace karo
nodes: FROM | SUM | per | uid
captions: shuru | check | result | edge
pill: ok | trace
step: 1. FROM | ke andar subquery ko derived table kehte hain. | focus: 0
step: 2. SUM | Woh pehle chalti hai, phir outer use ek table ki tarah padhta hai. | focus: 1
step: 3. per | Is sample mein group yeh hai: uid 1 pe 100+40 = 140. | focus: 2
step: 4. uid | uid 2 ki row hai, lekin amount NULL hai. | focus: 3
:::

`FROM` ke andar subquery ko derived table kehte hain. Woh pehle chalti hai, phir outer use ek table ki tarah padhta hai. Is sample mein group yeh hai: uid 1 pe 100+40 = 140. uid 2 ki row hai, lekin amount NULL hai. `SUM` NULL ko chhodta hai, aur jab koi number na bache to total NULL hota hai, zero nahi. Alias `per` is table ka naam hai. SQLite bina alias ke bhi yeh shape chala leta hai. PostgreSQL alias maangta hai. Alias likho, taaki query doosre engine pe bhi seedhi rahe.

Outer query sirf `uid` aur `total` padhti hai. Woh columns inner `SELECT` mein hone chahiye. Bahar unka asal table `ord` nahi dikhta, kyunki rows pehle group ho chuki hain. `ORDER BY uid` 1 ko 2 se pehle rakhta hai.

```sql
CREATE TABLE ord (id INT PRIMARY KEY, uid INT, amount INT);
INSERT INTO ord VALUES (10,1,100),(11,1,40),(12,2,NULL);
SELECT uid, total FROM (
  SELECT uid, SUM(amount) AS total FROM ord GROUP BY uid
) AS per
ORDER BY uid;
```

**Expected output**

```output
uid|total
1|140
2|NULL
```

### 3.2 WITH names that result

CTE ka matlab hai common table expression. `WITH totals AS (...)` result ko naam de deta hai. Phir main query `FROM totals` likhti hai. Yeh table disk pe save nahi hota. Query khatam, naam khatam. View baad mein save hota hai, woh [Views & Stored Procedures](../views-stored-procedures/) ka topic hai.

Agle section ki doosri query yahi CTE hai. Rows hain `(1, 100)` aur `(2, 40)`. `SUM(amount)` 140 hai. `UNION ALL` dono rows rakhta hai. `UNION` duplicate hataata hai. Yahan duplicates hain nahi, lekin `ALL` likhna saaf hai. CTE isliye padhne mein aasaan hai kyunki naam upar hai aur use neeche hai. Lambi `FROM` subquery beech mein dab jaati hai.

## 4. Recursive CTE

:::company
name: LinkedIn
hi: Ek system jaise LinkedIn boss se report tak ki chain depth ke saath bana sakta hai. Yeh LinkedIn ka org chart nahi hai.
en: A system like LinkedIn could walk a boss-to-report chain and keep a depth on each person. This is not LinkedIn's org chart.
:::

:::steps
title: Anchor, then children
subtitle: Jaise LinkedIn boss se report tak depth badhaye
nodes: Asha 0 | Rahul 1 | Neha 2
captions: anchor | child | grandchild
pill: warn | must stop
step: 1. Anchor | boss_id NULL hai, Asha ki depth 0 hai | focus: 0
step: 2. Join | Rahul ka boss Asha hai, phir Neha ka boss Rahul hai | focus: 1
step: 3. Stop | Koi child nahi mila to walk rukti hai | focus: 2
:::

### 4.1 Walk the chain

:::steps
title: Walk the chain
subtitle: Jaise Walk the chain ko chhote example se trace karo
nodes: emp | WHERE boss_id IS NULL | chain | boss_id
captions: shuru | check | result | edge
pill: ok | trace
step: 1. emp | Recursive CTE do hisse hain. | focus: 0
step: 2. WHERE boss_id IS NULL | Anchor pehla hissa hai, jo seedha table se aata hai. | focus: 1
step: 3. chain | sirf Asha deta hai, depth 0. | focus: 2
step: 4. boss_id | Yeh row result mein bhi jaati hai aur agle round ke liye mein bhi. | focus: 3
:::

`emp` mein teen log hain. 1 Asha, boss NULL. 2 Rahul, boss 1. 3 Neha, boss 2. Recursive CTE do hisse hain. Anchor pehla hissa hai, jo seedha table se aata hai. `WHERE boss_id IS NULL` sirf Asha deta hai, depth 0. Yeh row result mein bhi jaati hai aur agle round ke liye `chain` mein bhi.

Doosra hissa `chain` ko khud join karta hai. Pehle round mein `chain` ke paas Asha ka id 1 hai. Rahul ka `boss_id` 1 hai, isliye Rahul aata hai, depth 0+1 = 1. Agle round mein Rahul ka id 2 hai. Neha ka boss 2 hai, isliye Neha aati hai, depth 2. Iske baad id 3 ka koi child nahi hai.

### 4.2 The JOIN is the stop

Is query ka stop number nahi hai. Stop yeh hai ki `JOIN` koi child nahi dhoondhta. Jab naya round khali ho, walk rukti hai. Doosra style `WHERE c.depth + 1 < 5` jaisa number hai. Use tab likho jab aap depth kaatna chahte ho. Yahan tree khud chhoti hai, isliye `JOIN` kaafi hai.

Agar cycle ho, jaise Neha ka boss Asha ho aur Asha ka boss Neha, to child kabhi khatam nahi hote. Bina stop ke recursive CTE engine ki recursion limit tak chalti hai, phir query fail hoti hai. Stop likhna zaroori hai. Yeh script `UNION ALL` use karti hai, taaki har generated row rahe. `ORDER BY depth, id` Asha, Rahul, Neha ka order pakka karta hai. Doosra result wahi `totals` CTE hai, sum 140.

```sql
CREATE TABLE emp (id INT PRIMARY KEY, name TEXT, boss_id INT);
INSERT INTO emp VALUES (1,'Asha',NULL),(2,'Rahul',1),(3,'Neha',2);
WITH RECURSIVE chain(id, name, depth) AS (
  SELECT id, name, 0 FROM emp WHERE boss_id IS NULL
  UNION ALL
  SELECT e.id, e.name, c.depth + 1 FROM emp e JOIN chain c ON e.boss_id = c.id
)
SELECT id, name, depth FROM chain ORDER BY depth, id;
WITH totals AS (
  SELECT 1 AS id, 100 AS amount
  UNION ALL
  SELECT 2, 40
)
SELECT SUM(amount) AS total FROM totals;
```

**Expected output**

```output
id|name|depth
1|Asha|0
2|Rahul|1
3|Neha|2

total
140
```

## 5. Window functions

:::company
name: Netflix
hi: Ek system jaise Netflix har city ke andar rank de sakta hai aur city ka total har row pe rakh sakta hai. Yeh Netflix ka ranking code nahi hai.
en: A system like Netflix could rank rows inside each city and keep the city total on every row. This is not Netflix's ranking code.
:::

:::steps
title: Rank, do not collapse
subtitle: Jaise Netflix city ke andar rank rakhe
nodes: partition | rank | sum
captions: city | 1 then 2 | still 4 rows
pill: ok | windows
step: 1. Delhi | 100 phir 80, total 180 hai | focus: 0
step: 2. Pune | 80 phir NULL, SUM NULL ko nahi jodta | focus: 1
step: 3. Tie | Is sample mein tie nahi, isliye teen ranks same hain | focus: 2
:::

### 5.1 ROW_NUMBER, RANK, and DENSE_RANK

:::steps
title: ROW_NUMBER, RANK, and DENSE_RANK
subtitle: Jaise ROW_NUMBER, RANK, and DENSE_RANK ko chhote example se trace karo
nodes: PARTITION BY city | GROUP BY | ORDER BY amount DESC | DESC
captions: shuru | check | result | edge
pill: ok | trace
step: 1. PARTITION BY city | Window function ka matlab hai hisaab jo rows ke group pe chale, lekin rows ko ek mein na jode. | focus: 0
step: 2. GROUP BY | do groups banata hai: Delhi aur Pune. | focus: 1
step: 3. ORDER BY amount DESC | Char input rows, char output rows. | focus: 2
step: 4. DESC | group ke andar lagta hai. | focus: 3
:::

Window function ka matlab hai hisaab jo rows ke group pe chale, lekin rows ko ek mein na jode. `PARTITION BY city` do groups banata hai: Delhi aur Pune. `GROUP BY` inhe do rows bana deta. Window nahi. Char input rows, char output rows.

`ORDER BY amount DESC` group ke andar lagta hai. Delhi mein 100 pehle, 80 baad mein. Pune mein 80 pehle. Kabir ki amount NULL hai. Is SQLite run mein NULL numbers se chhota maana jaata hai, isliye `DESC` mein woh ant mein hai. Kabir ka `rn` 2 hai. Doosra engine NULL ko pehle rakh sakta hai. Jo order chahiye, use `NULLS LAST` se likho jab engine use samjhe. [Filtering & Sorting](../filtering-sorting/) yeh default dikha chuka hai.

`ROW_NUMBER` 1, 2, 3 deta hai. Tie nahi hota. `RANK` tie pe same number deta hai, agla number skip karta hai. Do log 80 pe hon to dono rank 1, agla 3. `DENSE_RANK` skip nahi karta. Dono 1, agla 2. Is sample mein ek city ke andar tie nahi hai, isliye `rn`, `rnk`, aur `dr` same hain: 1 phir 2. Tie ho to yeh teen alag ho jaate hain. `ROW_NUMBER` phir bhi unique rehta hai, lekin kaun si row 1 hai yeh tab pakka hai jab `ORDER BY` mein doosra column ho, jaise name.

### 5.2 SUM OVER keeps every row

:::steps
title: SUM OVER keeps every row
subtitle: Jaise SUM OVER keeps every row ko chhote example se trace karo
nodes: SUM(amount) OVER (PARTITION  | SUM | city_total | ORDER BY name
captions: shuru | check | result | edge
pill: ok | trace
step: 1. SUM(amount) OVER (PARTITION | city ka total har row pe likhta hai. | focus: 0
step: 2. SUM | Yeh total Asha aur Rahul dono pe hai. | focus: 1
step: 3. city_total | Pune 80+NULL = 80, kyunki NULL ko nahi jodta. | focus: 2
step: 4. ORDER BY name | Kabir ki apni amount NULL rehti hai. | focus: 3
:::

`SUM(amount) OVER (PARTITION BY city)` city ka total har row pe likhta hai. Delhi 100+80 = 180. Yeh total Asha aur Rahul dono pe hai. Pune 80+NULL = 80, kyunki `SUM` NULL ko nahi jodta. Kabir ki apni amount NULL rehti hai. Uska `city_total` 80 hai, jo city ka sum hai, uski amount nahi. `ORDER BY name` Asha, Kabir, Neha, Rahul deta hai.

`GROUP BY city` do rows deta: Delhi 180 aur Pune 80. Naam gir jaate. Window naam rakhta hai aur total saath chipkaata hai. Window ko isi query ke `WHERE` mein mat likho. Pehle window CTE mein banao, phir bahar filter karo. Logical order mein `WHERE` `SELECT` se pehle hai.

```sql
CREATE TABLE pay (name TEXT, city TEXT, amount INT);
INSERT INTO pay VALUES ('Asha','Delhi',100),('Rahul','Delhi',80),('Neha','Pune',80),('Kabir','Pune',NULL);
SELECT name, city, amount,
       ROW_NUMBER() OVER (PARTITION BY city ORDER BY amount DESC) AS rn,
       RANK() OVER (PARTITION BY city ORDER BY amount DESC) AS rnk,
       DENSE_RANK() OVER (PARTITION BY city ORDER BY amount DESC) AS dr
FROM pay
ORDER BY city, rn;
SELECT name, SUM(amount) OVER (PARTITION BY city) AS city_total FROM pay ORDER BY name;
```

**Expected output**

```output
name|city|amount|rn|rnk|dr
Asha|Delhi|100|1|1|1
Rahul|Delhi|80|2|2|2
Neha|Pune|80|1|1|1
Kabir|Pune|NULL|2|2|2

name|city_total
Asha|180
Kabir|80
Neha|80
Rahul|180
```

```java CityWindow.java run
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.Statement;

public class CityWindow {
    static Connection open() throws Exception {
        return DriverManager.getConnection("jdbc:h2:mem:CityWindow;DB_CLOSE_DELAY=-1", "sa", "");
    }
    static String cell(ResultSet rs, int i) throws Exception {
        String value = rs.getString(i);
        return rs.wasNull() ? "NULL" : value;
    }

    public static void main(String[] args) throws Exception {
        // Delhi 180, Pune 80 because SUM skips NULL. Boss depths are 0, 1, 2.
        try (Connection c = open(); Statement st = c.createStatement()) {
            st.execute("CREATE TABLE pay (city VARCHAR(20), amt INT)");
            st.execute("INSERT INTO pay VALUES ('Delhi',100),('Delhi',80),('Pune',80),('Pune',NULL)");
            st.execute("CREATE TABLE emp (id INT PRIMARY KEY, boss INT)");
            st.execute("INSERT INTO emp VALUES (1,NULL),(2,1),(3,2)");
            System.out.println("city_total");
            try (PreparedStatement ps = c.prepareStatement(
                    "SELECT COALESCE(SUM(amt),0) FROM pay GROUP BY city ORDER BY city");
                 ResultSet rs = ps.executeQuery()) {
                while (rs.next()) System.out.println(rs.getInt(1));
            }
            System.out.println("depth");
            try (PreparedStatement ps = c.prepareStatement(
                    "WITH RECURSIVE tree (id, depth) AS ("
                    + " SELECT id, 0 FROM emp WHERE boss IS NULL"
                    + " UNION ALL"
                    + " SELECT e.id, t.depth + 1 FROM emp e JOIN tree t ON e.boss = t.id"
                    + ") SELECT depth FROM tree ORDER BY id");
                 ResultSet rs = ps.executeQuery()) {
                while (rs.next()) System.out.println(rs.getInt(1));
            }
        }
    }

}
```

**Expected output**

```output
city_total
180
80
depth
0
1
2
```

> Yaad rakho: `NOT IN` ki list mein NULL ho to result khali ho sakta hai. `EXISTS` pehli match pe ruk sakta hai. Correlated subquery har outer row pe chalti hai. Window `GROUP BY` ki tarah rows nahi jodta.

## Summary

- **1. Scalar subquery, IN, and the NOT IN trap.** Scalar subquery ka matlab hai inner query se ek value.
- **2. Correlated subqueries and EXISTS.** Correlated subquery ka matlab hai inner query outer row ka column use karti hai.
- **3. Subquery in FROM and a CTE.** `FROM` ke andar subquery ko derived table kehte hain.
- **4. Recursive CTE.** Anchor pehla hissa hai, jo seedha table se aata hai.
- **5. Window functions.** Window function ka matlab hai hisaab jo rows ke group pe chale, lekin rows ko ek mein na jode.
- `NOT IN` ki list mein NULL ho to result khali ho sakta hai. `EXISTS` pehli match pe ruk sakta hai. Correlated subquery har outer row pe chalti hai. Window `GROUP BY` ki tarah rows nahi jodta.
## Practice Questions

1. `IN` query Asha aur Rahul kyun deti hai, aur Neha kyun girti hai? Uski NULL city is wajah mein hai ya nahi?

:::answer
`IN` se shuru karo. Neeche users hain: 1 Asha Delhi, 2 Rahul Pune, 3 Neha aur uski city NULL. Orders hain: 10 uid 1 amount 100, 11 uid 1 amount 40, 12 uid 2 amount NULL. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

2. `EXISTS` with `amount > 50` sirf Asha kyun rakhta hai? Rahul ki NULL amount unknown kyun hai?

:::answer
`EXISTS`, `amount > 50` se shuru karo. Inner query koi row nahi deti, isliye `EXISTS` false hai. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

3. `city NOT IN (SELECT city FROM usr)` mein data row kyun nahi hai? Header kyun phir bhi aata hai?

:::answer
`city NOT IN (SELECT city FROM usr)` se shuru karo. `city NOT IN (SELECT city FROM usr)` ka matlab hai city list ki har value se alag ho. Agar list mein kahin bhi NULL hai, to poora `NOT IN` har row ke liye unknown ya false ho jaata hai. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

4. Correlated subquery outer row ke hisaab se kitni baar chalti hai? `EXISTS` pehli true row pe kya kar sakta hai?

:::answer
`EXISTS` se shuru karo. Subquery ka matlab hai ek `SELECT` doosri SQL line ke andar. Jo query bahar hai, use outer kehte hain. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

5. Recursive chain mein depth 0, 1, 2 kaun hai? Walk rukti kyun hai, aur cycle pe kya ho sakta hai?

:::answer
Sawal ke sample se shuru karo. Subquery ka matlab hai ek `SELECT` doosri SQL line ke andar. Jo query bahar hai, use outer kehte hain. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

6. Delhi ka `city_total` 180 aur Pune ka 80 kyun hai? Tie ho to `RANK` aur `DENSE_RANK` kya karte hain?

:::answer
`city_total`, `RANK`, `DENSE_RANK` se shuru karo. Subquery ka matlab hai ek `SELECT` doosri SQL line ke andar. Jo query bahar hai, use outer kehte hain. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

## Assignment

`CityTotal.java` likho. Pehli line `city_total` ho. Doosri line Delhi ka total ho, 100+80. Teesri line Pune ka total ho, jahan NULL skip hota hai, matlab 80. Public class aur file ka naam same rakho. `System.in` mat use karo. Window wali SQL khud chala ke in numbers se milao.

```text
city_total
180
80
```

## Q&A

:::qa
NOT IN khali kyun ho jaata hai jab list mein NULL ho?
---
`NOT IN` har value se `<>` karta hai, phir unhe `AND` se jodta hai. `<> NULL` true nahi hota. Woh unknown hota hai. List mein ek bhi NULL ho to jo row known cities se alag bhi ho, uska result unknown reh jaata hai. `WHERE` unknown ko nahi rakhta, isliye data rows khatam ho jaati hain. Header isliye rehta hai kyunki query fail nahi hui.

Yeh error nahi hai. Yeh galat result hai, jo tab dikhta hai jab koi city sach mein NULL ho. Fix yeh hai ki list aur outer column dono se NULL hatao, `IS NOT NULL` se. `NOT IN` ko tab use karo jab list saaf ho. `NOT EXISTS` is trap se bachta hai, kyunki woh value ko NULL se compare karke poori list ko zeher nahi deta.
:::

:::qa
Correlated subquery aur plain subquery mein farak kya hai?
---
Plain subquery outer row ko nahi dekhti. `SELECT uid FROM ord` akeli chal sakti hai. Uski list 1 aur 2 hai, phir outer `IN` us list ko use karta hai. Correlated subquery outer column use karti hai, jaise `o.uid = u.id`. Bina current user ke inner query ka matlab nahi banta. Teen users hon to matlab teen baar chalna.

Optimizer plan badal sakta hai, result ka matlab nahi. Aap samajh yeh rakho: har outer row ke liye inner sawal naya hai. `EXISTS` us sawal ka jawaab pehli true row pe rok sakta hai. Asha ke 100 ke baad 40 dekhna zaroori nahi. Rahul ke paas true row hai hi nahi, isliye rukne ki jagah khali result hai.
:::

:::qa
EXISTS aur IN mein interview wala farak kya hai?
---
`IN` values ki list hai. `EXISTS` sirf poochta hai ki koi row mili ya nahi. Dono kabhi same log rakhte hain, jaise uid ki list bina extra filter ke. Jaise hi inner `WHERE` mein `amount > 50` aa jaaye, `EXISTS` Rahul ko gira deta hai kyunki `NULL > 50` unknown hai. `IN` usi uid ko rakhta. Farak tool ka nahi, test ka hai.

`EXISTS` pehli match pe ruk sakta hai. Lambi child table pe yeh kaam chhota kar sakta hai, jab index inner `WHERE` pe ho. `IN` ki list mein NULL ho to unknown wapas aa sakta hai. `EXISTS` NULL se poori list ko zeher nahi karta, kyunki woh equality ki chain nahi hai. NULL wale column pe `NOT EXISTS` aksar `NOT IN` se surakshit hai.
:::

:::qa
CTE aur FROM wali subquery mein kya farak hai?
---
Dono ek inner result banate hain. `FROM (SELECT ...) AS per` us result ko beech mein rakhta hai. `WITH totals AS (...)` usi result ko upar naam deta hai. Query ek baar padhi jaati hai to CTE saaf hoti hai. Result disk pe nahi rehta. View rehta hai. CTE ko do jagah use karna ho to naam do baar likh sakte ho.

Derived table ko alias do. SQLite bina alias ke bhi chala leta hai. PostgreSQL nahi chalta. Alias habit hai. `UNION ALL` CTE ki rows ko duplicate samajh kar nahi hataata. Recursive CTE khud ko join karti hai. Usme stop hona chahiye, warna cycle engine ki recursion limit tak ja sakti hai.
:::

:::qa
Recursive CTE rukti kaise hai?
---
Anchor seed hai. Yahan Asha hai, depth 0, kyunki `boss_id` NULL hai. Recursive hissa un logo ko lata hai jinka boss pichhli chain row hai. Rahul Asha se aata hai, depth 1. Neha Rahul se aati hai, depth 2. Agle round mein id 3 ka koi child nahi milta. `JOIN` khali hai, isliye walk rukti hai. Yeh stop number nahi hai. Yeh "aur koi child nahi" hai.

`WHERE depth < N` wala stop tab hai jab aap gehraai kaatna chahte ho. Cycle mein child kabhi khatam nahi hote. Bina stop ke query recursion limit tak jaati hai aur fail hoti hai. `ORDER BY` alag hai. Woh result ko lagata hai, walk ko nahi rokta. Depth ka order `ORDER BY depth, id` se aaya hai.
:::

:::qa
Window GROUP BY se alag kaise hai?
---
`GROUP BY city` har city ki ek row banata hai. Naam us row mein nahi rehte, jab tak aap unhe group mein na daalo. `SUM() OVER (PARTITION BY city)` har asli row ko rakhta hai aur city ka total uske saath likhta hai. Delhi ki do rows dono 180 dikhati hain. Pune ki do rows 80 dikhati hain, kyunki `SUM` Kabir ka NULL chhodta hai. Char rows ant mein bhi char hain.

`ROW_NUMBER` kabhi tie nahi karta. `RANK` tie pe same rank deta hai aur agla number skip karta hai. `DENSE_RANK` skip nahi karta. Is sample mein city ke andar tie nahi hai, isliye teen numbers same hain. Tie soch ke yaad rakho, kyunki agla data same amount le aayega. NULL is `DESC` mein is SQLite run ke ant mein hai, isliye Kabir ka number 2 hai.
:::
