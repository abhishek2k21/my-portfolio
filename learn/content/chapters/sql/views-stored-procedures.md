---
title: Views & Stored Procedures
slug: views-stored-procedures
section: sql
description: View ek saved SELECT hai, rows ki copy nahi. Procedure ka chalta hua cousin H2 alias hai.
tags: [sql, view, stored-procedure, alias, trigger]
---

## Introduction

`CREATE VIEW` ek naam ke saath `SELECT` save karta hai. Yeh rows ki copy nahi hai. Jab aap view se padhte ho, engine base table se wahi `SELECT` chalaati hai. Salary view mein nahi hai to screen salary nahi dekhti, lekin table mein salary ab bhi hai. Isliye view ek chhupi hui list hai, alag storage nahi.

Is chapter mein paanch sawal hain. Simple view column kaise chhupata hai? Aggregate view `SUM` ko kaise save karta hai? Base table ka update view mein kyun dikhta hai, aur SQLite view pe `UPDATE` kyun rokta hai? MySQL ka `CREATE PROCEDURE` yahan kyun nahi chalta, aur H2 alias kya chalata hai? Logic database mein rakhna aur app mein rakhna mein kya farak hai?

Scripts SQLite pe chalti hain. Salary `900`, `700`, aur `400` lesson numbers hain, kisi company ka payroll nahi. Filter [Filtering & Sorting](../filtering-sorting/) mein tha. Plan [Query Optimization](../query-optimization/) mein khulega. Java se connection [JDBC](../jdbc/) mein hai. Yahan ka alias bhi JDBC connection pe chalta hai, lekin topic view aur procedure hai.

## 1. A view is a saved SELECT

:::company
name: Swiggy
hi: Ek system jaise Swiggy Delhi ke naam dikha sakta hai aur salary column chhupa sakta hai. Yeh Swiggy ka payroll view nahi hai.
en: A system like Swiggy could show Delhi names and hide the salary column. This is not Swiggy's payroll view.
:::

:::steps
title: Hide the salary
subtitle: Jaise Swiggy Delhi ke naam dikhaye aur salary chhupaye
nodes: emp | delhi view | names
captions: all rows | saved SELECT | no salary
pill: ok | names only
step: 1. Table | Teen rows mein salary bhi hai | focus: 0
step: 2. View | SELECT sirf id aur name rakhta hai | focus: 1
step: 3. Read | Asha aur Neha aate hain | focus: 2
:::

### 1.1 The select list is the screen

:::steps
title: The select list is the screen
subtitle: Jaise The select list is the screen ko chhote example se trace karo
nodes: emp | 900 | 400 | 700
captions: shuru | check | result | edge
pill: ok | trace
step: 1. emp | Table mein teen rows hain. | focus: 0
step: 2. 900 | Asha Delhi mein hai, salary . | focus: 1
step: 3. 400 | Rahul Pune mein hai, salary . | focus: 2
step: 4. 700 | Neha Delhi mein hai, salary . | focus: 3
:::

Table `emp` mein teen rows hain. Asha Delhi mein hai, salary `900`. Rahul Pune mein hai, salary `400`. Neha Delhi mein hai, salary `700`. View `delhi` un rows ko rakhti hai jinka `city` Delhi hai, aur select list mein sirf `id` aur `name` hain. Matlab salary is result mein aati hi nahi. Rahul isliye bahar hai kyunki uska city Pune hai.

View disk pe doosri teen rows nahi likhti. Rows sirf base table mein rehti hain. View ka matlab hai: yeh `SELECT` is naam se baar baar chalao. Column chhupana yahi hai. Table mein salary hai. View ke consumer ke paas salary ka column hi nahi hai, isliye woh us number ko is query se nahi padh sakta. Agar salary chahiye, to seedha `emp` se padho, view se nahi.

### 1.2 Names, then city totals

Pehli script table banati hai, `delhi` view banati hai, aur naam `ORDER BY id` se padhti hai. Id `1` Asha hai, id `3` Neha hai. Id `2` view mein aata hi nahi. Isliye pehla result Asha phir Neha hai. Doosra result `city_pay` hai. Agla section us jod ko kholta hai. Dono results ek hi script se aate hain, kyunki dono views ek hi `emp` pe banti hain.

