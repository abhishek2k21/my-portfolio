---
title: Normalization
slug: normalization
section: sql
description: Anomalies, 1NF, 2NF, 3NF, BCNF, and when a stored copy is worth the refresh.
tags: [sql, normalization, 3nf, bcnf, anomaly]
---

## Introduction

Normalization means keeping one fact in one place. When a fact is copied onto two rows, an update can change one copy and leave the other. An insert cannot write that fact until some student shows up. A delete can remove the instructor's phone along with a signup. Those three are the anomalies: update, insert, and delete.

This chapter answers five questions. How does the registration table show the anomalies? Why does 1NF (first normal form) want an atomic cell, and why must `Rahul, Neha` become two rows? Why does 2NF (second normal form) forbid a partial dependency on a composite key? Why does 3NF (third normal form) pull a transitive phone aside, and where does BCNF (Boyce-Codd normal form) differ in one short story? When does denormalization make a read faster, and why is a view not a stored copy?

The scripts run on SQLite. `8888` and `9999` are lesson digits, not real phones. The join goes deeper in [Joins](../joins/). A foreign key is in [Keys & Constraints](../keys-constraints/). A view is in [Views & Stored Procedures](../views-stored-procedures/).

## 1. Insert, update, and delete anomalies

:::company
name: Swiggy
hi: Swiggy yeh khule mein karta hai: customer khana order karta hai, restaurant accept karta hai, aur delivery partner wahi order le jaata hai. Diagram yahi dikhata hai: student, course, instructor, aur phone ek hi row mein rakhta hai, aur phone do baar likhta hai.
en: Swiggy stores student, course, instructor, and phone on one row, and store the phone twice. In public, a customer places a food order, the restaurant accepts it, and a delivery partner carries that order.
:::

:::steps
title: One fact, two copies
subtitle: Like Swiggy writing Meera's phone on two signup rows
nodes: two phones | update | delete
captions: copy | drift | gone
pill: bad | copied
step: 1. two phones | two phones: Change one copy and the other stays old | focus: 0
step: 2. Insert | Kabir has no row without a student | focus: 1
step: 3. Delete | The phone leaves with Asha's Java row | focus: 2
:::

### 1.1 The registration table

:::steps
title: The registration table
subtitle: Like a worked trace of The registration table
nodes: reg | (student, course) | ORDER BY course, student | 9999
captions: start | check | result | edge
pill: ok | trace
step: 1. reg | One student sits in one course once. | focus: 0
step: 2. (student, course) | Instructor and phone live on that same row. | focus: 1
step: 3. ORDER BY course, student | The insert order is SQL, SQL, then Java. | focus: 2
step: 4. 9999 | brings Java first, because J comes before S, and inside SQL it brings Asha before Rahul. | focus: 3
:::

The key of table `reg` is `(student, course)`. One student sits in one course once. Instructor and phone live on that same row. The insert order is SQL, SQL, then Java. `ORDER BY course, student` brings Java first, because J comes before S, and inside SQL it brings Asha before Rahul. The output is that order.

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

Meera's phone `9999` is on two rows: Asha/SQL and Rahul/SQL. Kabir's phone `8888` is on one row: Asha/Java. These are lesson digits. There are three facts: Asha takes SQL, Rahul takes SQL, and Asha takes Java. Instructor and phone have been stuck onto those facts.

### 1.2 Three ways the copy breaks

Update anomaly: Meera's phone is one fact, stored as two copies. Change one copy and leave the other. The two SQL rows will disagree about Meera. The table starts lying, with no error.

Insert anomaly: Kabir gets no row until some student joins Java. The primary key demands both a student and a course. An instructor alone has no home in this table. A new instructor, with no class yet, cannot be written.

Delete anomaly: Asha's Java row is the only row that knows Kabir. Delete that signup and Kabir's phone disappears with it. You removed an enrollment, not the instructor's number. All three anomalies come out of this one table.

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
subtitle: Like Netflix refusing to keep two students in one cell
nodes: Rahul, Neha | two rows | one value
captions: list | split | atomic
pill: warn | 1NF
step: 1. Cell | Rahul, Neha are two people, not one value | focus: 0
step: 2. Rows | Each student gets a row | focus: 1
step: 3. reg | The table above is already in 1NF | focus: 2
:::

### 2.1 Atomic cells

