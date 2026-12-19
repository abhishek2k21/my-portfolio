---
title: "Consensus and quorum"
slug: consensus-quorum
section: system-design
description: "Raft leader election, majority quorum math, term fencing tokens, aur odd cluster sizing (3 vs 5 nodes)."
tags: ["consensus","quorum"]
code: none
---

## Why it matters

Distributed databases, lock services (etcd, ZooKeeper), aur metadata stores ko ek hi sach par agree karna hota hai: "Abhi primary leader kaun hai?" Agar network partition ke dauran do nodes khud ko leader maan lein (split-brain), toh dono alag-alag writes accept karke data corrupt kar denge. Consensus algorithms (Raft, Paxos) majority quorum (`floor(N/2) + 1`) aur monotonic `term` numbers use karke guarantee karte hain ki kisi bhi term mein sirf ek hi leader elect ho aur committed log kabhi lost na ho.

## Definition

Consensus woh protocol hai jisse distributed nodes ka ek cluster failures aur network partitions ke bawajood ek single value, log order, ya leader par agree karta hai.

**Majority quorum** `floor(N/2) + 1` nodes ka set hai. Kyunki kisi bhi `N`-node cluster mein do distinct majority sets exist nahi kar sakte, har decision pichle decision se kam se kam ek node overlap karta hai. **Raft** consensus ko teen hisson mein todta hai: (1) **Leader Election** (randomized election timeout + majority vote), (2) **Log Replication** (leader `AppendEntries` bhejta hai aur majority ACK par entry commit hoti hai), aur (3) **Safety / Term Fencing** (har election par `term` badhta hai; purana leader naya `term` dekhte hi step down kar deta hai).

**Fencing token** ek monotonically increasing number (jaise Raft `term` + `logIndex`) hai jo storage layer ko bheja jaata hai taaki ek zombie/stale leader purane token se overwrite na kar sake.

Requirement yeh hai: network split ya node crash ke dauran cluster mein at most 1 active leader rahe, aur committed writes kabhi rollback na hon.

## Example

Brute ka matlab pehla seedha tarika hai. Brute design mein cluster even number (`2` nodes) ya simple heartbeat timeout par failover karta hai bina quorum vote ke. Jab link kat ta hai, dono nodes ek doosre ko dead maan kar khud ko primary promote kar leti hain—classic split-brain.

Better ka matlab ek step aage hai, lekin ek kharabi ke saath. Better design mein `4`-node cluster ya witness-less election rakha jaata hai, ya leader election ke baad storage layer par `term` fencing token check nahi kiya jaata. `4` nodes `3` nodes se zyada cost lete hain par phir bhi sirf 1 failure tolerate karte hain, aur stale leader GC pause ke baad purani write bhej sakta hai.

Optimal ka matlab odd-sized Raft cluster (`N = 5`) + majority quorum (`3`) + monotonic `term` fencing hai. Neeche diya gaya diagram Raft leader replication aur majority commit flow dikhata hai.

:::diagram
title: Raft leader commits on majority quorum
caption: Client writes to Leader (Term 7). Leader replicates AppendEntries to Followers; once 2 followers ACK (3/5 quorum), the entry commits.
lane: Client Write | Leader (Term 7) | 2 Followers ACK (3 of 5) | Committed State
:::

Neeche ek realistic etcd / Raft cluster configuration aur leader lease contract hai:

```yaml
consensus_cluster:
  protocol: raft
  nodes: 5
  quorum_size: 3
  heartbeat_interval_ms: 100
  election_timeout_min_ms: 1000
  election_timeout_max_ms: 2000
  leader_lease_check: true
```

Aur jab Leader followers ko log entry replicate karta hai, toh RPC contract `term`, `prevLogIndex`, aur `leaderCommit` carry karta hai:

```json
{
  "rpc": "AppendEntries",
  "term": 7,
  "leaderId": "node-1",
  "prevLogIndex": 41,
  "prevLogTerm": 7,
  "entries": [{"index": 42, "cmd": "SET lock:order-99 node-1"}],
  "leaderCommit": 41
}
```

