---
title: Keys & Constraints
slug: keys-constraints
section: sql
description: A dry run of super keys, primary keys, CHECK, DEFAULT, foreign keys, and delete actions.
tags: [sql, primary-key, foreign-key, unique, check]
---

## Introduction

A key is a set of columns that picks one row out from the others. A constraint is a rule the engine stores, before application code runs. This chapter answers five questions. What is the difference between a super key, a candidate key, a primary key, and an alternate key? What do `NOT NULL`, `UNIQUE`, `CHECK`, and `DEFAULT` do to a bad value? How does a foreign key point at a parent, and why does `ON DELETE CASCADE` remove child rows? Why does `ON DELETE SET NULL` keep the row, and why does `ON DELETE RESTRICT` block the parent? How is a composite key built from two columns, and what does the engine say when a rule breaks?

The scripts run on SQLite. The names are lesson names. They are not a private company chart. `PRAGMA foreign_keys = ON` is in the script so a reader can see that line. The SQL runner in this folder already turns the pragma on. [DBMS Basics](../dbms-basics/) already showed a table and a row. [SQL CRUD](../sql-crud/) already showed insert and delete. Rollback of a failed statement is in [Transactions & ACID](../transactions-acid/). Finding a unique key quickly is in [Indexes](../indexes/).

## 1. Super key, candidate key, primary, alternate

:::company
name: Google Maps
hi: Google Maps yeh khule mein karta hai: koi jagah search karta hai aur map route dikhata hai. Diagram yahi dikhata hai: client id ko primary key aur unique client code ko alternate key rakhta hai.
en: Google Maps uses client id as the primary key and a unique client code as the alternate key. In public, a person searches a place and the map draws a route.
:::

:::steps
title: Pick the minimal key
subtitle: Like Google Maps keeping id as primary and name as alternate
nodes: super | candidate | primary
captions: unique | minimal | chosen
pill: ok | two keys
step: 1. Super | id is unique, so id plus code is unique too | focus: 0
step: 2. Candidate | Remove the extra column and the row is still identified | focus: 1
step: 3. Alternate | name is UNIQUE NOT NULL and was not chosen as primary | focus: 2
:::

### 1.1 Super key and candidate key

:::steps
title: Super key and candidate key
subtitle: Like a worked trace of Super key and candidate key
nodes: parent | id | (id) | (id, code)
captions: start | check | result | edge
pill: ok | trace
step: 1. parent | A super key is any set of columns that makes a row unique. | focus: 0
step: 2. id | In parent, id is unique, so (id) is a super key. | focus: 1
step: 3. (id) | is a super key too, because was already unique. | focus: 2
step: 4. (id, code) | An extra column does not break uniqueness. | focus: 3
:::

A super key is any set of columns that makes a row unique. In `parent`, `id` is unique, so `(id)` is a super key. `(id, code)` is a super key too, because `id` was already unique. An extra column does not break uniqueness. `code` alone is not a super key. Two people can both have a NULL code, or the same text. `NULL = NULL` is not true, so "the same" is not a safe claim either.

A candidate key is a minimal super key. The set is so small that removing one column loses uniqueness. `(id)` is a candidate, because nothing is left if `id` is removed. `(id, code)` is not a candidate, because after `code` is removed `(id)` is still unique. A candidate does not mean "any unique set". It means "a smallest unique set".

### 1.2 Primary key and alternate key

A primary key is the candidate you chose as the identity of the table. A table has one primary key. Here `id` is the primary key. `name` is `UNIQUE NOT NULL`, so `name` is a candidate too. It was not chosen as the primary key, so `name` is the alternate key. An alternate key is another candidate, not just any column that looks unique. `code` is not an alternate key, because it is not unique.

The standard says a primary key cannot be NULL and cannot be duplicated. In SQLite, `INTEGER PRIMARY KEY` enforces that NOT NULL rule. `INT PRIMARY KEY` is an old quirk and can store NULL. The scripts in this chapter do not insert a NULL id. On your own table, write `INTEGER PRIMARY KEY`, or add `NOT NULL`. A duplicate id is still rejected. Inserting id 1 a second time reports `UNIQUE constraint failed: parent.id`. The new row is not stored.

