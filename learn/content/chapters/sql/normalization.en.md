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
name: LinkedIn
hi: Ek system jaise LinkedIn student, course, instructor, aur phone ek hi row mein rakh sakta hai, aur phone do baar likh sakta hai. Yeh LinkedIn ka schema nahi hai.
en: A system like LinkedIn could store student, course, instructor, and phone on one row, and store the phone twice. This is not LinkedIn's schema.
:::

:::steps
title: One fact, two copies
subtitle: Like LinkedIn writing Meera's phone on two signup rows
nodes: two phones | update | delete
captions: copy | drift | gone
pill: bad | copied
step: 1. Update | Change one copy and the other stays old | focus: 0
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
name: Google
hi: Ek system jaise Google ek cell mein do naam Rahul, Neha rakh sakta hai, jo 1NF todta hai kyunki cell atomic nahi rehta. Yeh Google ka sheet nahi hai.
en: A system like Google could store two names in one cell as Rahul, Neha, which breaks 1NF because the cell is not atomic. This is not Google's sheet.
:::

:::steps
title: One cell, one value
subtitle: Like Google refusing to keep two students in one cell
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
step: 4. 9999 | A repeating group means several values of the same kind in one cell, or columns such as and . | focus: 3
:::

1NF means every cell is atomic, and there is no repeating group. Atomic here means the cell is one value, not a list. The question "where is Rahul's row" should match by equality. A repeating group means several values of the same kind in one cell, or columns such as `phone1` and `phone2`. Both break 1NF.

The cell `Rahul, Neha` is two students. It has to become two rows: one for Rahul's course, and one for Neha's course. A comma-joined name is not one student. The phone `9999` is one value, even though it has four digits. Having digits is not a list. Two names are a list.

### 2.2 The script is already one value per cell

The `reg` table above is in 1NF. Each cell is one student, one course, one instructor, or one phone. `Rahul, Neha` is not in that script. The 1NF break is a separate example, told in words. The script breaks 2NF and 3NF, which are the next sections. The normal forms do not climb in a way that makes a later form automatic: 1NF can hold while 2NF is still broken. That is what happened to this table.

`ORDER BY` showed three separate rows. No cell is hiding two people's names. The anomaly comes from a copy, not from a list. Do not give both problems one name.

## 3. Second normal form

:::company
name: Netflix
hi: Ek system jaise Netflix signup ko viewer aur title se key kare, jabki host sirf title pe depend kare. Yeh partial dependency hai. Yeh Netflix ka table nahi hai.
en: A system like Netflix could key a signup by viewer and title while the host depends only on the title. That is a partial dependency. This is not Netflix's table.
:::

:::steps
title: The key is two columns
subtitle: Like Netflix knowing the host from the title, not from the viewer
nodes: student | course | instructor
captions: part | part | only course
pill: warn | 2NF
step: 1. Whole key | Student and course together identify the row | focus: 1
step: 2. Part | Course alone tells the instructor | focus: 2
step: 3. Split | A course table, and an enroll table | focus: 1
step: 4. student | This node is student. Its role in the picture is part. | focus: 0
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
name: Zomato
hi: Ek system jaise Zomato phone ko instructor pe latka sakta hai, course pe seedha nahi. Yeh transitive dependency hai. Yeh Zomato ka class table nahi hai.
en: A system like Zomato could hang the phone off the instructor rather than off the course. That is a transitive dependency. This is not Zomato's class table.
:::

:::steps
title: Phone follows the instructor
subtitle: Like Zomato keeping the phone on one instructor row
nodes: key | instructor | phone
captions: enroll | course | once
pill: ok | one phone
step: 1. Transitive | The key tells the instructor, and the instructor tells the phone | focus: 1
step: 2. Split | The instructor table keeps the phone once | focus: 1
step: 3. JOIN | The same three facts show up again | focus: 2
step: 4. key | This node is key. Its role in the picture is enroll. | focus: 0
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
name: Flipkart
hi: Ek system jaise Flipkart report ke liye ek stored total rakh sakta hai jab join dheema ho, aur us copy ko refresh karna pade. Yeh Flipkart ka warehouse nahi hai.
en: A system like Flipkart could keep a stored total for a report when the join is too slow, and that copy must be refreshed. This is not Flipkart's warehouse.
:::

:::steps
title: A copy you must refresh
subtitle: Like Flipkart storing a total when the join is too slow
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
Start from the sample in the question. Update anomaly: Meera's phone is one fact, stored as two copies. The two SQL rows will disagree about Meera. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

2. Why can Kabir not be inserted before a student, and why does deleting Asha's Java row remove the phone?

:::answer
Start from the sample in the question. The phone is stored once, in `instructor`. The `JOIN` shows it again on the three rows. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

3. Why does `Rahul, Neha` break 1NF, while the `reg` script is already in 1NF?

:::answer
Start from `Rahul, Neha`, `reg`. Each cell is one student, one course, one instructor, or one phone. The 1NF break is a separate example, told in words. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

4. Instructor depends on course, not on student. How does that partial dependency break 2NF?

:::answer
Start from the sample in the question. 2NF is a question only when the primary key is composite, meaning two or more columns. A partial dependency means a non-key column depends on only part of the key, not on the whole key. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

5. Why is the phone transitive, and where does the BCNF teacher-subject story differ from 3NF?

:::answer
Start from the sample in the question. How does the registration table show the anomalies? Why does 1NF (first normal form) want an atomic cell, and why must `Rahul, Neha` become two rows? Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

6. Which of a summary table and a view is a stored copy, and why does a refresh matter?

:::answer
Start from the sample in the question. When you read it, the engine runs the join. [Views & Stored Procedures](../views-stored-procedures/) opens the view. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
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
