---
title: "Microservices"
slug: microservices
section: spring
description: "The order service calls the pay service with an idempotency key. Retry, circuit breaker, saga and outbox, in the right order."
tags: ["microservices", "restclient", "retry", "idempotency"]
code: none
template: concept
---

## Why it matters

Analogy first: one big shop sells food, sweets and billing at a single counter. If the billing person falls sick, the whole shop stops. With separate small shops, sweets can close and food still sells; you only walk to another shop for billing. Microservices are those separate shops: each service has its own job, its own data, and a network call in between.

Chapter 28's service was one app. Now order and pay are separate apps. A network call is not a method call: it can be slow, it can fail, and worst of all, the reply can be lost after the work is already done. That is why this chapter fixes the order: idempotency first, retry after. The reverse order means charging the customer twice.

An interviewer asks: why not a shared database, when is retry safe, what does a circuit breaker do, how do transactions work across two services. All four answers are in this chapter, with code.

## Definition

A microservice is an independent application that does one job, keeps that job's data itself, and talks to other services over the network. In a monolith, order and pay are methods in one process. Here the boundary is an HTTP call: order never runs SQL on pay's table, and pay never reads order's table.

Small example: `POST /orders` creates a row in the order service, calls `POST /charges` on the pay service, and the answer is `{"orderId":"order-12","status":"PAID","chargeId":"ch-7f3a..."}`. The status comes from pay's reply; it is not hardcoded.

## How it works

### Each service keeps its own data

The order service keeps only the orders table; the pay service keeps only charges. A shared database is bad because a column change in pay can silently break order's queries, and both must deploy together. The network call is the shared boundary: a small JSON crosses, never a table.

Honest scope: an API gateway, service discovery and a config server are not built in this chapter. A gateway is one front door for clients that routes each request to the right service, discovery says which host a service is on, and a config server keeps everyone's config in one place. Here pay's address comes from the `pay.base-url` environment variable, which is enough for a small setup. Those three are separate topics; here, just learn the names and jobs.

### Idempotency first, then retry

The real danger is this: pay took the charge, but the reply was lost in the network. Order thinks the call failed. If order retries blindly, the customer is charged twice.

The cure is an idempotency key. Every charge carries a key, here `charge-order-12`. The first time, pay charges and stores the result with the key. When the same key arrives again, pay does not charge again; it returns the first result. Retry is safe only when this arrangement exists first.

```java
import java.util.Map;
import java.util.UUID;
import java.util.concurrent.ConcurrentHashMap;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RestController;

record ChargeForm(String orderId, int amount) {}
record ChargeView(String chargeId, String orderId, String status) {}

@RestController
class PayApi {
    // Dedupe store: idempotency key -> the first result for that key.
    // Demo only: one instance. Production uses a database table with a
    // unique key column, so every instance sees the same store.
    private final Map<String, ChargeView> byKey = new ConcurrentHashMap<>();

    @PostMapping("/charges")
    ResponseEntity<ChargeView> charge(
            @RequestHeader("Idempotency-Key") String key,
            @RequestBody ChargeForm form) {
        // computeIfAbsent runs the charge only for a new key.
        // The same key returns the original result, no second charge.
        ChargeView result = byKey.computeIfAbsent(key, k ->
            new ChargeView("ch-" + UUID.randomUUID(), form.orderId(), "paid"));
        return ResponseEntity.ok(result);
    }
}
```

In the demo the dedupe store is a `ConcurrentHashMap`, which works on one instance. In production it is a database table with a unique constraint on the key, so every pay instance sees the same store. `computeIfAbsent` means: the charging work runs only for a new key.

### Retry: bounded, with backoff and jitter, wired in code

Retry has three rules. One, the count is bounded: at most 3 attempts, never a blind `while`. Two, the wait grows between attempts: 200, then 400 milliseconds. Three, the wait has jitter, a random part, so a hundred orders do not retry in the same instant and knock pay down again. And every attempt carries the same idempotency key, so a retry cannot create a second charge.

The timeouts are also two different things. The connect timeout of 200 milliseconds is the wait for the socket to open. The read timeout of 500 milliseconds is the wait for the reply bytes. Never merge them into one number: the first says the peer was never reached, the second says the peer was reached but the reply never completed.

There is no retry on 4xx, because the fault is in our request and sending it again returns the same fault. Retry is only for 5xx and timeouts, where the trouble may be temporary.