:::steps
title: Atomic cells
subtitle: Like a worked trace of Atomic cells
nodes: phone1 | phone2 | Rahul, Neha | 9999
captions: start | check | result | edge
pill: ok | trace
step: 1. phone1 | 1NF means every cell is atomic, and there is no repeating group. | focus: 0
step: 2. phone2 | Atomic here means the cell is one value, not a list. | focus: 1
step: 3. Rahul, Neha | The question "where is Rahul's row" should match by equality. | focus: 2
step: 4. 9999 | A repeating group means several values of the same kind in one cell, or columns such as phone1 and phone2. | focus: 3
:::

1NF means every cell is atomic, and there is no repeating group. Atomic here means the cell is one value, not a list. The question "where is Rahul's row" should match by equality. A repeating group means several values of the same kind in one cell, or columns such as `phone1` and `phone2`. Both break 1NF.

The cell `Rahul, Neha` is two students. It has to become two rows: one for Rahul's course, and one for Neha's course. A comma-joined name is not one student. The phone `9999` is one value, even though it has four digits. Having digits is not a list. Two names are a list.

### 2.2 The script is already one value per cell

The `reg` table above is in 1NF. Each cell is one student, one course, one instructor, or one phone. `Rahul, Neha` is not in that script. The 1NF break is a separate example, told in words. The script breaks 2NF and 3NF, which are the next sections. The normal forms do not climb in a way that makes a later form automatic: 1NF can hold while 2NF is still broken. That is what happened to this table.

`ORDER BY` showed three separate rows. No cell is hiding two people's names. The anomaly comes from a copy, not from a list. Do not give both problems one name.

## 3. Second normal form

:::company
name: IRCTC
hi: IRCTC signup ko viewer aur title se key kare, jabki host sirf title pe depend kare. Yeh partial dependency hai. Yeh khule mein dikhta hai: passenger train book karta hai aur site us booking ka PNR dikhati hai.
en: IRCTC keys a signup by viewer and title while the host depends only on the title. That is a partial dependency. In public, a passenger books a train and the site shows that booking's PNR.
:::

:::steps
title: The key is two columns
subtitle: Like IRCTC knowing the host from the title, not from the viewer
nodes: student | course | instructor
captions: part | part | only course
pill: warn | 2NF
step: 2. Whole key | Student and course together identify the row | focus: 1
step: 3. Part | Course alone tells the instructor | focus: 2
step: 2. Split | A course table, and an enroll table | focus: 1
step: 1. student | In "The key is two columns", student is the first stop, before course. The note "part" is what you check on this stop: student means part at this moment. | focus: 0
:::

### 3.1 Partial dependency

:::steps
title: Partial dependency
subtitle: Like a worked trace of Partial dependency
nodes: (student, course) | Partial | dependency
captions: start | check | result
pill: ok | trace
step: 1. (student, course) | 2NF is a question only when the primary key is composite, meaning two or more columns. | focus: 0
step: 2. Partial | A partial dependency means a non-key column depends on only part of the key, not on the whole key. | focus: 1
step: 3. dependency | Instructor depends on course. | focus: 2
:::

2NF is a question only when the primary key is composite, meaning two or more columns. Here the key is `(student, course)`. A partial dependency means a non-key column depends on only part of the key, not on the whole key. Instructor depends on course. Without knowing the student, course SQL has instructor Meera, and course Java has instructor Kabir. That is the rule in this lesson.

Asha has two courses and two instructors. The student alone does not tell the instructor. The course alone does. So the instructor sits on one part of the key, not on the whole key. That breaks 2NF. 2NF says every non-key column depends on the whole key.

### 3.2 The shape of the fix, before the phone

The first piece of the fix is `course(name, instructor)` and `enroll(student, course)`. SQL's instructor is written once, on the course row. Asha and Rahul appear only in enroll. The instructor is not copied onto every student.

The phone is still in the wrong place if it stays stuck to the course, because the phone depends on the instructor, not directly on the course. That is 3NF, the next section. 2NF only says: keep the instructor with the course, and do not repeat it with the student. The three-table script, phone included, is in the next section.

## 4. Third normal form and BCNF

:::company
name: Uber
hi: Uber phone ko instructor pe latka hai, course pe seedha nahi. Yeh transitive dependency hai. Yeh khule mein dikhta hai: rider trip maangta hai aur paas ka driver accept karta hai.
en: Uber hangs the phone off the instructor rather than off the course. That is a transitive dependency. In public, a rider requests a trip and a nearby driver accepts it.
:::

