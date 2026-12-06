---
title: Indexes
slug: indexes
section: sql
description: B-tree, CREATE INDEX, leftmost prefix, aur kab EXPLAIN scan dikhata hai.
tags: [sql, index, explain, like, btree]
---

## Introduction

`SELECT` bina index ke table ki har row padh sakta hai. Index ek extra sorted list hai jo engine ko seedha us hisse pe le jaati hai jahan value mil sakti hai. B-tree us list ka sadha andaaz hai, ek theorem nahi. Road ke kinare wala board socho: shehar letter ke hisaab se lage hain, aur aap har ghar nahi ginte.

Is chapter mein paanch sawal hain. Board B-tree ko kaise batata hai, aur primary key pehle se index kyun hai? Composite index ka left column akela search kyun karta hai, aur score akela scan kyun rehta hai? Function, leading wildcard, aur SQLite ka default `LIKE` index ko kab chhodte hain? Kam selectivity aur likhne ki keemat kya hai? N+1 drawing ek lookup aur bahut saari queries ko alag kyun dikhati hai?

Scripts SQLite pe chalti hain. `EXPLAIN QUERY PLAN` ka detail runner `plan` heading ke neeche likhta hai. Id, score, aur phone jaisi values lesson numbers hain. [Filtering & Sorting](../filtering-sorting/) ne `LIKE` dikhaya tha. Plan gehra [Query Optimization](../query-optimization/) mein hai. Java se query bhejna [JDBC](../jdbc/) mein hai. Primary key [Keys & Constraints](../keys-constraints/) mein pehle se ek rule hai. Yahan woh rule ek index bhi hai.

## 1. A sorted roadside index

:::company
name: Google Maps
hi: Google Maps yeh khule mein karta hai: koi jagah search karta hai aur map route dikhata hai. Diagram yahi dikhata hai: station ke naam ko sorted board pe dhoondh hai, poori list padhe bina.
en: Google Maps looks up a station name on a sorted board without reading every line. In public, a person searches a place and the map draws a route.
:::

:::steps
title: Jump by the first letter
subtitle: Jaise Google Maps board pe station ka pehla letter khole
nodes: Board | Letter | Row
captions: sorted | jump | seat
pill: ok | search
step: 1. Board | Shehar letter se lage hain, ghar ghar nahi | focus: 0
step: 2. Letter | A se shuru naam ek saath hain | focus: 1
step: 3. Row | Pointer seedha us row pe jaata hai | focus: 2
:::

### 1.1 The board, not a theorem

:::steps
title: The board, not a theorem
subtitle: Jaise The board, not a theorem ko chhote example se trace karo
nodes: SEARCH | SCAN | EXPLAIN | The
captions: shuru | check | result | edge
pill: ok | trace
step: 1. SEARCH | B-tree (balanced tree) ka naam darawna lagta hai. | focus: 0
step: 2. SCAN | Is chapter mein iska matlab ek hi hai. | focus: 1
step: 3. EXPLAIN | Bada board sorted keys rakhta hai. | focus: 2
step: 4. The | Har key agle chhote board ki taraf point karti hai, ya seedha table ki row ki taraf. | focus: 3
:::

B-tree (balanced tree) ka naam darawna lagta hai. Is chapter mein iska matlab ek hi hai. Bada board sorted keys rakhta hai. Har key agle chhote board ki taraf point karti hai, ya seedha table ki row ki taraf. Aap beech ke hisse pe kudte ho. Aap pehli row se aakhri row tak nahi chalte. Engine isi idea ko pages mein rakhti hai. Page ka matlab yahan disk ka ek tukda hai, theorem ka page nahi. Yeh proof nahi hai. Yeh rasta hai.

`SEARCH` ka matlab hai planner ne index se jump kiya. `SCAN` ka matlab hai planner table (ya poori list) padh raha hai. Dono shabd is chapter ke plans mein aate hain. Chhoti table pe bhi yeh shabd dikhte hain. Tez ya dheema yahan clock se nahi maapa jaata. `EXPLAIN` plan dikhata hai, time nahi.

### 1.2 CREATE INDEX and the primary key

`CREATE INDEX idx_name ON t(name)` naam ki extra sorted list banata hai. Table jaisi thi waisi rehti hai. Index doosri cheez hai. `CREATE UNIQUE INDEX` doosri row ko same key pe rokta hai. Is chapter ke script mein `idx_name` unique nahi hai. Do logon ka naam mil sakta hai. Unique hone ka kaam `id` karta hai.

`id INT PRIMARY KEY` likhte hi id pe ek unique index ban jaata hai. Primary key sirf ek rule nahi hai. Woh index bhi hai. Isliye id ke liye doosra `CREATE INDEX` likhne ki zaroorat nahi. Is chapter ki queries id pe filter nahi karti, isliye jo plans neeche aate hain woh `idx_city_score` aur `idx_name` dikhate hain, primary key wala index nahi. Key ka rule [Keys & Constraints](../keys-constraints/) mein hai. Yahan yaad yeh hai ki key bina alag `CREATE INDEX` ke bhi dhoondhne ka rasta deti hai.

## 2. Composite index and the leftmost prefix