`ORDER BY id` yahan zaroori hai. Bina order ke engine koi bhi sequence de sakti hai. Asha aur Neha is sample mein alphabet se bhi isi order mein hain, isliye order ka farak naam se nahi dikhta. Rule phir bhi likho. Screen ka order wada nahi hai jab tak `ORDER BY` na ho.

```sql
CREATE TABLE emp (id INT PRIMARY KEY, name TEXT, salary INT, city TEXT);
INSERT INTO emp VALUES (1,'Asha',900, 'Delhi'),(2,'Rahul',400,'Pune'),(3,'Neha',700,'Delhi');
CREATE VIEW delhi AS SELECT id, name FROM emp WHERE city = 'Delhi';
SELECT name FROM delhi ORDER BY id;
CREATE VIEW city_pay AS SELECT city, SUM(salary) AS total FROM emp GROUP BY city;
SELECT city, total FROM city_pay ORDER BY city;
```

**Expected output**

```output
name
Asha
Neha

city|total
Delhi|1600
Pune|400
```

## 2. An aggregate view

:::company
name: Zomato
hi: Ek system jaise Zomato har city ka kul pay ek saved query se dikha sakta hai. Yeh Zomato ka finance report nahi hai.
en: A system like Zomato could show each city's total pay from one saved query. This is not Zomato's finance report.
:::

:::steps
title: Sum by city
subtitle: Jaise Zomato har city ka total ek view se dikhaye
nodes: rows | GROUP BY | total
captions: salaries | one city | sum
pill: ok | lesson totals
step: 1. Group | Delhi ek row hai, Pune ek row hai | focus: 0
step: 2. Sum | 900 aur 700 milkar 1600 hain | focus: 1
step: 3. Read | ORDER BY city Delhi pehle lata hai | focus: 2
:::

### 2.1 One row per city

:::steps
title: One row per city
subtitle: Jaise One row per city ko chhote example se trace karo
nodes: city_pay | SUM(salary) | total | 900
captions: shuru | check | result | edge
pill: ok | trace
step: 1. city_pay | Delhi ki do salaries aur hain. | focus: 0
step: 2. SUM(salary) | Pune mein sirf Rahul hai, isliye total hai. | focus: 1
step: 3. total | Delhi ko pehle rakhta hai, Pune ko baad mein. | focus: 2
step: 4. 900 | Yeh employee list nahi hai. | focus: 3
:::

`city_pay` har city ka `SUM(salary)` rakhti hai. Column ka naam `total` hai. Delhi ki do salaries `900` aur `700` hain. Unka jod `1600` hai. Pune mein sirf Rahul hai, isliye total `400` hai. `ORDER BY city` Delhi ko pehle rakhta hai, Pune ko baad mein. Yeh employee list nahi hai. Yeh grouped result hai. Har city ek row hai.

Aggregate view tab kaam aati hai jab screen ko har baar wahi jod chahiye aur aap `GROUP BY` ko ek naam dena chahte ho. Consumer `SELECT city, total FROM city_pay` likhta hai. Use `emp` ka schema yaad nahi rakhna padta. Jo hisaab view mein hai, wahi hisaab har caller ko milta hai. Agar koi salary badlegi, agla read naya jod dikhayega, kyunki view rows ki copy nahi hai.

### 2.2 A sum is not a row you can edit

`1600` ek insaan ki salary nahi hai. Yeh do rows ka jod hai. Is row ko `UPDATE` karke ek salary nahi badal sakte, kyunki engine ko pata nahi kaun sa hissa badle. Simple view bhi is lesson ke SQLite mein likhi nahi jaati. Agle section wahi rok, prose mein, exact message ke saath hai. Java neeche sirf wahi totals print karti hai jo view ne dikhaye. Woh database ko chhedti nahi. Yeh model hai, taaki jod aankhon ke saamne rahe.

