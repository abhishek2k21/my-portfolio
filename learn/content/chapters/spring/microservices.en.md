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

Analogy: one big shop sells food, sweets and billing at one counter; billing falls sick, the shop stops. Separate small shops keep selling when one closes. Microservices are those shops: own job, own data, a network call between.

Now order and pay are separate. A network call is not a method call: it can fail, and the reply can be lost after the work is done. So idempotency first, retry after — reverse it and the customer is charged twice.

## Definition

A microservice is an independent application that does one job, keeps that job's data, and talks to other services over the network. In a monolith, order and pay are methods in one process. Here the boundary is an HTTP call: order never runs SQL on pay's table, nor pay on order's.

Small example: `POST /orders` creates a row in order, calls `POST /charges` on pay, and returns `{"orderId":"order-12","status":"PAID","chargeId":"ch-7f3a..."}`. The status comes from pay's reply, not hardcoded.

## How it works

### Each service keeps its own data

Order keeps only the orders table; pay keeps only charges. A shared database is bad: a column change in pay can silently break order's queries, and both must deploy together. Only a small JSON crosses the boundary, never a table.

API gateway (front door), service discovery (which host), config server (config in one place) are not built here. Pay's address comes from `pay.base-url`.

### Dependencies: the full pom

Order's pom is complete and copy-paste ready. Pay needs only `webmvc`, `actuator` and the test starter; the rest are order's. The breaker is hand-built, so add the two Resilience4j lines only if you replace it with the library — and lines alone do nothing: it also needs `@CircuitBreaker` wiring on a bean method, which this chapter does not add (see the note below the breaker code). The parent supplies versions except Resilience4j's, which Boot does not manage.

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

Some Boot 3.x names differ, not all. A wrong name fails in Maven:

| Job | Boot 4.2.0 (course) | Boot 3.x (interview) |
| --- | --- | --- |
| Web | `spring-boot-starter-webmvc` | `spring-boot-starter-web` |
| Kafka | `spring-boot-starter-kafka` | `org.springframework.kafka:spring-kafka` |
| Resilience4j | `resilience4j-spring-boot4` + `spring-boot-starter-aspectj` | `resilience4j-spring-boot3` + `spring-boot-starter-aop` |
| Test | `spring-boot-starter-webmvc-test`, `-data-jpa-test`, `-kafka-test` | `spring-boot-starter-test` + `org.springframework.kafka:spring-kafka-test` |
| JPA, validation, actuator | `spring-boot-starter-data-jpa`, `-validation`, `-actuator` | same names |

### Idempotency first, then retry

The real danger: pay took the charge, but the reply was lost. Order thinks the call failed; retry blindly and the customer is charged twice.

The cure is an idempotency key, here `charge-order-12`. First time, pay charges and stores the result with the key. The same key again returns that result, no second charge. Retry is safe only once this exists.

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

The demo dedupe store is a `ConcurrentHashMap`, fine for one instance. Production uses a database table with a unique constraint on the key, so every pay instance sees the same store. `computeIfAbsent` runs the charging work only for a new key.

### Retry: bounded, with backoff and jitter, wired in code

Three rules. One, bounded count: at most 3 attempts, never a blind `while`. Two, the wait grows: 200, then 400 milliseconds. Three, jitter — a random part — so a hundred orders do not retry at once and knock pay down again. Every attempt carries the same idempotency key, so retry cannot create a second charge.

Timeouts differ: connect timeout (200 ms) waits for the socket; read timeout (500 ms) waits for reply bytes. The first means the peer was never reached, the second that the reply never completed. No retry on 4xx — our request is wrong, resending returns the same fault. Retry only 5xx and timeouts, where trouble may be temporary.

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
    // threshold 3 failures, OPEN for 30s, then 2 HALF_OPEN trial permits.
    // A permit is one charge() call, and charge() retries up to 3 times,
    // so 2 permits can mean up to 6 HTTP attempts to pay, not 2.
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
        boolean reported = false;   // did we tell the breaker the outcome?
        try {
            RestClientException last = null;
            for (int attempt = 1; attempt <= 3; attempt++) {   // bounded: max 3 tries
                try {
                    ChargeView result = pay.post().uri("/charges")
                        .header("Idempotency-Key", idempotencyKey)
                        .body(new ChargeForm(orderId, amount))
                        .retrieve().body(ChargeView.class);
                    breaker.onSuccess();
                    reported = true;
                    return result;
                } catch (HttpClientErrorException e) {
                    breaker.onIgnored();  // 4xx: pay answered; give the trial permit back
                    reported = true;
                    throw e;   // our request is wrong, retry cannot fix it
                } catch (RestClientException e) {   // 5xx or timeout: may be transient
                    last = e;
                    if (attempt == 3) break;
                    sleepWithJitter(attempt);
                }
            }
            breaker.onFailure();
            reported = true;
            return new ChargeView(null, orderId, "payment-pending");  // honest fallback
        } finally {
            // An interrupt inside sleepWithJitter, or any exception that is
            // not a RestClientException, also lands here. Without this, that
            // trial permit is never returned: permits run out, no trial can
            // finish, and HALF_OPEN sticks forever. Give the permit back.
            if (!reported) breaker.onIgnored();
        }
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

