---
title: "Store kaise chunen"
slug: choosing-a-store
section: nosql-kafka
description: "Balance ke liye table, badalte menu ke liye document, session ke liye key, events ke liye log. Server nahi chal raha."
tags: [nosql, sql, redis, kafka]
---

## Introduction

Store choose karne ka sawal product ka naam nahi hai. Sawal yeh hai ki data par kya karna hai. Balance sahi rehna chahiye jab kai updates hon, to table. Menu ka shape badle aur ek screen ek read chahe, to document. Sirf ek key se latest value, to key-value. Purani events dubara padhni hon, to log. Myntra ka catalog yeh file nahi hai. Program concept-model hai. Koi database server nahi chal raha.

Pehla program chaar jobs ko chaar stores se jodata hai. Doosra program ek hi order ko row aur document dono tarah dikhata hai, phir kehta hai kab row aur kab document. Dono sach ho sakte hain alag sawalon par. Ek order ki balance update row mein seedhi hai. Poora menu ek read mein document mein seedha hai. Dono ko ek store mein jabran daalna ek sawal ko mehnga karta hai.

## 1. Chaar jobs

:::company
name: Myntra
url: https://www.myntra.com
hi: Myntra ki public site https://www.myntra.com/ kapde ka product price aur size ke saath dikhati hai. Is chapter ke numbers lesson values hain, Myntra ka private data nahi.
en: Myntra's public site at https://www.myntra.com/ shows a clothing product with a price and a size. The numbers in this chapter are lesson values, not private data from Myntra.
:::

:::steps
title: Chaar jobs
subtitle: Jaise Myntra har job ko alag store se jod kar dikhaye
nodes: Balance | Menu | Session
captions: table | document | key
pill: ok | focus
step: 1. Balance | Balance sahi rehni chahiye, table. | focus: 0
step: 2. Menu | Menu ka shape badle, document. | focus: 1
step: 3. Session | Session ek key se, key-value. | focus: 2
:::

### 1.1 Job pehle

:::steps
title: Job pehle
subtitle: Jaise Myntra aur Job pehle
nodes: Balance | Menu | Session
captions: table | document | key
pill: ok | focus
step: 1. Balance | Balance sahi rehni chahiye, table. | focus: 0
step: 2. Menu | Menu ka shape badle, document. | focus: 1
step: 3. Session | Session ek key se, key-value. | focus: 2
:::

PickStoreDemo chaar lines deta hai. Balances that must stay correct go to relational tables, kyunki transaction aur constraints hain. Menu whose shape changes goes to a document store, kyunki fields har document par same nahi. Session lookup by one key goes to key-value, kyunki andar ki query nahi chahiye. Fan out order events goes to a log, kyunki kai readers dubara padhenge. Chaar lines, chaar faisle. Koi port nahi.

Ek project mein chaaron ko day one par mat kholna. Sabse bada sawal pehle. Agar balance hi business hai, table se shuru karo aur session baad mein Redis ho sakta hai jab load aaye. Chaar databases chaar failures hain. Jab ek sawal dukhne lage, tab doosra store. Yeh pehle NoSQL chapter ki baat thi, yahan job ke saath. Naya store tab jab current store sawal ko mehnga kare, fashion se nahi.

Chaar jobs chaar stores se judti hain: table, document, key-value, aur log.

```java PickStoreDemo.java run
public class PickStoreDemo {
    public static void main(String[] args) {
        // concept-model: the job picks the store. This is not a running cluster.
        System.out.println("job=balances that must stay correct -> relational tables");
        System.out.println("job=menu whose shape changes -> document store");
        System.out.println("job=session lookup by one key -> key-value");
        System.out.println("job=fan out order events -> log");
    }
}
```

**Expected output**

```output
job=balances that must stay correct -> relational tables
job=menu whose shape changes -> document store
job=session lookup by one key -> key-value
job=fan out order events -> log
```

