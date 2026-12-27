---
title: "Normalization"
slug: normalization
section: sql
description: "Normalization ka matlab hai ek fact ek hi jagah rehta hai. Dosa ki 120 dish pe ek baar."
tags: ["sql","normalization","3nf"]
code: none
---

## Why it matters

Maan lijiye `dosa` ki price 120 rupaye hai, aur aapka menu table is `120` ko do alag rows mein store karta hai—ek baar Bengaluru ke liye aur ek baar Chennai ke liye. Agar aap ek row update karein aur doosri bhool jaayein, to aapka menu khud ko contradict karne lagta hai. Normalization isi tarah ki duplication ko khatam karta hai. Real-world job mein price, fee, ya address aksar do jagah likh diye jaate hain, jisse do reports alag-alag numbers dikhati hain; interviews mein aapse poochha jaata hai ki koi fact asal mein kis column par depend karta hai.

## Definition

Normalization ek design process hai jo duplication hatata hai aur teen anomalies rokta hai—ise ek shared spreadsheet ki tarah samjho jahan ek hi price 10 jagah likhi ho:
- **Update anomaly:** `dosa` ki price 120 se 130 karne par agar ek city row update ho aur doosri chhoot jaaye, to data contradict karta hai.
- **Insertion anomaly:** Agar `dish` aur `city` ek hi table mein hon (`city NOT NULL`), to aap nayi dish bina kisi city ke add nahi kar sakte.
- **Deletion anomaly:** Agar kisi dish ki akhri city row delete ho jaaye, to us dish ki price ka record bhi hamesha ke liye gayab ho jaata hai.

Normal Forms step-by-step inhe theek karte hain:
- **1NF (First Normal Form):** Har cell mein atomic (single) value ho, koi repeating group/array na ho, aur table mein ek primary key ho taaki duplicate rows na ban sakein.
- **2NF (Second Normal Form):** 1NF + koi **partial dependency** na ho—har non-key column poori primary key par depend kare, uske sirf ek hisse par nahi.
- **3NF (Third Normal Form):** 2NF + koi **transitive dependency** na ho—non-key column kisi doosre non-key column par depend na kare (`A -> B -> C` todein).
- **BCNF (Boyce-Codd Normal Form):** Har determinant (`X -> Y`) ek **superkey** hona chahiye; yeh 3NF ka stricter form hai jo overlapping candidate keys ki anomalies bhi khatam karta hai.

Har normalized table ke paas ek `PRIMARY KEY` honi chahiye taaki duplicate rows kabhi na aayein.

## Example

### 1) 2NF Decomposition: Menu Split (`dish` + `served`)

Unnormalized `menu(dish, city, price)` mein composite key `(dish, city)` hai, lekin `price` sirf `dish` par depend karti hai (partial dependency). Ise 2NF mein laane ke liye do tables banayein—dono apni `PRIMARY KEY` ke saath:

| id | name | price |
| --- | --- | --- |
| 1 | dosa | 120 |
| 2 | idli | 40 |
| 3 | vada | 50 |
| 4 | poha | 45 |
| 5 | paratha | 90 |

**Dialect: SQLite** (DDL setup + Query 1: 2NF join jo 6-row menu wapas banata hai)

```sql
-- Dialect: SQLite (PostgreSQL: GENERATED ALWAYS AS IDENTITY, MySQL: AUTO_INCREMENT)
PRAGMA foreign_keys = ON;

CREATE TABLE dish (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  price INTEGER NOT NULL
);

CREATE TABLE served (
  dish_id INTEGER NOT NULL REFERENCES dish(id),
  city TEXT NOT NULL,
  PRIMARY KEY (dish_id, city)
);

INSERT INTO dish VALUES
  (1, 'dosa', 120),
  (2, 'idli', 40),
  (3, 'vada', 50),
  (4, 'poha', 45),
  (5, 'paratha', 90);

INSERT INTO served VALUES
  (1, 'Bengaluru'),
  (1, 'Chennai'),
  (2, 'Chennai'),
  (3, 'Chennai'),
  (4, 'Pune'),
  (5, 'Delhi');

SELECT d.name, s.city, d.price
FROM dish d
JOIN served s ON s.dish_id = d.id
ORDER BY d.name, s.city;
```

**Expected output**

```output
name|city|price
dosa|Bengaluru|120
dosa|Chennai|120
idli|Chennai|40
paratha|Delhi|90
poha|Pune|45
vada|Chennai|50
```

`dish` aur `served` ki current rows:

| dish_id | city |
| --- | --- |
| 1 | Bengaluru |
| 1 | Chennai |

**Dialect: SQLite** (Query 2: Update anomaly khatam — `dish` 1 update karne par dono cities mein 130 dikhta hai)

