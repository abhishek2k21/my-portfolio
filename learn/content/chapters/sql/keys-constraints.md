---
title: Keys & Constraints
slug: keys-constraints
section: sql
description: Super key, primary key, CHECK, DEFAULT, foreign key, aur delete actions ka dry run.
tags: [sql, primary-key, foreign-key, unique, check]
---

## Introduction

Key ka matlab hai columns ka aisa set jo ek row ko baaki rows se alag pehchane. Constraint ka matlab hai woh rule jo engine likh kar rakhta hai, application ke code se pehle. Is chapter mein paanch sawal hain. Super key, candidate key, primary key, aur alternate key ka farak kya hai? `NOT NULL`, `UNIQUE`, `CHECK`, aur `DEFAULT` galat value pe kya karte hain? Foreign key parent ko kaise pakadti hai, aur `ON DELETE CASCADE` child rows ko kyun hata deta hai? `ON DELETE SET NULL` row ko kyun rakhta hai, aur `ON DELETE RESTRICT` parent ko kyun rok deta hai? Composite key do columns se kaise banta hai, aur violation pe engine kaun sa message deta hai?

Scripts SQLite pe chalti hain. Naam lesson ke hain. Yeh kisi company ka private chart nahi hai. `PRAGMA foreign_keys = ON` script mein isliye hai kyunki reader us line ko dekhe. Is folder ka SQL runner pragma pehle se on karta hai. [DBMS Basics](../dbms-basics/) table aur row dikha chuka hai. [SQL CRUD](../sql-crud/) insert aur delete dikha chuka hai. Failed statement ka rollback [Transactions & ACID](../transactions-acid/) mein hai. Unique key ko tez dhoondhna [Indexes](../indexes/) mein hai.

## 1. Super key, candidate key, primary, alternate

:::company
name: Zerodha
hi: Ek system jaise Zerodha client id ko primary key aur unique client code ko alternate key rakh sakta hai. Yeh Zerodha ka account table nahi hai.
en: A system like Zerodha could use client id as the primary key and a unique client code as the alternate key. This is not Zerodha's account table.
:::

:::steps
title: Pick the minimal key
subtitle: Jaise Zerodha id ko primary aur name ko alternate rakhe
nodes: super | candidate | primary
captions: unique | minimal | chosen
pill: ok | two keys
step: 1. Super | id unique hai, isliye id plus code bhi unique hai | focus: 0
step: 2. Candidate | Extra column hatao, tab bhi row pehchaani jaaye | focus: 1
step: 3. Alternate | name UNIQUE NOT NULL hai, primary nahi chuna gaya | focus: 2
:::

### 1.1 Super key and candidate key

:::steps
title: Super key and candidate key
subtitle: Jaise Super key and candidate key ko chhote example se trace karo
nodes: parent | id | (id) | (id, code)
captions: shuru | check | result | edge
pill: ok | trace
step: 1. parent | Super key koi bhi column set hai jo row ko unique banaye. | focus: 0
step: 2. id | mein unique hai, isliye super key hai. | focus: 1
step: 3. (id) | bhi super key hai, kyunki id pehle se unique hai. | focus: 2
step: 4. (id, code) | Extra column uniqueness ko nahi todta. | focus: 3
:::

Super key koi bhi column set hai jo row ko unique banaye. `parent` mein `id` unique hai, isliye `(id)` super key hai. `(id, code)` bhi super key hai, kyunki id pehle se unique hai. Extra column uniqueness ko nahi todta. `code` akela super key nahi hai. Do logon ka code NULL ho sakta hai, ya same text ho sakta hai. NULL `=` NULL true nahi hota, isliye "same" bhi pakka nahi kehte.

Candidate key minimal super key hai. Matlab itna chhota set ho ki ek column hatao to uniqueness chali jaaye. `(id)` candidate hai, kyunki id ke bina set bacha hi nahi. `(id, code)` candidate nahi hai, kyunki `code` hataane ke baad `(id)` ab bhi unique hai. Candidate ka matlab "koi bhi unique set" nahi hai. Matlab "chhota unique set" hai.

### 1.2 Primary key and alternate key

Primary key woh candidate hai jise aap ne table ki pehchaan chuna. Ek table mein ek primary key hoti hai. Yahan `id` primary hai. `name` par `UNIQUE NOT NULL` hai, isliye `name` bhi candidate hai. Use primary nahi chuna gaya, isliye `name` alternate key hai. Alternate ka matlab doosra candidate hai, koi bhi unique-looking column nahi. `code` alternate nahi hai, kyunki woh unique hai hi nahi.

