---
title: "Microservices"
slug: microservices
section: spring
description: "Order service pay service ko idempotency key ke saath call karti hai. Retry, circuit breaker, saga aur outbox ka sahi order."
tags: ["microservices", "restclient", "retry", "idempotency"]
code: none
template: concept
---

## Why it matters

Analogy: ek badi dukaan mein khana, mithaas, billing ek counter par hai; billing wala bimaar pade to poori dukaan rukti hai. Alag chhoti dukaanon mein ek band ho tab bhi baaki bikta hai. Microservices wahi hain: har service ka apna kaam aur data, beech mein network call.

Ab order aur pay alag hain. Network call method call jaisi nahi: slow ya fail ho sakti hai, aur kaam ho jaane par bhi jawab gum ho sakta hai. Isliye pehle idempotency, phir retry. Ulta matlab do baar paisa.

## Definition

Microservice ek independent application hai: ek kaam, apna data, doosri services se network par baat. Monolith mein order aur pay ek process ke method hote hain; yahan boundary HTTP call hai — order pay ki table par SQL nahi chalata, pay order ki nahi padhta.

Chhota example: `POST /orders` order mein row banata hai, pay ko `POST /charges` call karta hai, jawab `{"orderId":"order-12","status":"PAID","chargeId":"ch-7f3a..."}` aata hai. Status pay ke jawab se aata hai, hardcode nahi.

## How it works

### Har service apna data

Order sirf orders rakhta hai, pay sirf charges. Shared database kharab hai: pay mein column badla to order ki query toot sakti hai, dono ek saath deploy karne padte hain. Boundary par sirf chhota JSON jaata hai.

API gateway (front door), service discovery (service kis host par) aur config server (config ek jagah) yahan bane nahi hain. Pay ka address `pay.base-url` environment variable se aata hai.

### Dependencies: poora pom

Order ka pom poora hai. Pay ko sirf `webmvc`, `actuator`, test starter chahiye. Breaker haath ka bana hai; Resilience4j ki do line tabhi jodo jab use library se badlo — sirf line se kuch nahi hota, bean method par `@CircuitBreaker` wiring bhi chahiye, jo yahan jodi nahi gayi hai (neeche note dekho). Version parent deta hai, sirf Resilience4j ka khud likhna padta hai.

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

Boot 3.x mein kuch naam alag hain, sab nahi. Galat naam Maven mein fail hota hai:

| Kaam | Boot 4.2.0 (course) | Boot 3.x (interview) |
| --- | --- | --- |
| Web | `spring-boot-starter-webmvc` | `spring-boot-starter-web` |
| Kafka | `spring-boot-starter-kafka` | `org.springframework.kafka:spring-kafka` |
| Resilience4j | `resilience4j-spring-boot4` + `spring-boot-starter-aspectj` | `resilience4j-spring-boot3` + `spring-boot-starter-aop` |
| Test | `spring-boot-starter-webmvc-test`, `-data-jpa-test`, `-kafka-test` | `spring-boot-starter-test` + `org.springframework.kafka:spring-kafka-test` |
| JPA, validation, actuator | `spring-boot-starter-data-jpa`, `-validation`, `-actuator` | wahi naam |

### Pehle idempotency, phir retry

Khatra: pay ne charge kiya, jawab gum gaya. Order retry kare to do baar paisa katega.

Ilaaj idempotency key hai, yahan `charge-order-12`. Pay pehli baar charge karke result key ke saath rakhta hai; wahi key dobara aaye to pehla result milta hai, naya charge nahi. Retry tabhi safe hai.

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

Demo dedupe store `ConcurrentHashMap` hai. Production mein database table, key par unique constraint, taaki saare instance ek store dekhein. `computeIfAbsent`: key nayi tabhi charge chalega.

### Retry: bounded, backoff aur jitter ke saath, code mein wired

Teen rule: ginati bandhi (zyada se zyada 3 attempts, andha `while` nahi); wait badhta hai (200, phir 400 millisecond); jitter (random hissa) taaki sau order ek pal par retry na karein. Har attempt par wahi key jaati hai, isliye doosra charge nahi banta.

