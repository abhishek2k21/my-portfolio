---
title: "Kafka and event streams"
slug: kafka-streams
section: system-design
description: "Key 42 aath partitions pe partition 2 pe jaati hai. Log end 100 aur consumer offset 88 ka lag 12 records hai."
tags: ["kafka","partition","lag"]
code: none
---

## Why it matters

Jo kaam ek reader ke ack ke baad mit jaaye, use doosri baar koi nahi padh sakta, aur dheema reader yeh nahi dikhata ki woh kitna peeche hai. Interviewer poochta hai ki ordering kahan rehti hai, aur consumer lag kya hai. Asli job mein ek customer ke saare events ek hi order mein rehne chahiye, aur slow consumer ka gap naapna aana chahiye. Is lesson mein key `42`, `8` partitions pe partition `2` pe jaati hai (`42 % 8 = 2`), aur log end `100` mein se offset `88` ghataane par lag `12` banta hai.

## Definition

Event stream ek append-only log hai jahan naye records sirf aakhir mein judte hain. Topic us log ka naam hai, aur partition topic ka ek ordered slice hai. Producer key ke hash/modulo se partition chunta hai, isliye wahi key hamesha ek hi partition pe jaati hai aur uska order bana rehta hai. Partition count badalne par modulo badalta hai aur nayi writes doosre slice pe ja sakti hain.

Offset us partition ke andar ek record ki position hai. Consumer group readers ka woh set hai jo topic ki partitions baantta hai: ek group ke andar har partition sirf ek consumer ko milti hai taaki order na toote. Alag consumer group apna offset alag track karta hai aur retention window khatam hone se pehle purane offset se replay kar sakta hai. Traditional queue ack ke baad message delete kar deti hai, jabki log retention tak rakhta hai.

| | Traditional queue | Append-only event log |
| --- | --- | --- |
| Kya hai | Kaam ki ek line | Partitioned log jo sirf end mein badhta hai |
| Ack ke baad | Message delete ho jaata hai | Record retention tak rehta hai |
| Order | Ek line, parallel workers pe order toot sakta hai | Partition ke andar strict order (`key % partitions`) |
| Replay | Gone message dubara nahi padh sakte | Purane offset se replay possible hai |

## Example

Brute tarika hai bina partition key aur retention ke ek traditional queue use karna: ack ke baad message gayab ho jaata hai, isliye doosra analytics service replay nahi kar sakta, aur multiple workers ek hi customer ke events out-of-order process kar sakte hain.

Better tarika hai 8 partitions wala topic banana, par producer pe partition key na bhejna (round-robin). Throughput badhta hai, lekin key `42` ke events alag-alag partitions pe bikhar jaate hain aur order toot jaata hai.

Optimal tarika hai keyed partitioning (`42 % 8 = 2`), consumer group isolation (1 partition -> 1 consumer per group), aur offset/lag monitoring ke saath retention window.

:::diagram
title: Key 42 stays on one slice
caption: Key 42 across 8 partitions routes to partition 2, and log end 100 minus consumer offset 88 leaves a lag of 12 records.
lane: producer | partition | consumer group
:::

Topic, consumer group, aur retention policy ka YAML contract aisa dikhta hai:

```yaml
stream_topic:
  name: order-events
  partitions: 8
  replication_factor: 3
  retention_hours: 168   # 7 days replay window
consumer_group:
  name: billing-v1
  assignment: one_partition_per_consumer
  offset_commit: after_processing
```

Partition `2` pe consumer lag ka JSON telemetry snapshot:

```json
{
  "topic": "order-events",
  "partition": 2,
  "sample_key": 42,
  "log_end_offset": 100,
  "consumer_offset": 88,
  "lag_records": 12
}
```

| Metric | Assumption | Result |
| --- | --- | --- |
| Partition selection | Key `42` across `8` partitions (`42 % 8`) | Partition `2` (`8 * 5 + 2`) |
| Consumer lag | Log end `100` - consumer offset `88` | `12` records behind |
| Max parallel consumers | `8` partitions in topic | `8` active consumers per group |
| Daily log storage | 10,000 events/s × 500 B × 86,400 s | 432 GB/day (before compression) |
| Lag drain time | 12 queued records at 4 records/s | 3 seconds to catch up |

## Dry run

Maan lo producer key `42` ke saath ek event bhejta hai. `42 % 8 = 2` hone se event partition `2` ke end pe offset `99` pe append hota hai, aur log end `100` ho jaata hai. `billing-v1` consumer group mein partition `2` ek hi worker ko assigned hai, jo abhi offset `88` pe hai — yani lag `100 - 88 = 12` records hai. Is beech ek naya `analytics-v1` group usi partition `2` ko offset `0` se replay kar sakta hai kyunki 7-day retention ne purane records rakhe hue hain.

