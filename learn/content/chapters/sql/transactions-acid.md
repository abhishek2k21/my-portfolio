---
title: Transactions & ACID
slug: transactions-acid
section: sql
description: BEGIN, COMMIT, ROLLBACK, savepoint, ACID, aur isolation ka H2 farak.
tags: [sql, transaction, acid, isolation, lock]
---

## Introduction

Transaction ka matlab ek group hai. Group ke andar kai `UPDATE` ho sakte hain. Ya to poora group rehta hai, ya poora group mit jaata hai. `BEGIN` group kholta hai. `COMMIT` use rakhta hai. `ROLLBACK` use mitaata hai. Autocommit ka matlab hai ki `BEGIN` se pehle har statement apne aap commit ho jaati hai.

Is chapter mein paanch sawal hain. Transfer ka rollback 100 aur 40 kyun lautata hai? Savepoint 70 ko kyun rakhta hai aur 10 ko kyun mitaata hai? ACID ke chaar shabd, atomicity, consistency, isolation, durability, sadhi bhasha mein kya hain? Isolation levels aur anomalies, dirty read, non-repeatable read, phantom read, lost update, kaun sa number dikhate hain? Shared lock aur exclusive lock deadlock tak kaise jaate hain?

SQL boxes SQLite pe chalte hain. SQLite apne default lock mein dirty read nahi dikhata. Java box H2 pe chalta hai, `jdbc:h2`, aur anomalies dikhata hai. Dono engines ko ek mat samajhna. Koi crash demo nahi hai. Balances lesson numbers hain. Rules [Keys & Constraints](../keys-constraints/) mein hain. Java connection [JDBC](../jdbc/) mein gehra hai.

## 1. BEGIN, COMMIT, ROLLBACK, and autocommit

:::company
name: Swiggy
hi: Swiggy yeh khule mein karta hai: customer khana order karta hai, restaurant accept karta hai, aur delivery partner wahi order le jaata hai. Diagram yahi dikhata hai: paise ek account se kaat ke doosre mein jod hai, aur ROLLBACK dono ko wapas karta hai.
en: Swiggy subtracts money from one account and add it to another, and ROLLBACK can put both back. In public, a customer places a food order, the restaurant accepts it, and a delivery partner carries that order.
:::

:::steps
title: Both sides or neither side
subtitle: Jaise Swiggy 30 kaate aur 30 jode, phir rollback kare
nodes: 100 and 40 | 70 and 70 | rollback
captions: start | inside | restored
pill: ok | atomic
step: 1. Autocommit | BEGIN se pehle 100 aur 40 reh chuke hain | focus: 0
step: 2. Inside | 30 id 1 se id 2 pe jaata, dry run 70 aur 70 | focus: 1
step: 3. ROLLBACK | Dono updates mit te hain, 100 aur 40 wapas | focus: 2
:::

### 1.1 Autocommit until BEGIN

:::steps
title: Autocommit until BEGIN
subtitle: Jaise Autocommit until BEGIN ko chhote example se trace karo
nodes: BEGIN | INSERT | UPDATE | COMMIT
captions: shuru | check | result | edge
pill: ok | trace
step: 1. BEGIN | Jab tak aap nahi likhte, har statement akeli hai. | focus: 0
step: 2. INSERT | Woh safal hote hi commit ho jaati hai. | focus: 1
step: 3. UPDATE | Isi ko autocommit kehte hain. | focus: 2
step: 4. COMMIT | Is chapter ke SQLite runner mein yahi mode hai. | focus: 3
:::

Jab tak aap `BEGIN` nahi likhte, har statement akeli hai. Woh safal hote hi commit ho jaati hai. Isi ko autocommit kehte hain. Is chapter ke SQLite runner mein yahi mode hai. `INSERT` jo `BEGIN` se pehle hai, woh pehle se rakha hua hai. `BEGIN` group kholta hai. Uske baad ke `UPDATE` tab tak aakhri nahi hain jab tak `COMMIT` na ho. `ROLLBACK` unhe phenk deta hai aur autocommit wapas laata hai.

`COMMIT` group ko rakhta hai. Agli `SELECT` wahi rakha hua data dekhti hai. Durability, yaani crash ke baad bhi row dikhe, agle section ka wada hai. Yahan crash nahi karte. Yahan sirf rollback dikhte hain.

### 1.2 The transfer that must not tear

Do accounts hain. Id 1 pe 100 hai. Id 2 pe 40 hai. Transfer 30 ko id 1 se kaat kar id 2 pe jodta hai. Andar, agar `SELECT` chalta, balances 70 aur 70 hote. 100 minus 30 barabar 70. 40 plus 30 barabar 70. Script andar `SELECT` nahi karti. Yeh dry run hai. `ROLLBACK` dono updates mitaata hai. Bahar wapas 100 aur 40 hain.

Atomicity ka matlab yahi hai. Dono updates hon, ya koi na ho. 70 aur 40 ek phaadi hui transfer hoti: ek taraf se paisa kata, doosri taraf nahi pahuncha. Rollback woh ant mana nahi karta. Output neeche wahi lautaya hua pair hai.

```sql
CREATE TABLE acc (id INT PRIMARY KEY, bal INT NOT NULL);
INSERT INTO acc VALUES (1,100),(2,40);
BEGIN;
UPDATE acc SET bal = bal - 30 WHERE id = 1;
UPDATE acc SET bal = bal + 30 WHERE id = 2;
ROLLBACK;
SELECT id, bal FROM acc ORDER BY id;
```