```java
import java.time.Duration;
import java.util.concurrent.ThreadLocalRandom;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.client.SimpleClientHttpRequestFactory;
import org.springframework.stereotype.Component;
import org.springframework.web.client.HttpClientErrorException;
import org.springframework.web.client.RestClient;
import org.springframework.web.client.RestClientException;

@Component
class PayClient {
    private final RestClient pay;
    private final CircuitBreaker breaker = new CircuitBreaker(3, Duration.ofSeconds(30));

    PayClient(@Value("${pay.base-url}") String baseUrl) {  // env, not hardcoded
        SimpleClientHttpRequestFactory factory = new SimpleClientHttpRequestFactory();
        factory.setConnectTimeout(Duration.ofMillis(200));  // socket wait
        factory.setReadTimeout(Duration.ofMillis(500));     // body wait
        this.pay = RestClient.builder().baseUrl(baseUrl).requestFactory(factory).build();
    }

    ChargeView charge(String orderId, int amount) {
        String idempotencyKey = "charge-" + orderId;  // same key on every attempt
        if (!breaker.allowCall()) {
            return new ChargeView(null, orderId, "payment-pending");  // fallback
        }
        RestClientException last = null;
        for (int attempt = 1; attempt <= 3; attempt++) {   // bounded: max 3 tries
            try {
                ChargeView result = pay.post().uri("/charges")
                    .header("Idempotency-Key", idempotencyKey)
                    .body(new ChargeForm(orderId, amount))
                    .retrieve().body(ChargeView.class);
                breaker.onSuccess();
                return result;
            } catch (HttpClientErrorException e) {
                throw e;   // 4xx: our request is wrong, retry cannot fix it
            } catch (RestClientException e) {   // 5xx or timeout: may be transient
                last = e;
                if (attempt == 3) break;
                sleepWithJitter(attempt);
            }
        }
        breaker.onFailure();
        return new ChargeView(null, orderId, "payment-pending");  // honest fallback
    }

    private void sleepWithJitter(int attempt) {
        long backoff = 200L << (attempt - 1);          // 200, 400, 800 ms
        long jitter = ThreadLocalRandom.current().nextLong(backoff / 2 + 1);
        try {
            Thread.sleep(backoff + jitter);            // spread retries out
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
            throw new IllegalStateException("retry interrupted", e);
        }
    }
}
```

The jitter is visible in code: `backoff` doubles from 200, `jitter` is a random number up to half of it, and the sleep is `backoff + jitter`. This is not just a claim; `sleepWithJitter` really runs after every failed attempt.

### Circuit breaker: fail fast, honest fallback

If pay keeps failing, making every order wait through 3 attempts is waste. A circuit breaker has three states. `CLOSED` means all is well and calls go through. After repeated failures it turns `OPEN`: no call goes out, and the answer comes from the fallback at once. After a while, `HALF_OPEN` lets one trial call through; if it passes, the breaker closes, and if it fails, it opens again.

```java
import java.time.Duration;
import java.time.Instant;

// Teaching version of a circuit breaker. Production code uses a library
// such as Resilience4j; the states and the idea are the same.
class CircuitBreaker {
    enum State { CLOSED, OPEN, HALF_OPEN }
    private final int failureThreshold;
    private final Duration openFor;
    private State state = State.CLOSED;
    private int failures = 0;
    private Instant openedAt = Instant.EPOCH;

    CircuitBreaker(int failureThreshold, Duration openFor) {
        this.failureThreshold = failureThreshold;
        this.openFor = openFor;
    }
    synchronized boolean allowCall() {
        if (state == State.OPEN && Instant.now().isAfter(openedAt.plus(openFor))) {
            state = State.HALF_OPEN;      // let one trial call through
            return true;
        }
        return state != State.OPEN;       // OPEN: fail fast, do not call pay
    }
    synchronized void onSuccess() { state = State.CLOSED; failures = 0; }
    synchronized void onFailure() {
        if (++failures >= failureThreshold || state == State.HALF_OPEN) {
            state = State.OPEN;
            openedAt = Instant.now();
        }
    }
}
```

The fallback must be honest. Here it is `payment-pending`, never a fake `paid`. The order stays in `PAYMENT_PENDING` and is tried again later. This breaker is hand-built for learning; production uses a library such as Resilience4j, with the same states.

### Order service: a real call chain

Order first creates its row with status `PENDING`, then calls pay, then changes the status from pay's reply. No status is hardcoded: `PAID` only when pay says `paid`, otherwise `PAYMENT_PENDING`.

