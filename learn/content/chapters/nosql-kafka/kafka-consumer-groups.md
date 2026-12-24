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

Do machines billing ka kaam aapas mein baant sakti hain taaki ek message do baar process na ho, jabki analytics ko wahi events alag se padhne hote hain. Ek consumer group ke andar ek partition ek waqt par sirf ek member ko milta hai, isliye duplicate writes nahi hote. Doosra group apna alag offset rakhta hai aur shuru se padh sakta hai. Interviews mein group ID aur rebalance ke baare mein poocha jaata hai, aur asli kaam mein ek hi topic par `billing` aur `analytics` jaise alag group names chalte hain.

## Definition

Consumer group ek shared naam hai jise kai consumers mil kar ek topic padhne ke liye use karte hain. Group ke andar partitions members mein bat jaate hain taaki har partition ek waqt par sirf ek member padhe, jabki doosra group wahi topic apne khud ke offset se padhta hai. Jab koi member group chhodta hai ya naya judta hai, to rebalance bache hue members ke beech partitions dubara baant deta hai.

Chhote example se samjhein: `--group billing` partition `0` aur `1` ko do members mein baantta hai, jabki `--group analytics` dono partitions ko apne offset se dubara padhta hai.

## How it works

### Ek group, kaam banta hai

`kafka-console-consumer.sh --group billing` chalane se consumer us group mein jud jaata hai. Agar do members aur do partitions hon to har member ko ek partition milta hai: Member A partition 0 padhta hai aur Member B partition 1. Kyunki ek group ke andar ek partition share nahi hota, isliye dono ek hi message ko do baar process nahi karte. Group apna committed offset yaad rakhta hai, isliye agar koi member band ho kar dubara jude to woh shuru se nahi, balki usi committed offset se aage padhta hai.

`kafka-consumer-groups.sh --describe --group billing` dikhata hai ki kaun sa member kaun sa partition padh raha hai aur uska current offset aur lag kya hai. Lag batata hai ki consumer log ke end se kitna peeche hai—lag `0` ka matlab hai ki member bilkul end tak pahunch chuka hai.

### Doosra group dubara padhta hai

`analytics` ek alag group ID hai, isliye use `billing` ka offset nahi milta aur woh `--from-beginning` se ya apne saved offset se dono partitions padh sakta hai. Do groups ka matlab do alag kaam hain, ek hi kaam ke do workers nahi: billing payments likhta hai aur analytics reports banata hai, aur dono ko `created` event chahiye. Wahin ek hi group mein doosra member wahi partition nahi le sakta jo pehle se kisi aur ke paas hai.

### Rebalance

Jab koi member chhod kar jaata hai, to group partitions dubara baant deta hai—agar do partitions hon aur sirf ek member bache, to wahi dono partitions padhega. Is dauran thodi der ke liye reading ruk sakti hai, aur naya member aane par partitions phir bat jaate hain, isliye aapka kaam idempotent hona chahiye. Rebalance ke baad wahi message dubara aa sakta hai agar pichhla member commit se pehle crash ho gaya ho—yahi commit order agle chapter ka topic hai.

| | One group | Second group |
| --- | --- | --- |
| Kya hai | Partitions members mein bat-te hain | Apna offset, wahi topic |
| Syntax | `--group billing` | `--group analytics` |
| Kab use karo | Ek kaam ko scale karna | Doosra kaam, dubara padhna |
| Speed ya memory | Ek partition ek member | Poori log phir se |
| Common pitfall | Do members ek partition | Doosre group ko pehle ka offset maan lena |

Kaun sa chunein? Ek hi kaam ke workers ek group mein rakhein, aur kisi doosre kaam ke liye naya group banayein.

Apna group ID hamesha stable rakhein—`billing` ko roz `billing-2` mat banayein, warna offsets shuru se padhne padenge aur purane payments dubara process ho sakte hain. Naya group sirf tab banayein jab kaam alag ho, jaise `analytics`. Partitions se zyada members mat chalayein, kyunki do partitions par teesra member khali baithega aur phir bhi har rebalance mein shamil hoga. Dashboard par lag dekhte rahein: agar lag badh raha hai to koi member slow hai ya band ho gaya hai, aur agar lag `0` hai phir bhi business data late aa raha hai to dikkat producer ya clock mein ho sakti hai. `describe` ki line ko business total mat samjhein—offset `2` ka matlab hai do messages commit hue hain, balance `2` rupaye nahi hai, isliye paise ginne ke liye event ki value padhein. Cursor tabhi aage badhta hai jab aap commit karte hain, aur commit se pehle message dubara aa sakta hai.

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
