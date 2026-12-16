---
title: "Store kaise chunen"
slug: choosing-a-store
section: nosql-kafka
description: "Balance table mein, badalta menu document mein, session ek key mein, aur events log mein. Koi database process nahi chal raha."
tags: ["nosql", "sql", "redis", "kafka"]
code: java
template: concept
---

## Why it matters

Product ka naam pehle bol doge to sawal baad mein dhoondhna padega. Balance galat ho jaaye to bill galat hai. Menu ka shape har hafte badle to table ki migration dukhti hai. Session har request par table se aaye to woh read slow ho jaati hai. Interviewer job pehle maangta hai, naam baad mein. Asli job mein ek order row bhi hai aur document bhi, par source ek rehta hai aur bill copy se nahi banta.

## Definition

Store choose karne ka sawal yeh hai ki data par kya karna hai. English mein ise choosing a store kehte hain. Balance sahi rehna chahiye jab kai updates hon, to table. Menu ka shape badle aur ek screen ek read chahe, to document. Sirf ek key se latest value, to key-value. Purani events dubara padhni hon, to log.

Chhota example: `o1` Asha total 180 ek row hai. Wahi id document mein `items=idli` hai. Dono prints ek order ki hain, do sawal hain.

## How it works

### Job pehle, naam baad mein

Chaar jobs chaar stores se judti hain. Jo balance sahi rehna chahiye, woh relational table mein jaata hai, kyunki transaction aur constraints hain. Jis menu ka shape badalta hai, woh document store mein jaata hai, kyunki fields har document par same nahi. Session ek key se key-value mein jaata hai, kyunki andar ki query nahi chahiye. Order events kai readers ko dena log hai, kyunki woh dubara padhenge. Koi port nahi khulta.

Naye project par chaaron ko day one par mat kholna. Sabse bada sawal pehle. Balance hi business ho to table se shuru karo. Session baad mein key-value ho sakta hai jab load aaye. Chaar databases chaar failures hain. Doosra store tab jodo jab pehla sawal mehnga kare. Fashion se nahi.

Har store ka ek bura sawal yaad rakho. Table par bahut flexible nested menu document mein seedha baithta hai. Document par shared balance baar baar update hona lost update ka risk hai. Key-value par price range har value padhti hai. Log par sirf latest session dhoondhna offset se chalna hai, seedha key nahi. Graph is chaar jobs mein nahi hai. Roz ka catalog aksar graph nahi maangta. Do ya teen hop, jaise kaun si cheezein aksar saath kharidi gayin, tab graph ya careful SQL. Ek hop foreign key hai.

### Ek order, do sawal, ek source

Row mein total 180 hai, items nahi. Document mein items idli hai, balance ka constraint nahi. Row tab chuno jab join aur balance update ho. Document tab chuno jab ek read poora menu de. Data ek hai, sawal do hain. Ek copy doosri se ban sakti hai, par source ek honi chahiye. Do sources do sach banate hain.

Sync do stores ke beech event se ho sakta hai. Table update, phir log par event, phir document update. Yeh at least once ho sakta hai, isliye document update idempotent honi chahiye. Bina id ke doosri event menu ko do baar badal degi. Jab sync likho, `pay-9` jaisi id use karo. Is program mein sync ka code nahi hai. Sirf do shapes hain.

Balance ka source table hai. Menu screen document se padh sakti hai agar thodi purani price chal jaaye. Bill banate waqt table se padho, document se nahi, warna galat total. Yeh denormalize ka trade hai. Screen ke neeche likh sakte ho ki price kuch second purani ho sakti hai. Bill par woh line mat likho.

Session ka source key-value ho sakta hai kyunki loss bardasht hai. User dubara login karega. Balance ka source key-value nahi, kyunki eviction cache mein data loss hai. Log history ka source hai, latest balance ka nahi, jab tak aap saari events dubara na jodo. Woh jodna har request par mat chalao.

### Doosra store signal maangta hai

Pehla store jab tak sawal seedha kare, use rakho. Session har request par table se aaye aur slow ho, tab key-value. Menu ki nayi field har hafte table badalne ko kahe, tab document lo. Order events kai services ko chahiye aur table poll ho, tab log. Signal ke bina doosra store resume ke liye hai. Tool ka naam signal ke baad bolo.

Doosra store backup, monitor, aur on-call badhata hai. Chhoti team ke liye ek table kai stores se zyada door tak chal sakta hai. JSON column table ke andar menu rakh sakta hai jab tak load alag na ho. Yeh beech ka rasta hai. Seedha cluster mat jump karo.

Consistency ka matlab yahan yeh hai ki do reads ek jaise hon ya nahi. Balance par strong chahiye. Menu par stale chal sakta hai. Cache lagane se har screen strong nahi rehti. Cache stale laata hai. Screen ke hisaab se bolo. Poori app ko strong ya poori app ko eventual mat kehdo. Eventual ka matlab der se mil jaayega. Kabhi nahi yeh nahi. Kitni der, yahan number nahi.

Table ki transaction kai rows ko ek saath sahi rakhti hai. Document ka ek document atomic ho sakta hai. Kai documents kai engines mein ek transaction nahi hote. Balance jo kai rows chhue, table. Menu jo ek document ho, document. Kai documents ka balance ek transaction maange to aap table ki taraf jaa rahe ho.

Log product se shuru karte hain. Ulta karo. Sawal events dubara padhna hai, shape log hai, product Kafka ho sakta hai ya koi aur log. Redis tab jab key-value chahiye. Mongo tab jab document chahiye. Postgres tab jab table chahiye. Naam badal sakta hai. Shape sawal se judi rehti hai. Version aur license is chapter mein nahi hain. Programs un products ko import nahi karte. Comment `concept-model` hai. Koi database process nahi chal raha.