### 1.2 Bura sawal

:::steps
title: Bura sawal
subtitle: Jaise Myntra aur Bura sawal
nodes: Join | Range | Replay
captions: tables | not a key | log
pill: ok | focus
step: 1. Join | Join kai tables ka kaam SQL mein seedha hai. | focus: 0
step: 2. Range | Range key-value par saari values padhti hai. | focus: 1
step: 3. Replay | Replay log ka kaam hai, cache ka nahi. | focus: 2
:::

Har store ka ek bura sawal yaad rakho. Table par bahut flexible nested menu kabhi behtar document hai. Document par shared balance baar baar update hona lost update ka risk hai. Key-value par price range har value padhti hai. Log par sirf latest session dhoondhna offset se chalna padta hai, seedha key nahi. Bura sawal bolo to aap sirf sales pitch nahi de rahe. Aap choose kar rahe ho.

Graph is list mein nahi hai kyunki roz ka Myntra jaisa catalog aksar graph nahi maangta. Jab sawal do teen hop ka ho, jaise kaun si cheez aksar saath kharidi gayi, tab graph ya careful SQL. Ek hop foreign key hai. Graph ko chaar jobs mein jabran mat daalo. Paanchva tab jab walk hi sawal ho.

## 2. Row ya document

:::company
name: Myntra
url: https://www.myntra.com
hi: Myntra ki public site https://www.myntra.com/ kapde ka product price aur size ke saath dikhati hai. Is chapter ke numbers lesson values hain, Myntra ka private data nahi.
en: Myntra's public site at https://www.myntra.com/ shows a clothing product with a price and a size. The numbers in this chapter are lesson values, not private data from Myntra.
:::

:::steps
title: Row ya document
subtitle: Jaise Myntra ek order ko do shaklon mein dikha kar dikhaye
nodes: Row | Doc | Ask
captions: total | items | which job
pill: ok | focus
step: 1. Row | Row orders id o1 user Asha total 180 hai. | focus: 0
step: 2. Doc | Doc id o1 user Asha items idli hai. | focus: 1
step: 3. Ask | Ask pehle yeh ki update hai ya ek read. | focus: 2
:::

### 2.1 Wahi order, do prints

:::steps
title: Wahi order, do prints
subtitle: Jaise Myntra aur Wahi order, do prints
nodes: Row | Doc | Ask
captions: total | items | which job
pill: ok | focus
step: 1. Row | Row orders id o1 user Asha total 180 hai. | focus: 0
step: 2. Doc | Doc id o1 user Asha items idli hai. | focus: 1
step: 3. Ask | Ask pehle yeh ki update hai ya ek read. | focus: 2
:::

SqlOrDocDemo pehle row print karta hai, phir document. Row mein total 180 hai, items nahi. Document mein items idli hai, balance ka constraint nahi. Phir do lines: row choose karo jab join aur balance update ho. Document choose karo jab ek read poora menu de. Dono prints ek hi order ki hain. Matlab data ek hai, sawal do hain. Aap ek copy rakh sakte ho jo dusre se bani ho, par source ek honi chahiye. Do sources do sach banate hain.

Sync do stores ke beech event se ho sakta hai. Table update, phir log par event, phir document update. Yeh at least once ho sakta hai, isliye document update idempotent honi chahiye. Delivery chapter yahi tha. Yahan code mein sync nahi hai. Sirf do shapes. Jab aap sync likho, pay-9 jaisa id use karo. Bina id ke doosri event menu ko do baar badal degi.

Ek order row aur document dono hai. Row balance ke liye, document poore menu ke liye.

```java SqlOrDocDemo.java run
public class SqlOrDocDemo {
    public static void main(String[] args) {
        // concept-model: the same order as a row and as a document.
        System.out.println("row orders id=o1 user=Asha total=180");
        System.out.println("document id=o1 user=Asha items=idli");
        System.out.println("choose row when you join and update a balance");
        System.out.println("choose document when one read should return the whole menu");
    }
}
```