Ab cluster sizing (`N`), fault tolerance, aur split behavior ka math dekho:

| Metric | Assumption | Result |
| --- | --- | --- |
| `N = 3` cluster | Quorum = `floor(3/2)+1 = 2` | Tolerates `1` failure; split `2 vs 1` -> 1 leader |
| `N = 4` cluster | Quorum = `floor(4/2)+1 = 3` | Tolerates `1` failure (same as 3, worse on `2 vs 2` split: 0 leaders!) |
| `N = 5` cluster | Quorum = `floor(5/2)+1 = 3` | Tolerates `2` failures; split `3 vs 2` -> 1 leader, 0 on minority |
| `N = 7` cluster | Quorum = `floor(7/2)+1 = 4` | Tolerates `3` failures; higher write RTT (4 ACKs needed) |
| Randomized election timeout | `1000–2000 ms` across nodes | Prevents split-vote loops; elects new leader in ~1.5s |

Trade-off yeh hai: `N = 5` cluster `2` simultaneous failures (jaise 1 planned maintenance + 1 sudden crash) jhel leta hai, jo `N = 3` nahi jhel sakta. Lekin `N = 7` par jaane se write latency badhti hai kyunki leader ko 3 ki jagah 4 followers ke ACK ka wait karna padta hai. Isliye etcd, Consul, aur ZooKeeper production mein almost hamesha `3` ya `5` nodes par chalte hain.

## Dry run

Maan lo 5-node Raft cluster (`node-1` se `node-5`) `term = 7` par chal raha hai aur `node-1` leader hai. Ek network partition `node-1, node-2, node-3` ko AZ-A mein aur `node-4, node-5` ko AZ-B mein alag kar deta hai. Client AZ-A ke `node-1` par write bhejta hai: `node-1` entry index `42` ko `node-2` aur `node-3` par replicate karta hai. Teeno mil kar quorum `3/5` poora karte hain, isliye entry `42` commit ho jaati hai.

Isi beech AZ-B mein `node-4` ka election timeout expire hota hai aur woh `term = 8` ke saath `RequestVote` bhejta hai. `node-5` vote deta hai, par total votes sirf `2` hain (quorum `3` se kam). Isliye AZ-B `0` leaders elect karta hai aur writes reject karta hai—split-brain kabhi nahi hota.

## Common mistakes

- Cluster size even (`2`, `4`, `6`) rakhna; `4`-node cluster `2 vs 2` partition mein bilkul freeze ho jaata hai (0 leaders) aur `3`-node se zyada fault tolerance bhi nahi deta.
- Consensus cluster ko high-throughput data plane (jaise 100k writes/s blob store) ke liye use karna; consensus metadata, locks, aur config ke liye hota hai, bulk data ke liye sharded partitions use hote hain.
- Fencing token (`term`) ignore karna; agar purana leader long JVM GC pause ke baad jaage aur bina `term` check kiye storage par likhe, toh woh naye leader ka data overwrite kar sakta hai.
- Heartbeat interval aur election timeout barabar rakhna; `election_timeout` hamesha `heartbeat_interval` se kam se kam 5–10x bada aur randomized hona chahiye taaki unnecessary elections na hon.

## Summary

- **Majority quorum.** `floor(N/2) + 1` guarantee karta hai ki ek samay par sirf ek hi partition majority bana sake aur split-brain na ho.
- **Odd sizes (`3` or `5`).** `5`-node cluster `2` failures jhelta hai aur `3 vs 2` split mein `1` leader chalta rehta hai; `4`-node cluster `2 vs 2` split mein ruk jaata hai.
- **Raft safety.** Randomized election timeouts split-vote rokte hain, aur `term` numbers purane leaders ko step down karne par majboor karte hain.
- **Fencing tokens.** Storage layer par monotonic `term`/`index` check lagao taaki zombie leaders purane writes na kar sakein.
- **Control plane fit.** Consensus clusters (etcd, ZooKeeper, Raft) coordination aur metadata ke liye best hain, jahan latency se zyada correctness zaroori hai.