:::steps
title: Phone follows the instructor
subtitle: Like Uber keeping the phone on one instructor row
nodes: key | instructor | phone
captions: enroll | course | once
pill: ok | one phone
step: 2. Transitive | The key tells the instructor, and the instructor tells the phone | focus: 1
step: 2. Split | The instructor table keeps the phone once | focus: 1
step: 3. JOIN | The same three facts show up again | focus: 2
step: 1. key | In "Phone follows the instructor", key is the first stop, before instructor. The note "enroll" is what you check on this stop: key means enroll at this moment. | focus: 0
:::

### 4.1 Transitive dependency, then the same three facts

:::steps
title: Transitive dependency, then the same three facts
subtitle: Like a worked trace of Transitive dependency, then the same three facts
nodes: (student, course) | instructor(name, phone) | course(name, instructor) | enroll(student, course)
captions: start | check | result | edge
pill: ok | trace
step: 1. (student, course) | 3NF means there is no transitive dependency. | focus: 0
step: 2. instructor(name, phone) | Transitive means A tells you B, and B tells you C, so A also tells you C, but C does not sit directly on A. | focus: 1
step: 3. course(name, instructor) | Here tells you the instructor, and the instructor tells you the phone. | focus: 2
step: 4. enroll(student, course) | The phone is not directly on the key. | focus: 3
:::

3NF means there is no transitive dependency. Transitive means A tells you B, and B tells you C, so A also tells you C, but C does not sit directly on A. Here `(student, course)` tells you the instructor, and the instructor tells you the phone. The phone is not directly on the key. It is on the instructor. Meera's phone was stored twice on enrollment rows because Meera teaches SQL to two students.

3NF says a non-key column depends on the key, on the whole key, and on nothing but the key. The phone depends on the instructor, and in the bad table the instructor is itself a non-key column. The fix is `instructor(name, phone)`, `course(name, instructor)`, and `enroll(student, course)`. The phone is stored once. A foreign key ties course to instructor, and enroll to course. `PRAGMA foreign_keys = ON` makes those ties a rule.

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

The same three facts are here. The phone is stored once, in `instructor`. The `JOIN` shows it again on the three rows. Changing Meera's phone is now one `UPDATE`, on the instructor row. Deleting Asha's Java enrollment does not delete Kabir's row. Inserting Kabir does not need a student. The three anomalies are closed. [Joins](../joins/) teaches this `JOIN` on its own.

### 4.2 A short BCNF story

BCNF says every determinant is a candidate key. A determinant is a column that fixes another column. A candidate key is the smallest set of columns that identifies one row.

Short story: a table holds student, subject, and teacher. Each subject has one teacher, and each teacher teaches one subject. One student can take several subjects, so there are several rows. There are two candidate keys: `(student, subject)` and `(student, teacher)`. Either pair identifies the row, because subject and teacher fix each other.

Teacher fixes subject. Teacher is not a candidate key, because two students can share a teacher. Teacher alone does not identify a row. BCNF is broken. 3NF can still accept this table, because subject is part of a candidate key. 3NF lets a determinant fix a part of a key. BCNF does not. The fix is a small table of teacher and subject, and the student points at one of them. That is the whole story. There is no separate script for it.

## 5. Denormalization

:::company
name: Google Maps
hi: Google Maps yeh khule mein karta hai: koi jagah search karta hai aur map route dikhata hai. Diagram yahi dikhata hai: report ke liye ek stored total rakhta hai jab join dheema ho, aur us copy ko refresh karna pade.
en: Google Maps keeps a stored total for a report when the join is too slow, and that copy must be refreshed. In public, a person searches a place and the map draws a route.
:::

:::steps
title: A copy you must refresh
subtitle: Like Google Maps storing a total when the join is too slow
nodes: join | summary | refresh
captions: once | faster read | stale risk
pill: warn | copy
step: 1. Careful store | The phone sits on one instructor row | focus: 0
step: 2. Summary | A report can keep a total in a table | focus: 1
step: 3. View | A view is a query, not a stored copy | focus: 2
:::

### 5.1 Faster reads, stale copies