## 2. NOT NULL, UNIQUE, CHECK, and DEFAULT

:::company
name: Zomato
hi: Zomato yeh khule mein karta hai: diner restaurant se order karta hai aur delivery partner wahi order laata hai. Diagram yahi dikhata hai: qty ko zero se bada CHECK aur missing qty par DEFAULT 1 rakhta hai.
en: Zomato checks that qty is above zero and DEFAULT a missing qty to 1. In public, a diner orders from a restaurant and a delivery partner brings that order.
:::

:::steps
title: Fill, then test
subtitle: Like Zomato filling a missing qty with 1 and blocking zero
nodes: NOT NULL | CHECK | DEFAULT
captions: required | above 0 | fill 1
pill: ok | default 1
step: 1. NOT NULL | The column cannot be left empty | focus: 0
step: 2. CHECK | qty > 0 must be true, and 0 fails | focus: 1
step: 3. DEFAULT | Omit qty and the engine writes 1 | focus: 2
:::

### 2.1 NOT NULL and UNIQUE

:::steps
title: NOT NULL and UNIQUE
subtitle: Like a worked trace of NOT NULL and UNIQUE
nodes: NOT NULL | '' | UNIQUE | UNIQUE NOT NULL
captions: start | check | result | edge
pill: ok | trace
step: 1. NOT NULL | means the column must hold a value. | focus: 0
step: 2. '' | An insert of NULL fails the statement. | focus: 1
step: 3. UNIQUE | The empty string is not NULL. | focus: 2
step: 4. UNIQUE NOT NULL | It is a value, so does not block it. | focus: 3
:::

`NOT NULL` means the column must hold a value. An insert of NULL fails the statement. The empty string `''` is not NULL. It is a value, so `NOT NULL` does not block it. `UNIQUE` means two rows cannot hold the same value. SQLite allows several NULLs in a `UNIQUE` column, because NULL is not equal to NULL. That is why `UNIQUE` alone does not make a candidate key. A candidate needs `UNIQUE NOT NULL`, the way `name` is written.

A duplicate primary key and a duplicate `UNIQUE` value both say `UNIQUE constraint failed`. `CHECK` and a foreign key use a different line, covered below. Keep this: when a rule breaks, the row is not stored. The statement stops with an error. A half-written row does not land in the table.

### 2.2 CHECK and DEFAULT

`CHECK (qty > 0)` must be true when the row is written. A qty of 0 or a negative number reports `CHECK constraint failed: qty > 0`. The row is not stored. `DEFAULT 1` runs when the `INSERT` omits that column. If you send qty 3, 3 is stored, not the default. `UPDATE` does not replace an old value with the default. The default is only for a missing insert.

The first insert below sends only `id`, so qty is 1. The second insert sends qty 3, so qty is 3. Both pass `CHECK`, because 1 and 3 are above zero. The CASCADE table later has the same `CHECK` and `DEFAULT`, but every insert there sends qty, so the default is not visible there.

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
name: Swiggy
hi: Swiggy yeh khule mein karta hai: customer khana order karta hai, restaurant accept karta hai, aur delivery partner wahi order le jaata hai. Diagram yahi dikhata hai: parent booking delete hone par child seat rows CASCADE se hata hai.
en: Swiggy cascades child seat rows when the parent booking row is deleted. In public, a customer places a food order, the restaurant accepts it, and a delivery partner carries that order.
:::

:::steps
title: Delete the parent, drop the children
subtitle: Like Swiggy removing child seats when the parent is deleted
nodes: parent 1 | CASCADE | child 12
captions: Asha | drop 10, 11 | Rahul stays
pill: ok | one child
step: 1. Before | Children 10 and 11 point at Asha, and 12 points at Rahul | focus: 0
step: 2. Delete | Parent id 1 goes, and its children go with it | focus: 1
step: 3. After | Only 12 | focus: 2
:::

