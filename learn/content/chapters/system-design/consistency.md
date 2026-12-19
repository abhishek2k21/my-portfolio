---
title: "Consistency models"
slug: consistency
section: system-design
description: "Strong vs eventual consistency, quorum overlap rule (R + W > N), read-your-writes, aur latency trade-offs."
tags: ["consistency","quorum","stale"]
code: none
---

## Why it matters

Distributed database mein kabhi reader ko sabse nayi likhai dikhti hai, aur kabhi purani. Replicas async tarike se catch up karti hain, isliye beech ki window mein read stale ho sakti hai. Interviewer yeh poochta hai ki aap client ko kaun sa consistency guarantee de rahe ho, aur kitni copies agree karein usse pehle ki operation committed maana jaaye. Production mein account balance ya inventory deduction stale replica se nahi padh sakte, jabki social feed ya view count thodi der peeche chal sakta hai. Yeh faisla seedha p99 latency aur availability ko control karta hai.

## Definition

Consistency model yeh contract hai ki concurrent writes ke baad readers ko kaun si value dikh sakti hai.

Strong consistency (linearizability) ka matlab hai har read sabse latest committed write dekhe, chahe kisi bhi node par jaaye. Eventual consistency ka matlab hai replicas baad mein catch up karein, isliye replication gap ke dauran read purani value (stale read) de sakti hai. Read-your-writes consistency guarantee karti hai ki ek user apni khud ki write ke turant baad purani value nahi dekhega, bhale hi doosre users ko thodi der baad dikhe.

Quorum rule overlap tay karta hai: agar cluster mein `N` replicas hain, write `W` nodes se ACK leta hai, aur read `R` nodes se padh kar latest version chunta hai, toh jab `R + W > N` ho, read set aur write set kam se kam ek node par overlap karte hain. Us ek node ke paas latest version zaroor hota hai.

Requirement yeh hai: har endpoint ke liye tay karo ki stale read acceptable hai ya `R + W > N` quorum ya primary-pinning zaroori hai.

## Example

Brute ka matlab pehla seedha tarika hai. Brute design mein har read kisi bhi random replica se padhta hai aur har write sirf ek local node par likh kar return kar deta hai (`W = 1, R = 1`). Isse user apna hi abhi kiya hua profile edit refresh par gayab paata hai.

Better ka matlab ek step aage hai, lekin ek kharabi ke saath. Better design mein writes 2 nodes par jaate hain par reads 1 random node se hote hain (`N = 5, W = 2, R = 1`, `2 + 1 <= 5`). "Usually latest" koi formal model nahi hai—jab replica lag karta hai toh stale reads phir bhi leak hoti hain.

Optimal ka matlab explicit quorum aur session consistency hai: strong reads ke liye `R + W > N` (jaise `N = 5, W = 3, R = 3`), aur eventual reads ke liye `W = 1, R = 1` ke saath critical user actions par `X-Min-LSN` / read-your-writes token. Neeche diya gaya diagram replication lag window dikhata hai.

:::diagram
title: The replica can still show v1
caption: The write v2 is on the primary. The replica can still return v1 until replication catches up. That gap is the consistency window.
lane: Write v2 | Primary (v2) | Replica (still v1) | Replica catches up (v2)
:::

Neeche ek realistic distributed store read/write policy contract hai jo quorum aur consistency mode define karta hai:

```json
{
  "cluster": {
    "replicationFactorN": 5,
    "writeQuorumW": 3,
    "readQuorumR": 3,
    "overlapGuarantee": "R + W > N (6 > 5)"
  },
  "clientRequest": {
    "key": "account:8812:balance",
    "consistentRead": true,
    "minVersion": 10
  }
}
```

Aur jab eventual replica read use ho, toh client apni write ke baad `X-Min-Version` header bhej kar read-your-writes enforce kar sakta hai:

```http
GET /users/42/profile HTTP/1.1
Host: api.example.com
X-Min-Version: 10

HTTP/1.1 200 OK
X-Served-By: replica-2
X-Data-Version: 10
```

Ab capacity, latency, aur consistency math dekho ek 5-node cluster (`N = 5`) par:

| Metric | Assumption | Result |
| --- | --- | --- |
| Strong quorum (`W=3, R=3`) | `3 + 3 = 6 > 5` (cross-AZ RTT 10 ms) | 0 stale reads; ~12 ms p99 latency |
| Asymmetric quorum (`W=5, R=1`) | Fast local reads, all-node writes | 2 ms read p99; writes fail if 1 node down |
| Eventual (`W=1, R=1`) | `1 + 1 = 2 <= 5` (async replication lag 50 ms) | 2 ms p99 latency; stale reads possible for 50 ms |
| Quorum fault tolerance | `N = 5, W = 3, R = 3` | Tolerates up to 2 node failures |

Trade-off yeh hai: `R + W > N` strong overlap deta hai aur stale reads khatam karta hai, lekin har read aur write ko multiple nodes ke RTT ka wait karna padta hai aur throughput ghat ta hai. `W = 1, R = 1` fast aur highly available hai, lekin replication lag ke dauran version `8` ya `9` return kar sakta hai jab primary version `10` par ho.

## Dry run

