---
title: "Partition aur offset"
slug: kafka-partitions
section: nosql-kafka
description: "Har partition ka offset 0 se shuru hota hai. Same key same partition par rehti hai. Kafka ka partitioner String.hashCode nahi hai."
tags: ["kafka", "partition", "key", "offset"]
code: none
template: concept
---

## Why it matters

Ek topic kai machines par chal sake, isliye use kai ordered hisson mein baanta jaata hai. Jab do hisse hon to sirf "offset 0" bolna adhoora hai, kyunki har hisse ka apna offset 0 hota hai. Agar ek hi order ke events alag-alag hisson mein chale jaayein to order toot jaata hai. Interviews mein key aur partition ke baare mein poocha jaata hai, aur asli kaam mein order ID ko key banaya jaata hai taaki `created` hamesha `paid` se pehle usi partition mein rahe.

## Definition

Partition ek topic ka ordered hissa hai, aur har partition ka apna offset `0` se shuru hota hai. Key record par lagaya gaya woh naam hai jisse producer partition chunta hai taaki ek hi key ke saare records ek hi partition par rahein. Kafka ka default partitioner key ke bytes ko hash karta hai (Java ke `String.hashCode` se nahi) aur wahi key hamesha usi partition par jaati hai.

Chhote example se samjhein: `order-12:created` aur `order-12:paid` ek hi partition par rehte hain, jabki `order-9:created` doosre par ja sakta hai.

## How it works

### Do tukde, do offsets

`--partitions 2` topic ko do alag ordered lists deta hai: partition 0 ka pehla message offset `0` hota hai, aur partition 1 ka pehla message bhi offset `0` hota hai. Isliye kisi message ka poora address partition number aur offset dono se banta hai—sirf offset batane se galat list khul sakti hai.

Ek partition ke andar order bilkul pakka hota hai—jo pehle likha gaya woh pehle padha jaata hai—lekin do partitions ke beech order ki koi guarantee nahi hoti. Agar `order-12` ka `paid` aur `order-9` ka `created` alag partitions par hon, to aap unka global time compare nahi kar sakte.

### Key partition chunti hai

Console producer `--property parse.key=true` aur `key.separator=:` se key aur value alag karta hai, jaise `order-12:created` mein key `order-12` hai aur value `created`. Java mein `new ProducerRecord<>("orders", "order-12", "created")` wahi kaam karta hai, jahan doosra argument key hai.

Default partitioner key ke bytes ka murmur2 hash le kar partition count se mod karta hai, jo Java ke `String.hashCode` se alag number de sakta hai. Isliye `Math.abs(key.hashCode()) % 2` ko broker ka niyam mat maanein; asli rule yeh hai ki jab tak partition count na badle, same key hamesha same partition par jayegi. Count badalne par purani keys naye partitions par shift ho sakti hain.

Bina key ke producer batches ko alag-alag partitions par baant deta hai, jisse `created` aur `paid` alag partitions par ja sakte hain aur `paid` pehle dikh sakta hai. Isliye jin events ka sequence zaroori ho un par hamesha key lagayein.

| | With a key | Without a key |
| --- | --- | --- |
| Kya hai | Key partition chunti hai | Producer batch baantta hai |
| Syntax | `ProducerRecord(topic, key, value)` | `ProducerRecord(topic, value)` |
| Kab use karo | Ek order ke events ka order | Order matter na kare |
| Speed ya memory | Ek partition par likhai | Kai partitions par failaav |
| Common pitfall | `hashCode` ko broker samajhna | created aur paid alag tukde |

Kaun sa chunein? Order ID ko key banayein taaki us order ke saare events ek hi partition par rahein.

Partition count shuru mein hi soch kar rakhein—chhote order topic ke liye 2 se 20 tak kaafi hote hain, aur count badalne se purani keys hil sakti hain isliye yeh roz karne wala kaam nahi hai. Agle chapter mein consumer group in partitions ko readers mein baantega, jabki yahan producer routing tay karta hai. Key hamesha stable rakhein: user ka naam badal sakta hai isliye use key na banayein, jabki order ID nahi badalti; `null` key sirf independent messages jaise alag-alag emails ke liye theek hai. Sample mein replication factor `1` hai taaki ek machine par chale, jabki production mein `3` rakha jaata hai taaki ek disk kharab hone par bhi copy bachi rahe—factor order nahi badalta. Dhyan rahe ki ek hi key par bhi agar kai threads bina lock ke `send` chalayein to woh khud order bigaad sakte hain, isliye sequence wale sends ek hi thread se rakhein taaki `created` hamesha `paid` se pehle aaye aur downstream readers ko sahi order mile.

