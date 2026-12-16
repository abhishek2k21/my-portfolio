---
title: "Cassandra wide column"
slug: cassandra
section: nosql-kafka
description: "Partition key machine choosti hai. Clustering columns us partition ke andar cells ko order karti hain. Join nahi hota. Koi Cassandra process nahi chal raha."
tags: ["cassandra", "partition-key", "wide-column"]
code: java
template: concept
---

## Why it matters

Document poora record ek saath laata hai. Table join se do shehar ki Asha ko jod leta hai. Cassandra mein wahi naam do partition keys par do rows hai, aur koi join unhe nahi milata. Query pehle likho, table baad mein, varna read time par jawab nahi banta. Interviewer partition key, clustering, aur ONE versus QUORUM maangta hai. Asli job mein user42 ka name aur city ek hi machine group par rehte hain, kyunki partition key wahi machine choosti hai.

## Definition

Cassandra ek wide-column store hai. English mein ise wide-column store kehte hain. Partition key woh column hai jo batati hai row kis machine par rahegi. Clustering columns usi partition ke andar cells ko order karti hain. Join nahi hota. Isliye table ek query ke liye banti hai, kai queries ke liye ek shared shape nahi.

Chhota example: partition `user42` par `name=Asha` aur `city=Pune` hain. Wahi naam `pune` aur `delhi` dono partition keys par ho to rows 2 hain. Kuch unhe nahi jodta.

## How it works

### Partition key machine choosti hai

Wide-column ka matlab hai ek partition key ke neeche kai cells. Cell ka naam aur value alag se likhe jaate hain. Khali cell store nahi hota. `user42` par sirf name aur city hain, isliye read wahi do cells laati hai. Partition key `user42` cluster ko batati hai yeh row kin machines par copy hogi. Same partition key ki saari cells unhi machines par rehti hain. Alag key alag machine group par ja sakti hai.

Clustering columns us partition ke andar order deti hain. `user42` ke cells name phir city is order mein aate hain, kyunki store ne wahi order rakha. Time clustering ho to events purane se naye, ya naye se purane, jaise aapne table banate waqt likha. Order read ke time sort se nahi aata. Woh likhte waqt fix hota hai. Isliye galat clustering baad mein poori table dubara likhwati hai.

Query ko partition key chahiye. Bina key ke har machine padhni padti hai. Is model mein woh scan nahi hai. `user42` seedha apni row deta hai. Hot partition tab banta hai jab ek key bahut badi ho, jaise ek desh ki saari events. Do cells chhoti row hai. Hazaar cells ek machine ko bhaari kar dete hain. Key itni broad mat banao.

### Join nahi, isliye ek query ek table

`pune` partition par Asha hai aur `delhi` partition par bhi Asha hai. Dono rows ka size 2 hai. Koi join unhe ek naam ki list mein nahi milata. Relational table `WHERE name = Asha` se dono shehar jod leti. Cassandra woh sawal tabhi seedha karti hai jab name partition key ho, ya aapne doosri table pehle se us query ke liye likhi ho. Ek query, ek table. Yeh rule isliye hai kyunki read time par join engine nahi baitha.

Document store ek JSON record laata hai, menu ki tarah. Relational table rows ko join karti hai aur balance ko transaction mein rakhti hai. Cassandra tab lo jab ek key se ordered cells chahiye, aur join nahi. Screen ka poora nested menu document mein seedha hai. Kai rows ka balance table mein seedha hai. User ki timeline, jahan partition user id ho aur clustering time ho, Cassandra ka sawal hai.

Delete cell ko turant nahi mitaata. Woh tombstone likhta hai, aur woh marker compaction tak rehta hai taaki baad ki read purani value wapas na le aaye.

Replication factor batata hai ek partition ki kitni copies cluster rakhta hai. Factor teen ka matlab teen machines woh partition rakhti hain, isliye ek machine down ho to data ab bhi wahan hai.

Consistency `ONE` ek replica ke jawab par laut aata hai, isliye read tez hai aur stale ho sakti hai. `QUORUM` replicas ki majority ka wait karta hai, isliye jawab naya hota hai aur wait lamba hota hai.

| | Cassandra | Document store | Relational table |
| --- | --- | --- | --- |
| Kya hai | Wide-column, partition key machine choosti hai | Poora JSON record | Rows aur joins |
| Syntax | partition `user42`, cells name aur city | embed menu andar | `WHERE name = Asha` |
| Kab use karo | Ek key, ordered cells, koi join nahi | Ek screen, ek read | Balance aur kai rows |
| Speed ya memory | Key se seedha, wide partition bhaari | Poora document uth-ta hai | Join read par kaam karta hai |
| Common pitfall | Do keys ki Asha judti nahi | Shared balance | Har query ke liye naya column |

Kaun sa chunoon? Query ek partition key se ordered cells maange aur join na maange, to Cassandra. Poora menu ek read mein chahiye to document. Kai rows ka balance chahiye to relational table.

Table query se pehle likho. "Asha naam ki saari rows" chahiye aur partition key city hai, to woh sawal do rows dega aur unhe nahi jodega. Doosri table banao jiski partition key name ho, agar woh doosri query roz ki hai. Dono tables ko app likhe. Database join nahi karegi.

Comment `concept-model` hai. Java map hai. Koi Cassandra process nahi chal raha. Compaction, factor, aur quorum yahan numbers print nahi karte. Woh do-do sentences ka rule hain.

## Example