```java CityPay.java run
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.Statement;

public class CityPay {
    static Connection open() throws Exception {
        return DriverManager.getConnection("jdbc:h2:mem:CityPay;DB_CLOSE_DELAY=-1", "sa", "");
    }
    static String cell(ResultSet rs, int i) throws Exception {
        String value = rs.getString(i);
        return rs.wasNull() ? "NULL" : value;
    }

    public static void main(String[] args) throws Exception {
        // view city_pay: Delhi is 900 plus 700, Pune is 400
        try (Connection c = open(); Statement st = c.createStatement()) {
            st.execute("CREATE TABLE pay (city VARCHAR(20), amt INT)");
            st.execute("INSERT INTO pay VALUES ('Delhi',900),('Delhi',700),('Pune',400)");
            st.execute("CREATE VIEW city_pay AS SELECT city, SUM(amt) AS total FROM pay GROUP BY city");
            try (PreparedStatement ps = c.prepareStatement("SELECT city, total FROM city_pay ORDER BY city");
                 ResultSet rs = ps.executeQuery()) {
                while (rs.next()) {
                    System.out.println(rs.getString(1));
                    System.out.println(rs.getInt(2));
                }
            }
        }
    }

}
```

**Expected output**

```output
Delhi
1600
Pune
400
```

## 3. The view sees a base-table change

:::company
name: PhonePe
hi: Ek system jaise PhonePe base row badalne ke baad view mein naya naam dikha sakta hai. Yeh PhonePe ka ledger view nahi hai.
en: A system like PhonePe could show a new name from a view after the base row changes. This is not PhonePe's ledger view.
:::

:::steps
title: The view follows the table
subtitle: Jaise PhonePe base naam badle to view naya naam dikhaye
nodes: emp update | delhi view | Asha K
captions: base row | same SELECT | new name
pill: ok | not a copy
step: 1. Update emp | id 1 ka naam Asha K hota hai | focus: 2
step: 2. Read view | SELECT dubara chalta hai | focus: 1
step: 3. No copy | Purana naam view mein nahi rehta | focus: 2
step: 4. emp update | Yeh node emp update hai. Picture mein iska kaam base row hai. | focus: 0
:::

### 3.1 Update emp, then read delhi

:::steps
title: Update emp, then read delhi
subtitle: Jaise Update emp, then read delhi ko chhote example se trace karo
nodes: delhi | emp | 1 | Asha K
captions: shuru | check | result | edge
pill: ok | trace
step: 1. delhi | Doosri script wahi table aur wahi view banati hai. | focus: 0
step: 2. emp | Phir woh view ko nahi, ko update karti hai: id ka naam ho jaata hai. | focus: 1
step: 3. 1 | Matlab view ne purane naam ki copy nahi rakhi thi. | focus: 2
step: 4. Asha K | Base row badli, saved naya naam dikhaata hai. | focus: 3
:::

Doosri script wahi table aur wahi `delhi` view banati hai. Phir woh view ko nahi, `emp` ko update karti hai: id `1` ka naam `Asha K` ho jaata hai. Uske baad `SELECT name FROM delhi ORDER BY id` chalta hai. Output `Asha K` aur `Neha` hai. Matlab view ne purane naam ki copy nahi rakhi thi. Base row badli, saved `SELECT` naya naam dikhaata hai. Rahul ab bhi Pune hai, isliye ab bhi view mein nahi hai.

Yahi test "copy" aur "saved query" ka farak pakadta hai. Agar view ne rows copy kar li hoti, to `emp` ka update view ko nahi chhedta. Yahan chhedta hai. Isliye view ko cache mat samjho. Cache purana data rok sakti hai. View har read pe current rows dekhti hai. Salary ab bhi table mein hai. View ki select list mein ab bhi nahi hai. Naam badla, column list nahi badli.

### 3.2 SQLite will not write through the view

Agar statement `UPDATE delhi SET name = 'Asha K' WHERE id = 1` ho, SQLite yeh message deti hai: `cannot modify delhi because it is a view`. Yeh failing `UPDATE` is chapter ke checked script mein nahi hai, kyunki script wahin ruk jaati hai. Message prose mein hai taaki aap use yaad rakho, aur jo script chalti hai woh pass rahe.