```sql
UPDATE dish SET price = 130 WHERE id = 1;

SELECT d.name, s.city, d.price
FROM dish d
JOIN served s ON s.dish_id = d.id
WHERE d.id = 1
ORDER BY s.city;
```

**Expected output**

```output
name|city|price
dosa|Bengaluru|130
dosa|Chennai|130
```

### 2) 3NF Decomposition: Transitive Dependency (`student` -> `department` -> `head_name`)

Agar ek `student_flat(id, name, dept_name, head_name)` table ho, to `id -> dept_name` aur `dept_name -> head_name` ek **transitive dependency** hai (`head_name` student par nahi, department par depend karta hai). 3NF ise do tables mein todta hai:

| id | name | dept_id |
| --- | --- | --- |
| 101 | Asha | 1 |
| 102 | Ravi | 1 |
| 103 | Meera | 2 |
| 104 | Kabir | 2 |
| 105 | Neha | 3 |

**Dialect: SQLite** (Query 3: 3NF join — 5 students aur 3 departments)

```sql
CREATE TABLE department (
  id INTEGER PRIMARY KEY,
  dept_name TEXT NOT NULL,
  head_name TEXT NOT NULL
);

CREATE TABLE student (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  dept_id INTEGER NOT NULL REFERENCES department(id)
);

INSERT INTO department VALUES
  (1, 'Computer Science', 'Dr. Rao'),
  (2, 'Electronics', 'Dr. Iyer'),
  (3, 'Mechanical', 'Dr. Nair');

INSERT INTO student VALUES
  (101, 'Asha', 1),
  (102, 'Ravi', 1),
  (103, 'Meera', 2),
  (104, 'Kabir', 2),
  (105, 'Neha', 3);

SELECT st.id, st.name, dp.dept_name, dp.head_name
FROM student st
JOIN department dp ON dp.id = st.dept_id
ORDER BY st.id;
```

**Expected output**

```output
id|name|dept_name|head_name
101|Asha|Computer Science|Dr. Rao
102|Ravi|Computer Science|Dr. Rao
103|Meera|Electronics|Dr. Iyer
104|Kabir|Electronics|Dr. Iyer
105|Neha|Mechanical|Dr. Nair
```

`department` table update se pehle:

| id | dept_name | head_name |
| --- | --- | --- |
| 1 | Computer Science | Dr. Rao |
| 2 | Electronics | Dr. Iyer |
| 3 | Mechanical | Dr. Nair |

**Dialect: SQLite** (Query 4: Ek `UPDATE` se poore department ka head badal jaata hai)

```sql
UPDATE department SET head_name = 'Dr. Sen' WHERE id = 1;

SELECT st.name, dp.dept_name, dp.head_name
FROM student st
JOIN department dp ON dp.id = st.dept_id
WHERE dp.id = 1
ORDER BY st.id;
```

**Expected output**

```output
name|dept_name|head_name
Asha|Computer Science|Dr. Sen
Ravi|Computer Science|Dr. Sen
```

## Dry run

1. **2NF Split:** `dish` har dish ki price ek baar rakhta hai (`id` PK), aur `served` `(dish_id, city)` composite PK rakhta hai taaki duplicate pairs na aayein. Query 2 mein `dish` 1 ko 130 karne par Bengaluru aur Chennai dono turant 130 dikhate hain.
2. **3NF Split:** `student` mein sirf `dept_id` foreign key hai, aur `head_name` `department` table mein ek baar rehta hai. Query 4 mein `department` 1 ka head `'Dr. Sen'` karne par Asha aur Ravi dono ke liye naya head dikhta hai.
3. **BCNF:** Agar kisi table mein ek non-superkey column kisi candidate key ke hisse ko determine kare, to BCNF us dependency ko alag table mein tod deta hai.

## Common mistakes

- `menu(dish, city, price)` split ko 3NF kehna—yeh **2NF** fix hai kyunki `price` composite key `(dish, city)` ke ek hisse `dish` par partially dependent tha.
- Normalized tables mein `PRIMARY KEY` bhool jaana (jaise `served` mein `PRIMARY KEY (dish_id, city)` na lagana), jisse duplicate rows aa sakti hain.
- 1NF mein multi-valued cells (jaise `'Bengaluru, Chennai'`) rakhna; har cell atomic hona chahiye.
- Engines se automatic normalization ki ummeed karna—MySQL, Postgres, aur SQLite sirf aapka diya hua schema aur foreign keys chalate hain.

## Summary