Jitter is in the code, not just claimed: `backoff` doubles from 200, `jitter` is random up to half of it, sleep is `backoff + jitter`, and `sleepWithJitter` runs after every failed attempt. If that sleep is interrupted it throws `IllegalStateException`; the `finally` block in `charge()` then returns the trial permit, so an interrupt cannot leak a permit and stick `HALF_OPEN`.

### Circuit breaker: fail fast, honest fallback

If pay keeps failing, waiting through 3 attempts per order is waste. Three states: `CLOSED`, calls go through; repeated failures turn it `OPEN`, no call goes out and the fallback answers at once; after 30 seconds `HALF_OPEN` is a limited trial, not rest — only 2 trial permits. A permit is one `charge()` call, which itself retries up to 3 times, so 2 permits can mean up to 6 HTTP attempts to pay — never count permits as HTTP calls. Both trials passing closes it; one failing reopens it at once and restarts the timer. Permits exhausted means fallback. Every exit path reports back — success, failure, 4xx, and through `finally`, an interrupt or unexpected exception — so no permit leaks.

```java
import java.time.Duration;
import java.time.Instant;

// Teaching version of a circuit breaker. Production code uses a library
// such as Resilience4j; the states and the idea are the same, but the
// exact rules are not (see the Resilience4j note below this code).
// HALF_OPEN is a limited trial, never a resting state: only
// halfOpenPermits calls may try, all must succeed to CLOSE, and the
// first failure reopens the breaker at once.
class CircuitBreaker {
    enum State { CLOSED, OPEN, HALF_OPEN }
    private final int failureThreshold;
    private final Duration openFor;
    private final int halfOpenPermits;   // max trial charge() calls in HALF_OPEN;
                                         // each may retry, so HTTP attempts can be 3x this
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
        // 4xx (pay answered, our request was wrong) or an aborted trial
        // (interrupt or unexpected exception, reported from PayClient's
        // finally). Neither success nor failure, so return the trial slot.
        // Without this the breaker could sit in HALF_OPEN with its permits
        // spent and no trial able to finish it: stuck.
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

The fallback must be honest: `payment-pending`, never fake `paid`; the order stays `PAYMENT_PENDING` for a later retry. On 4xx, `onIgnored()` returns the trial permit, since pay answered and our request was wrong. The same return happens in `charge()`'s `finally` block when the outcome was never reported — interrupt during the retry sleep, or any non-`RestClientException`. Without both paths, a spent permit could leave the breaker stuck in `HALF_OPEN`.

Production often uses Resilience4j, but be honest: the config below is **not equivalent** to the hand-built breaker, and here it is not wired at all. Config alone does nothing; it needs `@CircuitBreaker(name = "pay", fallbackMethod = "...")` on a bean method called through the proxy, hand-built calls removed. That wiring is not shown — do not claim this config is active.

```yaml
resilience4j.circuitbreaker.instances.pay:
  slidingWindowSize: 10
  minimumNumberOfCalls: 10
  failureRateThreshold: 50
  waitDurationInOpenState: 30s
  permittedNumberOfCallsInHalfOpenState: 2
  ignoreExceptions:
    - org.springframework.web.client.HttpClientErrorException