**Expected output**

```output
id|bal
1|100
2|40
```

`ORDER BY id` pehle 1 dikhata hai, phir 2. 100 pehli row hai, 40 doosri. Andar wale 70 is output mein nahi hain, kyunki rollback unhe commit se pehle mita chuka hai. Yeh SQLite box hai. Yeh dirty read nahi hai. `SELECT` rollback ke baad chalta hai.

## 2. SAVEPOINT

:::company
name: Netflix
hi: Netflix yeh khule mein karta hai: viewer play dabata hai aur woh title stream hona shuru hota hai. Diagram yahi dikhata hai: ek payment ke beech mein savepoint rakhta hai, taaki aakhri galat step undo ho aur pehla rahe.
en: Netflix keeps a savepoint in the middle of a payment so the last bad step undoes and the earlier step stays. In public, a viewer presses play and that title starts streaming.
:::

:::steps
title: Undo the step, keep the group
subtitle: Jaise Netflix 70 rakhe aur 10 ko savepoint se mita de
nodes: 100 | 70 | 10 then back
captions: start | kept | undone
pill: ok | 70
step: 2. Set 70 | Yeh step savepoint se pehle hai | focus: 1
step: 2. SAVEPOINT sp | Bookmark yahin hai, group abhi khula hai | focus: 1
step: 2. Back from 10 | ROLLBACK TO sp, phir COMMIT 70 rakhta hai | focus: 1
step: 1. 100 | "Undo the step, keep the group" mein 100 pehla stop hai, 70 se pehle. Neeche likha "start" batata hai ki is stop pe kya dekhna hai: 100 ka matlab yahan start hai. | focus: 0
step: 3. 10 then back | "Undo the step, keep the group" mein 10 then back aakhri stop hai, 70 ke baad. Neeche likha "undone" batata hai ki is stop pe kya dekhna hai: 10 then back ka matlab yahan undone hai. | focus: 2
:::

### 2.1 A bookmark is not a second transaction

:::steps
title: A bookmark is not a second transaction
subtitle: Jaise A bookmark is not a second transaction ko chhote example se trace karo
nodes: SAVEPOINT sp | BEGIN | ROLLBACK TO sp | ROLLBACK
captions: shuru | check | result | edge
pill: ok | trace
step: 1. SAVEPOINT sp | khule transaction ke andar ek naam rakhta hai. | focus: 0
step: 2. BEGIN | Group abhi wahi ek group hai. | focus: 1
step: 3. ROLLBACK TO sp | sirf us naam ke baad ka kaam mitaata hai. | focus: 2
step: 4. ROLLBACK | Usse pehle ka kaam group mein rehta hai. | focus: 3
:::

`SAVEPOINT sp` khule transaction ke andar ek naam rakhta hai. Yeh doosra `BEGIN` nahi hai. Group abhi wahi ek group hai. `ROLLBACK TO sp` sirf us naam ke baad ka kaam mitaata hai. Usse pehle ka kaam group mein rehta hai. `ROLLBACK` bina `TO` ke poore group ko mitaata, 70 ko bhi. Hum woh nahi karte. `COMMIT` tab group ko band karta hai.

Isliye savepoint tab kaam aata hai jab ek lamba transaction hai aur sirf aakhri step galat nikla. Pehle steps dobara likhne ki zaroorat nahi. Bookmark unhe pakde rahta hai.

### 2.2 70 stayed and 10 was undone

Shuru mein bal 100 hai, autocommit insert. `BEGIN` ke baad `bal = 70` likha jaata hai. Phir `SAVEPOINT sp`. Phir `bal = 10`. Woh 10 galat step hai. `ROLLBACK TO sp` 10 ko mitaata hai aur 70 ko chhodta hai. `COMMIT` 70 ko rakh leta hai. `SELECT` 70 dikhata hai.

10 kabhi committed value nahi banta. 70 committed value hai. Output ek hi number hai, kyunki query sirf `bal` maangti hai.

```sql
CREATE TABLE acc (id INT PRIMARY KEY, bal INT NOT NULL);
INSERT INTO acc VALUES (1,100);
BEGIN;
UPDATE acc SET bal = 70 WHERE id = 1;
SAVEPOINT sp;
UPDATE acc SET bal = 10 WHERE id = 1;
ROLLBACK TO sp;
COMMIT;
SELECT bal FROM acc WHERE id = 1;
```

**Expected output**

```output
bal
70
```

Agar yahan `ROLLBACK` hota, `TO` ke bina, to 70 bhi mit jaata aur `SELECT` 100 dikhata. Script mein `ROLLBACK TO sp` hai, phir `COMMIT`. Isliye 70 bacha. Yeh phir SQLite hai. H2 wala anomaly box agle sections mein hai.

## 3. ACID in plain words

:::company
name: IRCTC
hi: IRCTC yeh khule mein karta hai: passenger train book karta hai aur site us booking ka PNR dikhati hai. Diagram yahi dikhata hai: commit ke baad balance ko tikaya hua maanta hai, aur negative balance ko rule se rok hai.
en: IRCTC treats a balance as kept after commit, and a rule can refuse a negative balance. In public, a passenger books a train and the site shows that booking's PNR.
:::