Kuch engines simple view ko update kar dete hain jab view ek hi base table ho, usme aggregate na ho, join na ho, aur `DISTINCT` na ho. MySQL aur PostgreSQL is tarah ki simple view pe write kar sakte hain. SQLite yeh nahi karti, chahe `delhi` sirf ek table ka seedha `SELECT` ho. `city_pay` un engines pe bhi aksar writable nahi hoti, kyunki `total` ek jod hai. Is lesson ka rule SQLite wala hai: view se padho, base table pe likho.

```sql
CREATE TABLE emp (id INT PRIMARY KEY, name TEXT, salary INT, city TEXT);
INSERT INTO emp VALUES (1,'Asha',900,'Delhi'),(2,'Rahul',400,'Pune'),(3,'Neha',700,'Delhi');
CREATE VIEW delhi AS SELECT id, name FROM emp WHERE city = 'Delhi';
UPDATE emp SET name = 'Asha K' WHERE id = 1;
SELECT name FROM delhi ORDER BY id;
```

**Expected output**

```output
name
Asha K
Neha
```

## 4. Stored procedures and a running alias

:::company
name: Razorpay
hi: Ek system jaise Razorpay ek chhota hisaab database ke paas rakh sakta hai. Yeh Razorpay ka procedure code nahi hai.
en: A system like Razorpay could keep a small calculation next to the data. This is not Razorpay's procedure code.
:::

:::steps
title: Procedure versus alias
subtitle: Jaise Razorpay chhota hisaab data ke paas rakhe
nodes: MySQL text | not run | H2 alias
captions: illustrative | skipped | 42
pill: warn | not SQLite
step: 1. Procedure | CREATE PROCEDURE yahan execute nahi hota | focus: 0
step: 2. Alias | H2 DOUBLE_IT chalta hai | focus: 1
step: 3. Result | 21 ka duguna 42 hai | focus: 2
:::

### 4.1 The MySQL block was not executed

:::steps
title: The MySQL block was not executed
subtitle: Jaise The MySQL block was not executed ko chhote example se trace karo
nodes: SELECT | CREATE PROCEDURE | IN | OUT
captions: shuru | check | result | edge
pill: ok | trace
step: 1. SELECT | Stored procedure database ke andar ek saved program hai. | focus: 0
step: 2. CREATE PROCEDURE | Caller uska naam leta hai, poora nahi. | focus: 1
step: 3. IN | input hai, output hai, aur body se value banati hai. | focus: 2
step: 4. OUT | Yeh syntax SQLite ka nahi hai. | focus: 3
:::

Stored procedure database ke andar ek saved program hai. Caller uska naam leta hai, poora `SELECT` nahi. MySQL `CREATE PROCEDURE` likhta hai. `IN` input hai, `OUT` output hai, aur body `SET` se value banati hai. Yeh syntax SQLite ka nahi hai. SQLite is statement ko procedure ki tarah nahi chalati.

Neeche wala block illustrative hai. Lesson ne use execute nahi kiya. Output box nahi hai, kyunki koi result nahi nikla. Use padho taaki MySQL ka shape pehchan mein aaye. Use is chapter ke checked SQL mein mat milao. Andar `BEGIN` aur `END` hain, aur body mein semicolon hai. Wahi semicolon ek checked script ko tod sakta hai agar aap use SQLite ke splitter se chalao. Isliye yeh fence alag hai, aur clearly not executed hai.

```sql illustrative
CREATE PROCEDURE double_it(IN x INT, OUT y INT)
BEGIN
  SET y = x * 2;
END
```

### 4.2 The alias that actually runs

Jo cheez is lesson mein sach mein chalti hai woh H2 ka `CREATE ALIAS` hai. Java method SQL function ban jaata hai. `DOUBLE_IT(21)` `42` deta hai. Yahi stored procedure ka chalta hua cousin hai: chhota logic connection ke paas, lekin MySQL wala `CREATE PROCEDURE` nahi. Comment code mein yahi kehta hai.

Program memory database `jdbc:h2:mem:alias` kholta hai. Alias us connection pe banta hai. `SELECT DOUBLE_IT(21)` ek row deta hai. `rs.next()` us row pe jaata hai, `getInt(1)` pehla column padhta hai. Try-with-resources connection aur statement band karta hai. `System.in` yahan nahi hai. Input `21` code mein hai, keyboard pe nahi. Output sirf `42` hai.

