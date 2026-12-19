---
title: "Backpressure and dead-letter queues"
slug: backpressure-dlq
section: system-design
description: "Bounded queues, load shedding (429/503), poison pill isolation, aur DLQ retry math."
tags: ["backpressure","dlq","poison"]
code: none
---

## Why it matters

Jab producers workers se zyada tezi se kaam bhejne lagein, toh ek unbounded queue memory bhar kar crash ho jaati hai ya hours-long latency backlog bana deti hai. Backpressure ka matlab hai ek clear capacity limit rakhna aur excess load ko `429`/`503` se reject karna taaki system zinda rahe. Doosri taraf, agar ek malformed message (poison pill) har baar crash kare aur queue mein wapas aata rahe, toh worker usi ko retry karne mein phansa rehta hai. Dead-letter queue (DLQ) `maxReceiveCount` retries ke baad us message ko alag kar deti hai taaki baaki traffic chalta rahe.

## Definition

Backpressure ek mechanism hai jisse downstream consumers apni capacity se zyada aane wale load ko slow down ya shed karte hain.

Bounded queue mein ek fixed maximum depth ya in-flight concurrency limit hoti hai; limit bharne par producer ko `429 Too Many Requests` ya `503 Service Unavailable` (`Retry-After`) milta hai (load shedding). Poison message woh corrupt ya invalid payload hai jo worker code mein deterministic failure ya crash trigger karta hai aur retry karne par bhi kabhi succeed nahi hota. Dead-letter queue (DLQ) ek separate queue hai jahan `maxReceiveCount` failed attempts ke baad poison messages move kar diye jaate hain taaki main queue block na ho.

Requirement yeh hai: burst traffic par memory aur p99 latency ko bound karo, aur failing messages ko infinite retry loop se nikaal kar inspectable DLQ mein bhejo.

## Example

Brute ka matlab pehla seedha tarika hai. Brute design mein in-memory queue unbounded hoti hai aur worker har failed message ko turant infinite loop mein re-enqueue karta hai. Spike aane par RAM OOM-kill hoti hai aur ek single poison pill saare worker threads ko 100% CPU par freeze kar deta hai.

Better ka matlab ek step aage hai, lekin ek kharabi ke saath. Better design mein ek external queue (SQS/Kafka) lagti hai jo memory crash rok leti hai, lekin na admission limit hoti hai aur na DLQ. Backlog minutes se hours tak badh jaata hai aur poison messages weeks tak retry hote rehte hain.

Optimal ka matlab bounded admission + exponential backoff + `maxReceiveCount` DLQ redrive policy hai. Neeche diya gaya diagram normal processing, backpressure rejection, aur DLQ isolation dikhata hai.

:::diagram
title: Bounded queue sheds excess and isolates poison pills
caption: Normal messages flow through the bounded queue to workers. Excess arrivals are shed with 429, and poison messages move to the DLQ after 3 attempts.
lane: Producer | Bounded Queue (max 2000) | Worker Pool | Dead-Letter Queue (DLQ)
:::

Neeche ek realistic SQS + worker consumer configuration contract hai jo bounded concurrency aur DLQ threshold define karta hai:

```yaml
queue_consumer:
  main_queue: "orders-events"
  max_queue_depth: 2000
  worker_concurrency: 40
  visibility_timeout_seconds: 30
  redrive_policy:
    dead_letter_target_arn: "arn:aws:sqs:ap-south-1:123456:orders-events-dlq"
    max_receive_count: 3
```

Jab queue depth `2000` reach kar jaaye, toh ingress gateway backpressure signal ke roop mein `429` return karta hai:

```http
POST /events/ingest HTTP/1.1
Host: api.example.com

HTTP/1.1 429 Too Many Requests
Retry-After: 5
Content-Type: application/json

{"error": "QUEUE_SATURATED", "queueDepth": 2000, "maxDepth": 2000}
```

Ab queue backlog aur DLQ retry math dekho jab producer 1,000 msg/s bhej raha ho aur worker pool 400 msg/s drain kar sakta ho:

| Metric | Assumption | Result |
| --- | --- | --- |
| Net arrival surplus | 1,000 msg/s in - 400 msg/s out | +600 msg/s backlog growth |
| Unbounded queue (60s spike) | 60s * 600 msg/s = 36,000 queued | 90s drain lag (`36,000 / 400`) + OOM risk |
| Bounded queue (`maxDepth: 2,000`) | Fills in `2,000 / 600` = 3.33 s | Excess 600 msg/s shed via `429`; max lag <= 5 s |
| Poison pill without DLQ | 1 bad msg retried infinitely every 30s | Permanently consumes 1 worker slot & poll budget |
| Poison pill with `maxReceiveCount: 3` | 3 attempts * 30s visibility timeout | Isolated to DLQ in 90s; 0 ongoing worker waste |

Trade-off yeh hai: bounded queue + load shedding kuch requests ko `429` se reject karta hai, lekin existing accepted requests ki p99 latency <= 5s aur service stability bachaata hai. DLQ `maxReceiveCount` bahut chhota (jaise `1`) rakhne se transient DB glitches par valid messages bhi DLQ mein ja sakte hain; `3–5` retries with backoff transient errors ko recover hone ka mauka dete hain.

## Dry run

Maan lo `orders-events` queue ki `max_queue_depth` `2,000` hai aur worker pool `400 msg/s` process karta hai. Ek flash sale mein traffic `1,000 msg/s` ho jaata hai. Har second `600` extra messages queue mein judte hain, isliye 3.33 seconds mein depth `2,000` par pahunch jaati hai. Iske baad gateway naye arrivals par `429 Too Many Requests` (`Retry-After: 5`) bhejta hai. Queue mein pehle se pade 2,000 messages agle `2,000 / 400 = 5 seconds` mein drain ho jaate hain.