Standard kehta hai primary key NULL nahi ho sakti, aur duplicate bhi nahi. SQLite mein `INTEGER PRIMARY KEY` yeh NOT NULL rule pakadta hai. `INT PRIMARY KEY` purani quirk ki wajah se NULL ko jaane de sakta hai. Is chapter ki scripts NULL id daalti nahi. Apni table mein `INTEGER PRIMARY KEY` likho, ya `NOT NULL` saath jod do. Duplicate id phir bhi rukta hai. Doosri baar id 1 daalne pe message `UNIQUE constraint failed: parent.id` aata hai. Nayi row save nahi hoti.

## 2. NOT NULL, UNIQUE, CHECK, and DEFAULT

:::company
name: Paytm
hi: Ek system jaise Paytm qty ko zero se bada CHECK aur missing qty par DEFAULT 1 rakh sakta hai. Yeh Paytm ka wallet code nahi hai.
en: A system like Paytm could CHECK that qty is above zero and DEFAULT a missing qty to 1. This is not Paytm's wallet code.
:::

:::steps
title: Fill, then test
subtitle: Jaise Paytm missing qty pe 1 bhare aur zero ko roke
nodes: NOT NULL | CHECK | DEFAULT
captions: required | above 0 | fill 1
pill: ok | default 1
step: 1. NOT NULL | Column khali nahi reh sakta | focus: 0
step: 2. CHECK | qty > 0 true hona chahiye, 0 fail hai | focus: 1
step: 3. DEFAULT | Qty na do to engine 1 likhta hai | focus: 2
:::

### 2.1 NOT NULL and UNIQUE

:::steps
title: NOT NULL and UNIQUE
subtitle: Jaise NOT NULL and UNIQUE ko chhote example se trace karo
nodes: NOT NULL | '' | UNIQUE | UNIQUE NOT NULL
captions: shuru | check | result | edge
pill: ok | trace
step: 1. NOT NULL | ka matlab hai is column mein value honi hi chahiye. | focus: 0
step: 2. '' | NULL insert pe statement fail hoti hai. | focus: 1
step: 3. UNIQUE | Khaali string NULL nahi hai. | focus: 2
step: 4. UNIQUE NOT NULL | Woh ek value hai, isliye use rokta nahi. | focus: 3
:::

`NOT NULL` ka matlab hai is column mein value honi hi chahiye. NULL insert pe statement fail hoti hai. Khaali string `''` NULL nahi hai. Woh ek value hai, isliye `NOT NULL` use rokta nahi. `UNIQUE` ka matlab hai do rows mein same value na ho. SQLite `UNIQUE` column mein kai NULL jaane deta hai, kyunki NULL NULL ke barabar nahi hota. Isliye sirf `UNIQUE` candidate key nahi banata. Candidate ke liye `UNIQUE NOT NULL` chahiye, jaise `name` pe hai.

Duplicate primary key aur duplicate `UNIQUE` dono `UNIQUE constraint failed` kehte hain. `CHECK` aur foreign key alag line kehte hain, agle hisse mein. Yahan yaad rakho: rule tootne pe row save nahi hoti. Query error ke saath rukti hai. Aadhi row table mein nahi jaati.

### 2.2 CHECK and DEFAULT

`CHECK (qty > 0)` tab true hona chahiye jab row likhi jaaye. qty 0 ya negative pe message `CHECK constraint failed: qty > 0` aata hai. Row save nahi hoti. `DEFAULT 1` tab chalta hai jab `INSERT` us column ko chhod de. Aap qty 3 bhejo to 3 save hota hai, default nahi. `UPDATE` purani value ko default se nahi badalta. Default sirf missing insert ke liye hai.

Neeche pehli insert sirf `id` bhejti hai, isliye qty 1 hai. Doosri insert qty 3 bhejti hai, isliye qty 3 hai. Dono `CHECK` se guzarte hain, kyunki 1 aur 3 zero se bade hain. CASCADE wali table mein bhi yahi `CHECK` aur `DEFAULT` hain, lekin wahan har insert qty bhejti hai, isliye default wahan dikhta nahi.

