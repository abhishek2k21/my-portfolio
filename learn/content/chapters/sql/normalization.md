---
title: Normalization
slug: normalization
section: sql
description: Anomalies, 1NF, 2NF, 3NF, BCNF, aur denormalize kab karte hain.
tags: [sql, normalization, 3nf, bcnf, anomaly]
---

## Introduction

Normalization ka matlab hai ek fact ko ek jagah rakhna. Jab fact do rows pe copy ho, update ek copy ko badal kar doosri ko chhod sakta hai. Insert us fact ko tab tak nahi likh sakta jab tak koi student na aa jaye. Delete signup ke saath instructor ka phone bhi mita sakta hai. In teen ko anomalies kehte hain: update, insert, aur delete.

Is chapter mein paanch sawal hain. Registration table anomalies kaise dikhati hai? 1NF (first normal form) atomic cell kyun maangta hai, aur `Rahul, Neha` do rows kyun bante hain? 2NF (second normal form) partial dependency ko composite key pe kyun rokta hai? 3NF (third normal form) transitive phone ko kyun alag karta hai, aur BCNF (Boyce-Codd normal form) ek chhoti kahani mein kahan alag hai? Denormalize kab padhai tez karta hai, aur view stored copy kyun nahi hai?

Scripts SQLite pe chalti hain. `8888` aur `9999` lesson digits hain, asli phone nahi. Join [Joins](../joins/) mein gehra hai. Foreign key [Keys & Constraints](../keys-constraints/) mein hai. View [Views & Stored Procedures](../views-stored-procedures/) mein hai.

## 1. Insert, update, and delete anomalies

:::company
name: Swiggy
hi: Swiggy yeh khule mein karta hai: customer khana order karta hai, restaurant accept karta hai, aur delivery partner wahi order le jaata hai. Diagram yahi dikhata hai: student, course, instructor, aur phone ek hi row mein rakhta hai, aur phone do baar likhta hai.
en: Swiggy stores student, course, instructor, and phone on one row, and store the phone twice. In public, a customer places a food order, the restaurant accepts it, and a delivery partner carries that order.
:::

:::steps
title: One fact, two copies
subtitle: Jaise Swiggy Meera ka phone do signup rows pe likhe
nodes: two phones | update | delete
captions: copy | drift | gone
pill: bad | copied
step: 1. two phones | two phones: Ek copy badlo, doosri purani reh jaati hai | focus: 0
step: 2. Insert | Kabir bina student ke row nahi paata | focus: 1
step: 3. Delete | Asha ki Java row ke saath phone bhi jaata hai | focus: 2
:::

### 1.1 The registration table

:::steps
title: The registration table
subtitle: Jaise The registration table ko chhote example se trace karo
nodes: reg | (student, course) | ORDER BY course, student | 9999
captions: shuru | check | result | edge
pill: ok | trace
step: 1. reg | Ek student ek course mein ek baar hai. | focus: 0
step: 2. (student, course) | Columns instructor aur phone bhi usi row pe hain. | focus: 1
step: 3. ORDER BY course, student | Insert order SQL, SQL, Java hai. | focus: 2
step: 4. 9999 | Java ko pehle lata hai, kyunki J, S se pehle aata hai, aur SQL ke andar Asha, Rahul se pehle aata hai. | focus: 3
:::

Table `reg` ki key `(student, course)` hai. Ek student ek course mein ek baar hai. Columns instructor aur phone bhi usi row pe hain. Insert order SQL, SQL, Java hai. `ORDER BY course, student` Java ko pehle lata hai, kyunki J, S se pehle aata hai, aur SQL ke andar Asha, Rahul se pehle aata hai. Output wahi order hai.

```sql
CREATE TABLE reg (
  student TEXT NOT NULL,
  course TEXT NOT NULL,
  instructor TEXT NOT NULL,
  phone TEXT NOT NULL,
  PRIMARY KEY (student, course)
);
INSERT INTO reg VALUES
  ('Asha','SQL','Meera','9999'),
  ('Rahul','SQL','Meera','9999'),
  ('Asha','Java','Kabir','8888');
SELECT student, course, instructor, phone FROM reg ORDER BY course, student;
```

**Expected output**

```output
student|course|instructor|phone
Asha|Java|Kabir|8888
Asha|SQL|Meera|9999
Rahul|SQL|Meera|9999
```

Meera ka phone `9999` do rows pe hai: Asha/SQL aur Rahul/SQL. Kabir ka phone `8888` ek row pe hai: Asha/Java. Yeh lesson digits hain. Teen facts hain: Asha SQL padhti hai, Rahul SQL padhta hai, Asha Java padhti hai. Instructor aur phone un facts ke saath chipak gaye hain.

### 1.2 Three ways the copy breaks

Update anomaly: Meera ka phone ek fact hai, do copies mein pada hai. Ek copy badal do aur doosri mat badalna. Do SQL rows Meera ke baare mein alag bolengi. Table jhoot bolne lagegi, error ke bina.

Insert anomaly: Kabir ko tab tak row nahi milti jab tak koi student Java mein na aa jaye. Primary key student aur course dono maangti hai. Instructor akela is table mein ghar nahi hai. Naya instructor, bina class ke, likha hi nahi ja sakta.