:::company
name: Zomato
hi: Zomato yeh khule mein karta hai: diner restaurant se order karta hai aur delivery partner wahi order laata hai. Diagram yahi dikhata hai: city aur score dono se ek row dhoondh hai, jab index left se city se shuru ho.
en: Zomato looks up a row by city and score when the index starts with city on the left. In public, a diner orders from a restaurant and a delivery partner brings that order.
:::

:::steps
title: Left column opens the board
subtitle: Jaise Zomato pehle city khole, phir score
nodes: city | score | row
captions: left | inside | found
pill: ok | prefix
step: 1. City akeli | Delhi ki saari rows ek saath hain | focus: 0
step: 2. City aur score | Delhi ke andar 90 milta hai | focus: 1
step: 3. Score akela | Left column nahi, isliye scan | focus: 2
:::

### 2.1 What the left column can open

![Left column index se kai round trips kam](../../../assets/linkedin/n-plus-one-indexing.png)


Composite index ka matlab hai ek se zyada columns ek saath, ek order mein. `CREATE INDEX idx_city_score ON t(city, score)` pehle city se sort karta hai, aur ek city ke andar score se. Leftmost prefix ka matlab hai left se jitna hissa lagatar use ho sake. City akeli left hissa hai. City ke saath score bhi poora prefix hai. Score akela left hissa nahi hai, kyunki score board ka pehla column nahi hai.

Isliye `WHERE city = 'Delhi'` search hai. `WHERE city = 'Delhi' AND score = 90` bhi search hai. `WHERE score = 90` scan hai. Score 90 har city ke andar kahin bhi ho sakta hai. Board city se khulta hai, score se nahi. Agar index `(score, city)` hota, to ulta hota. Humne woh index nahi banaya. Plan neeche wahi dikhata hai jo banaya hai.

### 2.2 Six plans, one table

Table `t` mein do lesson rows hain. Asha Delhi mein score 90. Rahul Pune mein score 70. `PRAGMA case_sensitive_like = ON` is script mein like ko case-sensitive banata hai. Uske bina wala plan agle section mein hai. Yahan chhe plans ek saath hain.

```sql
CREATE TABLE t (id INT PRIMARY KEY, city TEXT, name TEXT, score INT);
INSERT INTO t VALUES (1,'Delhi','Asha',90),(2,'Pune','Rahul',70);
CREATE INDEX idx_city_score ON t(city, score);
CREATE INDEX idx_name ON t(name);
PRAGMA case_sensitive_like = ON;
EXPLAIN QUERY PLAN SELECT * FROM t WHERE city = 'Delhi';
EXPLAIN QUERY PLAN SELECT * FROM t WHERE city = 'Delhi' AND score = 90;
EXPLAIN QUERY PLAN SELECT * FROM t WHERE score = 90;
EXPLAIN QUERY PLAN SELECT * FROM t WHERE name LIKE 'A%';
EXPLAIN QUERY PLAN SELECT * FROM t WHERE name LIKE '%ha';
EXPLAIN QUERY PLAN SELECT * FROM t WHERE UPPER(name) = 'ASHA';
```

**Expected output**

```output
plan
SEARCH t USING INDEX idx_city_score (city=?)

plan
SEARCH t USING INDEX idx_city_score (city=? AND score=?)

plan
SCAN t

plan
SEARCH t USING INDEX idx_name (name>? AND name<?)

plan
SCAN t

plan
SCAN t
```

Pehla plan `SEARCH t USING INDEX idx_city_score (city=?)` hai. City akeli kaafi hai. Doosra plan `city=? AND score=?` hai. Dono columns left se lage hain, isliye dono search mein aate hain. Teesra plan `SCAN t` hai. Score akela left column nahi hai. Chautha plan naam ke index pe search hai, kyunki `LIKE 'A%'` case-sensitive mode mein ek range ban jaata hai: `name>? AND name<?`. Paanchva `LIKE '%ha'` scan hai, kyunki shuruaat pata nahi. Chhatha `UPPER(name)` scan hai, kyunki index mein naam jaisa pada hai, function ka result nahi. Agle section in teen naam wale plans ko kholta hai.

```java IndexPlans.java run
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.Statement;

public class IndexPlans {
    static Connection open() throws Exception {
        return DriverManager.getConnection("jdbc:h2:mem:IndexPlans;DB_CLOSE_DELAY=-1", "sa", "");
    }
    static String cell(ResultSet rs, int i) throws Exception {
        String value = rs.getString(i);
        return rs.wasNull() ? "NULL" : value;
    }

    static String kind(Connection c, String sql) throws Exception {
        try (PreparedStatement ps = c.prepareStatement("EXPLAIN " + sql);
             ResultSet rs = ps.executeQuery()) {
            StringBuilder plan = new StringBuilder();
            while (rs.next()) plan.append(rs.getString(1)).append('\n');
            return plan.indexOf("tableScan") >= 0 ? "scan" : "search";
        }
    }
    public static void main(String[] args) throws Exception {
        // H2 EXPLAIN: an index comment is search, tableScan is scan
        try (Connection c = open(); Statement st = c.createStatement()) {
            st.execute("CREATE TABLE t (id INT PRIMARY KEY, city VARCHAR(20), score INT, name VARCHAR(20))");
            st.execute("CREATE INDEX idx_city_score ON t(city, score)");
            st.execute("CREATE INDEX idx_name ON t(name)");
            st.execute("INSERT INTO t VALUES (1,'Delhi',90,'Asha'),(2,'Pune',10,'Neha')");
            String[] queries = {
                "SELECT * FROM t WHERE city = 'Delhi'",
                "SELECT * FROM t WHERE city = 'Delhi' AND score = 90",
                "SELECT * FROM t WHERE score = 90",
                "SELECT * FROM t WHERE name LIKE 'A%'",
                "SELECT * FROM t WHERE name LIKE '%ha'",
                "SELECT * FROM t WHERE UPPER(name) = 'ASHA'"
            };
            for (String sql : queries) System.out.println(kind(c, sql));
        }
    }

}
```

