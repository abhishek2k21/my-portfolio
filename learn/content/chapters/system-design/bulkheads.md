---
title: "Bulkheads"
slug: bulkheads
section: system-design
description: "Thread pool aur semaphore isolation se slow dependencies ka blast radius rokna aur cascading failures se bachna."
tags: ["bulkhead","pool","permits"]
code: none
---

## Why it matters

Ship mein watertight compartments (bulkheads) isliye hote hain taaki ek hisse mein paani bharne par poora jahaz na doobe. Microservices mein agar aapki saari downstream calls ek hi shared thread pool ya HTTP connection pool use karein, toh ek slow payment provider poore service ke 100 threads block kar sakta hai. Jab saare threads wahan phans jaate hain, toh healthy `/search` aur `/catalog` endpoints bhi 503 dene lagte hain. Bulkhead pattern har dependency ko alag capacity budget deta hai taaki ek dependency slow hone par baaki features normal chalte rahein.

## Definition

Bulkhead ek fault-isolation pattern hai jo shared resources (threads, connections, CPU, ya memory) ko alag-alag compartments mein baant ta hai taaki ek failing dependency baaki system ko starve na kare.

Do common implementations hain: (1) **Thread-pool bulkhead**, jahan har downstream dependency ko alag fixed worker thread pool milta hai, aur (2) **Semaphore bulkhead**, jahan in-flight concurrent calls ko ek atomic counter (`maxConcurrentCalls`) se cap kiya jaata hai bina extra thread context-switch ke.

Little's Law (`L = λ * W`) batata hai ki kyun slow dependencies pools bhar deti hain: agar concurrency `L` arrival rate `λ` aur latency `W` ka product hai, toh latency 20 ms se 5,000 ms (250x) hone par threads 250x zyada der tak busy rehte hain aur shared pool turant bhar jaata hai.

Requirement yeh hai: ek slow external dependency ke dauran bhi unrelated healthy endpoints apna normal throughput aur p99 latency maintain karein.

## Example

Brute ka matlab pehla seedha tarika hai. Brute design mein poori API service ek hi global Tomcat/Netty worker pool (100 threads) aur ek shared HTTP connection pool use karti hai. Payment gateway hang hote hi saare 100 threads payment timeouts par wait karne lagte hain aur `/search` bhi down ho jaata hai.

Better ka matlab ek step aage hai, lekin ek kharabi ke saath. Better design mein downstream calls par 5-second timeout lagaya jaata hai, par pool abhi bhi shared hai. 30 req/s ki slow payment calls (`30 * 5s = 150` concurrent slots) ab bhi poore 100-thread pool ko saturate kar deti hain.

Optimal ka matlab per-dependency bulkheads + tight timeouts + circuit breaker hai: Payments ko max `20` concurrent permits aur `Search` ko `60` permits milte hain. Neeche diya gaya diagram isolated lanes dikhata hai.

:::diagram
title: Bulkhead isolates payment slowness from search
caption: Payments and Search use separate permit pools. When Payments saturates its 20 slots, Search keeps serving requests using its own 60 slots.
lane: API Ingress | Payments Bulkhead (20 permits) | Payment Provider (5000 ms)
lane: API Ingress | Search Bulkhead (60 permits) | Search Index (10 ms)
:::

Neeche ek realistic Resilience4j / gateway bulkhead configuration contract hai:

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

Jab Payments bulkhead ke saare 20 permits busy hon, toh 21st request bina wait kiye fail-fast contract return karti hai:

```http
POST /payments/charge HTTP/1.1
Host: api.example.com

HTTP/1.1 503 Service Unavailable
Retry-After: 2
X-Bulkhead-Rejected: payments
Content-Type: application/json

{"error": "BULKHEAD_FULL", "dependency": "payments", "activeCalls": 20, "maxCalls": 20}
```

Ab Little's Law (`L = λ * W`) se shared pool vs isolated bulkhead ka math dekho (total capacity = 100 slots):

| Metric | Assumption | Result |
| --- | --- | --- |
| Healthy Payments concurrency | 30 req/s * 0.1s (100 ms) | `3` concurrent slots used |
| Degraded Payments concurrency | 30 req/s * 5.0s timeout | Needs `150` slots (exceeds 100 total!) |
| Shared pool impact on Search | Search needs 5 slots (`500 req/s * 0.01s`) | 0 slots free -> Search drops to 0 RPS (full outage) |
| Bulkhead (20 Payments / 60 Search) | Payments capped at 20 (`4` req/s succeed, rest `503`) | Search keeps all 60 slots -> serves 500 RPS at 10 ms |
| Memory overhead (semaphore) | 1 atomic counter per dependency | ~64 bytes RAM, 0 context-switch cost |

Trade-off yeh hai: bulkhead lagane se jab Payments normal ho aur achanak 25 payment requests aayein, toh 5 requests reject ho sakti hain bhale hi Search pool khaali pada ho (kam global utilization). Lekin yahi strict wall cascading failure rokti hai aur Search, Browse, aur Health checks ko 100% up rakhti hai.

## Dry run

Maan lo service mein Payments ke liye `20` permits aur Search ke liye `60` permits hain. Payment provider slow hokar `5,000 ms` (5s) lene lagta hai aur `30 req/s` traffic aa raha hai. Pehle 0.7 seconds mein Payments ke saare `20` permits occupy ho jaate hain. 21st payment request `max_wait_duration_ms: 0` dekhti hai aur `0.1 ms` mein `503 BULKHEAD_FULL` return karke slot free rakhti hai.