Delete anomaly: Asha ki Java row akeli Kabir ko jaanti hai. Woh signup delete karo aur Kabir ka phone bhi mit jaata hai. Aapne enrollment hatayi thi, instructor ka number nahi. Teen anomalies isi ek table se nikalte hain.

```java PhoneCopies.java run
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.Statement;

public class PhoneCopies {
    static Connection open() throws Exception {
        return DriverManager.getConnection("jdbc:h2:mem:PhoneCopies;DB_CLOSE_DELAY=-1", "sa", "");
    }
    static String cell(ResultSet rs, int i) throws Exception {
        String value = rs.getString(i);
        return rs.wasNull() ? "NULL" : value;
    }

    public static void main(String[] args) throws Exception {
        // Meera's lesson phone is stored on two rows before the split
        try (Connection c = open(); Statement st = c.createStatement()) {
            st.execute("CREATE TABLE reg (id INT PRIMARY KEY, phone VARCHAR(20))");
            try (PreparedStatement ps = c.prepareStatement("INSERT INTO reg (id, phone) VALUES (?, ?)")) {
                ps.setInt(1, 1); ps.setString(2, "999"); ps.executeUpdate();
                ps.setInt(1, 2); ps.setString(2, "999"); ps.executeUpdate();
            }
            try (PreparedStatement ps = c.prepareStatement("SELECT COUNT(*) FROM reg WHERE phone = ?")) {
                ps.setString(1, "999");
                try (ResultSet rs = ps.executeQuery()) {
                    rs.next();
                    System.out.println("phone");
                    System.out.println(rs.getInt(1));
                }
            }
        }
    }

}
```

**Expected output**

```output
phone
2
```

## 2. First normal form

:::company
name: Netflix
hi: Netflix yeh khule mein karta hai: viewer play dabata hai aur woh title stream hona shuru hota hai. Diagram yahi dikhata hai: ek cell mein do naam Rahul, Neha rakhta hai, jo 1NF todta hai kyunki cell atomic nahi rehta.
en: Netflix stores two names in one cell as Rahul, Neha, which breaks 1NF because the cell is not atomic. In public, a viewer presses play and that title starts streaming.
:::

:::steps
title: One cell, one value
subtitle: Jaise Netflix ek cell ko do students mein na baante
nodes: Rahul, Neha | two rows | one value
captions: list | split | atomic
pill: warn | 1NF
step: 1. Cell | Rahul, Neha do log hain, ek value nahi | focus: 0
step: 2. Rows | Har student ki apni row | focus: 1
step: 3. reg | Upar wali table pehle se 1NF mein hai | focus: 2
:::

### 2.1 Atomic cells

:::steps
title: Atomic cells
subtitle: Jaise Atomic cells ko chhote example se trace karo
nodes: phone1 | phone2 | Rahul, Neha | 9999
captions: shuru | check | result | edge
pill: ok | trace
step: 1. phone1 | 1NF ka matlab hai har cell atomic ho, aur repeating group na ho. | focus: 0
step: 2. phone2 | Atomic ka matlab yahan yeh hai ki cell ek value hai, list nahi. | focus: 1
step: 3. Rahul, Neha | Sawal "Rahul ki row kahan hai" equality se milna chahiye. | focus: 2
step: 4. 9999 | Repeating group ka matlab hai ek hi tarah ki kai values ek cell mein, ya phone1, phone2 jaise columns. | focus: 3
:::

1NF ka matlab hai har cell atomic ho, aur repeating group na ho. Atomic ka matlab yahan yeh hai ki cell ek value hai, list nahi. Sawal "Rahul ki row kahan hai" equality se milna chahiye. Repeating group ka matlab hai ek hi tarah ki kai values ek cell mein, ya `phone1`, `phone2` jaise columns. Dono 1NF todte hain.

Cell `Rahul, Neha` do students hain. Use do rows banana padta hai: ek Rahul ke course ki, ek Neha ke course ki. Comma se juda hua naam ek student nahi hai. Phone `9999` ek value hai, chahe usme chaar digits hon. Digits ka hona list nahi hai. Do naam list hain.

### 2.2 The script is already one value per cell

Upar wali `reg` 1NF mein hai. Har cell ek student, ek course, ek instructor, ya ek phone hai. `Rahul, Neha` us script mein nahi hai. 1NF todne wala example alag hai, shabdon mein. Script 2NF aur 3NF todti hai, jo agle sections hain. Normal forms seedhi seedhi nahi chadhte: 1NF theek ho sakta hai aur 2NF phir bhi toota ho sakta hai. Is table ke saath wahi hua hai.

`ORDER BY` ne teen alag rows dikhayi hain. Koi cell do logon ka naam nahi chhupa raha. Anomaly copy ki wajah se hai, list ki wajah se nahi. Dono problems ko ek naam mat do.

## 3. Second normal form

:::company
name: IRCTC
hi: IRCTC signup ko viewer aur title se key kare, jabki host sirf title pe depend kare. Yeh partial dependency hai. Yeh khule mein dikhta hai: passenger train book karta hai aur site us booking ka PNR dikhati hai.
en: IRCTC keys a signup by viewer and title while the host depends only on the title. That is a partial dependency. In public, a passenger books a train and the site shows that booking's PNR.
:::