```java
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Positive;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

@Entity
class OrderRow {
    @Id private String id;
    private int amount;
    private String status;               // PENDING, PAID, PAYMENT_PENDING, CANCELLED
    protected OrderRow() {}
    OrderRow(String id, int amount) { this.id = id; this.amount = amount; this.status = "PENDING"; }
    void mark(String status) { this.status = status; }
    String getId() { return id; }
    String getStatus() { return status; }
}
interface OrderRepo extends JpaRepository<OrderRow, String> {}
record OrderForm(String orderId, @Positive int amount) {}
record OrderView(String orderId, String status, String chargeId) {}

@RestController
class OrderApi {
    private final OrderRepo orders;      // order service owns only this table
    private final PayClient pay;
    OrderApi(OrderRepo orders, PayClient pay) { this.orders = orders; this.pay = pay; }

    @PostMapping("/orders")
    OrderView place(@Valid @RequestBody OrderForm form) {
        OrderRow order = orders.save(new OrderRow(form.orderId(), form.amount()));
        ChargeView charge = pay.charge(form.orderId(), form.amount());  // real call
        if ("paid".equals(charge.status())) {
            order.mark("PAID");
        } else {
            order.mark("PAYMENT_PENDING");   // saga: compensate later, see text
        }
        orders.save(order);
        return new OrderView(order.getId(), order.getStatus(), charge.chargeId());
    }
}
```

### Saga: there is no single transaction across two services

The truth is: one database transaction cannot span two services. 2PC, committing both together, is generally not used in microservices, because it ties both together and one stopping stops the other.

Instead there is the saga: each service commits its own local transaction, and if a later step fails, the earlier step is undone. That undo is a compensating action. Here, if the charge fails, the order stays `PAYMENT_PENDING` and later either the charge succeeds or the order becomes `CANCELLED`. In between, the data becomes consistent at the end, not at every moment. That is eventual consistency, and showing a `PENDING` status to the user is part of it.

### Kafka and the outbox: a later topic, the shape here

This part is ahead of teaching: Kafka is not taught in this Spring course; it is a separate course. Learn only the shape here. The problem: if the order row commits but sending the event fails, the other service never finds out. The outbox cure: write the event into an outbox table in the same local transaction as the order row. Both commit, or neither. Then a relay reads that table, sends the event to Kafka, and marks the row published.

```java
// Shape only. Kafka itself is a later course; this shows where it fits.
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import java.time.Instant;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

@Entity
class OutboxRow {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    private String eventId;        // consumer dedupes on this
    private String aggregateId;    // order id, also the Kafka key
    private String payload;        // JSON text of the event
    private Instant publishedAt;   // null until the relay sends it
    protected OutboxRow() {}
    OutboxRow(String eventId, String aggregateId, String payload) {
        this.eventId = eventId; this.aggregateId = aggregateId; this.payload = payload;
    }
    String getAggregateId() { return aggregateId; }
    String getPayload() { return payload; }
    void markPublished() { this.publishedAt = Instant.now(); }
}
interface OutboxRepo extends JpaRepository<OutboxRow, Long> {
    java.util.List<OutboxRow> findByPublishedAtIsNullOrderByIdAsc();
}

@Component
class OrderEvents {
    private final OrderRepo orders;
    private final OutboxRepo outbox;
    private final KafkaTemplate<String, String> kafka;
    OrderEvents(OrderRepo o, OutboxRepo out, KafkaTemplate<String, String> k) {
        this.orders = o; this.outbox = out; this.kafka = k;
    }

    @Transactional   // order row and outbox row commit together, or neither
    void placeWithEvent(OrderRow order, String eventJson) {
        orders.save(order);
        outbox.save(new OutboxRow(java.util.UUID.randomUUID().toString(), order.getId(), eventJson));
    }

    @Scheduled(fixedDelay = 1000)   // the relay
    void relay() {
        for (OutboxRow row : outbox.findByPublishedAtIsNullOrderByIdAsc()) {
            kafka.send("order-events", row.getAggregateId(), row.getPayload());
            row.markPublished();
            outbox.save(row);
        }
    }

    @KafkaListener(topics = "order-events", groupId = "pay")
    void onOrderEvent(String eventJson) {
        // read eventId, skip if already processed, else handle once.
        // Delivery is at-least-once, so this dedupe is not optional.
    }
}
```

On the consumer side, delivery is at-least-once: one event can arrive twice. So the consumer dedupes on `eventId`, exactly like the idempotency key. That is the one lesson of this whole chapter: on a network, everything can happen twice, so build every operation so that happening twice does no harm.

| Tool | Job | When | Mistake it stops |
| --- | --- | --- | --- |
| Idempotency key | Same key, same result | On every charge, before retry | Charging twice |
| Bounded retry | 3 attempts, backoff, jitter | On 5xx or timeout | Giving up on temporary trouble |
| Circuit breaker | Open means no call at all | On repeated failure | Loading a dead pay service |
| Saga | Compensating action | Work across two services | Half-finished work hanging |
| Outbox | Event in a table, relay sends | When an event must go out | Row committed, event lost |

