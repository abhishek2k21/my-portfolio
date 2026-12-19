---
title: "CRDTs"
slug: crdts
section: system-design
description: "Conflict-free Replicated Data Types: G-Counter, PN-Counter, OR-Set, aur lock-free multi-region convergence."
tags: ["crdt","merge","replica"]
code: none
---

## Why it matters

Multi-region apps aur offline-first mobile clients (jaise collaborative notes, shopping carts, ya global like counters) har write ke liye cross-region lock ya Raft consensus ka wait nahi kar sakte—kyunki 150 ms cross-ocean RTT aur network partitions UX tod dete hain. Lekin agar do regions bina lock ke ek hi scalar counter update karein, toh Last-Write-Wins (LWW) ek update ko silent tarike se overwrite kar deta hai. CRDTs (Conflict-free Replicated Data Types) aise data structures hain jo locally bina lock ke update hote hain aur kisi bhi order mein merge karne par mathematically exact same state par converge karte hain.

## Definition

CRDT (Conflict-free Replicated Data Type) ek replicated data structure hai jise multiple replicas independently modify kar sakti hain aur bina central coordination ke deterministically merge kar sakti hain.

State-based CRDT (CvRDT) ka `merge(A, B)` function teen mathematical properties satisfy karta hai: **Commutative** (`merge(A, B) = merge(B, A)`), **Associative** (`merge(merge(A, B), C) = merge(A, merge(B, C))`), aur **Idempotent** (`merge(A, A) = A`). Is wajah se agar gossip messages duplicate hon ya out-of-order aayein, toh bhi saari replicas identical final state par pahunchti hain.

Common CRDTs mein **G-Counter** (har replica ka alag slot, merge mein `max(A[i], B[i])`), **PN-Counter** (do G-Counters: increments `P` aur decrements `N`, value = `sum(P) - sum(N)`), aur **OR-Set** (Observed-Remove Set, jahan har add ko unique tag milta hai aur remove sirf observed tags ko tombstone karta hai) shamil hain.

Requirement yeh hai: multi-region ya offline writes ko local speed (~1 ms) par accept karo, aur concurrent updates ko bina data loss ke converge karo.

## Example

Brute ka matlab pehla seedha tarika hai. Brute design mein saare regions har counter increment ya cart edit ke liye ek single primary region (`us-east-1`) se distributed lock lete hain. Europe aur Asia ke users ko har click par 120–180 ms RTT lagta hai aur partition par writes fail ho jaati hain.

Better ka matlab ek step aage hai, lekin ek kharabi ke saath. Better design mein har region locally ek scalar value (`likes = 5`) likhta hai aur Last-Write-Wins (timestamp) se sync karta hai. Agar US aur India ek hi pal mein `likes` ko `2` se `+1` aur `+1` karein, toh dono `3` likhte hain aur merge ke baad `3` bachta hai—ek increment hamesha ke liye kho jaata hai.

Optimal ka matlab CRDT state vectors hai: PN-Counter per-replica counts rakhta hai aur OR-Set unique element tags rakhta hai, jisse concurrent updates `merge()` mein 100% preserve hoti hain. Neeche diya gaya diagram multi-region local write aur deterministic merge dikhata hai.

:::diagram
title: Replicas write locally and merge deterministically
caption: Replica A and Replica B accept local updates without locks, then exchange state via gossip and merge with element-wise max or set union.
lane: Replica A (Local Write) | Gossip Sync | Replica B (Local Write) | Converged State (Max / Union)
:::

Neeche ek realistic PN-Counter aur OR-Set CRDT state payload contract hai jo 3 regions (`us`, `eu`, `ap`) ke beech sync hota hai:

```json
{
  "key": "cart:usr_42",
  "pnCounter": {
    "P": { "us": 3, "eu": 2, "ap": 0 },
    "N": { "us": 1, "eu": 0, "ap": 0 },
    "computedValue": 4
  },
  "orSet": {
    "adds": { "sku-9": ["tag_us_101", "tag_eu_204"] },
    "tombstones": ["tag_us_101"]
  }
}
```

