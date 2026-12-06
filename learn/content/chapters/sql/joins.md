---
title: Joins
slug: joins
section: sql
description: INNER, LEFT, RIGHT, FULL OUTER, CROSS, aur self join ka dry run.
tags: [sql, join, left-join, inner-join, null]
---

## Introduction

Join do tables ki rows ko ek match rule se saath lata hai. Bina join ke users ek table mein hain aur orders doosri table mein hain. Sawal "Dosa kisne order kiya" dono tables maangta hai. `ON` match ki condition hai. Alias table ka chhota naam hai, jaise `u` aur `o`, taaki ek query mein do roles alag rahein.

Is chapter mein paanch sawal hain. `INNER JOIN` Rahul, Neha, aur order 12 ko kyun giraata hai, aur Asha do baar kyun aati hai? `LEFT JOIN` unmatched user ko NULL order id ke saath kyun rakhta hai, aur `WHERE` us NULL ko kaat kar use inner join kyun bana deta hai? `RIGHT JOIN` is sample mein left jaisa kyun dikhta hai, aur `FULL OUTER JOIN` order 12 ko NULL naam ke saath kyun rakhta hai, SQLite us NULL naam ko pehle kyun sort karta hai? Self join boss ka naam kaise nikalta hai? One-to-many join rows ko kyun guna karta hai, aur purana comma join kyun khatarnak hai?

Scripts SQLite pe chalti hain. Naam aur items lesson ke hain. Yeh kisi company ka order table nahi hai. [Filtering & Sorting](../filtering-sorting/) unknown comparison dikhati hai, jo `ON` mein bhi match todti hai. [Aggregation & GROUP BY](../aggregation-groupby/) `COUNT` aur `SUM` dikhati hai. Join ke baad wahi count rows ko guna kar sakta hai. Keys agle constraints chapter ka topic hain. Yahan `uid` sirf ek number hai jo `usr.id` se milna chahiye.

## 1. INNER JOIN

:::company
name: IRCTC
hi: IRCTC yeh khule mein karta hai: passenger train book karta hai aur site us booking ka PNR dikhati hai. Diagram yahi dikhata hai: sirf un users ko rakhe jinka order match kare.
en: IRCTC keeps only the users whose orders match. In public, a passenger books a train and the site shows that booking's PNR.
:::

:::steps
title: Keep only matches
subtitle: Jaise IRCTC sirf match hone wale order rakhe
nodes: Asha | Rahul | order 12
captions: two rows | drop | drop
pill: ok | inner
step: 1. Asha | Order 10 aur 11 usi id 1 se hain | focus: 0
step: 2. Rahul aur Neha | Koi order nahi, row girti hai | focus: 1
step: 3. Idli | uid 4 kisi user se nahi milta | focus: 2
:::

### 1.1 The match, row by row

:::steps
title: The match, row by row
subtitle: Jaise The match, row by row ko chhote example se trace karo
nodes: INNER JOIN | ON u.id = o.uid | uid | ord
captions: shuru | check | result | edge
pill: ok | trace
step: 1. INNER JOIN | Inner ka matlab hai dono taraf maujood hon. | focus: 0
step: 2. ON u.id = o.uid | ka matlab hai user ki id order ke ke barabar ho. | focus: 1
step: 3. uid | Barabar nahi, to row result mein nahi. | focus: 2
step: 4. ord | Lesson users: id 1 Asha, id 2 Rahul, id 3 Neha. | focus: 3
:::

`INNER JOIN` sirf match rakhta hai. Inner ka matlab hai dono taraf maujood hon. `ON u.id = o.uid` ka matlab hai user ki id order ke `uid` ke barabar ho. Barabar nahi, to row result mein nahi.

Lesson users: id 1 Asha, id 2 Rahul, id 3 Neha. Lesson orders: id 10 uid 1 item Dosa, id 11 uid 1 item Chai, id 12 uid 4 item Idli. Table ka naam `ord` hai, `order` nahi, kyunki `ORDER` ek keyword hai. `usr` bhi lesson naam hai.

Asha, id 1. Order 10 ka uid 1 hai. Match. Ek result row: Asha, 10, Dosa. Order 11 ka uid bhi 1 hai. Doosra match. Doosri result row: Asha, 11, Chai. Asha do baar isliye aati hai kyunki uske do orders hain. Is baat ka naam row multiplication hai. Ek parent, kai children, utni result rows. Yeh bug nahi hai jab sawal har order ka ho. Yeh bug tab hai jab aap socho "Asha ek baar".

Rahul, id 2. Koi order us id pe nahi hai. Inner use gira deta hai. Neha, id 3. Koi order nahi. Inner use bhi gira deta hai. Order 12, uid 4. Users mein id 4 hai hi nahi. Inner us order ko bhi gira deta hai. `ORDER BY o.id` Dosa ko Chai se pehle rakhta hai.

`JOIN` bina `INNER` likhe bhi inner hi hai. `INNER JOIN` saaf spell hai. Section 5 ka script `JOIN` likhta hai, matlab wahi inner.

### 1.2 Both sides must exist

Inner "saare users" nahi hai, aur "saare orders" bhi nahi hai. Yeh dono sets ka intersection hai. Sawal "har user, chahe order na ho" ho to inner galat join hai. Woh left join hai, agla section.

NULL key match nahi karti. `ON` mein `NULL = 1` unknown hai, aur join sirf true match rakhta hai. Is sample ka unmatched order uid 4 hai, ek asli number jo `usr` mein nahi hai. Agar uid NULL hota, woh bhi kisi user se nahi milta. `NULL = NULL` true nahi hota, isliye do unknown keys bhi inner mein nahi judte.

Neeche ka Java program H2 pe wahi inner join chalata hai. uid 4 girta hai. Asha do baar aati hai, kyunki uske do orders hain.

```java InnerKeep.java run
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.Statement;

public class InnerKeep {
    static Connection open() throws Exception {
        return DriverManager.getConnection("jdbc:h2:mem:InnerKeep;DB_CLOSE_DELAY=-1", "sa", "");
    }
    static String cell(ResultSet rs, int i) throws Exception {
        String value = rs.getString(i);
        return rs.wasNull() ? "NULL" : value;
    }

    public static void main(String[] args) throws Exception {
        // inner join on H2. Print a name once per matching order.
        try (Connection c = open(); Statement st = c.createStatement()) {
            st.execute("CREATE TABLE usr (id INT PRIMARY KEY, name VARCHAR(20))");
            st.execute("CREATE TABLE ord (id INT PRIMARY KEY, uid INT)");
            try (PreparedStatement ps = c.prepareStatement("INSERT INTO usr (id, name) VALUES (?, ?)")) {
                ps.setInt(1, 1); ps.setString(2, "Asha"); ps.executeUpdate();
                ps.setInt(1, 2); ps.setString(2, "Rahul"); ps.executeUpdate();
                ps.setInt(1, 3); ps.setString(2, "Neha"); ps.executeUpdate();
            }
            try (PreparedStatement ps = c.prepareStatement("INSERT INTO ord (id, uid) VALUES (?, ?)")) {
                ps.setInt(1, 10); ps.setInt(2, 1); ps.executeUpdate();
                ps.setInt(1, 11); ps.setInt(2, 1); ps.executeUpdate();
                ps.setInt(1, 12); ps.setInt(2, 4); ps.executeUpdate();
            }
            System.out.println("kept");
            try (PreparedStatement ps = c.prepareStatement(
                    "SELECT u.name FROM ord o JOIN usr u ON u.id = o.uid ORDER BY o.id");
                 ResultSet rs = ps.executeQuery()) {
                while (rs.next()) System.out.println(rs.getString(1));
            }
        }
    }

}
```

