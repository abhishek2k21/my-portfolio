---
title: "Database replication"
slug: databases-replication
section: system-design
description: "Primary-replica WAL streaming, async vs sync replication, lag-aware read routing, aur failover RPO trade-offs."
tags: ["replication","replica","lag"]
code: none
---

## Why it matters

Ek akela database single point of failure hai. Replication ka matlab hai data ki multiple copies rakhna taaki ek machine ya availability zone fail hone par bhi service aur data bache rahein. Primary database writes leta hai aur Write-Ahead Log (WAL) changes replicas ko stream karta hai. Agar replication asynchronous ho, toh replica kuch milliseconds peeche reh sakti hai—ise replication lag kehte hain. Is lag ke dauran replica par read karne se user apna abhi kiya hua write miss kar sakta hai. Production mein product catalog reads replicas par offload hote hain, jabki payment confirmation aur read-your-writes primary par rehte hain.

## Definition

Database replication primary node se ek ya zyada replica nodes par continuous data copy karne ka process hai, taaki fault tolerance aur read scaling mile.

Primary woh leader node hai jo saari writes accept karta hai aur WAL (Write-Ahead Log) records generate karta hai. Read replica woh follower node hai jo WAL replay karke apni copy update karti hai. Replication lag woh time ya LSN (Log Sequence Number) gap hai jitna replica primary se peeche hai.

Asynchronous replication writer ko primary disk commit ke turant baad ACK de deti hai; replica baad mein apply karti hai. Synchronous replication kam se kam ek standby replica se WAL flush ACK ka wait karti hai before returning `COMMIT`. Failover kisi replica ko naya primary promote karta hai: agar promoted replica async lag mein peeche thi, toh unapplied transactions kho jaati hain (ise RPO — Recovery Point Objective kehte hain).

Requirement yeh hai: read traffic scale karo aur primary crash par data loss control karo, bina lag-sensitive reads ko stale data dikhaye.

## Example

Brute ka matlab pehla seedha tarika hai. Brute design mein sirf ek single primary database hota hai: koi replica nahi. Read traffic badhne par CPU 100% ho jaata hai aur disk ya host crash par poora app down ho jaata hai.

Better ka matlab ek step aage hai, lekin ek kharabi ke saath. Better design mein ek async read replica jod di jaati hai aur saare `SELECT` queries blind tarike se replica par bhej diye jaate hain. Read load toh bat jaata hai, par checkout ke turant baad user apna order missing paata hai aur sudden primary crash par recent writes kho jaati hain.

Optimal ka matlab production-ready replication topology hai: 1 primary + 1 synchronous standby (zero-RPO failover ke liye) + N asynchronous read replicas (read scaling ke liye), saath mein lag-aware routing aur write-after-read primary pinning. Neeche diya gaya diagram write aur replication flow dikhata hai.

:::diagram
title: The write lands on the primary first
caption: The write lands on the primary first. The replica applies the same change afterwards. A read on the replica can be a moment behind.
lane: Client Write | Primary (WAL Commit) | Async Replica (Applies WAL) | Read Query
:::

Neeche ek realistic PostgreSQL monitoring query hai jo primary aur replicas ke beech WAL byte lag aur replay delay check karti hai:

```sql illustrative
SELECT client_addr,
       state,
       sync_state,
       pg_wal_lsn_diff(pg_current_wal_lsn(), replay_lsn) AS lag_bytes,
       replay_lag
FROM pg_stat_replication;
```

Aur application-side DB router config mein lag threshold aur read-your-writes pinning define hote hain:

```yaml
db_routing:
  primary: "pg-primary.internal:5432"
  sync_standby: "pg-standby-az2.internal:5432"
  read_replicas:
    - "pg-read-1.internal:5432"
    - "pg-read-2.internal:5432"
  max_replica_lag_ms: 100
  pin_reads_to_primary_after_write_ms: 2000
```

Ab capacity, latency, aur failover RPO math dekho ek system par jo 5,000 writes/s aur 25,000 reads/s handle karta hai:

| Metric | Assumption | Result |
| --- | --- | --- |
| Read scaling | 25,000 reads/s across 1 primary + 4 replicas | 5,000 reads/s per node (80% offloaded) |
| Async replication write p99 | Local WAL flush only (1.5 ms) | 1.5 ms write p99; ~40 ms typical lag |
| Async crash RPO | 5,000 writes/s * 40 ms unshipped WAL | Up to ~200 committed writes lost |
| Sync standby write p99 | Local flush (1.5 ms) + cross-AZ RTT (2.5 ms) | 4.0 ms write p99; RPO = 0 (0 writes lost) |
| Lag-aware circuit breaker | `max_replica_lag_ms: 100` | Replicas > 100 ms lag auto-drained from read pool |

Trade-off yeh hai: async replicas fast writes aur high read throughput deti hain, lekin crash failover par RPO > 0 (data loss) aur normal reads par lag window chhodti hain. Synchronous replication zero data loss (RPO = 0) deti hai, par har commit ko cross-AZ network round-trip (+2.5 ms) ka wait karna padta hai aur agar standby down ho toh writes block ho sakti hain (jab tak quorum sync ya async fallback na ho).

## Dry run

Ek user `POST /orders` bhejta hai. Order Service primary DB par `INSERT` commit karti hai. Sync standby 2.5 ms mein WAL flush ACK bhejti hai, isliye client ko `201 Created` 4 ms mein milta hai aur router user session ke liye `pin_reads_to_primary_after_write_ms: 2000` set kar deta hai.