:::steps
title: The key is two columns
subtitle: Jaise IRCTC host ko title se jaane, viewer se nahi
nodes: student | course | instructor
captions: part | part | only course
pill: warn | 2NF
step: 2. Whole key | Student aur course milkar row pakadte hain | focus: 1
step: 3. Part | Course akela instructor bata deta hai | focus: 2
step: 3. Split | Course alag table, enroll alag table | focus: 2
step: 1. student | "The key is two columns" mein student pehla stop hai, course se pehle. Neeche likha "part" batata hai ki is stop pe kya dekhna hai: student ka matlab yahan part hai. | focus: 0
:::

### 3.1 Partial dependency

:::steps
title: Partial dependency
subtitle: Jaise Partial dependency ko chhote example se trace karo
nodes: (student, course) | Partial | dependency
captions: shuru | check | result
pill: ok | trace
step: 1. (student, course) | 2NF tab sawal hai jab primary key composite ho, yaani do ya zyada columns. | focus: 0
step: 2. Partial | Partial dependency ka matlab hai koi non-key column key ke sirf ek hisse pe depend kare, poori key pe nahi. | focus: 1
step: 3. dependency | Instructor course pe depend karta hai. | focus: 2
:::

2NF tab sawal hai jab primary key composite ho, yaani do ya zyada columns. Yahan key `(student, course)` hai. Partial dependency ka matlab hai koi non-key column key ke sirf ek hisse pe depend kare, poori key pe nahi. Instructor course pe depend karta hai. Student ka naam jaane bina course SQL ka instructor Meera hai, aur course Java ka instructor Kabir hai. Is lesson mein yahi rule hai.

Asha ke do courses hain, do instructors hain. Student akela instructor nahi bataata. Course akela bataata hai. Isliye instructor poori key pe nahi, key ke ek hisse pe hai. Yeh 2NF todta hai. 2NF kehta hai har non-key column poori key pe depend kare.

### 3.2 The shape of the fix, before the phone

Fix ka pehla tukda: `course(name, instructor)` aur `enroll(student, course)`. SQL ka instructor ek baar course row pe likha jaata hai. Asha aur Rahul sirf enroll mein aate hain. Instructor ki copy har student pe nahi hoti.

Phone abhi bhi galat jagah hai agar woh course pe chipka rahe, kyunki phone instructor pe depend karta hai, course pe seedha nahi. Woh 3NF hai, agla section. 2NF sirf itna kehta hai ki instructor ko course ke saath rakho, student ke saath repeat mat karo. Teen tables ka script agle section mein hai, phone ke saath.

## 4. Third normal form and BCNF

:::company
name: Uber
hi: Uber phone ko instructor pe latka hai, course pe seedha nahi. Yeh transitive dependency hai. Yeh khule mein dikhta hai: rider trip maangta hai aur paas ka driver accept karta hai.
en: Uber hangs the phone off the instructor rather than off the course. That is a transitive dependency. In public, a rider requests a trip and a nearby driver accepts it.
:::

:::steps
title: Phone follows the instructor
subtitle: Jaise Uber phone ko instructor ki ek row pe rakhe
nodes: key | instructor | phone
captions: enroll | course | once
pill: ok | one phone
step: 2. Transitive | Key instructor batati hai, instructor phone | focus: 1
step: 2. Split | instructor table phone ek baar rakhti hai | focus: 1
step: 3. JOIN | Wahi teen facts wapas dikhte hain | focus: 2
step: 1. key | "Phone follows the instructor" mein key pehla stop hai, instructor se pehle. Neeche likha "enroll" batata hai ki is stop pe kya dekhna hai: key ka matlab yahan enroll hai. | focus: 0
:::

### 4.1 Transitive dependency, then the same three facts

:::steps
title: Transitive dependency, then the same three facts
subtitle: Jaise Transitive dependency, then the same three facts ko chhote example se trace karo
nodes: (student, course) | instructor(name, phone) | course(name, instructor) | enroll(student, course)
captions: shuru | check | result | edge
pill: ok | trace
step: 1. (student, course) | 3NF ka matlab hai transitive dependency na ho. | focus: 0
step: 2. instructor(name, phone) | Transitive ka matlab hai A, B ko bataye aur B, C ko bataye, isliye A, C ko bhi bata de, lekin C seedha A pe na ho. | focus: 1
step: 3. course(name, instructor) | Yahan instructor batata hai, aur instructor phone batata hai. | focus: 2
step: 4. enroll(student, course) | Phone key pe seedha nahi hai. | focus: 3
:::

3NF ka matlab hai transitive dependency na ho. Transitive ka matlab hai A, B ko bataye aur B, C ko bataye, isliye A, C ko bhi bata de, lekin C seedha A pe na ho. Yahan `(student, course)` instructor batata hai, aur instructor phone batata hai. Phone key pe seedha nahi hai. Woh instructor pe hai. Meera ka phone do enrollment rows pe isliye do baar pada, kyunki Meera do students ko SQL padhati hai.

3NF kehta hai non-key column key pe depend kare, poori key pe, aur sirf key pe. Phone instructor pe depend karta hai, jo khud non-key hai is galat table mein. Fix: `instructor(name, phone)`, `course(name, instructor)`, `enroll(student, course)`. Phone ek baar hai. Foreign key course ko instructor se, aur enroll ko course se, jodti hai. `PRAGMA foreign_keys = ON` un joins ko rule banata hai.

