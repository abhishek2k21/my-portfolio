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

Normalization ka matlab hai ki har fact sirf ek hi jagah store hona chahiye. Yahan `dosa` ki price `120` hai yeh ek fact hai, aur `dosa` kis city mein milta hai yeh ek alag fact hai. Jab dono facts ek hi row mein chipak jaate hain, to price har city ke saath repeat hone lagti hai.

Pehli table mein teen rows hain: Bengaluru mein `dosa` `120` par, Chennai mein `dosa` `120` par, aur Chennai mein `idli` `40` par. Har cell mein ek hi value hai, jo First Normal Form (1NF) ki basic shart poori karta hai. Cells mein koi dikkat nahi hai—asli problem yeh hai ki `120` do jagah likha hua hai.

Agar hum `(dish, city)` ko key maanein, to price sirf `dish` par depend karti hai; city badalne se price nahi badalti. Kyunki price key ke sirf ek hisse par depend karti hai, ise **partial dependency** kehte hain. Second Normal Form (2NF) kehti hai ki jo fact poori key par depend na kare, use apni alag table mein le jaana chahiye.

Third Normal Form (3NF) isi idea ko ek kadam aage le jaati hai: jo fact dish par depend karta hai aur city par nahi, woh dish ke saath hi rehna chahiye. Isliye price `dish` table mein ek baar rehti hai, jabki har city doosri table mein rehti hai aur `dish.id` ki taraf point karti hai.

Normalized design mein `dish` table mein `dosa` (`id` 1, price `120`) aur `idli` (`id` 2, price `40`) hote hain, aur `served` table mein teen rows hoti hain: `(1, 'Bengaluru')`, `(1, 'Chennai')`, aur `(2, 'Chennai')`. Dono ko join karne par bilkul wahi teen lines wapas mil jaati hain, bas ab price edit karne ki jagah sirf ek hai.

Bina extra table ke 3NF ko samajhne ke liye ek student, uska department, aur us department ke head ka example lein. Head department par depend karta hai, student par nahi. Agar aap head ka naam har student row par likh denge, to ek head badalne par kai student rows update karni padengi. Head ko department row par rakhein aur student mein sirf `department_id` rakhein—yahi **transitive dependency** ko todna hai, aur yahi 3NF karta hai.

MySQL aur Postgres aapke liye tables normalize nahi karte—schema aap khud design karte hain aur engine bas join chala deta hai, bina yeh bataye ki `120` ko do baar likhna galat hai. Foreign key `served.dish_id` ko `dish.id` se jodti hai, jise Postgres aur MySQL InnoDB by default enforce karte hain, jabki SQLite `REFERENCES` syntax accept kar leta hai aur use sirf tab enforce karta hai jab `PRAGMA foreign_keys = ON` ho. Kyunki is script mein saari IDs valid hain, teeno engines wahi teen lines print karte hain; agar aap galat ID daalein to Postgres aur MySQL InnoDB error denge, jabki SQLite bina pragma on kiye us row ko accept kar lega.

Aap ek price ko do jagah kab rakhte hain? Sirf tab jab aapne production mein join ki cost measure ki ho aur prove kiya ho ki denormalized copy ke bina report time par nahi aa rahi. Tab tak ek fact ko ek hi jagah rakhein—copy purani ho sakti hai, lekin join hamesha live row padhta hai.

## Example

Brute force teen lines yaad kar leta hai, aur 120 ko do rows mein alag-alag sambhalta hai. Better step dekh leta hai ki 120 do baar likha hai, phir bhi dono rows ko haath se milata hai. Optimal step price ko dish pe ek baar rakhta hai, city ko doosri table mein rakhta hai, aur join se teen lines wapas banata hai. Build yahi doosri script chalati hai.

Pehle wala menu price ko har city ke saath rakhta hai.

| dish | city | price |
| --- | --- | --- |
| dosa | Bengaluru | 120 |
| dosa | Chennai | 120 |
| idli | Chennai | 40 |

```sql
CREATE TABLE menu (dish TEXT NOT NULL, city TEXT NOT NULL, price INTEGER NOT NULL);
INSERT INTO menu VALUES ('dosa', 'Bengaluru', 120), ('dosa', 'Chennai', 120), ('idli', 'Chennai', 40);
SELECT dish, city, price FROM menu ORDER BY dish, city;
```