**Expected output**

```output
search
search
scan
search
scan
scan
```

## 3. When an index is not used

:::company
name: Swiggy
hi: Swiggy yeh khule mein karta hai: customer khana order karta hai, restaurant accept karta hai, aur delivery partner wahi order le jaata hai. Diagram yahi dikhata hai: naam ke prefix se sku dhoondh hai, lekin beech ka pattern poori list maangta hai.
en: Swiggy looks up a sku by a name prefix, while a pattern in the middle asks for the whole list. In public, a customer places a food order, the restaurant accepts it, and a delivery partner carries that order.
:::

:::steps
title: Three ways to miss the board
subtitle: Jaise Swiggy prefix ko index de, aur beech ka pattern na de
nodes: A% | %ha | UPPER
captions: range | no start | function
pill: warn | scan
step: 1. Prefix | Case-sensitive A% range hai, search hota hai | focus: 0
step: 2. Leading % | Shuruaat chhupi hai, scan hota hai | focus: 1
step: 3. UPPER | Stored key function nahi hai, scan hota hai | focus: 2
:::

### 3.1 A function and a leading wildcard

:::steps
title: A function and a leading wildcard
subtitle: Jaise A function and a leading wildcard ko chhote example se trace karo
nodes: UPPER(name) = 'ASHA' | Asha | SCAN t | WHERE name = 'Asha'
captions: shuru | check | result | edge
pill: ok | trace
step: 1. UPPER(name) = 'ASHA' | Index sorted stored value pe chalta hai. | focus: 0
step: 2. Asha | column ko pehle badal kar compare karta hai. | focus: 1
step: 3. SCAN t | Planner us board se jump nahi kar sakta. | focus: 2
step: 4. WHERE name = 'Asha' | Yahi wajah kisi bhi function ki hai jo column ko pehle badal de. | focus: 3
:::

Index sorted stored value pe chalta hai. `UPPER(name) = 'ASHA'` column ko pehle badal kar compare karta hai. Board pe `Asha` pada hai, `ASHA` nahi. Planner us board se jump nahi kar sakta. Plan `SCAN t` hai. Yahi wajah kisi bhi function ki hai jo column ko pehle badal de. `WHERE name = 'Asha'` alag baat hoti, kyunki woh stored value hai. Is script mein woh query nahi hai. `UPPER` wali hai, aur woh scan hai.

`LIKE '%ha'` mein `%` shuru mein hai. Iska matlab pehle kuch bhi ho sakta hai, khali bhi, ya lamba bhi. Sorted board shuruaat se khulta hai. Shuruaat pata na ho to jump nahi banta. Plan phir `SCAN t` hai. `LIKE 'A%'` ulta hai. `A` shuruaat hai, `%` baad mein hai. Case-sensitive like on ho to engine isse range bana deti hai, isliye plan `SEARCH t USING INDEX idx_name (name>? AND name<?)` hai. Yeh range "A se shuru, agle letter se pehle" ka sadha roop hai. [Filtering & Sorting](../filtering-sorting/) ne pattern ka matlab dikhaya tha. Yahan plan dikhta hai.

### 3.2 Default LIKE still scans A%

SQLite ka default `LIKE` ASCII letters ka case ignore karta hai. `A%` aur `a%` dono Asha ko maan sakte hain. Index ka order case ko ignore nahi karta. Isliye planner `idx_name` ko chhod deta hai, chahe pattern prefix hi kyun na ho. `PRAGMA case_sensitive_like = ON` us default ko band karta hai. Pehli script mein pragma on tha, isliye `A%` search tha. Doosri script pragma nahi likhti. Table mein sirf Asha hai, index bhi hai, phir bhi plan scan hai. Yeh size ki wajah se nahi hai. Yeh default like ki wajah se hai.

```sql
CREATE TABLE t (id INT PRIMARY KEY, name TEXT);
INSERT INTO t VALUES (1,'Asha');
CREATE INDEX idx_name ON t(name);
EXPLAIN QUERY PLAN SELECT * FROM t WHERE name LIKE 'A%';
```

**Expected output**

```output
plan
SCAN t
```

Ek row pe bhi `SCAN t` likha hai. Chhoti table ko bahana mat banao ki "index to hona hi chahiye tha". Default like prefix ko bhi scan pe rakh sakta hai. Case-sensitive pragma ke baad wahi prefix search ban sakta hai. Dono plans is chapter mein hain. Dono sach hain. Setting alag hai.

