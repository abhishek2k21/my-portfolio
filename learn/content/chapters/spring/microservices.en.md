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

Analogy first: one big shop sells food, sweets and billing at one counter. If billing falls sick, the whole shop stops. With separate small shops, sweets can close and food still sells; you only walk elsewhere for billing. Microservices are those shops: each service has its own job, data, and a network call between.

Chapter 28's service was one app; now order and pay are separate. A network call is not a method call: it can be slow or fail, and worst, the reply can be lost after the work is done. So this chapter fixes the order: idempotency first, retry after. Reverse it and the customer is charged twice.

An interviewer asks: why not a shared database, when is retry safe, what does a circuit breaker do, how do transactions work across services. All four answers are here, with code.

## Definition

A microservice is an independent application that does one job, keeps that job's data, and talks to other services over the network. In a monolith, order and pay are methods in one process. Here the boundary is an HTTP call: order never runs SQL on pay's table, nor pay on order's.

Small example: `POST /orders` creates a row in order, calls `POST /charges` on pay, and returns `{"orderId":"order-12","status":"PAID","chargeId":"ch-7f3a..."}`. The status comes from pay's reply, not hardcoded.

## How it works

### Each service keeps its own data

Order keeps only the orders table; pay keeps only charges. A shared database is bad: a column change in pay can silently break order's queries, and both must deploy together. The network call is the boundary: a small JSON crosses, never a table.

Honest scope: API gateway, service discovery and config server are not built here. A gateway is clients' front door, routing each request to the right service; discovery says which host a service is on; a config server keeps all config in one place. Here pay's address comes from the `pay.base-url` environment variable, enough for a small setup. Learn only their names and jobs here.

### Dependencies: the full pom

Order's pom below is complete and copy-paste ready. Pay needs only `webmvc`, `actuator` and the test starter here; the rest are order's. The breaker is hand-built, so add the two Resilience4j lines only if you replace it with the library. The parent supplies versions; only Resilience4j's is written by hand, as Boot does not manage it.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<project xmlns="http://maven.apache.org/POM/4.0.0">
  <modelVersion>4.0.0</modelVersion>
  <parent>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-parent</artifactId>
    <version>4.2.0</version>   <!-- course version; interview baseline 3.x -->
    <relativePath/>
  </parent>
  <groupId>dev.learn</groupId>
  <artifactId>order-service</artifactId>
  <version>0.0.1-SNAPSHOT</version>
  <properties><java.version>21</java.version></properties>
  <dependencies>
    <dependency><groupId>org.springframework.boot</groupId>
      <artifactId>spring-boot-starter-webmvc</artifactId></dependency>
    <dependency><groupId>org.springframework.boot</groupId>
      <artifactId>spring-boot-starter-data-jpa</artifactId></dependency>
    <dependency><groupId>org.springframework.boot</groupId>
      <artifactId>spring-boot-starter-validation</artifactId></dependency>
    <dependency><groupId>org.springframework.boot</groupId>
      <artifactId>spring-boot-starter-actuator</artifactId></dependency>
    <dependency><groupId>org.springframework.boot</groupId>
      <artifactId>spring-boot-starter-kafka</artifactId></dependency>
    <!-- Only if the hand-rolled breaker is replaced by Resilience4j: -->
    <dependency><groupId>io.github.resilience4j</groupId>
      <artifactId>resilience4j-spring-boot4</artifactId><version>2.4.0</version></dependency>
    <dependency><groupId>org.springframework.boot</groupId>
      <artifactId>spring-boot-starter-aspectj</artifactId></dependency>
    <dependency><groupId>org.postgresql</groupId>
      <artifactId>postgresql</artifactId><scope>runtime</scope></dependency>
    <dependency><groupId>org.springframework.boot</groupId>
      <artifactId>spring-boot-starter-webmvc-test</artifactId><scope>test</scope></dependency>
    <dependency><groupId>org.springframework.boot</groupId>
      <artifactId>spring-boot-starter-data-jpa-test</artifactId><scope>test</scope></dependency>
    <dependency><groupId>org.springframework.boot</groupId>
      <artifactId>spring-boot-starter-kafka-test</artifactId><scope>test</scope></dependency>
  </dependencies>
  <build><plugins><plugin>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-maven-plugin</artifactId>
  </plugin></plugins></build>