Maan lo `N = 5` replicas hain: 3 nodes par version `10` commit ho chuka hai (`W = 3`), jabki 2 replicas async lag ke karan abhi version `9` aur `8` par hain. Ek client strong read (`R = 3`) bhejta hai. Coordinator 3 nodes se versions maangta hai: use `[10, 9, 8]` milte hain. Kyunki `3 + 3 = 6 > 5`, kam se kam ek node ke paas latest version `10` zaroor hai. Coordinator max version `10` return karta hai aur background mein read-repair se `9` aur `8` ko update kar deta hai.

Wahin agar client eventual read (`R = 1`) bhejta hai aur request version `8` wale node par chali jaati hai, toh client ko purani value `8` milti hai. Yeh error nahi hai—yeh chosen consistency contract ka expected result hai.

## Common mistakes

- `"Usually latest"` ko consistency model batana; systems ko clear model (linearizable, sequential, causal, read-your-writes, ya eventual) chahiye.
- `W = 2, R = 2, N = 5` rakh kar strong consistency expect karna; `2 + 2 = 4 <= 5`, isliye read set aur write set bina overlap kiye stale data padh sakte hain.
- Eventual consistency mein read-your-writes bhool jaana, jisse user form submit karne ke baad refresh par apna change gayab dekhta hai.
- Stale read ko failed read samajhna; stale read `200 OK` ke saath purani version return karta hai.

## Summary

- **Strong vs eventual.** Strong consistency latest write dikhati hai; eventual consistency lag window mein purani version dikha sakti hai.
- **Quorum overlap (`R + W > N`).** `N = 5` par `W = 3, R = 3` (`6 > 5`) guarantee karta hai ki read set aur write set kam se kam ek latest node share karein.
- **Read-your-writes.** `X-Min-Version` ya primary-pinning se user apni hi write ke turant baad stale data nahi dekhta.
- **Latency trade-off.** `W=3, R=3` ~12 ms cross-AZ latency leta hai aur 2 node failures jhelta hai; `W=1, R=1` 2 ms mein laut ta hai par lag window mein stale ho sakta hai.
- **Read repair.** Jab quorum read ko `[10, 9, 8]` versions milein, coordinator `10` return karta hai aur peeche wali replicas ko async repair karta hai.

Agla chapter database replication lag aur primary-replica failover ke failure modes ko detail mein dekhta hai.

## Practice

1. Agar `N = 5` nodes hain aur `W = 2` hai, toh strong overlap (`R + W > N`) ke liye `R` ki minimum value kya honi chahiye?

:::answer
`R` kam se kam `4` hona chahiye, kyunki `4 + 2 = 6 > 5`. Agar `R = 3` rakha toh `3 + 2 = 5`, jo `N` se bada nahi hai aur overlap fail ho sakta hai.
:::

2. `W = 5, R = 1, N = 5` configuration ka sabse bada nuksan kya hai?

:::answer
Ismein reads bahut fast (`R = 1`) aur strong rehte hain, lekin agar ek bhi node down ya partitioned ho jaaye toh `W = 5` poora nahi ho paayega aur saari writes fail ho jaayengi.
:::

3. User profile update karne ke baad refresh par purana naam kyun dikh sakta hai aur ise kaise fix karte hain?

:::answer
Kyunki write primary par gaya par refresh request ek lagging read replica par chali gayi. Ise read-your-writes se fix karte hain: write ke baad kuch seconds tak us user ki reads primary par route karo ya `X-Min-Version` token check karo.
:::

4. Read repair kya hota hai?

:::answer
Jab `R = 3` quorum read par coordinator ko versions `[10, 9, 8]` milte hain, toh woh client ko latest `10` return karta hai aur peeche wali replicas (`9` aur `8`) ko background mein version `10` bhej kar sync kar deta hai.
:::

## Interview Q&A

:::qa
Quorum formula `R + W > N` strong consistency kaise guarantee karta hai?
---
Pigeonhole principle se agar total `N` nodes mein se `W` nodes par write commit hua hai aur `R` nodes se read kiya gaya hai jahan `R + W > N`, toh read aur write sets mein kam se kam 1 node common hoga. Coordinator saare `R` responses mein se highest version chunta hai, jo latest write hota hai.
:::

:::qa
Read-your-writes aur Monotonic Reads mein kya farq hai?
---
Read-your-writes guarantee karta hai ki ek user apni khud ki write ke baad purana data nahi dekhega. Monotonic Reads guarantee karta hai ki agar user ne version `10` dekh liya, toh uski agli read kabhi version `8` (peeche time mein) nahi dikhayegi, chahe doosri replica par jaaye.
:::

:::qa
`W = 3, R = 3, N = 5` mein kya phir bhi stale read ho sakti hai agar clock skew ya concurrent writes hon?
---
Haan, agar timestamps par rely karein aur clock skew ho, ya agar two concurrent writes ke beech leaderless node par order clear na ho. True linearizability ke liye consensus (Raft/Paxos) ya version vectors + read-repair zaroori hote hain.
:::

:::qa
Asymmetric quorum (`W = 4, R = 2, N = 5`) kab use karte hain?
---
Jab system read-heavy ho aur reads ko kam nodes touch karne hon (`R = 2`), jabki writes thodi zyada latency aur kam availability (`W = 4`) afford kar sakein.
:::

:::qa
Eventual consistency kaun se real-world features ke liye sahi hai?
---
Social media like counts, product view counters, DNS propagation, aur analytics dashboards jahan kuch milliseconds ya seconds ka lag acceptable hai aur low latency + high availability zyada zaroori hai.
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
