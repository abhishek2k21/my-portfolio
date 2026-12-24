---
title: "Notifications"
slug: notifications
section: system-design-cases
description: "One event becomes one job per channel. A repeated event id sends once."
tags: ["notifications","queue","dedupe"]
code: none
---

## Why it matters

A domain event—such as "order shipped"—is a single fact, whereas notifying the customer may fan out into three separate deliveries: a mobile push, an email, and an SMS. If the API sends those notifications inline during the request, a slow SMTP server or flaky push gateway stalls the caller, and an upstream retry ends up spamming the customer with duplicate emails.

Separating event ingestion from channel delivery solves both problems. The API persists the event once and enqueues per-channel jobs, while a deduplication check keyed by event ID ensures retries never send the same notification twice.

## Requirements

The system must accept an incoming domain event once and deliver notifications across whichever channels the user has enabled (such as push, email, and SMS). A repeated delivery of the same `event_id` must not notify the user a second time.

If one channel fails—for example, an email provider times out—only that channel should retry, without re-triggering channels that already succeeded. The API must return as soon as the event is durably stored and queued, not after every phone or inbox receives the message. Template localization, user preference UIs, and marketing campaign scheduling are out of scope for this design so we can focus on reliable fan-out and deduplication.

## Estimates

Assume 100 domain events per second, each fanning out to 3 notification channels. That produces 300 channel jobs per second arriving on the queue—three times the raw event rate.

| Assumption | Value |
| --- | --- |
| Events per second | 100 |
| Channels per event | 3 |
| Jobs per second | 300 |
| Duplicate deliveries of one id | 1 send |

Each job payload is tiny (a few hundred bytes of IDs and template variables), so the real bottleneck is external provider latency rather than queue bandwidth. Deduplication state requires one key or row per `(event_id, channel)` pair retained for the length of the retry window. Adding a fourth channel immediately raises the arrival rate to 400 jobs per second, so adjust the channel multiplier before scaling worker pools.

## High-level design

The notification API validates the incoming payload, records the event in the durable event store, and publishes one message per target channel onto the message queue before returning `202 Accepted` to the caller. Channel-specific workers (push worker, email worker, SMS worker) independently consume their respective queues, check deduplication state, read current user preferences, and call external providers.

:::diagram
title: One event, a job per channel
caption: The API records the event and returns. A queue feeds a worker per channel. A second delivery of the same event id does not send again.
lane: API | event store | queue
lane: queue | push worker
lane: queue | email worker
:::

Isolating each channel into its own queue or topic ensures a backlog or outage in the email provider never starves time-sensitive push notifications.

## Deep dive

To guarantee at-most-once user-facing delivery across queue retries, persist the event ID first and track delivery state per `(event_id, channel)`. When a worker picks up a job, it checks whether `(event_id, channel)` is already marked sent; if so, it acknowledges the queue message and skips the provider call.

A subtle race occurs if a worker crashes *after* calling the external email API but *before* marking the pair as done in the dedupe store: on retry, a naive worker would send a second email. To close that gap, claim the `(event_id, channel)` key in an `IN_PROGRESS` state (via a conditional insert or Redis `SET NX`) before calling the provider, and pass `(event_id, channel)` as the provider's own `Idempotency-Key` header whenever the provider supports it.

Keeping per-channel messages separate is equally important. If one combined job attempted to send push, email, and SMS sequentially, an SMS timeout would fail the job and cause a retry that re-sends the push notification. Separate queues also allow independent rate limiting, exponential backoff, and dead-letter queues (DLQ) per provider: when an external SMTP relay throttles traffic, email jobs can back off and land in a DLQ for inspection without delaying urgent push alerts. Finally, check user notification preferences and opt-out flags at *send time* inside the worker rather than freezing them at enqueue time, so a user who unsubscribes while a backlog drains will not receive an unwanted email.

## Trade-offs

Returning `202 Accepted` as soon as the event is stored keeps the API fast and resilient to third-party outages, at the cost of asynchronous delivery latency—users receive the email seconds or minutes later depending on queue depth. Waiting synchronously for every provider would tie API availability to the slowest external dependency.

Maintaining a deduplication store adds an extra read and conditional write per job, which is a small price to prevent embarrassing duplicate alerts during network retries. Skipping deduplication is simpler and faster to build, until the first queue redelivery or upstream timeout spams users.

Separating queues per channel prevents head-of-line blocking and avoids re-running succeeded channels on partial failure, at the cost of operating more worker deployments and per-channel dead-letter queues.

## Summary

- Separate the domain event (a single fact) from channel deliveries (one job per channel).
- 100 events per second across 3 channels equals 300 channel jobs per second on the queue.
- Return from the API as soon as the event is durably stored and queued, not after external providers respond.
- Deduplicate on `(event_id, channel)` so retries never send the same notification twice.
- Isolate channels into separate messages and read user opt-out preferences at send time.

## Practice

1. What is 100 events per second times 3 channels, and what does it measure?

:::answer
300 notification jobs per second, which is the arrival rate entering the delivery queues.
:::

2. When should the notification API return success to the caller?

:::answer
As soon as the event is durably stored and the per-channel jobs are enqueued—not after external email or push providers confirm delivery.
:::

3. How do workers prevent a queue retry from sending a duplicate notification?

:::answer
By checking and claiming `(event_id, channel)` in the deduplication store (and passing an idempotency key to the external provider when supported) before sending.
:::

## Interview Q&A

:::qa
Why is the queue arrival rate 300 jobs per second instead of 100?
---
Each incoming event fans out into one independent job per enabled channel. With 3 channels per event, 100 events per second becomes 300 jobs per second.
:::

:::qa
Why put a message queue between the API and the push/email providers?
---
External providers are slow and periodically fail or rate-limit. A queue decouples API latency from third-party reliability and enables bounded retries with backoff.
:::

:::qa
How do you deduplicate notifications when the queue delivers a message twice?
---
Store `(event_id, channel)` in a deduplication table or Redis key with a conditional insert before sending. A second worker sees the existing record and skips sending.
:::

:::qa
Why publish separate queue messages per channel instead of one job for all three?
---
If a single job handles all channels and email fails, retrying that job would either re-send push and SMS or require complex partial-state tracking. Separate messages isolate failures cleanly.
:::

:::qa
When should the worker check a user's opt-out preferences?
---
At send time, right before calling the provider. Preferences cached at enqueue time can go stale if a user unsubscribes while jobs are waiting in a backlog.
:::

## Problems

Review these reference docs for the load balancers, caches, queues, and storage primitives used across this design.

1. [Elastic Load Balancing](https://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/how-elastic-load-balancing-works.html)
2. [CloudFront](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Introduction.html)
3. [SQS](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/welcome.html)
4. [DynamoDB partitions](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.Partitions.html)
5. [PostgreSQL high availability](https://www.postgresql.org/docs/current/high-availability.html)
6. [HTTP semantics](https://www.rfc-editor.org/rfc/rfc9110.html)
7. [HTTP status codes](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status)
8. [Redis client-side caching](https://redis.io/docs/latest/develop/use/client-side-caching/)