```sql
PRAGMA foreign_keys = ON;
CREATE TABLE instructor (name TEXT PRIMARY KEY, phone TEXT NOT NULL);
CREATE TABLE course (
  name TEXT PRIMARY KEY,
  instructor TEXT NOT NULL REFERENCES instructor(name)
);
CREATE TABLE enroll (
  student TEXT NOT NULL,
  course TEXT NOT NULL,
  PRIMARY KEY (student, course),
  FOREIGN KEY (course) REFERENCES course(name)
);
INSERT INTO instructor VALUES ('Meera','9999'),('Kabir','8888');
INSERT INTO course VALUES ('SQL','Meera'),('Java','Kabir');
INSERT INTO enroll VALUES ('Asha','SQL'),('Rahul','SQL'),('Asha','Java');
SELECT e.student, e.course, c.instructor, i.phone
FROM enroll e
JOIN course c ON c.name = e.course
JOIN instructor i ON i.name = c.instructor
ORDER BY e.course, e.student;
```

**Expected output**

```output
student|course|instructor|phone
Asha|Java|Kabir|8888
Asha|SQL|Meera|9999
Rahul|SQL|Meera|9999
```

Wahi teen facts hain. Phone store ek baar hua, `instructor` mein. `JOIN` use wapas teen rows pe dikhata hai. Meera ka phone badalna ab ek `UPDATE` hai, instructor row pe. Asha ki Java enrollment delete karne se Kabir ki row nahi mit-ti. Kabir ko insert karne ke liye student ki zaroorat nahi. Teen anomalies band ho gayi. [Joins](../joins/) isi `JOIN` ko alag se padhate hain.

### 4.2 A short BCNF story

BCNF kehta hai har determinant candidate key ho. Determinant ka matlab hai jo column doosre column ko pakka kar de. Candidate key ka matlab hai columns ka sabse chhota set jo ek row pehchaan le.

Chhoti kahani: table mein student, subject, teacher hain. Har subject ka ek teacher hai, aur har teacher ek subject padhata hai. Ek student ke kai subjects ho sakte hain, isliye kai rows. Candidate keys do hain: `(student, subject)` aur `(student, teacher)`. Dono pairs row pakadte hain, kyunki subject aur teacher ek doosre ko fix karte hain.

Teacher, subject ko fix karta hai. Teacher candidate key nahi hai, kyunki do students ka teacher same ho sakta hai. Teacher akela row nahi pehchanta. BCNF toota. 3NF yahan maan sakta hai, kyunki subject ek candidate key ka hissa hai. 3NF determinant ko key ka hissa fix karne deta hai. BCNF nahi deta. Fix: teacher aur subject ki chhoti table, aur student unme se ek ki taraf point kare. Kahani itni hi hai. Iska alag script nahi hai.

## 5. Denormalization

:::company
name: Google Maps
hi: Google Maps yeh khule mein karta hai: koi jagah search karta hai aur map route dikhata hai. Diagram yahi dikhata hai: report ke liye ek stored total rakhta hai jab join dheema ho, aur us copy ko refresh karna pade.
en: Google Maps keeps a stored total for a report when the join is too slow, and that copy must be refreshed. In public, a person searches a place and the map draws a route.
:::

:::steps
title: A copy you must refresh
subtitle: Jaise Google Maps join dheema ho to total store kare
nodes: join | summary | refresh
captions: once | faster read | stale risk
pill: warn | copy
step: 1. Careful store | Phone ek instructor row pe hai | focus: 0
step: 2. Summary | Report total ko table mein rakh sakti hai | focus: 1
step: 3. View | View stored copy nahi, query hai | focus: 2
:::

### 5.1 Faster reads, stale copies

:::steps
title: Faster reads, stale copies
subtitle: Jaise Faster reads, stale copies ko chhote example se trace karo
nodes: Faster | reads | stale | copies
captions: shuru | check | result | edge
pill: ok | trace
step: 1. Faster | Teen tables careful store hain. | focus: 0
step: 2. reads | Is chapter ki teen rows pe join dheema nahi hai. | focus: 1
step: 3. stale | Is script ko slow report mat samajhna. | focus: 2
step: 4. copies | Jab asli report ka join bahut dheema ho, tab denormalize sochte hain. | focus: 3
:::

Teen tables careful store hain. Is chapter ki teen rows pe join dheema nahi hai. Is script ko slow report mat samajhna. Jab asli report ka join bahut dheema ho, tab denormalize sochte hain. Denormalize ka matlab hai jaan kar copy rakhna. Summary table course, instructor, phone, aur student count rakh sakti hai. Padhai join chhod kar tez ho sakti hai. Meera ka phone badle aur summary refresh na ho, to copy purani reh jaati hai. Refresh tumhara kaam hai.

Tradeoff seedha hai. Likhai aur sachai careful tables mein hai. Report ki raftaar summary mein hai. Dono ek saath muft nahi milte. Stale copy galat phone dikha sakti hai, jo anomaly wapas laane jaisa hai, bas jaan kar.

### 5.2 A view is not a stored copy

:::steps
title: A view is not a stored copy
subtitle: Jaise A view is not a stored copy ko chhote example se trace karo
nodes: SELECT | reg | Rahul, Neha | CopyCount.java
captions: shuru | check | result | edge
pill: ok | trace
step: 1. SELECT | Use padhte hi engine join chalaati hai. | focus: 0
step: 2. reg | Phone ab bhi ek jagah stored hai. | focus: 1
step: 3. Rahul, Neha | View denormalized table nahi hai. | focus: 2
step: 4. CopyCount.java | Summary table stored copy hai. | focus: 3
:::