### 3.1 The parent row must exist

:::steps
title: The parent row must exist
subtitle: Like a worked trace of The parent row must exist
nodes: child.pid | parent.id | PRAGMA foreign_keys = ON | pid
captions: start | check | result | edge
pill: ok | trace
step: 1. child.pid | A foreign key means a child column points at a parent key. | focus: 0
step: 2. parent.id | tells SQLite to honor that rule. | focus: 1
step: 3. PRAGMA foreign_keys = ON | Without the pragma, the sqlite shell can ignore foreign keys, and a child can store a parent id that does not exist. | focus: 2
step: 4. pid | The runner in this folder already turns the pragma on. | focus: 3
:::

A foreign key means a child column points at a parent key. Here `child.pid` points at `parent.id`. `PRAGMA foreign_keys = ON` tells SQLite to honor that rule. Without the pragma, the sqlite shell can ignore foreign keys, and a child can store a parent id that does not exist. The runner in this folder already turns the pragma on. The line is in the script so you can see it, and so a paste into the shell keeps the rule on.

If there is no parent and the child uses `pid` 1, the message is `FOREIGN KEY constraint failed`. The row is not stored. That line is different from `CHECK`, but both contain "constraint failed". The duplicate primary key line is different: `UNIQUE constraint failed`.

### 3.2 CASCADE removes the matching children

Before the delete there are three children. Child 10 has pid 1 and qty 2, which is Asha. Child 11 has pid 1 and qty 1, which is also Asha. Child 12 has pid 2 and qty 3, which is Rahul. `DELETE FROM parent WHERE id = 1` removes Asha. `ON DELETE CASCADE` also removes children whose pid is 1. Children 10 and 11 go. Child 12 points at Rahul, and Rahul was not deleted, so 12 stays. The result is `12|2|3`.

A qty of 0 fails `CHECK` on this table. Omit qty on an insert and `DEFAULT 1` applies. The inserts in this script send qty, so the default does not run here. That case already showed up in the `item` query.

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

`name` on this table is `UNIQUE NOT NULL`. That is the alternate key from the first section. `id` is the primary key. `code` is not a key.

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
name: Netflix
hi: Netflix yeh khule mein karta hai: viewer play dabata hai aur woh title stream hona shuru hota hai. Diagram yahi dikhata hai: driver row delete hone par trip row ko SET NULL se rakhta hai.
en: Netflix sets NULL on a trip row when the driver row is deleted. In public, a viewer presses play and that title starts streaming.
:::

:::steps
title: Keep the child, clear the link
subtitle: Like Netflix keeping the trip row when the driver is deleted
nodes: delete parent | SET NULL | child stays
captions: Asha gone | pid NULL | id 10
pill: warn | delete blocked
step: 2. SET NULL | Child 10 stays, and pid becomes NULL | focus: 1
step: 2. Nullable | If pid is NOT NULL, SET NULL fails | focus: 1
step: 3. RESTRICT | While a child remains, the parent delete does not happen | focus: 2
step: 1. delete parent | In "Keep the child, clear the link", delete parent is the first stop, before SET NULL. The note "Asha gone" is what you check on this stop: delete parent means Asha gone at this moment. | focus: 0
:::

### 4.1 SET NULL keeps the row

:::steps
title: SET NULL keeps the row
subtitle: Like a worked trace of SET NULL keeps the row
nodes: ON DELETE SET NULL | pid | 10/NULL | SET NULL
captions: start | check | result | edge
pill: ok | trace
step: 1. ON DELETE SET NULL | does not remove the child when the parent is deleted. | focus: 0
step: 2. pid | In this script parent 1 is Asha, and child 10 points at her. | focus: 1
step: 3. 10/NULL | After the delete, the child id is still 10 and pid is NULL. | focus: 2
step: 4. SET NULL | The link is gone, and the row remains. | focus: 3
:::

`ON DELETE SET NULL` does not remove the child when the parent is deleted. It writes NULL into `pid`. In this script parent 1 is Asha, and child 10 points at her. After the delete, the child id is still 10 and pid is NULL. The output is `10|NULL`. The link is gone, and the row remains.