## Common mistakes

- Poore topic ko globally ordered samajhna; order sirf ek partition ke andar rehta hai (`key 42` -> partition `2`).
- Traditional queue mein ack ke baad replay ki ummeed rakhna.
- Lag `12` ko kisi live cluster ka benchmark kehna; `100` aur `88` lesson assumptions hain.
- Partition count badal kar purani key ko purane slice pe maan lena; modulo badalte hi key move hoti hai.
- Ek hi consumer group ke do workers ko ek hi partition de dena, jisse ordering toot jaati hai.

## Summary

- **Partitioning.** Key `42`, `8` partitions pe remainder `2` deti hai, isliye uske saare events partition `2` pe ordered rehte hain.
- **Consumer lag.** Log end `100` minus consumer offset `88` barabar `12` pending records hai.
- **Replay.** Append-only log records ko retention tak rakhta hai, isliye naya ya peeche khiska group purane offset se padh sakta hai.
- **Consumer groups.** Ek group mein ek partition ek hi consumer ko milti hai; alag group apne offsets alag rakhta hai.
- **Partition count.** Partition count badalne se `key % partitions` badalta hai aur ordering split ho sakti hai.

## Practice

1. Key `42` aur key `40`, `8` partitions wale topic pe kis partition pe jaayengi?

:::answer
Key `42` partition `2` pe jaayegi kyunki `42 % 8 = 2`. Key `40` partition `0` pe jaayegi kyunki `40 % 8 = 0`. Har key hamesha apne modulo partition pe jaati hai.
:::

2. Agar log end offset `100` hai aur consumer offset `88` hai, to lag kitna hai aur log replay kyun de sakta hai?

:::answer
Lag `100 - 88 = 12` records hai. Log replay isliye de sakta hai kyunki append-only log records ko ack ke baad delete nahi karta, balki retention limit tak rakhta hai.
:::

3. Ek consumer group mein 8 partitions pe 10 consumer instances chalane par kitni instances active rahengi?

:::answer
Sirf 8 instances active rahengi aur 2 idle baithengi, kyunki ek group ke andar ek partition ek time pe sirf ek consumer ko assign ho sakti hai.
:::

## Interview Q&A

:::qa
Key 42 partition 2 pe kyun jaati hai aur ordering kaise banti hai?
---
Topic ke har partition ke andar records strict append order mein rehte hain. Producer `key % partitions` (`42 % 8 = 2`) se partition chunta hai, isliye key `42` ke saare events hamesha partition `2` pe ek sequence mein likhe jaate hain.
:::

:::qa
Consumer lag kya hai aur isse kya pata chalta hai?
---
Lag `log_end_offset - consumer_offset` hota hai (`100 - 88 = 12`). Yeh batata hai ki consumer group kitne records peeche chal raha hai; lag lagatar badhe to consumer scaling ya slow downstream dependency check karni chahiye.
:::

:::qa
Event log replay kaise deta hai jabki traditional queue nahi deti?
---
Queue consumer ke ack ke baad message hata deti hai, isliye doosra reader use nahi padh sakta. Event log records ko retention window (jaise 7 days) tak disk pe rakhta hai, isliye koi bhi consumer group purane offset se dubara padh sakta hai.
:::

:::qa
Partition count badalne se ordering pe kya asar padta hai?
---
Partition count `8` se `16` karne par `42 % 16 = 10` ho jaata hai. Purane records partition `2` pe rehte hain aur naye partition `10` pe jaate hain, jisse kuch der ke liye key `42` ki ordering do slices mein toot sakti hai.
:::

:::qa
Consumer group mein hot-key skew kaise aata hai aur kaise bachate hain?
---
Agar ek hi customer key pe 80% traffic aaye to uska single partition bottleneck ban jaata hai. Ise composite key (jaise `customer_id + bucket`) ya high-volume keys ko alag topic mein route karke handle karte hain.
:::

## Problems

Ab yeh padho. Yeh AWS, PostgreSQL, HTTP, MDN, aur Redis ke pages hain jin pe yeh course khada hai.

1. [Amazon MSK (Kafka) partitions and consumers](https://docs.aws.amazon.com/msk/latest/developerguide/what-is-msk.html)
2. [Amazon Kinesis Data Streams shards](https://docs.aws.amazon.com/streams/latest/dev/key-concepts.html)
3. [Redis Streams consumer groups](https://redis.io/docs/latest/develop/data-types/streams/)
4. [PostgreSQL write-ahead logging (WAL)](https://www.postgresql.org/docs/current/wal-intro.html)
5. [PostgreSQL logical decoding](https://www.postgresql.org/docs/current/logicaldecoding-explanation.html)
6. [JSON Media Type (RFC 8259)](https://www.rfc-editor.org/rfc/rfc8259.html)