```java LikePlans.java run
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.Statement;

public class LikePlans {
    static Connection open() throws Exception {
        return DriverManager.getConnection("jdbc:h2:mem:LikePlans;DB_CLOSE_DELAY=-1", "sa", "");
    }
    static String cell(ResultSet rs, int i) throws Exception {
        String value = rs.getString(i);
        return rs.wasNull() ? "NULL" : value;
    }

    static String kind(String plan) {
        int hint = plan.indexOf("/*");
        int end = plan.indexOf("*/");
        String index = hint >= 0 && end > hint ? plan.substring(hint, end) : "";
        if (plan.contains("tableScan") || !index.contains("=")) return "scan";
        return "search";
    }
    public static void main(String[] args) throws Exception {
        // LIKE 'A%' can use a range. ILIKE does not give the index a range.
        try (Connection c = open(); Statement st = c.createStatement()) {
            st.execute("CREATE TABLE t (name VARCHAR(20))");
            st.execute("CREATE INDEX idx_name ON t(name)");
            st.execute("INSERT INTO t VALUES ('Asha'),('asha')");
            for (String sql : new String[]{"SELECT * FROM t WHERE name LIKE 'A%'", "SELECT * FROM t WHERE name ILIKE 'A%'"}) {
                try (PreparedStatement ps = c.prepareStatement("EXPLAIN " + sql);
                     ResultSet rs = ps.executeQuery()) {
                    StringBuilder plan = new StringBuilder();
                    while (rs.next()) plan.append(rs.getString(1));
                    System.out.println(kind(plan.toString()));
                }
            }
        }
    }

}
```

**Expected output**

```output
search
scan
```

## 4. Selectivity and the cost of writes

:::company
name: Netflix
hi: Netflix yeh khule mein karta hai: viewer play dabata hai aur woh title stream hona shuru hota hai. Diagram yahi dikhata hai: ek status column pe index bana hai, lekin jab lagbhag har row match kare to planner index chhod hai.
en: Netflix indexes a status column, and the planner may skip that index when almost every row matches. In public, a viewer presses play and that title starts streaming.
:::

:::steps
title: A match that is almost everyone
subtitle: Jaise Netflix jab lagbhag har row same ho to board bekaar lage
nodes: many hits | planner | scan or search
captions: wide | choice | plan
pill: warn | maybe skip
step: 1. Bahut match | Index padho, phir lagbhag saari rows padho | focus: 0
step: 2. Planner | Sasti raah scan ho sakti hai | focus: 1
step: 3. Chhoti table | Hamara EXPLAIN phir bhi SEARCH keh sakta hai | focus: 2
:::

### 4.1 Almost every row is a hit

:::steps
title: Almost every row is a hit
subtitle: Jaise Almost every row is a hit ko chhote example se trace karo
nodes: SEARCH | SCAN | EXPLAIN | Almost
captions: shuru | check | result | edge
pill: ok | trace
step: 1. SEARCH | Selectivity ka matlab hai filter kitni rows chhodta hai. | focus: 0
step: 2. SCAN | Agar lagbhag har row match karti hai, to index se jump ke baad bhi aapko lagbhag poori table padhni hai. | focus: 1
step: 3. EXPLAIN | Index ki extra padhai bekaar ho sakti hai. | focus: 2
step: 4. Almost | Planner tab index ko ignore karke seedha scan chun sakta hai. | focus: 3
:::

Selectivity ka matlab hai filter kitni rows chhodta hai. Agar lagbhag har row match karti hai, to index se jump ke baad bhi aapko lagbhag poori table padhni hai. Index ki extra padhai bekaar ho sakti hai. Planner tab index ko ignore karke seedha scan chun sakta hai. Yeh "may" hai. Yeh hamesha ka wada nahi hai. Engine, statistics, aur query teeno milkar faisla karte hain.

Is chapter ki table mein do rows hain. Delhi ki query ka plan `SEARCH` hai. Score akeli query ka plan `SCAN` hai, selectivity ki wajah se nahi, left column ki wajah se. Like ka default scan bhi selectivity ki wajah se nahi hai. Chhoti table pe `EXPLAIN` index use hone par bhi `SEARCH` likh sakta hai. Is plan ko mat padho jaise planner ne index chhod diya ho. Chhoti table se "skip" ka sabak mat nikalo. Skip wala sabak badi table ka hai, jahan match itna chauda ho ki scan sasta pade. Yahan woh scene nahi chala.

### 4.2 Every write touches the index

Index padhne mein madad karta hai aur likhne mein kaam badhata hai. `INSERT` row ko table mein rakhta hai aur har index ko bhi update karta hai. `DELETE` bhi har index se key hataata hai. `UPDATE` un indexes ko chhedta hai jinmein badla hua column hai. `idx_city_score` city ya score ke badalne pe badalta hai. `idx_name` naam ke badalne pe badalta hai. Primary key ka index id ke saath rehta hai.

Isliye har column pe index mat banao. Jo query left prefix se search karti hai, uske liye index kaam aata hai. Jo query function, leading `%`, ya bahut chauda match hai, uske liye index pada reh kar bhi har likhai ko mehnga karta hai. Unused index bhi write pe cost hai. Padhai rukti nahi. [Query Optimization](../query-optimization/) isi plan ko aur queries pe kholti hai.