View ek bachi hui `SELECT` hai. Use padhte hi engine join chalaati hai. Phone ab bhi ek jagah stored hai. View denormalized table nahi hai. Summary table stored copy hai. Dono ke naam mat badlo. [Views & Stored Procedures](../views-stored-procedures/) view ko kholti hai. Yahan farak yaad rakho: view hamesha taza join hai, summary tab tak purani ho sakti hai jab tak refresh na ho.

Split ke baad Meera ka phone ek instructor row pe hai. Java wahi ginti 1 print karta hai. Pehle section ki ginti 2 thi, `reg` ki do rows.

```java PhoneOnce.java run
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.Statement;

public class PhoneOnce {
    static Connection open() throws Exception {
        return DriverManager.getConnection("jdbc:h2:mem:PhoneOnce;DB_CLOSE_DELAY=-1", "sa", "");
    }
    static String cell(ResultSet rs, int i) throws Exception {
        String value = rs.getString(i);
        return rs.wasNull() ? "NULL" : value;
    }

    public static void main(String[] args) throws Exception {
        // after the split, the phone lives on one instructor row
        try (Connection c = open(); Statement st = c.createStatement()) {
            st.execute("CREATE TABLE instructor (id INT PRIMARY KEY, phone VARCHAR(20))");
            try (PreparedStatement ps = c.prepareStatement("INSERT INTO instructor (id, phone) VALUES (?, ?)")) {
                ps.setInt(1, 1); ps.setString(2, "999"); ps.executeUpdate();
            }
            try (PreparedStatement ps = c.prepareStatement("SELECT COUNT(*) FROM instructor WHERE phone = ?")) {
                ps.setString(1, "999");
                try (ResultSet rs = ps.executeQuery()) {
                    rs.next();
                    System.out.println("phone");
                    System.out.println(rs.getInt(1));
                }
            }
        }
    }

}
```

**Expected output**

```output
phone
1
```

> Yaad rakho: `Rahul, Neha` 1NF todta hai. Instructor sirf course pe hai, yeh 2NF todta hai. Phone instructor pe hai, yeh 3NF todta hai. BCNF har determinant ko candidate key maangta hai. View copy nahi hai. Summary copy hai, aur use refresh chahiye.

## Summary

- **1. Insert, update, and delete anomalies.** Table `reg` ki key `(student, course)` hai.
- **2. First normal form.** 1NF ka matlab hai har cell atomic ho, aur repeating group na ho.
- **3. Second normal form.** 2NF tab sawal hai jab primary key composite ho, yaani do ya zyada columns.
- **4. Third normal form and BCNF.** 3NF ka matlab hai transitive dependency na ho.
- **5. Denormalization.** Is chapter ki teen rows pe join dheema nahi hai.
- `Rahul, Neha` 1NF todta hai. Instructor sirf course pe hai, yeh 2NF todta hai. Phone instructor pe hai, yeh 3NF todta hai. BCNF har determinant ko candidate key maangta hai. View copy nahi hai. Summary copy hai, aur use refresh chahiye.
## Practice Questions

1. Meera ka phone output ki kaun si do rows pe hai, aur ek copy badalne se update anomaly kaise banti hai?

:::answer
**Jawab:** Meera ka phone `9999` do rows pe hai: Asha/SQL aur Rahul/SQL. Sirf Asha wali copy `1111` karne ke baad Rahul ab bhi `9999` dikhata hai. Yahi update anomaly hai.

1. `reg` ki primary key `(student, course)` hai. Primary key woh column set hai jo ek row ko alag pehchanta hai. Phone key ka hissa nahi hai. Woh instructor ke saath dohraaya gaya hai.
2. Pehli list mein Meera ki dono rows ka phone `9999` hai. Ek hi fact do jagah pada hai.
3. Update sirf `student = 'Asha'` aur `course = 'SQL'` pe phone badalta hai. Doosri list mein Asha `1111` hai aur Rahul `9999`. Meera ke do students do alag phones dikha rahe hain.
4. Anomaly isliye banti hai kyunki engine ko nahi pata ki yeh do cells ek hi fact hain. Ek cell badla, doosra purana reh gaya.

```sql
CREATE TABLE reg (
  student TEXT NOT NULL,
  course TEXT NOT NULL,
  instructor TEXT NOT NULL,
  phone TEXT NOT NULL,
  PRIMARY KEY (student, course)
);
INSERT INTO reg VALUES
  ('Asha', 'SQL', 'Meera', '9999'),
  ('Rahul', 'SQL', 'Meera', '9999'),
  ('Asha', 'Java', 'Kabir', '8888');
SELECT student, phone FROM reg WHERE instructor = 'Meera' ORDER BY student;
UPDATE reg SET phone = '1111' WHERE student = 'Asha' AND course = 'SQL';
SELECT student, phone FROM reg WHERE instructor = 'Meera' ORDER BY student;
```

**Expected output**

```output
student|phone
Asha|9999
Rahul|9999

student|phone
Asha|1111
Rahul|9999
```

