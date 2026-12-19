---
title: Queues
slug: queues
section: system-design
description: "A queue decouples producers from slow consumers. Under a 300-job backlog draining at 25/sec, drain time is 12 seconds."
tags: [queue, backlog, drain]
code: none
---

## Why it matters

If an API handler waits synchronously for a slow downstream job—such as generating a PDF, resizing video, or sending an email—the user waits too, and connection pools exhaust under traffic spikes. Placing a queue between the producer and consumer lets the HTTP call return `202 Accepted` immediately while workers process the backlog asynchronously. In a system design interview, you must quantify queue depth, drain time, and failure handling. Under a simple lesson model—an arrival burst reaching depth `3` and a `300`-job backlog draining at `25` jobs/sec—the backlog clears in `12` seconds.

## Definition

A message queue is a durable buffer that decouples **producers** (which enqueue work) from **consumers** (which dequeue and execute work):

- **Queue depth:** The number of pending messages currently sitting in the buffer. Depth grows whenever the arrival rate exceeds the consumer completion rate.
- **Drain time:** `ceil(depth / completion_rate)` seconds—how long it takes the consumer pool to clear a backlog once new arrivals stop or drop below capacity. A queue does not speed up individual jobs; it shifts latency from the synchronous request path onto the buffer.
- **At-least-once delivery:** A broker may deliver the same message more than once (for example, if a consumer crashes before acknowledging). Handlers must be **idempotent** so duplicate deliveries produce no duplicate side effects.
- **Dead-letter queue (DLQ):** A quarantine queue where poison messages (messages that fail repeatedly) are moved after `max_receives` retries so they do not block healthy messages behind them.

## Example

In an interview, walk through **brute**, **better**, and **optimal**:

- **Brute:** Execute the slow job synchronously inside the HTTP request thread. If a job takes `800 ms` and `300` requests arrive in a burst, request threads block, timeouts cascade, and the user stares at a spinner.
- **Better:** Offload jobs to an in-memory queue inside the web server process. The API responds fast, but a process restart loses all pending jobs, and you cannot scale consumers independently of the web tier.
- **Optimal:** Use a **durable distributed queue** (such as SQS or RabbitMQ) with **visibility timeouts**, **idempotent consumers**, **autoscaled worker pools**, and a **DLQ** for poison messages. Producers return `202 Accepted` with a job ID, and workers drain the backlog at a predictable rate.

:::diagram
title: Producer decouples from slow consumer via durable queue and DLQ
caption: Producers enqueue jobs and return 202 Accepted immediately. Workers pull batches, acknowledge on success, and route repeated failures to a dead-letter queue.
lane: api producer | durable queue | worker pool | dead-letter queue
:::

Here is the HTTP async job contract, SQS-style queue configuration, and consumer message envelope:

```http
POST /v1/exports HTTP/1.1
Host: api.example.com
Content-Type: application/json

{ "account_id": "acct_901", "format": "csv" }
```

```json
{
  "job_id": "job_7741",
  "status": "ACCEPTED",
  "status_url": "/v1/exports/job_7741"
}
```

```yaml
queue:
  name: exports-jobs
  visibility_timeout_sec: 30
  message_retention_sec: 345600
  receive_wait_time_sec: 20
  redrive_policy:
    dead_letter_target: exports-jobs-dlq
    max_receive_count: 5
```

| Metric | Assumption | Result |
| --- | --- | --- |
| Peak burst depth | Events `+1, +1, +1, -1, +1, -1` | Max depth = `3`, final depth = `2` |
| Backlog drain time | `300` queued jobs, `25` jobs/sec drain | `ceil(300 / 25) = 12` seconds |
| Slower consumer drain | `300` queued jobs, `20` jobs/sec drain | `ceil(300 / 20) = 15` seconds |
| Poison message quarantine | `max_receive_count = 5`, `30 s` visibility | Routed to DLQ after `~150 s` max |
| Producer HTTP latency | Enqueue only (`2 ms` broker ACK) | `202 Accepted` in `< 10 ms` |

## Dry run

Trace a burst of six enqueue/dequeue events followed by a 300-job backlog drain. First, three consecutive enqueue events (`+1, +1, +1`) raise queue depth to `1`, `2`, and `3`, setting peak depth to `3`. A worker dequeues one job (`-1`), dropping depth to `2` while peak remains `3`. Another enqueue (`+1`) brings depth back to `3`, and a final dequeue (`-1`) leaves depth at `2`. Now suppose `300` export jobs accumulate during a spike while the worker pool completes `25` jobs/sec. Dividing `300 / 25` gives exactly `12` seconds (`ceil((300 + 25 - 1) / 25) = 12`) to drain the backlog. If one worker crashes mid-job, its `30 s` visibility timeout expires, the broker redelivers the message to another worker, and after `5` failed attempts the poison message moves to `exports-jobs-dlq`.