| | Table | Document | Key-value | Log |
| --- | --- | --- | --- | --- |
| Kya hai | Rows, joins, transaction | Flexible fields, ek read | Ek key, latest value | Append-only events |
| Syntax | `total=180` wali row | `items=idli` | session ek key | fan out order events |
| Kab use karo | Balance sahi rehna ho | Menu ka shape badle | Loss chale, jaise login | Kai readers dubara padhen |
| Speed ya memory | Kai rows ek saath | Poora document uth-ta hai | Badi value har get par | History tab tak jab retention ho |
| Common pitfall | Har hafte naya column | Shared balance lost update | Price ki range | Latest value offset se |

Kaun sa chunoon? Balance table. Badalta menu document, ya pehle JSON column. Session key-value. Events log. Doosra store tab jab pehla dukhe.

## Example

Chaar jobs chaar lines hain. Session key-value hai ya log, guess karo.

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

Teesri line key-value hai ya table? Guess karo.
**Expected output**

```output
job=balances that must stay correct -> relational tables
job=menu whose shape changes -> document store
job=session lookup by one key -> key-value
job=fan out order events -> log
```

Balance table hai. Badalta menu document hai. Session ek key hai. Events log hain. Koi cluster nahi chala. Product ka naam in lines mein nahi hai. Shape hai.

Ek order do tarah se print hota hai. Row mein items hain ya total, guess karo.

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

Document line total 180 hai ya items idli? Guess karo.
**Expected output**

```output
row orders id=o1 user=Asha total=180
document id=o1 user=Asha items=idli
choose row when you join and update a balance
choose document when one read should return the whole menu
```

Dono ki id `o1` hai. Row total rakhti hai, balance update ke liye. Document items rakhta hai, ek read ke liye. Bill row se bano. Screen document se chal sakti hai agar price thodi purani ho. Do sources mat kholo.

Khud try karo. Balance Redis mein rakh do, kyunki session wahan chal gaya. Eviction par kya hota hai?

:::answer
Eviction balance mita sakti hai. Session ka loss chal jaata hai, user dubara login karega. Paisa ka source table hai. Log bhi latest balance nahi hai jab tak saari events na jodo. Woh jod har request par mat chalao.
:::

## Common mistakes

- Product ke naam se shuru karna, phir sawal dhoondhna. Shape pehle likho.
- Day one par chaar databases khol dena. Pehla store jab tak seedha kare, use rakho.
- Bill ko document se padhna jab price thodi purani ho sakti hai. Bill source se banta hai.
- Balance ko key-value mein rakhna. Eviction copy hata deti hai.
- Do stores ke sync ko bina id ke chhod dena. Doosri event menu do baar badal deti hai.

## Summary

- **Job.** Balance table, badalta menu document, session key-value, aur events log.
- **Source.** Ek order do prints ho sakta hai. Bill table se banta hai. Screen copy padh sakti hai.
- **Bura sawal.** Shared balance document par, range key-value par, aur latest session log par seedha nahi.
- **Signal.** Doosra store tab aata hai jab pehla slow ho, migration dukhe, ya poll ho.
- **Eventual.** Der se milta hai, kabhi nahi yeh nahi. Balance strong chahiye. Menu stale chal sakta hai.

Agla chapter Cassandra hai, jahan partition key machine choosti hai aur table ek query ke liye banti hai.

## Practice

1. Balance kis store mein rakhoge, aur session kahan chal sakta hai?

:::answer
Balance relational table mein, kyunki updates sahi rehni chahiye. Session key-value mein chal sakta hai, kyunki loss par user dubara login karega. Redis eviction balance ke liye loss hai. Document par shared balance lost update ka risk hai.
:::

2. Ek order row aur document dono kyun ho sakta hai?

:::answer
Sawaal do hain. Balance update row hai. Poora menu ek read document hai. Id `o1` dono par hai. Source ek rakho. Bill document se mat padho. Screen purani price dikha sakti hai. Do sources do sach hain.
:::

## Interview Q&A

:::qa
Store choose karne ka pehla sawal kya hai?
---
Data par kya karna hai. Balance sahi rakhna table. Menu ka shape badalna aur ek read document. Ek key ki latest value key-value. Purani events dubara log. Product ka naam baad mein aata hai. Kafka tab jab log chahiye. Redis tab jab key chahiye. Naam se shuru karoge to sawal dhoondhne lagenge. Shape pehle likho.
:::

:::qa
Ek order do stores mein kyun dikhta hai?
---
Kyunki sawal do hain. Row total update ke liye. Document items ek read ke liye. Dono prints ek hi id `o1` hain. Source ek hona chahiye. Bill table se bano. Screen document se chal sakti hai agar price thodi purani ho. Sync ho to event id lagao, varna do baar badlega.
:::

:::qa
Key-value balance ka source kyun nahi?
---
Eviction copy hata deta hai. Balance ka hona zaroori hai. Session ka loss chal jaata hai, user dubara login karega. Isliye session key-value mein ho sakta hai, balance nahi. Log bhi latest balance ka source nahi jab tak aap saari events na jodo. Woh jodna har request par mat chalao. Table source hai jahan update sahi rehna ho.
:::

:::qa
Eventual ka matlab kya hai?
---
Der se do reads mil jaate hain. Kabhi nahi yeh nahi. Kitni der, is chapter mein number nahi. Balance par strong chahiye. Menu stale chal sakta hai. Cache lagane se table ki strong consistency har screen par nahi rehti. Screen ke hisaab se bolo. Poori app ko ek shabd mat do.
:::