```sql
CREATE TABLE item (
  id INT PRIMARY KEY,
  qty INT NOT NULL DEFAULT 1 CHECK (qty > 0)
);
INSERT INTO item (id) VALUES (1);
INSERT INTO item VALUES (2, 3);
SELECT id, qty FROM item ORDER BY id;
```

**Expected output**

```output
id|qty
1|1
2|3
```

## 3. Foreign key and ON DELETE CASCADE

:::company
name: IRCTC
hi: Ek system jaise IRCTC parent booking delete hone par child seat rows CASCADE se hata sakta hai. Yeh IRCTC ka booking code nahi hai.
en: A system like IRCTC could CASCADE child seat rows when the parent booking row is deleted. This is not IRCTC's booking code.
:::

:::steps
title: Delete the parent, drop the children
subtitle: Jaise IRCTC parent delete pe child seats hataaye
nodes: parent 1 | CASCADE | child 12
captions: Asha | drop 10, 11 | Rahul stays
pill: ok | one child
step: 1. Before | Child 10 aur 11 Asha pe hain, 12 Rahul pe hai | focus: 0
step: 2. Delete | Parent id 1 jaata hai, uske child saath jaate hain | focus: 1
step: 3. After | Sirf 12 | focus: 2
:::

### 3.1 The parent row must exist

:::steps
title: The parent row must exist
subtitle: Jaise The parent row must exist ko chhote example se trace karo
nodes: child.pid | parent.id | PRAGMA foreign_keys = ON | pid
captions: shuru | check | result | edge
pill: ok | trace
step: 1. child.pid | Foreign key ka matlab hai child ka column parent ki key ko point kare. | focus: 0
step: 2. parent.id | Yahan ko point karta hai. | focus: 1
step: 3. PRAGMA foreign_keys = ON | SQLite se yeh rule lagwata hai. | focus: 2
step: 4. pid | Bina pragma ke sqlite shell foreign key ko ignore kar sakta hai, aur child aisi parent id rakh sakta hai jo hai hi nahi. | focus: 3
:::

Foreign key ka matlab hai child ka column parent ki key ko point kare. Yahan `child.pid` `parent.id` ko point karta hai. `PRAGMA foreign_keys = ON` SQLite se yeh rule lagwata hai. Bina pragma ke sqlite shell foreign key ko ignore kar sakta hai, aur child aisi parent id rakh sakta hai jo hai hi nahi. Is folder ka runner pragma pehle se on karta hai. Script mein line isliye hai taaki aap use dekho, aur shell mein paste karo to rule on rahe.

Parent na ho aur child `pid` 1 ho, to message `FOREIGN KEY constraint failed` aata hai. Row save nahi hoti. Yeh `CHECK` se alag line hai, lekin dono mein "constraint failed" hai. Duplicate primary key ki line alag hai: `UNIQUE constraint failed`.

### 3.2 CASCADE removes the matching children

Delete se pehle teen child hain. 10 ka pid 1 hai, qty 2, yeh Asha hai. 11 ka pid 1 hai, qty 1, yeh bhi Asha hai. 12 ka pid 2 hai, qty 3, yeh Rahul hai. `DELETE FROM parent WHERE id = 1` Asha ko hataata hai. `ON DELETE CASCADE` un child ko bhi hataata hai jinka pid 1 hai. 10 aur 11 jaate hain. 12 Rahul pe hai, Rahul delete nahi hua, isliye 12 rehta hai. Result `12|2|3` hai.

qty 0 is table mein `CHECK` se fail hota. Insert mein qty chhod do to `DEFAULT 1` lagta hai. Is script ki inserts qty bhejti hain, isliye default yahan chalta nahi. Woh pichhli `item` query mein dikh chuka hai.

```sql
PRAGMA foreign_keys = ON;
CREATE TABLE parent (
  id INT PRIMARY KEY,
  name TEXT NOT NULL UNIQUE,
  code TEXT
);
CREATE TABLE child (
  id INT PRIMARY KEY,
  pid INT,
  qty INT NOT NULL DEFAULT 1 CHECK (qty > 0),
  FOREIGN KEY (pid) REFERENCES parent(id) ON DELETE CASCADE
);
INSERT INTO parent (id, name) VALUES (1,'Asha'),(2,'Rahul');
INSERT INTO child (id, pid, qty) VALUES (10,1,2),(11,1,1),(12,2,3);
DELETE FROM parent WHERE id = 1;
SELECT id, pid, qty FROM child ORDER BY id;
```

**Expected output**

