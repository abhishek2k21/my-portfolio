---
title: "Bulkheads"
slug: bulkheads
section: system-design
description: "Thread pool and semaphore isolation to contain slow dependencies and prevent cascading failures."
tags: ["bulkhead","pool","permits"]
code: none
---

## Why it matters

Ships use watertight compartments (bulkheads) so a leak in one hull section does not sink the entire vessel. In microservices, if every downstream call shares a single thread pool or HTTP connection pool, one slow payment provider can tie up all 100 worker threads. Once all threads are blocked waiting on payment timeouts, healthy `/search` and `/catalog` endpoints also start returning `503`. The bulkhead pattern gives each dependency its own isolated capacity budget so unrelated features stay healthy during partial outages.

## Definition

A bulkhead is a fault-isolation pattern that partitions shared resources (threads, connections, CPU, or memory) into separate pools so one failing dependency cannot starve the rest of the system.

Two common forms exist: (1) a **thread-pool bulkhead**, which gives each dependency a dedicated fixed worker pool, and (2) a **semaphore bulkhead**, which caps in-flight concurrent calls with an atomic counter (`maxConcurrentCalls`) without thread context-switching overhead.

Little's Law (`L = λ * W`) explains why slow dependencies exhaust shared pools: concurrency `L` equals arrival rate `λ` times latency `W`. When latency jumps from 20 ms to 5,000 ms (250x), threads stay occupied 250x longer and quickly saturate a shared pool.

The requirement is clear: keep unrelated healthy endpoints at their normal throughput and p99 latency even while an external dependency degrades.

## Example

Brute means the first naive approach. In a brute design, the entire API service shares one global worker pool (100 threads) and one HTTP connection pool. As soon as the payment gateway stalls, all 100 threads block on payment calls and `/search` goes down too.

Better means an improved step that still leaves a flaw. In a better design, a 5-second timeout is added to outbound calls, yet the pool remains shared. At 30 req/s, slow payment calls (`30 * 5s = 150` concurrent slots) still saturate all 100 threads.

Optimal means per-dependency bulkheads + tight timeouts + circuit breakers: Payments gets at most `20` concurrent permits while Search gets `60` dedicated permits. The diagram below shows the isolated lanes.

:::diagram
title: Bulkhead isolates payment slowness from search
caption: Payments and Search use separate permit pools. When Payments saturates its 20 slots, Search keeps serving requests using its own 60 slots.
lane: API Ingress | Payments Bulkhead (20 permits) | Payment Provider (5000 ms)
lane: API Ingress | Search Bulkhead (60 permits) | Search Index (10 ms)
:::

Below is a realistic Resilience4j / gateway bulkhead configuration contract:

```yaml
bulkheads:
  payments:
    type: semaphore
    max_concurrent_calls: 20
    max_wait_duration_ms: 0
    timeout_ms: 1500
  search:
    type: semaphore
    max_concurrent_calls: 60
    max_wait_duration_ms: 10
    timeout_ms: 300
```

When all 20 Payments permits are occupied, the 21st request fails fast without queuing:

```http
POST /payments/charge HTTP/1.1
Host: api.example.com

HTTP/1.1 503 Service Unavailable
Retry-After: 2
X-Bulkhead-Rejected: payments
Content-Type: application/json

{"error": "BULKHEAD_FULL", "dependency": "payments", "activeCalls": 20, "maxCalls": 20}
```

Now check the Little's Law (`L = λ * W`) math comparing a shared 100-slot pool against isolated bulkheads:

| Metric | Assumption | Result |
| --- | --- | --- |
| Healthy Payments concurrency | 30 req/s * 0.1s (100 ms) | `3` concurrent slots used |
| Degraded Payments concurrency | 30 req/s * 5.0s timeout | Needs `150` slots (exceeds 100 total!) |
| Shared pool impact on Search | Search needs 5 slots (`500 req/s * 0.01s`) | 0 slots free -> Search drops to 0 RPS (full outage) |
| Bulkhead (20 Payments / 60 Search) | Payments capped at 20 (`4` req/s succeed, rest `503`) | Search keeps all 60 slots -> serves 500 RPS at 10 ms |
| Memory overhead (semaphore) | 1 atomic counter per dependency | ~64 bytes RAM, 0 context-switch cost |

The trade-off has two sides. With strict bulkheads, if Payments experiences a brief spike to 25 healthy requests while Search is idle, 5 payment requests are rejected even though global capacity exists (lower overall utilization). Yet that strict boundary prevents cascading failures and keeps Search, Browse, and Health checks 100% available.

## Dry run