Aur CRDT gossip/replication engine policy config aise dikhti hai:

```yaml
crdt_sync:
  gossip_interval_ms: 500
  merge_semantics: "state_based_aci"
  tombstone_gc_ttl_days: 7
  max_replicas_in_vector: 16
```

Ab latency, lost updates, aur payload overhead ka math dekho 5-region deployment par:

| Metric | Assumption | Result |
| --- | --- | --- |
| Cross-region lock write | 120 ms cross-ocean RTT to primary | 120 ms write p99; 0 writes during partition |
| Scalar LWW write | Local write (1 ms), timestamp overwrite | 1 ms write p99; concurrent increments lost! |
| PN-Counter CRDT write | Local write (1 ms), per-region map (`5 * 8` B) | 1 ms write p99; 0 lost increments; ~80 B payload |
| Duplicate gossip packet | Same state received twice (`idempotent`) | `merge(A, A) = A` -> 0 double counting |
| OR-Set metadata growth | 10,000 cart edits/day with tombstones | Needs 7-day tombstone GC to bound memory |

Trade-off yeh hai: CRDTs local-first availability aur lock-free convergence dete hain, lekin metadata overhead (`O(R)` per counter jahan `R` replica count hai, aur OR-Set tombstones) badhta hai. Saath hi CRDTs strict invariants jaise "account balance >= 0" enforce nahi kar sakte—kyunki do offline regions ek saath last 500 INR spend kar sakti hain.

## Dry run

Maan lo `us` aur `ap` replicas ek PN-Counter ke liye `P: {us: 2, ap: 0}, N: {us: 0, ap: 0}` par synced hain (total = `2`). Network partition ke dauran `us` par 2 increments hote hain (`P.us` becomes `4`), aur `ap` par 3 increments aur 1 decrement hota hai (`P.ap = 3, N.ap = 1`). Dono writes local memory mein `1 ms` mein succeed hoti hain.

Partition heal hone par dono replicas apna state exchange karti hain. `merge()` har replica slot ka `max` leta hai: `P = {us: max(4,2)=4, ap: max(0,3)=3}` aur `N = {us: max(0,0)=0, ap: max(0,1)=1}`. Dono replicas par net value `(4 + 3) - (0 + 1) = 6` banti hai. Agar wahi gossip packet network glitch se dubara aa jaaye, toh `max(4, 4) = 4` ki wajah se value `6` hi rehti hai.

## Common mistakes

- Financial balance ya seat inventory par CRDT use karna jahan `balance >= 0` ya "no oversell" invariant zaroori ho; CRDTs mergeable hain par global hard limits check nahi kar sakte.
- Plain scalar value par Last-Write-Wins (LWW) ko CRDT samajhna; LWW concurrent updates drop kar deta hai aur clock skew par dependent hota hai.
- OR-Set tombstones ko kabhi garbage-collect na karna, jisse deleted items ki metadata memory hamesha badhti rehti hai.
- Replica IDs ko unbounded client/device IDs par rakhna (millions of mobile devices) jabki server-side region/shard IDs (`5–16` replicas) se vector size chhota reh sakta hai.

## Summary

- **Lock-free convergence.** CRDTs replicas ko bina coordination `1 ms` mein local writes lene dete hain aur baad mein identical state par converge karte hain.
- **ACI merge rules.** Commutative, Associative, aur Idempotent `merge()` duplicate ya out-of-order gossip messages par bhi double-counting nahi hone deta.
- **G-Counter & PN-Counter.** Per-replica slots par `max()` lene se concurrent increments/decrements kabhi lost nahi hote (unlike scalar LWW).
- **OR-Set & tombstones.** Unique add-tags aur tombstones concurrent add/remove conflicts solve karte hain; memory bound rakhne ke liye tombstone GC zaroori hai.
- **Invariant limit.** CRDTs AP workloads (carts, counters, collaborative text) ke liye best hain; hard constraints (bank balances, ticket seats) ke liye CP consensus chahiye.