Partition `user42` ke do cells hain. Pehli line name hai ya city, guess karo.

```java WideRowDemo.java run
public class WideRowDemo {
    public static void main(String[] args) {
        // concept-model: partition user42 holds name and city. No Cassandra process.
        java.util.Map<String, String> user42 = new java.util.LinkedHashMap<>();
        user42.put("name", "Asha");
        user42.put("city", "Pune");
        System.out.println("name=" + user42.get("name"));
        System.out.println("city=" + user42.get("city"));
    }
}
```

Pehli line `Asha` hai ya `Pune`? Guess karo.
**Expected output**

```output
name=Asha
city=Pune
```

Partition key `user42` hai. Clustering order name phir city hai, isi map ke insert order se. Dono cells usi partition par hain, isliye ek hi machine group unhe rakhega. Khali cell print nahi hua. Koi Cassandra process nahi chala.

Wahi naam do shehron mein hai. Print 1 hoga ya 2, guess karo.

```java NoJoinDemo.java run
public class NoJoinDemo {
    public static void main(String[] args) {
        // concept-model: the same name under two partition keys is two rows. Nothing joins them.
        java.util.Map<String, String> byCity = new java.util.LinkedHashMap<>();
        byCity.put("pune", "Asha");
        byCity.put("delhi", "Asha");
        System.out.println(byCity.size());
    }
}
```

Size 1 hai kyunki naam same hai, ya 2 hai kyunki keys alag hain? Guess karo.
**Expected output**

```output
2
```

`pune` aur `delhi` do partition keys hain. Dono par naam Asha hai. Size 2 hai. Koi join un do rows ko ek list mein nahi milata. Name se saari Asha chahiye to name ko partition key banao, ya doosri table likho. Yeh map woh join nahi karta.

Khud try karo. Teesri key `mumbai` par bhi Asha daal do. Size kya hogi, aur koi line un teeno ko name se nahi jodegi?

:::answer
Size 3 hogi. Teen partition keys teen rows hain, chahe naam same ho. Cassandra unhe join nahi karegi. Name wali query ke liye alag table chahiye jiski partition key name ho. Is program mein woh doosri table nahi hai.
:::

## Common mistakes

- Query ke bina table likh dena, phir read time par join dhoondhna. Join hai hi nahi.
- City ko partition key bana kar naam se saari Asha maangna. Do rows alag rehti hain.
- Partition ko itna broad banana ki ek desh ki saari events ek machine par aa jaayein.
- Delete ko turant gayab samajhna. Tombstone compaction tak rehta hai.
- `ONE` ko hamesha naya jawab maan lena. Ek replica stale ho sakta hai. `QUORUM` majority ka wait karta hai.

## Summary

- **Partition key.** `user42` machine group choosti hai. Name aur city usi partition par hain.
- **Clustering.** Cells us partition ke andar likhe hue order mein aate hain, read time sort se nahi.
- **No join.** `pune` aur `delhi` par Asha do rows hain. Size 2 hai. Kuch unhe nahi jodta.
- **Ek query.** Table us ek sawal ke liye banti hai. Doosri query doosri table maangti hai.
- **Copies.** Replication factor copies ginta hai. `ONE` tez aur stale ho sakta hai. `QUORUM` majority ka wait karta hai.

Agla chapter RabbitMQ hai, jahan exchange queue tak route karta hai aur message ek consumer ke ack par hat-ta hai.

## Practice

1. Partition `user42` par name aur city kya hain?

:::answer
`name=Asha` aur `city=Pune`. Dono cells ek partition key par hain, isliye ek machine group unhe rakhta hai. Clustering order name phir city hai. Koi Cassandra process nahi chala.
:::

2. `pune` aur `delhi` dono par Asha ho to print kya hai, aur join kyun nahi hota?

:::answer
Print 2 hai. Do partition keys do rows hain, chahe naam same ho. Cassandra un rows ko join nahi karti. Name se saari Asha chahiye to name partition key wali alag table likho.
:::

## Interview Q&A

:::qa
Partition key aur clustering column mein farak kya hai?
---
Partition key batati hai row kis machine par rahegi. `user42` ki name aur city usi group par hain. Clustering columns us partition ke andar cells ka order fix karti hain. Order read time par sort se nahi aata. Galat clustering baad mein table dubara likhwati hai. Bina partition key ke query har machine padhti hai.
:::

:::qa
Cassandra join kyun nahi karti?
---
Read time par join engine nahi baitha. `pune` aur `delhi` par Asha do alag rows hain, size 2, aur koi unhe nahi jodta. Table ek query ke liye likhi jaati hai. Name se saari Asha chahiye to name ko partition key banao, ya doosri table rakho. Relational table woh join read par kar leti hai.
:::

:::qa
Tombstone aur replication factor kya hain?
---
Tombstone delete ka marker hai. Woh cell ko turant nahi mitaata, compaction tak rehta hai, taaki purani value wapas na aaye. Replication factor ek partition ki copies ginta hai. Factor teen ka matlab teen machines woh data rakhti hain, isliye ek machine down ho to copy ab bhi hai.
:::

:::qa
ONE aur QUORUM mein farak kya hai?
---
ONE ek replica ke jawab par laut aata hai. Read tez hai aur stale ho sakti hai. QUORUM replicas ki majority ka wait karta hai. Jawab naya hota hai aur wait lamba hota hai. Is chapter ka program woh wait print nahi karta. Yeh do sentences ka rule hai, cluster nahi.
:::