:::steps
title: Faster reads, stale copies
subtitle: Like a worked trace of Faster reads, stale copies
nodes: Faster | reads | stale | copies
captions: start | check | result | edge
pill: ok | trace
step: 1. Faster | The three tables are the careful store. | focus: 0
step: 2. reads | On the three rows in this chapter, the join is not slow. | focus: 1
step: 3. stale | Do not treat this script as a slow report. | focus: 2
step: 4. copies | When a real report's join is too slow, denormalization is the next thought. | focus: 3
:::

The three tables are the careful store. On the three rows in this chapter, the join is not slow. Do not treat this script as a slow report. When a real report's join is too slow, denormalization is the next thought. Denormalize means keeping a copy on purpose. A summary table can hold course, instructor, phone, and a student count. The read can skip the join and get faster. If Meera's phone changes and the summary is not refreshed, the copy stays old. The refresh is your job.

The tradeoff is direct. The careful tables hold the writes and the truth. The summary holds the report's speed. You do not get both for free. A stale copy can show the wrong phone, which is close to bringing an anomaly back, only this time on purpose.

### 5.2 A view is not a stored copy

:::steps
title: A view is not a stored copy
subtitle: Like a worked trace of A view is not a stored copy
nodes: SELECT | reg | Rahul, Neha | CopyCount.java
captions: start | check | result | edge
pill: ok | trace
step: 1. SELECT | When you read it, the engine runs the join. | focus: 0
step: 2. reg | The phone is still stored in one place. | focus: 1
step: 3. Rahul, Neha | A view is not a denormalized table. | focus: 2
step: 4. CopyCount.java | A summary table is a stored copy. | focus: 3
:::

A view is a saved `SELECT`. When you read it, the engine runs the join. The phone is still stored in one place. A view is not a denormalized table. A summary table is a stored copy. Do not swap the names. [Views & Stored Procedures](../views-stored-procedures/) opens the view. The difference to keep here: a view is a fresh join every time, and a summary can stay old until a refresh.

After the split, Meera's phone lives on one instructor row. The Java below prints the count 1. The count in the first section was 2, from the two `reg` rows.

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

> Keep this: `Rahul, Neha` breaks 1NF. An instructor who depends only on the course breaks 2NF. A phone that depends on the instructor breaks 3NF. BCNF wants every determinant to be a candidate key. A view is not a copy. A summary is a copy, and it must be refreshed.

## Summary

- **1. Insert, update, and delete anomalies.** The key of table `reg` is `(student, course)`.
- **2. First normal form.** 1NF means every cell is atomic, and there is no repeating group.
- **3. Second normal form.** 2NF is a question only when the primary key is composite, meaning two or more columns.
- **4. Third normal form and BCNF.** 3NF means there is no transitive dependency.
- **5. Denormalization.** On the three rows in this chapter, the join is not slow.
- `Rahul, Neha` breaks 1NF. An instructor who depends only on the course breaks 2NF. A phone that depends on the instructor breaks 3NF. BCNF wants every determinant to be a candidate key. A view is not a copy. A summary is a copy, and it must be refreshed.
## Practice Questions

1. Which two output rows hold Meera's phone, and how does changing one copy become an update anomaly?

:::answer
**Answer:** Meera's phone `9999` sits on two rows: Asha/SQL and Rahul/SQL. After only Asha's copy becomes `1111`, Rahul still shows `9999`. That is the update anomaly.

1. The primary key of `reg` is `(student, course)`. A primary key is the column set that identifies one row. The phone is not part of that key. It was copied beside the instructor.
2. In the first list, both of Meera's rows show phone `9999`. One fact is stored in two places.
3. The update changes the phone only where `student = 'Asha'` and `course = 'SQL'`. In the second list Asha is `1111` and Rahul is `9999`. Meera's two students now show two phones.
4. The anomaly appears because the engine does not know those two cells are one fact. One cell changed. The other stayed old.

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

**Edges:** Updating both Meera rows together hides the anomaly this once, and the next write can still forget one copy. On an empty table the update touches `0` rows and no phone changes. Kabir's `8888` is absent from this query because the filter is Meera. A duplicate primary key insert raises `UNIQUE constraint failed` and leaves the old rows in place.
:::

2. Why can Kabir not be inserted before a student, and why does deleting Asha's Java row remove the phone?

:::answer
**Answer:** Kabir cannot be inserted before a student, because `student` is part of the primary key and NULL is not allowed. Deleting Asha's Java row removes Kabir's phone from the result.