## 5. Many queries beside one lookup

:::company
name: IRCTC
hi: IRCTC har order ke liye alag query bhej hai. Index ek lookup mein madad karta hai, par queries ki ginti alag sawal hai. Yeh khule mein dikhta hai: passenger train book karta hai aur site us booking ka PNR dikhati hai.
en: IRCTC sends a separate query for every order. An index helps one lookup, and the count of queries is a different question. In public, a passenger books a train and the site shows that booking's PNR.
:::

:::steps
title: Fix the count, then the lookup
subtitle: Jaise IRCTC ek order pe ek extra query na bheje
nodes: 1 query | N queries | index seek
captions: parents | loop | one lookup
pill: warn | N+1
step: 1. Parents | Pehli query order ki list laati hai | focus: 0
step: 2. Loop | Har order pe ek aur query jaati hai | focus: 1
step: 3. Index | Ek lookup seek ho sakta hai, ginti alag hai | focus: 2
:::

### 5.1 What the drawing shows

Neeche wali drawing ek lesson ki drawing hai. Yeh kisi company ka private trace nahi hai. Bayein panel mein service orders ke loop mein hai. Pehle orders ki ek query hai, phir har order id pe alag `SELECT`. Drawing is kul ko 1 + N queries kehti hai. Dahine panel ek saath fetch dikhata hai, ya kuch `IN` queries, aur `order_id` pe index taaki database matching rows seek kare, poori table scan na kare. Neeche chaar aadatein hain: queries gino, page ko jo chahiye woh ek saath lao, filter aur join ke columns pe index rakho, aur composite index ka order `WHERE` aur `ORDER BY` se milao.

![Many small queries beside one indexed lookup](../../../assets/linkedin/n-plus-one-indexing.png)

Ek query har parent row pe, yeh N+1 pattern hai. Pehli query parents laati hai. Loop phir har parent ke liye ek aur query chalaata hai. Index us ek lookup mein madad karta hai: seek, scan nahi. Index extra queries ko mitaata nahi. Drawing dono baatein ek saath dikhati hai. Bahut saari queries alag problem hai. Ek lookup ka plan alag problem hai. Dono ko ek mat samajh lena.

### 5.2 Where the next chapters go

:::steps
title: Where the next chapters go
subtitle: Jaise Where the next chapters go ko chhote example se trace karo
nodes: EXPLAIN QUERY PLAN | % | LIKE 'A%' | SEARCH
captions: shuru | check | result | edge
pill: ok | trace
step: 1. EXPLAIN QUERY PLAN | batata hai ki ek query search hai ya scan, aur kaun sa index laga. | focus: 0
step: 2. % | Woh yeh nahi batata ki aapne ek request mein sau queries bhej di hain. | focus: 1
step: 3. LIKE 'A%' | Ginti aapke loop mein hai. | focus: 2
step: 4. SEARCH | Query Optimization (../query-optimization/) plan ko aur dheere query ko padhti hai. | focus: 3
:::

`EXPLAIN QUERY PLAN` batata hai ki ek query search hai ya scan, aur kaun sa index laga. Woh yeh nahi batata ki aapne ek request mein sau queries bhej di hain. Ginti aapke loop mein hai. [Query Optimization](../query-optimization/) plan ko aur dheere query ko padhti hai. [JDBC](../jdbc/) dikhata hai ki Java se woh queries kaise jaati hain. Index chapter yahin rukta hai: sahi column, left prefix, aur kam queries. Drawing ka 50 wala caption drawing ka apna example hai. Use kisi company ka number mat samajhna.

> Yaad rakho: left column search karta hai. Function aur leading `%` scan karte hain. Default `LIKE 'A%'` bhi scan hai jab tak case-sensitive like on na ho. Chhoti table ka `SEARCH` yeh proof nahi ki planner ne index chhod diya.

## Summary

- **1. A sorted roadside index.** B-tree (balanced tree) ka naam darawna lagta hai.
- **2. Composite index and the leftmost prefix.** ![Left column index se kai round trips kam](../../../assets/linkedin/n-plus-one-indexing.png)
- **3. When an index is not used.** `UPPER(name) = 'ASHA'` column ko pehle badal kar compare karta hai.
- **4. Selectivity and the cost of writes.** Selectivity ka matlab hai filter kitni rows chhodta hai.
- **5. Many queries beside one lookup.** Neeche wali drawing ek lesson ki drawing hai.
- left column search karta hai. Function aur leading `%` scan karte hain. Default `LIKE 'A%'` bhi scan hai jab tak case-sensitive like on na ho. Chhoti table ka `SEARCH` yeh proof nahi ki planner ne index chhod diya.
## Practice Questions

1. Primary key index kyun hai, jab `CREATE INDEX` alag se id pe nahi likha?

:::answer
**Jawab:** Primary key khud index hai. `CREATE INDEX` id pe alag se nahi likha, phir bhi `pragma_index_list` naam `sqlite_autoindex_t_1` aur origin `pk` dikhata hai.