**Edges:** Dono Meera rows ek saath update hon to anomaly is baar nahi dikhti, lekin agli likhai phir bhool sakti hai. Khali table pe update `0` rows chhedta hai aur phone kahin nahi badalta. Kabir ki `8888` is query mein nahi aati, kyunki filter Meera hai. Duplicate primary key insert error `UNIQUE constraint failed` deta hai aur purani rows rehti hain.
:::

2. Kabir ko student se pehle insert kyun nahi kar sakte, aur Asha ki Java row delete karne se phone kyun mit ta hai?

:::answer
**Jawab:** Kabir ko student se pehle insert nahi kar sakte, kyunki `student` primary key ka hissa hai aur NULL allowed nahi. Asha ki Java row delete karte hi Kabir ka phone result se mit jaata hai.

1. Primary key `(student, course)` hai. Primary key woh set hai jo row ko pehchanta hai, aur uske columns khali nahi reh sakte. Instructor ki row tab tak nahi banegi jab tak koi student us course pe na ho.
2. Delete se pehle teen rows hain. Java wali row hi Kabir aur phone `8888` ko store karti hai.
3. `DELETE` sirf Asha/Java ko hatata hai. Bachi hui list mein sirf SQL ki do rows hain, dono Meera. Kabir ka naam aur phone kahin nahi.
4. Yeh deletion anomaly hai. Student ki enrollment gayi, aur uske saath instructor ka fact bhi gaya, chahe Kabir ab bhi Java padhate hon.

```sql
CREATE TABLE reg (
  student TEXT NOT NULL,
  course TEXT NOT NULL,
  instructor TEXT NOT NULL,
  phone TEXT NOT NULL,
  PRIMARY KEY (student, course)
);
INSERT INTO reg VALUES
  ('Asha', 'SQL', 'Meera', '9999'),
  ('Rahul', 'SQL', 'Meera', '9999'),
  ('Asha', 'Java', 'Kabir', '8888');
SELECT student, course, instructor, phone FROM reg ORDER BY course, student;
DELETE FROM reg WHERE student = 'Asha' AND course = 'Java';
SELECT student, course, instructor, phone FROM reg ORDER BY course, student;
```

**Expected output**

```output
student|course|instructor|phone
Asha|Java|Kabir|8888
Asha|SQL|Meera|9999
Rahul|SQL|Meera|9999

student|course|instructor|phone
Asha|SQL|Meera|9999
Rahul|SQL|Meera|9999
```

**Edges:** Rahul ki SQL row delete karoge to Meera ki doosri copy Asha pe reh jaati hai. Aakhri SQL row bhi delete ho to Meera bhi mit jaati hai. Khali table pe delete chup rehta hai. Jo insert student khali chhod de, woh `NOT NULL constraint failed` se reject hota hai. Yeh failing insert checked script mein nahi hai.
:::

3. `Rahul, Neha` 1NF kyun todta hai, jabki `reg` script 1NF mein kyun hai?

:::answer
**Jawab:** `Rahul, Neha` ek cell mein do students hain, isliye 1NF toota hai. `students = 'Rahul'` koi row nahi deta. `reg` mein Rahul ki apni row hai, isliye woh script 1NF mein hai.

1. 1NF (first normal form) ka matlab hai har cell ek hi value rakhe. List, comma se judi hui, ek cell mein do facts hain.
2. `bad` table us list ko text ki tarah rakhti hai. Barabar ka test poora text maangta hai. `Rahul` akela match nahi karta, isliye pehli query sirf header `id` deti hai.
3. `reg` ki har row mein ek student aur ek course hai. `WHERE student = 'Rahul'` row `Rahul|SQL` deti hai. Engine ko list kaatni nahi padi.
4. Primary key `(student, course)` ek pair ko dohraane se rokta hai. Primary key woh set hai jo row ko pehchanta hai. Woh 1NF ka definition nahi, lekin atomic cells ke saath yeh shape 1NF hai.

```sql
CREATE TABLE bad (
  id INT PRIMARY KEY,
  students TEXT NOT NULL
);
INSERT INTO bad VALUES (1, 'Rahul, Neha');
SELECT id FROM bad WHERE students = 'Rahul';
CREATE TABLE reg (
  student TEXT NOT NULL,
  course TEXT NOT NULL,
  PRIMARY KEY (student, course)
);
INSERT INTO reg VALUES ('Asha', 'SQL'), ('Rahul', 'SQL'), ('Asha', 'Java');
SELECT student, course FROM reg WHERE student = 'Rahul';
```

**Expected output**

```output
id

student|course
Rahul|SQL
```

**Edges:** Khali `bad` table bhi sirf header deti hai, lekin wajah alag hai: koi row nahi. `LIKE '%Rahul%'` list ko chhoo leta hai, phir bhi cell atomic nahi banta. Do students ki do rows same course pe allowed hain. Wahi student aur wahi course dobara insert karoge to primary key reject karti hai.
:::

4. Instructor course pe depend karta hai, student pe nahi. Yeh partial dependency 2NF ko kaise todti hai?

:::answer
**Jawab:** SQL course ka instructor hamesha Meera hai, student koi bhi ho. Instructor poori key `(student, course)` pe nahi, sirf `course` pe depend karta hai. Yahi partial dependency 2NF todti hai.