Isi beech ek malformed JSON event aata hai. Worker 1 use parse karne par crash/fail karta hai. 30s visibility timeout ke baad message dubara visible hota hai (`receiveCount = 2`), phir fail hota hai, aur teesri baar (`receiveCount = 3`) fail hote hi broker use `orders-events-dlq` mein move kar deta hai. Main queue bina ruke baaki events process karti rehti hai.

## Common mistakes

- Unbounded in-memory queues banana; spike ke dauran memory exhaust hokar poora service process crash ho jaata hai.
- DLQ ke bina infinite retries chalana, jisse ek poison pill worker capacity aur logs ko hamesha ke liye jam kar deta hai.
- `429` ya `503` backpressure response par `Retry-After` header na bhejna, jisse clients turant retry karke retry storm bana dete hain.
- DLQ mein gire messages par alerting aur redrive tooling na rakhna; DLQ silent graveyard nahi, triage queue honi chahiye.

## Summary

- **Bounded capacity.** Queue depth aur concurrency ko cap karo; excess traffic ko `429`/`503` + `Retry-After` se shed karo taaki p99 lag bounded rahe.
- **Backlog math.** 1,000 msg/s inflow aur 400 msg/s drain par `max_queue_depth: 2,000` 3.33s mein bharta hai aur max lag 5s par cap rehta hai.
- **DLQ isolation.** `maxReceiveCount: 3` ke baad poison messages ko DLQ mein bhejo taaki main queue block na ho.
- **Transient vs permanent.** 3–5 retries with backoff transient network glitches handle karte hain; deterministic parse/schema bugs DLQ mein isolate hote hain.
- **Redrive loop.** DLQ depth par alert lagao, bug fix karo, aur phir DLQ messages ko main queue mein replay (redrive) karo.

Agla chapter Bloom filters dekhta hai jo chhoti bit array se disk lookups bachate hain.

## Practice

1. Agar producer 1,000 msg/s bhej raha hai, workers 400 msg/s drain karte hain, aur `max_queue_depth` 2,000 hai, toh queue kitne seconds mein full hogi aur full queue drain hone mein kitna waqt lagega?

:::answer
Net growth `1,000 - 400 = 600 msg/s` hai, isliye queue `2,000 / 600 = 3.33 seconds` mein full hogi. Full hone par 2,000 messages ko 400 msg/s par drain karne mein `2,000 / 400 = 5 seconds` lagte hain.
:::

2. `maxReceiveCount` ko `1` rakhne ka kya nuksan hai?

:::answer
Agar `maxReceiveCount = 1` ho, toh ek chhote transient error (jaise 200 ms ka DB timeout ya network blip) par bhi valid message bina retry hue seedha DLQ mein chala jaayega.
:::

3. Load shedding mein `429 Too Many Requests` ke saath `Retry-After` header bhejna kyun zaroori hai?

:::answer
Bina `Retry-After` ke clients turant millisecond ke andar retry kar sakte hain, jisse upstream load aur badh jaata hai (retry storm). `Retry-After` clients ko back off karne ka exact signal deta hai.
:::

4. Kafka jaise log-based broker mein ek partition par poison pill aane se SQS se alag kya risk hota hai?

:::answer
Kafka partition strictly ordered hota hai: agar consumer offset commit kiye bina ek poison message par retry loop mein phans jaaye, toh us partition ke peeche ke saare valid messages block (head-of-line blocking) ho jaate hain jab tak use DLQ topic par produce karke offset aage na badhaya jaaye.
:::

## Interview Q&A

:::qa
Backpressure aur rate limiting mein kya farq hai?
---
Rate limiting client/tenant quota enforce karta hai (jaise 100 req/min per API key), chahe backend free ho. Backpressure system ki real-time saturation par based hota hai: jab queue depth ya thread pool full ho jaaye, toh downstream upstream ko slow down ya `429`/`503` signal deta hai.
:::

:::qa
Dead-letter queue (DLQ) mein message jaane ke baad operational workflow kya hota hai?
---
(1) CloudWatch/Prometheus alert trigger hota hai jab `dlq_depth > 0`, (2) engineer DLQ payload aur error stack trace inspect karta hai, (3) bug fix deploy ya bad record sanitize karta hai, aur (4) redrive job chala kar messages ko wapas main queue mein replay karta hai.
:::

:::qa
SQS visibility timeout aur `maxReceiveCount` kaise kaam karte hain?
---
Jab worker ek message receive karta hai, woh `visibilityTimeout` (jaise 30s) ke liye doosre workers se chhup jaata hai. Agar worker crash ho ya delete na kare, toh 30s baad message wapas visible hota hai aur `ApproximateReceiveCount` badhta hai. Jab count `maxReceiveCount` (jaise 3) cross karta hai, SQS use DLQ mein move kar deta hai.
:::

:::qa
Unbounded queue lagane se system par kya asar padta hai?
---
Spike par queue millions of items jama kar leti hai, jisse memory OOM crash ho sakti hai ya processing lag hours tak pahunch jaata hai. Jab tak response banta hai, user timeout kar chuka hota hai aur wasted work badh jaata hai.
:::

:::qa
Non-blocking reactive backpressure aur HTTP `429` load shedding mein kab kaunsa use hota hai?
---
Single process ya streaming pipeline (gRPC streams, TCP, Kafka consumers) mein consumer `pause()` / pull-demand se producer ko slow karta hai. Stateless HTTP APIs mein server excess requests hold nahi kar sakta, isliye bounded queue bharne par turant `429` ya `503` return karke load shed karta hai.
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
