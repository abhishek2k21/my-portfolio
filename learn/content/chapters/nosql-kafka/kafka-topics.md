---
title: "Topic ek log hai"
slug: kafka-topics
section: nosql-kafka
description: "Topic append-only log hai. Consumer padhne par message nahi mitaata. Offset 0 se dubara padh sakte ho."
tags: ["kafka", "topic", "offset", "log"]
code: none
template: concept
---

## Why it matters

Redis ki list `LPOP` par item mita deti hai. Order ka event do consumers ko chahiye: billing aur analytics. Ek pop doosre ko bhuka chhod deta hai. Kafka ka topic message ko rakhta hai. Padhne se woh nahi mit-ta. Interviewer append, offset, aur replay maangta hai. Asli job mein `created` phir `paid` isi log mein rehte hain, aur naya consumer shuru se padh sakta hai.

## Definition

Topic ek naam wali log hai. Log ka matlab hai messages sirf aage judte hain. Beech mein update nahi hota. Offset us message ki position hai, 0 se shuru. English mein is structure ko append-only log kehte hain. Pehla message offset 0 hai. Doosra offset 1 hai. Consumer offset yaad rakhta hai aur aage badhta hai.

Chhota example: producer `created` phir `paid` bhejta hai. Naya consumer `--from-beginning` se dono padhta hai, pehle created, phir paid.

## How it works

### Topic banana aur likhna

`kafka-topics.sh --create` topic banata hai. `--topic orders` naam hai. `--partitions 1` is chapter mein ek tukda hai, taaki offset seedha dikhe. `--replication-factor 1` ek copy hai. Copy ka poora sawal yahan nahi hai. `--bootstrap-server localhost:9092` broker ka address hai.

Producer message aage jodta hai. `kafka-console-producer.sh` har line ek message banati hai. Pehli line `created` offset 0 leti hai. Doosri line `paid` offset 1 leti hai. Aap beech ki line ko edit nahi karte. Galat message ko naya message se theek karte ho, purani line ko nahi.

### Padhna aur dubara padhna

`kafka-console-consumer.sh --from-beginning` offset 0 se padhta hai. Output mein `created` phir `paid` aata hai. Consumer message ko nahi mitaata. Doosra consumer wahi topic `--from-beginning` se phir padh sakta hai. List ka `LPOP` yeh nahi kar sakta, kyunki pop item mita chuka hota hai.

Java client wahi kaam karta hai. `KafkaProducer.send` ek `ProducerRecord` bhejta hai. `KafkaConsumer` `assign` ya `subscribe` ke baad `poll` se records laata hai. `seek` offset 0 par le jaata hai jab aap shuru se padhna chahte ho. `poll` broker se padhta hai. Woh local list ka `get` nahi hai.

Durability broker ka kaam hai. Producer `acks=all` tab tak wait karta hai jab tak broker message likh na le. Is chapter ka sample ek partition aur ek copy dikhata hai. Disk aur replication agle chapters mein partitions aur delivery ke saath aate hain.

| | Kafka topic | Redis list |
| --- | --- | --- |
| Kya hai | Append-only log | Queue jo pop par mit-ti hai |
| Syntax | producer / consumer | `LPUSH` / `LPOP` |
| Kab use karo | Do readers, dubara padhna | Ek worker, item ek baar |
| Speed ya memory | Log aage badhti hai | Item nikalte hi gayab |
| Common pitfall | Log ko queue samajhna | Dubara padhne ki ummeed |

Kaun sa chunoon? Jab do services wahi events padhein, topic lo. Jab ek worker item le kar mita de, list lo.

Offset consumer ke group ke saath yaad rehta hai. Naya process bina group ke `--from-beginning` se 0 padhta hai. Group ke saath woh committed offset se aage badhta hai. Is chapter mein group ka detail agla tukda hai. Yahan itna hai ki log khud message nahi mitati. Retention alag setting hai. `retention.ms` purane messages ko time se hata sakta hai. Sample mein woh setting nahi hai, isliye `created` tab tak rehta hai jab tak aap topic na mitao. Producer `flush` ya close par buffer khali karta hai. Console producer har line par bhejta hai. Java producer batch bana kar bhej sakta hai, lekin order ek partition ke andar wahi rehta hai. Key agle chapter mein partition chunti hai. Is chapter ki ek list mein key ki zaroorat nahi, kyunki tukda ek hai. Phir bhi value ko meaningful rakho. `created` aur `paid` plain strings hain taaki sample padhna aasaan ho. Production mein value JSON hoti hai, jaise order id aur amount. JSON ko log mein isliye rakhte hain kyunki consumer alag language mein ho sakta hai. Java producer aur Python consumer dono wahi bytes padhte hain. Schema baad ka faisla hai. Is chapter mein string kaafi hai, kyunki sawal offset ka hai, field ka nahi. Broker message ko bytes maanta hai. Woh JSON validate nahi karta. Galat JSON tab pakdega jab consumer parse karega. Isliye producer par test rakho, broker par ummeed mat rakho. Sample ki do strings is test ka sabse chhota roop hain. Production JSON unhi offsets par jayegi, 0 phir 1. Consumer pehla record offset 0 se padhta hai aur doosra record offset 1 se. Beech mein koi number nahi chhoot-ta, jab tak aap compaction na chalao. Compaction is chapter ka topic nahi hai. Yahan dono messages rehte hain.

