---
title: "Backpressure and dead-letter queues"
slug: backpressure-dlq
section: system-design
description: "Bounded queues, load shedding (429/503), poison pill isolation, and DLQ retry math."
tags: ["backpressure","dlq","poison"]
code: none
---

## Why it matters

When producers send work faster than workers can drain it, an unbounded queue exhausts memory and crashes the process or builds up an hours-long backlog. Backpressure enforces a strict capacity limit and sheds excess load with `429` or `503` so the system stays healthy. Meanwhile, if a malformed message (a poison pill) crashes a worker and keeps re-entering the queue, it wastes worker slots forever. A dead-letter queue (DLQ) isolates that message after `maxReceiveCount` failed attempts so healthy traffic keeps flowing.

## Definition

Backpressure is the mechanism by which a downstream consumer slows down or sheds incoming load when it reaches capacity.

A bounded queue caps maximum queue depth or in-flight concurrency; once full, the ingress rejects excess arrivals with `429 Too Many Requests` or `503 Service Unavailable` plus `Retry-After` (load shedding). A poison message is a corrupt or invalid payload that triggers a deterministic failure and never succeeds on retry. A dead-letter queue (DLQ) is a separate queue where poison messages are moved after `maxReceiveCount` failed deliveries so they cannot block the main queue.

The requirement is clear: bound memory and p99 queue lag during traffic spikes, and isolate failing messages into an inspectable DLQ instead of looping forever.

## Example

Brute means the first naive approach. In a brute design, an in-memory queue is unbounded and workers re-enqueue every failed message immediately in an infinite loop. Traffic spikes trigger OOM kills, and a single poison pill pins worker CPU at 100%.

Better means an improved step that still leaves a flaw. In a better design, an external broker (SQS/Kafka) prevents OOM crashes, but there is no admission cap and no DLQ. Queue lag grows from seconds to hours, and poison messages keep retrying for days.

Optimal means bounded admission + exponential backoff + a `maxReceiveCount` DLQ redrive policy. The diagram below shows normal flow, load shedding, and DLQ isolation.

:::diagram
title: Bounded queue sheds excess and isolates poison pills
caption: Normal messages flow through the bounded queue to workers. Excess arrivals are shed with 429, and poison messages move to the DLQ after 3 attempts.
lane: Producer | Bounded Queue (max 2000) | Worker Pool | Dead-Letter Queue (DLQ)
:::

Below is a realistic SQS consumer configuration defining bounded concurrency and a DLQ redrive policy:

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

When `queueDepth` hits `2000`, the ingress gateway signals backpressure with `429 Too Many Requests`:

```http
POST /events/ingest HTTP/1.1
Host: api.example.com

HTTP/1.1 429 Too Many Requests
Retry-After: 5
Content-Type: application/json

{"error": "QUEUE_SATURATED", "queueDepth": 2000, "maxDepth": 2000}
```

Now check the backlog and DLQ math when producers send 1,000 msg/s and workers drain 400 msg/s:

| Metric | Assumption | Result |
| --- | --- | --- |
| Net arrival surplus | 1,000 msg/s in - 400 msg/s out | +600 msg/s backlog growth |
| Unbounded queue (60s spike) | 60s * 600 msg/s = 36,000 queued | 90s drain lag (`36,000 / 400`) + OOM risk |
| Bounded queue (`maxDepth: 2,000`) | Fills in `2,000 / 600` = 3.33 s | Excess 600 msg/s shed via `429`; max lag <= 5 s |
| Poison pill without DLQ | 1 bad msg retried infinitely every 30s | Permanently consumes 1 worker slot & poll budget |
| Poison pill with `maxReceiveCount: 3` | 3 attempts * 30s visibility timeout | Isolated to DLQ in 90s; 0 ongoing worker waste |

The trade-off has two sides. A bounded queue with load shedding rejects excess requests with `429`, but preserves <= 5s p99 lag and system stability for accepted work. Setting `maxReceiveCount` too low (such as `1`) sends transient DB-glitch messages straight to the DLQ; `3–5` attempts with backoff let transient errors recover while isolating true poison pills.

## Dry run

Suppose `orders-events` has `max_queue_depth: 2000` and workers drain `400 msg/s`. During a flash sale, arrivals jump to `1,000 msg/s`. Every second adds `600` net messages, so the queue fills to `2,000` in `3.33 seconds`. From that moment, the gateway returns `429 Too Many Requests` (`Retry-After: 5`) to new arrivals. The 2,000 accepted messages drain in `2,000 / 400 = 5 seconds`.

Meanwhile, one malformed JSON event enters the queue. Worker 1 fails to parse it. After the 30s visibility timeout, the message becomes visible again (`receiveCount = 2`), fails again, and on the third failure (`receiveCount = 3`) the broker moves it to `orders-events-dlq`. The main queue continues processing healthy events uninterrupted.