Agla chapter consistent hashing dekhta hai jo sharded caches aur databases mein nodes add/remove karne par minimum keys move karta hai.

## Practice

1. Agar `5`-node Raft cluster `3` nodes aur `2` nodes mein split ho jaaye, toh kitne leaders elect honge aur kaun si side writes commit karegi?

:::answer
Sirf `1` leader 3-node side par chalega kyunki majority quorum `floor(5/2) + 1 = 3` sirf wahin poora hota hai. 2-node minority side par `0` leaders elect honge aur woh writes accept nahi karegi.
:::

2. `4`-node cluster ki jagah `3`-node ya `5`-node odd cluster kyun prefer kiya jaata hai?

:::answer
`4`-node cluster ka quorum `3` hai, isliye woh bhi sirf `1` node failure hi tolerate karta hai (`3`-node ke barabar), lekin `2 vs 2` network split mein dono sides ke paas quorum nahi hota aur poora cluster down ho jaata hai.
:::

3. Raft mein election timeout randomized (`1000–2000 ms`) kyun rakha jaata hai?

:::answer
Agar saare followers ka timeout exact `1000 ms` ho, toh leader crash hote hi sab ek saath candidate ban kar khud ko vote denge (split vote) aur election baar-baar fail hoga. Randomization ek node ko pehle start karke fast majority dilata hai.
:::

4. Fencing token kya hota hai aur yeh GC pause ke dauran data corruption kaise rokta hai?

:::answer
Fencing token ek monotonically increasing number (jaise Raft `term`) hai jo har lock/lease grant ke saath milta hai. Agar purana leader GC pause se jaag kar purane token `term=6` ke saath write bheje, toh storage layer `term=7` dekh kar use reject kar deti hai.
:::

## Interview Q&A

:::qa
Raft aur Paxos mein conceptual similarity aur practical difference kya hai?
---
Dono majority quorum (`N/2 + 1`) aur monotonic proposal/term numbers se consensus achieve karte hain. Paxos single-decree se shuru hota hai aur Multi-Paxos mein optimizations implementation-dependent hoti hain; Raft explicitly leader election, log replication, aur safety ko alag karke samajhne aur implement karne mein aasaan banaya gaya hai.
:::

:::qa
5-node cluster mein `N = 5` aksar `N = 3` se better kyun hota hai production mein?
---
`N = 3` mein agar ek node rolling upgrade/maintenance ke liye down ho aur usi waqt doosra node crash ho jaaye, toh cluster quorum kho deta hai (1/3 up). `N = 5` mein ek node maintenance par hone ke bawajood ek aur sudden crash tolerate ho jaata hai (3/5 up).
:::

:::qa
Raft mein "Split Vote" kya hota hai aur yeh kaise resolve hota hai?
---
Jab do candidates ek hi `term` mein election start karein aur dono ko 2-2 votes mil jaayein (5-node cluster mein), kisi ko majority (3) nahi milti. Dono randomized election timeout ka wait karke naya `term` start karte hain; jo pehle timeout hota hai woh majority jeet jaata hai.
:::

:::qa
Kya Raft cluster reads bina leader ko touch kiye followers se serve kar sakta hai?
---
By default linearizable reads leader se jaani chahiye (ya leader lease + ReadIndex check ke saath), kyunki follower thoda peeche ho sakta hai. Agar application slightly stale reads afford kar sakti hai, toh follower reads allow kiye ja sakte hain.
:::

:::qa
Distributed lock service (jaise etcd/ZooKeeper) ke liye quorum latency kyun matter karti hai?
---
Har write/lock acquisition ko majority followers tak disk `fsync` aur network RTT pay karna padta hai. Cross-region Raft cluster mein RTT 50–100 ms hone par write throughput bahut gir jaata hai, isliye Raft nodes usually ek region ke 3 availability zones mein rakhe jaate hain.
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