1. Primary key woh column hai jo har row ko alag pehchanta hai. Dohra id reject hota hai. Engine is pehchaan ko tez rakhne ke liye side structure banata hai.
2. Index woh extra structure hai jo column ki value se row tak jump karata hai, poori table padhe bina. Primary key ka index aapke `CREATE INDEX` se nahi banta. SQLite use `sqlite_autoindex_...` naam se khud banata hai.
3. `origin` ki value `pk` hai. Iska matlab hai yeh index primary key ki wajah se hai, kisi aur column ki wajah se nahi.
4. `city` pe abhi koi auto index nahi. City se dhoondhna ho to alag `CREATE INDEX` chahiye.

```sql
CREATE TABLE t (
  id INT PRIMARY KEY,
  city TEXT
);
SELECT name, origin FROM pragma_index_list('t');
```

**Expected output**

```output
name|origin
sqlite_autoindex_t_1|pk
```

**Edges:** Khali table pe bhi yeh index dikhta hai, kyunki shape se banta hai, rows se nahi. `UNIQUE` column pe bhi auto index ban sakta hai, origin `u` hota hai. Bina primary key ke table pe `pk` wali line nahi aati. Do columns ki primary key ek hi auto index banati hai, do alag nahi.
:::

2. `idx_city_score` pe city akeli search kyun hai aur score akela scan kyun hai?

:::answer
**Jawab:** `idx_city_score` pe city akeli search hai, kyunki city index ka baaya column hai. Score akela scan hai, kyunki score baayein se shuru nahi hota.

1. Index `(city, score)` pe hai. Index woh structure hai jo left column se jump karta hai. Baaya, ya leftmost, column `city` hai.
2. `city = 'Delhi'` us prefix se shuru hota hai. Plan `SEARCH t USING INDEX idx_city_score (city=?)` hai.
3. `city = 'Delhi' AND score = 90` dono columns usi order mein deta hai. Plan search rehta hai, aur detail mein `city=? AND score=?` aata hai.
4. `score = 90` city ko chhod kar beech ke column pe jaata hai. Left prefix nahi mila, isliye plan `SCAN t` hai. Poori table padhi jaati hai.

```sql
CREATE TABLE t (id INT PRIMARY KEY, city TEXT, name TEXT, score INT);
INSERT INTO t VALUES (1, 'Delhi', 'Asha', 90), (2, 'Pune', 'Rahul', 70);
CREATE INDEX idx_city_score ON t(city, score);
EXPLAIN QUERY PLAN SELECT * FROM t WHERE city = 'Delhi';
EXPLAIN QUERY PLAN SELECT * FROM t WHERE city = 'Delhi' AND score = 90;
EXPLAIN QUERY PLAN SELECT * FROM t WHERE score = 90;
```

**Expected output**

```output
plan
SEARCH t USING INDEX idx_city_score (city=?)

plan
SEARCH t USING INDEX idx_city_score (city=? AND score=?)

plan
SCAN t
```

**Edges:** Khali table pe bhi yahi plans rehte hain. Plan rows ki ginnti nahi batata. `score = 90 AND city = 'Delhi'` likhne ka order ulta ho to bhi search ban sakta hai, kyunki dono values maujood hain. Sirf score pe alag index ho to woh query search ban jaati hai. NULL city index mein ho sakti hai, lekin `= 'Delhi'` use nahi chunta.
:::

3. Case-sensitive `LIKE 'A%'` ka plan range kyun dikhta hai, aur `LIKE '%ha'` scan kyun hai?

:::answer
**Jawab:** Case-sensitive `LIKE 'A%'` range search hai: `name>? AND name<?`. `LIKE '%ha'` scan hai, kyunki leading `%` kisi prefix se jump nahi karne deta.

1. `PRAGMA case_sensitive_like = ON` `LIKE` ko ASCII pe case-blind nahi rehne deta. Index tab sorted text ki range bana sakta hai.
2. `A%` ka matlab hai naam `A` se shuru ho. Leading wildcard nahi hai. Plan `SEARCH t USING INDEX idx_name (name>? AND name<?)` hai.
3. `%ha` ke aage `%` hai. Yeh leading wildcard hai. Engine ko har naam padhna padta hai, isliye `SCAN t`.
4. Rows mein `As%` jaisa prefix Asha ko chunta hai. `%ha` Asha aur Neha ko chunta hai, kyunki dono `ha` pe khatam hote hain. Plan alag hai, result alag sawal hai.