:::steps
title: Four promises, plain words
subtitle: Jaise IRCTC group, rule, alag session, aur commit ko alag rakhe
nodes: A | C | I | D
captions: all or nothing | rules | hide | kept
pill: ok | ACID
step: 1. Atomicity | Transfer ka dono ya kuch nahi | focus: 0
step: 2. Consistency | Balance NULL nahi, rule toota nahi | focus: 1
step: 3. Durability | COMMIT ke baad crash pe bhi row dikhe, demo nahi | focus: 2
step: 4. D | "Four promises, plain words" mein D aakhri stop hai, I ke baad. Neeche likha "kept" batata hai ki is stop pe kya dekhna hai: D ka matlab yahan kept hai. | focus: 3
:::

### 3.1 Atomicity and consistency

:::steps
title: Atomicity and consistency
subtitle: Jaise Atomicity and consistency ko chhote example se trace karo
nodes: bal INT NOT NULL | id | CHECK | Atomicity
captions: shuru | check | result | edge
pill: ok | trace
step: 1. bal INT NOT NULL | Atomicity: group poora rahe ya poora mite. | focus: 0
step: 2. id | Upar wala transfer yahi hai. | focus: 1
step: 3. CHECK | Rollback ke baad 100 aur 40 bahar hain. | focus: 2
step: 4. Atomicity | Beech ka phaada hua pair commit nahi hua. | focus: 3
:::

ACID chaar wade hain. Atomicity: group poora rahe ya poora mite. Upar wala transfer yahi hai. 70 aur 70 andar the. Rollback ke baad 100 aur 40 bahar hain. Beech ka phaada hua pair commit nahi hua.

Consistency ka matlab hai rules transaction ke ant pe sach rehte hain. Is table mein `bal INT NOT NULL` hai aur `id` primary key hai. Balance negative na ho, yeh ek `CHECK` ho sakta hai. Foreign key bhi yahi parivar hai: course us instructor ko naam nahi de sakta jo instructor table mein hai hi nahi. Woh split [Normalization](../normalization/) mein hai. Is chapter mein koi failing check nahi chalta. Idea yeh hai ki khatam hua transaction un rules ko tod kar nahi jaata. Statement rule tode to statement fail hoti hai. Rule sach rehta hai.

### 3.2 Isolation and durability, with no crash demo

Isolation ka matlab hai doosri transaction ka adhura kaam aapko kitna dikhe. Level agle section mein hai. Yahan sirf naam rakho: isolation do sessions ke beech ki deewar hai, aur deewar ki unchai level se badalti hai.

Durability ka matlab hai `COMMIT` ke baad crash hone pe bhi row dikhni chahiye. Yeh wada hai. Is chapter mein process ko maara nahi jaata. Koi crash demo nahi hai. Savepoint wali script `COMMIT` ke baad `SELECT` se 70 dikhati hai, kyunki connection abhi zinda hai. Woh `SELECT` crash ka proof nahi hai. Woh sirf commit ke baad ki padhai hai. Crash wala hissa engine ka wada hai, jo hum yahan nahi toda.

## 4. Isolation levels and anomalies

:::company
name: Uber
hi: Uber yeh khule mein karta hai: rider trip maangta hai aur paas ka driver accept karta hai. Diagram yahi dikhata hai: do sessions ko ek hi row dikha hai, aur level yeh tay karta hai ki adhi update dikhe ya nahi.
en: Uber shows the same row to two sessions, and the level decides whether a half-finished update is visible. In public, a rider requests a trip and a nearby driver accepts it.
:::

:::steps
title: Two engines, two stories
subtitle: Jaise Uber do sessions ko level ke hisaab se row dikhaye
nodes: dirty | committed | lost
captions: 40 then 100 | 100 then 70 | 100 to 90
pill: warn | H2
step: 1. SQLite | Default lock dirty read nahi dikhata | focus: 0
step: 2. H2 uncommitted | B 40 dekhta hai, rollback ke baad 100 | focus: 1
step: 2. H2 committed | 100 phir 70, count 1 phir 2, ant 90 | focus: 1
step: 3. lost | "Two engines, two stories" mein lost aakhri stop hai, committed ke baad. Neeche likha "100 to 90" batata hai ki is stop pe kya dekhna hai: lost ka matlab yahan 100 to 90 hai. | focus: 2
:::

### 4.1 Four levels, named plainly

:::steps
title: Four levels, named plainly
subtitle: Jaise Four levels, named plainly ko chhote example se trace karo
nodes: READ UNCOMMITTED | READ COMMITTED | REPEATABLE READ | SERIALIZABLE
captions: shuru | check | result | edge
pill: ok | trace
step: 1. READ UNCOMMITTED | doosri transaction ka abhi commit na hua likha hua data dikha sakta hai. | focus: 0
step: 2. READ COMMITTED | Agar writer baad mein rollback kare, to jo aapne dekha woh dirty read tha. | focus: 1
step: 3. REPEATABLE READ | sirf commit hua data dikhata hai. | focus: 2
step: 4. SERIALIZABLE | Beech mein doosra commit aa jaye to aapki doosri padhai badal sakti hai. | focus: 3
:::

`READ UNCOMMITTED` doosri transaction ka abhi commit na hua likha hua data dikha sakta hai. Agar writer baad mein rollback kare, to jo aapne dekha woh dirty read tha. `READ COMMITTED` sirf commit hua data dikhata hai. Beech mein doosra commit aa jaye to aapki doosri padhai badal sakti hai. Woh non-repeatable read hai. `REPEATABLE READ` mein wahi row, do baar padho, wahi value rehti hai. Range mein nayi row phir bhi aa sakti hai. Textbook us nayi row ko phantom read kehta hai. `SERIALIZABLE` ka matlab hai result waisa ho jaise transactions ek ke baad ek chali hon. Phantom aur lost update is level pe chup ke nahi nikalte. Engine zyada lock lagata hai, ya ek transaction ko abort karta hai.