1. 2NF (second normal form) tab sawal hai jab primary key do ya zyada columns ki ho. Primary key woh set hai jo row ko pehchanta hai. Yahan woh `(student, course)` hai.
2. Query course aur instructor ka group dikhati hai. SQL ke saath sirf Meera hai, aur students ki ginnti `2` hai. Java ke saath sirf Kabir hai.
3. Student badalne se instructor nahi badalta. Asha aur Rahul dono SQL pe Meera hi rakhte hain. Non-key column `instructor` key ke ek tukde `course` se fix hai.
4. Partial dependency ka matlab hai non-key column poori key pe nahi, key ke hisse pe depend kare. 2NF aisi dependency mana karti hai. Fix: instructor ko course ki apni table mein rakho, enrollment se alag.

```sql
CREATE TABLE reg (
  student TEXT NOT NULL,
  course TEXT NOT NULL,
  instructor TEXT NOT NULL,
  phone TEXT NOT NULL,
  PRIMARY KEY (student, course)
);
INSERT INTO reg VALUES
  ('Asha', 'SQL', 'Meera', '9999'),
  ('Rahul', 'SQL', 'Meera', '9999'),
  ('Asha', 'Java', 'Kabir', '8888');
SELECT course, instructor, COUNT(*) AS students
FROM reg
GROUP BY course, instructor
ORDER BY course;
```

**Expected output**

```output
course|instructor|students
Java|Kabir|1
SQL|Meera|2
```

**Edges:** Ek hi student ho to bhi instructor course se fix hai, dependency gayab nahi hoti. Khali table koi group row nahi deti. Key sirf `course` ho, composite na ho, to yeh partial dependency ka sawal hi nahi banta. Do instructors ek course pe is table mein alag rows se aa sakte hain, aur group do lines dikha dega. Woh data is rule ko todta hai.
:::

5. Phone transitive kyun hai, aur BCNF wali teacher-subject kahani 3NF se alag kahan hai?

:::answer
**Jawab:** Phone instructor pe depend karta hai, instructor key pe. Phone seedha key pe nahi hai, isliye dependency transitive hai aur 3NF toota hai. BCNF alag isliye hai kyunki teacher subject ko fix kar sakta hai jab teacher khud candidate key na ho, aur 3NF us subject ko maaf kar deta hai.

1. Pehli query har instructor ka ek phone dikhati hai: Kabir `8888`, Meera `9999`. Phone instructor se chalta hai, student se nahi.
2. Transitive dependency ka matlab hai A, B ko bataye aur B, C ko bataye, isliye A, C ko bhi bata de. Yahan `(student, course)` instructor batata hai, instructor phone batata hai. 3NF (third normal form) kehti hai non-key column sirf key pe depend kare. Phone beech wale instructor pe hai, isliye 3NF toota.
3. Doosri table mein Meera do students ke saath SQL padhati hai. Teacher `Meera` subject `SQL` ko fix karta hai. Teacher akela row nahi pehchanta, kyunki do rows hain. Candidate key sabse chhota set hai jo row pehchane. Teacher candidate key nahi hai.
4. BCNF (Boyce-Codd normal form) har determinant ko candidate key maangta hai. Determinant woh column hai jo doosra column pakka kar de. 3NF subject ko maaf kar sakta hai, kyunki subject ek candidate key `(student, subject)` ka hissa hai. BCNF yeh maafi nahi deta.

```sql
CREATE TABLE reg (
  student TEXT NOT NULL,
  course TEXT NOT NULL,
  instructor TEXT NOT NULL,
  phone TEXT NOT NULL,
  PRIMARY KEY (student, course)
);
INSERT INTO reg VALUES
  ('Asha', 'SQL', 'Meera', '9999'),
  ('Rahul', 'SQL', 'Meera', '9999'),
  ('Asha', 'Java', 'Kabir', '8888');
SELECT DISTINCT instructor, phone FROM reg ORDER BY instructor;
CREATE TABLE class (
  student TEXT NOT NULL,
  subject TEXT NOT NULL,
  teacher TEXT NOT NULL,
  PRIMARY KEY (student, subject)
);
INSERT INTO class VALUES ('Asha', 'SQL', 'Meera'), ('Rahul', 'SQL', 'Meera');
SELECT teacher, subject, COUNT(*) AS students
FROM class
GROUP BY teacher, subject;
```

**Expected output**

```output
instructor|phone
Kabir|8888
Meera|9999

teacher|subject|students
Meera|SQL|2
```

**Edges:** Phone badalne ka ek update `instructor` table pe kaafi hai, jab phone wahan ek baar rakha ho. Khali `reg` pe `DISTINCT` sirf header deta hai. Teacher hi candidate key ho, har teacher ek hi row, to BCNF ka yeh toda nahi banta. Do subjects ek teacher pe aa jaayein to "ek teacher, ek subject" wali kahani khud galat data hai.
:::

6. Summary table aur view mein kaun stored copy hai, aur refresh kyun chahiye?

:::answer
**Jawab:** Summary table stored copy hai, isliye phone badalne ke baad bhi `9999` dikhati hai. View stored copy nahi, woh saved query hai, isliye `1111` dikhata hai. Summary ko refresh chahiye.

1. `summary` mein phone `9999` insert hua. Yeh alag row hai, instructor ki row ki copy.
2. View `fresh` sirf `SELECT phone FROM instructor` hai. View ka matlab hai bachi hui query. Rows ki doosri copy disk pe nahi rakhata.
3. Instructor ka phone `1111` ho jaata hai. Summary ki row chhui nahi, isliye pehli query purana `9999` deti hai.
4. View padhte hi engine instructor ki current row padhta hai. Doosri query `1111` deti hai. Refresh ka matlab hai summary ki copy ko dobara likhna. Bina refresh ke report purana phone dikhati rehti hai.