**Expected output**

```output
kept
Asha
Asha
```

## 2. LEFT JOIN and the WHERE trap

:::company
name: Uber
hi: Uber yeh khule mein karta hai: rider trip maangta hai aur paas ka driver accept karta hai. Diagram yahi dikhata hai: har user ko rakhe, chahe order na ho, aur WHERE se us NULL ko na kaate.
en: Uber keeps every user even with no order, and avoid cutting that NULL with WHERE. In public, a rider requests a trip and a nearby driver accepts it.
:::

:::steps
title: Keep the left side
subtitle: Jaise Uber user ko NULL order ke saath bhi rakhe
nodes: LEFT | NULL pad | WHERE cut
captions: all users | Rahul Neha | trap
pill: bad | WHERE trap
step: 1. LEFT | Rahul aur Neha NULL id ke saath rehte hain | focus: 0
step: 2. WHERE | o.id IS NOT NULL un pads ko kaat deta hai | focus: 1
step: 3. ON | Item ka test ON mein ho to user reh sakta hai | focus: 2
:::

### 2.1 Left keeps every user

:::steps
title: Left keeps every user
subtitle: Jaise Left keeps every user ko chhote example se trace karo
nodes: LEFT JOIN | FROM usr u LEFT JOIN ord o | usr | ORDER BY u.name, o.id
captions: shuru | check | result | edge
pill: ok | trace
step: 1. LEFT JOIN | left table ki har row rakhta hai. | focus: 0
step: 2. FROM usr u LEFT JOIN ord o | Left table woh hai jo se pehle likhi ho. | focus: 1
step: 3. usr | Jis user ka order nahi, uske order columns NULL ho jaate hain. | focus: 2
step: 4. ORDER BY u.name, o.id | Is NULL ko pad kehte hain. | focus: 3
:::

`LEFT JOIN` left table ki har row rakhta hai. Left table woh hai jo `LEFT JOIN` se pehle likhi ho. `FROM usr u LEFT JOIN ord o` mein left `usr` hai. Jis user ka order nahi, uske order columns NULL ho jaate hain. Is NULL ko pad kehte hain. Pad ka matlab hai "match nahi mila, phir bhi left row rehni chahiye".

Asha ke do orders hain, isliye Asha ki do rows hain: id 10 aur id 11. Rahul ka koi order nahi, isliye ek row hai jismein order id NULL hai. Neha ka bhi koi order nahi, isliye uski order id bhi NULL hai. Order 12 left join mein nahi aata, kyunki left side users hai. Unmatched order right side ka bacha hua hissa hai. Use full outer rakhta hai, left nahi.

`ORDER BY u.name, o.id` naam ke hisaab se lagata hai. Asha, phir Neha, phir Rahul. Asha ke andar id 10, phir 11. Neha aur Rahul ki order id NULL hai, lekin unke naam alag hain, isliye naam unhe alag karta hai.

`LEFT OUTER JOIN` aur `LEFT JOIN` ek hi hain. `OUTER` optional shabd hai. Script chhota spell `LEFT JOIN` use karti hai.

### 2.2 WHERE after the left join deletes the pad

Teesri query left join ke baad `WHERE o.id IS NOT NULL` lagati hai. Rahul ki pad row mein order id NULL hai. `WHERE` use kaat deta hai. Neha ki pad bhi kat-ti hai. Bachi hui rows sirf Asha ki hain, id 10 aur 11. Yeh inner join jaisa result hai. Left likhne ka maksad unmatched user rakhna tha. `WHERE` ne woh maksad mita diya.

Yeh trap hai. Log `LEFT JOIN` isliye likhte hain taaki bina order wala user bache. Phir right table ki condition `WHERE` mein rakh dete hain. Pad ki NULL condition fail karti hai, aur unmatched rows gayab ho jaati hain. "Order hona chahiye" ka matlab inner join hai. Use saaf inner se likho.

Agar user ko rakhna hai aur order ka test bhi hai, to test `ON` mein likho. `ON` match ka hissa hai. Jo left row match na kare, woh NULL pad ke saath rehti hai. Neeche ka script yahi farak dikhata hai. Pehli query `ON` mein `o.item = 'Dosa'` rakhti hai. Asha ke paas Dosa hai, isliye Asha|10 aata hai. Chai is match mein nahi aata. Rahul aur Neha ke paas Dosa nahi, isliye woh NULL ke saath rehte hain. Doosri query wahi item test `WHERE` mein rakhti hai. Rahul aur Neha kat jaate hain. Sirf Asha|10 bachta hai.

```sql
CREATE TABLE usr (id INT PRIMARY KEY, name TEXT NOT NULL);
CREATE TABLE ord (id INT PRIMARY KEY, uid INT, item TEXT NOT NULL);
INSERT INTO usr VALUES (1,'Asha'),(2,'Rahul'),(3,'Neha');
INSERT INTO ord VALUES (10,1,'Dosa'),(11,1,'Chai'),(12,4,'Idli');
SELECT u.name, o.id FROM usr u LEFT JOIN ord o ON u.id = o.uid AND o.item = 'Dosa' ORDER BY u.name, o.id;
SELECT u.name, o.id FROM usr u LEFT JOIN ord o ON u.id = o.uid WHERE o.item = 'Dosa' ORDER BY u.name, o.id;
```

**Expected output**

```output
name|id
Asha|10
Neha|NULL
Rahul|NULL

name|id
Asha|10
```

Java program H2 pe left join chalata hai aur NULL pads print karta hai. Order Asha, Neha, Rahul hai.