```output
id|pid|qty
12|2|3
```

`name` is table mein `UNIQUE NOT NULL` hai. Wahi alternate key hai jo pehle section mein thi. `id` primary hai. `code` key nahi hai.

```java CascadeLeft.java run
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.Statement;

public class CascadeLeft {
    static Connection open() throws Exception {
        return DriverManager.getConnection("jdbc:h2:mem:CascadeLeft;DB_CLOSE_DELAY=-1", "sa", "");
    }
    static String cell(ResultSet rs, int i) throws Exception {
        String value = rs.getString(i);
        return rs.wasNull() ? "NULL" : value;
    }

    public static void main(String[] args) throws Exception {
        // ON DELETE CASCADE on H2. After parent 1 is deleted, child 12 remains.
        try (Connection c = open(); Statement st = c.createStatement()) {
            st.execute("CREATE TABLE parent (id INT PRIMARY KEY)");
            st.execute("CREATE TABLE child (id INT PRIMARY KEY, pid INT, qty INT, FOREIGN KEY (pid) REFERENCES parent(id) ON DELETE CASCADE)");
            st.execute("INSERT INTO parent VALUES (1), (2)");
            try (PreparedStatement ps = c.prepareStatement("INSERT INTO child (id, pid, qty) VALUES (?, ?, ?)")) {
                ps.setInt(1, 11); ps.setInt(2, 1); ps.setInt(3, 1); ps.executeUpdate();
                ps.setInt(1, 12); ps.setInt(2, 2); ps.setInt(3, 3); ps.executeUpdate();
            }
            try (PreparedStatement ps = c.prepareStatement("DELETE FROM parent WHERE id = ?")) {
                ps.setInt(1, 1);
                ps.executeUpdate();
            }
            try (PreparedStatement ps = c.prepareStatement("SELECT id, pid, qty FROM child ORDER BY id");
                 ResultSet rs = ps.executeQuery()) {
                while (rs.next()) System.out.println(rs.getInt(1) + "|" + rs.getInt(2) + "|" + rs.getInt(3));
            }
        }
    }

}
```

**Expected output**

```output
12|2|3
```

## 4. ON DELETE SET NULL and RESTRICT

:::company
name: Ola
hi: Ek system jaise Ola driver row delete hone par trip row ko SET NULL se rakh sakta hai. Yeh Ola ka trip table nahi hai.
en: A system like Ola could SET NULL on a trip row when the driver row is deleted. This is not Ola's trip table.
:::

:::steps
title: Keep the child, clear the link
subtitle: Jaise Ola driver delete pe trip row rakhe
nodes: delete parent | SET NULL | child stays
captions: Asha gone | pid NULL | id 10
pill: warn | delete blocked
step: 1. SET NULL | Child 10 rehta hai, pid NULL ho jaata hai | focus: 1
step: 2. Nullable | pid NOT NULL ho to SET NULL fail hota hai | focus: 1
step: 3. RESTRICT | Child bacha ho to parent delete nahi hota | focus: 2
step: 4. delete parent | Yeh node delete parent hai. Picture mein iska kaam Asha gone hai. | focus: 0
:::

### 4.1 SET NULL keeps the row

:::steps
title: SET NULL keeps the row
subtitle: Jaise SET NULL keeps the row ko chhote example se trace karo
nodes: ON DELETE SET NULL | pid | 10/NULL | SET NULL
captions: shuru | check | result | edge
pill: ok | trace
step: 1. ON DELETE SET NULL | parent ke delete pe child ko nahi hataata. | focus: 0
step: 2. pid | Woh mein NULL likh deta hai. | focus: 1
step: 3. 10/NULL | Is script mein parent 1 Asha hai, child 10 usi ko point karta hai. | focus: 2
step: 4. SET NULL | Delete ke baad child ki id 10 rehti hai aur pid NULL hai. | focus: 3
:::

`ON DELETE SET NULL` parent ke delete pe child ko nahi hataata. Woh `pid` mein NULL likh deta hai. Is script mein parent 1 Asha hai, child 10 usi ko point karta hai. Delete ke baad child ki id 10 rehti hai aur pid NULL hai. Output `10|NULL` hai. Link toot gaya, row bachi.

