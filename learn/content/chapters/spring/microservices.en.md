---
title: Microservices
slug: microservices
section: spring
description: Microservices with RestClient timeouts, Idempotency-Key before retry, exponential backoff + jitter, circuit breakers, Sagas, and Kafka outbox.
tags: [microservices, restclient, idempotency, resilience4j, kafka]
code: java
template: concept
---

## Why it matters

When order and payment share one process and one database, a slow payment stall freezes order creation too. Splitting them into independent services lets each own its own data, but introduces network failures, timeouts, and duplicate-charge risks on retries.

Interviewers expect you to explain database-per-service, `RestClient` connect/read timeouts, **why `Idempotency-Key` must come before retrying `POST /charges`**, exponential backoff with jitter, circuit breakers, Sagas (no 2PC), and the transactional outbox pattern with Kafka.

Where you'll see this in a real job: `OrderController` delegates to `OrderService`, which persists the order and calls `PayClient` (`POST /charges`) with an `Idempotency-Key` header, bounded timeouts, and a circuit breaker—or publishes an outbox event to Kafka for eventual consistency.

## Definition

Think of a food court: the billing counter and the dosa stall are separate counters with their own registers. If the dosa stall slows down, the billing counter does not freeze—they communicate through numbered order slips (`Idempotency-Key`) so a repeated slip never cooks two dosas.

A microservice is an independently deployable application that owns one business capability and its private database, communicating with other services over HTTP (`RestClient`) or asynchronous events (Kafka).

## How it works

### Dependency setup: Boot 4.2.0 vs Boot 3.x

```xml
<!-- Spring Boot 4.2.0 (Boot 3.x uses spring-boot-starter-web instead of webmvc) -->
<dependency><groupId>org.springframework.boot</groupId><artifactId>spring-boot-starter-webmvc</artifactId></dependency>
<dependency><groupId>io.github.resilience4j</groupId><artifactId>resilience4j-spring-boot3</artifactId></dependency>
<dependency><groupId>org.springframework.kafka</groupId><artifactId>spring-kafka</artifactId></dependency>
```

### Real call chain, timeouts, and `Idempotency-Key` before retry

Never hardcode a fake `"placed"` response without calling the collaborator. In a real call chain, `OrderController` calls `OrderService.placeOrder(cmd)`, which saves the `PENDING` order in its own DB, calls `PayClient.charge(...)` over `RestClient` (with separate connect `200ms` and read `500ms` timeouts on `SimpleClientHttpRequestFactory`), and marks the order `PAID` or `FAILED`.

**Critical rule:** `POST /charges` is **not** naturally idempotent. If `Pay` charges the card and the response times out at `500ms`, a blind retry would charge the customer twice! Always send an `Idempotency-Key` header (e.g., `idem-ord-501`) and store processed keys in a server-side dedupe store so replaying the same key returns the original stored result.

### Exponential backoff + jitter and Circuit Breaker

- **Retry with backoff + jitter:** Wire Resilience4j `Retry` (`maxAttempts(3)`, `IntervalFunction.ofExponentialRandomBackoff(200, 2)`) around idempotent calls. Jitter spreads retry bursts so recovering services are not hit in a synchronized thundering herd.
- **Circuit Breaker:** Tracks recent failures in a sliding window. In **CLOSED**, calls flow normally; once failures cross a threshold (e.g., 50%), it trips **OPEN** and fails fast without calling `Pay`; after a wait duration, **HALF-OPEN** sends a few probe requests to decide whether to close again.

### Saga (no 2PC) and Kafka Transactional Outbox

Two-phase commit (2PC) across microservices locks databases and destroys availability. Instead, use a **Saga** for **eventual consistency**: each service commits locally and triggers the next step (or runs a compensating action like `refundCharge` on failure). To avoid dual-write bugs (DB commit succeeds, Kafka send fails), write the order and an `outbox_events` row in the **same `@Transactional` DB commit**, then publish to Kafka:

```java
@Service
class OrderOutboxService {
    private final OrderRepo orders;
    private final OutboxRepo outbox;
    OrderOutboxService(OrderRepo orders, OutboxRepo outbox) { this.orders = orders; this.outbox = outbox; }

    @Transactional
    OrderView place(String orderId, int amount) {
        orders.save(new OrderRow(orderId, "PENDING"));
        outbox.save(new OutboxEvent("orders.placed", orderId, amount));
        return new OrderView(orderId, "PENDING");
    }
}

@Component
class OrderKafkaBridge {
    private final KafkaTemplate<String, String> kafka;
    OrderKafkaBridge(KafkaTemplate<String, String> kafka) { this.kafka = kafka; }

    void publish(String orderId, String payload) {
        kafka.send("orders.placed", orderId, payload);
    }

    @KafkaListener(topics = "orders.placed", groupId = "pay-group")
    void onOrderPlaced(String payload) {
        // Dedupe by orderId / Idempotency-Key before charging
    }
}
```