**Expected output**

```output
dish|city|price
dosa|Bengaluru|120
dosa|Chennai|120
idli|Chennai|40
```

Yeh output input ki copy hai. Query sirf order lagati hai. Dosa ki 120 do lines pe hai. Bengaluru ki line badlo aur Chennai ki line chhod do, to dono cities alag price bolengi. Table khud yeh farak nahi pakadti.

Split ke baad price dish pe rehti hai. City list sirf dish id ki taraf point karti hai.

| name | city | price |
| --- | --- | --- |
| dosa | Bengaluru | 120 |
| dosa | Chennai | 120 |
| idli | Chennai | 40 |

```sql
CREATE TABLE dish (id INTEGER PRIMARY KEY, name TEXT NOT NULL, price INTEGER NOT NULL);
CREATE TABLE served (dish_id INTEGER NOT NULL REFERENCES dish(id), city TEXT NOT NULL);
INSERT INTO dish VALUES (1, 'dosa', 120), (2, 'idli', 40);
INSERT INTO served VALUES (1, 'Bengaluru'), (1, 'Chennai'), (2, 'Chennai');
SELECT dish.name, served.city, dish.price FROM dish JOIN served ON served.dish_id = dish.id ORDER BY dish.name, served.city;
```

**Expected output**

```output
name|city|price
dosa|Bengaluru|120
dosa|Chennai|120
idli|Chennai|40
```

dish pe do rows hain. served pe teen rows hain. JOIN tab row banata hai jab served.dish_id dish.id ke barabar ho. Dosa ki id 1 hai, isliye Bengaluru aur Chennai dono 120 uthate hain. Idli ki id 2 hai, isliye Chennai 40 uthata hai. ORDER BY name, phir city. Output pehli script jaisa hai: dosa Bengaluru, dosa Chennai, idli Chennai.

120 ab ek cell hai. Use 130 karo. Dono cities agle join pe 130 dikhengi. Doosri copy update karne ki zaroorat nahi. Yahi is chapter ka kaam hai.

Build har script ko naya database deta hai. Doosri script pehli table nahi dekhti. Woh dish aur served khud banati hai.

## Dry run

Pehli table ki rows: dosa Bengaluru 120, dosa Chennai 120, idli Chennai 40. Price column dish ke saath dohra raha hai. Bengaluru wali 120 ko 130 karo aur Chennai wali 120 ko chhod do. Ab ek hi dish ki do prices hain. Menu jhoot hai.

Doosri shape mein dish id 1 ka price ek baar 120 hai. served sirf city rakhti hai. Join id 1 ko Bengaluru se milata hai aur 120 lagata hai. Phir id 1 ko Chennai se milata hai aur wahi 120 lagata hai. Phir id 2 ko Chennai se milata hai aur 40 lagata hai. Teen lines wapas aa jaati hain. 120 ko 130 karna ab ek UPDATE hai, dish id 1 pe.

MySQL aur Postgres yeh split khud nahi karte. Aap tables chunte ho. Foreign key galat dish id rok sakti hai. SQLite pe woh rok tab chalti hai jab pragma on ho.

## Common mistakes

- Price ko har city row pe chhod dena. Ek UPDATE ek city ko chhod deta hai, aur menu do prices bolne lagta hai.
- Join ko doosri copy samajhna. Join padhte waqt lines banata hai. Woh dish ki price ko alag se store nahi karta.
- Engine se normalize karne ki ummeed. MySQL aur Postgres tables aapke design pe chalte hain.
- SQLite pe REFERENCES dekh kar sochna ki galat id hamesha rukegi. Pragma off ho to reference sirf likha hua hota hai.

## Summary

- Normalization ka matlab hai ek fact ek hi jagah rehta hai. Dosa ki price dish pe ek baar hai.
- Pehli table 120 ko do cities pe dohrati hai. Ek row badlo, doosri purani reh jaati hai.
- Doosri normal form partial dependency todti hai. Price poori (dish, city) key pe depend nahi karti.
- Teesri normal form dish wala fact dish ke saath rakhti hai. Join teen lines wapas banata hai.
- Postgres aur MySQL InnoDB foreign key enforce karte hain. SQLite pragma on ho tab enforce karta hai.

