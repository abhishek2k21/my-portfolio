---
title: "JDBC"
slug: jdbc
section: sql
description: "Java student table ko H2 se padhta hai, aur prepared statement quote ko SQL text mein nahi jodta."
tags: ["sql","jdbc","prepared-statement"]
code: java
---

## Why it matters

Yeh chapter JDBC hai. Numbers chhote menu ke hain: dosa 120 rupaye aur idli 40, jab tak script kuch aur na kahe. Aap input grid pe ungli rakh sako, phir query pe, phir output grid pe, aur bolo kaun si row hili. JDBC woh Java API hai jo database se baat karti hai. Upar wala SQL wahi do rows hain jo Java program insert karta hai. Buri query quote ko SQL text mein jod deti hai, isliye dono naam wapas aate hain. Prepared statement quote ko value ki tarah bhejti hai, isliye count 0 hai. Transfer program rollback karta hai aur 100 phir 40 print karta hai. MySQL aur Postgres alag driver class names aur URLs use karte hain. PreparedStatement ke calls ki shape wahi rehti hai.

## Definition

Table rows ka set hai jin ke columns same hain. Query un rows ko padhti hai ya badalti hai. CI check sakht hai: script naye SQLite database pe chalti hai, aur output fence stdout se bilkul milna chahiye. Build in scripts ko SQLite pe chalata hai, har script ka naya database. Jo statement sirf rows banata ya badalta hai, woh kuch print nahi karta. Query column names print karti hai, phir har row ek line, cells ke beech pipe. NULL ka shabd NULL hai. Yahi output table hai.

MySQL aur Postgres is lesson ki shape pe agree karte hain aur kuch rules pe nahi. Postgres unquoted naam ko lowercase kar deta hai. MySQL table-name ka case operating system aur lower_case_table_names pe depend karta hai. Postgres LIKE case-sensitive hai, aur ILIKE case-insensitive form hai. MySQL ki aam utf8mb4 collation case-insensitive hai, isliye LIKE 'd%' Dosa se mil sakta hai. SQLite ka ASCII LIKE bhi case-insensitive hai, isliye yeh CI run dono spellings ko tab milata hai jab chapter woh sawal poochta hai. Postgres INSERT RETURNING use kar sakta hai. MySQL nahi. || se string jodna Postgres aur SQLite ka hai. MySQL CONCAT maangta hai jab tak PIPES_AS_CONCAT on na ho.

Isolation tez farak hai. Postgres READ UNCOMMITTED ko READ COMMITTED ki tarah treat karta hai, aur READ COMMITTED default hai. Ek statement un rows ko dekhti hai jo us statement se pehle commit ho chuki hon. MySQL InnoDB ka default REPEATABLE READ hai. Uska READ UNCOMMITTED dirty-read kar sakta hai. Uska READ COMMITTED har statement ka naya snapshot leta hai aur dirty-read nahi karta. Transactions chapter ka H2 program dirty 40 dikhata hai, phir committed 100. Us 40 ko Postgres pe mat copy karo.

## Example

Brute force output yaad karna hai bina input ke. Better step pehle input grid likhta hai. Optimal step woh script hai jo build chalati hai, output table uske neeche. Agar aap input aur query se output dubara na bana sako, result sirf ek number hai jo aapne ek baar dekha.

Input table woh student list hai jo Java program banata hai: Asha aur Rahul.

| id | name |
| --- | --- |
| 1 | Asha |
| 2 | Rahul |

```sql
CREATE TABLE student (id INTEGER PRIMARY KEY, name TEXT NOT NULL);
INSERT INTO student VALUES (1, 'Asha'), (2, 'Rahul');
SELECT id, name FROM student ORDER BY id;
```

**Expected output**

```output
id|name
1|Asha
2|Rahul
```