**Expected output**

```output
row orders id=o1 user=Asha total=180
document id=o1 user=Asha items=idli
choose row when you join and update a balance
choose document when one read should return the whole menu
```

### 2.2 Source ek

:::steps
title: Source ek
subtitle: Jaise Myntra aur Source ek
nodes: Write | Copy | Read
captions: table | event | document
pill: ok | focus
step: 1. Write | Write wahi store jo sahi hona zaroori hai. | focus: 0
step: 2. Copy | Copy doosra store ho sakta hai, der se. | focus: 1
step: 3. Read | Read copy se tab karo jab purana data chal jaaye. | focus: 2
:::

Balance ka source table hai. Menu screen document se padh sakti hai agar thodi purani price chal jaaye. Bill banate waqt table se padho, document se nahi, warna galat total. Yeh denormalize wala trade hai. Chhupao mat. Screen ke neeche likh sakte ho ki price kuch second purani ho sakti hai. Bill par woh line mat likho. Bill ko source chahiye.

Session ka source Redis ho sakta hai kyunki loss bardasht hai: user dubara login karega. Balance ka source Redis nahi, kyunki eviction data loss hai cache mein, table mein nahi. Log source of history hai, source of latest balance nahi, jab tak aap saari events dubara na jodo. Jodna alag job hai. Use har request par mat chalao.

## 3. Ek se zyada

:::company
name: Myntra
url: https://www.myntra.com
hi: Myntra ki public site https://www.myntra.com/ kapde ka product price aur size ke saath dikhati hai. Is chapter ke numbers lesson values hain, Myntra ka private data nahi.
en: Myntra's public site at https://www.myntra.com/ shows a clothing product with a price and a size. The numbers in this chapter are lesson values, not private data from Myntra.
:::

:::steps
title: Ek se zyada
subtitle: Jaise Myntra doosra store tab jod kar jab pehla dukhe dikhaye
nodes: Slow | Wrong | Add
captions: read | shape | second
pill: ok | focus
step: 1. Slow | Slow tab jab ek key ki latest value ke liye table bhaari ho. | focus: 0
step: 2. Wrong | Wrong tab jab nested menu har migration maange. | focus: 1
step: 3. Add | Add doosra store un signals par, pehle nahi. | focus: 2
:::

### 3.1 Dukh ka signal

:::steps
title: Dukh ka signal
subtitle: Jaise Myntra aur Dukh ka signal
nodes: Slow | Wrong | Add
captions: read | shape | second
pill: ok | focus
step: 1. Slow | Slow tab jab ek key ki latest value ke liye table bhaari ho. | focus: 0
step: 2. Wrong | Wrong tab jab nested menu har migration maange. | focus: 1
step: 3. Add | Add doosra store un signals par, pehle nahi. | focus: 2
:::

Pehla store jab tak sawal seedha kare, use rakho. Session har request par table se aaye aur slow ho, tab key-value. Menu ki nayi field har hafte ALTER maange, tab document socho. Order events kai services ko chahiye aur table poll ho, tab log. Signal ke bina Redis aur Kafka dono rakhna resume ke liye hai. Interview mein signal bolo. Tool ka naam signal ke baad.

Doosra store operability ka kharcha hai. Backup, monitor, aur on-call badhte hain. Chhote team ke liye ek Postgres kai NoSQL se zyada door tak chal sakta hai. JSON column bhi table ke andar menu rakh sakta hai jab tak load alag na ho. Yeh beech ka rasta hai. Use bolo. Seedha cluster mat jump karo.

### 3.2 Consistency alag hai

