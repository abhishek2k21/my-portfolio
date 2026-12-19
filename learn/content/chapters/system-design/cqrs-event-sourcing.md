---
title: "CQRS and event sourcing"
slug: cqrs-event-sourcing
section: system-design
description: "Append-only event log, materialized read projections, snapshots, aur eventual projection lag math."
tags: ["cqrs","event-sourcing","projection"]
code: none
---

## Why it matters

Traditional CRUD apps har update par purani row overwrite kar dete hain (`UPDATE balance = 80`), jisse audit history kho jaati hai aur complex read joins write path ko slow kar dete hain. Event Sourcing har state change ko ek immutable append-only event (`+100`, `-30`, `+10`) ke roop mein save karta hai, aur CQRS (Command Query Responsibility Segregation) write path ko fast read projections se alag karta hai. Production mein yeh ledger auditability, time-travel debugging, aur independent read/write scaling deta hai—bas aapko projection lag aur snapshots manage karne aane chahiye.

## Definition

**Event Sourcing** state ko current snapshot ki jagah immutable domain events ke append-only log ke roop mein store karta hai; current state events ko replay (fold) karke banti hai.

**CQRS** write model (Commands jo invariants validate karke events append karte hain) aur read model (Queries jo pre-computed denormalized projections padhti hain) ko alag models aur databases mein split karta hai.

**Projection** ek async consumer hai jo event log padh kar query-friendly read tables (Postgres, Redis, ya Elasticsearch) update karta hai. Agar log bahut lamba ho jaaye, toh **Snapshots** har `N` events (jaise 500 events) par current state save kar lete hain taaki replay index `0` se na karna pade. `event_log_head - last_applied_seq` ko **projection lag** kehte hain.

Requirement yeh hai: har write ka full immutable audit trail rakho, reads ko < 10 ms mein serve karo, aur projection lag ko observable aur idempotent rakho.

## Example

Brute ka matlab pehla seedha tarika hai. Brute design mein ek hi normalized SQL table par heavy `JOIN` queries aur transactional `UPDATE` writes saath chalti hain. Reporting queries write locks block karti hain aur audit history ke liye alag fragile triggers lagane padte hain.

Better ka matlab ek step aage hai, lekin ek kharabi ke saath. Better design mein events append-only log mein likhe jaate hain, lekin har read par `0` se saare events replay kiye jaate hain (no CQRS read projection, no snapshots). 100,000 events wale account ka balance padhne mein 450 ms+ lag jaate hain.

Optimal ka matlab CQRS + Event Sourcing + periodic Snapshots + idempotent Projections hai. Neeche diya gaya diagram command aur query paths ko alag dikhata hai.

:::diagram
title: CQRS separates command log from read projections
caption: Commands append immutable events to the Event Store. An async Projector updates the Read Projection DB with checkpoints, serving fast queries.
lane: Command API | Event Store (Append Log) | Async Projector | Read Projection DB
:::

Neeche ek realistic immutable domain event contract hai jo optimistic concurrency (`expectedVersion`) ke saath append hota hai:

```json
{
  "eventId": "evt_9012a",
  "aggregateId": "wallet:usr_42",
  "version": 10,
  "type": "WalletDebited",
  "amountInr": 30,
  "occurredAt": "2026-01-15T10:12:00Z"
}
```

Aur event store + idempotent projection table schema aise dikhta hai:

```sql illustrative
CREATE TABLE domain_events (
  aggregate_id TEXT NOT NULL,
  version INT NOT NULL,
  event_type TEXT NOT NULL,
  payload JSONB NOT NULL,
  PRIMARY KEY (aggregate_id, version)
);
-- Projection tracks last_applied_version so replayed events are idempotent
```

Ab replay latency, snapshot sizing, aur projection lag ka math dekho:

| Metric | Assumption | Result |
| --- | --- | --- |
| Full replay without snapshot | 100,000 events/aggregate (~4.5 us/event) | ~450 ms per read/command load! |
| Replay with snapshot (`N = 500`) | Load snapshot + replay max 500 events | ~2.2 ms load time (~200x faster) |
| Read projection query | Pre-materialized `wallet_summary` row | ~2 ms p99 `O(1)` lookup |
| Async projection lag | 5,000 events/s, 50 ms consumer delay | ~250 events lag between write & read DB |
| Storage growth | 1M events/day * 300 bytes/event | ~300 MB/day (~110 GB/year raw) |

Trade-off yeh hai: CQRS + Event Sourcing complete audit trail, zero read-write lock contention, aur multiple read views (SQL + Search) deta hai. Lekin read projection **eventually consistent** hoti hai (`~50 ms` lag), aur event schemas evolve hone par purane events ke liye upcasters (version adapters) likhne padte hain.

## Dry run

Maan lo `wallet:usr_42` par `WalletCredited(+100)`, `WalletDebited(-30)`, aur `WalletCredited(+10)` events hain. Naya command `Debit(20)` aata hai. Command handler snapshot + recent events load karke balance `80` verify karta hai (`80 >= 20`) aur `domain_events` mein `(wallet:usr_42, version=10, WalletDebited(-20))` append karta hai. `PRIMARY KEY (aggregate_id, version)` concurrent double-spend ko rokta hai.

