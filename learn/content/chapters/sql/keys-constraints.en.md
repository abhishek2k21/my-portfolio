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
name: Zerodha
hi: Ek system jaise Zerodha client id ko primary key aur unique client code ko alternate key rakh sakta hai. Yeh Zerodha ka account table nahi hai.
en: A system like Zerodha could use client id as the primary key and a unique client code as the alternate key. This is not Zerodha's account table.
:::

:::steps
title: Pick the minimal key
subtitle: Like Zerodha keeping id as primary and name as alternate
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
step: 2. id | In , is unique, so is a super key. | focus: 1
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
name: Paytm
hi: Ek system jaise Paytm qty ko zero se bada CHECK aur missing qty par DEFAULT 1 rakh sakta hai. Yeh Paytm ka wallet code nahi hai.
en: A system like Paytm could CHECK that qty is above zero and DEFAULT a missing qty to 1. This is not Paytm's wallet code.
:::

:::steps
title: Fill, then test
subtitle: Like Paytm filling a missing qty with 1 and blocking zero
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
name: IRCTC
hi: Ek system jaise IRCTC parent booking delete hone par child seat rows CASCADE se hata sakta hai. Yeh IRCTC ka booking code nahi hai.
en: A system like IRCTC could CASCADE child seat rows when the parent booking row is deleted. This is not IRCTC's booking code.
:::

:::steps
title: Delete the parent, drop the children
subtitle: Like IRCTC removing child seats when the parent is deleted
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
name: Ola
hi: Ek system jaise Ola driver row delete hone par trip row ko SET NULL se rakh sakta hai. Yeh Ola ka trip table nahi hai.
en: A system like Ola could SET NULL on a trip row when the driver row is deleted. This is not Ola's trip table.
:::

:::steps
title: Keep the child, clear the link
subtitle: Like Ola keeping the trip row when the driver is deleted
nodes: delete parent | SET NULL | child stays
captions: Asha gone | pid NULL | id 10
pill: warn | delete blocked
step: 1. SET NULL | Child 10 stays, and pid becomes NULL | focus: 1
step: 2. Nullable | If pid is NOT NULL, SET NULL fails | focus: 1
step: 3. RESTRICT | While a child remains, the parent delete does not happen | focus: 2
step: 4. delete parent | This node is delete parent. Its role in the picture is Asha gone. | focus: 0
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
name: Flipkart
hi: Ek system jaise Flipkart order id aur line number ko milakar composite primary key bana sakta hai. Yeh Flipkart ka order line table nahi hai.
en: A system like Flipkart could make a composite primary key from order id and line number. This is not Flipkart's order line table.
:::

:::steps
title: Two columns, one key
subtitle: Like Flipkart making one key from an order and a line
nodes: student | course | pair
captions: may repeat | may repeat | unique
pill: warn | statement fails
step: 1. Pair | Asha plus SQL is once, and Asha plus Java is different | focus: 0
step: 2. Super | The pair plus mark is unique too, but it is not minimal | focus: 2
step: 3. Fail | A duplicate pair, a CHECK, or a foreign key stops the statement | focus: 2
step: 4. course | This node is course. Its role in the picture is may repeat. | focus: 1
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
step: 4. pid | A duplicate primary key reports . | focus: 3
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
Start from `(id)`, `(id, code)`. A key is a set of columns that picks one row out from the others. A constraint is a rule the engine stores, before application code runs. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

2. Why is `name` an alternate key? Why is `UNIQUE` alone not enough for a candidate?

:::answer
Start from `name`, `UNIQUE`. A primary key is the candidate you chose as the identity of the table. `name` is `UNIQUE NOT NULL`, so `name` is a candidate too. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

3. Which value is stored when qty is omitted? Which message appears for qty 0?

:::answer
Start from the sample in the question. A duplicate primary key and a duplicate `UNIQUE` value both say `UNIQUE constraint failed`. `CHECK` and a foreign key use a different line, covered below. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

4. Which children point at Asha before CASCADE, and which row remains after the delete?

:::answer
Start from the sample in the question. Before the delete there are three children. Child 10 has pid 1 and qty 2, which is Asha. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

5. What is pid after `SET NULL`? Why does the delete fail if `pid` is `NOT NULL`?

:::answer
Start from `SET NULL`, `pid`, `NOT NULL`. A key is a set of columns that picks one row out from the others. A constraint is a rule the engine stores, before application code runs. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

6. Why do `RESTRICT` and `NO ACTION` reject a parent delete in ordinary SQLite? Does the parent row stay?

:::answer
Start from `RESTRICT`, `NO ACTION`. `ON DELETE RESTRICT` and `ON DELETE NO ACTION` do not allow a parent delete while a child still points at that parent. With `PRAGMA foreign_keys = ON`, both reject the delete. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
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