## Example

Pehle socho: `order-12` ke do events ek partition par honge ya do par.

```sh
kafka-topics.sh --bootstrap-server localhost:9092 --create --topic orders --partitions 2 --replication-factor 1
kafka-console-producer.sh --bootstrap-server localhost:9092 --topic orders --property parse.key=true --property key.separator=:
```

Lines:

```output
order-12:created
order-12:paid
order-9:created
```

Java:

```java
producer.send(new ProducerRecord<>("orders", "order-12", "created"));
producer.send(new ProducerRecord<>("orders", "order-12", "paid"));
producer.send(new ProducerRecord<>("orders", "order-9", "created"));
```

Sample jab aap partition 0 padhte ho aur key `order-12` usi par giri ho:

```output
created
paid
```

`order-12` ki dono values usi partition par hain, pehle created, phir paid. `order-9` doosri list par ho sakta hai. Us list ka offset bhi 0 se shuru hota hai. `hashCode % 2` se number mat nikaalo. Broker ka partitioner bytes se chunta hai, aur same key same number deti hai.

Khud try karo. Key hata kar `created` aur `paid` bhejo. Order ka wada kya bachta hai?

:::answer
Partition ke andar ka order bachta hai, lekin dono messages ek hi partition par hon yeh wada nahi bachta. Bina key ke woh alag tukdon par ja sakte hain, aur paid pehle dikh sakta hai. Key lagao.
:::

## Common mistakes

- Sirf offset bolna jab do partitions hon. Address mein partition number bhi hai.
- `String.hashCode` ko Kafka ka partitioner kehna.
- Partition count badal kar purani keys ka tukda same maan lena.
- Bina key ke order ke events bhejna.
- Do partitions ke beech ek global order ki ummeed rakhna.

## Summary

- **Do lists.** Har partition ka offset 0 se shuru hota hai.
- **Address.** Partition number aur offset dono chahiye.
- **Key.** `ProducerRecord` ki key same partition chunti hai.
- **Partitioner.** Kafka bytes se chunta hai. `hashCode` wahi number nahi hai.
- **Order.** Ek order ki `created` aur `paid` usi list mein rehti hain.

Agla chapter Consumer group hai, jahan kai readers partitions baantte hain aur doosra group wahi log dubara padhta hai.

## Practice

1. `order-12:created` aur `order-12:paid` alag partitions par kyun nahi jaate?

:::answer
Dono ki key order-12 hai. Default partitioner usi key ko usi partition par bhejta hai, jab tak partition count na badle. List ke andar created pehle hai aur paid baad mein. order-9 ki key alag hai, isliye woh doosre partition par ja sakta hai.
:::

2. `Math.abs(key.hashCode()) % 2` broker ka rule kyun nahi hai?

:::answer
Java hashCode aur Kafka ka murmur2 alag numbers de sakte hain. Broker key ke bytes se partition chunta hai. Same key same partition deti hai. hashCode se nikalne wala number us wade ko tod sakta hai.
:::

## Interview Q&A

:::qa
Partition aur offset ka address kya hai?
---
Har partition ki apni list hai aur uska offset 0 se shuru hota hai. Do partitions ke do offset 0 alag messages hain. Address partition number aur offset dono se banta hai. Sirf offset bolna galat list khol sakta hai.
:::

:::qa
Key partition kaise chunti hai?
---
ProducerRecord ka key argument bytes ban kar default partitioner mein jaata hai. Woh partition count se ek number nikalta hai. Same key same number deti hai jab tak count na badle. Yeh String.hashCode nahi hai. Count badloge to purani keys naye tukde par ja sakti hain.
:::

:::qa
Bina key ke kya hota hai?
---
Producer batches ko partitions par baant sakta hai. created aur paid alag lists mein ja sakte hain. Tab paid pehle dikh sakta hai. Jis order ka sequence chahiye, uski id key honi chahiye.
:::

:::qa
Do partitions ke beech order kyun nahi hai?
---
Har partition ke andar likhne ka order padhne ka order hai. Do lists ke beech broker ek global time ka wada nahi karta. order-12 aur order-9 alag partitions par hon to unke events ko ek line mein mat maan lo.
:::