Is chapter ka Java program sirf do levels set karta hai: pehle `READ UNCOMMITTED`, phir `READ COMMITTED`. Woh `REPEATABLE READ` ya `SERIALIZABLE` set nahi karta. Un do naam ko upar wale textbook ke hisaab se yaad rakho. Jo numbers chalte hain, woh neeche H2 ke hain.

### 4.2 SQLite does not show the dirty read

SQL boxes is chapter mein SQLite hain. SQLite default lock pe dirty read nahi dikhata. Ek writer database pakadta hai. Doosra intezaar karta hai. Rollback wala `SELECT` rollback ke baad hai, isliye 100 aur 40 committed values hain. Unhe 70 wala dirty read mat padhna. Java box H2 hai. Build `jdbc:h2` dekh kar H2 jar lagata hai. Do connections ek hi memory database `iso` pe hain, kyunki pehli URL `DB_CLOSE_DELAY=-1` rakhti hai.

```java IsoLesson.java run
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.ResultSet;

public class IsoLesson {
    static int one(Connection c, String sql) throws Exception {
        try (ResultSet rs = c.createStatement().executeQuery(sql)) {
            rs.next();
            return rs.getInt(1);
        }
    }

    public static void main(String[] args) throws Exception {
        // H2 lesson only. SQLite boxes in this chapter do not show a dirty read.
        Connection a = DriverManager.getConnection("jdbc:h2:mem:iso;DB_CLOSE_DELAY=-1;LOCK_TIMEOUT=3000");
        Connection b = DriverManager.getConnection("jdbc:h2:mem:iso;LOCK_TIMEOUT=3000");
        a.createStatement().execute("CREATE TABLE acc (id INT PRIMARY KEY, bal INT)");
        a.createStatement().execute("INSERT INTO acc VALUES (1, 100)");
        a.setAutoCommit(false);
        a.createStatement().execute("UPDATE acc SET bal = 40 WHERE id = 1");
        b.setTransactionIsolation(Connection.TRANSACTION_READ_UNCOMMITTED);
        b.setAutoCommit(false);
        System.out.println("dirty");
        System.out.println(one(b, "SELECT bal FROM acc WHERE id = 1"));
        a.rollback();
        System.out.println(one(b, "SELECT bal FROM acc WHERE id = 1"));
        b.rollback();
        a.setTransactionIsolation(Connection.TRANSACTION_READ_COMMITTED);
        b.setTransactionIsolation(Connection.TRANSACTION_READ_COMMITTED);
        a.setAutoCommit(false);
        b.setAutoCommit(false);
        System.out.println("nonrepeatable");
        System.out.println(one(a, "SELECT bal FROM acc WHERE id = 1"));
        b.createStatement().execute("UPDATE acc SET bal = 70 WHERE id = 1");
        b.commit();
        System.out.println(one(a, "SELECT bal FROM acc WHERE id = 1"));
        a.commit();
        a.setAutoCommit(false);
        System.out.println("phantom");
        System.out.println(one(a, "SELECT COUNT(*) FROM acc"));
        b.setAutoCommit(true);
        b.createStatement().execute("INSERT INTO acc VALUES (2, 5)");
        System.out.println(one(a, "SELECT COUNT(*) FROM acc"));
        a.commit();
        a.setAutoCommit(true);
        a.createStatement().execute("UPDATE acc SET bal = 100 WHERE id = 1");
        a.setTransactionIsolation(Connection.TRANSACTION_READ_COMMITTED);
        b.setTransactionIsolation(Connection.TRANSACTION_READ_COMMITTED);
        a.setAutoCommit(false);
        b.setAutoCommit(false);
        System.out.println("lost");
        int seen = one(a, "SELECT bal FROM acc WHERE id = 1");
        int seenB = one(b, "SELECT bal FROM acc WHERE id = 1");
        System.out.println(seen);
        a.createStatement().execute("UPDATE acc SET bal = " + (seen - 30) + " WHERE id = 1");
        a.commit();
        b.createStatement().execute("UPDATE acc SET bal = " + (seenB - 10) + " WHERE id = 1");
        b.commit();
        a.setAutoCommit(true);
        System.out.println(one(a, "SELECT bal FROM acc WHERE id = 1"));
        a.close();
        b.close();
    }
}
```

**Expected output**

```output
dirty
40
100
nonrepeatable
100
70
phantom
1
2
lost
100
90
```

`dirty`, phir `40`, phir `100`. A ne bal ko 40 kiya hai aur commit nahi kiya. B `READ UNCOMMITTED` pe hai, isliye 40 dekhta hai. Yeh dirty read hai. A rollback karta hai. B phir 100 dekhta hai, jo committed value hai. `nonrepeatable`, phir `100`, phir `70`. Dono `READ COMMITTED` pe hain. A pehle 100 padhta hai. B 70 likh kar commit karta hai. A dubara padhta hai aur 70 dekhta hai. Wahi row, do values, ek transaction mein. Yeh non-repeatable read hai.

`phantom`, phir `1`, phir `2`. A apne transaction mein count 1 dekhta hai. B row 2 insert karta hai, autocommit se. A dubara count karta hai aur 2 dekhta hai. Read committed ke neeche yeh phantom-style hai: nayi row aa gayi. Textbook phantom aksar repeatable read ke saath bataya jaata hai, jahan purani row ki value tikki rehti hai aur range mein nayi row aa jaati hai. Yahan program woh level set nahi karta. Jo chhapa hai, use read committed ke phantom-style ke naam se padho.

