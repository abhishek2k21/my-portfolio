---
title: "Consumer group"
slug: kafka-consumer-groups
section: nosql-kafka
description: "Ek group partitions baantta hai. Doosra group wahi topic dubara padhta hai. Rebalance bacha hua member ko tukda de deta hai."
tags: ["kafka", "consumer-group", "rebalance"]
code: none
template: concept
---

## Why it matters

Do machines billing ka kaam baant sakti hain, lekin analytics ko wahi events phir se chahiye. Ek group ke andar ek partition ek hi member ko milta hai, taaki do machines ek message do baar na likhein. Doosra group apna offset rakhta hai aur shuru se padh sakta hai. Interviewer group id aur rebalance maangta hai. Asli job mein `billing` aur `analytics` do group names hain, ek topic par.

## Definition

Consumer group ek naam hai jise kai consumers share karte hain. Group ke andar partitions members mein bat-te hain. Ek partition ek waqt par ek member padhta hai. Doosra group wahi topic apne offset se padhta hai. English mein is naam ko consumer group kehte hain. Rebalance tab hota hai jab member chhoot jaata hai aur bache hue member ko uska partition milta hai.

Chhota example: `--group billing` partition 0 aur 1 ko do members mein baantta hai. `--group analytics` dono partitions phir padhta hai.

## How it works

### Ek group, kaam banta hai

`kafka-console-consumer.sh --group billing` is group ka member ban jaata hai. Do members aur do partitions hon to har member ek partition leta hai. Member A partition 0 padhta hai. Member B partition 1 padhta hai. Dono ek hi message nahi likhte, kyunki partition share nahi hota. Group apna committed offset rakhta hai. Member band hokar phir jude to woh offset se aage padhta hai, shuru se nahi, jab tak aap shuru na maango.

`kafka-consumer-groups.sh --describe --group billing` dikhata hai kaun sa member kaun sa partition padh raha hai aur current offset kya hai. Lag ka matlab hai log ka end aur member ka offset kitna door hai. Lag 0 ka matlab member end par hai.

### Doosra group dubara padhta hai

`analytics` alag group id hai. Use billing ka offset nahi milta. Woh `--from-beginning` se ya apne offset se dono partitions padh sakta hai. Do groups ka matlab do kaam hain, do workers nahi. Billing paise likhta hai. Analytics report banati hai. Dono ko `created` chahiye. Ek group mein doosra member wahi partition nahi leta.

### Rebalance

Ek member chhoot jaaye to group partitions phir se baantta hai. Do partitions aur ek bacha hua member ho to woh member dono padhta hai. Is dauran thodi der ke liye padhna ruk sakta hai. Naya member aaye to partitions phir bat-te hain. Isliye kaam idempotent rakho. Rebalance ke baad wahi message phir aa sakta hai agar commit se pehle member gira ho. Commit agle chapter ka sawal hai.

| | One group | Second group |
| --- | --- | --- |
| Kya hai | Partitions members mein bat-te hain | Apna offset, wahi topic |
| Syntax | `--group billing` | `--group analytics` |
| Kab use karo | Ek kaam ko scale karna | Doosra kaam, dubara padhna |
| Speed ya memory | Ek partition ek member | Poori log phir se |
| Common pitfall | Do members ek partition | Doosre group ko pehle ka offset maan lena |

Kaun sa chunoon? Ek kaam ke workers ek group mein. Doosra kaam naya group.

Group id stable rakho. `billing` ko roz `billing-2` mat banao, warna offset shuru se padhna padega aur purane payments phir se likh sakte hain. Naya group jaan boojh kar tab banao jab doosra kaam ho, jaise analytics. Members ki ginti partitions se zyada mat rakho. Teesra member do partitions par kaam nahi paata. Woh khali baithta hai aur phir bhi rebalance mein shamil hota hai. Lag ko dashboard par rakho. Lag badhta rahe to member slow hai ya band hai. Lag 0 aur phir bhi business late ho to problem consumer mein nahi, producer ya clock mein ho sakti hai. Describe ki line ko business total mat samjho. Woh offset hai, rupee nahi. Offset 2 ka matlab do messages commit ho chuke, balance 2 nahi. Report ke liye analytics group ka apna consumer lagao, billing ke offset se rupee mat gino. Offset ek cursor hai. Woh amount nahi hai. Cursor aage badhta hai jab commit hota hai. Commit se pehle cursor wahi rehta hai, isliye message phir aa sakta hai. Agle chapter mein yahi commit ka order hai. Group us cursor ko apne naam se rakhta hai.