```java AliasFun.java run
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.ResultSet;
import java.sql.Statement;

public class AliasFun {
    public static void main(String[] args) throws Exception {
        // H2 stored routine. MySQL would say CREATE PROCEDURE. This lesson runs the alias.
        try (Connection c = DriverManager.getConnection("jdbc:h2:mem:alias");
             Statement st = c.createStatement()) {
            st.execute("CREATE ALIAS DOUBLE_IT AS 'int doubleIt(int x) { return x * 2; }'");
            try (ResultSet rs = st.executeQuery("SELECT DOUBLE_IT(21)")) {
                rs.next();
                System.out.println(rs.getInt(1));
            }
        }
    }
}
```

**Expected output**

```output
42
```

## 5. Where the logic lives

:::company
name: Amazon
hi: Ek system jaise Amazon logic ko app ke saath ship kar sakta hai ya database mein rakh sakta hai. Yeh Amazon ka deploy rule nahi hai.
en: A system like Amazon could ship logic with the app or keep it in the database. This is not Amazon's deploy rule.
:::

:::steps
title: Where the rule lives
subtitle: Jaise Amazon rule ko app ke saath ship kare
nodes: database | app | release
captions: near data | near tests | one deploy
pill: ok | ship with app
step: 1. In the database | Data ke paas, test mushkil hota hai | focus: 0
step: 2. In the app | Service ke saath version hota hai | focus: 1
step: 3. Trigger | Insert, update, ya delete pe chalta hai | focus: 2
:::

### 5.1 Close to the data, or close to the service

:::steps
title: Close to the data, or close to the service
subtitle: Jaise Close to the data, or close to the service ko chhote example se trace karo
nodes: DOUBLE_IT | SELECT | GROUP BY | Close
captions: shuru | check | result | edge
pill: ok | trace
step: 1. DOUBLE_IT | Database mein logic data ke paas hota hai. | focus: 0
step: 2. SELECT | Har app ek hi rule call karti hai, chahe woh Java ho ya koi aur client. | focus: 1
step: 3. GROUP BY | isi idea ka chhota model hai: hisaab SQL ke paas hai. | focus: 2
step: 4. Close | Nuksaan yeh hai ki rule service ke release ke saath version nahi hota. | focus: 3
:::

Database mein logic data ke paas hota hai. Har app ek hi rule call karti hai, chahe woh Java ho ya koi aur client. `DOUBLE_IT` isi idea ka chhota model hai: hisaab SQL ke paas hai. Nuksaan yeh hai ki rule service ke release ke saath version nahi hota. Test bhi mushkil hota hai, kyunki aapko database chahiye, aur procedure ka diff git mein tabhi dikhta hai jab koi use alag se save kare. Do services purana aur naya rule ek saath dekh sakti hain, aur pata nahi chalta kaun sa chal raha hai.

App mein logic ship karna seedha hai. Code, test, aur release ek hi jagah hain. Database rows, keys, aur constraints ke liye rehti hai. View tab acchi hai jab woh sirf saved `SELECT` ho: column chhupana, ya wahi `GROUP BY` har caller ko dena. Procedure tab bhaari hai jab business rule usme chhup jaaye aur app ke tests use na chhu sake. Chhota duguna yahan alias se dikha, taaki shape saaf ho. Production mein aisa chhota hisaab aksar app mein rehta hai, data ke paas nahi.

### 5.2 One sentence on triggers

:::steps
title: One sentence on triggers
subtitle: Jaise One sentence on triggers ko chhote example se trace karo
nodes: SELECT | cannot modify delhi because  | CREATE PROCEDURE | 21
captions: shuru | check | result | edge
pill: ok | trace
step: 1. SELECT | Trigger insert, update, ya delete pe chalta hai. | focus: 0
step: 2. cannot modify delhi because | Is lesson mein trigger ki body nahi hai. | focus: 1
step: 3. CREATE PROCEDURE | Body ke andar semicolon hote hain, aur woh checked script ke beech mein doosri statement ban jaate hain. | focus: 2
step: 4. 21 | Isliye yahan sirf timing hai: database write pe use chalaati hai. | focus: 3
:::

Trigger insert, update, ya delete pe chalta hai.