`lost`, phir `100`, phir `90`. Dono 100 padhte hain. A `seen - 30` likhta hai, yaani 70, aur commit karta hai. B purane `seenB` 100 se `100 - 10` likhta hai, yaani 90, aur commit karta hai. Aakhri value 90 hai. A ka 30 kho gaya, kyunki B ne 70 nahi padha. Agar B 70 padhta to 60 likhta. Lost update yahi hai.

## 5. Locks and deadlock

:::company
name: Google Maps
hi: Google Maps yeh khule mein karta hai: koi jagah search karta hai aur map route dikhata hai. Diagram yahi dikhata hai: do bookings ko ek doosre ki row ka wait karwa hai, jab tak engine ek ko victim na bana de.
en: Google Maps leaves two bookings each waiting on the other's row until the engine picks a victim. In public, a person searches a place and the map draws a route.
:::

:::steps
title: Two waits, one circle
subtitle: Jaise Google Maps row 1 aur row 2 ko ulta pakde
nodes: shared | exclusive | wait
captions: readers | writer | circle
pill: bad | deadlock
step: 2. A lock | Row 1 exclusive hai, row 2 chahiye | focus: 1
step: 2. B lock | Row 2 exclusive hai, row 1 chahiye | focus: 1
step: 3. Victim | Dono wait karte hain, engine ek ko toda ya timeout | focus: 2
step: 1. shared | "Two waits, one circle" mein shared pehla stop hai, exclusive se pehle. Neeche likha "readers" batata hai ki is stop pe kya dekhna hai: shared ka matlab yahan readers hai. | focus: 0
:::

### 5.1 Shared lock and exclusive lock

:::steps
title: Shared lock and exclusive lock
subtitle: Jaise Shared lock and exclusive lock ko chhote example se trace karo
nodes: Shared | lock | and | exclusive
captions: shuru | check | result | edge
pill: ok | trace
step: 1. Shared | Shared lock ko read lock bhi kehte hain. | focus: 0
step: 2. lock | Kai transactions ek hi row padh sakti hain. | focus: 1
step: 3. and | Exclusive lock ko write lock bhi kehte hain. | focus: 2
step: 4. exclusive | Ek transaction row badlega. | focus: 3
:::

Shared lock ko read lock bhi kehte hain. Kai transactions ek hi row padh sakti hain. Woh sirf padh rahe hain. Exclusive lock ko write lock bhi kehte hain. Ek transaction row badlega. Jab tak exclusive lock hai, doosra exclusive lock nahi milta. Doosra intezaar karta hai, ya engine use rokta hai. Reader writer ke saath nikal sakta hai ya nahi, yeh engine aur level pe depend karta hai. Naam yaad rakho: shared padhai ke liye, exclusive likhai ke liye.

SQLite ka default lock aksar ek row se chauda hota hai. Upar wala rollback script do row locks ki kahani nahi hai. Woh ek writer ka group hai jo rollback se mit gaya. Row-lock wali kahani neeche model hai, live lock nahi.

### 5.2 A deadlock is a circle of waits

:::steps
title: A deadlock is a circle of waits
subtitle: Jaise A deadlock is a circle of waits ko chhote example se trace karo
nodes: LOCK_TIMEOUT=3000 | lock | wait | SELECT
captions: shuru | check | result | edge
pill: ok | trace
step: 1. LOCK_TIMEOUT=3000 | A row 1 pe exclusive lock leta hai, phir row 2 chahta hai. | focus: 0
step: 2. lock | B row 2 pe exclusive lock leta hai, phir row 1 chahta hai. | focus: 1
step: 3. wait | A, B ka intezaar karta hai. | focus: 2
step: 4. SELECT | B, A ka intezaar karta hai. | focus: 3
:::

Do transactions socho. A row 1 pe exclusive lock leta hai, phir row 2 chahta hai. B row 2 pe exclusive lock leta hai, phir row 1 chahta hai. A, B ka intezaar karta hai. B, A ka intezaar karta hai. Koi aage nahi badh sakta. Engine ek victim chunta hai aur us transaction ko rollback karta hai, ya lock timeout ho jaata hai. H2 URLs mein `LOCK_TIMEOUT=3000` ek alag setting hai. Woh is model program ka hissa nahi hai.

Neeche wala Java live lock nahi lagata. Woh shabd `lock` aur `wait` print karta hai, pehle A ke liye, phir B ke liye. Comment kehta hai ki yeh kahani ka model hai.

```java LockWait.java run
public class LockWait {
    public static void main(String[] args) {
        // concept-model
        // commented model, not a live lock: A locks row 1 and waits for row 2, B locks row 2 and waits for row 1
        System.out.println("lock");
        System.out.println("wait");
        System.out.println("lock");
        System.out.println("wait");
    }
}
```

**Expected output**

```output
lock
wait
lock
wait
```

> Yaad rakho: SQLite boxes dirty read nahi dikhate. H2 box dikhata hai. Rollback 100 aur 40 lautata hai. Savepoint 70 rakhta hai. Commit ke baad crash ka wada hai, demo nahi. Deadlock do waits ka circle hai.

## Summary