1. The primary key is `(student, course)`. A primary key is the set that identifies a row, and its columns cannot be empty. An instructor row cannot exist until some student is enrolled in that course.
2. Before the delete, three rows are stored. The Java row is the only place that stores Kabir and phone `8888`.
3. `DELETE` removes only Asha/Java. The remaining list is the two SQL rows, both Meera. Kabir's name and phone are gone.
4. That is the deletion anomaly. The student's enrollment left, and the instructor's fact left with it, even if Kabir still teaches Java.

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

**Edges:** Deleting Rahul's SQL row leaves Meera's other copy on Asha. Deleting the last SQL row removes Meera as well. On an empty table the delete stays quiet. An insert that leaves `student` empty is rejected with `NOT NULL constraint failed`. That failing insert is not in the checked script.
:::

3. Why does `Rahul, Neha` break 1NF, while the `reg` script is already in 1NF?

:::answer
**Answer:** `Rahul, Neha` puts two students in one cell, so 1NF is broken. `students = 'Rahul'` returns no row. In `reg`, Rahul has his own row, so that script is in 1NF.

1. 1NF (first normal form) means each cell holds one value. A comma-joined list is two facts in one cell.
2. Table `bad` stores that list as text. An equality test wants the whole text. `Rahul` alone does not match, so the first query prints only the header `id`.
3. Each `reg` row holds one student and one course. `WHERE student = 'Rahul'` returns `Rahul|SQL`. The engine did not have to cut a list apart.
4. The primary key `(student, course)` stops a repeated pair. A primary key is the set that identifies a row. It is not the definition of 1NF, and together with atomic cells this shape is in 1NF.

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

**Edges:** An empty `bad` table also prints only a header, for a different reason: there is no row. `LIKE '%Rahul%'` can touch the list, and the cell is still not atomic. Two students may each have a row for the same course. Inserting the same student and the same course again is rejected by the primary key.
:::

4. Instructor depends on course, not on student. How does that partial dependency break 2NF?

:::answer
**Answer:** The SQL course always has instructor Meera, whichever student is enrolled. Instructor depends on `course` alone, not on the whole key `(student, course)`. That partial dependency breaks 2NF.

1. 2NF (second normal form) is the question when the primary key has two or more columns. A primary key is the set that identifies a row. Here it is `(student, course)`.
2. The query groups course with instructor. SQL appears only with Meera, and the student count is `2`. Java appears only with Kabir.
3. Changing the student does not change the instructor. Asha and Rahul both keep Meera on SQL. The non-key column `instructor` is fixed by one piece of the key, `course`.
4. A partial dependency means a non-key column depends on part of the key, not on the whole key. 2NF forbids that dependency. The fix is to store the instructor on the course's own table, apart from the enrollment.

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

**Edges:** A single student still leaves the instructor fixed by the course. The dependency does not disappear. An empty table returns no group row. If the key is only `course` and is not composite, this partial-dependency question does not arise. Two instructors for one course can arrive as separate rows and the group will show two lines. That data breaks the rule this table was using.
:::

5. Why is the phone transitive, and where does the BCNF teacher-subject story differ from 3NF?

:::answer
**Answer:** The phone depends on the instructor, and the instructor depends on the key. The phone does not depend on the key directly, so the dependency is transitive and 3NF breaks. BCNF is separate because a teacher can fix the subject while the teacher is not a candidate key, and 3NF still excuses that subject.

1. The first query shows one phone for each instructor: Kabir `8888`, Meera `9999`. The phone follows the instructor, not the student.
2. A transitive dependency means A determines B and B determines C, so A determines C as well. Here `(student, course)` determines the instructor, and the instructor determines the phone. 3NF (third normal form) says a non-key column should depend on the key alone. The phone depends on the instructor in the middle, so 3NF breaks.
3. In the second table Meera teaches SQL to two students. Teacher `Meera` fixes subject `SQL`. The teacher alone does not identify a row, because two rows exist. A candidate key is the smallest set that identifies a row. The teacher is not a candidate key.
4. BCNF (Boyce-Codd normal form) wants every determinant to be a candidate key. A determinant is a column that fixes another column. 3NF can excuse the subject, because the subject is part of a candidate key `(student, subject)`. BCNF does not give that excuse.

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