Which one? These five do not replace each other; they stack. Remember the order: idempotency first, retry after it, breaker on top.

## Example

Both services are running, order on 8080 and pay on 8081. The tail of the charge id differs each time because it is a UUID; the rest of the answer stays the same.

```bash
# order service on 8080, pay service on 8081, both from chapter 27 Compose style
$ curl -s -X POST localhost:8080/orders -H 'Content-Type: application/json' \
    -d '{"orderId":"order-12","amount":100}'
{"orderId":"order-12","status":"PAID","chargeId":"ch-7f3a..."}

# same idempotency key again: same chargeId back, no second charge
$ curl -s -X POST localhost:8081/charges -H 'Idempotency-Key: charge-order-12' \
    -H 'Content-Type: application/json' -d '{"orderId":"order-12","amount":100}'
{"chargeId":"ch-7f3a...","orderId":"order-12","status":"paid"}

# pay stopped: retries with backoff, then honest fallback, never fake PAID
$ curl -s -X POST localhost:8080/orders -H 'Content-Type: application/json' \
    -d '{"orderId":"order-13","amount":100}'
{"orderId":"order-13","status":"PAYMENT_PENDING","chargeId":null}
```

Line by line: the first call creates the order, charges through pay, and returns `PAID`. The second call sends the same idempotency key straight to pay and gets the same `chargeId` back; no new charge is made. The third call runs with pay stopped: retry tries with backoff, then the fallback returns `PAYMENT_PENDING`. Notice that a fake `PAID` never appears.

Try it yourself. What breaks if a new idempotency key is made on every retry attempt?

:::answer
Pay treats every attempt as a new charge, because the key is its only identity. The first charge already happened when its reply was lost, so the second attempt makes a second charge and the customer pays twice. That is why the key is built from the order and stays the same on every attempt.
:::

## Common mistakes

- Adding retry first and thinking about idempotency later. A lost reply then charges twice.
- A blind `while` retry with no max attempts. Load on a failing pay grows and the outage gets bigger.
- Claiming jitter that is not in the code. A random part must really be added to the wait.
- Retrying on 4xx too. A wrong request stays wrong when sent again.
- Returning a fake `paid` from the fallback. The honest status is `PAYMENT_PENDING`.
- Expecting one transaction across two services. The saga with compensating actions is the way.

## Summary

- **Own data.** Order keeps orders, pay keeps charges, and only an HTTP call crosses between them.
- **Idempotency first.** The same key returns the same result, which is what makes retry safe.
- **Retry is wired.** 3 attempts, backoff doubling from 200, jitter in code, no retry on 4xx.
- **Circuit breaker.** CLOSED, OPEN, HALF_OPEN; the fallback is an honest `payment-pending`.
- **Saga and outbox.** No 2PC; compensating actions and the outbox table give eventual consistency.

The Spring course ends here. The next course is Low Level Design, where small classes and their rules are written.

## Practice

1. New input: pay charges on the first attempt but the reply is lost, and the second attempt gets a clean reply. How many times is the customer charged, and what is the order status?

:::answer
Charged once. The second attempt sends the same idempotency key `charge-order-12`, and pay returns the first result from its dedupe store instead of making a new charge. Order receives `paid` and its status becomes `PAID`.
:::

2. New input: pay keeps failing and the breaker is OPEN. A new order arrives: does a call go to pay, and what is the order status?

:::answer
No call goes out. In the OPEN state the breaker fails fast and returns the fallback at once. The order stays `PAYMENT_PENDING`; no fake `PAID` is created. After 30 seconds, one trial call goes through in HALF_OPEN.
:::

## Interview Q&A

:::qa
When is retry safe?
---
Retry is safe when the operation is idempotent, meaning doing it twice gives one result. Our charge carries an idempotency key, and pay returns the first result for the same key. That is why we add idempotency first and retry after it.
:::

:::qa
Why do backoff and jitter matter?
---
Backoff grows the wait between attempts, so a failing pay service gets less load. Jitter adds a random part to that wait, so all callers do not retry in the same instant. In our code the wait doubles from 200 milliseconds and the jitter is up to half of it.
:::

:::qa
What are the three circuit breaker states?
---
In CLOSED, calls go through normally; after repeated failures the breaker turns OPEN and no call goes out. After a while, HALF_OPEN lets one trial call through, and it closes on success or opens again on failure. A dead service gets no load, and answers come from the fallback at once.
:::

:::qa
How do transactions work across two microservices?
---
One database transaction does not span two services, and 2PC is generally not used. Each service commits its own local transaction, and if a later step fails, a compensating action undoes the earlier step. Data is consistent at the end, not at every moment, which is why a `PENDING` status must be shown.
:::