```java LeftNull.java run
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.Statement;

public class LeftNull {
    static Connection open() throws Exception {
        return DriverManager.getConnection("jdbc:h2:mem:LeftNull;DB_CLOSE_DELAY=-1", "sa", "");
    }
    static String cell(ResultSet rs, int i) throws Exception {
        String value = rs.getString(i);
        return rs.wasNull() ? "NULL" : value;
    }

    public static void main(String[] args) throws Exception {
        // left join on H2. A user with no order prints NULL.
        try (Connection c = open(); Statement st = c.createStatement()) {
            st.execute("CREATE TABLE usr (id INT PRIMARY KEY, name VARCHAR(20), pos INT)");
            st.execute("CREATE TABLE ord (id INT PRIMARY KEY, uid INT)");
            try (PreparedStatement ps = c.prepareStatement("INSERT INTO usr (id, name, pos) VALUES (?, ?, ?)")) {
                ps.setInt(1, 1); ps.setString(2, "Asha"); ps.setInt(3, 1); ps.executeUpdate();
                ps.setInt(1, 3); ps.setString(2, "Neha"); ps.setInt(3, 2); ps.executeUpdate();
                ps.setInt(1, 2); ps.setString(2, "Rahul"); ps.setInt(3, 3); ps.executeUpdate();
            }
            try (PreparedStatement ps = c.prepareStatement("INSERT INTO ord (id, uid) VALUES (?, ?)")) {
                ps.setInt(1, 10); ps.setInt(2, 1); ps.executeUpdate();
                ps.setInt(1, 11); ps.setInt(2, 1); ps.executeUpdate();
                ps.setInt(1, 12); ps.setInt(2, 4); ps.executeUpdate();
            }
            System.out.println("name|id");
            try (PreparedStatement ps = c.prepareStatement(
                    "SELECT u.name, o.id FROM usr u LEFT JOIN ord o ON u.id = o.uid ORDER BY u.pos, o.id");
                 ResultSet rs = ps.executeQuery()) {
                while (rs.next()) System.out.println(rs.getString(1) + "|" + cell(rs, 2));
            }
        }
    }

}
```

**Expected output**

```output
name|id
Asha|10
Asha|11
Neha|NULL
Rahul|NULL
```

## 3. RIGHT JOIN and FULL OUTER JOIN

:::company
name: Google Maps
hi: Google Maps yeh khule mein karta hai: koi jagah search karta hai aur map route dikhata hai. Diagram yahi dikhata hai: unmatched user aur unmatched order dono ko result mein rakhe.
en: Google Maps keeps both an unmatched user and an unmatched order in the result. In public, a person searches a place and the map draws a route.
:::

:::steps
title: The other leftovers
subtitle: Jaise Google Maps dono taraf ke bache hue rows rakhe
nodes: RIGHT | FULL | NULL name
captions: users | both | sort first
pill: warn | NULL first
step: 1. RIGHT | Is sample mein left jaisa result hai | focus: 0
step: 2. FULL | Order 12 NULL naam ke saath rehta hai | focus: 1
step: 3. Sort | SQLite NULL naam ko pehle rakhta hai | focus: 2
:::

### 3.1 RIGHT JOIN is the mirror

:::steps
title: RIGHT JOIN is the mirror
subtitle: Jaise RIGHT JOIN is the mirror ko chhote example se trace karo
nodes: RIGHT JOIN | FROM ord o RIGHT JOIN usr u | usr | LEFT JOIN
captions: shuru | check | result | edge
pill: ok | trace
step: 1. RIGHT JOIN | right table ki har row rakhta hai. | focus: 0
step: 2. FROM ord o RIGHT JOIN usr u | Right table hai, kyunki woh ke baad hai. | focus: 1
step: 3. usr | Unmatched order girta hai. | focus: 2
step: 4. LEFT JOIN | Is sample mein result left join jaisa hai: Asha 10, Asha 11, Neha NULL, Rahul NULL. | focus: 3
:::

`RIGHT JOIN` right table ki har row rakhta hai. Script mein `FROM ord o RIGHT JOIN usr u` hai. Right table `usr` hai, kyunki woh `RIGHT JOIN` ke baad hai. Saare users rehte hain. Unmatched order girta hai. Is sample mein result left join jaisa hai: Asha 10, Asha 11, Neha NULL, Rahul NULL.

Right, left ka mirror hai. Tables ki jagah badal do aur `LEFT JOIN` likho, to wahi matlab ban sakta hai. Kai teams sirf `LEFT JOIN` likhti hain, taaki "yeh side rehni hai" hamesha bayein taraf ho. Dono spell valid hain. SQLite yeh `RIGHT JOIN` chalaata hai. Padho `FROM` ki line, aur dekho kaun sa table keyword ke baad hai. Wahi preserved side hai.

### 3.2 FULL OUTER and the NULL name

`FULL OUTER JOIN` dono taraf ke leftovers rakhta hai. Jis user ka order nahi, woh rehta hai. Jis order ka user nahi, woh bhi rehta hai. Asha do baar rehti hai. Rahul aur Neha NULL order id ke saath rehte hain. Order 12 rehta hai, aur uska user naam NULL hai, kyunki uid 4 kisi user se nahi milta.

`ORDER BY u.name, o.id` naam se sort karta hai. SQLite ASC mein NULL ko har text se chhota maanta hai, isliye NULL naam pehle aata hai. Pehli line `NULL|12` hai. Phir Asha, Neha, Rahul. Yeh crash nahi hai. Yeh NULL hai, jo lesson runner word `NULL` se print karta hai. [Filtering & Sorting](../filtering-sorting/) `NULLS LAST` dikhati hai jab aap NULL ko ant mein chahte ho. Bina uske SQLite NULL ko shuru mein rakhta hai. Full outer ka unmatched order isliye result ki pehli line ban jaata hai.

Neeche ka script chhe result sets hai. Inhe upar ki kahani se mila kar padho. Pehla inner hai. Doosra left hai. Teesra left ke baad `WHERE o.id IS NOT NULL` hai, jo pads kaat kar inner jaisa ho jaata hai. Chautha right hai, jo is sample mein doosre jaisa hai. Paanchva full outer hai, NULL naam pehle. Chhatha `CROSS JOIN` hai, jiski ginnti 9 hai. Cross agle section mein khulta hai. `3 * 3 = 9`, kyunki teen users aur teen orders hain, aur cross ko match ki parwah nahi.

```sql
CREATE TABLE usr (id INT PRIMARY KEY, name TEXT NOT NULL);
CREATE TABLE ord (id INT PRIMARY KEY, uid INT, item TEXT NOT NULL);
INSERT INTO usr VALUES (1,'Asha'),(2,'Rahul'),(3,'Neha');
INSERT INTO ord VALUES (10,1,'Dosa'),(11,1,'Chai'),(12,4,'Idli');
SELECT u.name, o.id, o.item FROM usr u INNER JOIN ord o ON u.id = o.uid ORDER BY o.id;
SELECT u.name, o.id FROM usr u LEFT JOIN ord o ON u.id = o.uid ORDER BY u.name, o.id;
SELECT u.name, o.id FROM usr u LEFT JOIN ord o ON u.id = o.uid WHERE o.id IS NOT NULL ORDER BY u.name, o.id;
SELECT u.name, o.id FROM ord o RIGHT JOIN usr u ON u.id = o.uid ORDER BY u.name, o.id;
SELECT u.name, o.id FROM usr u FULL OUTER JOIN ord o ON u.id = o.uid ORDER BY u.name, o.id;
SELECT COUNT(*) AS pairs FROM usr CROSS JOIN ord;
```