```sql
CREATE TABLE t (id INT PRIMARY KEY, city TEXT, name TEXT);
INSERT INTO t VALUES (1, 'Delhi', 'Asha'), (2, 'Delhi', 'Neha'), (3, 'Pune', 'Rahul');
CREATE INDEX idx_name ON t(name);
PRAGMA case_sensitive_like = ON;
EXPLAIN QUERY PLAN SELECT id FROM t WHERE name LIKE 'A%';
EXPLAIN QUERY PLAN SELECT id FROM t WHERE name LIKE '%ha';
SELECT id, name FROM t WHERE name LIKE 'A%' ORDER BY id;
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

**Edges:** Khali table pe plans wahi rehte hain aur dono selects sirf header dete hain. `LIKE 'a%'` case-sensitive mode mein Asha ko nahi chunta, kyunki `a` aur `A` alag hain. NULL naam kisi pattern se match nahi hota. Beech ka wildcard, `A%a`, prefix se shuru ho to range ban sakta hai, shuru ka `%` use scan pe le jaata hai.
:::

4. `UPPER(name) = 'ASHA'` scan kyun hai jab `idx_name` maujood hai?

:::answer
**Jawab:** `UPPER(name) = 'ASHA'` scan hai, chahe `idx_name` maujood ho, kyunki index `Asha` store karta hai aur query `ASHA` dhoondhti hai. Function column ko dhak deta hai.

1. `idx_name` naam ki asli spelling pe bana hai. Index woh structure hai jo stored value se jump karta hai.
2. `UPPER(name)` pehle har naam ko badal kar bada karta hai, phir barabar dekhta hai. Index ke paas `ASHA` naam ki entry nahi, `Asha` hai.
3. Engine har row pe function chalaata hai. Plan `SCAN t` hai. Index use nahi hota.
4. Seedha `name = 'Asha'` index use kar sakta hai. Function ko column se hatao, value ko function mein daalo, jaise stored value pehle se upper ho.

```sql
CREATE TABLE t (id INT PRIMARY KEY, name TEXT);
INSERT INTO t VALUES (1, 'Asha'), (2, 'Rahul');
CREATE INDEX idx_name ON t(name);
EXPLAIN QUERY PLAN SELECT id FROM t WHERE UPPER(name) = 'ASHA';
SELECT id FROM t WHERE UPPER(name) = 'ASHA';
```

**Expected output**

```output
plan
SCAN t