- **Anomalies.** Unnormalized tables mein insertion, update, aur deletion anomalies aati hain.
- **1NF & 2NF.** 1NF atomic values aur PK ensure karta hai; 2NF partial dependency hatata hai (`dish` + `served`).
- **3NF & BCNF.** 3NF transitive dependency hatata hai (`student` -> `department` -> `head_name`); BCNF ensure karta hai har determinant superkey ho.
- **Primary Keys.** Har normalized table mein explicit `PRIMARY KEY` honi chahiye taaki duplicate rows na rahein.
- **Denormalization.** Sirf tab denormalize karein jab measured read latency ke liye proven zaroorat ho.

Agle chapter mein hum views aur stored procedures dekhenge.

## Practice

1. `menu(dish, city, price)` ko `dish(id, name, price)` aur `served(dish_id, city)` mein todna kis normal form ka example hai, aur `served` ki primary key kya honi chahiye?

:::answer
Yeh **2NF** (Second Normal Form) ka example hai kyunki `price` composite key `(dish, city)` ke sirf `dish` hisse par partially dependent thi. `served` ki primary key composite `(dish_id, city)` honi chahiye taaki duplicate rows na ban sakein.
:::

2. `student(id, name, dept_name, head_name)` kis normal form ko todta hai aur kyun?

:::answer
Yeh **3NF** ko todta hai kyunki isme transitive dependency hai: `id -> dept_name -> head_name`. `head_name` non-key column `dept_name` par depend karta hai, student `id` par nahi.
:::

3. Update, insertion, aur deletion anomalies kya hoti hain?

:::answer
Update anomaly tab hoti hai jab ek fact multiple rows mein ho aur ek row update hokar baaki purani reh jaayein. Insertion anomaly tab hoti hai jab ek entity ko doosri entity ke bina insert na kar sakein. Deletion anomaly tab hoti hai jab ek row delete karne par zaroori related fact bhi kho jaaye.
:::

## Interview Q&A

:::qa
1NF, 2NF, 3NF, aur BCNF mein kya farak hai?
---
**1NF:** Atomic cells, no repeating groups, table has a PK. **2NF:** 1NF + no partial dependency on part of a composite key. **3NF:** 2NF + no transitive dependency between non-key columns. **BCNF:** Har determinant ek superkey hona chahiye.
:::

:::qa
Insertion, Update, aur Deletion anomalies kya hoti hain?
---
**Update anomaly:** Repeated fact ki ek copy update ho aur doosri purani reh jaaye. **Insertion anomaly:** Nayi dish insert na kar paana jab tak uski city na ho. **Deletion anomaly:** Akhri city delete karne par dish ki price bhi delete ho jaana.
:::

:::qa
3NF ka ek real example dein.
---
Agar `student(id, name, dept_name, head_name)` mein `head_name` `dept_name` par depend karta hai (`id -> dept_name -> head_name`), to yeh transitive dependency hai. Ise `department(id PK, dept_name, head_name)` aur `student(id PK, name, dept_id FK)` mein todna 3NF hai.
:::

:::qa
Kya har normalized table mein Primary Key hona zaroori hai?
---
Haan. Bina `PRIMARY KEY` ke table mein duplicate rows aa sakti hain aur foreign keys uski taraf point nahi kar saktin—jaise `served` table mein `PRIMARY KEY (dish_id, city)` zaroori hai.
:::

:::qa
Denormalization kab karna chahiye?
---
Hamesha pehle 3NF/BCNF design se shuru karein taaki data consistent rahe. Denormalization sirf tab karein jab aapne production mein read latency measure ki ho aur prove kiya ho ki join cost ki wajah se query slow hai.
:::

### Interview me ye bolo:

- "1NF atomic cells aur PK rakhta hai, 2NF partial dependency todta hai, 3NF transitive dependency todta hai, aur BCNF har determinant ko superkey banata hai."
- "Normalization insertion, update, aur deletion anomalies khatam karta hai—aur har normalized table mein explicit `PRIMARY KEY` honi chahiye."

## Problems

Yeh pages table, key, aur foreign key ke hain. Normalization ka faisla in rules ke upar aap karte ho. MySQL aur Postgres enforce alag tarah karte hain. SQLite ka page pragma batata hai.

1. [PostgreSQL tables](https://www.postgresql.org/docs/current/ddl-basics.html)
2. [PostgreSQL constraints](https://www.postgresql.org/docs/current/ddl-constraints.html)
3. [PostgreSQL foreign keys](https://www.postgresql.org/docs/current/tutorial-fk.html)
4. [MySQL CREATE TABLE](https://dev.mysql.com/doc/refman/8.4/en/create-table.html)
5. [MySQL foreign keys](https://dev.mysql.com/doc/refman/8.4/en/create-table-foreign-keys.html)
6. [SQLite foreign keys](https://www.sqlite.org/foreignkeys.html)
7. [SQLite CREATE TABLE](https://www.sqlite.org/lang_createtable.html)