**Expected output**

```output
name|id|item
Asha|10|Dosa
Asha|11|Chai

name|id
Asha|10
Asha|11
Neha|NULL
Rahul|NULL

name|id
Asha|10
Asha|11

name|id
Asha|10
Asha|11
Neha|NULL
Rahul|NULL

name|id
NULL|12
Asha|10
Asha|11
Neha|NULL
Rahul|NULL

pairs
9
```

## 4. Self join, CROSS JOIN, and the old comma

:::company
name: Zomato
hi: Zomato yeh khule mein karta hai: diner restaurant se order karta hai aur delivery partner wahi order laata hai. Diagram yahi dikhata hai: ek employee table ko usi table se jod kar boss ka naam nikaale.
en: Zomato joins an employee table to itself to read a boss name. In public, a diner orders from a restaurant and a delivery partner brings that order.
:::

:::steps
title: Same table, two names
subtitle: Jaise Zomato boss ka naam usi table se padhe
nodes: self | cross | comma
captions: boss | 9 pairs | old risk
pill: warn | comma
step: 1. Self | Asha ka boss NULL hai, Rahul ka boss Asha hai | focus: 0
step: 2. CROSS | 3 guna 3, bina match ke 9 hai | focus: 1
step: 3. Comma | Bina WHERE ke wahi 9, match ke saath inner | focus: 2
:::

### 4.1 A table joined to itself

:::steps
title: A table joined to itself
subtitle: Jaise A table joined to itself ko chhote example se trace karo
nodes: emp e | emp b | ON e.boss_id = b.id | LEFT JOIN
captions: shuru | check | result | edge
pill: ok | trace
step: 1. emp e | Self join ka matlab hai ek hi table ko ek query mein do baar use karna. | focus: 0
step: 2. emp b | Do aliases chahiye, warna dono roles ka naam ek ho jaata hai. | focus: 1
step: 3. ON e.boss_id = b.id | employee ki boss id ko boss ki id se milata hai. | focus: 2
step: 4. LEFT JOIN | Lesson rows: Asha id 1, boss id NULL. | focus: 3
:::

Self join ka matlab hai ek hi table ko ek query mein do baar use karna. Do aliases chahiye, warna dono roles ka naam ek ho jaata hai. `emp e` employee hai. `emp b` boss hai. `ON e.boss_id = b.id` employee ki boss id ko boss ki id se milata hai.

Lesson rows: Asha id 1, boss_id NULL. Rahul id 2, boss_id 1. Neha id 3, boss_id 1. Kabir id 4, boss_id 2.

`LEFT JOIN` isliye hai taaki Asha bachi rahe. Uski `boss_id` NULL hai. NULL kisi id ke barabar nahi, isliye boss ka naam NULL hai. Rahul ki boss_id 1 hai, jo Asha hai. Neha ki boss_id bhi 1 hai, jo Asha hai. Kabir ki boss_id 2 hai, jo Rahul hai. `ORDER BY e.id` Asha, Rahul, Neha, Kabir rakhta hai.

Inner self join Asha ko gira deta, kyunki uska boss NULL hai aur match nahi banta. Tree ka top tab result se gayab ho jaata hai. Sawal "har employee, chahe boss na ho" left self join hai.

```sql
CREATE TABLE emp (id INT PRIMARY KEY, name TEXT NOT NULL, boss_id INT);
INSERT INTO emp VALUES (1,'Asha',NULL),(2,'Rahul',1),(3,'Neha',1),(4,'Kabir',2);
SELECT e.name AS emp, b.name AS boss FROM emp e LEFT JOIN emp b ON e.boss_id = b.id ORDER BY e.id;
```

**Expected output**

```output
emp|boss
Asha|NULL
Rahul|Asha
Neha|Asha
Kabir|Rahul
```

### 4.2 CROSS JOIN and the comma

`CROSS JOIN` har left row ko har right row ke saath jodta hai. Teen users aur teen orders hain. `3 * 3 = 9`. Koi `ON` nahi hai. 9 ka matlab 9 asli orders nahi hai. Matlab har combination hai, jaise Rahul ke saath Dosa aur Asha ke saath Idli. Upar wale script ka aakhri result `pairs` 9 yahi hai.

Comma join purana spell hai. `FROM usr, ord` bina `WHERE` ke cross join hai. Is sample pe ginnti phir 9 hai. `WHERE u.id = o.uid` jod do to woh inner jaisa ho jaata hai: sirf Asha ki do rows, order 12 bahar. Query chup chap chalti hai. Bhool se `WHERE` chhoot jaaye to rows guna ho jaati hain, aur error nahi aata. Isliye `INNER JOIN ... ON` likho. Match table ke naam ke paas dikhe. Comma se match door chhip jaata hai.

```sql
CREATE TABLE usr (id INT PRIMARY KEY, name TEXT NOT NULL);
CREATE TABLE ord (id INT PRIMARY KEY, uid INT, item TEXT NOT NULL);
INSERT INTO usr VALUES (1,'Asha'),(2,'Rahul'),(3,'Neha');
INSERT INTO ord VALUES (10,1,'Dosa'),(11,1,'Chai'),(12,4,'Idli');
SELECT COUNT(*) AS pairs FROM usr, ord;
SELECT u.name, o.id FROM usr u, ord o WHERE u.id = o.uid ORDER BY o.id;
```

**Expected output**

```output
pairs
9

name|id
Asha|10
Asha|11
```

Cross tabhi likho jab har combination sawal ho, jaise har city ke saath har month. Jab match chahiye aur condition gir gayi, wahi 9 ek bug hai.

## 5. Row multiplication

:::company
name: Swiggy
hi: Swiggy yeh khule mein karta hai: customer khana order karta hai, restaurant accept karta hai, aur delivery partner wahi order le jaata hai. Diagram yahi dikhata hai: ek sku ko kai sizes se jod kar teen rows bana de.
en: Swiggy joins one sku to many sizes and turn one row into three. In public, a customer places a food order, the restaurant accepts it, and a delivery partner carries that order.
:::

