---
title: Delivery guarantees
slug: delivery-guarantees
section: system-design
description: At least once ek send aur ek retry se 2 deliveries ho sakti hain, at most once bina retry ke 1 attempt rehta hai, aur idempotent consumer effect ko 1 rakhta hai.
tags: [delivery, retry, idempotency]
code: none
---

## Why it matters

Timeout yeh nahi batata ki message pahuncha ya raaste mein kho gaya. Aap dubara bhejo to consumer use do baar dekh sakta hai. Aap dubara na bhejo to khoi hui send phir nahi jaati. Interviewer teen amal poochta hai: message do baar aa sakta hai, message kho sakta hai, ya effect ek baar hota hai. Asli job mein paise wala kaam do baar nahi chalna chahiye, jabki ek sample metric ka kho jana chal sakta hai. Is lesson mein 1 send aur 1 retry milkar 2 possible deliveries banti hain, aur bina retry 1 attempt rehta hai.

## Definition

At-most-once ka matlab hai message kho sakta hai kyunki retry 0 hai. At-least-once ka matlab hai message do baar aa sakta hai kyunki timeout ke baad retry hota hai, isliye handler ko do baar chalne pe safe hona chahiye. Exactly-once in practice ka matlab hai path bhale do baar deliver kare, par consumer key yaad rakh kar effect ko sirf ek baar chalata hai.

Ack kaam se pehle ho aur process crash ho jaye, to kaam kho sakta hai — yeh at-most-once ke kareeb hai. Ack kaam ke baad ho aur ack se pehle crash ho, to broker message dubara deta hai — yeh at-least-once hai. Queue ek buffer hai jahan competing consumers mein se ek worker message leta hai. Pub/sub mein har subscription ko copy milti hai, aur har subscriber ko apni retry handle karni hoti hai. Kafka, RabbitMQ, aur SQS teenon pe yahi sawal rehta hai: kya retry duplicate kar sakta hai, aur kya consumer duplicate ko chhodta hai.

| Guarantee | Mechanism | Duplicate risk | Loss risk | Best fit |
| --- | --- | --- | --- | --- |
| At-most-once | Ack before work, retry = 0 | None (1 attempt) | Yes, on crash/drop | Telemetry, sample metrics |
| At-least-once | Ack after work, retry >= 1 | Yes (2+ deliveries) | No (until DLQ/TTL) | Emails, indexing, logs |
| Effectively-once | At-least-once + dedup key | Absorbed by store | No | Payments, inventory, ledger |

## Example

Brute ka matlab pehla seedha tarika hai: at-most-once, jahan producer ek baar bhejta hai (retry 0) aur consumer kaam se pehle ack karta hai. Message raaste mein ya crash pe kho sakta hai, par duplicate kabhi nahi hota.

Better ka matlab at-least-once hai: consumer kaam ke baad ack karta hai aur timeout pe producer retry karta hai. Send 1 aur retry 1 milkar 2 deliveries bana sakte hain. Message khota nahi, par bina dedup ke payment ya debit do baar chal sakta hai.

Optimal ka matlab hai at-least-once delivery ke saath consumer-side idempotency key store. Delivery path phir bhi 2 baar bhej sakta hai, lekin consumer database transaction ke andar `message_id` check karta hai, isliye effect ek hi baar hota hai.

:::diagram
title: At-least-once delivery with idempotent consumer
caption: Producer retries on timeout, delivering msg_42 twice to the broker, while the consumer deduplication ledger ensures only one side effect runs.
node: producer | Producer (retry=1)
node: broker | Broker Queue (ack-after-work) | producer
node: consumer | Consumer Handler | broker
node: ledger | Dedup Ledger (msg_42) | consumer
link: producer | broker | 1 send + 1 retry
link: broker | consumer | 2 deliveries
link: consumer | ledger | 1 committed effect
:::

Consumer aur broker ka reliability contract YAML mein aise define hota hai:

```yaml
consumer_policy:
  topic: payment-events
  ack_mode: manual_after_commit
  max_retries: 3
  retry_backoff_ms: 500
  dead_letter_topic: payment-events-dlq
  dedup_store: postgres_unique_key
```

Consumer ek atomic transaction mein `processed_messages` table check aur insert karta hai:

```sql illustrative
BEGIN;
INSERT INTO processed_messages (message_id, processed_at)
VALUES ('msg_42', NOW())
ON CONFLICT (message_id) DO NOTHING;
-- Proceed with ledger debit only if 1 row was inserted
COMMIT;
```

| Metric | Assumption | Result |
| --- | --- | --- |
| At-most-once attempts | 1 send + 0 retries | 1 attempt (0 duplicates, loss possible) |
| At-least-once deliveries | 1 send + 1 retry on timeout | Up to 2 deliveries per message |
| Effectively-once side effects | 2 deliveries + `ON CONFLICT DO NOTHING` | 1 committed effect |
| Dedup lookup overhead | 1 primary-key index check per event | +1 to +3 ms per message |
| Dedup storage (30 days) | 1M events/day × 64 B/key × 30 days | 1.92 GB |

## Dry run