Isi dauran `500 req/s` Search traffic (`10 ms` latency) aata hai. Little's Law ke hisaab se Search ko sirf `500 * 0.01 = 5` concurrent permits chahiye, jo uske `60`-slot pool mein aaram se fit hota hai. Search users ko zero impact mehsoos hota hai.

## Common mistakes

- Saari outbound HTTP clients ke liye ek hi global connection pool ya thread pool share karna; ek slow endpoint sabko freeze kar deta hai.
- Bulkhead ke saath `max_wait_duration_ms` ko bahut bada (jaise `5000 ms`) rakhna; caller threads queue mein wait karte-karte upstream pool bhar dete hain.
- Sirf CPU/thread pool isolate karna aur shared DB connection pool bhool jaana; agar ek noisy tenant saare Postgres connections le le, toh wahan bhi bulkhead chahiye.
- Bulkhead saturation par metrics aur alerts na lagana; `BULKHEAD_FULL` rejections turant downstream degradation dikhate hain.

## Summary

- **Blast radius isolation.** Bulkhead har dependency ko alag thread ya semaphore pool deta hai taaki ek slow provider poora app na giraye.
- **Little's Law math.** `30 req/s * 5s` timeout = `150` slots; shared 100-slot pool mein yeh Search ko bhi 0 RPS par gira deta hai, jabki 20-slot bulkhead Search ke 60 slots bachaata hai.
- **Fail fast.** `max_wait_duration_ms: 0` rakhne se 21st call turant `503 BULKHEAD_FULL` dekar caller threads free rakhti hai.
- **Thread pool vs semaphore.** Semaphore bulkhead ~0 overhead deta hai (non-blocking/timeout-guarded calls ke liye); thread pool strict CPU/blocking isolation deta hai.
- **Utilization trade-off.** Strict pools idle capacity share nahi karte, par cascading outages rokne ke liye yeh keemat zaroori hai.

Agla chapter real-time chat architecture dekhta hai jahan persistent WebSocket connections aur fanout scale kiye jaate hain.

## Practice

1. Agar Payments endpoint par `30 req/s` aa rahi hain aur downstream latency `5 seconds` ho jaaye, toh Little's Law (`L = λ * W`) se kitne concurrent slots chahiye honge?

:::answer
`L = 30 req/s * 5 s = 150` concurrent slots. Agar total server pool 100 threads ka hai aur koi bulkhead nahi hai, toh yeh akela endpoint poora server saturate kar dega.
:::

2. Bulkhead configuration mein `max_wait_duration_ms: 0` rakhne ka kya fayda hai?

:::answer
Jab bulkhead full ho, toh incoming request queue mein wait karke upstream worker threads hold nahi karti; woh turant `503 BULKHEAD_FULL` ke saath fail-fast karti hai.
:::

3. Thread-pool bulkhead aur semaphore bulkhead mein kya farq hai?

:::answer
Thread-pool bulkhead har dependency ko alag OS/JVM threads deta hai (true async timeout aur CPU isolation, par context-switch aur memory overhead). Semaphore bulkhead sirf ek atomic permit counter se concurrency cap karta hai (minimal overhead, par blocking calls ko khud timeout enforce karna padta hai).
:::

4. Search endpoint `500 req/s` serve karta hai aur `10 ms` (0.01s) latency leta hai. Use average kitne concurrent permits chahiye?

:::answer
`L = 500 * 0.01 = 5` concurrent permits. `60` permits ka bulkhead Search ko peak bursts ke liye bhi 12x headroom deta hai.
:::

## Interview Q&A

:::qa
Bulkhead aur Circuit Breaker ek saath kaise kaam karte hain?
---
Bulkhead concurrency ko cap karta hai (e.g., max 20 in-flight calls) taaki slow dependency threads exhaust na kare. Circuit Breaker failure rate ya timeout spike dekh kar calls ko poore tarike se open (short-circuit) kar deta hai. Bulkhead slowness se bachaata hai; Circuit Breaker failing calls rokta hai.
:::

:::qa
Kya bulkhead sirf downstream HTTP calls ke liye hota hai?
---
Nahi. Bulkheads multi-tenant DB connection pools (Tenant A ko max 20 connections), Kafka consumer worker pools (high-priority vs low-priority topics), aur API Gateway routes par bhi lagaye jaate hain.
:::

:::qa
Bulkhead sizing kaise decide karte hain?
---
Little's Law se: `permits = target_RPS * expected_p99_latency_seconds` plus burst headroom (jaise 2x). Saath hi verify karo ki saare bulkheads ka sum host ke total threads/connections/RAM se kam rahe.
:::

:::qa
Bulkhead ka main trade-off kya hai?
---
Resource fragmentation: jab Payments idle ho aur Search par spike aaye, toh Search Payments ke unused permits nahi le sakta. Lekin yeh lower peak utilization cascading outage se bachne ke liye acceptable trade-off hai.
:::

:::qa
Shared DB connection pool mein noisy-neighbor problem bulkhead se kaise solve hoti hai?
---
Per-tenant ya per-priority-tier connection pools (ya PgBouncer pools) configure karke—jaise batch analytics ko max 10 DB connections aur checkout API ko 50 dedicated connections dena.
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