id
1
```

**Edges:** Khali table pe plan phir bhi scan hai aur select sirf header deta hai. Naam pehle se `ASHA` store ho to `UPPER` phir bhi scan karta hai, result mein woh row aa jaati hai. `name = 'ASHA'` is sample mein koi row nahi deta, kyunki stored text `Asha` hai. NULL pe `UPPER` NULL hai, aur `= 'ASHA'` use nahi chunta.
:::

5. Default `LIKE 'A%'` ek row ki table pe bhi scan kyun hai?

:::answer
**Jawab:** Default `LIKE 'A%'` ek row ki table pe bhi `SCAN t` hai. Case-blind `LIKE` index ki seedhi range nahi banaata, isliye chhoti table bhi search ka bahana nahi.

1. Table mein sirf Asha hai aur `idx_name` maujood hai. Index hai, plan search nahi.
2. Default SQLite `LIKE` ASCII letters ka case nahi dekhta. `A` aur `a` dono match ho sakte hain. Sorted index ki ek range `A` se `B` tak yeh wada nahi kar paati.
3. Plan `SCAN t` hai. Ek hi row hai, phir bhi planner scan likhta hai.
4. `PRAGMA case_sensitive_like = ON` ke baad yahi prefix search ban sakta hai. Setting alag, plan alag. Default setting yahi scan hai.

```sql
CREATE TABLE t (id INT PRIMARY KEY, name TEXT);
INSERT INTO t VALUES (1, 'Asha');
CREATE INDEX idx_name ON t(name);
EXPLAIN QUERY PLAN SELECT * FROM t WHERE name LIKE 'A%';
```

**Expected output**

```output
plan
SCAN t
```

**Edges:** Zero rows pe bhi default plan scan rehta hai. `name = 'Asha'` isi index pe search ho sakta hai, kyunki barabar case-blind nahi. Leading `%` case-sensitive mode mein bhi scan rehta hai. NULL naam is `LIKE` se match nahi hota, scan phir bhi poori table dekhta hai.
:::

6. Chhoti table ka `SEARCH` selectivity wale skip ko kyun prove nahi karta, aur N+1 drawing index se extra queries kyun nahi mitati?

:::answer
**Jawab:** Do rows pe `city = 'Delhi'` ka plan `SEARCH` hai. Yeh selectivity wala skip prove nahi karta, kyunki chhoti table pe planner index chhodne ka scene dikhata hi nahi. N+1 drawing ki extra queries index se nahi mit-ti.

1. Selectivity ka matlab hai filter kitni rows chhodta hai. Lagbhag har row match kare to index se jump ke baad bhi lagbhag poori table padhni padti hai. Planner tab scan chun sakta hai. Yeh "ho sakta hai" hai, chhoti table ka wada nahi.
2. Is table mein do rows hain, ek Delhi. Plan `SEARCH t USING INDEX idx_city` hai. Isko mat padho jaise planner ne wide match ke liye index chhoda ho. Scene hi nahi chala.
3. Score akela issi table pe scan ho sakta hai, lekin wajah left prefix hai, selectivity nahi.
4. N+1 ka matlab hai pehli query parents laaye, phir loop har parent ki alag query bheje. Index ek lookup ko seek bana sakta hai. Woh extra queries ki ginnti nahi mitaata. Drawing ke dono masle alag hain.

```sql
CREATE TABLE t (id INT PRIMARY KEY, city TEXT, score INT);
INSERT INTO t VALUES (1, 'Delhi', 90), (2, 'Pune', 70);
CREATE INDEX idx_city ON t(city);
EXPLAIN QUERY PLAN SELECT * FROM t WHERE city = 'Delhi';
```

**Expected output**

```output
plan
SEARCH t USING INDEX idx_city (city=?)
```

**Edges:** Khali table pe bhi search likha ho sakta hai. Ek hi city ki sau rows pe planner scan chun sakta hai, aur yeh do-row plan us faisle ka saboot nahi. Index har `INSERT` pe update hota hai, chahe koi query use na kare. Loop ki ginnti `EXPLAIN` mein dikhti hi nahi. `EXPLAIN` ek statement ka plan hai.
:::

## Assignment

`PlanWords.java` likho. Do lines print karo. Pehli line `search` ho, jo city lookup ke plan jaisi hai. Doosri line `scan` ho, jo score-only lookup ke plan jaisi hai. Public class aur file ka naam same rakho. Input mat padho. Upar wale chhe plans se milao, phir default like wala scan alag se yaad rakho.

```text
search
scan
```

## Q&A

:::qa
B-tree ko theorem ki tarah kyun nahi padhte?
---
B-tree is chapter mein ek sorted roadside board hai. Shehar letter ke order mein lage hain. Har naam agle chhote board ki taraf point karta hai, ya seedha row ki taraf. Aap har ghar nahi ginte. Matlab yeh hai ki engine pages mein sorted keys rakhti hai aur beech se jump karti hai. Yeh proof nahi hai, isliye formula yaad karne ki zaroorat nahi.

Interview mein yeh batao ki index sorted hai, left se khulta hai, aur galat sawal pe scan reh jaata hai. `EXPLAIN QUERY PLAN` woh jump dikhata hai. Naam "balanced" isliye hai kyunki board bahut tedha nahi hota, lekin woh balance ka hisaab is chapter ka kaam nahi hai.
:::

:::qa
Primary key aur CREATE INDEX mein farak kya hai?
---
`CREATE INDEX` ek extra sorted list banata hai. Unique na ho to same key do rows pe ho sakti hai. `CREATE UNIQUE INDEX` doosri copy rokta hai. `PRIMARY KEY` unique index hai, jo table banate waqt ban jaata hai. Isliye id pe alag `CREATE INDEX` is chapter mein nahi hai.

Plans id wala index nahi dikhate, kyunki queries id pe filter nahi karti. Woh `idx_city_score` aur `idx_name` dikhate hain. Key ka doosra matlab, jaise foreign key, [Keys & Constraints](../keys-constraints/) mein hai. Yahan sirf dhoondhne wala hissa hai.
:::

:::qa
Leftmost prefix todta kaise hai?
---
Index `(city, score)` dictionary ki tarah hai jo pehle city se khulti hai. Delhi ki saari rows ek saath hain, aur unke andar score sorted hai. `city = 'Delhi'` us group pe jaata hai. `city` aur `score` dono usi group ke andar ek score pe jaate hain. Dono plans `SEARCH` hain.

`score = 90` aisa group nahi dhundh sakta, kyunki 90 har city ke andar alag jagah hai. Left column score nahi hai. Plan `SCAN t` hai. Column ka order badloge to kaun sa sawal search hai, woh badal jaata hai. Is script ka order city pehle hai.
:::

:::qa
LIKE aur UPPER index ko kab chhodte hain?
---
`LIKE 'A%'` case-sensitive mode mein ek range hai, isliye `idx_name` search hota hai. `LIKE '%ha'` ki shuruaat chhupi hai, isliye scan hota hai. `UPPER(name)` stored naam nahi padhta. Board pe function ka result likha hi nahi hai, isliye scan hota hai.

SQLite ka default `LIKE` case ignore karta hai. Tab `A%` bhi scan reh jaata hai, chahe index ho. Doosri script yahi dikhati hai: ek row, index, phir bhi `SCAN t`. Pragma `case_sensitive_like = ON` pehli script ko search banata hai. Dono outputs ko ek mat samajhna.
:::

:::qa
Planner index kab chhod sakta hai, aur write mehnga kyun hai?
---
Jab lagbhag har row match kare, index se jump ke baad bhi lagbhag poori table padhni padti hai. Planner tab scan chun sakta hai. Yeh may hai. Is chapter ki do rows wale `EXPLAIN` ko us skip ka proof mat banao. Delhi wala plan `SEARCH` hi kehta hai. Chhoti table skip dikhane ke liye sahi jagah nahi hai.

Har `INSERT`, `DELETE`, aur indexed column ka `UPDATE` har related index ko bhi likhta hai. Jo index koi query use nahi karti, woh bhi likhai ko bhari karta hai. Isliye index us sawal pe banao jo left prefix se search ho.
:::

:::qa
N+1 drawing index ke baare mein kya kehti hai aur kya nahi?
---
Drawing lesson ki hai, kisi company ka trace nahi. Bayein taraf har parent row pe ek aur query hai. Yeh N+1 hai: ek query parents ke liye, phir N queries children ke liye. Dahine taraf index us ek lookup ko seek bana sakta hai, scan nahi. Index queries ki ginti khatam nahi karta.

Ginti kam karna alag kaam hai: ek saath fetch, ya kuch `IN` queries. [Query Optimization](../query-optimization/) plan padhti hai. [JDBC](../jdbc/) Java ka loop dikhati hai. Drawing ke neeche jo 50 wala caption hai, woh drawing ka example hai. Use private number mat samajhna.
:::