```

Where the rules differ. Trip: hand-built opens after 3 consecutive failed `charge()` calls (one success resets); Resilience4j opens when at least 50% of the last 10 recorded calls failed, not necessarily consecutively, and only after `minimumNumberOfCalls` (10 here) are recorded. Half-open: hand-built reopens the moment one trial fails; Resilience4j lets permitted calls finish, then judges their failure rate, so reopening and the restarted timer come later. 4xx: hand-built ignores it and returns the permit; Resilience4j counts every exception as failure by default, and only `ignoreExceptions` above stops 4xx counting. `permittedNumberOfCallsInHalfOpenState` is the closest knob to `halfOpenPermits`, not an equivalent rule — it counts annotated method calls, so wrapping the retry loop, 2 permitted calls can still mean 6 HTTP attempts.

### Order service: a real call chain

Order creates its row as `PENDING`, calls pay, then sets status from pay's reply: `PAID` only when pay says `paid`, otherwise `PAYMENT_PENDING`. Nothing is hardcoded.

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

### Saga: no single transaction across two services

One database transaction cannot span two services. 2PC — committing both together — is generally not used, because it ties both together; one stopping stops the other.

Instead, the saga: each service commits its own local transaction, and if a later step fails, the earlier step is undone by a compensating action. Here a failed charge leaves the order `PAYMENT_PENDING`; later the charge succeeds or the order becomes `CANCELLED`. Data is consistent at the end, not every moment: eventual consistency. Showing `PENDING` is part of it.

### Kafka and the outbox: a later topic, the shape here

Kafka is not taught here; learn only the shape. Problem: row commits, event send fails, the other service never finds out. Cure: write the event into an outbox table in the same transaction as the row — both commit, or neither. A relay sends it to Kafka with `eventId` as a header — the consumer can only dedupe on an id that arrives. Mark published only after the ack: `kafka.send()` is async; mark early, send fails, event lost.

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
    private String eventId;        // sent as a Kafka header; consumer dedupes on it
    private String aggregateId;    // order id, also the Kafka key
    private String payload;        // JSON text of the event
    private Instant publishedAt;   // null until the relay sends it
    protected OutboxRow() {}
    OutboxRow(String eventId, String aggregateId, String payload) {
        this.eventId = eventId; this.aggregateId = aggregateId; this.payload = payload;
    }
    String getEventId() { return eventId; }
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
                var record = new org.apache.kafka.clients.producer.ProducerRecord<>(
                        "order-events", row.getAggregateId(), row.getPayload());
                // eventId must travel WITH the message, here as a header.
                // Kept only in the outbox table, the consumer never sees
                // it and dedupe is impossible. Same row, same eventId on
                // every relay retry, so a duplicate carries the same id.
                record.headers().add("eventId", row.getEventId()
                        .getBytes(java.nio.charset.StandardCharsets.UTF_8));
                kafka.send(record).get(5, java.util.concurrent.TimeUnit.SECONDS);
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

    // Dedupe store: eventIds already handled. Demo only, one instance.
    // Production: a table with a unique eventId column, inserted in the
    // same local transaction as the handling, so a crash rolls back both.
    private final java.util.Set<String> processedEventIds =
            java.util.concurrent.ConcurrentHashMap.newKeySet();

    @KafkaListener(topics = "order-events", groupId = "pay")
    void onOrderEvent(
            @org.springframework.messaging.handler.annotation.Header("eventId")
            String eventId, String eventJson) {
        // Delivery is at-least-once, so this dedupe is not optional:
        // add() returns false when this eventId was already handled.
        if (!processedEventIds.add(eventId)) {
            return;   // duplicate delivery: skip, do not handle twice
        }
        // handle eventJson here, exactly once per eventId
    }
}
```

`.get(5, TimeUnit.SECONDS)` waits for the ack; `markPublished()` runs only after it. Send failure or ack timeout leaves the row unpublished for the next round — delivery is at-least-once, not exactly-once: crash after ack but before mark, and the event goes twice. So the relay puts `eventId` in the header, the same id on every retry of that row, and the consumer checks its dedupe store and skips an already-handled id, like the idempotency key. Kept only in the outbox table, `eventId` never reaches the consumer and dedupe is impossible. Callback style, same rule: in `whenComplete`, mark only on success. One lesson: on a network everything can happen twice, so build so twice does no harm.

| Tool | Job | When | Mistake it stops |
| --- | --- | --- | --- |
| Idempotency key | Same key, same result | Every charge, before retry | Charging twice |
| Bounded retry | 3 attempts, backoff, jitter | 5xx or timeout | Giving up on temporary trouble |
| Circuit breaker | Open: no call; HALF_OPEN: 2 trial `charge()` calls, up to 6 HTTP attempts | Repeated failure | Loading a dead pay |
| Saga | Compensating action | Work across services | Half-finished work hanging |
| Outbox | Event in table, `eventId` header, mark after ack; consumer dedupes | Event must go out | Row committed, event lost |

These five stack, they do not replace each other: idempotency first, retry after, breaker on top.

## Example

Order on 8080, pay on 8081. The charge id's tail differs each time (it is a UUID); the rest stays the same.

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

First call creates the order, charges through pay, returns `PAID`. Second sends the same idempotency key straight to pay and gets the same `chargeId` back — no new charge. Third, pay stopped: retry with backoff, then fallback `PAYMENT_PENDING`. A fake `PAID` never appears.

Try it, new input: order-99's first attempt charges but the reply is lost. Someone made the code use a new key per attempt, so attempt two sends `charge-order-99-2`. How many charges?

:::answer
Twice. For pay the key is the only identity: `charge-order-99-2` is new, so it charges again, though the first charge already happened. Correct code builds the key from the order — always `charge-order-99` — so attempt two returns the first result and the customer is charged once.
:::

## Common mistakes