`SET NULL` tabhi chal sakta hai jab `pid` NULL allow kare. Agar `pid` `NOT NULL` ho, to wahi delete fail hota hai. Message `NOT NULL constraint failed: child.pid` aata hai. Parent row rehti hai, child row bhi purane pid ke saath rehti hai. Isliye `SET NULL` wali column ko nullable chhodo. CASCADE wale script mein pid nullable hai, lekin action CASCADE hai, NULL likhta nahi.

```sql
PRAGMA foreign_keys = ON;
CREATE TABLE parent (id INT PRIMARY KEY, name TEXT NOT NULL);
CREATE TABLE child (
  id INT PRIMARY KEY,
  pid INT REFERENCES parent(id) ON DELETE SET NULL
);
INSERT INTO parent VALUES (1,'Asha');
INSERT INTO child VALUES (10,1);
DELETE FROM parent WHERE id = 1;
SELECT id, pid FROM child;
```

**Expected output**

```output
id|pid
10|NULL
```

```java SetNullPid.java run
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.Statement;

public class SetNullPid {
    static Connection open() throws Exception {
        return DriverManager.getConnection("jdbc:h2:mem:SetNullPid;DB_CLOSE_DELAY=-1", "sa", "");
    }
    static String cell(ResultSet rs, int i) throws Exception {
        String value = rs.getString(i);
        return rs.wasNull() ? "NULL" : value;
    }

    public static void main(String[] args) throws Exception {
        // ON DELETE SET NULL on H2 clears pid and the child row stays
        try (Connection c = open(); Statement st = c.createStatement()) {
            st.execute("CREATE TABLE parent (id INT PRIMARY KEY)");
            st.execute("CREATE TABLE child (id INT PRIMARY KEY, pid INT, FOREIGN KEY (pid) REFERENCES parent(id) ON DELETE SET NULL)");
            st.execute("INSERT INTO parent VALUES (1)");
            try (PreparedStatement ps = c.prepareStatement("INSERT INTO child (id, pid) VALUES (?, ?)")) {
                ps.setInt(1, 7); ps.setInt(2, 1); ps.executeUpdate();
            }
            try (PreparedStatement ps = c.prepareStatement("DELETE FROM parent WHERE id = ?")) {
                ps.setInt(1, 1); ps.executeUpdate();
            }
            try (PreparedStatement ps = c.prepareStatement("SELECT pid FROM child WHERE id = ?")) {
                ps.setInt(1, 7);
                try (ResultSet rs = ps.executeQuery()) {
                    rs.next();
                    System.out.println(cell(rs, 1));
                }
            }
        }
    }

}
```

**Expected output**

```output
NULL
```

### 4.2 RESTRICT and NO ACTION reject the delete

`ON DELETE RESTRICT` aur `ON DELETE NO ACTION` parent ko tab delete nahi karne dete jab koi child ab bhi us parent ko point karta ho. `PRAGMA foreign_keys = ON` ke saath dono reject karte hain. Message `FOREIGN KEY constraint failed` aata hai. Parent row rehti hai. Child row bhi rehti hai. CASCADE ki tarah child gayab nahi hota, aur SET NULL ki tarah pid NULL nahi hota.

Farq tab hai jab constraint deferred ho. `RESTRICT` turant rokta hai, chahe check baad mein likha ho. `NO ACTION` check ke waqt dekhta hai, isliye ek hi transaction mein pehle child hat jaaye to baad mein parent delete ho sakta hai. Ordinary SQLite mein foreign key deferred nahi hoti. Isliye dono ka result wahi hai: child bacha ho to parent delete reject hota hai, aur parent row wahi ki wahi rehti hai. Action likho. Khali foreign key bhi isi reject pe aati hai, kyunki default action `NO ACTION` hai.

## 5. Composite keys and violations

:::company
name: Flipkart
hi: Ek system jaise Flipkart order id aur line number ko milakar composite primary key bana sakta hai. Yeh Flipkart ka order line table nahi hai.
en: A system like Flipkart could make a composite primary key from order id and line number. This is not Flipkart's order line table.
:::

:::steps
title: Two columns, one key
subtitle: Jaise Flipkart order aur line ko ek key banaye
nodes: student | course | pair
captions: may repeat | may repeat | unique
pill: warn | statement fails
step: 1. Pair | Asha SQL ek baar hai, Asha Java alag hai | focus: 0
step: 2. Super | Pair plus mark bhi unique hai, par minimal nahi | focus: 1
step: 3. Fail | Duplicate pair ya CHECK ya foreign key statement rokta hai | focus: 2
:::

### 5.1 A key made of two columns