Agla chapter multi-region active-active architecture mein CRDTs aur replication topologies ko ek saath dekhta hai.

## Practice

1. Agar `us` replica ke paas `P: {us: 4, eu: 1}` aur `eu` replica ke paas `P: {us: 2, eu: 5}` hai, toh G-Counter `merge()` ke baad final `P` aur total count kya hoga?

:::answer
`merge()` har replica slot ka `max` leta hai: `P = {us: max(4,2)=4, eu: max(1,5)=5}`. Total count `4 + 5 = 9` hoga.
:::

2. Duplicate gossip message milne par G-Counter mein double-counting kyun nahi hoti?

:::answer
Kyunki `merge()` idempotent hai (`max(x, x) = x`). Wahi state map dubara merge karne se koi slot value nahi badhti, jabki `+1` delta messages replay karne par double-counting ho jaati hai.
:::

3. Bank account balance (`balance >= 0`) ke liye PN-Counter CRDT kyun galat choice hai?

:::answer
Do partitioned regions offline hokar dono `balance = 100` dekh kar `-80` aur `-80` accept kar sakti hain. Merge karne par balance `-60` ho jaayega kyunki CRDTs cross-replica hard invariants enforce nahi kar sakte.
:::

4. OR-Set mein tombstones ko periodically garbage-collect karna kyun zaroori hai?

:::answer
Har delete operation removed tag ko tombstone set mein rakhta hai taaki stale replica se purana add wapas na aa jaaye. Agar tombstones kabhi clean na hon, toh set ki memory size sirf badhti rahegi bhale hi active items kam hon.
:::

## Interview Q&A

:::qa
State-based CRDT (CvRDT) aur Operation-based CRDT (CmRDT) mein kya farq hai?
---
State-based CRDT poora state object (jaise vector map) bhejta hai aur `merge()` ACI (commutative, associative, idempotent) hota hai, isliye unreliable network par duplicate/out-of-order packets safe hain. Operation-based CRDT sirf chhote operations (`+1`) bhejta hai, jo kam bandwidth leta hai par network se exactly-once causal delivery maangta hai.
:::

:::qa
Last-Write-Wins (LWW) Register mein kya risk hota hai?
---
LWW physical wall-clock timestamps par depend karta hai. Agar Node A ki clock 500 ms aage ho (NTP drift), toh Node A ki purani write Node B ki nayi write ko silently overwrite kar degi. Concurrent increments bhi lost ho jaate hain.
:::

:::qa
Shopping cart ke liye OR-Set (Observed-Remove Set) kaise kaam karta hai?
---
Jab user item `sku-9` add karta hai, client ek unique tag (`tag_1`) ke saath `(sku-9, tag_1)` add karta hai. Remove karne par sirf woh tags tombstone hote hain jo us replica ne observe kiye hon. Agar kisi offline device ne `sku-9` ko naye `tag_2` ke saath add kiya tha, toh merge ke baad `sku-9` preserved rehta hai.
:::

:::qa
PN-Counter ka memory size kaise control mein rakhte hain?
---
Counter vector ko har client device ki jagah server/region replicas (`N = 5` ya `10` data centers) par key karo. Isse vector sirf `5–10` integers (~40–80 bytes) ka rehta hai, chahe millions of users hon.
:::

:::qa
Real-world production systems mein CRDTs kahan use hote hain?
---
Redis Enterprise active-active geo-replication (CRDT counters/sets), Riak distributed data types, SoundCloud/TomTom state sync, aur collaborative text editors (Figma/Automerge/Yjs) mein jahan offline/multi-region edits bina lock ke merge karne hon.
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