- **1. BEGIN, COMMIT, ROLLBACK, and autocommit.** Jab tak aap `BEGIN` nahi likhte, har statement akeli hai.
- **2. SAVEPOINT.** `SAVEPOINT sp` khule transaction ke andar ek naam rakhta hai.
- **3. ACID in plain words.** Atomicity: group poora rahe ya poora mite.
- **4. Isolation levels and anomalies.** `READ UNCOMMITTED` doosri transaction ka abhi commit na hua likha hua data dikha sakta hai.
- **5. Locks and deadlock.** Kai transactions ek hi row padh sakti hain.
- SQLite boxes dirty read nahi dikhate. H2 box dikhata hai. Rollback 100 aur 40 lautata hai. Savepoint 70 rakhta hai. Commit ke baad crash ka wada hai, demo nahi. Deadlock do waits ka circle hai.
## Practice Questions

1. Transfer script ke andar dry run 70 aur 70 kyun hai, aur `SELECT` 100 aur 40 kyun dikhata hai?

:::answer
**Jawab:** Transfer ke andar balances `70` aur `70` hain. `ROLLBACK` ke baad `SELECT` `100` aur `40` dikhata hai.

1. Shuruaat id `1` pe `100` hai aur id `2` pe `40`. Primary key `id` hai. Primary key woh column hai jo row ko pehchanta hai.
2. Transaction ka matlab hai kai likhai ka ek group. `BEGIN` group kholta hai. Pehli update `30` ghataati hai, doosri `30` jodti hai. Beech ki read `70` aur `70` hai. Abhi commit nahi hua.
3. `ROLLBACK` group ki saari likhai mita deta hai. Commit hota to `70` aur `70` reh jaate.
4. Aakhri `SELECT` transaction ke bahar hai. Woh committed values padhta hai: `100` phir `40`. Andar wale `70` is aakhri result mein nahi hain.

```sql
CREATE TABLE acc (id INT PRIMARY KEY, bal INT NOT NULL);
INSERT INTO acc VALUES (1, 100), (2, 40);
BEGIN;
UPDATE acc SET bal = bal - 30 WHERE id = 1;
UPDATE acc SET bal = bal + 30 WHERE id = 2;
SELECT id, bal FROM acc ORDER BY id;
ROLLBACK;
SELECT id, bal FROM acc ORDER BY id;
```

**Expected output**

```output
id|bal
1|70
2|70

id|bal
1|100
2|40
```

**Edges:** Khali table pe updates `0` rows chhedti hain aur beech ki read sirf header deti hai. `WHERE id = 99` ek taraf ko chup chhod deta hai, doosri taraf `30` badal sakti hai, isliye pair toot sakta hai. Doosra connection in `70` ko tab tak nahi dekhta jab tak pehla commit na kare. Bina `BEGIN` ke har update khud commit ho sakti hai.
:::

2. `ROLLBACK TO sp` 10 ko kyun mitaata hai aur 70 ko kyun chhodta hai? Bina `TO` wala `ROLLBACK` kya karta?

:::answer
**Jawab:** `ROLLBACK TO sp` sirf `10` ko mitaata hai aur `70` chhodta hai. Bina `TO` wala `ROLLBACK` poori transaction mitaata hai, isliye doosri table `100` pe laut ti hai.

1. Pehli table `100` se `70` hoti hai, phir savepoint `sp` bookmark rakhta hai. Savepoint transaction ke andar ek nishaan hai, naya transaction nahi.
2. Uske baad balance `10` ho jaata hai. `ROLLBACK TO sp` sirf bookmark ke baad ki likhai hatata hai. `70` bookmark se pehle tha, isliye rehta hai. `COMMIT` us `70` ko pakka kar deta hai.
3. Doosri table phir `100` se shuru hoti hai. `70` aur phir `10` likhe jaate hain. `ROLLBACK` bina `TO` ke poora group hatata hai.
4. Aakhri read `100` hai. `70` bhi nahi bacha, `10` bhi nahi. Group khulne se pehle wali value laut aayi.

```sql
CREATE TABLE acc (id INT PRIMARY KEY, bal INT NOT NULL);
INSERT INTO acc VALUES (1, 100);
BEGIN;
UPDATE acc SET bal = 70 WHERE id = 1;
SAVEPOINT sp;
UPDATE acc SET bal = 10 WHERE id = 1;
ROLLBACK TO sp;
COMMIT;
SELECT bal AS after_savepoint FROM acc WHERE id = 1;
CREATE TABLE acc2 (id INT PRIMARY KEY, bal INT NOT NULL);
INSERT INTO acc2 VALUES (1, 100);
BEGIN;
UPDATE acc2 SET bal = 70 WHERE id = 1;
UPDATE acc2 SET bal = 10 WHERE id = 1;
ROLLBACK;
SELECT bal AS after_full_rollback FROM acc2 WHERE id = 1;
```

**Expected output**

```output
after_savepoint
70

after_full_rollback
100
```

**Edges:** Savepoint ke naam galat hon to SQLite error deti hai aur `70` apne aap nahi badalta. Khali table pe in updates ke baad bhi koi balance row nahi. Do savepoint hon to `ROLLBACK TO` beech wale nishaan tak jaata hai, usse pehle ki likhai rehti hai. Commit ke baad `ROLLBACK` us `70` ko nahi mitaata.
:::

3. Atomicity, consistency, isolation, aur durability ko ek ek line mein kya kehte hain? Crash demo kyun nahi hai?