</project>
```

Some Boot 3.x names differ, not all. A wrong name fails in Maven, so remember the table:

| Job | Boot 4.2.0 (course) | Boot 3.x (interview) |
| --- | --- | --- |
| Web | `spring-boot-starter-webmvc` | `spring-boot-starter-web` |
| Kafka | `spring-boot-starter-kafka` | `org.springframework.kafka:spring-kafka` |
| Resilience4j | `resilience4j-spring-boot4` + `spring-boot-starter-aspectj` | `resilience4j-spring-boot3` + `spring-boot-starter-aop` |
| Test | `spring-boot-starter-webmvc-test`, `-data-jpa-test`, `-kafka-test` | `spring-boot-starter-test` + `org.springframework.kafka:spring-kafka-test` |
| JPA, validation, actuator | `spring-boot-starter-data-jpa`, `-validation`, `-actuator` | same names |

### Idempotency first, then retry

The real danger: pay took the charge, but the reply was lost. Order thinks the call failed; retry blindly and the customer is charged twice.

The cure is an idempotency key. Every charge carries one, here `charge-order-12`. First time, pay charges and stores the result with the key. The same key again returns that result without charging again. Retry is safe only once this exists.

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

In the demo the dedupe store is a `ConcurrentHashMap`, fine for one instance. In production it is a database table with a unique constraint on the key, so every pay instance sees the same store. `computeIfAbsent` runs the charging work only for a new key.

### Retry: bounded, with backoff and jitter, wired in code

Retry has three rules. One, bounded count: at most 3 attempts, never a blind `while`. Two, the wait grows: 200, then 400 milliseconds. Three, jitter — a random part — so a hundred orders do not retry at once and knock pay down again. Every attempt carries the same idempotency key, so retry cannot create a second charge.

Timeouts are two different things. Connect timeout (200 ms) waits for the socket to open; read timeout (500 ms) waits for reply bytes. Never merge them: the first means the peer was never reached, the second that it was reached but the reply never completed.

No retry on 4xx: the fault is in our request, so resending returns the same fault. Retry only 5xx and timeouts, where trouble may be temporary.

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
    // threshold 3 failures, OPEN for 30s, then 2 HALF_OPEN trial permits
    private final CircuitBreaker breaker = new CircuitBreaker(3, Duration.ofSeconds(30), 2);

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
                breaker.onIgnored();  // 4xx: pay answered; give the trial permit back
                throw e;   // our request is wrong, retry cannot fix it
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

Jitter is visible in code: `backoff` doubles from 200, `jitter` is random up to half of it, and the sleep is `backoff + jitter`. Not just a claim — `sleepWithJitter` runs after every failed attempt.

### Circuit breaker: fail fast, honest fallback

If pay keeps failing, waiting through 3 attempts per order is waste. A circuit breaker has three states. `CLOSED`: all well, calls go through. Repeated failures turn it `OPEN`: no call goes out, the fallback answers at once. After 30 seconds, `HALF_OPEN` is a limited trial, not rest: only 2 trial permits. Both passing turns it `CLOSED`; one failing reopens it at once and restarts the 30-second timer. Permits exhausted means fallback, no trial. So it can never sit stuck in `HALF_OPEN`: every trial closes or reopens it.

```java
import java.time.Duration;
import java.time.Instant;

// Teaching version of a circuit breaker. Production code uses a library
// such as Resilience4j; the states and the idea are the same.
// HALF_OPEN is a limited trial, never a resting state: only
// halfOpenPermits calls may try, all must succeed to CLOSE, and the
// first failure reopens the breaker at once.
class CircuitBreaker {
    enum State { CLOSED, OPEN, HALF_OPEN }
    private final int failureThreshold;
    private final Duration openFor;
    private final int halfOpenPermits;   // max trial calls in HALF_OPEN
    private State state = State.CLOSED;
    private int failures = 0;
    private int permitsLeft = 0;         // trial slots not yet handed out
    private int halfOpenSuccesses = 0;   // trial successes so far
    private Instant openedAt = Instant.EPOCH;

