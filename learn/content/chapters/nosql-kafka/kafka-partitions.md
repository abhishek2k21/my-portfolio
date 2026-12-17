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

Ek topic kai machines par likh sake, isliye uske kai ordered tukde hote hain. Sirf offset 0 kehna adhoora hai jab do tukde hon, kyunki dono ka 0 alag message hai. Order tab toot-ta hai jab ek order ki events alag tukdon par chale jaayein. Interviewer key aur partition maangta hai. Asli job mein order id ek hi partition chunti hai, taaki created hamesha paid se pehle usi list mein rahe.

## Definition

Partition topic ka ek ordered tukda hai. Har partition ka apna offset hota hai, 0 se shuru. Key record ka naam hai jisse producer partition chunta hai. Same key same partition par rehti hai. English mein tukde ko partition aur position ko offset kehte hain. Kafka ka default partitioner `String.hashCode` nahi hai. Woh key ke bytes se partition chunta hai, aur wahi key wahi partition deti hai.

Chhota example: `order-12:created` aur `order-12:paid` ek hi partition par hain. `order-9:created` doosre par ho sakta hai.

## How it works

### Do tukde, do offsets

`--partitions 2` topic ko do ordered lists deta hai. Partition 0 ka pehla message offset 0 hai. Partition 1 ka pehla message bhi offset 0 hai. Address partition number aur offset dono se banta hai. Sirf offset bolna galat list khol sakta hai.

Har partition ke andar order pakka hai. Partition 0 mein jo pehle likha, woh pehle padha jaata hai. Do partitions ke beech order ka wada nahi hai. `order-12` ka `paid` aur `order-9` ka `created` alag lists mein hon to aap unhe ek global time nahi maan sakte.

### Key partition chunti hai

Console producer `--property parse.key=true` aur `key.separator=:` se key aur value alag karta hai. Line `order-12:created` ki key `order-12` hai aur value `created` hai. Java mein `new ProducerRecord<>("orders", "order-12", "created")` wahi kaam hai. Doosra argument key hai.

Default partitioner key ke bytes ka hash leta hai aur partition count se mod karta hai. Yeh `String.hashCode` nahi hai. Java ka `hashCode` aur Kafka ka murmur2 alag numbers de sakte hain. Isliye `Math.abs(key.hashCode()) % 2` ko broker ka rule mat kaho. Rule yeh hai: same key, same partition, jab tak partition count na badle. Count badloge to purani keys naye tukde par ja sakti hain.

Bina key ke producer round-robin jaisa batch bhej sakta hai. Tab `created` aur `paid` alag partitions par ja sakte hain, aur paid pehle dikh sakta hai. Order ke events par key lagao.

| | With a key | Without a key |
| --- | --- | --- |
| Kya hai | Key partition chunti hai | Producer batch baantta hai |
| Syntax | `ProducerRecord(topic, key, value)` | `ProducerRecord(topic, value)` |
| Kab use karo | Ek order ke events ka order | Order matter na kare |
| Speed ya memory | Ek partition par likhai | Kai partitions par failaav |
| Common pitfall | `hashCode` ko broker samajhna | created aur paid alag tukde |

Kaun sa chunoon? Order id ko key banao, taaki us order ke events ek hi partition par rahein.

Partition count shuru mein soch kar rakho. Do se bees tak ek chhote order topic ke liye kaafi hota hai jab tak aap measure na kar lo. Count badalna purani keys ko hila sakta hai, isliye yeh roz ka kaam nahi hai. Consumer group agle chapter mein in tukdon ko members mein baantega. Yahan writer ka faisla hai. Key stable honi chahiye. User ka naam key mat banao, kyunki naam badalta hai aur events do partitions par bikhar jaate hain. Order id nahi badalti. Null key tab theek hai jab message ek doosre se independent hon, jaise alag alag email bhejne ke kaam. Sequence wale facts par null key mat chhodna. Replication factor 1 is sample mein hai taaki ek machine par command chale. Production mein factor 3 hota hai, taaki ek disk ke marne par copy bache. Factor order nahi badalta. Order key aur partition se aata hai. Ek partition ke andar producer ki do `send` calls order rakhti hain jab aap ek hi thread se bhejte ho aur key same hai. Kai threads bina lock ke same key bhejein to aap khud order tod sakte ho, broker nahi. Ek thread, ek key, ek partition. Yahi wada yaad rakho.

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