```sql
CREATE TABLE instructor (
  name TEXT PRIMARY KEY,
  phone TEXT NOT NULL
);
INSERT INTO instructor VALUES ('Meera', '9999');
CREATE TABLE summary (phone TEXT NOT NULL);
INSERT INTO summary VALUES ('9999');
CREATE VIEW fresh AS SELECT phone FROM instructor;
UPDATE instructor SET phone = '1111' WHERE name = 'Meera';
SELECT phone AS summary_phone FROM summary;
SELECT phone AS view_phone FROM fresh;
```

**Expected output**

```output
summary_phone
9999

view_phone
1111
```

**Edges:** Khali instructor table pe view sirf header deta hai. Summary mein purani row tab bhi padhi reh sakti hai. Summary ko `UPDATE` se `1111` kar doge to woh taza ho jaati hai, jab tak agli change na aaye. View pe seedha `UPDATE` SQLite mein `cannot modify fresh because it is a view` se fail hota hai. Woh failing statement is script mein nahi hai.
:::

## Assignment

`CopyCount.java` likho. Pehle `phone` aur `2` print karo, jo split se pehle Meera ki do rows hain. Phir `phone` aur `1` print karo, jo instructor table ki ek row hai. Public class aur file ka naam same rakho. Input mat padho. Lesson digits `9999` ko asli number mat samajhna.

```text
phone
2
phone
1
```

## Q&A

:::qa
Update anomaly Meera ke phone pe kya karti hai?
---
`9999` do rows pe hai, Asha/SQL aur Rahul/SQL. Phone ek fact hai. Ek row ka phone badal do aur doosri row purani reh jaati hai. Dono rows Meera ke baare mein alag bolti hain. Table error nahi deti. Yeh update anomaly hai.

Split ke baad phone `instructor` mein ek baar hai. `JOIN` use dono students pe dikhata hai, lekin store ek hai. Ek `UPDATE` dono dikhti hui rows ko sahi karta hai, kyunki dono wahi ek row padhti hain.
:::

:::qa
Insert aur delete anomalies alag kaise hain?
---
Insert anomaly: Kabir ki row tab tak nahi ban sakti jab tak koi student Java na le, kyunki key `(student, course)` hai. Instructor ka ghar is table mein nahi hai. Delete anomaly: Asha ki akeli Java row delete karo aur Kabir ka `8888` bhi chala jaata hai. Signup gayi, phone bhi gaya.

Normalized tables mein Kabir `instructor` mein student ke bina reh sakta hai. Asha ki enroll row delete karne se instructor row nahi mit-ti. Dono anomalies band hain. Foreign key course ko ek maujood instructor se jodti hai.
:::

:::qa
1NF atomic cell ko kaise pehchanta hai?
---
Atomic cell ek value hai. `Rahul, Neha` do students hain, isliye do rows chahiye. Comma wala cell equality se "Rahul" nahi pakadta. `phone1` aur `phone2` bhi repeating group hain. `9999` ek value hai, chahe digits hon.

`reg` script 1NF mein hai, kyunki har cell ek value hai. Woh 2NF aur 3NF todti hai. 1NF theek hone ka matlab agle forms theek hain, aisa nahi hota. Forms alag alag checks hain.
:::

:::qa
2NF partial dependency ko rokta kyun hai?
---
Key `(student, course)` hai. Instructor sirf course se pata chalta hai. SQL hamesha Meera hai, Java hamesha Kabir, is lesson mein. Student ka hissa key mein hai, lekin instructor us hisse pe depend nahi karta. Yeh partial hai. 2NF kehta hai non-key column poori key pe depend kare.

Fix: course apni row pe instructor rakhe, enroll sirf student aur course rakhe. Phone ka alag sawal 3NF hai. Use course pe chipka kar 2NF poora mat samajh lena.
:::

:::qa
3NF aur BCNF mein chhoti kahani kya hai?
---
3NF transitive dependency rokta hai. Key instructor batati hai, instructor phone batata hai, phone key pe seedha nahi hai. Isliye phone `instructor` table mein ek baar hai. Join wahi teen output rows lautata hai.

BCNF har determinant ko candidate key maangta hai. Student, subject, teacher wali table mein har subject ka ek teacher hai aur har teacher ek subject padhata hai. Teacher subject ko fix karta hai, lekin teacher candidate key nahi hai. 3NF yahan maan sakta hai, kyunki subject key ka hissa hai. BCNF nahi maanta. Fix chhoti teacher-subject table hai.
:::

:::qa
Denormalize kab karte hain, aur view copy kyun nahi hai?
---
Jab report ka join bahut dheema ho aur aap stored total maan lo, tab summary table padhai tez karti hai. Copy stale ho sakti hai, isliye refresh chahiye. Is chapter ki teen rows dheemi nahi hain. Unhe slow report mat kaho.

View bachi hui query hai. Padhte hi join chalta hai. Phone ek jagah rehta hai. View stored copy nahi hai. Summary table stored copy hai. Denormalize summary ko kehte hain, view ko nahi.
:::