    CircuitBreaker(int failureThreshold, Duration openFor, int halfOpenPermits) {
        this.failureThreshold = failureThreshold;
        this.openFor = openFor;
        this.halfOpenPermits = halfOpenPermits;
    }
    synchronized boolean allowCall() {
        if (state == State.CLOSED) return true;
        if (state == State.OPEN) {
            if (Instant.now().isBefore(openedAt.plus(openFor))) {
                return false;            // OPEN: fail fast, do not call pay
            }
            state = State.HALF_OPEN;     // wait over: start the limited trial
            permitsLeft = halfOpenPermits;
            halfOpenSuccesses = 0;
        }
        // HALF_OPEN: hand out at most halfOpenPermits trial slots.
        // No slot left means fallback now, not one more call to pay.
        if (permitsLeft == 0) return false;
        permitsLeft--;
        return true;
    }
    synchronized void onSuccess() {
        if (state == State.OPEN) return;   // late result: ignore, timer stands
        if (state == State.HALF_OPEN) {
            // Close only when every trial permit has succeeded.
            if (++halfOpenSuccesses >= halfOpenPermits) {
                state = State.CLOSED;
                failures = 0;
            }
        } else {
            failures = 0;                // CLOSED: one success resets the count
        }
    }
    synchronized void onFailure() {
        if (state == State.OPEN) return;   // late result: do not extend OPEN
        if (state == State.HALF_OPEN) {
            open();                      // one trial failure: OPEN again, timer restarts
        } else if (++failures >= failureThreshold) {
            open();
        }
    }
    synchronized void onIgnored() {
        // 4xx: pay answered, our request was wrong. Neither success nor
        // failure, so return the trial slot. Without this the breaker
        // could sit in HALF_OPEN with its permits spent: stuck.
        if (state == State.HALF_OPEN && permitsLeft < halfOpenPermits) permitsLeft++;
    }
    private void open() {
        state = State.OPEN;
        openedAt = Instant.now();
        permitsLeft = 0;
        halfOpenSuccesses = 0;
    }
}
```

The fallback must be honest: `payment-pending`, never fake `paid`. The order stays `PAYMENT_PENDING` for a later retry. Note the code detail: on 4xx, `onIgnored()` returns the trial permit, since pay answered and our request was wrong. Without it, the spent permit could leave the breaker stuck in `HALF_OPEN`.

This breaker is hand-built for learning. In production, Resilience4j does the same with annotation and config; the 2 permits look like this in config:

```yaml
resilience4j.circuitbreaker.instances.pay:
  slidingWindowSize: 10
  failureRateThreshold: 50
  waitDurationInOpenState: 30s
  permittedNumberOfCallsInHalfOpenState: 2   # only 2 trial calls in HALF_OPEN
