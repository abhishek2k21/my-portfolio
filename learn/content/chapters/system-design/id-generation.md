---
title: ID generation
slug: id-generation
section: system-design
description: Fixed time 1000, node 3, aur sequence 7 se ID 1024055 banti hai. Time high bits mein hone se baad wali ID hamesha badi sort hoti hai.
tags: [snowflake, uuid, ids]
code: none
---

## Why it matters

Ek database ka auto-increment doosre writer pe nahi tikta — dono apna `1` de dete hain. Random UUID takrata nahi, lekin time se sort nahi hota aur database B-tree index ko bikherta hai. Kai machines pe bina central lock ke time-ordered ID banane ke liye aapko time, node, aur sequence chahiye. Is lesson ke small-bit layout mein time `1000`, node `3`, aur sequence `7` se `1024055` banta hai.

## Definition

ID generator woh unique number deta hai jo distributed nodes pe takraye nahi. Auto-increment ek single counter pe depend karta hai, isliye multi-writer setup mein bottleneck ya collision laata hai. Random UUIDv4 ko coordinator nahi chahiye, par random keys B-tree leaf pages mein random writes aur page splits karti hain.

Snowflake-style ID teen hisson ko ek 64-bit integer mein pack karta hai: high bits mein timestamp, beech mein node ID, aur low bits mein per-millisecond sequence. High bits mein time hone se baad wali IDs hamesha pehle wali se badi hoti hain, aur har node apni IDs bina kisi doosre node se poochhe generate kar sakta hai. UUIDv7 aur ULID bhi isi idea ko 128-bit format mein laate hain: pehle 48 bits mein Unix millisecond timestamp aur baaki bits mein randomness, taaki coordination ke bina B-tree locality bani rahe.

| | Auto-increment | UUIDv4 | Snowflake-style |
| --- | --- | --- | --- |
| Order | Ek counter ke hisaab se | Random, time order nahi | Time high bits mein, baad wali badi |
| Coordination | Single writer / DB lock | Coordinator nahi | Sirf startup pe unique node ID |
| Index locality | Sequential, cache-friendly | Random page splits | Mostly append-only B-tree writes |
| Common pitfall | 2 DBs dono `1` de dete hain | 128-bit size, random index | 2 nodes same node ID le lein |

## Example

Brute ka matlab hai single database `SERIAL` / `AUTO_INCREMENT` counter use karna. Ek writer pe yeh simple hai, par do regions ya do shards mein dono `1` de sakte hain aur single DB write bottleneck ban jaati hai.

Better ka matlab hai har app server pe random UUIDv4 generate karna. Coordination zero hai aur collision practically impossible hai, lekin 128-bit random strings B-tree index mein random locations pe insert hoti hain aur cache miss badhati hain.

Optimal ka matlab hai time-ordered 64-bit Snowflake-style ID: high bits mein timestamp, middle bits mein unique node ID, aur low bits mein sequence counter.

:::diagram
title: Time-ordered distributed ID layout
caption: Timestamp sits in the high bits for chronological sorting, node ID isolates workers without locks, and sequence handles bursts within one tick.
lane: timestamp (high bits) | node ID (middle bits) | sequence (low bits)
:::

Lesson ke small-bit layout aur production 64-bit Snowflake contract ka comparison YAML mein aise dikhta hai:

```yaml
id_generator:
  lesson_layout:
    formula: "(time << 10) | (node << 4) | seq"
    time_bits: 10
    node_bits: 6
    seq_bits: 4
  production_snowflake_64bit:
    sign_bit: 1        # always 0
    timestamp_bits: 41 # ms since custom epoch (~69 years)
    node_bits: 10      # up to 1,024 nodes
    sequence_bits: 12  # up to 4,096 IDs/ms per node
```

Fixed inputs `time = 1000`, `node = 3`, `seq = 7` aur agle tick `1001` ka JSON output aisa banta hai:

```json
{
  "lesson_id": {
    "time": 1000,
    "node": 3,
    "sequence": 7,
    "computed_id": 1024055
  },
  "order_check": {
    "earlier_time_1000_seq_7": 1024007,
    "later_time_1001_seq_1": 1025025,
    "later_is_greater": true
  }
}
```

| Metric | Assumption | Result |
| --- | --- | --- |
| Lesson ID math | `(1000 << 10) \| (3 << 4) \| 7` | `1024000 + 48 + 7 = 1,024,055` |
| Time-order check | `(1000 << 10) \| 7` vs `(1001 << 10) \| 1` | `1,024,007 < 1,025,025` |
| Production timestamp range | 41 bits at 1 ms resolution | ~69.7 years from custom epoch |
| Per-node burst rate | 12-bit sequence per ms | 4,096 IDs/ms (~4.09M IDs/s/node) |
| Cluster capacity | 1,024 nodes × 4,096 IDs/ms | ~4.19M IDs/ms cluster-wide |

## Dry run

Lesson formula `(time << 10) | (node << 4) | seq` mein `time = 1000`, `node = 3`, `seq = 7` rakho. `1000 * 1024 = 1024000`, `3 * 16 = 48`, aur `7` jodne par `1024055` milta hai kyunki bit fields overlap nahi karte. Ab `time = 1000, seq = 7` (`1024007`) ko agle tick `time = 1001, seq = 1` (`1025025`) se compare karo: pehle ID ka sequence `7` bada hone ke baad bhi baad wala ID bada hai kyunki time high bits mein baitha hai.

