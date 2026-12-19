---
title: "Consistent hashing"
slug: consistent-hashing
section: system-design
description: "Hash ring aur virtual nodes (vnodes) se cache/DB node add-remove hone par key movement ko 1/N tak simit rakhna."
tags: ["hash","ring"]
code: none
---

## Why it matters

Jab aap 4 Redis cache shards par `hash(key) % 4` chalate ho aur 1 node crash ya add ho jaaye (`N = 4 -> 3` ya `5`), toh lagbhag saari keys ka bucket badal jaata hai. Ek sath 75–80% cache keys miss hoti hain aur database par massive stampede aa jaata hai. Consistent hashing keys aur nodes dono ko ek circular hash ring (`0` se `2^32 - 1`) par map karta hai taaki node add ya remove hone par sirf `1/N` keys (us node ka hissa) hi move hon aur baaki `75–80%` cache hits safe rahein.

## Definition

Consistent hashing ek partitioning scheme hai jo keys aur storage nodes ko ek circular hash space (`0` se `2^32 - 1`) par map karti hai; har key clockwise chal kar pehle milne wale node par assign hoti hai.

Naive modulo hashing `hash(key) % N` mein `N` badalte hi lagbhag har key ka remainder badal jaata hai. Consistent hashing mein jab ek node ring se hat ta hai, toh sirf uske pichle node aur uske beech ki keys agle clockwise node par shift hoti hain (`~1/N` keys).

**Virtual nodes (vnodes)** ka matlab har physical server ko ring par 1 position ki jagah 100–200 positions dena hai. Bina vnodes ke 4 physical nodes ring par unevenly baith sakte hain (ek node 50% keys le le, doosra 10%). Vnodes distribution ko uniform banate hain aur node fail hone par uska load ek neighbor ki jagah saare bache hue nodes par evenly baant dete hain.

Requirement yeh hai: node add/remove hone par key movement ko `~1/N` par cap karo aur physical servers ke beech load skew < 5% rakho.

## Example

Brute ka matlab pehla seedha tarika hai. Brute design mein router `hash(key) % N` use karta hai. 1,000,000 cached keys par 4 se 5 nodes scale-out karte hi ~800,000 keys galat shard par route hoti hain, cache hit ratio 95% se 20% par gir jaata hai, aur origin DB crash ho jaata hai.

Better ka matlab ek step aage hai, lekin ek kharabi ke saath. Better design mein consistent hash ring use hota hai, par har physical node sirf 1 point par rakha jaata hai (no vnodes). Node count kam hone par ek server par 2x–3x zyada keys aa jaati hain (hotspot) aur ek node girne par uska saara load sirf ek agle neighbor par girta hai.

Optimal ka matlab consistent hash ring + 150 virtual nodes (vnodes) per physical server + bounded replication factor (`RF = 3` next clockwise distinct physical nodes) hai. Neeche diya gaya diagram ring lookup flow dikhata hai.

:::diagram
title: Hash ring routes keys clockwise with vnodes
caption: Client hashes the key onto the 32-bit ring and walks clockwise to the first vnode. Removing one server moves only its 1/N slice of keys.
lane: Key Hash (0..2^32-1) | Hash Ring (150 Vnodes/Node) | First Clockwise Node | Minimal Rebalance (1/N)
:::

Neeche ek realistic distributed cache / shard ring configuration contract hai:

```yaml
hash_ring_policy:
  hash_function: murmur3_32
  ring_space: "0..4294967295"
  virtual_nodes_per_server: 150
  replication_factor: 3
  health_check_interval_ms: 1000
  rebalance_rate_limit_mbps: 50
```

Aur jab client router kisi key ke liye primary aur replica shards resolve karta hai, toh routing metadata contract aisa dikhta hai:

```json
{
  "key": "session:usr_88412",
  "keyHash": 2910448120,
  "primaryVnode": "cache-02#v47",
  "primaryHost": "10.0.2.14:6379",
  "replicaHosts": ["10.0.3.21:6379", "10.0.1.09:6379"],
  "lookupComplexity": "O(log(N * V))"
}
```

Ab key movement aur load skew ka math dekho `1,000,000` keys aur `N = 4 -> 5` scale-out (ya `4 -> 3` node failure) par:

| Metric | Assumption | Result |
| --- | --- | --- |
| Modulo `hash % N` (`4 -> 5` nodes) | 1M keys rehashed across 5 buckets | ~800,000 keys move (80% cache miss storm!) |
| Consistent ring (`4 -> 5` nodes) | 1M keys, only `1/5` slice moves to new node | ~200,000 keys move (80% cache hits preserved) |
| Consistent ring (`4 -> 3` failure) | 1 node dies, its `1/4` slice shifts clockwise | ~250,000 keys move (75% hits preserved) |
| Skew without vnodes (1 point/node) | 4 random hashes on 32-bit ring | Up to ~2x–3x uneven shard load |
| Skew with 150 vnodes/node | 600 vnodes total on ring | < 5% load variance; `O(log 600)` binary search |

Trade-off yeh hai: vnodes ring metadata aur binary-search tree ko thoda bada banate hain (`4 * 150 = 600` entries), jo ~50 KB RAM mein fit hota hai aur `O(log 600)` (~10 comparisons) leta hai. Lekin yeh negligible cost load skew ko < 5% par laati hai aur heterogeneous hardware (jaise 64 GB node ko 300 vnodes, 32 GB node ko 150 vnodes) ko cleanly support karti hai.

## Dry run

Maan lo 4 cache nodes (`cache-01` se `cache-04`) ring par 150 vnodes each (600 total vnodes) ke saath chal rahe hain aur 1,000,000 keys stored hain (~250,000 keys per node). Client `session:usr_88412` ko MurmurHash3 se hash karta hai -> `2910448120`. Sorted vnode array mein binary search clockwise next vnode `cache-02#v47` (`10.0.2.14`) deta hai.

Ab maan lo `cache-02` crash ho jaata hai. Ring se `cache-02` ke 150 vnodes remove hote hain. `cache-01`, `cache-03`, aur `cache-04` ki apni 750,000 keys bilkul nahi hiltin. Sirf `cache-02` ki 250,000 keys apni-apni vnode positions ke hisaab se `cache-01`, `cache-03`, aur `cache-04` par evenly (~83,333 keys each) shift ho jaati hain, isliye koi ek neighbor overload nahi hota.

## Common mistakes

- Distributed cache ya sharded DB mein `hash(key) % N` use karna; node add/remove hote hi 75–80% keys miss hokar origin DB ko gira deti hain.
- Virtual nodes ke bina consistent hashing chalana; kam physical nodes par ek server ko bahut bada arc aur doosre ko chhota arc mil jaata hai.
- Replicas ke liye ring par next `RF` vnodes chunna bina distinct `physicalHost` check kiye; ek hi server ke do vnodes saath hon toh 2 copies ek hi machine par chali jaayengi.
- Hot-key problem ko consistent hashing se solve hone ki ummeed karna; agar ek single celebrity key par 50% traffic ho, toh ring use ek hi node par bhejega—uske liye key salting ya local read-replica cache chahiye.

## Summary

- **1/N key movement.** Consistent hashing node add/remove hone par sirf `1/N` keys move karta hai (20–25%), jabki `hash % N` 75–80% keys move karke cache storm laata hai.
- **Virtual nodes (vnodes).** Har physical server ko 150 vnodes dene se load skew < 5% rehta hai aur failed node ka traffic sabhi bache hue nodes par evenly bat ta hai.
- **Distinct physical replicas.** Replication factor `RF = 3` ke liye clockwise walk karte waqt same physical host ke duplicate vnodes skip karo.
- **O(log(N*V)) lookup.** 600 vnodes ka sorted array sirf ~50 KB RAM aur ~10 binary-search comparisons leta hai.
- **Hot keys note.** Consistent hashing keys ko evenly baant ta hai, par ek single viral key ka traffic todne ke liye local cache ya key-salting zaroori hai.

Agla chapter CQRS aur Event Sourcing dekhta hai jo write event log aur read projections ko alag karta hai.

## Practice

1. 1,000,000 keys wale 4-node cache cluster mein 1 naya node add karne (`4 -> 5`) par `hash(key) % N` vs consistent hashing mein kitni keys move hongi?