Connect timeout (200 ms) socket ka wait hai, read timeout (500 ms) jawab ke bytes ka — peer na milna aur jawab adhoora, do alag baatein. 4xx par retry nahi: galti hamari request mein hai. Retry sirf 5xx aur timeout par.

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

Jitter code mein hai: `backoff` 200 se dugna, `jitter` aadhe tak random, neend `backoff + jitter`, har fail attempt ke baad. Neend interrupt ho to `IllegalStateException` aata hai; `charge()` ka `finally` block trial permit wapas kar deta hai, isliye permit leak hokar `HALF_OPEN` atak nahi sakta.

### Circuit breaker: fail fast aur imaandaar fallback

Pay lagataar fail ho to har order ke 3 attempt rukna bekaar hai. `CLOSED`: call jaati hai. Lagataar fail par `OPEN`: call nahi jaati, fallback turant jawab deta hai. 30 second baad `HALF_OPEN` bandha trial hai, sirf 2 permit. Permit matlab ek `charge()` call jo 3 baar tak retry karta hai, isliye 2 permit matlab 6 HTTP attempt tak — permit ko HTTP call mat gino. Dono pass tabhi `CLOSED`; ek fail to phir `OPEN`, timer naye sire se. Permit khatam to fallback. Har raasta result batata hai — success, failure, 4xx, `finally` se interrupt ya unexpected exception bhi — permit leak nahi hota.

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

Fallback imaandaar ho: `payment-pending`, jhootha `paid` nahi; order `PAYMENT_PENDING` rehta hai. 4xx par `onIgnored()` permit wapas karta hai — pay ne jawab diya, galti hamari thi. Wahi wapsi `finally` block mein hoti hai jab result mila hi nahi: interrupt, ya `RestClientException` ke alawa koi exception. Yeh raaste na hon to breaker `HALF_OPEN` mein atka reh sakta tha.

Production mein aksar Resilience4j use hota hai, par imaandaari rakho: neeche wali config haath wale breaker ka **barabar ka rule nahi** hai, aur yahan wired bhi nahi hai. Config akele kuch nahi karti; bean method par `@CircuitBreaker(name = "pay", fallbackMethod = "...")` chahiye, proxy se call ke saath, aur haath wale `allowCall`/`onSuccess`/`onFailure` hatane padenge. Woh wiring yahan nahi hai, isliye config ko active mat bolo.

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

Farak: trip mein haath wala lagataar 3 fail `charge()` par khulta hai (success reset karta hai); Resilience4j aakhri 10 mein 50% fail par, lagataar zaroori nahi, woh bhi `minimumNumberOfCalls` (10) ke baad hi. Half-open mein haath wala ek fail par turant khulta hai; Resilience4j permitted call poore karke failure rate dekhta hai, isliye der hoti hai. 4xx haath wala ignore karta hai; Resilience4j default mein failure ginata hai, `ignoreExceptions` hi rokta hai. `permittedNumberOfCallsInHalfOpenState` sabse kareeb knob hai, wahi rule nahi — annotated call ginata hai, isliye 2 permitted matlab phir bhi 6 HTTP attempt tak.

### Order service: asli call chain

Order row `PENDING` se banata hai, pay ko call karta hai, jawab se status badalta hai: `paid` tabhi `PAID`, warna `PAYMENT_PENDING`.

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

### Saga: do services mein ek transaction nahi hota

Ek transaction do services mein nahi chalta. 2PC aam taur par use nahi hota: dono bandh jaate hain, ek ruke to doosra bhi rukta hai.

Saga: har service apna local transaction commit karti hai; aage ka kadam fail ho to peeche ka ulta — compensating action. Charge fail ho to order `PAYMENT_PENDING` rehta hai; baad mein charge hota hai ya order `CANCELLED`. Data aakhir mein ek jaisa hota hai, har pal nahi: eventual consistency.

### Kafka aur outbox: aage ka topic, shape yahan