Suppose Payments has `20` permits and Search has `60` permits. The payment provider degrades to `5,000 ms` (5s) latency while receiving `30 req/s`. Within 0.7 seconds, all `20` Payments permits are occupied. The 21st payment request sees `max_wait_duration_ms: 0` and fails fast in `0.1 ms` with `503 BULKHEAD_FULL`, keeping caller threads free.

Meanwhile, `500 req/s` of Search traffic (`10 ms` latency) arrives. By Little's Law, Search needs only `500 * 0.01 = 5` concurrent permits, which fits comfortably inside its `60`-slot bulkhead. Search users experience zero degradation.

## Common mistakes

- Sharing a single global HTTP connection pool or worker pool across all outbound dependencies; one slow endpoint freezes everything.
- Setting a large `max_wait_duration_ms` (e.g., `5000 ms`) on a bulkhead, causing caller threads to pile up waiting in the queue.
- Isolating HTTP thread pools while leaving a shared database connection pool unprotected from a noisy tenant or batch job.
- Failing to alert on `BULKHEAD_FULL` rejections, which are an early signal of downstream latency degradation.

## Summary

- **Blast radius isolation.** Bulkheads give each dependency its own thread or semaphore pool so one slow provider cannot sink the entire service.
- **Little's Law math.** `30 req/s * 5s` timeout = `150` slots; in a shared 100-slot pool this starves Search to 0 RPS, whereas a 20-slot bulkhead preserves Search's 60 slots.
- **Fail fast.** Setting `max_wait_duration_ms: 0` returns `503 BULKHEAD_FULL` immediately instead of holding caller threads.
- **Thread pool vs semaphore.** Semaphores add ~0 overhead for non-blocking/timeout-guarded calls; thread pools provide strict CPU and blocking isolation.
- **Utilization trade-off.** Isolated pools cannot borrow idle capacity from neighbors, a worthwhile cost to prevent cascading outages.

The next chapter covers real-time chat architecture, scaling persistent WebSocket connections and message fanout.

## Practice

1. If the Payments endpoint receives `30 req/s` and downstream latency rises to `5 seconds`, how many concurrent slots does it require by Little's Law (`L = λ * W`)?

:::answer
`L = 30 req/s * 5 s = 150` concurrent slots. On a 100-thread server without a bulkhead, this single dependency saturates the entire process.
:::

2. Why is `max_wait_duration_ms: 0` useful in a bulkhead configuration?

:::answer
When the bulkhead is full, incoming requests fail fast with `503 BULKHEAD_FULL` instead of queuing and holding upstream worker threads hostage.
:::

3. How does a thread-pool bulkhead differ from a semaphore bulkhead?

:::answer
A thread-pool bulkhead assigns dedicated OS/JVM threads per dependency (enabling true async timeouts and CPU isolation, at higher memory/context-switch cost). A semaphore bulkhead caps concurrency with an atomic counter (near-zero overhead, but relies on the client enforcing its own I/O timeouts).
:::

4. Search serves `500 req/s` at `10 ms` (0.01s) latency. How many concurrent permits does it use on average?

:::answer
`L = 500 * 0.01 = 5` concurrent permits. A `60`-permit bulkhead gives Search 12x headroom for traffic bursts.
:::

## Interview Q&A

:::qa
How do Bulkheads and Circuit Breakers complement each other?
---
A bulkhead caps concurrency (e.g., max 20 in-flight calls) so a slow dependency cannot exhaust threads. A circuit breaker monitors failure/timeout rates and trips open to short-circuit calls entirely. Bulkheads contain slowness; circuit breakers stop hammering broken dependencies.
:::

:::qa
Are bulkheads only for outbound HTTP calls?
---
No. Bulkheads are also used for multi-tenant database connection pools (capping Tenant A at 20 connections), Kafka consumer worker pools (isolating high-priority vs batch topics), and API Gateway route quotas.
:::

:::qa
How do you size a bulkhead?
---
Use Little's Law: `permits = target_RPS * expected_p99_latency_seconds` plus burst headroom (e.g., 2x). Also verify that the sum of all bulkheads stays safely below the host's total thread, connection, and memory limits.
:::

:::qa
What is the main trade-off of the bulkhead pattern?
---
Resource fragmentation: if Payments is idle while Search spikes, Search cannot borrow unused Payments permits. Lower peak utilization is accepted in exchange for preventing cascading failures.
:::

:::qa
How does a bulkhead solve the noisy-neighbor problem in a shared database pool?
---
By configuring per-tenant or per-workload connection pools (e.g., in PgBouncer)—for instance, capping analytical batch jobs at 10 DB connections while reserving 50 dedicated connections for checkout traffic.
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