JDBC ke liye rows ko awaaz se bolo, pipe table pe bharosa karne se pehle. Input grid se shuru karo aur har column ka naam lo. Phir SQL ko CREATE se aakhri SELECT tak padho. Build us script ko khaali database deta hai, isliye jo table aap banana bhool gaye woh error hai, khaali result nahi. Output ki header line column list hai. Har agali line ek row hai. Pipe cells ke beech ki seema hai. Agar aapko jo row chahiye thi woh nahi hai, to WHERE ya JOIN ne use hata diya. Agar aapko number chahiye tha aur NULL dikha, to join ki right side gayab thi. JDBC tab khatam hai jab aap output ko input se bina peeche dekhe bana sako.

```java InjectDemo.java run
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.Statement;

public class InjectDemo {
    public static void main(String[] args) throws Exception {
        // Local H2 only. The bad string is a lesson, not a live attack.
        try (Connection c = DriverManager.getConnection("jdbc:h2:mem:inj");
             Statement st = c.createStatement()) {
            st.execute("CREATE TABLE student (id INT PRIMARY KEY, name VARCHAR(40))");
            st.execute("INSERT INTO student VALUES (1,'Asha'),(2,'Rahul')");
            String badName = "x' OR '1'='1";
            String badSql = "SELECT name FROM student WHERE name = '" + badName + "' ORDER BY id";
            System.out.println("bad");
            try (ResultSet rs = st.executeQuery(badSql)) {
                while (rs.next()) System.out.println(rs.getString(1));
            }
            System.out.println("safe");
            try (PreparedStatement ps = c.prepareStatement("SELECT COUNT(*) FROM student WHERE name = ?")) {
                ps.setString(1, badName);
                try (ResultSet rs = ps.executeQuery()) {
                    rs.next();
                    System.out.println(rs.getInt(1));
                }
            }
        }
    }
}
```

**Expected output**

```output
bad
Asha
Rahul
safe
0
```

```java JdbcTx.java run
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.ResultSet;
import java.sql.Statement;

public class JdbcTx {
    public static void main(String[] args) throws Exception {
        // Create the rows first. H2 can roll DDL back if it sits in the same transaction.
        try (Connection c = DriverManager.getConnection("jdbc:h2:mem:tx")) {
            try (Statement st = c.createStatement()) {
                st.execute("CREATE TABLE acc (id INT PRIMARY KEY, bal INT)");
                st.execute("INSERT INTO acc VALUES (1,100),(2,40)");
            }
            c.setAutoCommit(false);
            try (Statement st = c.createStatement()) {
                st.execute("UPDATE acc SET bal = bal - 30 WHERE id = 1");
                st.execute("UPDATE acc SET bal = bal + 30 WHERE id = 2");
                c.rollback();
                try (ResultSet rs = st.executeQuery("SELECT bal FROM acc ORDER BY id")) {
                    while (rs.next()) System.out.println(rs.getInt(1));
                }
            }
        }
    }
}
```

**Expected output**

```output
100
40
```

## Dry run

JDBC woh Java API hai jo database se baat karti hai. Upar wala SQL wahi do rows hain jo Java program insert karta hai. Buri query quote ko SQL text mein jod deti hai, isliye dono naam wapas aate hain. Prepared statement quote ko value ki tarah bhejti hai, isliye count 0 hai. Transfer program rollback karta hai aur 100 phir 40 print karta hai. MySQL aur Postgres alag driver class names aur URLs use karte hain. PreparedStatement ke calls ki shape wahi rehti hai.

## Common mistakes

- Output ko input grid se pehle padhna.
- SQL ke andar compare ke liye galat nishaan. SQL comparison = hai, aur assignment SET hai.
- Yeh expect karna ki Postgres LIKE Dosa aur dosa dono se mile. Nahi milega.
- H2 ke dirty read 40 ko Postgres ka result maan lena. Postgres woh read rokta hai.

## Summary