Is lesson mein trigger ki body nahi hai. Body ke andar semicolon hote hain, aur woh checked script ke beech mein doosri statement ban jaate hain. Isliye yahan sirf timing hai: database write pe use chalaati hai. View read ka saved `SELECT` hai. Trigger write ka saved action hai. Dono ko ek doosre ki jagah mat likho.

> Yaad rakho: view rows ki copy nahi hai. SQLite view ko modify nahi karti, message `cannot modify delhi because it is a view` hai. `CREATE PROCEDURE` yahan execute nahi hua. Chalta hua cousin H2 alias hai, aur `21` ka duguna `42` hai.

## Summary

- **1. A view is a saved SELECT.** View `delhi` un rows ko rakhti hai jinka `city` Delhi hai, aur select list mein sirf `id` aur `name` hain.
- **2. An aggregate view.** `city_pay` har city ka `SUM(salary)` rakhti hai.
- **3. The view sees a base-table change.** Doosri script wahi table aur wahi `delhi` view banati hai.
- **4. Stored procedures and a running alias.** Stored procedure database ke andar ek saved program hai.
- **5. Where the logic lives.** Database mein logic data ke paas hota hai.
- view rows ki copy nahi hai. SQLite view ko modify nahi karti, message `cannot modify delhi because it is a view` hai. `CREATE PROCEDURE` yahan execute nahi hua. Chalta hua cousin H2 alias hai, aur `21` ka duguna `42` hai.
## Practice Questions

1. `delhi` view mein salary kyun nahi hai, aur Rahul kyun result mein nahi aata?

:::answer
`delhi` se shuru karo. View `delhi` un rows ko rakhti hai jinka `city` Delhi hai, aur select list mein sirf `id` aur `name` hain. Matlab salary is result mein aati hi nahi. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

2. `city_pay` mein Delhi `1600` aur Pune `400` kaise bante hain? `ORDER BY city` pehle kaun si city rakhta hai?

:::answer
`city_pay`, `1600`, `400`, `ORDER BY city` se shuru karo. `city_pay` har city ka `SUM(salary)` rakhti hai. Delhi ki do salaries `900` aur `700` hain. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

3. `emp` ka naam update karne ke baad `delhi` `Asha K` kyun dikhata hai? Yeh copy hoti to kya hota?

:::answer
`emp`, `delhi`, `Asha K` se shuru karo. Doosri script wahi table aur wahi `delhi` view banati hai. Phir woh view ko nahi, `emp` ko update karti hai: id `1` ka naam `Asha K` ho jaata hai. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

4. SQLite `UPDATE delhi` pe kaun sa exact message deti hai, aur woh statement checked script mein kyun nahi hai?

:::answer
`UPDATE delhi` se shuru karo. Agar statement `UPDATE delhi SET name = 'Asha K' WHERE id = 1` ho, SQLite yeh message deti hai: `cannot modify delhi because it is a view`. Yeh failing `UPDATE` is chapter ke checked script mein nahi hai, kyunki script wahin ruk jaati hai. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

5. `CREATE PROCEDURE` block ko lesson ne kyun execute nahi kiya, aur `DOUBLE_IT(21)` kya print karta hai?

:::answer
`CREATE PROCEDURE`, `DOUBLE_IT(21)` se shuru karo. Aggregate view `SUM` ko kaise save karta hai? Base table ka update view mein kyun dikhta hai, aur SQLite view pe `UPDATE` kyun rokta hai? Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

6. Database mein logic rakhne se test aur version mushkil kyun hote hain? Trigger kis write pe chalta hai?

:::answer
Sawal ke sample se shuru karo. Database mein logic data ke paas hota hai. Har app ek hi rule call karti hai, chahe woh Java ho ya koi aur client. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

## Assignment

`CityEcho.java` likho. Pehle Delhi ke do naam print karo, `Asha` phir `Neha`. Phir city totals: line `Delhi`, line `1600`, line `Pune`, line `400`. Salary ko naam wali list mein mat daalo. Public class aur file ka naam same rakho. Keyboard se mat padho. SQL wali dono view scripts khud chala ke in lines se milao. `1600` lesson ka jod hai, kisi company ka kul pay nahi.