`SET NULL` can run only when `pid` allows NULL. If `pid` is `NOT NULL`, that same delete fails. The message is `NOT NULL constraint failed: child.pid`. The parent row stays, and the child row stays with the old pid. Leave the `SET NULL` column nullable. In the CASCADE script, pid is nullable too, but the action is CASCADE, so it does not write NULL.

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

`ON DELETE RESTRICT` and `ON DELETE NO ACTION` do not allow a parent delete while a child still points at that parent. With `PRAGMA foreign_keys = ON`, both reject the delete. The message is `FOREIGN KEY constraint failed`. The parent row stays. The child row stays too. The child does not vanish the way it does under CASCADE, and pid does not become NULL the way it does under `SET NULL`.

The difference shows up when the constraint is deferred. `RESTRICT` blocks immediately, even if the check was written for later. `NO ACTION` looks at check time, so inside one transaction the child can be removed first and the parent delete can then succeed. In ordinary SQLite a foreign key is not deferred. The result of both is the same: while a child remains, the parent delete is rejected, and the parent row stays where it was. Write the action. A foreign key with no action clause hits this same rejection, because the default action is `NO ACTION`.

## 5. Composite keys and violations

:::company
name: IRCTC
hi: IRCTC yeh khule mein karta hai: passenger train book karta hai aur site us booking ka PNR dikhati hai. Diagram yahi dikhata hai: order id aur line number ko milakar composite primary key bana hai.
en: IRCTC makes a composite primary key from order id and line number. In public, a passenger books a train and the site shows that booking's PNR.
:::

:::steps
title: Two columns, one key
subtitle: Like IRCTC making one key from an order and a line
nodes: student | course | pair
captions: may repeat | may repeat | unique
pill: warn | statement fails
step: 1. student | student: Asha plus SQL is once, and Asha plus Java is different | focus: 0
step: 3. Super | The pair plus mark is unique too, but it is not minimal | focus: 2
step: 3. Fail | A duplicate pair, a CHECK, or a foreign key stops the statement | focus: 2
step: 2. course | In "Two columns, one key", course sits between student and pair. The note "may repeat" is what you check on this stop: course means may repeat at this moment. | focus: 1
:::

### 5.1 A key made of two columns