Kafka is course mein nahi padhaya gaya; sirf shape samjho. Problem: row commit ho, event bhejna fail ho, doosri service ko pata nahi chalega. Ilaaj: event usi transaction mein outbox table mein likho — dono commit ya dono nahi. Relay use Kafka par bhejta hai, `eventId` header mein — consumer sirf usi id par dedupe kar sakta hai jo message ke saath pahunche. Published tabhi mark karo jab ack mile: `kafka.send()` async hai; ack se pehle mark aur send fail, to event gum.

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

`.get(5, TimeUnit.SECONDS)` ack ka wait karta hai; tabhi `markPublished()`. Fail ya timeout par row unpublished rehti hai, agla round dobara bhejta hai — at-least-once delivery: ack ke baad, mark se pehle app gire to event dobara jaayega. Isliye `eventId` header mein jaata hai, har retry par wahi id, aur consumer dedupe store se check karke duplicate skip karta hai. Id sirf table mein hota to dedupe namumkin tha. Callback mein bhi success par hi mark karo. Sabak: network par sab do baar ho sakta hai; aisa banao ki do baar se nuksaan na ho.

| Tool | Kaam | Kab | Galti jo rokta hai |
| --- | --- | --- | --- |
| Idempotency key | Wahi key, wahi result | Har charge, retry se pehle | Do baar paisa katna |
| Bounded retry | 3 attempts, backoff, jitter | 5xx ya timeout | Kuch der ki dikkat par haar maan lena |
| Circuit breaker | Open ho to call nahi; HALF_OPEN mein 2 trial `charge()` call, 6 HTTP attempt tak | Lagataar fail | Mare hue pay ko aur load |
| Saga | Compensating action | Do services ka kaam | Aadha kaam latka rehna |
| Outbox | Event table mein, `eventId` header mein, ack ke baad mark; consumer dedupe karta hai | Event bhejna ho | Row commit, event gum |

Paanchon ek saath lagte hain: idempotency pehle, retry baad mein, breaker upar.

## Example

Order 8080 par, pay 8081 par. Charge id ka aakhri hissa har baar alag hoga, kyunki woh UUID hai; baaki jawab wahi rahega.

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

Pehla call `PAID` laata hai. Doosra wahi key bhejta hai, wahi `chargeId` milta hai — naya charge nahi. Teesra, pay band: retry ke baad fallback `PAYMENT_PENDING`. Jhootha `PAID` kabhi nahi.

Try karo: order-99 ka pehla attempt charge karta hai, jawab gum. Har attempt par nayi key hai, doosra `charge-order-99-2` bhejta hai. Kitni baar paisa katega?

:::answer
Do baar. `charge-order-99-2` nayi key hai, naya charge banta hai, pehla ho chuka tha. Sahi code mein key hamesha `charge-order-99` rehti hai; doosra attempt pehla result laata hai, paisa ek baar kat-ta hai.
:::

## Common mistakes

- Retry pehle, idempotency baad mein; andha `while`, jitter sirf daave mein, 4xx par retry. Jawab gum to do baar paisa, load se outage bada, galat request dobara bhi galat.
- Fallback mein jhootha `paid`, ya do services mein ek transaction ki ummeed. Imaandaar `PAYMENT_PENDING` do, aur saga compensating action se chalao.
- `kafka.send()` ke turant baad published mark karna, ya `eventId` sirf table mein rakhna. Pehle ack, phir mark. `eventId` header mein bhejo, dedupe store check karo — consumer us id par dedupe nahi kar sakta jo mili hi nahi.
- `HALF_OPEN` mein bina ginati trial, result na batana, permit ko HTTP call ginna. 2 permit rakho: dono pass to band, ek fail to open, 4xx aur `finally` (interrupt/unexpected exception) par permit wapas, warna leak se `HALF_OPEN` atkega. Har permit retry karta hai: 2 permit matlab 6 HTTP attempt tak.
- Resilience4j config chipka kar bolna ki yahi breaker hai, ya active hai. Trip rule, half-open faisla aur 4xx ginati alag hai, aur `@CircuitBreaker` wiring ke bina config kuch nahi karti.