:::steps
title: One parent, many children
subtitle: Jaise Swiggy ek sku ko teen sizes se guna kare
nodes: id 1 | id 2 | count 3
captions: three children | no match | not 1
pill: warn | fan-out
step: 2. Inner | id 2 gayab hai, koi child nahi | focus: 1
step: 2. COUNT star | Teen child rows, parent ek nahi | focus: 1
step: 3. LEFT count | Pad 1 dikhata hai, COUNT child id 0 dikhata hai | focus: 2
step: 1. id 1 | "One parent, many children" mein id 1 pehla stop hai, id 2 se pehle. Neeche likha "three children" batata hai ki is stop pe kya dekhna hai: id 1 ka matlab yahan three children hai. | focus: 0
:::

### 5.1 The inner count is 3

:::steps
title: The inner count is 3
subtitle: Jaise The inner count is 3 ko chhote example se trace karo
nodes: a | b | aid | JOIN
captions: shuru | check | result | edge
pill: ok | trace
step: 1. a | Table mein id 1 aur id 2 hain. | focus: 0
step: 2. b | Table mein teen rows hain, teeno ka 1 hai. | focus: 1
step: 3. aid | Id 1 teen baar match hota hai. | focus: 2
step: 4. JOIN | Id 2 zero baar match hota hai, isliye inner use gira deta hai. | focus: 3
:::

Table `a` mein id 1 aur id 2 hain. Table `b` mein teen rows hain, teeno ka `aid` 1 hai. Id 2 ka koi child nahi.

`JOIN` yahan inner hai. Id 1 teen baar match hota hai. Id 2 zero baar match hota hai, isliye inner use gira deta hai. Result mein id 2 hai hi nahi. `COUNT(*)` join ke baad chalta hai. Woh parent ko ek baar nahi gin raha. Woh child rows gin raha hai. Id 1 ka `n` 3 hai. Agar sawal "parent kitne hain" hota, bina join ke id 1 ek hota. Join ne use teen baar dohra diya. Counting after the join 3 hai, 1 nahi.

Agar parent pe amount hota aur aap `SUM` us amount ka join ke baad lete, to wahi amount teen baar judta. Is ka naam fan-out hai. Pehle child side ko alag se aggregate karo, phir parent se jodo. Woh shape subquery chapter ka hai. Yahan script count dikhata hai, taaki repeat aankhon ke saamne ho. `n` 3 hai to parent column ka baad ka `SUM` bhi teen guna ho sakta hai.

```sql
CREATE TABLE a (id INT PRIMARY KEY);
CREATE TABLE b (id INT PRIMARY KEY, aid INT);
INSERT INTO a VALUES (1),(2);
INSERT INTO b VALUES (10,1),(11,1),(12,1);
SELECT a.id, COUNT(*) AS n FROM a JOIN b ON a.id = b.aid GROUP BY a.id ORDER BY a.id;
```

**Expected output**

```output
id|n
1|3
```

### 5.2 COUNT star on a left join counts the pad

:::steps
title: COUNT star on a left join counts the pad
subtitle: Jaise COUNT star on a left join counts the pad ko chhote example se trace karo
nodes: LEFT JOIN | COUNT(*) | star_n | COUNT(b.id)
captions: shuru | check | result | edge
pill: ok | trace
step: 1. LEFT JOIN | id 2 ko pad ke saath wapas laata hai. | focus: 0
step: 2. COUNT(*) | us pad ko ek row maanta hai, isliye id 2 ka 1 hai. | focus: 1
step: 3. star_n | Yeh teen children nahi hai, aur zero children bhi nahi hai. | focus: 2
step: 4. COUNT(b.id) | NULL id ko chhodta hai, isliye id 2 ka 0 hai. | focus: 3
:::

`LEFT JOIN` id 2 ko pad ke saath wapas laata hai. `COUNT(*)` us pad ko ek row maanta hai, isliye id 2 ka `star_n` 1 hai. Yeh teen children nahi hai, aur zero children bhi nahi hai. Yeh pad hai. `COUNT(b.id)` NULL id ko chhodta hai, isliye id 2 ka `child_n` 0 hai. Id 1 ke teen real child ids hain, isliye dono counts 3 hain.

[Aggregation & GROUP BY](../aggregation-groupby/) yaad dilati hai: `COUNT(*)` rows ginnta hai, `COUNT(column)` NULL chhodta hai. Join ke baad wahi farak pad aur asli child mein hai. Inner script id 2 ko gayab rakhta hai aur id 1 ko 3 dikhata hai. Left script id 2 ko dikhata hai, aur aapko batata hai ki kaun sa count pad hai.

```sql
CREATE TABLE a (id INT PRIMARY KEY);
CREATE TABLE b (id INT PRIMARY KEY, aid INT);
INSERT INTO a VALUES (1),(2);
INSERT INTO b VALUES (10,1),(11,1),(12,1);
SELECT a.id, COUNT(*) AS star_n, COUNT(b.id) AS child_n FROM a LEFT JOIN b ON a.id = b.aid GROUP BY a.id ORDER BY a.id;
```

**Expected output**

```output
id|star_n|child_n
1|3|3
2|1|0
```

> Yaad rakho: inner sirf match rakhta hai. Left unmatched left row ko NULL pad deta hai. `WHERE` us pad ko kaat kar left ko inner bana deta hai. Full outer NULL naam ko SQLite pehle sort karta hai. One-to-many `COUNT(*)` children ginnta hai.

## Summary

- **1. INNER JOIN.** Inner ka matlab hai dono taraf maujood hon.
- **2. LEFT JOIN and the WHERE trap.** `LEFT JOIN` left table ki har row rakhta hai.
- **3. RIGHT JOIN and FULL OUTER JOIN.** `RIGHT JOIN` right table ki har row rakhta hai.
- **4. Self join, CROSS JOIN, and the old comma.** Self join ka matlab hai ek hi table ko ek query mein do baar use karna.
- **5. Row multiplication.** Table `b` mein teen rows hain, teeno ka `aid` 1 hai.
- inner sirf match rakhta hai. Left unmatched left row ko NULL pad deta hai. `WHERE` us pad ko kaat kar left ko inner bana deta hai. Full outer NULL naam ko SQLite pehle sort karta hai. One-to-many `COUNT(*)` children ginnta hai.
## Practice Questions

1. Inner result mein Asha do baar kyun hai? Rahul, Neha, aur order 12 kyun gayab hain?

:::answer
**Jawab:** Inner result mein Asha do baar hai, order `10` aur `11` ke saath. Rahul aur Neha gayab hain kyunki unka koi order nahi. Order `12` gayab hai kyunki uid `4` kisi user se nahi milta.