:::answer
**Jawab:** Atomicity: dono updates ek saath rahenge ya ek saath wapas. Consistency: rules, jaise `NOT NULL`, end pe bhi true hon. Isolation: doosra session aadha transfer na dekhe. Durability: commit ke baad crash value na bhool e. Crash demo isliye nahi hai kyunki yeh runner memory database hai aur process ke saath mit jaata hai.

1. Atomicity ka matlab hai group aadha commit na ho. `30` ek account se gaya aur doosre pe nahi pahuncha, yeh end pe nahi dikhega.
2. Consistency ka matlab hai transaction ke baad rules toot e nahi. Balance `NOT NULL` hai to NULL balance save nahi hoga. Primary key dohra id rokegi. Primary key woh column hai jo row ko pehchanta hai.
3. Isolation ka matlab hai doosri transaction ko beech ki `70` tab tak na dikhe jab tak commit na ho, isolation level ke hisaab se.
4. Durability ka matlab hai commit ke baad process mar bhi jaaye to value laut aaye. Iska saboot file database, commit, process kill, aur nayi process se read maangta hai. Memory database process ke saath jaati hai, isliye yahan woh demo nahi chalta.

**Edges:** Rule todne wali likhai poora group rollback karwa sakti hai, sirf woh ek line nahi. Read-only transaction phir bhi atomic group hai, chahe likhai zero ho. Isolation level `READ UNCOMMITTED` durability ko nahi badalta. File commit ke baad bhi disk flush late ho to bahut chhoti window mein loss ho sakta hai. Yeh lesson us window ko measure nahi karta.
:::

4. SQLite ka rollback box dirty read kyun nahi hai?

:::answer
**Jawab:** Yeh SQLite box dirty read nahi hai. `SELECT` rollback ke baad chalta hai aur `100` aur `40` dikhata hai. Kisi doosre session ne uncommitted `70` nahi padha.

1. Dirty read ka matlab hai doosri transaction woh value padhe jo abhi commit nahi hui. Yahan padhne wala wahi connection hai jisne likha.
2. Beech mein balance `70` hota, phir `ROLLBACK` use mita deta hai. Jo query result mein hai, woh rollback ke baad ki hai.
3. Result `100` aur `40` committed shuruaat hai. Uncommitted `70` is output mein kahin nahi.
4. Dirty read tab dikhe jab doosra connection `READ UNCOMMITTED` pe `70` padhe, aur pehla baad mein rollback kare. Yeh script doosra connection kholti hi nahi.

```sql
CREATE TABLE acc (id INT PRIMARY KEY, bal INT NOT NULL);
INSERT INTO acc VALUES (1, 100), (2, 40);
BEGIN;
UPDATE acc SET bal = bal - 30 WHERE id = 1;
UPDATE acc SET bal = bal + 30 WHERE id = 2;
ROLLBACK;
SELECT id, bal FROM acc ORDER BY id;
```

**Expected output**

```output
id|bal
1|100
2|40
```

**Edges:** Khali table pe rollback ke baad bhi sirf header aata hai. Commit kar doge to `70` aur `70` dirty nahi, woh committed read hai. Ek hi connection apna bi-ch ka data padhe, use dirty read mat kaho. Doosra connection default pe wait ya purani value dekhta hai, `70` nahi.
:::

5. H2 output mein 40 phir 100, 100 phir 70, 1 phir 2, aur ant mein 90 ka kya matlab hai?

:::answer
**Jawab:** `40` phir `100` dirty read hai. `100` phir `70` non-repeatable read hai. `1` phir `2` phantom-style count hai. Aakhri `90` lost update hai, jismein `30` wala kaat gayab ho gaya.

1. Dirty: A balance `40` karta hai aur commit nahi karta. B `READ UNCOMMITTED` pe `40` dekhta hai. A rollback karta hai. B phir committed `100` dekhta hai. Beech ki `40` commit hui hi nahi thi.
2. Non-repeatable: dono `READ COMMITTED` pe hain. A pehle `100` padhta hai. B `70` likh kar commit karta hai. A dubara padhta hai aur `70` dekhta hai. Wahi row, ek transaction, do values.
3. Phantom-style: A count `1` dekhta hai. B nayi row insert karke commit karta hai. A dubara count karta hai aur `2` dekhta hai. Purani row nahi badli, range mein nayi row aa gayi. Program read committed pe hai.
4. Lost: dono `100` padhte hain. A `100 - 30` likh kar `70` commit karta hai. B purane `100 - 10` se `90` commit karta hai. Aakhri value `90` hai. A ka `30` isliye gaya kyunki B ne `70` padha hi nahi.

**Edges:** B agar `70` padh le to lost update `60` likhega, `90` nahi. Khali table pe count `0` se `1` ho sakta hai, `1` se `2` wala sample nahi. Rollback wali dirty value doosri read mein nahi rehni chahiye. Repeatable read purani row ka `100` tikaa sakta hai aur phir bhi nayi row aane de sakta hai. Is H2 output ne woh level set nahi kiya.
:::

6. Shared lock aur exclusive lock mein kya farak hai, aur deadlock mein victim kaun ban sakta hai?

:::answer
**Jawab:** Shared lock kai readers ek saath rakh sakte hain. Exclusive lock ek writer rakhta hai, baaki padhne aur likhne wale wait karte hain. Deadlock mein victim woh transaction hai jise engine ya timeout toda kare. Koi bhi ek wait karne wala victim ban sakta hai.