| | Monolith | Microservices (Sync `RestClient` + Saga/Kafka) |
| --- | --- | --- |
| Data ownership | Shared database | Database per service (no cross-service SQL) |
| Failure isolation | One stall can freeze the process | Timeouts, Circuit Breaker, exponential backoff + jitter |
| Consistency | Single ACID transaction | Saga + Transactional Outbox (eventual consistency, no 2PC) |
| Safe retries | In-process method call | `Idempotency-Key` + dedupe store before retry |

## Example

First, the real `OrderController -> OrderService -> PayClient` call chain with `RestClient` timeouts and `Idempotency-Key`:

```java
@RestController
class OrderController {
    private final OrderService orders;
    OrderController(OrderService orders) { this.orders = orders; }

    @PostMapping("/orders")
    OrderView place(@RequestBody OrderCmd cmd) {
        return orders.place(cmd.orderId(), cmd.amount());
    }
}

class PayClient {
    private final RestClient rest;
    PayClient() {
        var factory = new SimpleClientHttpRequestFactory();
        factory.setConnectTimeout(Duration.ofMillis(200));
        factory.setReadTimeout(Duration.ofMillis(500));
        this.rest = RestClient.builder().baseUrl("http://pay.internal").requestFactory(factory).build();
    }

    String charge(String idempotencyKey, String orderId, int amount) {
        return rest.post().uri("/charges")
            .header("Idempotency-Key", idempotencyKey)
            .body(new ChargeReq(orderId, amount))
            .retrieve().body(String.class);
    }
}
```

Next, `RetryChargeDemo` is a runnable JDK 21 program that wires real exponential backoff + jitter around a flaky `PayService` with an `Idempotency-Key` dedupe store:

```java RetryChargeDemo.java run
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.ThreadLocalRandom;

public class RetryChargeDemo {
    // Simulated Pay service with Idempotency-Key dedupe store
    static class PayService {
        private final Map<String, String> dedupeStore = new ConcurrentHashMap<>();
        private int calls = 0;

        String charge(String idempotencyKey, String orderId, int amount) {
            calls++;
            // Simulate transient 503 on first two network attempts
            if (calls <= 2) {
                throw new RuntimeException("503 Service Unavailable");
            }
            // Dedupe store guarantees same Idempotency-Key never double-charges
            return dedupeStore.computeIfAbsent(idempotencyKey,
                k -> "{\"orderId\":\"" + orderId + "\",\"amount\":" + amount + ",\"status\":\"paid\"}");
        }
    }

    static String callWithBackoffAndJitter(PayService pay, String key, String orderId, int amount)
            throws InterruptedException {
        int maxAttempts = 3;
        long baseMs = 40;
        for (int attempt = 1; attempt <= maxAttempts; attempt++) {
            try {
                return pay.charge(key, orderId, amount);
            } catch (RuntimeException ex) {
                if (attempt == maxAttempts) throw ex;
                long expDelay = baseMs * (1L << (attempt - 1));
                long jitter = ThreadLocalRandom.current().nextLong(5, 20);
                System.out.println("attempt " + attempt + " failed: " + ex.getMessage() + " (backoff+jitter)");
                Thread.sleep(expDelay + jitter);
            }
        }
        throw new IllegalStateException("unreachable");
    }

    public static void main(String[] args) throws Exception {
        PayService pay = new PayService();
        String key = "idem-ord-501";
        String first = callWithBackoffAndJitter(pay, key, "ord-501", 250);
        System.out.println(first);
        // Replaying the same Idempotency-Key returns the stored result without charging again
        String replay = pay.charge(key, "ord-501", 250);
        System.out.println("same-key-replay=" + replay.equals(first));
    }
}
```

**Expected output**

```output
attempt 1 failed: 503 Service Unavailable (backoff+jitter)
attempt 2 failed: 503 Service Unavailable (backoff+jitter)
{"orderId":"ord-501","amount":250,"status":"paid"}
same-key-replay=true
```

Next, `CircuitBreakerDemo` shows how a circuit breaker trips `OPEN` after consecutive failures, fast-fails, and recovers via `HALF-OPEN`:

```java CircuitBreakerDemo.java run
public class CircuitBreakerDemo {
    enum State { CLOSED, OPEN, HALF_OPEN }

    static class Breaker {
        State state = State.CLOSED;
        int failures = 0;
        final int threshold = 2;

        String call(boolean downstreamHealthy) {
            if (state == State.OPEN) {
                return "fast-fail (OPEN)";
            }
            if (!downstreamHealthy) {
                failures++;
                if (state == State.HALF_OPEN || failures >= threshold) {
                    state = State.OPEN;
                }
                return "503 -> state=" + state;
            }
            failures = 0;
            state = State.CLOSED;
            return "200 OK -> state=" + state;
        }

        void halfOpenProbe() {
            if (state == State.OPEN) state = State.HALF_OPEN;
        }
    }

    public static void main(String[] args) {
        // Demonstrates CLOSED -> OPEN -> HALF_OPEN -> CLOSED transitions
        Breaker cb = new Breaker();
        System.out.println(cb.call(false));
        System.out.println(cb.call(false));
        System.out.println(cb.call(true)); // blocked while OPEN
        cb.halfOpenProbe();
        System.out.println(cb.call(true)); // probe succeeds -> CLOSED
    }
}
```

**Expected output**

```output
503 -> state=CLOSED
503 -> state=OPEN
fast-fail (OPEN)
200 OK -> state=CLOSED
```

Try it yourself. Why must `PayService` check `dedupeStore` by `Idempotency-Key` *before* charging the card?

:::answer
If the first POST /charges succeeded on the server but the HTTP response was lost or timed out, the client's retry sends the same Idempotency-Key. Checking dedupeStore returns the stored "paid" JSON instead of charging the customer a second time.
:::

## Common mistakes

- Retrying `POST /charges` without an `Idempotency-Key` and server-side dedupe store—causing duplicate charges on read timeouts.
- Retrying in a tight `while` loop with no max attempts, exponential backoff, or jitter—amplifying outages.
- Omitting a circuit breaker, letting slow downstream calls exhaust all caller threads.
- Assuming 2PC distributed transactions work cleanly across microservices instead of Sagas and eventual consistency.
- Dual-writing to DB and Kafka without a transactional outbox, losing events if the app crashes between DB commit and `kafka.send()`.

## Summary

- **Database per service.** Order and Pay own separate schemas; communicate over `RestClient` or Kafka, never shared SQL tables.
- **Idempotency first.** Always send `Idempotency-Key` and check a dedupe store before retrying `POST /charges`.
- **Resilience.** Pair separate connect/read timeouts with bounded exponential backoff + jitter (`RetryChargeDemo`) and a Circuit Breaker (`CLOSED -> OPEN -> HALF-OPEN`).
- **Sagas over 2PC.** Coordinate multi-service workflows via Sagas with compensating actions and eventual consistency.
- **Kafka Outbox.** Write domain rows + outbox events in one `@Transactional` commit before publishing to Kafka.

The next course is Low Level Design, where we model clean classes, interfaces, and design patterns.

## Practice

1. `OrderService` sends `POST /charges` with `Idempotency-Key: idem-ord-777`, `Pay` charges the card, and the response times out at `500ms`. The retry sends the same key. What should `Pay` do?

:::answer
Pay looks up idem-ord-777 in its dedupe store, finds the already-completed charge record, and returns the original 200 JSON response without charging the customer again.
:::

2. Why does a Circuit Breaker transition to `OPEN` after repeated `503` errors, and what happens in `HALF-OPEN`?

:::answer
OPEN fails fast locally without hitting the struggling downstream service, protecting threads and giving Pay time to recover. After the wait duration, HALF-OPEN allows a small number of probe requests; if they succeed, it returns to CLOSED, otherwise it trips back to OPEN.
:::

## Interview Q&A

:::qa
Why must Idempotency-Key come before retrying POST /charges?
---
POST /charges is not idempotent. If Pay processes the charge but the network drops before the 200 response reaches Order, a retry without an Idempotency-Key creates a second charge. Storing the key with the response in a dedupe store ensures retries return the original result safely.
:::

:::qa
How do exponential backoff, jitter, and a circuit breaker work together?
---
Exponential backoff doubles the wait between bounded retries (e.g., 200ms, 400ms), and jitter adds randomness so multiple callers do not retry at the exact same millisecond. If failures persist past a threshold, the circuit breaker trips OPEN to fail fast and protect caller threads until HALF-OPEN probes succeed.
:::

:::qa
Why avoid 2PC across microservices, and how do Saga + Kafka Outbox solve it?
---
Two-phase commit (2PC) holds locks across network boundaries and hurts availability. A Saga uses local ACID transactions plus compensating actions for eventual consistency. Writing to an outbox table in the same @Transactional commit as the domain entity guarantees no events are lost before Kafka publishing.
:::

### Say this in the interview:

- "Before retrying any non-idempotent `POST /charges`, we require an `Idempotency-Key` header backed by a dedupe store so timeout retries never double-charge."
- "We bound `RestClient` with separate connect/read timeouts, wire exponential backoff with jitter, and use a Circuit Breaker (`CLOSED -> OPEN -> HALF-OPEN`) to fail fast."
- "We avoid 2PC across services and instead use Sagas with compensating actions and a Kafka transactional outbox for eventual consistency."