Agle 200 ms mein user `/orders` page refresh karta hai: kyunki 2-second pin active hai, `SELECT` primary par jaata hai aur naya order turant dikhta hai. Wahin ek doosra user product catalog browse kar raha hai; uski `SELECT` query `pg-read-1` replica par jaati hai jiska `replay_lag` 15 ms (`< 100 ms`) hai. Agar `pg-read-1` par heavy batch job ke karan lag 350 ms ho jaaye, toh router use read pool se hata kar traffic `pg-read-2` par shift kar deta hai.

## Common mistakes

- Read replicas ko failover ke liye safe maan lena bina lag check kiye; ek lagging async replica promote karne se committed transactions permanently kho sakti hain.
- Write ke turant baad wale read ko bhi replica par bhejna, jisse user apna naya order ya comment gayab dekhta hai.
- Read replicas add karke write throughput badhne ki ummeed karna; har replica ko bhi saare writes (WAL) replay karne padte hain, isliye write scaling ke liye sharding chahiye.
- Multi-replica read pool mein `max_replica_lag_ms` health check na lagana, jisse ek stuck replica purana data serve karti rehti hai.

## Summary

- **Primary vs replica.** Primary writes accept karke WAL stream karta hai; replicas WAL replay karke read traffic offload karti hain.
- **Async vs sync.** Async replication 1.5 ms write p99 deti hai par crash par ~40 ms (~200 writes at 5k/s) kho sakti hai; sync standby 4 ms leti hai aur RPO = 0 rakhti hai.
- **Read-your-writes.** Write ke baad 2 seconds tak user ki reads primary par pin karo taaki stale replica confusion na ho.
- **Lag-aware routing.** `pg_stat_replication` se lag monitor karo aur 100 ms threshold cross karne wali replica ko read pool se drain karo.
- **Read vs write scaling.** Replicas sirf reads scale karti hain; write throughput badhane ke liye horizontal sharding zaroori hai.

Agla chapter dikhata hai ki jab ek single primary ki write capacity bhar jaaye, toh data ko shards mein kaise baanta jaata hai.

## Practice

1. Agar ek system 5,000 writes/s handle karta hai aur async replica 40 ms peeche hai, toh primary ke sudden crash par lagbhag kitni committed writes kho sakti hain?

:::answer
`5,000 writes/s * 0.04 s = 200` committed writes jo primary par ack ho chuki thin par replica tak WAL mein nahi pahunchi thin, failover par kho sakti hain.
:::

2. Read replicas add karne se system ki write capacity kyun nahi badhti?

:::answer
Kyunki har read replica ko primary ke saare writes (WAL stream) ko apne disk aur indexes par replay karna padta hai. Replicas reads ko scale karti hain, writes ko nahi; write scaling ke liye sharding chahiye.
:::

3. User ke order place karne ke turant baad order history page par naya order kyun nahi dikh sakta, aur iska fix kya hai?

:::answer
Kyunki write primary par gaya par agla `SELECT` ek async read replica par gaya jo abhi 30–50 ms peeche hai. Fix: write ke baad kuch seconds (`pin_reads_to_primary_after_write_ms`) ke liye us user ki reads primary par route karo.
:::

4. Synchronous replication ka primary write latency aur availability par kya asar padta hai?

:::answer
Har write ko cross-AZ standby ke WAL flush ACK ka wait karna padta hai (jaise +2.5 ms latency). Saath hi agar sync standby down ho jaaye aur koi backup sync node na ho, toh primary writes block ho sakti hain.
:::

## Interview Q&A

:::qa
Async aur semi-synchronous / synchronous replication mein kya farq hai?
---
Async replication mein primary local WAL flush karte hi client ko commit return kar deta hai; replica baad mein apply karti hai (low latency, non-zero RPO). Synchronous replication mein primary kam se kam ek standby se WAL receipt/flush ACK milne ke baad hi client ko commit deta hai (zero RPO, higher write latency).
:::

:::qa
Failover ke dauran split-brain kya hota hai aur ise kaise rokte hain?
---
Agar purana primary network partition ke baad bhi zinda rahe aur naya replica promote ho jaaye, toh dono khud ko primary maan kar writes lene lagenge (split-brain). Ise STONITH/fencing tokens, lease timeouts, aur consensus-based leader election (Patroni/etcd/Raft) se rokte hain.
:::

:::qa
Read-after-write consistency bina saare reads primary par bheje kaise paayi jaati hai?
---
Do common tarike hain: (1) write ke baad 1–2 seconds tak sirf us user ki reads primary par pin karo, ya (2) write response mein primary ka current LSN/version bhejo aur replica tabhi serve kare jab uska `replay_lsn >= client_lsn` ho.
:::

:::qa
Replica lag achanak kyun badh jaata hai?
---
Common reasons: primary par bada bulk `UPDATE`/`DELETE` ya `ALTER TABLE`, replica par long-running analytical query jo WAL replay ko block kare, ya replica ki disk IOPS/CPU saturation.
:::

:::qa
Agar ek system mein 80% reads aur 20% writes hain, toh replication topology kaise design karoge?
---
1 primary + 1 sync standby (zero-RPO HA ke liye) + 2–4 async read replicas (80% read traffic offload karne ke liye), lag-threshold health checks ke saath taaki slow replicas automatically drain ho jaayein.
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