:::steps
title: Consistency alag hai
subtitle: Jaise Myntra aur Consistency alag hai
nodes: Strong | Stale | Say
captions: balance | menu | which
pill: ok | focus
step: 1. Strong | Strong balance galat nahi hona chahiye. | focus: 0
step: 2. Stale | Stale menu thodi der purana chal sakta hai. | focus: 1
step: 3. Say | Say har screen par kaun sa level hai. | focus: 2
:::

Consistency ka matlab yahan yeh hai ki do reads ek jaise hon ya nahi. Balance par strong chahiye. Menu par stale chal sakta hai. Ek hi database strong nahi banata har cheez ko agar aap cache laga do. Cache stale laata hai. Bolo screen ke hisaab se. Poori app ko strong ya poori app ko eventual mat kehdo. Eventual ka matlab hai der se mil jaayega, kabhi nahi yeh nahi. Der kitni hai, number yahan nahi.

Transactions table mein kai rows ko ek saath sahi rakhte hain. Document ka ek document atomic ho sakta hai, kai documents nahi, kai engines mein. Isliye balance jo kai rows chhuye, table. Menu jo ek document ho, document. Yeh pehle wale embed faisle se milta hai. Kai documents ka balance ek transaction maange to aap phir table ki taraf jaa rahe ho.

## 4. Naam baad mein

:::company
name: Myntra
url: https://www.myntra.com
hi: Myntra ki public site https://www.myntra.com/ kapde ka product price aur size ke saath dikhati hai. Is chapter ke numbers lesson values hain, Myntra ka private data nahi.
en: Myntra's public site at https://www.myntra.com/ shows a clothing product with a price and a size. The numbers in this chapter are lesson values, not private data from Myntra.
:::

:::steps
title: Naam baad mein
subtitle: Jaise Myntra Mongo aur Kafka se pehle sawal bol kar dikhaye
nodes: Ask | Shape | Name
captions: job | store | optional
pill: ok | focus
step: 1. Ask | Ask balance, menu, session, ya events. | focus: 0
step: 2. Shape | Shape table, document, key, ya log. | focus: 1
step: 3. Name | Name Postgres, Mongo, Redis, Kafka tab jab shape tay ho. | focus: 2
:::

### 4.1 Product map nahi hai

:::steps
title: Product map nahi hai
subtitle: Jaise Myntra aur Product map nahi hai
nodes: Ask | Shape | Name
captions: job | store | optional
pill: ok | focus
step: 1. Ask | Ask balance, menu, session, ya events. | focus: 0
step: 2. Shape | Shape table, document, key, ya log. | focus: 1
step: 3. Name | Name Postgres, Mongo, Redis, Kafka tab jab shape tay ho. | focus: 2
:::

Log product se shuru karte hain: hum Kafka lenge. Phir sawal dhoondhte hain. Ulta karo. Sawal events dubara padhna hai, shape log hai, product Kafka ho sakta hai ya koi aur log. Redis tab jab key-value chahiye. Mongo tab jab document chahiye. Postgres tab jab table chahiye. Naam badal sakta hai. Shape sawal se judi rehti hai. Interview mein shape pehle likho.

Version aur license is chapter mein nahi hain. Ek version bol kar purana feature assume mat karo. Hamare programs un products ko import nahi karte. Woh Java prints hain. Concept-model comment hai. Jab aap driver lagao, yahi chaar lines checklist hain. Driver syntax alag chapter maangta hai. Yahan faisla hai.

### 4.2 NoSQL yahin band

:::steps
title: NoSQL yahin band
subtitle: Jaise Myntra aur NoSQL yahin band
nodes: Four | Two | Stop
captions: jobs | shapes | no server
pill: ok | focus
step: 1. Four | Four jobs ka map yaad rakho. | focus: 0
step: 2. Two | Two shapes of one order, row aur document. | focus: 1
step: 3. Stop | Stop server ke bina, faisla ke saath. | focus: 2
:::