:::answer
`hash(key) % N` mein lagbhag 80% (`~800,000` keys) move hongi. Consistent hashing mein sirf `1/5 = 20%` (`~200,000` keys) naye node par shift hongi aur baaki 80% hits safe rahengi.
:::

2. Consistent hashing ring mein virtual nodes (vnodes) kyun add kiye jaate hain?

:::answer
Vnodes do problems solve karte hain: (1) kam physical nodes par ring arcs uneven hone se load skew rokna (< 5% variance), aur (2) ek node crash hone par uska load ek neighbor ki jagah sabhi remaining nodes par evenly baantna.
:::

3. Agar `RF = 3` ke liye aap ring par clockwise walk kar rahe ho aur agle 2 vnodes ek hi physical server ke hon, toh kya karna chahiye?

:::answer
Same physical host ke duplicate vnodes ko skip karke aage badhna chahiye jab tak `3` distinct physical servers na mil jaayein, warna node failure par data copies ek saath kho jaayengi.
:::

4. Kya consistent hashing ek single viral hot-key (jaise ek celebrity profile par 50,000 RPS) ka load balance kar sakta hai?

:::answer
Nahi. Ek key ka hash hamesha ek hi ring position par jaata hai, isliye saara traffic uske owner node par jaayega. Hot keys ke liye app-tier local cache, read replicas, ya key salting (`key#0..9`) use karni padti hai.
:::

## Interview Q&A

:::qa
Modulo hashing (`hash % N`) aur Consistent Hashing mein main farq kya hai?
---
Modulo hashing mein `N` badalne par lagbhag har key ka bucket index badal jaata hai (80%+ cache misses). Consistent hashing mein keys aur nodes ek shared `0..2^32-1` ring par hote hain, isliye node add/remove karne par sirf `1/N` keys apna owner badalti hain.
:::

:::qa
Virtual nodes (vnodes) heterogeneous servers (jaise 32 GB aur 64 GB nodes) ko kaise handle karte hain?
---
Vnode count ko server capacity ke proportional rakha jaata hai: 32 GB server ko 150 vnodes aur 64 GB server ko 300 vnodes dene se 64 GB server automatically 2x keys aur 2x traffic serve karta hai.
:::

:::qa
Consistent hashing mein lookup complexity kitni hoti hai aur ring metadata kahan rehta hai?
---
Sorted vnode array (ya balanced BST) par binary search `O(log(N * V))` time leta hai—e.g. 20 nodes * 150 vnodes = 3,000 entries (~12 comparisons, nanoseconds). Ring map client SDK, proxy (Envoy/Twemproxy), ya cluster gossip (Cassandra/DynamoDB) mein cached rehta hai.
:::

:::qa
Stateful database shards (jaise DynamoDB/Cassandra) mein consistent hashing par node add karne ke baad kya hota hai?
---
Sirf router update karna kaafi nahi hota; naye node ko apni `1/N` key ranges purane owners se background stream (rebalance/bootstrap) karni padti hain, rate-limit ke saath taaki live traffic saturate na ho.
:::

:::qa
Rendezvous hashing (Highest Random Weight) consistent hashing se kaise alag hai?
---
Rendezvous hashing ring aur vnodes ke bina har node ke liye `hash(key, nodeId)` compute karke max score wala node chunta hai. Yeh `O(N)` per lookup leta hai (chhote `N` ke liye bahut clean aur zero vnode skew), jabki consistent hashing `O(log(N*V))` mein scale karta hai.
:::

## Problems

Ab yeh padho. Yeh AWS, PostgreSQL, HTTP, MDN, aur Redis ke official docs hain jin par yeh course khada hai.

1. [Elastic Load Balancing](https://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/how-elastic-load-balancing-works.html)
2. [CloudFront](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Introduction.html)
3. [SQS](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/welcome.html)
4. [DynamoDB partitions](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.Partitions.html)
5. [PostgreSQL high availability](https://www.postgresql.org/docs/current/high-availability.html)
6. [HTTP semantics](https://www.rfc-editor.org/rfc/rfc9110.html)
7. [HTTP status codes](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status)
8. [Redis client-side caching](https://redis.io/docs/latest/develop/use/client-side-caching/)