```text
Asha
Neha
Delhi
1600
Pune
400
```

## Q&A

:::qa
View rows ki copy kyun nahi hai?
---
View ek saved `SELECT` hai. Har read pe engine base table se wahi query chalaati hai. Is chapter ki doosri script `emp` ka naam badalti hai aur `delhi` se `Asha K` padhti hai. Agar view ne rows copy kar li hoti, purana naam reh jaata. Naya naam isliye dikhta hai kyunki copy thi hi nahi.

Salary view ki select list mein nahi hai, lekin `emp` mein ab bhi hai. Chhupana storage hatana nahi hai. Chhupana result se column hatana hai. Jo client sirf view padhta hai, use salary ka number is query se milta hi nahi.
:::

:::qa
Aggregate view ko update kyun nahi maana jaata?
---
`city_pay` ki ek row kai employees ka `SUM` hai. Delhi ki `1600` Asha aur Neha dono se banti hai. Us ek number ko `UPDATE` karoge to engine ko nahi pata kaun si salary badle. Isliye aggregate view ek report hai, ek editable table nahi.

Simple view bhi is SQLite lesson mein writable nahi hai. Message yeh hai: `cannot modify delhi because it is a view`. Kuch doosre engines ek base table wali simple view ko update kar dete hain jab aggregate, join, aur `DISTINCT` na hon. Yahan woh rasta nahi hai. Likhna ho to `emp` pe likho.
:::

:::qa
CREATE PROCEDURE is chapter mein checked SQL kyun nahi hai?
---
MySQL procedure `CREATE PROCEDURE` se banta hai, `IN` aur `OUT` ke saath. Yeh syntax SQLite ka nahi hai. Illustrative fence dikhata hai ki shape kya hoti, aur paragraph clearly kehta hai ki use execute nahi kiya gaya. Checked script mein daalne se SQLite error pe ruk jaati.

Chalta hua cousin H2 `CREATE ALIAS` hai. `AliasFun` `DOUBLE_IT(21)` chala kar `42` print karta hai. Wahi idea hai: chhota program database connection ke paas. Syntax wahi nahi jo MySQL likhta hai.
:::

:::qa
Logic database mein rakhna kab nuksaan karta hai?
---
Database ke paas logic data ke close hota hai, aur har client ek hi rule call kar sakta hai. Test mushkil hota hai, kyunki rule app ke test suite mein nahi hota. Version bhi mushkil hota hai, kyunki procedure ka change service ke release ke saath automatically nahi jaata. Do apps alag rules dekh sakti hain.

App mein logic ship karna seedha hai. Code aur test ek saath jaate hain. View ko saved `SELECT` ki tarah rakho. Business rule ko tab app mein rakho jab use har deploy ke saath test karna hai. Alias yahan sirf lesson ka chalta hua model hai.
:::

:::qa
Trigger aur view mein farak kya hai?
---
Trigger insert, update, ya delete pe chalta hai. Yeh ek saved action hai jo write pe fire hota hai. View read ka saved `SELECT` hai. View apne aap kisi write pe nahi chalti. Dono database mein rehte hain, lekin unka waqt alag hai.

Is chapter mein trigger ki body nahi hai. Inner semicolon checked script ko tod dete. Timing yaad rakho, body yahan mat likho. Agar rule write pe chahiye aur use test karna hai, to aksar woh rule app mein hota hai, database ke chhupe trigger mein nahi.
:::

:::qa
delhi se sirf naam lena salary hide karne ke liye kaafi kyun hai?
---
`SELECT id, name` result mein salary ka column banata hi nahi. Client `getString` se jo column hai wahi padh sakta hai. Jo column result mein nahi, use is query se nahi nikaal sakte. Base table pe salary ab bhi hai, isliye doosri query use padh sakti hai. Hide matlab permission ka poora system nahi hai. Hide matlab is view ki select list hai.

Agar koi user seedha `emp` padh sakta hai, to view use nahi rokta. View tab madad karti hai jab app sirf view ko query kare. Security alag topic hai. Yahan maksad column list aur `WHERE` ko ek naam dena hai, taaki Delhi ke naam baar baar naye se na likhne paden.
:::