Async Projector event `version=10` pick karta hai, check karta hai ki `wallet_summary.last_applied_version` `9` hai (`10 > 9`), balance `80 - 20 = 60` update karta hai, aur `last_applied_version = 10` save karta hai. Agar projector crash hokar event `10` dubara deliver kare, toh `10 <= 10` dekh kar woh duplicate apply skip kar deta hai.

## Common mistakes

- Har simple CRUD service mein CQRS + Event Sourcing lagana; unnecessary complexity aur eventual consistency bugs aate hain jahan simple SQL table kaafi thi.
- Projectors ko non-idempotent banana (`balance = balance - 20` bina `last_applied_version` check kiye), jisse at-least-once broker redelivery par balance do baar kat jaata hai.
- Snapshots ke bina lambi aggregate histories replay karna, jisse 100k events par command latency seconds mein pahunch jaati hai.
- Eventual read projection lag ignore karna; user ko write ke turant baad read-your-writes chahiye toh command response se hi updated version return karo.

## Summary

- **Immutable event log.** Event Sourcing current state overwrite karne ki jagah har change ko append-only event ke roop mein store karta hai.
- **CQRS split.** Commands event store par optimistic concurrency (`PRIMARY KEY (aggregate_id, version)`) se likhte hain; queries fast denormalized projections padhti hain.
- **Snapshots cut replay.** Har 500 events par snapshot lene se 100k-event replay latency ~450 ms se ~2.2 ms par aa jaati hai.
- **Idempotent projectors.** `last_applied_version` track karo taaki duplicate event delivery par state corrupt na ho.
- **Eventual read lag.** Read projection async lag (~50 ms) ke saath update hoti hai, isliye strict immediate reads ke liye command output ya primary state use karo.

Agla chapter CRDTs dekhta hai jo multi-leader replicas ko bina central lock ke automatically merge karte hain.

## Practice

1. Agar ek aggregate par 100,000 events hain aur har event replay karne mein 4.5 microseconds lagte hain, toh bina snapshot ke vs every-500-events snapshot ke saath load time kitna hoga?

:::answer
Bina snapshot ke `100,000 * 4.5 us = 450 ms` lagenge. Har 500 events par snapshot rakhne se worst case mein sirf 500 events replay karne padte hain: `500 * 4.5 us ≈ 2.25 ms` (~200x faster).
:::

2. `domain_events` table par `PRIMARY KEY (aggregate_id, version)` lagane se kya concurrency bug rukta hai?

:::answer
Yeh optimistic concurrency control deta hai: agar do concurrent commands ek hi `version = 9` padh kar `version = 10` likhne ki koshish karein, toh ek insert primary key conflict se fail hokar retry hoga aur double-spend rukega.
:::

3. Projector mein `last_applied_version` track karna kyun zaroori hai?

:::answer
Message brokers at-least-once delivery dete hain, isliye wahi event dubara aa sakta hai. `if event.version <= last_applied_version` check karne se duplicate event skip ho jaata hai aur balance do baar update nahi hota.
:::

4. Event-sourced system mein event schema badalne par purane events kaise padhe jaate hain?

:::answer
Purane immutable events ko edit nahi kiya jaata; uski jagah read/replay time par **upcasters** (adapter functions) lagaye jaate hain jo `v1` event payload ko `v2` format mein transform kar dete hain.
:::

## Interview Q&A

:::qa
CQRS aur Event Sourcing kya ek hi cheez hain, ya alag-alag use ho sakte hain?
---
Dono alag patterns hain jo aksar saath use hote hain. Aap Event Sourcing ke bina bhi CQRS use kar sakte hain (jaise Postgres primary par writes aur CDC/Debezium se Elasticsearch mein reads). Aur Event Sourcing bhi bina alag read DB ke chal sakta hai, par scale par CQRS projections zaroori ho jaati hain.
:::

:::qa
User ne abhi order place kiya aur turant `/orders` page par gaya, par projection 50 ms peeche hai—ise kaise handle karte ho?
---
Teen tarike hain: (1) Command API response mein hi naya state return kar do taaki UI optimistically render kare, (2) Query par `minVersion` pass karo aur agar projection peeche ho toh brief wait/fallback kare, ya (3) UI ko projection lag ke liye designed rakho.
:::

:::qa
Event Sourcing mein GDPR "Right to be Forgotten" (user PII delete karna) kaise implement karte hain?
---
Kyunki event log immutable hai, PII fields (name, email) ko ek per-user encryption key se encrypt karke event mein rakhte hain (crypto-shredding). Jab user deletion maangta hai, toh key vault se us user ki key delete kar dete hain—events immutable rehte hain par PII unreadable ho jaati hai.
:::

:::qa
Projection ko naye business requirement ke liye rebuild kaise karte hain?
---
Kyunki source of truth complete event log hai, aap ek naya projection table/index bana kar offset `0` se saare historical events replay kar sakte hain, aur catch up hone par read traffic naye table par switch kar sakte hain.
:::

:::qa
Kya CQRS + Event Sourcing har microservice ke liye sahi hai?
---
Nahi. Yeh financial ledgers, audit-heavy workflows, aur complex read/write scaling ke liye great hai. Simple CRUD services (settings, user preferences) mein yeh unnecessary operational overhead aur eventual consistency complexity jodta hai.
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