Is module ka ant: chaar NoSQL shapes, document embed, filter aur projection, Redis types, cache lock rate, topic, partition, group, delivery, aur yeh choice. Koi bhi program broker ya database process nahi hai. Sab concept-model hain jahan server ki zarurat thi. Agla module CS fundamentals hai: process, memory, network. Wahan bhi chhota Java trace hoga, cluster nahi.

Interview mein ek minute ka jawab: balance table, menu document, session key, events log. Phir ek bura sawal har ek ka. Phir yeh ki doosra store tab jab pehla dukhe. Myntra jaisa system aise alag data rakh sakta hai. Hum unka database count nahi likh rahe. Chaar lines kaafi hain.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: A balance that must stay correct belongs in a table. | Jo balance sahi rehna chahiye, woh table mein hai.
line: A menu whose shape changes belongs in a document. | Jis menu ka shape badle, woh document mein hai.
line: A session is one key. A log is for reading events again. | Session ek key hai. Log events dubara padhne ke liye hai.
line: I will not open four databases on day one. | Main day one par chaar databases nahi kholunga.
line: A bill reads the source. A screen may read a copy. | Bill source padhta hai. Screen copy padh sakti hai.
line: The product name comes after the shape. | Product ka naam shape ke baad aata hai.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Chaar jobs.** PickStoreDemo chaar lines deta hai. Balances that must stay correct go to relational tables, kyunki transaction aur constraints hain. Menu whose shape changes goes to a document store, kyunki fields har document par same nahi. Session lookup by one key goes to key-value, kyunki andar ki query nahi chahiye. Fan out order events goes to a log, kyunki kai readers dubara padhenge. Chaar lines, chaar faisle. Koi port nahi.
- **2. Row ya document.** SqlOrDocDemo pehle row print karta hai, phir document. Row mein total 180 hai, items nahi. Document mein items idli hai, balance ka constraint nahi. Phir do lines: row choose karo jab join aur balance update ho. Document choose karo jab ek read poora menu de. Dono prints ek hi order ki hain. Matlab data ek hai, sawal do hain. Aap ek copy rakh sakte ho jo dusre se bani ho, par source ek honi chahiye. Do sources do sach banate hain.
- **3. Ek se zyada.** Pehla store jab tak sawal seedha kare, use rakho. Session har request par table se aaye aur slow ho, tab key-value. Menu ki nayi field har hafte ALTER maange, tab document socho. Order events kai services ko chahiye aur table poll ho, tab log. Signal ke bina Redis aur Kafka dono rakhna resume ke liye hai. Interview mein signal bolo. Tool ka naam signal ke baad.
- **4. Naam baad mein.** Log product se shuru karte hain: hum Kafka lenge. Phir sawal dhoondhte hain. Ulta karo. Sawal events dubara padhna hai, shape log hai, product Kafka ho sakta hai ya koi aur log. Redis tab jab key-value chahiye. Mongo tab jab document chahiye. Postgres tab jab table chahiye. Naam badal sakta hai. Shape sawal se judi rehti hai. Interview mein shape pehle likho.

## Practice Questions

1. Balance kis store mein rakhoge?

:::answer
**Jawab:** Relational table, kyunki updates sahi rehni chahiye.

1. Transaction kai rows ko ek saath rakhta hai.
2. Redis eviction balance ke liye loss hai.
3. Document par shared balance lost update ka risk hai.

**Edges:** Menu isliye table nahi, agar shape roz badle aur ek read chahiye.
:::

2. Session Redis mein kyun chal sakta hai?

:::answer
**Jawab:** Loss bardasht hai. User dubara login karega. Ek key ki latest value hai.

1. Andar ki range query nahi chahiye.
2. Balance yahan nahi rakhna.
3. TTL words mein hai, is program mein clock nahi.

**Edges:** Source of session Redis ho sakta hai. Source of money nahi.
:::

3. Events log par kyun?

:::answer
**Jawab:** Kai readers dubara padh sakte hain. Pop unhe nahi dega.