Maan lo producer `msg_42` bhejta hai. Broker use queue mein rakhta hai aur consumer ko deta hai. Consumer payment debit karta hai par ack bhejne se pehle network timeout ho jaata hai. Broker ack na milne pe `msg_42` dubara deliver karta hai (total 2 deliveries). Consumer transaction shuru karta hai aur `processed_messages` mein `msg_42` insert karne ki koshish karta hai. `ON CONFLICT DO NOTHING` 0 rows return karta hai kyunki `msg_42` pehle se committed hai. Consumer doosra debit skip karta hai aur broker ko ack bhej deta hai. Effect ek hi baar hua.

## Common mistakes

- At-most-once ke 1 attempt ko is baat ka proof maan lena ki consumer ne message dekh liya.
- Retry pe kaam dubara chala dena aur sirf broker setting dekh kar use exactly-once keh dena.
- Kafka, RabbitMQ, ya SQS ka naam bol kar guarantee khatam samajh lena.
- Ack ko kaam se pehle bhej dena, phir crash ke baad data loss pe hairaan hona.
- Pub/sub fanout ko exactly-once ka shortcut maan lena; har subscriber ko apni retry handle karni hoti hai.

## Summary

- **At-most-once.** Retry 0 hai, isliye 1 attempt hota hai aur khoi hui send phir nahi jaati.
- **At-least-once.** Timeout pe retry hota hai (1 send + 1 retry = 2 possible deliveries), isliye handler ko idempotent hona chahiye.
- **Effectively-once.** Delivery path at-least-once rehta hai, par consumer dedup key store karke duplicate effect rok deta hai.
- **Ack timing.** Kaam se pehle ack loss laata hai; kaam ke baad ack duplicate laata hai.
- **Broker vs consumer.** Queue ya pub/sub transport deta hai; side-effect guarantee consumer ke database transaction se banti hai.

## Practice

1. Agar send 1 hai aur timeout ke baad producer 2 retries karta hai, to at-least-once mein kitni deliveries possible hain?

:::answer
3 deliveries. Ek initial send aur do retries milkar 3 attempts banti hain. Agar consumer idempotent nahi hai to side effect 3 baar chal sakta hai.
:::

2. 1 attempt is baat ko kyun prove nahi karta ki consumer ne message process kar liya?

:::answer
At-most-once mein retry 0 hota hai, isliye sirf 1 send attempt hoti hai. Agar woh packet network mein drop ho jaye ya consumer ack ke baad crash kare, to delivery kabhi repeat nahi hoti.
:::

3. At-least-once delivery mein payment double-charge rokne ke liye consumer kya karta hai?

:::answer
Consumer usi database transaction mein ek unique `message_id` ko `processed_messages` table mein insert karta hai. Conflict aane par woh business logic skip karke sirf broker ko ack bhej deta hai.
:::

## Interview Q&A

:::qa
At-least-once aur at-most-once ka farq kya hai?
---
At-most-once mein retry 0 hota hai: message kho sakta hai par duplicate nahi hota. At-least-once mein timeout ya failure pe retry hota hai, isliye 1 send aur 1 retry se consumer ko 2 deliveries mil sakti hain, aur handler ko duplicate-safe hona padta hai.
:::

:::qa
Exactly-once in practice kaise achieve hota hai?
---
Network ke paar pure exactly-once delivery impossible hai kyunki ack kabhi bhi kho sakta hai. Amal mein hum at-least-once delivery ko consumer-side idempotency key (`processed_messages` unique constraint) ke saath jodte hain, taaki duplicate delivery pe side effect zero rahe.
:::

:::qa
Ack kaam se pehle bhejne aur kaam ke baad bhejne mein kya farq hai?
---
Kaam se pehle ack bhejne pe agar worker crash kare to broker message delete kar chuka hota hai aur kaam kho jaata hai (at-most-once). Kaam ke baad ack bhejne pe crash ke baad broker message phir deliver karta hai (at-least-once).
:::

:::qa
Queue aur pub/sub mein delivery guarantees kaise alag hoti hain?
---
Queue mein competing consumers mein se ek worker message leta hai, jabki pub/sub mein har subscription ko apni copy milti hai. Dono mein har delivery path pe retry se duplicate aa sakta hai, isliye har subscriber ko apna dedup check chahiye.
:::

:::qa
Dead Letter Queue (DLQ) delivery guarantees mein kab kaam aati hai?
---
Jab ek poison message baar-baar fail ho aur max retries paar kar le, to at-least-once queue block ho sakti hai. DLQ us message ko alag move kar deti hai taaki baaki healthy messages ruk na jaayein aur baad mein debug ho sake.
:::

## Problems

Ab yeh padho. Yeh AWS, PostgreSQL, HTTP, MDN, aur Redis ke pages hain jin pe yeh course khada hai.

1. [Amazon SQS at-least-once delivery](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/standard-queues.html#standard-queues-at-least-once-delivery)
2. [Amazon SQS dead-letter queues](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-dead-letter-queues.html)
3. [PostgreSQL INSERT ON CONFLICT](https://www.postgresql.org/docs/current/sql-insert.html)
4. [HTTP idempotent methods (RFC 9110)](https://www.rfc-editor.org/rfc/rfc9110.html#name-idempotent-methods)
5. [Redis streams consumer groups](https://redis.io/docs/latest/develop/data-types/streams/)
6. [MDN HTTP retry and status codes](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status)
