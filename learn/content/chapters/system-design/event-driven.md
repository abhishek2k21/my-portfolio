---
title: "Event-driven architecture"
slug: event-driven
section: system-design
description: "Outbox pattern order row aur event ko ek transaction mein rakhta hai, aur schema version consumer ko unknown v3 payload se bachata hai."
tags: ["events","outbox","schema"]
code: none
---

## Why it matters

Service apni row bacha le aur kisi ko batana bhool jaaye, ya sabko bata de aur phir row rollback ho jaaye. Interviewer poochta hai agla step kaun decide karta hai, aur row aur event saath kaise rehte hain. Asli job mein order bina notice ke na bache, aur listener aise notice pe kaam na kare jiska order rollback ho chuka ho. Is lesson mein 4 orders ke outbox flags `1, 1, 0, 1` se 1 gap banta hai, aur version 3 event known version 2 wale consumer pe reject hota hai.

## Definition

Event-driven design mein service apni likhai khatam karti hai aur event publish karti hai. Event ek record hai ki kuch ho chuka, aur doosri services react karti hain. Choreography mein koi conductor nahi hota: har service jaanti hai kaun se events uske kaam ke hain aur woh kya karegi. Naya listener baaki ko badle bina jud sakta hai, par chhuta hua event chup rehta hai aur poora flow ek jagah nahi dikhta. Orchestration mein ek conductor service baaki ko order mein agla step batati hai. Steps ek jagah padhne aasan hain, par conductor bottleneck aur single point of change ban sakta hai.

Transactional outbox pattern dual-write split ko band karta hai. Order row aur outbox row ek hi database transaction mein likhe jaate hain: dono rows bachti hain, ya koi nahi. Ek relay publisher outbox padhta hai aur broker ko bhejta hai. Event schema payload ki shape aur version carry karta hai. Consumer jo version 1 aur 2 samajhta hai, version 3 ko reject kare, fields guess na kare.

| | Choreography | Orchestration |
| --- | --- | --- |
| Kya hai | Har service events pe react karti hai | Ek conductor service agla step batati hai |
| Agla step kaun decide karta hai | Event sunne wali service | Conductor service |
| Failure mode | Chhuta event chup rehta hai | Conductor bottleneck ban sakta hai |
| Kab use karo | Services loose rahein, naya listener aasani se jude | Steps ek jagah strict order mein padhne hon |

## Example

Brute ka matlab pehla seedha tarika hai: dual write, jahan service pehle order DB mein commit karti hai aur phir alag network call se broker ko event bhejti hai. Beech mein crash aane par 4 orders mein flags `1, 1, 0, 1` bante hain — yani 1 order bina event ke reh gaya (gap = 1).

Better ka matlab hai outbox table jorna, par unversioned payload bhejna. Row aur event saath commit hote hain, lekin jab producer naya field ya version 3 bhejta hai to purana consumer fields guess karta hai aur galat data save kar leta hai.

Optimal ka matlab hai transactional outbox ke saath versioned event contract aur strict schema check. Dono rows ek transaction mein commit hoti hain, aur consumer `schema_version <= known_version` check karta hai.

:::diagram
title: Order aur notice saath commit
caption: Order row aur outbox row ek hi transaction mein commit hote hain, aur relay publisher versioned event listener tak bhejta hai.
lane: order row | outbox row | publisher | listener
:::

Order aur outbox row ek hi atomic SQL transaction mein likhe jaate hain:

```sql illustrative
BEGIN;
INSERT INTO orders (order_id, user_id, total_paise)
VALUES ('ord_501', 'usr_88', 45000);

INSERT INTO outbox_events (event_id, aggregate_id, event_type, schema_version, payload)
VALUES ('evt_901', 'ord_501', 'OrderPlaced', 2, '{"order_id":"ord_501","total_paise":45000}');
COMMIT;
```

Relay publisher broker ko yeh JSON event envelope bhejta hai:

```json
{
  "event_id": "evt_901",
  "event_type": "OrderPlaced",
  "schema_version": 2,
  "occurred_at": "2026-04-01T10:15:00Z",
  "payload": {
    "order_id": "ord_501",
    "total_paise": 45000
  }
}
```

| Metric | Assumption | Result |
| --- | --- | --- |
| Dual-write gap (brute) | Outbox flags `[1, 1, 0, 1]` | 1 missing event out of 4 |
| Outbox gap (optimal) | Atomic `orders` + `outbox_events` commit | 0 missing events |
| Event payload size | 512 B JSON envelope per order | 512 MB per 1M events |
| Relay polling lag | Poll interval = 100 ms (or CDC tail) | <= 100 ms publish delay |
| Schema check | Event v3 vs consumer known v2 | Rejected to DLQ (no guessing) |

## Dry run