- Input table script ke upar wali grid hai. Output table woh pipe result hai jise build check karti hai.
- SQLite script chalata hai. Postgres aur MySQL ka naam tab aata hai jab unke rules alag hon.
- JDBC woh Java API hai jo database se baat karti hai. Upar wala SQL wahi do rows hain jo Java program insert karta hai.
- Gayab WHERE ya gayab join condition har row badal deti hai, kahani ki ek row nahi.
- READ COMMITTED dirty read rokta hai. H2 wali value 40 ko Postgres ka result mat samjho.

## Practice

1. Is chapter ki input table ki pehli row kya hai?

:::answer
Input table script ke upar likhi hai. SELECT se pehle woh grid padho. Output table sirf woh rows hain jinhe query ne rakha. JDBC woh Java API hai jo database se baat karti hai.
:::

2. CI mein script kaun sa engine chalata hai, aur comparison kaun se hain?

:::answer
SQLite script chalata hai. Postgres aur MySQL comparison hain. Farak tabhi copy karo jab official page yeh kahe. Script ke neeche wali pipe table SQLite ka result hai.
:::

3. Is chapter ke change pe WHERE gayab ho to kya hoga?

:::answer
Gayab WHERE har row pe change laga deta hai. Yeh scripts row ka naam lete hain. WHERE hat jaaye to output printed table se nahi milega.
:::

## Interview Q&A

:::qa
Input table aur output table ek cheez kyun nahi hain?
---
Input woh rows hain jo aapne insert ki. Output woh hai jo query ne lautaaya. JDBC woh Java API hai jo database se baat karti hai. Upar wala SQL wahi do rows hain jo Java program insert karta hai. Buri query quote ko SQL text mein jod deti hai, isliye dono naam wapas aate hain. Prepared statement quote ko value ki tarah bhejti hai, isliye count 0 hai. Transfer program rollback karta hai aur 100 phir 40 print karta hai. MySQL aur Postgres alag driver class names aur URLs use karte hain. PreparedStatement ke calls ki shape wahi rehti hai.
:::

:::qa
Is lesson mein MySQL aur Postgres kahan alag hain?
---
Woh identifier case pe alag hain, LIKE case-sensitive hai ya nahi, RETURNING pe, || aur CONCAT pe, aur default isolation level pe. Jo script aap dubara chala sakte ho woh SQLite wali hai.
:::

:::qa
READ COMMITTED kya mana karta hai?
---
Woh dirty read mana karta hai. Postgres READ UNCOMMITTED ko READ COMMITTED ki tarah treat karta hai. MySQL InnoDB READ COMMITTED bhi dirty-read nahi karta. H2 READ UNCOMMITTED uncommitted 40 dikha sakta hai.
:::

:::qa
Primary key kya hai, aur foreign key kya hai?
---
Primary key apni table ki ek row ka naam hai. Foreign key doosri table ki primary key ki taraf point karti hai. Sale dish ki taraf point karti hai. Dish khud ki taraf point nahi karti.
:::

:::qa
LEFT JOIN mein NULL ka matlab kya hai?
---
NULL ka matlab hai right side ki row gayab thi. Yeh zero nahi hai aur khaali string nahi hai. Runner shabd NULL print karta hai.
:::

## Problems

Ab yeh padho. Yeh Postgres, MySQL, aur us SQLite ke official pages hain jise build chalata hai.

1. [PostgreSQL SQL commands](https://www.postgresql.org/docs/current/sql.html)
2. [PostgreSQL isolation](https://www.postgresql.org/docs/current/transaction-iso.html)
3. [PostgreSQL pattern matching](https://www.postgresql.org/docs/current/functions-matching.html)
4. [MySQL 8.4 SELECT](https://dev.mysql.com/doc/refman/8.4/en/select.html)
5. [MySQL 8.4 isolation](https://dev.mysql.com/doc/refman/8.4/en/innodb-transaction-isolation-levels.html)
6. [SQLite expressions](https://www.sqlite.org/lang_expr.html)