## Example

Pehle socho: analytics billing ka offset use karega ya nahi.

```sh
kafka-console-consumer.sh --bootstrap-server localhost:9092 --topic orders --group billing
kafka-console-consumer.sh --bootstrap-server localhost:9092 --topic orders --group analytics --from-beginning
kafka-consumer-groups.sh --bootstrap-server localhost:9092 --describe --group billing
```

Sample describe, jab ek member dono partitions le chuka ho:

```output
GROUP    TOPIC   PARTITION  CURRENT-OFFSET  LAG  CONSUMER-ID
billing  orders  0          2               0    member-a
billing  orders  1          1               0    member-a
```

Java mein `subscribe` group join karta hai.

```java
consumer.subscribe(List.of("orders"));
```

`group.id=billing` properties mein hota hai. `subscribe` partitions group se leta hai. Aap khud assign tab karte ho jab aap rebalance nahi chahte. Console consumer `subscribe` wala raasta hai.

Describe mein partition 0 offset 2 par hai aur lag 0 hai. Partition 1 offset 1 par hai. Dono `member-a` ke paas hain, kyunki doosra member chhoot chuka hai. Analytics is table mein nahi hai. Uska apna describe hoga.

Khud try karo. Billing ke do members hain aur partitions bhi do. Kya dono members partition 0 padhte hain?

:::answer
Nahi. Ek group mein ek partition ek member ka hota hai. Member A partition 0 leta hai aur member B partition 1. Dono ek hi message nahi likhte. Analytics ko wahi messages chahiye hon to woh alag group hai.
:::

## Common mistakes

- Do groups ko ek hi kaam ka do worker samajhna.
- Sochna ki analytics billing ka offset inherit karta hai.
- Rebalance ke baad duplicate se heran hona, jab commit se pehle member gira ho.
- Ek partition ko do members ko de dena.
- `assign` aur `subscribe` ko ek hi cheez samajhna.

## Summary

- **Group.** `--group billing` partitions ko members mein baantta hai.
- **Ek partition.** Ek waqt par ek member use padhta hai.
- **Doosra group.** `analytics` apna offset rakhta hai aur log dubara padhta hai.
- **Describe.** Current offset aur lag dikhta hai.
- **Rebalance.** Bacha hua member chhuta hua partition le leta hai.

Agla chapter Delivery teen tarah hai, jahan commit pehle ho to message kho sakta hai aur process pehle ho to message dohra sakta hai.

## Practice

1. Describe mein dono partitions `member-a` par kyun hain?

:::answer
Doosra member group mein nahi hai. Rebalance ne partition 0 aur 1 bache hue member ko de diye. Lag 0 ka matlab woh end par hai. Analytics is group ki table mein nahi aata.
:::

2. Billing aur analytics ek group kyun nahi hain?

:::answer
Ek group kaam baantta hai. Analytics ko wahi events shuru se chahiye, billing ke offset se nahi. Alag group id alag offset rakhti hai. Ek group mein analytics billing ka tukda chheen leti.
:::

## Interview Q&A

:::qa
Consumer group kya baantta hai?
---
Partitions. Ek group ke andar ek partition ek member padhta hai. Do members aur do partitions hon to har member ek leta hai. Dono ek hi message nahi likhte. Group committed offset rakhta hai.
:::

:::qa
Doosra group pehle wale se alag kyun hai?
---
group.id alag hai to offset alag hai. analytics billing ka offset nahi padhta. Woh topic dubara padh sakta hai, --from-beginning se ya apne offset se. Do groups do kaam hain. Ek group ke do members ek kaam ke workers hain.
:::

:::qa
Rebalance kab hota hai?
---
Jab member chhoot jaata hai ya naya member aata hai. Bacha hua member chhute hue partitions le leta hai. Thodi der padhna ruk sakta hai. Commit se pehle girne par wahi message phir aa sakta hai. Isliye kaam doosri baar safe hona chahiye.
:::

:::qa
subscribe aur assign mein farak kya hai?
---
subscribe group join karta hai aur rebalance partitions deta hai. assign aap khud partition chunte ho aur group ka rebalance nahi chalta. Console consumer subscribe wala raasta hai. group.id usi subscribe ke saath lagta hai.
:::