:::steps
title: A key made of two columns
subtitle: Jaise A key made of two columns ko chhote example se trace karo
nodes: PRIMARY KEY (student, course | student | course | ORDER BY student, course
captions: shuru | check | result | edge
pill: ok | trace
step: 1. PRIMARY KEY (student, course | Composite key ka matlab hai key do ya usse zyada columns ki hai. | focus: 0
step: 2. student | ka matlab hai yeh pair unique hai. | focus: 1
step: 3. course | akela repeat ho sakta hai. | focus: 2
step: 4. ORDER BY student, course | akela repeat ho sakta hai. | focus: 3
:::

Composite key ka matlab hai key do ya usse zyada columns ki hai. `PRIMARY KEY (student, course)` ka matlab hai yeh pair unique hai. `student` akela repeat ho sakta hai. `course` akela repeat ho sakta hai. Pair repeat nahi ho sakta. Neeche Asha do baar hai, kyunki course Java aur SQL alag hain. SQL do baar hai, kyunki student Asha aur Rahul alag hain. `ORDER BY student, course` Java ko SQL se pehle rakhta hai, isliye Asha Java pehle aati hai.

`(student, course)` candidate hai, kyunki dono mein se ek hatao to uniqueness toot jaati hai. `(student, course, mark)` super key hai, kyunki pair pehle se unique hai aur mark extra hai. Yeh candidate nahi hai, kyunki mark hataane ke baad bhi pair unique rehta hai. Super key candidate se bada ho sakta hai. Candidate minimal hota hai.

```sql
CREATE TABLE seat (
  student TEXT NOT NULL,
  course TEXT NOT NULL,
  mark INT,
  PRIMARY KEY (student, course)
);
INSERT INTO seat VALUES ('Asha','SQL',80),('Asha','Java',70),('Rahul','SQL',75);
SELECT student, course, mark FROM seat ORDER BY student, course;
```

**Expected output**

```output
student|course|mark
Asha|Java|70
Asha|SQL|80
Rahul|SQL|75
```

### 5.2 What a violation does

:::steps
title: What a violation does
subtitle: Jaise What a violation does ko chhote example se trace karo
nodes: UNIQUE constraint failed | CHECK | CHECK constraint failed | pid
captions: shuru | check | result | edge
pill: ok | trace
step: 1. UNIQUE constraint failed | Violation ka matlab hai statement rule todti hai, phir engine use reject karta hai. | focus: 0
step: 2. CHECK | Galat row save nahi hoti. | focus: 1
step: 3. CHECK constraint failed | Jo pehle se sahi tha, woh rehta hai. | focus: 2
step: 4. pid | Duplicate primary key pe message aata hai. | focus: 3
:::

Violation ka matlab hai statement rule todti hai, phir engine use reject karta hai. Galat row save nahi hoti. Jo pehle se sahi tha, woh rehta hai. Duplicate primary key pe message `UNIQUE constraint failed` aata hai. `CHECK` pe `CHECK constraint failed` aata hai. Foreign key pe, chahe galat `pid` ho ya `ON DELETE RESTRICT` parent ko child ke rehte hataaye, message `FOREIGN KEY constraint failed` aata hai. In teeno mein "constraint failed" shabd hai. `UNIQUE` wali line alag shuru hoti hai.

`ON DELETE RESTRICT` fail ho to parent row rehti hai. `SET NULL` us column pe jo `NOT NULL` hai, message `NOT NULL constraint failed` aata hai, aur parent phir bhi rehta hai. In failing statements ko is chapter ki checked SQL mein nahi daala gaya, kyunki runner unhe error maanta hai. Message yahan prose mein hain, taaki aap unhe pehchaan sako. Bada rollback [Transactions & ACID](../transactions-acid/) mein hai.

> Yaad rakho: candidate minimal hota hai. Primary chuna hua candidate hai. Alternate baaki candidate hai. `NOT IN` jaisa NULL trap yahan nahi hai. Yahan NULL `UNIQUE` mein kai baar ja sakta hai, isliye key ke saath `NOT NULL` likho. Child bacha ho to `RESTRICT` parent ko nahi hatata.

## Summary

- **1. Super key, candidate key, primary, alternate.** Super key koi bhi column set hai jo row ko unique banaye.
- **2. NOT NULL, UNIQUE, CHECK, and DEFAULT.** `NOT NULL` ka matlab hai is column mein value honi hi chahiye.
- **3. Foreign key and ON DELETE CASCADE.** Foreign key ka matlab hai child ka column parent ki key ko point kare.
- **4. ON DELETE SET NULL and RESTRICT.** `ON DELETE SET NULL` parent ke delete pe child ko nahi hataata.
- **5. Composite keys and violations.** Composite key ka matlab hai key do ya usse zyada columns ki hai.
- candidate minimal hota hai. Primary chuna hua candidate hai. Alternate baaki candidate hai. `NOT IN` jaisa NULL trap yahan nahi hai. Yahan NULL `UNIQUE` mein kai baar ja sakta hai, isliye key ke saath `NOT NULL` likho. Child bacha ho to `RESTRICT` parent ko nahi hatata.
## Practice Questions

1. `(id)` candidate kyun hai, aur `(id, code)` super key hokar bhi candidate kyun nahi hai?

:::answer
`(id)`, `(id, code)` se shuru karo. Key ka matlab hai columns ka aisa set jo ek row ko baaki rows se alag pehchane. Constraint ka matlab hai woh rule jo engine likh kar rakhta hai, application ke code se pehle. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

2. `name` alternate key kyun hai? Sirf `UNIQUE` candidate ke liye kaafi kyun nahi hai?

:::answer
`name`, `UNIQUE` se shuru karo. `NOT NULL` ka matlab hai is column mein value honi hi chahiye. Woh ek value hai, isliye `NOT NULL` use rokta nahi. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

3. qty na do to kaun si value save hoti hai? qty 0 pe kaun sa message aata hai?

:::answer
Sawal ke sample se shuru karo. `CHECK (qty > 0)` tab true hona chahiye jab row likhi jaaye. qty 0 ya negative pe message `CHECK constraint failed: qty > 0` aata hai. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

4. CASCADE se pehle kaun se child Asha pe hain, aur delete ke baad kaun si row bachti hai?

:::answer
Sawal ke sample se shuru karo. Key ka matlab hai columns ka aisa set jo ek row ko baaki rows se alag pehchane. Constraint ka matlab hai woh rule jo engine likh kar rakhta hai, application ke code se pehle. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

5. `SET NULL` ke baad pid kya hai? `pid` agar `NOT NULL` ho to delete kyun fail hota hai?

:::answer
`SET NULL`, `pid`, `NOT NULL` se shuru karo. `SET NULL` tabhi chal sakta hai jab `pid` NULL allow kare. Agar `pid` `NOT NULL` ho, to wahi delete fail hota hai. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

6. `RESTRICT` aur `NO ACTION` ordinary SQLite mein parent delete ko kyun reject karte hain? Parent row rehti hai ya nahi?

:::answer
`RESTRICT`, `NO ACTION` se shuru karo. `RESTRICT` turant rokta hai, chahe check baad mein likha ho. `NO ACTION` check ke waqt dekhta hai, isliye ek hi transaction mein pehle child hat jaaye to baad mein parent delete ho sakta hai. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

## Assignment

`CascadeLine.java` likho. Pehli line `12|2|3` print karo. Yeh woh child hai jo CASCADE ke baad bachta hai. Doosri line `NULL` print karo. Yeh SET NULL ke baad wala pid hai. Public class aur file ka naam same rakho. `System.in` mat use karo. Dono SQL scripts chala ke in lines se milao.

```text
12|2|3
NULL
```

## Q&A

:::qa
Super key, candidate key, primary key, aur alternate key ka farak kya hai?
---
Super key koi bhi aisa set hai jo row ko unique pehchane. `(id)` super key hai. `(id, code)` bhi hai, kyunki extra column uniqueness ko nahi todta. Candidate key minimal super key hai. Ek column bhi hatao to set unique nahi rehta. `(id, code)` candidate nahi hai, kyunki `code` ke bina `(id)` kaafi hai. Yahi minimal hone ka matlab hai.

Primary key woh ek candidate hai jise table ki pehchaan chuna gaya. Yahan woh `id` hai. Alternate key baaki candidate hai. `name` par `UNIQUE NOT NULL` hai, isliye woh candidate hai, aur primary nahi chuna gaya, isliye alternate hai. `code` alternate nahi hai. Woh unique hai hi nahi, aur NULL bhi ho sakta hai.
:::

:::qa
SQLite primary key pe NULL kyun aa sakta hai?
---
SQL standard kehta hai primary key NULL nahi ho sakti aur duplicate nahi ho sakti. SQLite `INTEGER PRIMARY KEY` pe NOT NULL pakadta hai. `INT PRIMARY KEY` purani quirk hai. Us par NULL insert ho sakta hai. Is chapter ki scripts NULL id daalti nahi, lekin column type `INT` hai. Apni table mein `INTEGER PRIMARY KEY` likho, ya `NOT NULL` saath likho, taaki NULL ruke.

Duplicate alag rule hai, aur woh is quirk se nahi bachta. Doosri baar wahi id daalne pe `UNIQUE constraint failed` aata hai aur nayi row save nahi hoti. `name` pe `UNIQUE NOT NULL` likha hai, isliye woh column NULL bhi nahi leta aur duplicate bhi nahi leta. Wahi use alternate key banata hai.
:::

:::qa
CHECK aur DEFAULT ek saath kaise chalte hain?
---
`CHECK (qty > 0)` har likhi jaane wali value pe lagta hai. 0 aur negative fail hote hain. Message `CHECK constraint failed: qty > 0` hota hai. Row save nahi hoti. `DEFAULT 1` tab bharta hai jab `INSERT` qty column ko chhod de. Aap 3 bhejo to 3 save hota hai. Default purani row ko `UPDATE` pe nahi badalta.

Dono saath reh sakte hain, kyunki default 1 check se guzarta hai. Agar default 0 hota, to missing insert bhi check pe fail hota. Isliye default ko wahi value do jo check true kare. `NOT NULL` ke saath default isliye useful hai kyunki column khali nahi reh sakta, aur aap har insert mein number nahi likhna chahte.
:::

:::qa
PRAGMA foreign_keys = ON kyun likha hai?
---
SQLite foreign key ko tab tak ignore karta hai jab tak yeh pragma on na ho. Bina iske child aisi `pid` rakh sakta hai jiska parent hai hi nahi, aur parent delete ho sakta hai jab child ab bhi use point kare. Rule likha hua bhi soya rehta hai. Is folder ka runner script se pehle pragma on kar deta hai. Phir bhi script mein line hai, taaki aap shell mein paste karo to rule on dikhe.

Pragma on hone ke baad galat `pid` pe `FOREIGN KEY constraint failed` aata hai. `ON DELETE CASCADE`, `SET NULL`, aur `RESTRICT` bhi isi switch ke baad sach mein chalte hain. Pragma off ho to action ki line bhi kaam nahi karti. Test mein pragma ko script ke saath rakho, taaki result us shell pe depend na kare jahan pragma band ho.
:::

:::qa
CASCADE, SET NULL, aur RESTRICT mein kya rehta hai?
---
`CASCADE` parent ke saath matching child ko hata deta hai. Asha delete hoti hai to child 10 aur 11 jaate hain. Child 12 Rahul pe hai, isliye `12|2|3` bachta hai. `SET NULL` child ko rakhta hai aur `pid` mein NULL likhta hai, isliye `10|NULL` aata hai. `pid` `NOT NULL` ho to yeh likh nahi sakta, message `NOT NULL constraint failed` aata hai, aur parent rehta hai.

`RESTRICT` aur ordinary `NO ACTION` child ke rehte parent delete ko reject karte hain. Message `FOREIGN KEY constraint failed` hota hai. Parent row rehti hai, child bhi rehta hai. Deferred constraint pe `NO ACTION` check tak intezaar kar sakta hai aur `RESTRICT` turant rokta hai. Yahan foreign key deferred nahi hai, isliye dono parent ko chhodte nahi.
:::

:::qa
Composite key mein kaun si value repeat ho sakti hai?
---
Composite primary key `(student, course)` pair ko unique banati hai. Student akela repeat ho sakta hai. Asha Java aur Asha SQL dono sahi hain. Course akela repeat ho sakta hai. Asha SQL aur Rahul SQL dono sahi hain. Wahi pair do baar nahi ho sakta. Doosri Asha SQL pe `UNIQUE constraint failed` aata hai, kyunki primary key uniqueness `UNIQUE` ki line se fail hoti hai.

Pair candidate hai, kyunki ek column hatao to do Asha ya do SQL alag na padhein. Pair plus `mark` super key hai, candidate nahi, kyunki mark extra hai. Super key koi bhi unique set hai, candidate uska minimal roop hai. Order `ORDER BY student, course` se aaya hai, key ke order se nahi.
:::