1. Inner join sirf un pairs ko rakhta hai jahan `u.id = o.uid` true ho. Join ka matlab hai do tables ki rows ko condition pe jodna.
2. Asha ki id `1` hai. Order `10` Dosa aur order `11` Chai dono uid `1` pe hain. Ek user, do orders, isliye Asha ki do lines hain.
3. Rahul id `2` aur Neha id `3` ke liye koi order nahi. Unke paas pair nahi banta, isliye inner join unhe chhod deta hai.
4. Order `12` ki uid `4` hai. User table mein id `4` nahi. Bina user ke pair nahi, isliye Idli is result mein nahi.

```sql
CREATE TABLE usr (id INT PRIMARY KEY, name TEXT NOT NULL);
CREATE TABLE ord (id INT PRIMARY KEY, uid INT, item TEXT NOT NULL);
INSERT INTO usr VALUES (1, 'Asha'), (2, 'Rahul'), (3, 'Neha');
INSERT INTO ord VALUES (10, 1, 'Dosa'), (11, 1, 'Chai'), (12, 4, 'Idli');
SELECT u.name, o.id, o.item
FROM usr u
INNER JOIN ord o ON u.id = o.uid
ORDER BY o.id;
```

**Expected output**

```output
name|id|item
Asha|10|Dosa
Asha|11|Chai
```

**Edges:** Khali `ord` pe inner join sirf header deta hai, chahe users hon. Dono tables khali hon to bhi sirf header. NULL uid kisi id se true match nahi karta, kyunki `NULL = 1` unknown hai. Do orders ek hi user pe hon to user do baar aata hai. Yeh duplicate key nahi, do alag order rows hain. Primary key `id` hai. Primary key woh column hai jo row ko pehchanta hai.
:::

2. Left join Rahul aur Neha ko kis value ke saath rakhta hai? Order 12 us result mein kyun nahi hai?

:::answer
**Jawab:** Left join Rahul aur Neha ko order id NULL ke saath rakhta hai. Order `12` is result mein nahi hai, kyunki left join daayein table ki beqayda row ko chhod deta hai.

1. Left join baayein table ki har row rakhta hai. Join ka matlab hai rows ko condition pe jodna. Match na ho to daayein side NULL se bharti hai. NULL ka matlab hai wahan koi order nahi.
2. Asha ke do match hain, `10` aur `11`. Rahul aur Neha ka match nahi, isliye unki lines `Rahul|NULL` aur `Neha|NULL` hain.
3. Order `12` user `4` maangta hai. User table mein `4` nahi. Left side `usr` hai, isliye beqayda order result mein nahi aata.
4. `ORDER BY u.name, o.id` naam se lagata hai. NULL id Asha ki real ids ke saath nahi judti, kyunki Asha ki lines alag hain.

```sql
CREATE TABLE usr (id INT PRIMARY KEY, name TEXT NOT NULL);
CREATE TABLE ord (id INT PRIMARY KEY, uid INT, item TEXT NOT NULL);
INSERT INTO usr VALUES (1, 'Asha'), (2, 'Rahul'), (3, 'Neha');
INSERT INTO ord VALUES (10, 1, 'Dosa'), (11, 1, 'Chai'), (12, 4, 'Idli');
SELECT u.name, o.id
FROM usr u
LEFT JOIN ord o ON u.id = o.uid
ORDER BY u.name, o.id;
```

**Expected output**

```output
name|id
Asha|10
Asha|11
Neha|NULL
Rahul|NULL
```

**Edges:** Khali user table sirf header deti hai. Khali order table har user ko NULL order ke saath rakhti hai. Inner join in NULL lines ko hata deta hai. Right side ki extra row tab aati hai jab join ki direction order se user ki taraf ho, left ki taraf nahi.
:::

3. `WHERE o.id IS NOT NULL` left join ke baad kya mita deta hai? `ON` mein `item = 'Dosa'` Neha ko kyun rakhta hai?

:::answer
**Jawab:** `WHERE o.id IS NOT NULL` left join ke baad Rahul aur Neha ki NULL lines mita deta hai. Sirf Asha ke order `10` aur `11` rehte hain. `ON` mein `item = 'Dosa'` Neha ko rakhta hai, kyunki filter match chunta hai, user ko nahi giraata.

1. Pehli query left join ke baad `WHERE o.id IS NOT NULL` lagati hai. NULL ka matlab hai match nahi mila. `IS NOT NULL` un bhari hui lines ko hata deta hai. Bacha hua result inner join jaisa hai.
2. Asha ki dono orders ki id maujood hai, isliye `10` aur `11` rehte hain. Rahul aur Neha ki id NULL thi, isliye woh gayab hain.
3. Doosri query ki condition `ON` mein hai: user match kare aur item Dosa ho. Neha ka koi Dosa nahi, lekin left join us user ko chhodta nahi. Line `Neha|NULL` rehti hai.
4. `ON` yeh batata hai kaun sa order judna chahiye. `WHERE` judne ke baad poori line ko test karta hai. `WHERE o.item = 'Dosa'` NULL item ko unknown maanta hai aur Neha ko gira deta.

```sql
CREATE TABLE usr (id INT PRIMARY KEY, name TEXT NOT NULL);
CREATE TABLE ord (id INT PRIMARY KEY, uid INT, item TEXT NOT NULL);
INSERT INTO usr VALUES (1, 'Asha'), (2, 'Rahul'), (3, 'Neha');
INSERT INTO ord VALUES (10, 1, 'Dosa'), (11, 1, 'Chai'), (12, 4, 'Idli');
SELECT u.name, o.id
FROM usr u
LEFT JOIN ord o ON u.id = o.uid
WHERE o.id IS NOT NULL
ORDER BY u.name, o.id;
SELECT u.name, o.id
FROM usr u
LEFT JOIN ord o ON u.id = o.uid AND o.item = 'Dosa'
ORDER BY u.name, o.id;
```

**Expected output**

```output
name|id
Asha|10
Asha|11

name|id
Asha|10
Neha|NULL
Rahul|NULL
```

**Edges:** Khali order table pe pehli query sirf header deti hai, kyunki har id NULL hogi. Doosri query har user ko NULL ke saath rakhti hai. Asha ki Chai `ON` wale Dosa filter mein nahi aati, Dosa wali line rehti hai. Order `12` dono results se bahar hai, kyunki uid `4` kisi user se nahi milta.
:::

4. Is sample mein right join left join jaisa kyun hai? Full outer ki pehli line `NULL|12` kyun hai?

:::answer
**Jawab:** Is sample mein right join left join jaisa hai, kyunki `ord RIGHT JOIN usr` har user ko rakhta hai aur beqayda order ko nahi. Full outer ki pehli data line `NULL|12` hai, kyunki order `12` ka koi user nahi aur NULL naam sort mein pehle aata hai.

