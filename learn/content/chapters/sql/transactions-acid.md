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
name: Paytm
hi: Ek system jaise Paytm paise ek account se kaat ke doosre mein jod sakta hai, aur ROLLBACK dono ko wapas kar sakta hai. Yeh Paytm ka ledger nahi hai.
en: A system like Paytm could subtract money from one account and add it to another, and ROLLBACK can put both back. This is not Paytm's ledger.
:::

:::steps
title: Both sides or neither side
subtitle: Jaise Paytm 30 kaate aur 30 jode, phir rollback kare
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
name: Razorpay
hi: Ek system jaise Razorpay ek payment ke beech mein savepoint rakh sakta hai, taaki aakhri galat step undo ho aur pehla rahe. Yeh Razorpay ka flow nahi hai.
en: A system like Razorpay could keep a savepoint in the middle of a payment so the last bad step undoes and the earlier step stays. This is not Razorpay's flow.
:::

:::steps
title: Undo the step, keep the group
subtitle: Jaise Razorpay 70 rakhe aur 10 ko savepoint se mita de
nodes: 100 | 70 | 10 then back
captions: start | kept | undone
pill: ok | 70
step: 1. Set 70 | Yeh step savepoint se pehle hai | focus: 1
step: 2. SAVEPOINT sp | Bookmark yahin hai, group abhi khula hai | focus: 1
step: 3. Back from 10 | ROLLBACK TO sp, phir COMMIT 70 rakhta hai | focus: 1
step: 4. 100 | Yeh node 100 hai. Picture mein iska kaam start hai. | focus: 0
step: 5. 10 then back | Yeh node 10 then back hai. Picture mein iska kaam undone hai. | focus: 2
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
name: Zerodha
hi: Ek system jaise Zerodha commit ke baad balance ko tikaya hua maan sakta hai, aur negative balance ko rule se rok sakta hai. Yeh Zerodha ka private book nahi hai.
en: A system like Zerodha could treat a balance as kept after commit, and a rule can refuse a negative balance. This is not Zerodha's private book.
:::

:::steps
title: Four promises, plain words
subtitle: Jaise Zerodha group, rule, alag session, aur commit ko alag rakhe
nodes: A | C | I | D
captions: all or nothing | rules | hide | kept
pill: ok | ACID
step: 1. Atomicity | Transfer ka dono ya kuch nahi | focus: 0
step: 2. Consistency | Balance NULL nahi, rule toota nahi | focus: 1
step: 3. Durability | COMMIT ke baad crash pe bhi row dikhe, demo nahi | focus: 2
step: 4. D | Yeh node D hai. Picture mein iska kaam kept hai. | focus: 3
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
name: Amazon
hi: Ek system jaise Amazon do sessions ko ek hi row dikha sakta hai, aur level yeh tay karta hai ki adhi update dikhe ya nahi. Yeh Amazon ka lock trace nahi hai.
en: A system like Amazon could show the same row to two sessions, and the level decides whether a half-finished update is visible. This is not an Amazon lock trace.
:::

:::steps
title: Two engines, two stories
subtitle: Jaise Amazon do sessions ko level ke hisaab se row dikhaye
nodes: dirty | committed | lost
captions: 40 then 100 | 100 then 70 | 100 to 90
pill: warn | H2
step: 1. SQLite | Default lock dirty read nahi dikhata | focus: 0
step: 2. H2 uncommitted | B 40 dekhta hai, rollback ke baad 100 | focus: 1
step: 3. H2 committed | 100 phir 70, count 1 phir 2, ant 90 | focus: 1
step: 4. lost | Yeh node lost hai. Picture mein iska kaam 100 to 90 hai. | focus: 2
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
name: Ola
hi: Ek system jaise Ola do bookings ko ek doosre ki row ka wait karwa sakta hai, jab tak engine ek ko victim na bana de. Yeh Ola ka deadlock log nahi hai.
en: A system like Ola could leave two bookings each waiting on the other's row until the engine picks a victim. This is not Ola's deadlock log.
:::

:::steps
title: Two waits, one circle
subtitle: Jaise Ola row 1 aur row 2 ko ulta pakde
nodes: shared | exclusive | wait
captions: readers | writer | circle
pill: bad | deadlock
step: 1. A lock | Row 1 exclusive hai, row 2 chahiye | focus: 1
step: 2. B lock | Row 2 exclusive hai, row 1 chahiye | focus: 1
step: 3. Victim | Dono wait karte hain, engine ek ko toda ya timeout | focus: 2
step: 4. shared | Yeh node shared hai. Picture mein iska kaam readers hai. | focus: 0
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
`SELECT` se shuru karo. Transfer 30 ko id 1 se kaat kar id 2 pe jodta hai. Andar, agar `SELECT` chalta, balances 70 aur 70 hote. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

2. `ROLLBACK TO sp` 10 ko kyun mitaata hai aur 70 ko kyun chhodta hai? Bina `TO` wala `ROLLBACK` kya karta?

:::answer
`ROLLBACK TO sp`, `TO`, `ROLLBACK` se shuru karo. `SAVEPOINT sp` khule transaction ke andar ek naam rakhta hai. `ROLLBACK TO sp` sirf us naam ke baad ka kaam mitaata hai. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

3. Atomicity, consistency, isolation, aur durability ko ek ek line mein kya kehte hain? Crash demo kyun nahi hai?

:::answer
Sawal ke sample se shuru karo. Transfer ka rollback 100 aur 40 kyun lautata hai? Savepoint 70 ko kyun rakhta hai aur 10 ko kyun mitaata hai? Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

4. SQLite ka rollback box dirty read kyun nahi hai?

:::answer
Sawal ke sample se shuru karo. `ORDER BY id` pehle 1 dikhata hai, phir 2. Andar wale 70 is output mein nahi hain, kyunki rollback unhe commit se pehle mita chuka hai. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

5. H2 output mein 40 phir 100, 100 phir 70, 1 phir 2, aur ant mein 90 ka kya matlab hai?

:::answer
Sawal ke sample se shuru karo. `ORDER BY id` pehle 1 dikhata hai, phir 2. Andar wale 70 is output mein nahi hain, kyunki rollback unhe commit se pehle mita chuka hai. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

6. Shared lock aur exclusive lock mein kya farak hai, aur deadlock mein victim kaun ban sakta hai?

:::answer
Sawal ke sample se shuru karo. Transfer ka rollback 100 aur 40 kyun lautata hai? Savepoint 70 ko kyun rakhta hai aur 10 ko kyun mitaata hai? Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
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