## Summary

- **Apna data.** Order orders rakhta hai, pay charges; beech mein sirf HTTP call hai.
- **Idempotency pehle.** Wahi key wahi result deti hai, isliye retry safe hota hai.
- **Retry wired hai.** 3 attempts, 200 se dugna backoff, code mein jitter, 4xx par retry nahi.
- **Circuit breaker.** CLOSED, OPEN, phir 2 HALF_OPEN permit — 2 `charge()` call, 6 HTTP attempt tak: dono pass to band, ek fail to open, `finally` interrupt/unexpected exception par permit wapas karta hai. Fallback `payment-pending`. Resilience4j config wired nahi, barabar ka rule bhi nahi.
- **Saga aur outbox.** 2PC nahi; compensating action aur outbox se eventual consistency. Mark ack ke baad hi; fail par wahi `eventId` header dobara jaata hai, consumer dedupe store se duplicate skip karta hai.

Spring course yahin khatam hota hai. Agla course Low Level Design hai: chhoti classes aur unke rules.

## Practice

1. Pay pehle attempt par charge karke jawab gum karta hai, doosre par sahi jawab. Kitni baar paisa katega, status kya hoga?

:::answer
Ek baar. Doosra attempt wahi key bhejta hai; pay dedupe store se pehla result deta hai. Status `PAID`.
:::

2. Breaker OPEN, 30 second poore, 3 order ek saath, pay down. Kitni call jaayengi, teesre ka kya hoga?

:::answer
2 permit, par do call nahi: har `charge()` 3 retry tak karta hai, isliye 6 HTTP attempt tak (2 × 3), pay down rahe to poore 6. Teesre ko permit nahi: turant fallback, 0 attempt, `PAYMENT_PENDING`. Pehla trial fail to phir `OPEN`, timer naye sire se; doosra apni retry poori karega. Dono pass tabhi `CLOSED`.
:::

## Interview Q&A

:::qa
Retry kab safe hota hai?
---
Jab kaam idempotent ho: do baar par bhi ek result. Key wahi ho to pay pehla result deta hai. Pehle idempotency, phir retry.
:::

:::qa
Backoff aur jitter kyun chahiye?
---
Backoff wait badhata hai, pay par load kam hota hai. Jitter random hissa jodta hai, caller ek pal par retry nahi karte. Wait 200 millisecond se dugna, jitter aadhe tak.
:::

:::qa
Circuit breaker ki teen haalatein kya hain?
---
CLOSED: call jaati hai. Lagataar fail par OPEN: call nahi jaati. 30 second baad HALF_OPEN mein 2 trial permit; dono pass to band, ek fail to phir open, timer naye sire se. Har permit ek `charge()` hai, 3 retry tak, isliye 2 permit matlab 6 HTTP attempt tak. `finally` block interrupt/unexpected exception par permit wapas karta hai, breaker atakta nahi. Resilience4j ka kareeb knob `permittedNumberOfCallsInHalfOpenState` hai, par rule barabar nahi — `minimumNumberOfCalls` ke baad failure rate par khulta hai, half-open faisla permitted call ke baad, 4xx failure jab tak `ignoreExceptions` mein na ho — aur `@CircuitBreaker` wiring bina config kuch nahi karti.
:::

:::qa
Do microservices mein transaction kaise hota hai?
---
Ek transaction do services mein nahi chalta, 2PC use nahi hota. Har service local commit karti hai; fail par compensating action ulta karta hai. Data aakhir mein ek jaisa hota hai, isliye `PENDING` dikhao.
:::

:::qa
Outbox row published kab mark karte ho?
---
Sirf ack ke baad. `kafka.send()` async hai; future par timeout se wait karo, ack mile tabhi `markPublished()`. Fail par row unpublished rehti hai, relay wahi `eventId` header ke saath dobara bhejta hai — at-least-once; consumer dedupe store se duplicate skip karta hai. Id message ke saath jaana chahiye, sirf table mein hota to dedupe namumkin tha.
:::