## Common mistakes

- Using unbounded in-memory queues; during traffic spikes, memory exhausts and crashes the entire process.
- Running infinite retries without a DLQ, allowing one poison pill to pin worker capacity and flood logs indefinitely.
- Returning `429` or `503` without a `Retry-After` header, causing clients to retry immediately and trigger a retry storm.
- Treating the DLQ as a silent graveyard with no alerting or redrive tooling; DLQs require alerts, triage, and replay.

## Summary

- **Bounded capacity.** Cap queue depth and concurrency; shed excess traffic with `429`/`503` + `Retry-After` to bound p99 lag.
- **Backlog math.** At 1,000 msg/s in and 400 msg/s out, `max_queue_depth: 2,000` fills in 3.33s and caps drain lag at 5s.
- **DLQ isolation.** Move poison messages to a DLQ after `maxReceiveCount: 3` so healthy traffic is never blocked.
- **Transient vs permanent.** 3–5 retries with backoff absorb transient glitches; deterministic parse/schema bugs are isolated in the DLQ.
- **Redrive loop.** Alert on DLQ depth, deploy the fix, and replay (redrive) messages back into the main queue.

The next chapter looks at Bloom filters, which use a compact bit array to avoid unnecessary disk lookups.

## Practice

1. If producers send 1,000 msg/s, workers drain 400 msg/s, and `max_queue_depth` is 2,000, how fast does the queue fill and how long does a full queue take to drain?

:::answer
Net growth is `1,000 - 400 = 600 msg/s`, so the queue fills in `2,000 / 600 = 3.33 seconds`. Once full, draining 2,000 messages at 400 msg/s takes `2,000 / 400 = 5 seconds`.
:::

2. What is the downside of setting `maxReceiveCount` to `1`?

:::answer
With `maxReceiveCount = 1`, even a brief transient error (such as a 200 ms DB timeout or network blip) sends a valid message straight to the DLQ without a single retry.
:::

3. Why is sending a `Retry-After` header with `429 Too Many Requests` critical during load shedding?

:::answer
Without `Retry-After`, clients often retry immediately in milliseconds, amplifying upstream load (a retry storm). `Retry-After` tells clients exactly how long to back off.
:::

4. Why is a poison pill even more dangerous in an ordered Kafka partition than in SQS?

:::answer
A Kafka partition is strictly ordered: if a consumer loops on a poison message without advancing its offset, every valid message behind it on that partition is blocked (head-of-line blocking) until the bad record is routed to a DLQ topic and the offset commits.
:::

## Interview Q&A

:::qa
What is the difference between backpressure and rate limiting?
---
Rate limiting enforces a fixed quota per client or tenant (e.g., 100 req/min per API key) regardless of backend load. Backpressure is driven by real-time system saturation: when a queue or worker pool fills up, downstream signals upstream to slow down or sheds load with `429`/`503`.
:::

:::qa
What is the operational workflow after messages land in a DLQ?
---
(1) An alert fires when `dlq_depth > 0`, (2) an engineer inspects the payload and error stack trace, (3) a bug fix is deployed or malformed data is repaired, and (4) a redrive job replays the DLQ messages back into the main queue.
:::

:::qa
How do SQS visibility timeout and `maxReceiveCount` work together?
---
When a worker pulls a message, it becomes invisible to other workers for `visibilityTimeout` seconds (e.g., 30s). If the worker crashes or fails to delete it, the message reappears after 30s and `ApproximateReceiveCount` increments. Once it exceeds `maxReceiveCount` (e.g., 3), SQS moves it to the DLQ.
:::

:::qa
What happens when a service uses an unbounded queue during a traffic spike?
---
The queue accumulates millions of items, either exhausting RAM and causing an OOM crash or creating hours of processing lag so responses finish long after clients have timed out.
:::

:::qa
When do you use pull-based backpressure vs HTTP `429` load shedding?
---
In streaming or stateful pipelines (gRPC streams, TCP, Kafka consumers), the consumer pauses or pulls only what it can handle. In stateless HTTP APIs, the server cannot hold connections open indefinitely, so it sheds excess requests immediately with `429` or `503`.
:::

## Problems

Read these next. They are the AWS, PostgreSQL, HTTP, MDN, and Redis docs behind this course.

1. [Elastic Load Balancing](https://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/how-elastic-load-balancing-works.html)
2. [CloudFront](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Introduction.html)
3. [SQS](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/welcome.html)
4. [DynamoDB partitions](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.Partitions.html)
5. [PostgreSQL high availability](https://www.postgresql.org/docs/current/high-availability.html)
6. [HTTP semantics](https://www.rfc-editor.org/rfc/rfc9110.html)
7. [HTTP status codes](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status)
8. [Redis client-side caching](https://redis.io/docs/latest/develop/use/client-side-caching/)
