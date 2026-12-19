---
title: "CAP"
slug: cap
section: system-design
description: "Network partition ke dauran CP (consistency + refuse) aur AP (availability + divergence) ke beech trade-off aur quorum math."
tags: ["cap","partition","availability"]
code: none
---

## Why it matters

Jab do data centers ya availability zones ke beech network link kat jaaye, dono sides ek doosre se baat nahi kar saktin. Aise split mein system ko ek faisla lena padta hai: ya toh sirf latest confirmed data ke saath jawab do aur minority side ko mana karo (CP), ya dono sides par jawab dete raho aur copies ko temporarily diverge hone do (AP). Isi choice ko CAP theorem kehte hain. Interviewer healthy network ka poster nahi maangta; woh split ke dauran ka concrete behavior aur recovery plan chahta hai. Production mein yeh faisla payment ledger (CP) aur shopping cart / session counter (AP) ke beech farq banata hai.

## Definition

CAP ka matlab hai: distributed data store mein network partition (`P`) ke dauran aap linearizable consistency (`C`) aur total availability (`A`) mein se ek hi guarantee kar sakte hain.

Partition (`P`) ka matlab cluster ke nodes do isolated groups mein bat gaye hain aur packets drop ho rahe hain. Consistency (`C`, specifically linearizability) ka matlab har read ko sabse latest committed write dikhe, chahe kisi bhi node se padho. Availability (`A`) ka matlab har non-failing node har request ko non-error response de, bhale hi woh latest write na dekh paaya ho.

Healthy network mein jab partition nahi hota, CAP force nahi karta, lekin **PACELC** yaad dilata hai ki tab bhi aap **L**atency aur **C**onsistency ke beech trade-off karte ho: synchronous replication latency badhata hai, asynchronous replication fast hai par stale reads de sakta hai.

Requirement yeh hai: network split ke dauran clear define karo ki minority ya partitioned side writes accept karegi ya `503` return karegi, aur partition heal hone par conflict kaise resolve hoga.

## Example

Brute ka matlab pehla seedha tarika hai. Brute design mein team assume karti hai ki network kabhi nahi tootega, aur split ke dauran bhi 100% availability aur strong consistency dono ka vaada karti hai. Asal outage mein yeh silent data corruption ya split-brain double writes kar deta hai.

Better ka matlab ek step aage hai, lekin ek kharabi ke saath. Better design mein cluster CP ya AP choose kar leta hai, par minority side par fencing ya quorum rule nahi lagata, ya AP mode mein conflict resolution strategy (last-write-wins vs CRDT) define nahi karta.

Optimal ka matlab explicit quorum aur partition behavior hai: CP system mein majority quorum (`N/2 + 1`) zaroori hota hai taaki minority side writes reject kare; AP system mein local writes accept hote hain aur reconciliation metadata (vector clocks ya HLC timestamps) ke saath merge hote hain. Neeche diya gaya diagram partition ke dono raaste dikhata hai.

:::diagram
title: One choice during a partition
caption: During a partition, serving both sides lets the copies diverge. Refusing one side keeps the copies that still answer equal.
lane: Network Partition | Serve Both Sides (AP) | Copies Diverge
lane: Network Partition | Stop Minority Side (CP) | Quorum Stays Consistent
:::

Neeche ek CP database cluster configuration contract hai jahan writes ko majority quorum chahiye aur minority side `503` return karti hai:

```yaml
cluster_policy:
  nodes: 5
  mode: CP
  write_quorum: 3
  read_concern: linearizable
  minority_partition_behavior: reject_with_503
  heartbeat_timeout_ms: 1500
```

Aur jab minority side par koi client write bhejta hai, toh API contract clear retryable error lautata hai:

```http
POST /ledger/transfer HTTP/1.1
Host: payments.internal

HTTP/1.1 503 Service Unavailable
Retry-After: 2
Content-Type: application/json

{"error": "QUORUM_UNAVAILABLE", "reachableNodes": 2, "requiredQuorum": 3}
```

Ab capacity, latency, aur partition math dekho ek 5-node cluster ke liye (3 AZ-A mein, 2 AZ-B mein):

| Metric | Assumption | Result |
| --- | --- | --- |
| Cluster quorum | 5 nodes total (`floor(5/2) + 1`) | 3 nodes required for majority |
| Healthy CP write latency | 1 ms local + 11 ms cross-AZ quorum ACK | 12 ms p99 write latency |
| Healthy AP write latency | 1 ms local ACK, async replication | 1–2 ms p99 write latency |
| Split (3 vs 2): CP minority | 2 nodes in AZ-B receive 400 RPS writes | 400 RPS rejected (`503`), 0 divergence |
| Split (3 vs 2): AP minority | 2 nodes in AZ-B accept 400 RPS writes | 0 rejected, up to 400 writes/s diverge |

Trade-off yeh hai: CP (`reject_with_503`) data integrity aur single-balance invariant bachata hai, lekin minority zone ke users ko outage dikhta hai. AP (`accept_both_sides`) har user ko service deta rehta hai, par partition heal hone par concurrent writes merge karne padte hain. Dono sides interview mein bolna zaroori hai.

## Dry run

Maan lo 5-node cluster mein 3 nodes AZ-A mein hain aur 2 nodes AZ-B mein. Ek fiber cut ke karan AZ-A aur AZ-B ke beech packets drop hone lagte hain. Ek client AZ-B ke node par `POST /ledger/transfer` bhejta hai.