- Retry first, idempotency later; a blind `while` with no max attempts, jitter claimed but not in code, retrying 4xx. A lost reply charges twice, load grows the outage, and a wrong request stays wrong resent.
- Fake `paid` from the fallback, or expecting one transaction across two services. Use honest `PAYMENT_PENDING`, and a saga with compensating actions.
- Marking the outbox row published right after `kafka.send()`, or keeping `eventId` only in the table. Send is async: ack first, then mark, else a failed send loses the event. Send `eventId` in the Kafka header and check a dedupe store — the consumer cannot dedupe on an id it never receives.
- Unlimited `HALF_OPEN` trials, not reporting a trial's result, or counting permits as HTTP calls. Keep 2 permits: both pass closes, one failure reopens, 4xx returns the permit, and `finally` returns it on interrupt or unexpected exception, else a leaked permit sticks `HALF_OPEN`. Each permit retries, so 2 permits mean up to 6 HTTP attempts.
- Pasting Resilience4j config and claiming it is the same breaker, or active. Trip rule, half-open decision and 4xx counting differ, and without `@CircuitBreaker` wiring the config does nothing.

## Summary

- **Own data.** Order keeps orders, pay keeps charges; only HTTP crosses.
- **Idempotency first.** Same key, same result — that makes retry safe.
- **Retry wired.** 3 attempts, backoff doubling from 200, jitter in code, no 4xx retry.
- **Circuit breaker.** CLOSED, OPEN, then 2 HALF_OPEN trial permits — 2 `charge()` calls, up to 6 HTTP attempts: both pass closes, one failure reopens, `finally` returns the permit on interrupt or unexpected exception so HALF_OPEN cannot stick. Honest `payment-pending` fallback. The Resilience4j config shown is not wired and not equivalent.
- **Saga and outbox.** No 2PC; compensating actions and the outbox give eventual consistency. Mark published only after the ack; on failure resend with the same `eventId` header, and the consumer's dedupe store skips duplicates.

The Spring course ends here. Next is Low Level Design: small classes and their rules.

## Practice

1. New input: pay charges on attempt one but the reply is lost; attempt two replies cleanly. How many charges, and what order status?

:::answer
One charge. Attempt two sends the same key `charge-order-12`; pay returns the first result from its dedupe store, no new charge. Order receives `paid`, status `PAID`.
:::

2. New input: breaker OPEN, 30 seconds pass, 3 orders arrive together, pay still down. How many calls reach pay, and what happens to the third order?

:::answer
2 trial permits — but not 2 calls: each permitted `charge()` retries up to 3 times, so pay receives up to 6 HTTP attempts (2 × 3), all 6 while it is down. The third order gets no permit: instant fallback, 0 attempts, stays `PAYMENT_PENDING`. First trial failing reopens the breaker and restarts the 30-second timer; the second trial, already admitted, finishes its retries. Both passing is the only way to `CLOSED`.
:::

## Interview Q&A

:::qa
When is retry safe?
---
When the operation is idempotent: twice gives one result. Our charge carries an idempotency key and pay returns the first result for the same key. So idempotency first, retry after.
:::

:::qa
Why do backoff and jitter matter?
---
Backoff grows the wait between attempts, easing load on failing pay. Jitter adds randomness so callers do not retry in the same instant. Our wait doubles from 200 milliseconds, jitter up to half of it.
:::

:::qa
What are the three circuit breaker states?
---
CLOSED: calls go through; repeated failures turn it OPEN and no call goes out. After 30 seconds, HALF_OPEN gives limited trial permits, 2 here; both passing closes it, one failure reopens and restarts the timer. Each permit is one `charge()` with up to 3 retries, so 2 permits mean up to 6 HTTP attempts, not two. A `finally` block returns the permit on interrupt or unexpected exception, so it never sticks in HALF_OPEN. Resilience4j's closest knob is `permittedNumberOfCallsInHalfOpenState`, but the rule is not equivalent — failure-rate trip over a window after `minimumNumberOfCalls`, half-open judged after permitted calls finish, 4xx counted unless in `ignoreExceptions` — and config without `@CircuitBreaker` wiring does nothing.
:::

:::qa
How do transactions work across two microservices?
---
One database transaction does not span two services, and 2PC is generally not used. Each service commits locally; a later failure is undone by a compensating action. Data is consistent at the end, not every moment, so show a `PENDING` status.
:::

:::qa
When do you mark an outbox row published?
---
Only after Kafka's ack. `kafka.send()` is async, so wait on the future with a timeout; `markPublished()` only when the ack arrives. On failure the row stays unpublished and the relay resends it with the same `eventId` in the Kafka header — at-least-once delivery; the consumer checks that `eventId` against its dedupe store and skips duplicates. The id must travel with the message; kept only in the table, dedupe is impossible. Marking before the ack is the easiest way to lose an event.
:::