```

`permittedNumberOfCallsInHalfOpenState` is the hand-built code's `halfOpenPermits`: different name, same rule — limited trial, close on success, reopen on failure.

### Order service: a real call chain

Order first creates its row as `PENDING`, then calls pay, then changes the status from pay's reply. No status is hardcoded: `PAID` only when pay says `paid`, otherwise `PAYMENT_PENDING`.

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

The truth is: one database transaction cannot span two services. 2PC — committing both together — is generally not used in microservices, because it ties both together; one stopping stops the other.

Instead there is the saga: each service commits its own local transaction, and if a later step fails, the earlier step is undone — a compensating action. Here, if the charge fails, the order stays `PAYMENT_PENDING`; later either the charge succeeds or the order becomes `CANCELLED`. In between, data is consistent at the end, not at every moment: eventual consistency. Showing a `PENDING` status is part of it.

### Kafka and the outbox: a later topic, the shape here

This part is ahead of teaching: Kafka is not taught in this Spring course; it is a separate course. Learn only the shape here. The problem: if the order row commits but sending the event fails, the other service never finds out. The outbox cure: write the event into an outbox table in the same local transaction as the order row — both commit, or neither. Then a relay reads that table and sends the event to Kafka. One order is fixed here, and it is the real lesson: mark the row published only after Kafka has acked the send. `kafka.send()` is async and returns a future at once; mark before the ack and then have the send fail, and the event is lost forever, because the relay will never send it again.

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

    // Needs @EnableScheduling on the main class, else this never runs.
    @Scheduled(fixedDelay = 1000)   // the relay
    void relay() {
        for (OutboxRow row : outbox.findByPublishedAtIsNullOrderByIdAsc()) {
            try {
                // kafka.send() is async: it returns a future at once and
                // the broker may still reject or never receive the event.
                // Wait for the ack (max 5s) BEFORE marking published.
                kafka.send("order-events", row.getAggregateId(), row.getPayload())
                     .get(5, java.util.concurrent.TimeUnit.SECONDS);
            } catch (InterruptedException e) {
                Thread.currentThread().interrupt();
                return;   // row stays unpublished; next relay round retries
            } catch (Exception e) {
                // Send failed or ack timed out. Leave publishedAt null so
                // the next round sends again (at-least-once). Stop this
                // round here so later events do not jump the queue.
                return;
            }
            row.markPublished();   // only after the broker acked the send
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

In the relay, `.get(5, TimeUnit.SECONDS)` waits for the ack: `markPublished()` runs only after it. If the send fails or the ack times out, the row stays unpublished and the next round sends it again. That makes delivery at-least-once, not exactly-once: crash after the ack but before the mark, and the same event goes out twice. So the consumer dedupes on `eventId`, exactly like the idempotency key. The callback style is the same rule: in `whenComplete`, mark only on success, leave the row on failure. The one lesson of this chapter: on a network everything can happen twice, so build every operation so twice does no harm.

| Tool | Job | When | Mistake it stops |
| --- | --- | --- | --- |
| Idempotency key | Same key, same result | On every charge, before retry | Charging twice |
| Bounded retry | 3 attempts, backoff, jitter | On 5xx or timeout | Giving up on temporary trouble |
| Circuit breaker | Open means no call; HALF_OPEN allows only 2 trials | On repeated failure | Loading a dead pay service |
| Saga | Compensating action | Work across two services | Half-finished work hanging |
| Outbox | Event in a table, marked published only after the ack | When an event must go out | Row committed, event lost |

Which one? These five do not replace each other; they stack. Remember the order: idempotency first, retry after it, breaker on top.

## Example

Both services are running, order on 8080, pay on 8081. The charge id's tail differs each time, since it is a UUID; the rest of the answer stays the same.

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

Line by line: the first call creates the order, charges through pay, and returns `PAID`. The second sends the same idempotency key straight to pay and gets the same `chargeId` back; no new charge. The third runs with pay stopped: retry tries with backoff, then the fallback returns `PAYMENT_PENDING`. A fake `PAID` never appears.

Try it yourself, new input: order-99's first attempt charges but the reply is lost. Someone changed the code to make a new key on every attempt, so the second attempt sends `charge-order-99-2`. How many times is the customer charged?

:::answer
Twice. For pay, the key is the only identity: `charge-order-99-2` is a new key, so it makes a new charge, while the first charge already happened. In the correct code the key is built from the order and stays `charge-order-99` on every attempt, so the second attempt brings back the first result and the customer is charged once.
:::

## Common mistakes

- Adding retry first and thinking about idempotency later. A lost reply then charges twice.
- A blind `while` retry with no max attempts, claiming jitter that is not in the code, and retrying on 4xx too. Bound the count and really add a random part to the wait, or load on a failing pay grows and the outage gets bigger; a wrong request stays wrong when sent again.
- Returning a fake `paid` from the fallback. The honest status is `PAYMENT_PENDING`.
- Expecting one transaction across two services. The saga with compensating actions is the way.
- Marking the outbox row published right after `kafka.send()`. The send is async; mark before the ack and a failed send loses the event. Ack first, then mark; on failure leave it unpublished so the relay sends again.
- Letting unlimited trial calls through in `HALF_OPEN`, or forgetting to report a trial's result to the breaker. Keep permits limited: both pass closes it, one failure reopens it, 4xx returns the permit. Otherwise the breaker can sit stuck in `HALF_OPEN`.

## Summary

- **Own data.** Order keeps orders, pay keeps charges, and only an HTTP call crosses between them.
- **Idempotency first.** The same key returns the same result, which is what makes retry safe.
- **Retry is wired.** 3 attempts, backoff doubling from 200, jitter in code, no retry on 4xx.
- **Circuit breaker.** CLOSED, OPEN, then only 2 trial permits in HALF_OPEN: both pass closes it, one failure reopens it. The fallback is an honest `payment-pending`.
- **Saga and outbox.** No 2PC; compensating actions and the outbox table give eventual consistency. An outbox row is marked published only after the ack; on failure it stays unpublished and is sent again, so the consumer dedupes on `eventId`.

The Spring course ends here. The next course is Low Level Design, where small classes and their rules are written.

## Practice

1. New input: pay charges on the first attempt but the reply is lost, and the second attempt gets a clean reply. How many times is the customer charged, and what is the order status?

:::answer
Charged once. The second attempt sends the same idempotency key `charge-order-12`, and pay returns the first result from its dedupe store instead of making a new charge. Order receives `paid` and its status becomes `PAID`.
:::

2. New input: the breaker is OPEN, 30 seconds have passed, and 3 orders arrive at the same time. Pay is still down. How many calls reach pay, and what happens to the third order?

:::answer
Only 2 calls go out, because `HALF_OPEN` hands out only 2 trial permits. The third order gets no permit, so it gets the fallback at once and stays `PAYMENT_PENDING`. As soon as a trial fails, the breaker turns `OPEN` again and the 30 second timer starts over. It turns `CLOSED` only if both trials pass.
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
In CLOSED, calls go through normally; after repeated failures the breaker turns OPEN and no call goes out. After 30 seconds, HALF_OPEN hands out a limited number of trial permits, 2 in our code; both passing closes it, and even one failure opens it again and restarts the timer. In Resilience4j this is `permittedNumberOfCallsInHalfOpenState`. A dead service gets no load, the breaker never sits stuck in HALF_OPEN, and answers come from the fallback at once.
:::

:::qa
How do transactions work across two microservices?
---
One database transaction does not span two services, and 2PC is generally not used. Each service commits its own local transaction, and if a later step fails, a compensating action undoes the earlier step. Data is consistent at the end, not at every moment, which is why a `PENDING` status must be shown.
:::

:::qa
When do you mark an outbox row published?
---
Only after Kafka's ack. `kafka.send()` is async, so we wait on the future with a timeout; `markPublished()` runs only when the ack arrives. If the send fails, the row stays unpublished and the relay sends it again, which makes delivery at-least-once and is why the consumer dedupes on `eventId`. Marking before the ack is the easiest way to lose an event.
:::