CP mode mein AZ-B node quorum check karta hai: sirf 2 nodes reachable hain, jo required quorum `3` se kam hai. Node write ko DB mein commit kiye bina `503 Service Unavailable` lautata hai (`0` divergence). Wahin AZ-A ke 3 nodes quorum `3` poora karte hain aur writes accept karte rehte hain. Agar yahi cluster AP mode mein hota, toh AZ-B dono writes accept karke local disk par likh leta, aur link wapas aane par timestamps ya CRDT merge se dono sides reconcile karne padte.

## Common mistakes

- Healthy network par CAP apply karna; CAP sirf network partition (`P`) ke dauran force hota hai, normal operation mein latency vs consistency (PACELC) chalta hai.
- Availability ko "99.99% uptime dashboard" samajhna; CAP mein `A` ka matlab hai har non-failing node har request ka valid non-error response de.
- Network partition ke dauran strong consistency aur 100% availability dono ka vaada karna, jo mathematically impossible hai.
- AP system choose karne ke baad conflict resolution (LWW, vector clocks, ya CRDTs) specify na karna.

## Summary

- **CAP choice.** Network partition (`P`) ke dauran aap linearizable consistency (`C`) aur full availability (`A`) mein se ek hi chun sakte hain.
- **CP behavior.** 5-node cluster mein majority quorum `3` chahiye; 2-node minority side writes par `503` deti hai aur divergence `0` rehta hai.
- **AP behavior.** Dono partitioned sides writes accept karti hain (`0` rejections), lekin heal hone par concurrent writes reconcile karne padte hain.
- **PACELC.** Jab partition na ho (`E` = Else), tab bhi synchronous replication latency (`L`) aur consistency (`C`) ke beech trade-off hota hai.
- **Workload fit.** Financial ledgers aur inventory locks CP mangte hain; user carts, analytics counters, aur caches AP chal sakte hain.

Agla chapter dikhata hai ki alag-alag consistency levels (strong, causal, eventual) reads aur writes par kaise behave karte hain.

## Practice

1. 5-node CP cluster mein agar 3 nodes ek taraf aur 2 nodes doosri taraf split ho jaayein, toh kaun si side writes accept karegi?

:::answer
3-node wali side writes accept karegi kyunki majority quorum `floor(5/2) + 1 = 3` sirf wahin poora hota hai. 2-node minority side writes par `503 Service Unavailable` return karegi.
:::

2. Healthy (non-partitioned) network mein PACELC kya trade-off dikhata hai?

:::answer
Healthy network mein (`Else`), system ko Latency (`L`) aur Consistency (`C`) ke beech chunna padta hai: replicas se synchronous ACK lene par consistency strong rehti hai par write latency badhti hai; local ACK karke async replicate karne par latency kam hoti hai par stale reads ho sakte hain.
:::

3. Agar 2-node minority partition AP mode mein 400 RPS writes 10 seconds tak accept kare, toh kitni writes diverge ho sakti hain?

:::answer
`400 * 10 = 4,000` writes minority side par locally accept hongi jinhe majority side ne dekha nahi hai; partition heal hone par in sab ko reconcile karna padega.
:::

4. Payment balance update ke liye CP aur shopping cart items ke liye AP kyun prefer kiya jaata hai?

:::answer
Payment balance par double-spend rokne ke liye stale read ya split-brain unacceptable hai, isliye CP chahiye. Shopping cart mein thoda delay ke baad items merge karna (jaise set union CRDT) acceptable hai, aur checkout block na ho isliye AP prefer hota hai.
:::

## Interview Q&A

:::qa
CAP theorem mein "Availability" ka exact matlab kya hai?
---
CAP mein Availability ka matlab 99.9% uptime SLA nahi hai. Iska formal matlab hai ki har non-failing node par aane wali har request ko ek non-error response milna chahiye, bina is guarantee ke ki usmein sabse latest write shamil hai.
:::

:::qa
Kya koi system CA (Consistent and Available, without Partition tolerance) ho sakta hai?
---
Single-node database technically CA hai kyunki usmein network partition nahi hota, par distributed system mein network partitions unavoidable hain (switches, fiber, GC pauses). Isliye distributed systems practical taur par sirf CP ya AP mein se chunte hain.
:::

:::qa
PACELC theorem CAP se kaise aage badhta hai?
---
CAP sirf partition (`P`) ke waqt ki baat karta hai, jo rare hota hai. PACELC kehta hai: Partition ho toh Availability aur Consistency mein chuno; Else (normal operation mein) Latency aur Consistency mein chuno. DynamoDB aur Cassandra default taur par PA/EL hain, jabki Spanner PC/EC hai.
:::

:::qa
Split-brain kya hota hai aur CP cluster ise kaise rokta hai?
---
Jab partition ke dauran dono sides khud ko leader maan kar writes accept karne lagein, use split-brain kehte hain. CP cluster ise majority quorum (`N/2 + 1`) aur fencing tokens se rokta hai, kyunki ek hi partition mein majority nodes ho sakte hain.
:::

:::qa
AP system mein partition heal hone ke baad conflicts kaise resolve hote hain?
---
Common tarike hain: Last-Write-Wins (LWW, jo clock skew mein data kho sakta hai), Vector Clocks / version vectors (conflicts detect karke client ya app ko merge karne dena), aur CRDTs (Conflict-free Replicated Data Types) jo mathematically automatically merge ho jaate hain.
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