## Example

Pehle socho: doosra consumer `created` dekhega ya nahi.

```sh
kafka-topics.sh --bootstrap-server localhost:9092 --create --topic orders --partitions 1 --replication-factor 1
kafka-console-producer.sh --bootstrap-server localhost:9092 --topic orders
```

Producer ki lines:

```output
created
paid
```

Consumer shuru se padhta hai.

```sh
kafka-console-consumer.sh --bootstrap-server localhost:9092 --topic orders --from-beginning
```

Sample:

```output
created
paid
```

Java producer wahi do values bhejta hai.

```java
try (Producer<String, String> producer = new KafkaProducer<>(props)) {
    producer.send(new ProducerRecord<>("orders", "created"));
    producer.send(new ProducerRecord<>("orders", "paid"));
}
```

`created` offset 0 hai. `paid` offset 1 hai. Consumer `--from-beginning` dono laata hai. Doosri baar wahi command phir `created` se shuru hoti hai, kyunki log ne message nahi mitaya.

Khud try karo. Analytics ne messages padh liye. Billing ab shuru kare to use `created` milega ya nahi?

:::answer
Milega, agar woh --from-beginning se padhe ya offset 0 se seek kare. Topic ne messages nahi mitaye. Redis LPOP hota to pehla consumer item le jaata aur billing ko kuch nahi milta.
:::

## Common mistakes

- Topic ko Redis list samajhna aur padhne par delete ki ummeed rakhna.
- Galat message ko beech mein edit karna. Naya message bhejo.
- `--from-beginning` bhool kar sochna ki purane events gayab hain.
- Ek hi partition ko cluster keh dena. Replication-factor 1 ek copy hai.
- `poll` ko local list ka `get` samajhna.

## Summary

- **Log.** Topic messages ko sirf aage jodta hai. Beech mein update nahi hota.
- **Offset.** `created` 0 hai. `paid` 1 hai.
- **Create.** `kafka-topics.sh --create --topic orders --partitions 1`.
- **Replay.** `--from-beginning` phir se `created` dikhata hai.
- **Do readers.** Analytics aur billing dono wahi log padh sakte hain.

Agla chapter Partition aur offset hai, jahan har tukde ka offset 0 se shuru hota hai aur same key same tukde par rehti hai.

## Practice

1. Producer `created` phir `paid` bhejta hai. Naya consumer `--from-beginning` kya dikhata hai?

:::answer
Pehle created, phir paid. created offset 0 hai aur paid offset 1 hai. Consumer message nahi mitaata, isliye dusra naya consumer bhi yahi do lines dekhta hai.
:::

2. Redis `LPOP` yahan kyun kaam nahi karta?

:::answer
LPOP item mita deta hai. Billing aur analytics dono ko wahi event chahiye. Pop pehla reader le jaata hai aur doosra bhuka rehta hai. Topic padhne par message rakhta hai.
:::

## Interview Q&A

:::qa
Topic log kyun kehlata hai?
---
Messages sirf aage judte hain. Beech ki line edit nahi hoti. Offset 0 pehla message hai aur 1 doosra. Consumer offset yaad rakhta hai. Galat fact ko naya message theek karta hai, purani line nahi.
:::

:::qa
--from-beginning kya karta hai?
---
Consumer offset 0 se padhta hai. created phir paid aata hai, chahe koi aur consumer pehle padh chuka ho. Bina is flag ke naya consumer sirf naye messages dekhta hai. Log ne purane messages mitaye nahi.
:::

:::qa
KafkaProducer kya bhejta hai?
---
ProducerRecord topic ka naam aur value leta hai. send use broker tak pahunchata hai. Pehli value created offset 0 leti hai. Doosri paid offset 1 leti hai. Yeh console producer ki do lines ka wahi kaam hai.
:::

:::qa
List aur topic mein farak kya hai?
---
LPOP item mita deta hai, isliye ek hi worker use leta hai. Topic padhne par message rakhta hai, isliye billing aur analytics dono padh sakte hain. Queue ke liye list lo. Do readers ke liye topic lo.
:::