1. Right join daayein table ki har row rakhta hai. Yahan daayein table `usr` hai. Yeh wahi users hain jo `usr LEFT JOIN ord` rakhta. Is data pe lines same hain: Asha `10`, Asha `11`, Neha NULL, Rahul NULL.
2. Order `12` right join mein bhi nahi hai. Daayein side users hai, beqayda order us side pe nahi.
3. Full outer join dono taraf ki beqayda rows rakhta hai. Order `12` ka naam NULL hai. NULL ka matlab hai user nahi mila.
4. `ORDER BY u.name` SQLite mein NULL ko chhota maanta hai, isliye `NULL|12` pehli data line hai. Uske baad Asha, Neha, aur Rahul.

```sql
CREATE TABLE usr (id INT PRIMARY KEY, name TEXT NOT NULL);
CREATE TABLE ord (id INT PRIMARY KEY, uid INT, item TEXT NOT NULL);
INSERT INTO usr VALUES (1, 'Asha'), (2, 'Rahul'), (3, 'Neha');
INSERT INTO ord VALUES (10, 1, 'Dosa'), (11, 1, 'Chai'), (12, 4, 'Idli');
SELECT u.name, o.id
FROM usr u
LEFT JOIN ord o ON u.id = o.uid
ORDER BY u.name, o.id;
SELECT u.name, o.id
FROM ord o
RIGHT JOIN usr u ON u.id = o.uid
ORDER BY u.name, o.id;
SELECT u.name, o.id
FROM usr u
FULL OUTER JOIN ord o ON u.id = o.uid
ORDER BY u.name, o.id;
```

**Expected output**

```output
name|id
Asha|10
Asha|11
Neha|NULL
Rahul|NULL

name|id
Asha|10
Asha|11
Neha|NULL
Rahul|NULL

name|id
NULL|12
Asha|10
Asha|11
Neha|NULL
Rahul|NULL
```

**Edges:** Khali user table pe full outer sirf order `12` jaisi rows rakhta, naam NULL ke saath. Dono tables khali hon to sirf header. Right aur left tab alag dikhte hain jab daayein table mein aisi row ho jo baayein se match na kare. Is sample mein aisi user row nahi, aisi order row hai, isliye direction matter karti hai.
:::

5. Self join mein Asha ka boss NULL kyun hai? Kabir ka boss Rahul kyun hai?

:::answer
**Jawab:** Asha ka boss NULL hai, kyunki `boss_id` NULL hai. Kabir ka boss Rahul hai, kyunki Kabir ka `boss_id` `2` hai aur id `2` Rahul hai.

1. Self join ka matlab hai table ka apne aap se join. Join rows ko condition pe jodata hai. Yahan `e` employee hai aur `b` boss hai, dono `emp` hi hain.
2. Left join har employee rakhta hai. Asha ki `boss_id` NULL hai. NULL kisi id se true match nahi karta, isliye boss ka naam NULL hai.
3. Rahul aur Neha ka `boss_id` `1` hai. Id `1` Asha hai, isliye unka boss Asha hai.
4. Kabir ka `boss_id` `2` hai. Id `2` Rahul hai, isliye boss Rahul hai. Chain Asha, phir Rahul, phir Kabir hai.

```sql
CREATE TABLE emp (
  id INT PRIMARY KEY,
  name TEXT NOT NULL,
  boss_id INT
);
INSERT INTO emp VALUES (1, 'Asha', NULL), (2, 'Rahul', 1), (3, 'Neha', 1), (4, 'Kabir', 2);
SELECT e.name AS emp, b.name AS boss
FROM emp e
LEFT JOIN emp b ON e.boss_id = b.id
ORDER BY e.id;
```

**Expected output**

```output
emp|boss
Asha|NULL
Rahul|Asha
Neha|Asha
Kabir|Rahul
```

**Edges:** Khali table sirf header deti hai. `boss_id` `9` ho aur id `9` na ho to boss NULL dikhta hai, jaise koi boss hi na ho. Inner join Asha ko gira deta hai, kyunki NULL match nahi. Aapka boss aap hi ho to naam dono columns mein wahi aata hai. Cycle, Asha ka boss Kabir aur Kabir ka boss Asha, is query ko loop mein nahi daalti. Yeh sirf seedhi lines hain.
:::

6. `CROSS JOIN` 9 kyun hai? Comma `FROM usr, ord` bina `WHERE` ke wahi 9 kyun hai?

:::answer
**Jawab:** `CROSS JOIN` `9` hai, kyunki `3` users aur `3` orders ki har jodi banti hai. Comma `FROM usr, ord` bina `WHERE` ke wahi `9` hai, kyunki woh bhi cartesian product hai.

1. Cross join har baayein row ko har daayein row se jodta hai. Join yahan condition nahi maangta. `3 * 3 = 9`.
2. Purana comma syntax `FROM usr, ord` bhi har row ko har row se jodta hai, jab tak `WHERE` na kahe. Doosri ginnti bhi `9` hai.
3. Teesri query `WHERE u.id = o.uid` lagati hai. Ab sirf asli pairs rehte hain: Asha `10` aur Asha `11`. Rahul, Neha, aur order `12` girte hain.
4. Bina `WHERE` ka comma aksar bhool hoti hai. Cross join wahi hisaab khul kar likhta hai.

```sql
CREATE TABLE usr (id INT PRIMARY KEY, name TEXT NOT NULL);
CREATE TABLE ord (id INT PRIMARY KEY, uid INT, item TEXT NOT NULL);
INSERT INTO usr VALUES (1, 'Asha'), (2, 'Rahul'), (3, 'Neha');
INSERT INTO ord VALUES (10, 1, 'Dosa'), (11, 1, 'Chai'), (12, 4, 'Idli');
SELECT COUNT(*) AS cross_n FROM usr CROSS JOIN ord;
SELECT COUNT(*) AS comma_n FROM usr, ord;
SELECT u.name, o.id FROM usr u, ord o WHERE u.id = o.uid ORDER BY o.id;
```

**Expected output**

```output
cross_n
9

comma_n
9

name|id
Asha|10
Asha|11
```

**Edges:** Ek table khali ho to product `0` hai. Ek hi row ho to product doosri table ki ginnti ke barabar hai. `WHERE` jo kisi row pe true na ho, comma join ko sirf header tak le aata hai. Do columns same naam ke hon to `id` ambiguous error deta hai, isliye `u.id` aur `o.id` likhe gaye.
:::

7. Inner count mein id 2 kyun gayab hai aur id 1 ka `n` 3 kyun hai? Left pe `COUNT(*)` id 2 ko 1 kyun dikhata hai jab `COUNT(b.id)` 0 hai?

:::answer
**Jawab:** Inner count mein id `2` gayab hai aur id `1` ka `n` `3` hai. Left pe id `2` ka `COUNT(*)` `1` hai, kyunki NULL-padded row ginnti mein aa jaati hai, jabki `COUNT(b.id)` `0` hai.