1. Shared lock ka matlab hai row padh rahe ho, doosra reader bhi padh sakta hai. Writer ko exclusive lock chahiye, isliye woh shared locks ke chhutne tak rukta hai.
2. Exclusive lock ka matlab hai main likh raha hoon. Doosra exclusive lock aur naya shared lock wait karte hain.
3. Deadlock tab banta hai jab A row `1` pakad kar row `2` maange, aur B row `2` pakad kar row `1` maange. Dono wait karte hain. Circle khud nahi tut-ta.
4. Engine ek transaction ko victim chun kar rollback karta hai, ya wait timeout pe tut-ta hai. Doosri transaction aage badh sakti hai. Victim ka kaam wapas ho jaata hai. Kaun victim hoga, yeh pehle se A ya B pakka nahi.

**Edges:** Sirf readers hon to shared locks deadlock nahi banate. Ek hi row pe do writers line mein lagte hain, circle nahi. Khali table pe lock lene ko koi row nahi, jab tak insert khud lock na le. Victim ke baad application ko transaction dobara chalana chahiye. Engine hamesha wahi transaction nahi todta.
:::

## Assignment

`AfterRollback.java` likho. Pehli line `atomic` ho. Phir id 1 ka balance `100` ho. Phir id 2 ka balance `40` ho. Yahi woh pair hai jo rollback ke baad bachta hai. Public class aur file ka naam same rakho. Input mat padho. H2 wale 40 ko is output mein mat milao. Woh doosra engine hai.

```text
atomic
100
40
```

## Q&A

:::qa
ROLLBACK transfer ko kahan wapas le jaata hai?
---
Shuru mein 100 aur 40 committed hain, kyunki insert `BEGIN` se pehle tha aur autocommit unhe rakh chuka hai. Andar 30 id 1 se kat kar id 2 pe judta hai. Dry run 70 aur 70 hai. `ROLLBACK` dono updates mitaata hai, isliye `SELECT` phir 100 aur 40 dikhata hai.

Atomicity ka matlab phaadi hui transfer commit nahi hoti. 70 aur 40 ek saath nahi bachte. Yeh SQLite script hai. Is `SELECT` ko dirty read mat kaho. Woh rollback ke baad chalta hai, adhure 70 pe nahi.
:::

:::qa
Savepoint COMMIT se alag kaise hai?
---
`SAVEPOINT sp` khule group mein ek bookmark hai. `ROLLBACK TO sp` bookmark ke baad ka 10 mitaata hai aur pehle wala 70 chhodta hai. Group tab bhi khula rehta hai. `COMMIT` use band karke 70 rakhta hai. Output `bal` 70 hai.

Bina `TO` ke `ROLLBACK` poore group ko mitaata, 70 ko bhi, aur balance 100 pe laut aata. Script woh nahi karti. Savepoint doosra transaction nahi hai. Woh ek hi transaction ke andar ka naam hai.
:::

:::qa
ACID ke chaar shabd sadhi bhasha mein kya hain?
---
Atomicity: dono updates ya koi nahi. Consistency: `NOT NULL`, primary key, foreign key, ya balance negative na ho, yeh rules ant pe sach rehte hain. Is chapter mein failing check nahi chalta. Isolation: doosre session ka adhura kaam level ke hisaab se chhupta hai. Durability: `COMMIT` ke baad crash pe bhi row dikhni chahiye.

Durability ka demo nahi hai. Process ko maara nahi jaata. Savepoint ke baad wali `SELECT` zinda connection ki padhai hai, crash ka proof nahi. Wada alag hai, chalaya hua crash alag hai.
:::

:::qa
SQLite box dirty read kyun nahi dikhata, aur H2 kyun dikhata hai?
---
SQLite default lock pe ek writer database pakadta hai. Doosra connection adhura likha hua data nahi padhta. Woh intezaar karta hai. Isliye SQL boxes mein 40 wala dirty read nahi hai. Rollback ke baad 100 aur 40 committed hain.

H2 program `READ UNCOMMITTED` set karta hai. B, A ke commit se pehle 40 dekhta hai, phir rollback ke baad 100. Woh dirty read hai. Dono engines ko ek kahani mat banao. Java file ka comment bhi yahi kehta hai.
:::

:::qa
H2 ke numbers ka matlab kya hai?
---
Dirty pair 40 phir 100 hai: uncommitted value, phir rollback ke baad committed value. Non-repeatable pair 100 phir 70 hai: read committed pe wahi row do baar alag dikhti hai, kyunki beech mein B ne 70 commit kiya. Count 1 phir 2 hai: doosri connection ne row insert ki, aur pehli connection ka count badal gaya. Yeh read committed ke neeche phantom-style hai. Program repeatable read set nahi karta.

Lost update mein dono 100 padhte hain. A 70 likh kar commit karta hai. B purane 100 se 90 likh kar commit karta hai. Ant 90 hai. A ka 30 kho gaya. 60 tab hota jab B 70 padh kar 10 kaat-ta. Woh nahi hua.
:::

:::qa
Deadlock aur locks ko kaise bataoge?
---
Shared lock, ya read lock, kai padhne walon ko ek saath rehne deta hai. Exclusive lock, ya write lock, ek likhne wale ka hai. Doosra exclusive lock tab tak nahi milta. SQLite aksar ek row se chauda lock lagata hai, isliye rollback script ko do row locks mat samajhna.

Deadlock mein A row 1 pakad kar row 2 maangta hai, aur B row 2 pakad kar row 1 maangta hai. Dono wait karte hain. Engine ek victim rollback karta hai, ya timeout hota hai. `LockWait.java` sirf shabd `lock` aur `wait` print karta hai. Woh live lock nahi hai.
:::