Agla chapter views aur procedures hai. Wahan ek SELECT ka naam hota hai.

## Practice

1. Pehli table mein dosa ki 120 kitni baar likhi hai?

:::answer
Do baar. Ek baar Bengaluru ke saath, ek baar Chennai ke saath. Idli ki 40 ek baar hai, kyunki idli ek hi city mein hai.
:::

2. dish id 1 ki price 130 kar do. Join pe Bengaluru aur Chennai kya dikhenge?

:::answer
Dono cities 130 dikhengi. Price dish pe ek hi cell hai. served sirf id 1 ki taraf point karti hai, apni price nahi rakhti.
:::

3. (dish, city) key ho to price 2NF kyun todti hai?

:::answer
Price sirf dish pe depend karti hai. City badalne se price nahi badalti. Fact key ke ek hissa pe hai, poori key pe nahi. Use dish table mein le jaate hain.
:::

4. SQLite aur Postgres foreign key pe kya farak hai?

:::answer
Postgres REFERENCES ko enforce karta hai. MySQL InnoDB bhi. SQLite clause likh leta hai aur enforce tab karta hai jab foreign_keys pragma on ho. Is script ki ids sahi hain, isliye output teenon pe milta hai.
:::

## Interview Q&A

:::qa
Normalization ka seedha matlab kya hai?
---
Normalization ka matlab hai ek fact ek hi jagah rehta hai. Dosa ki price 120 dish pe ek baar rehti hai. City alag table mein rehti hai aur dish id ki taraf point karti hai. Join report ki teen lines wapas bana deta hai.
:::

:::qa
120 ko do rows mein rakhne se report kya bolti hai?
---
Ek row ki 120 badal jaati hai aur doosri purani reh jaati hai. Bengaluru 130 bolta hai aur Chennai 120. Dono ek hi dish hain. Table is farak ko khud nahi pakadti, kyunki har row apni price rakhti hai.
:::

:::qa
Is menu mein 2NF aur 3NF kya kehte hain?
---
Key (dish, city) ho to price sirf dish pe depend karti hai. Woh partial dependency hai, aur 2NF use alag table mein le jaati hai. 3NF kehti hai ki dish wala fact dish ke saath rahe, city ke saath nahi. Head ka example bhi yahi hai: head department pe rehta hai, har student pe nahi.
:::

:::qa
Join purani copy kyun nahi banata?
---
Join padhte waqt chalta hai. Woh dish ki current price uthata hai aur city ke saath chipka deta hai. Price badlo, agla join naya number dikhata hai. Koi doosri stored price update karne ko nahi bachi.
:::

:::qa
MySQL aur Postgres yahan kya nahi karte?
---
Dono aapke liye normalize nahi karte. Aap tables chunte ho. Dono foreign key enforce karte hain jab engine InnoDB ya Postgres ho. SQLite REFERENCES tab enforce karta hai jab pragma on ho. Is lesson ka split aapka kaam hai.
:::

:::qa
Transitive dependency is chapter mein kya hai?
---
Student row pe department ka head likh doge, to head student pe nahi, department pe depend karta hai. Ek head badalne pe kai student rows chhooni padengi. Head ko department row pe rakho. Student sirf department id rakhe.
:::

## Problems

Yeh pages table, key, aur foreign key ke hain. Normalization ka faisla in rules ke upar aap karte ho. MySQL aur Postgres enforce alag tarah karte hain. SQLite ka page pragma batata hai.

1. [PostgreSQL tables](https://www.postgresql.org/docs/current/ddl-basics.html)
2. [PostgreSQL constraints](https://www.postgresql.org/docs/current/ddl-constraints.html)
3. [PostgreSQL foreign keys](https://www.postgresql.org/docs/current/tutorial-fk.html)
4. [MySQL CREATE TABLE](https://dev.mysql.com/doc/refman/8.4/en/create-table.html)
5. [MySQL foreign keys](https://dev.mysql.com/doc/refman/8.4/en/create-table-foreign-keys.html)
6. [SQLite foreign keys](https://www.sqlite.org/foreignkeys.html)
7. [SQLite CREATE TABLE](https://www.sqlite.org/lang_createtable.html)