**Edges:** One update on an `instructor` table is enough to change a phone, once the phone is stored there a single time. On an empty `reg`, `DISTINCT` prints only a header. If the teacher is already a candidate key, one row per teacher, this BCNF break does not apply. Two subjects for one teacher mean the story "one teacher, one subject" was false data to begin with.
:::

6. Which of a summary table and a view is a stored copy, and why does a refresh matter?

:::answer
**Answer:** The summary table is a stored copy, so it still shows `9999` after the phone changes. The view is not a stored copy. It is a saved query, so it shows `1111`. The summary needs a refresh.

1. `summary` received phone `9999` as its own row. That row is a copy of the instructor's phone.
2. View `fresh` is only `SELECT phone FROM instructor`. A view is a saved query. It does not keep a second copy of the rows on disk.
3. The instructor's phone becomes `1111`. The summary row was not touched, so the first query still returns the old `9999`.
4. Reading the view makes the engine read the instructor's current row. The second query returns `1111`. A refresh means writing the summary copy again. Without that refresh, a report keeps showing the old phone.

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

**Edges:** On an empty instructor table the view prints only a header. The summary can still hold an old row. An `UPDATE` that sets the summary to `1111` makes that copy fresh until the next change. A direct `UPDATE` on the view fails in SQLite with `cannot modify fresh because it is a view`. That failing statement is not in this script.
:::

## Assignment

Write `CopyCount.java`. First print `phone` and `2`, the two rows Meera had before the split. Then print `phone` and `1`, the single instructor row. The public class and the file name must match. Do not read input. Do not treat the lesson digits `9999` as a real number.

```text
phone
2
phone
1
```

## Q&A

:::qa
What does the update anomaly do to Meera's phone?
---
`9999` sits on two rows, Asha/SQL and Rahul/SQL. The phone is one fact. Change the phone on one row and the other row stays old. The two rows disagree about Meera. The table raises no error. That is an update anomaly.

After the split, the phone sits once in `instructor`. The `JOIN` shows it for both students, but the store is one row. One `UPDATE` corrects both visible rows, because both rows read that same instructor row.
:::

:::qa
How are the insert and delete anomalies different?
---
Insert anomaly: Kabir's row cannot exist until some student takes Java, because the key is `(student, course)`. The instructor has no home in this table. Delete anomaly: delete Asha's only Java row and Kabir's `8888` leaves with it. The signup went, and the phone went too.

In the normalized tables, Kabir can live in `instructor` with no student. Deleting Asha's enroll row does not delete the instructor row. Both anomalies are closed. The foreign key ties a course to an instructor who exists.
:::

:::qa
How does 1NF recognize an atomic cell?
---
An atomic cell is one value. `Rahul, Neha` is two students, so two rows are required. A comma cell does not match "Rahul" by equality. `phone1` and `phone2` are a repeating group too. `9999` is one value, even with digits.

The `reg` script is in 1NF, because each cell is one value. It still breaks 2NF and 3NF. A clean 1NF does not mean the later forms are clean. The forms are separate checks.
:::

:::qa
Why does 2NF forbid a partial dependency?
---
The key is `(student, course)`. The instructor is known from the course alone. In this lesson, SQL is always Meera and Java is always Kabir. The student is part of the key, but the instructor does not depend on that part. That is partial. 2NF says a non-key column depends on the whole key.

The fix: the course keeps the instructor on its own row, and enroll keeps only student and course. The phone is a separate 3NF question. Do not call 2NF finished by sticking the phone onto the course.
:::

:::qa
What is the short story of 3NF and BCNF?
---
3NF forbids a transitive dependency. The key tells you the instructor, the instructor tells you the phone, and the phone is not directly on the key. That is why the phone sits once in the `instructor` table. The join returns the same three output rows.

BCNF wants every determinant to be a candidate key. In a table of student, subject, and teacher, each subject has one teacher and each teacher teaches one subject. Teacher fixes subject, but teacher is not a candidate key. 3NF can accept that, because subject is part of a key. BCNF does not. The fix is a small teacher-subject table.
:::

:::qa
When do you denormalize, and why is a view not a copy?
---
When a report's join is too slow and you accept a stored total, a summary table makes the read faster. The copy can go stale, so a refresh is required. The three rows in this chapter are not slow. Do not call them a slow report.

A view is a saved query. Reading it runs the join. The phone stays in one place. A view is not a stored copy. A summary table is a stored copy. Denormalize names the summary, not the view.
:::