1. Latest balance log ko har request par mat jodo.
2. Fan out ka matlab kai services ko dena.
3. Delivery duplicate ho sakta hai.

**Edges:** Id ke bina doosri event do baar badlegi.
:::

4. Ek order row aur document dono kyun ho sakta hai?

:::answer
**Jawab:** Sawaal do hain. Balance update row. Poora menu ek read document.

1. Source ek rakho.
2. Bill document se mat padho.
3. Screen purani price dikha sakti hai.

**Edges:** Do sources do sach hain.
:::

5. Doosra store kab jodoge?

:::answer
**Jawab:** Jab pehla sawal mehnga ho: slow session, hafta hafta migration, poll hota table.

1. Day one par chaar mat kholna.
2. JSON column beech ka rasta hai.
3. Operations ka kharcha badhta hai.

**Edges:** Signal ke bina Redis fashion hai.
:::

6. Eventual ka matlab kabhi nahi kyun nahi?

:::answer
**Jawab:** Der se mil jaata hai. Kitni der, yahan number nahi.

1. Balance strong chahiye.
2. Menu stale chal sakta hai.
3. Poori app ko ek shabd mat do.

**Edges:** Cache stale laata hai, table strong nahi bana deta har screen ko.
:::

## Assignment

Chaar lines print karo: balance to table, changing menu to document, session to key-value, events to log. Phir ek order ko row total 180 aur document items idli dono tarah dikhao. Comment mein ek bura sawal likho key-value ke liye, jaise price range. Socket mat kholo. Company ka database count mat likhna.

## Q&A

:::qa
Store choose karne ka pehla sawal kya hai?
---
Data par kya karna hai. Balance sahi rakhna table. Menu ka shape badalna aur ek read document. Ek key ki latest value key-value. Purani events dubara log.

Product ka naam baad mein aata hai. Kafka tab jab log chahiye. Redis tab jab key chahiye. Naam se shuru karoge to sawal dhoondhne lagenge. Shape pehle likho.
:::

:::qa
Ek order do stores mein kyun dikhta hai?
---
Kyunki sawal do hain. Row total update ke liye. Document items ek read ke liye. Dono prints ek hi id o1 hain. Source ek hona chahiye.

Bill table se bano. Screen document se chal sakti hai agar price thodi purani ho. Do sources do sach hain. Sync ho to event id lagao, varna do baar badlega.
:::

:::qa
Redis balance ka source kyun nahi?
---
Eviction copy hata deta hai. Balance ka hona zaroori hai. Session ka loss chal jaata hai, user dubara login karega. Isliye session Redis mein ho sakta hai, balance nahi.

Log bhi latest balance ka source nahi jab tak aap saari events na jodo. Woh jodna har request par mat chalao. Table source hai jahan update sahi rehna ho.
:::

:::qa
Doosra database day one par kyun nahi?
---
Backup, monitor, aur failure badhte hain. Jab tak pehla store sawal seedha kare, use rakho. Slow session ya hafta hafta ALTER signal hai.

JSON column table ke andar menu rakh sakta hai jab tak load alag na ho. Seedha cluster jump mat karo. Signal ke bina naya store fashion hai.
:::

:::qa
Eventual ka matlab kya hai?
---
Der se do reads mil jaate hain. Kabhi nahi yeh nahi. Kitni der, is chapter mein number nahi. Balance par strong chahiye. Menu stale chal sakta hai.

Cache lagane se table ki strong consistency har screen par nahi rehti. Screen ke hisaab se bolo. Poori app ko ek shabd mat do.
:::

:::qa
Yeh chapter kisi company ka architecture kyun nahi hai?
---
Chaar lines aur do prints hain. Koi server nahi. Comment concept-model hai. Database count invent nahi kiya.

Faisla phir bhi use ho sakta hai: job se shape, shape se naam. Myntra jaisa system alag data rakh sakta hai. Hum unka diagram nahi likh rahe.
:::