:::steps
title: A key made of two columns
subtitle: Like a worked trace of A key made of two columns
nodes: PRIMARY KEY (student, course | student | course | ORDER BY student, course
captions: start | check | result | edge
pill: ok | trace
step: 1. PRIMARY KEY (student, course | A composite key is a key made of two or more columns. | focus: 0
step: 2. student | means the pair is unique. | focus: 1
step: 3. course | Below, Asha appears twice, because the courses Java and SQL differ. | focus: 2
step: 4. ORDER BY student, course | SQL appears twice, because the students Asha and Rahul differ. | focus: 3
:::

A composite key is a key made of two or more columns. `PRIMARY KEY (student, course)` means the pair is unique. `student` alone can repeat. `course` alone can repeat. The pair cannot repeat. Below, Asha appears twice, because the courses Java and SQL differ. SQL appears twice, because the students Asha and Rahul differ. `ORDER BY student, course` puts Java before SQL, so Asha Java comes first.

`(student, course)` is a candidate, because removing either column loses uniqueness. `(student, course, mark)` is a super key, because the pair was already unique and `mark` is extra. It is not a candidate, because the pair stays unique after `mark` is removed. A super key can be wider than a candidate. A candidate is minimal.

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
subtitle: Like a worked trace of What a violation does
nodes: UNIQUE constraint failed | CHECK | CHECK constraint failed | pid
captions: start | check | result | edge
pill: ok | trace
step: 1. UNIQUE constraint failed | A violation means the statement breaks a rule, and the engine rejects it. | focus: 0
step: 2. CHECK | The bad row is not stored. | focus: 1
step: 3. CHECK constraint failed | What was already valid stays. | focus: 2
step: 4. pid | A duplicate primary key reports UNIQUE constraint failed. | focus: 3
:::

A violation means the statement breaks a rule, and the engine rejects it. The bad row is not stored. What was already valid stays. A duplicate primary key reports `UNIQUE constraint failed`. `CHECK` reports `CHECK constraint failed`. A foreign key, whether the `pid` is missing or `ON DELETE RESTRICT` tries to remove a parent that still has a child, reports `FOREIGN KEY constraint failed`. All three contain the words "constraint failed". The `UNIQUE` line starts differently.

When `ON DELETE RESTRICT` fails, the parent row stays. `SET NULL` on a column that is `NOT NULL` reports `NOT NULL constraint failed`, and the parent still stays. Those failing statements are not inside a checked SQL fence in this chapter, because the runner treats them as errors. The messages are in the prose so you can recognize them. The larger rollback story is in [Transactions & ACID](../transactions-acid/).

> Keep this: a candidate is minimal. The primary key is the candidate you chose. An alternate key is a remaining candidate. Several NULLs can sit in a `UNIQUE` column, so write `NOT NULL` on a key. While a child remains, `RESTRICT` does not remove the parent.

## Summary

- **1. Super key, candidate key, primary, alternate.** A super key is any set of columns that makes a row unique.
- **2. NOT NULL, UNIQUE, CHECK, and DEFAULT.** `NOT NULL` means the column must hold a value.
- **3. Foreign key and ON DELETE CASCADE.** A foreign key means a child column points at a parent key.
- **4. ON DELETE SET NULL and RESTRICT.** `ON DELETE SET NULL` does not remove the child when the parent is deleted.
- **5. Composite keys and violations.** A composite key is a key made of two or more columns.
- a candidate is minimal. The primary key is the candidate you chose. An alternate key is a remaining candidate. Several NULLs can sit in a `UNIQUE` column, so write `NOT NULL` on a key. While a child remains, `RESTRICT` does not remove the parent.
## Practice Questions

1. Why is `(id)` a candidate, and why is `(id, code)` a super key but not a candidate?

:::answer
**Answer:** `(id)` is a candidate key, because id alone identifies every row. `(id, code)` is a super key and not a candidate, because id still identifies the row after `code` is removed. In this sample the code `A` sits on two rows.

1. A super key is any set of columns that identifies a row. A candidate key is the smallest super key. Remove any one of its columns and the identity breaks.
2. `id` is the primary key. A primary key is the candidate the table chose. Id `1` and id `2` are different rows, even though both codes are `A`.
3. `(id, code)` is unique only because `id` is unique. The extra column `code` is not required for identity. That makes it a super key and not a candidate.
4. `code` alone is not a candidate, because `A` appears twice. Two rows can share one code.

```sql
CREATE TABLE parent (
  id INT PRIMARY KEY,
  name TEXT NOT NULL UNIQUE,
  code TEXT
);
INSERT INTO parent (id, name, code) VALUES (1, 'Asha', 'A'), (2, 'Rahul', 'A');
SELECT id, name, code FROM parent ORDER BY id;
```

**Expected output**

```output
id|name|code
1|Asha|A
2|Rahul|A
```

**Edges:** An empty table has no row, and `id` is still a candidate. Inserting a second row with id `1` raises `UNIQUE constraint failed: parent.id`. NULL `code` is allowed on more than one row, so code cannot become a candidate. `name` is a separate candidate here, because it is both `UNIQUE` and `NOT NULL`.
:::

2. Why is `name` an alternate key? Why is `UNIQUE` alone not enough for a candidate?

:::answer
**Answer:** `name` is an alternate key because it is a candidate and it is not the primary key. `UNIQUE` alone is not enough for a candidate, because two NULL names are saved and those rows are not identified by the name.

1. In this table the primary key is `id`. A primary key is the candidate that was chosen. An alternate key is another candidate that was not chosen as primary.
2. The chapter's `name` column is `NOT NULL` and `UNIQUE`. Every row has a name, and a repeated name is rejected. That column can identify a row, so it is an alternate key.
3. `badge.name` below is only `UNIQUE`. NULL means unknown. SQLite does not treat one NULL as equal to another NULL inside a UNIQUE check, so id `1` and id `2` both keep a NULL name.
4. Rows whose name is NULL cannot be found by that name. A candidate key has to identify every row. `UNIQUE` alone does not make that promise. `NOT NULL` has to sit beside it.

```sql
CREATE TABLE badge (
  id INT PRIMARY KEY,
  name TEXT UNIQUE
);
INSERT INTO badge (id, name) VALUES (1, NULL), (2, NULL);
SELECT id, name FROM badge ORDER BY id;
```

**Expected output**

```output
id|name
1|NULL
2|NULL
```

**Edges:** A third NULL name inserts as well. Writing the name `Asha` on two rows raises `UNIQUE constraint failed: badge.name`. An empty table has no name. A NULL insert into `NOT NULL UNIQUE` stops with `NOT NULL constraint failed`. A primary key itself cannot be NULL.
:::

3. Which value is stored when qty is omitted? Which message appears for qty 0?

:::answer
**Answer:** When qty is omitted, the saved value is `1`. On qty `0`, the message is `CHECK constraint failed: qty > 0`, and that row is not saved.

1. `DEFAULT 1` runs when `INSERT` leaves the column out. The line for id `1` gives no qty, so the engine stores `1`.
2. Id `2` was given qty `3`. The default does not run when a value is present. The result is `3`.
3. `CHECK (qty > 0)` has to be true at write time. `0` fails that test. `0 > 0` is false. The engine rejects the row.
4. Rows that were already valid stay in place. A bad insert does not remove them. That failing insert is not in the script, because the runner stops on the error.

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

**Edges:** An empty table has no qty. A negative qty raises the same CHECK message. `UPDATE` does not replace an old qty with the default. The default is only for a missing insert. A repeated primary key raises `UNIQUE constraint failed: item.id`. A primary key is the column that identifies a row.
:::

4. Which children point at Asha before CASCADE, and which row remains after the delete?

:::answer
**Answer:** Before CASCADE, Asha (id `1`) has children `10` and `11`. After the delete, only child `12` remains, with pid `2`.

1. The foreign key `pid` points at the parent's `id`. A foreign key is a column that must match a parent row, or the write is rejected. `ON DELETE CASCADE` means deleting the parent also deletes those children.
2. The first list shows Asha's two children: qty `2` and qty `1`. Rahul's child `12` is outside this filter, because its pid is not `1`.
3. `DELETE FROM parent WHERE id = 1` removes Asha. The engine also removes children `10` and `11`.
4. The last list is only `12|2|3`. Rahul and that child are untouched by this delete.

```sql
PRAGMA foreign_keys = ON;
CREATE TABLE parent (
  id INT PRIMARY KEY,
  name TEXT NOT NULL UNIQUE
);
CREATE TABLE child (
  id INT PRIMARY KEY,
  pid INT,
  qty INT NOT NULL DEFAULT 1 CHECK (qty > 0),
  FOREIGN KEY (pid) REFERENCES parent(id) ON DELETE CASCADE
);
INSERT INTO parent (id, name) VALUES (1, 'Asha'), (2, 'Rahul');
INSERT INTO child (id, pid, qty) VALUES (10, 1, 2), (11, 1, 1), (12, 2, 3);
SELECT id, pid, qty FROM child WHERE pid = 1 ORDER BY id;
DELETE FROM parent WHERE id = 1;
SELECT id, pid, qty FROM child ORDER BY id;
```

**Expected output**

```output
id|pid|qty
10|1|2
11|1|1

id|pid|qty
12|2|3
```

**Edges:** If Asha has no child, the delete removes only the parent. A bad pid, such as `9`, raises `FOREIGN KEY constraint failed` on insert. An empty child table gives CASCADE nothing to remove. With `PRAGMA foreign_keys` off, this rule is asleep. In this runner the pragma is on.
:::

5. What is pid after `SET NULL`? Why does the delete fail if `pid` is `NOT NULL`?

:::answer
**Answer:** After `SET NULL`, pid is NULL. Child row `10` remains. If `pid` is `NOT NULL`, the delete fails with `NOT NULL constraint failed: child.pid`, and the parent stays.

1. `ON DELETE SET NULL` does not remove the child when the parent is deleted. It writes NULL into the matching column. NULL means the row no longer points at a parent.
2. Before the delete, pid is `1`. After Asha is removed, the query returns `10|NULL`. The row is alive. The link is not.
3. A foreign key allows NULL when the column may be NULL. A foreign key is a column that matches a parent or is NULL.
4. A `NOT NULL` pid cannot accept NULL. The engine stops the parent delete with `NOT NULL constraint failed: child.pid`. The parent row stays in that failing case. That statement is not in the script.

```sql
PRAGMA foreign_keys = ON;
CREATE TABLE parent (id INT PRIMARY KEY, name TEXT NOT NULL);
CREATE TABLE child (
  id INT PRIMARY KEY,
  pid INT REFERENCES parent(id) ON DELETE SET NULL
);
INSERT INTO parent VALUES (1, 'Asha');
INSERT INTO child VALUES (10, 1);
DELETE FROM parent WHERE id = 1;
SELECT id, pid FROM child;
```

**Expected output**

```output
id|pid
10|NULL
```

**Edges:** A child that already has a NULL pid is left as it is when the parent is deleted. An empty child table means the delete only removes the parent. Two children both get a NULL pid. A bad action name is a SQLite syntax error. The rule is not skipped in silence.
:::

6. Why do `RESTRICT` and `NO ACTION` reject a parent delete in ordinary SQLite? Does the parent row stay?

:::answer
**Answer:** In ordinary SQLite, `RESTRICT` and `NO ACTION` both reject the parent delete while child `10` still points at pid `1`. The message is `FOREIGN KEY constraint failed`. The parent row stays.

1. The query below shows child `10` pointing at parent `1`. While that link exists, removing the parent breaks the rule.
2. `ON DELETE RESTRICT` stops immediately. `ON DELETE NO ACTION` stops at check time. Ordinary SQLite does not defer a foreign key, so both end the same way: the delete fails and the parent remains.
3. The default action of a foreign key is `NO ACTION`. The same rejection appears when no action is written. A foreign key is a column that must match a parent row.
4. CASCADE removes the children. SET NULL writes NULL into pid. RESTRICT and NO ACTION do neither. They refuse the write.

```sql
PRAGMA foreign_keys = ON;
CREATE TABLE parent (id INT PRIMARY KEY, name TEXT NOT NULL);
CREATE TABLE child (
  id INT PRIMARY KEY,
  pid INT REFERENCES parent(id) ON DELETE RESTRICT
);
INSERT INTO parent VALUES (1, 'Asha');
INSERT INTO child VALUES (10, 1);
SELECT p.id AS parent_id, c.id AS child_id
FROM parent p
JOIN child c ON c.pid = p.id;
```

**Expected output**

```output
parent_id|child_id
1|10
```

**Edges:** Once the child is deleted first, the parent delete can succeed. An empty child table gives RESTRICT nothing to block. A join pairs rows from two tables when a condition is true. The join here is only for display. The failing delete is not in the script, because the runner stops on `FOREIGN KEY constraint failed`. With a deferred `NO ACTION`, removing the child earlier in the same transaction can let the parent delete through. `RESTRICT` still stops at once, even when checks are deferred.
:::

## Assignment

Write `CascadeLine.java`. Print `12|2|3` on the first line. That is the child that remains after CASCADE. Print `NULL` on the second line. That is the pid after SET NULL. The public class and the file name must match. Do not use `System.in`. Run both SQL scripts and match these lines.

```text
12|2|3
NULL
```

## Q&A

:::qa
What is the difference between a super key, a candidate key, a primary key, and an alternate key?
---
A super key is any set that identifies a row uniquely. `(id)` is a super key. `(id, code)` is one too, because an extra column does not break uniqueness. A candidate key is a minimal super key. Remove even one column and the set is no longer unique. `(id, code)` is not a candidate, because `(id)` is enough without `code`. That is what minimal means.

A primary key is the one candidate chosen as the identity of the table. Here that is `id`. An alternate key is a remaining candidate. `name` is `UNIQUE NOT NULL`, so it is a candidate, and it was not chosen as the primary key, so it is the alternate key. `code` is not an alternate key. It is not unique, and it can be NULL.
:::

:::qa
Why can a SQLite primary key store NULL?
---
The SQL standard says a primary key cannot be NULL and cannot be duplicated. SQLite enforces NOT NULL on `INTEGER PRIMARY KEY`. `INT PRIMARY KEY` is an old quirk. A NULL insert can succeed on it. The scripts in this chapter do not insert a NULL id, but the column type is written as `INT`. On your own table, write `INTEGER PRIMARY KEY`, or write `NOT NULL` beside it, so NULL is rejected.

A duplicate is a separate rule, and the quirk does not waive it. Inserting the same id a second time reports `UNIQUE constraint failed`, and the new row is not stored. `name` is written `UNIQUE NOT NULL`, so that column accepts neither NULL nor a duplicate. That is what makes it an alternate key.
:::

:::qa
How do CHECK and DEFAULT work together?
---
`CHECK (qty > 0)` applies to every value that is written. 0 and a negative number fail. The message is `CHECK constraint failed: qty > 0`. The row is not stored. `DEFAULT 1` fills the column when an `INSERT` omits qty. If you send 3, 3 is stored. The default does not rewrite an old row on `UPDATE`.

The two can sit together, because the default 1 passes the check. If the default were 0, a missing insert would fail the check too. Give the default a value that makes the check true. `DEFAULT` beside `NOT NULL` is useful because the column cannot be empty, and you do not want to type the number on every insert.
:::

:::qa
Why is PRAGMA foreign_keys = ON written in the script?
---
SQLite ignores foreign keys until this pragma is on. Without it, a child can store a `pid` whose parent does not exist, and a parent can be deleted while a child still points at it. The rule can be written and still asleep. The runner in this folder turns the pragma on before the script. The line is still in the script, so a paste into the shell shows the rule turned on.

After the pragma is on, a bad `pid` reports `FOREIGN KEY constraint failed`. `ON DELETE CASCADE`, `SET NULL`, and `RESTRICT` actually run only after this switch. If the pragma is off, the action clause does nothing either. Keep the pragma with the script in a test, so the result does not depend on a shell that leaves the pragma off.
:::

:::qa
What remains under CASCADE, SET NULL, and RESTRICT?
---
`CASCADE` removes the matching children with the parent. When Asha is deleted, children 10 and 11 go. Child 12 points at Rahul, so `12|2|3` remains. `SET NULL` keeps the child and writes NULL into `pid`, so the row is `10|NULL`. If `pid` is `NOT NULL`, that write cannot happen, the message is `NOT NULL constraint failed`, and the parent stays.

`RESTRICT` and ordinary `NO ACTION` reject a parent delete while a child remains. The message is `FOREIGN KEY constraint failed`. The parent row stays, and the child stays too. On a deferred constraint, `NO ACTION` can wait until check time and `RESTRICT` blocks immediately. The foreign key here is not deferred, so both refuse to drop the parent.
:::

:::qa
Which value can repeat in a composite key?
---
A composite primary key `(student, course)` makes the pair unique. The student alone can repeat. Asha with Java and Asha with SQL are both valid. The course alone can repeat. Asha with SQL and Rahul with SQL are both valid. The same pair cannot appear twice. A second Asha plus SQL reports `UNIQUE constraint failed`, because primary-key uniqueness fails with the `UNIQUE` line.

The pair is a candidate, because removing one column no longer separates two Ashas or two SQL rows. The pair plus `mark` is a super key, not a candidate, because `mark` is extra. A super key is any unique set, and a candidate is its minimal form. The order came from `ORDER BY student, course`, not from the key itself.
:::