Maan lo checkout service `ord_501` place karti hai. Ek hi transaction mein `orders` row aur `outbox_events` row (`schema_version: 2`) commit hoti hain. Relay publisher `evt_901` padhta hai aur broker pe publish karta hai, phir `published_at` mark karta hai. Agar mark karne se pehle relay crash ho, to woh dubara bhej sakta hai, par gap kabhi 1 nahi hota. Consumer `evt_901` receive karta hai, dekhta hai `schema_version` 2 hai jo uske known version 2 ke andar hai, aur order process kar deta hai. Agar producer galti se version 3 bheje, to consumer use guess karne ke bajaye DLQ mein bhej deta hai.

## Common mistakes

- Order commit karke event alag call mein bhejna; beech ka crash row chhod jaata hai, notice nahi.
- Event bhej kar order rollback kar dena; listener ghost order pe kaam kar baithta hai.
- Version 3 ke unknown fields guess karna instead of schema check se reject karna.
- Choreography mein conductor dhundhna; wahan flow reactions mein banta hai, ek file mein nahi.
- Outbox flags ke lesson gap 1 ko production ki naapi hui miss rate kehna.

## Summary

- **Choreography vs Orchestration.** Choreography services ko loose rakhti hai; orchestration strict order ek jagah dikhata hai.
- **Transactional outbox.** Order row aur outbox row ek hi database transaction mein commit hone chahiye.
- **At-least-once relay.** Relay crash hone par duplicate bhej sakta hai, par outbox row kabhi miss nahi hoti (gap = 0).
- **Schema versioning.** Consumer ko known version se bada payload guess karne ke bajaye reject karna chahiye.
- **Idempotent consumers.** Relay ke duplicate deliveries ko handle karne ke liye har consumer ko `event_id` dedup karna chahiye.

## Practice

1. Agar 4 orders ke outbox flags `[1, 1, 0, 1]` hain, to kitne orders bina event ke reh gaye, aur outbox transaction lagane pe yeh count kya hoga?

:::answer
1 order bina event ke reh gaya kyunki teesra flag 0 hai. Transactional outbox mein order aur event ek hi `COMMIT` mein likhe jaate hain, isliye gap 0 ho jaata hai.
:::

2. Jab consumer sirf schema version 1 aur 2 samajhta hai aur version 3 aata hai, to use kya karna chahiye?

:::answer
Consumer ko version 3 reject karke DLQ mein bhejna chahiye, fields guess nahi karne chahiye. Guess karne se naye ya badle hue fields ka galat matlab nikal sakta hai.
:::

3. Choreography mein naya listener add karna orchestration se aasan kyun hota hai?

:::answer
Choreography mein koi central conductor nahi hota. Naya listener sirf broker se event subscribe karta hai bina producer ya doosri services ka code badle.
:::

## Interview Q&A

:::qa
Outbox pattern dual-write ke kaun se do failure modes band karta hai?
---
Pehla failure: order commit ho jaaye aur event bhejne se pehle service crash ho jaaye, jisse silent data divergence hota hai. Doosra: event publish ho jaaye aur phir order rollback ho jaaye, jisse ghost order banta hai. Ek hi DB transaction mein dono rows likhne se dono saath commit ya rollback hoti hain.
:::

:::qa
Outbox relay crash hone par duplicate event aa sakta hai kya?
---
Haan. Agar relay broker ko event bhej de aur `outbox_events` row ko sent mark karne se pehle crash ho jaaye, to restart pe woh wahi event dubara bhejega. Isliye consumers ko `event_id` pe idempotent hona chahiye.
:::

:::qa
Choreography aur orchestration mein kab kaun sa chunna chahiye?
---
Choreography chuno jab services independent hon aur naye listeners aasani se judne chahiye. Orchestration chuno jab workflow ke steps strict order mein hon aur ek jagah visibility aur retry state chahiye.
:::

:::qa
Schema evolution mein backward compatibility kyun zaroori hai?
---
Purane consumers aur naye producers ek saath deploy nahi hote. Optional fields add karna aur `schema_version` check rakhna ensure karta hai ki consumer unknown breaking version ko guess na kare.
:::

:::qa
Polling outbox ke alawa relay kaise banaya ja sakta hai?
---
Transaction log tailing (CDC, jaise Debezium) se. CDC database WAL padh kar `outbox_events` inserts ko near-real-time mein broker pe stream karta hai bina database pe baar-baar polling queries maare.
:::

## Problems

Ab yeh padho. Yeh AWS, PostgreSQL, HTTP, MDN, aur Redis ke pages hain jin pe yeh course khada hai.

1. [Amazon EventBridge](https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-what-is.html)
2. [Amazon SNS fanout](https://docs.aws.amazon.com/sns/latest/dg/sns-common-scenarios.html)
3. [PostgreSQL transactions](https://www.postgresql.org/docs/current/tutorial-transactions.html)
4. [PostgreSQL logical decoding (CDC)](https://www.postgresql.org/docs/current/logicaldecoding-explanation.html)
5. [Redis Pub/Sub and Streams](https://redis.io/docs/latest/develop/data-types/streams/)
6. [JSON Media Type (RFC 8259)](https://www.rfc-editor.org/rfc/rfc8259.html)