1. Table `a` mein id `1` aur `2` hain. Table `b` ki teen rows aid `1` pe hain. Id `2` ka koi child nahi.
2. Inner join sirf match rakhta hai. Id `2` ka pair nahi, isliye woh group hi nahi banta. Id `1` ki teen children hain, isliye `n` `3` hai.
3. Left join id `2` ko rakhta hai aur `b` ki side NULL se bharta hai. `COUNT(*)` us padded row ko ek row maanta hai, isliye `star_n` `1` hai.
4. `COUNT(b.id)` NULL ko chhodta hai. NULL ka matlab hai child nahi. Id `2` ka `child_n` `0` hai. Id `1` pe teen real ids hain, isliye `child_n` `3` hai. Bachche ginne hon to `COUNT(*)` left join pe jhooth bol sakta hai.

```sql
CREATE TABLE a (id INT PRIMARY KEY);
CREATE TABLE b (id INT PRIMARY KEY, aid INT);
INSERT INTO a VALUES (1), (2);
INSERT INTO b VALUES (10, 1), (11, 1), (12, 1);
SELECT a.id, COUNT(*) AS n
FROM a
JOIN b ON a.id = b.aid
GROUP BY a.id
ORDER BY a.id;
SELECT a.id, COUNT(*) AS star_n, COUNT(b.id) AS child_n
FROM a
LEFT JOIN b ON a.id = b.aid
GROUP BY a.id
ORDER BY a.id;
```

**Expected output**

```output
id|n
1|3

id|star_n|child_n
1|3|3
2|1|0
```

**Edges:** Khali `b` pe inner query sirf header deti hai. Left query har parent ko `star_n` `1` aur `child_n` `0` deti hai. Khali `a` dono queries pe sirf header deti hai. `b.id` NULL na ho aur koi row na ho, to left pad phir bhi ek NULL row banata hai. `COUNT(b.aid)` bhi `0` hota agar aid NULL ho.
:::

## Assignment

`JoinStory.java` likho. Users Asha, Neha, Rahul socho. Orders 10 aur 11 sirf Asha ke hain. Pehle `inner` print karo, phir `Asha` do baar, kyunki do matching orders hain. Phir `left` print karo, phir `Asha|10`, `Asha|11`, `Neha|NULL`, `Rahul|NULL`. Public class ka naam file jaisa rakho. Yeh arrays aur prints hain. Yeh database engine nahi hai. SQL wala left result khud chala ke NULL pads mila lo.

```text
inner
Asha
Asha
left
Asha|10
Asha|11
Neha|NULL
Rahul|NULL
```

## Q&A

:::qa
INNER JOIN unmatched rows ko kyun giraata hai?
---
Inner ka matlab hai dono taraf match. Asha id 1 order 10 aur 11 se milti hai, isliye woh do baar aati hai. Rahul aur Neha ka koi order nahi, isliye woh girte hain. Order 12 ka uid 4 kisi user se nahi milta, isliye woh order bhi girta hai.

NULL key bhi match nahi karti, kyunki `ON` mein comparison unknown hota hai. Sawal "har user" ho to inner galat tool hai. Us sawal ka tool left join hai.
:::

:::qa
WHERE left join ko inner kaise bana deta hai?
---
Left join unmatched user ko NULL pad deta hai. `WHERE o.id IS NOT NULL` us pad ko false maanta hai, kyunki id NULL hai. Rahul aur Neha kat jaate hain. Bachi hui rows wahi hain jo inner mein thi. Left likhne ka faayda mit jaata hai.

Item ka test `ON` mein ho to woh match ko limit karta hai, user ko nahi mitaata. `ON` mein Dosa Asha ko 10 deta hai aur Neha aur Rahul ko NULL ke saath rakhta hai. Wahi test `WHERE` mein sirf Asha|10 chhodta hai.
:::

:::qa
FULL OUTER mein NULL naam pehle kyun aata hai?
---
Full outer order 12 ko rakhta hai, kyunki uid 4 ka koi user nahi. Us row ka naam NULL hai. `ORDER BY u.name` SQLite mein NULL ko sabse chhota maanta hai, isliye `NULL|12` pehli line hai. Phir Asha, Neha, Rahul aate hain.

Yeh blank string nahi hai aur crash bhi nahi hai. Ant mein NULL chahiye ho to `NULLS LAST` likho, jo filtering chapter dikhati hai. Bina uske default pe bharosa mat karo.
:::

:::qa
Self join do tables kyun nahi hai?
---
Self join ek table hai, do aliases ke saath. `e` employee hai aur `b` boss hai. `e.boss_id = b.id` boss ka naam nikalta hai. Rahul aur Neha ka boss Asha hai. Kabir ka boss Rahul hai. Asha ki boss_id NULL hai, isliye left join uska boss NULL rakhta hai.

Bina alias ke dono roles ka naam `emp` ho jaata hai, aur query bol nahi paati kaun si copy boss hai. Inner self join Asha ko gira deta, kyunki NULL match nahi karta.
:::

:::qa
Comma join extra rows kyun bana deta hai?
---
`FROM usr, ord` purana cross join hai. Teen users aur teen orders milkar 9 pairs hain, bina kisi match ke. `WHERE u.id = o.uid` jod do to sirf Asha ki do rows rehti hain. `WHERE` bhool jao to query error nahi deti. Woh 9 rows de deti hai.

`INNER JOIN ... ON` match ko tables ke paas likhta hai. Comma match ko door chhipa deta hai. Cross tabhi likho jab har combination sach mein sawal ho.
:::

:::qa
Join ke baad COUNT 3 kyun hai jab parent ek hai?
---
Id 1 ke teen children hain. Inner join teen rows banata hai. `COUNT(*)` un teen rows ko ginnta hai, parent ki ek ginnti nahi. Id 2 ka koi child nahi, isliye inner use gayab kar deta hai. Printed `n` 3 hai.

Left join id 2 ko ek pad deta hai. `COUNT(*)` us pad ko 1 ginnta hai. `COUNT(b.id)` NULL ko chhod kar 0 ginnta hai. Parent amount ka `SUM` join ke baad teen guna ho sakta hai. Pehle aggregate karo, phir jodo.
:::

:::qa
RIGHT JOIN is sample mein LEFT jaisa kyun hai?
---
Right join right table ki har row rakhta hai. Script mein right table `usr` hai. Saare users rehte hain, aur order 12 girta hai kyunki uska user nahi. Wahi rows left join deta hai, jismein left table users hai.

Mirror yahi hai. Preserved side keyword ke baad wali table hai right mein, aur keyword se pehle wali table left mein. Teams aksar sirf left likhti hain taaki padhne wala ek hi direction dekhe.
:::