## Common mistakes

- Telling the client the job is `COMPLETED` when the queue has only accepted the message (`202 Accepted`).
- Writing non-idempotent consumers under at-least-once delivery, causing duplicate emails or double charges on retry.
- Retrying poison messages indefinitely at the head of the queue without a Dead-Letter Queue (DLQ).
- Assuming a queue increases raw processing throughput; it only buffers overflow and smooths bursts.
- Setting `visibility_timeout` shorter than the worker's p99 processing time, triggering premature duplicate deliveries.

## Summary

- **Decoupling:** A queue buffers work so producers finish on `202 Accepted` without waiting for slow consumers.
- **Peak vs. final depth:** Tracking `+1, +1, +1, -1, +1, -1` hits a peak depth of `3` even though the final depth is `2`.
- **Drain math:** Clearing `300` jobs at `25` jobs/sec takes `12` seconds; dropping to `20` jobs/sec stretches drain time to `15` seconds.
- **Idempotency:** At-least-once delivery means handlers can see the same message twice and must remain safe on replay.
- **DLQ isolation:** Route repeatedly failing poison messages to a dead-letter queue after `max_receive_count` attempts so healthy jobs keep flowing.

## Practice

1. For the event sequence `enqueue, enqueue, enqueue, dequeue, enqueue, dequeue`, what is the peak queue depth versus the final queue depth?

:::answer
The peak queue depth is `3` (reached after the third enqueue and again after the fourth enqueue), while the final queue depth is `2` after the last dequeue.
:::

2. A backlog of `300` jobs drains at `20` jobs/sec instead of `25` jobs/sec. How long does it take to drain?

:::answer
`15` seconds (`ceil(300 / 20) = 15`), up from `12` seconds at `25` jobs/sec.
:::

3. Why must a queue consumer be idempotent even when the producer only enqueued the job once?

:::answer
Distributed queues typically provide at-least-once delivery. If a worker crashes after completing side effects but before acknowledging (deleting) the message, or if the visibility timeout expires, the broker redelivers the message to another worker.
:::

## Interview Q&A

:::qa
What does the HTTP producer actually wait for when using a queue?
---
It waits only for the queue broker to durably accept and acknowledge the message, not for the consumer to finish executing the job. That lets the API return `202 Accepted` quickly while the client polls or listens for completion.
:::

:::qa
How do you calculate backlog drain time, and what happens if arrivals stay above capacity?
---
Drain time is `ceil(backlog_depth / consumer_rate)`. For `300` jobs at `25` jobs/sec, it is `12` seconds. If the arrival rate stays higher than `25` jobs/sec, the queue grows unboundedly until you autoscale consumers or apply backpressure/rate limiting at the producer.
:::

:::qa
What is a poison message and how do you prevent it from stalling the queue?
---
A poison message is a malformed or unprocessable job that fails on every attempt. Without isolation, retries keep putting it back for workers to choke on. You configure a `max_receive_count` (such as `5`) and a redrive policy that moves it to a Dead-Letter Queue (DLQ) for inspection.
:::

:::qa
What happens if `visibility_timeout` is set too low?
---
If a job takes `40` seconds to process but `visibility_timeout` is `30` seconds, the broker assumes the worker died and makes the message visible to a second worker at `t = 30 s`, causing two workers to run the same job concurrently.
:::

:::qa
Does adding a queue increase system throughput?
---
No. A queue does not process jobs faster; it absorbs traffic bursts so producers stay responsive and workers can process at a steady, sustainable rate. To raise throughput, you must scale the consumer pool or optimize the worker logic.
:::

## Problems

Read these official references on durable queues, visibility timeouts, and HTTP async responses:

1. [Amazon SQS Developer Guide](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/welcome.html)
2. [SQS Visibility Timeout](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-visibility-timeout.html)
3. [SQS Dead-Letter Queues](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-dead-letter-queues.html)
4. [HTTP 202 Accepted (MDN)](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/202)
5. [HTTP Semantics (RFC 9110)](https://www.rfc-editor.org/rfc/rfc9110.html)
6. [Redis Streams Introduction](https://redis.io/docs/latest/develop/data-types/streams/)