## Common mistakes

- Two nodes ko same node ID de dena, jisse same millisecond aur sequence pe ID collision ho jaaye.
- Sequence ko time se upar rakh dena, jisse baad ki ID chhoti sort ho.
- Random UUIDv4 ko clustered primary key banana aur B-tree page splits bhool jaana.
- Clock skew (NTP backward jump) ko ignore karna; wall clock peeche jaaye to duplicate ID ban sakti hai.
- Lesson ke small shifts (10, 4) ko production 64-bit Snowflake (41, 10, 12) samajh lena.

## Summary

- **Auto-increment.** Ek DB counter pe simple hai, par multi-writer scale pe collide ya bottleneck hota hai.
- **UUIDv4.** Coordinator nahi maangta, par random hone se B-tree index locality kharab karta hai.
- **Snowflake layout.** High bits mein timestamp, beech mein node ID, aur neeche sequence bina central lock ke sorted 64-bit IDs deta hai.
- **Time dominance.** `1024007 < 1025025` dikhata hai ki time high bits mein hone se chhota sequence bhi order nahi bigaad sakta.
- **Clock safety.** Production mein unique node IDs aur NTP clock-backward protection zaroori hai.

## Practice

1. Lesson layout `(time << 10) | (node << 4) | seq` mein `time = 1000`, `node = 3`, `seq = 7` se `1024055` kaise banta hai?

:::answer
`1000 << 10` equals `1000 * 1024 = 1024000`. `3 << 4` equals `3 * 16 = 48`. Sequence `7` low bits mein baithta hai. Teeno non-overlapping fields milkar `1024000 + 48 + 7 = 1024055` banate hain.
:::

2. Jab `earlier` ka sequence `7` hai aur `later` ka sequence `1` hai, tab bhi `later` bada kyun sort hota hai?

:::answer
Kyunki time high bits mein hai (`<< 10`). `time = 1000, seq = 7` gives `1024007`, jabki `time = 1001, seq = 1` gives `1025025`. Ek time tick ka jump `1024` jodta hai, jise sequence `7` hara nahi sakta.
:::

3. Production 64-bit Snowflake mein ek node ek millisecond mein maximum kitni IDs bana sakta hai?

:::answer
12-bit sequence field `2^12 = 4,096` IDs per millisecond per node allow karta hai. Agar 4,096 se zyada requests aayein to generator agle millisecond tak wait karta hai.
:::

## Interview Q&A

:::qa
Auto-increment, UUIDv4, aur Snowflake-style ID mein farq kya hai?
---
Auto-increment ek single DB counter pe rely karta hai aur multi-writer pe bottleneck banta hai. UUIDv4 bina coordination ke unique hai par random hone se B-tree indexes scatter karta hai. Snowflake-style ID 64-bit integer mein time, node ID, aur sequence pack karta hai, jisse lock-free aur time-ordered IDs milti hain.
:::

:::qa
Snowflake IDs time se sort kyun hoti hain?
---
Timestamp sabse high bits mein rakha jaata hai (sign bit ke baad). Isliye har naya millisecond pichle millisecond se bada integer banata hai, chahe sequence counter reset hokar `0` ya `1` ho jaaye.
:::

:::qa
Agar NTP clock peeche jump kar jaaye (clock skew) to kya hoga?
---
Wall clock peeche jaane par generator purane timestamp pe wahi sequence dubara de sakta hai, jisse duplicate ID banegi. Production systems chhote skew pe agle tick tak wait karti hain, ya bade skew pe error throw karke node ko rotation se hatati hain.
:::

:::qa
UUIDv4 database index performance ko kaise slow karta hai?
---
UUIDv4 random hota hai, isliye har insert B-tree ke kisi random leaf page pe jaata hai. Cache mein saare pages fit na hon to disk I/O aur page splits badhte hain, jabki time-ordered IDs right-most leaf page pe append hoti hain.
:::

:::qa
10-bit node IDs distributed cluster mein kaise assign karte hain?
---
Startup pe har worker ZooKeeper/etcd, database lease, ya pod ordinal se apna unique `0..1023` node ID leta hai, taaki do boxes kabhi ek hi node ID na chunein.
:::

:::qa
UUIDv7 ya ULID Snowflake se kab behtar hota hai?
---
Jab aapko 64-bit integer ke bajaye standard 128-bit UUID column chahiye aur node ID manage karne ke liye ZooKeeper ya etcd nahi chalana hai. UUIDv7 high 48 bits mein millisecond timestamp aur baaki bits mein random data rakhta hai, jisse time-ordered B-tree inserts bina node-ID coordination ke milte hain.
:::

## Problems

Ab yeh padho. Yeh AWS, PostgreSQL, HTTP, MDN, aur Redis ke pages hain jin pe yeh course khada hai.

1. [DynamoDB auto-generated partition keys](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/bp-partition-key-design.html)
2. [PostgreSQL UUID and sequence types](https://www.postgresql.org/docs/current/datatype-uuid.html)
3. [UUID Specification (RFC 9562)](https://www.rfc-editor.org/rfc/rfc9562.html)
4. [MDN Crypto.randomUUID()](https://developer.mozilla.org/en-US/docs/Web/API/Crypto/randomUUID)
5. [Redis INCR atomic counters](https://redis.io/docs/latest/commands/incr/)
6. [PostgreSQL B-Tree indexes](https://www.postgresql.org/docs/current/btree.html)
