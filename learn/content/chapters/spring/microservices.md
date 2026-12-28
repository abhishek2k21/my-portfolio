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

Analogy pehle: ek badi dukaan mein khana, mithaas aur billing ek hi counter par hai. Billing wala bimaar pade to poori dukaan ruk jaati hai. Alag chhoti dukaanen hon to mithaas wali band ho tab bhi khana bikta hai, bas billing ke liye doosri dukaan jaana padta hai. Microservices wahi hain: har service ka apna kaam, apna data, beech mein network call.

Chapter 28 ki service ek app thi; ab order aur pay alag hain. Network call method call jaisi nahi: woh slow ya fail ho sakti hai, aur sabse khatarnaak, kaam ho jaane par bhi jawab gum ho sakta hai. Isi liye order fix hai: pehle idempotency, phir retry. Ulta order matlab customer se do baar paisa.

Interviewer poochta hai: shared database kyun nahi, retry kab safe hai, circuit breaker kya karta hai, do services mein transaction kaise hota hai. Chaaron jawab yahan code ke saath hain.

## Definition

Microservice ek independent application hai jo ek kaam karti hai, uska data khud rakhti hai, aur doosri services se network par baat karti hai. Monolith mein order aur pay ek process ke method hote hain. Yahan boundary HTTP call hai: order kabhi pay ki table par SQL nahi chalata, pay kabhi order ki nahi padhta.

Chhota example: `POST /orders` order mein row banata hai, pay ko `POST /charges` call karta hai, jawab `{"orderId":"order-12","status":"PAID","chargeId":"ch-7f3a..."}` aata hai. Status pay ke jawab se aata hai, hardcode nahi.

## How it works

### Har service apna data

Order sirf orders table rakhta hai, pay sirf charges. Shared database kharab hai: pay mein column badla to order ki query chupchaap toot sakti hai, aur dono ek saath deploy karne padte hain. Network call hi boundary hai: chhota JSON jaata hai, table nahi khulti.

Scope ki imaandaari: API gateway, service discovery aur config server yahan bane nahi hain. Gateway client ka front door hai, jo request sahi service tak bhejta hai; discovery batata hai service kis host par hai; config server sabki config ek jagah rakhta hai. Yahan pay ka address `pay.base-url` environment variable se aata hai, chhote setup mein kaafi hai. Yahan sirf naam aur kaam samjho.

### Dependencies: poora pom

Order ka pom neeche poora hai, copy-paste ke liye taiyaar. Pay ko is demo mein sirf `webmvc`, `actuator` aur test starter chahiye; baaki order ke hain. Breaker haath ka bana hai, isliye Resilience4j ki do line tabhi jodo jab use library se badlo. Version parent deta hai; sirf Resilience4j ka khud likhna padta hai, kyunki Boot use manage nahi karta.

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

Boot 3.x mein kuch naam alag hain, sab nahi. Galat naam Maven mein fail hota hai, isliye table yaad rakho:

| Kaam | Boot 4.2.0 (course) | Boot 3.x (interview) |
| --- | --- | --- |
| Web | `spring-boot-starter-webmvc` | `spring-boot-starter-web` |
| Kafka | `spring-boot-starter-kafka` | `org.springframework.kafka:spring-kafka` |
| Resilience4j | `resilience4j-spring-boot4` + `spring-boot-starter-aspectj` | `resilience4j-spring-boot3` + `spring-boot-starter-aop` |
| Test | `spring-boot-starter-webmvc-test`, `-data-jpa-test`, `-kafka-test` | `spring-boot-starter-test` + `org.springframework.kafka:spring-kafka-test` |
| JPA, validation, actuator | `spring-boot-starter-data-jpa`, `-validation`, `-actuator` | wahi naam |

### Pehle idempotency, phir retry

Asli khatra: pay ne charge kar liya, par jawab gum gaya. Order ko lagta hai call fail hui; bina soche retry kare to customer se do baar paisa katega.

Ilaaj idempotency key hai. Har charge ke saath ek key jaati hai, yahan `charge-order-12`. Pay pehli baar charge karke result key ke saath rakh leta hai. Wahi key dobara aaye to charge dobara nahi hota, pehla result wapas milta hai. Retry tabhi safe hai jab yeh pehle se ho.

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

Demo mein dedupe store `ConcurrentHashMap` hai, ek instance ke liye kaafi. Production mein yeh database table hoti hai jisme key par unique constraint hota hai, taaki pay ke saare instance ek hi store dekhein. `computeIfAbsent` matlab: key nayi hai tabhi charge wala kaam chalega.

### Retry: bounded, backoff aur jitter ke saath, code mein wired

Retry ke teen rule hain. Ek, ginati bandhi: zyada se zyada 3 attempts, andha `while` nahi. Do, wait badhta hai: 200, phir 400 millisecond. Teen, wait mein jitter hai — thoda random hissa — taaki sau order ek pal par retry karke pay ko phir na gira dein. Har attempt par wahi idempotency key jaati hai, isliye retry doosra charge nahi bana sakta.

Timeout do alag hain. Connect timeout 200 millisecond socket khulne ka wait hai; read timeout 500 millisecond jawab ke bytes ka. Dono ek number mat banao: pehla matlab peer mila hi nahi, doosra matlab peer mila par jawab poora nahi aaya.

4xx par retry nahi: galti hamari request mein hai, dobara bhejne se wahi galti wapas aayegi. Retry sirf 5xx aur timeout par hai, jahan dikkat kuch der ki ho sakti hai.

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

Jitter code mein dikhta hai: `backoff` 200 se dugna hota hai, `jitter` uske aadhe tak ka random number hai, neend `backoff + jitter` ki hai. Yeh sirf daava nahi: `sleepWithJitter` har fail attempt ke baad sach mein call hota hai.

### Circuit breaker: fail fast aur imaandaar fallback

Pay lagataar fail ho to har order ka 3 attempt rukna bekaar hai. Circuit breaker ki teen haalatein hain. `CLOSED`: sab theek, call jaati hai. Lagataar fail par `OPEN`: call jaati hi nahi, jawab turant fallback se aata hai. 30 second baad `HALF_OPEN` aaram nahi, bandha trial hai: sirf 2 trial permit. Dono pass hon tabhi `CLOSED`; ek fail ho to turant phir `OPEN` aur 30 second ka timer naye sire se. Permit khatam hon to nayi call ko bhi fallback milta hai, trial nahi. Isiliye breaker `HALF_OPEN` mein atka nahi reh sakta: har trial ya band karega, ya phir kholega.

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

Fallback imaandaar ho: yahan `payment-pending` hai, jhootha `paid` nahi. Order `PAYMENT_PENDING` rehta hai aur baad mein phir koshish hoti hai. Code mein dekho: 4xx par `onIgnored()` trial permit wapas karta hai, kyunki pay ne jawab diya tha, galti hamari request mein thi. Yeh na ho to permit kharch hokar breaker `HALF_OPEN` mein atka reh sakta tha.

Yeh breaker seekhne ke liye haath ka bana hai. Production mein Resilience4j wahi kaam annotation aur config se karta hai; upar wale 2 permit config mein aise dikhte hain:

```yaml
resilience4j.circuitbreaker.instances.pay:
  slidingWindowSize: 10
  failureRateThreshold: 50
  waitDurationInOpenState: 30s
  permittedNumberOfCallsInHalfOpenState: 2   # HALF_OPEN mein sirf 2 trial call
```

`permittedNumberOfCallsInHalfOpenState` wahi `halfOpenPermits` hai jo haath wale code mein hai: naam alag, rule wahi — trial bandha hua, pass par band, fail par phir open.

### Order service: asli call chain

Order pehle apni row `PENDING` se banata hai, phir pay ko call karta hai, phir pay ke jawab se status badalta hai. Koi status hardcode nahi: pay `paid` bole tabhi `PAID`, warna `PAYMENT_PENDING`.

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

Sach yeh hai: do services ke beech ek database transaction nahi chal sakta. 2PC — dono ko ek saath commit karwana — microservices mein aam taur par use nahi hota, kyunki woh dono ko bandh deta hai; ek ruke to doosra bhi ruk jaata hai.

Uske badle saga hai: har service apna local transaction commit karti hai, aur aage ka kadam fail ho to peeche ka ulta kiya jaata hai — compensating action. Yahan charge fail ho to order `PAYMENT_PENDING` rehta hai; baad mein ya charge phir hota hai ya order `CANCELLED`. Beech mein data aakhir mein ek jaisa hota hai, har pal nahi: eventual consistency. User ko `PENDING` status dikhana usi ka hissa hai.

### Kafka aur outbox: aage ka topic, shape yahan

Yeh hissa aage ka hai: Kafka is Spring course mein nahi padhaya gaya, woh alag course hai; yahan sirf shape samjho. Problem: order row commit ho par event bhejna fail ho to doosri service ko pata nahi chalega. Outbox ka ilaaj: event usi local transaction mein outbox table mein likho jisme order row hai — dono commit honge ya dono nahi. Phir relay woh table padh kar Kafka par event bhejta hai. Ek order fix hai, wahi asli sabak: row published tabhi mark karo jab Kafka ne ack diya ho. `kafka.send()` async hai, turant future de kar laut aata hai; ack se pehle mark kiya aur send fail hua to event hamesha ke liye gum, relay use dobara bhejega hi nahi.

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

Relay mein `.get(5, TimeUnit.SECONDS)` ack ka wait karta hai: ack mila tabhi `markPublished()`. Send fail ya ack timeout ho to row unpublished rehti hai aur agla round use dobara bhejta hai. Isiliye delivery at-least-once hai, exactly-once nahi: ack ke baad, mark se pehle app gire to wahi event dobara jaayega. Consumer isliye `eventId` se dedupe karta hai, idempotency key ki tarah. Callback bhi wahi hai: `whenComplete` mein success par hi mark karo, failure par chhod do. Poore chapter ka ek sabak: network par har cheez do baar ho sakti hai, isliye har kaam aisa banao ki do baar hone par nuksaan na ho.

| Tool | Kaam | Kab | Galti jo rokta hai |
| --- | --- | --- | --- |
| Idempotency key | Wahi key, wahi result | Har charge par, retry se pehle | Do baar paisa katna |
| Bounded retry | 3 attempts, backoff, jitter | 5xx ya timeout par | Kuch der ki dikkat par haar maan lena |
| Circuit breaker | Open ho to call hi nahi, HALF_OPEN mein sirf 2 trial | Lagataar fail par | Mare hue pay ko aur load dena |
| Saga | Compensating action | Do services ka kaam | Aadha kaam latka rehna |
| Outbox | Event table mein, ack ke baad hi published mark | Event bhejna ho tab | Row commit, event gum |

Kaun sa chunoon? Yeh paanchon ek doosre ke badle nahi, ek saath lagte hain. Order yaad rakho: idempotency pehle, retry baad mein, breaker uske upar.

## Example

Dono service chal rahi hain, order 8080 par, pay 8081 par. Charge id ka aakhri hissa har baar alag hoga, kyunki woh UUID hai; baaki jawab wahi rahega.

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

Line by line: pehla call order banata hai, pay se charge karta hai, `PAID` laata hai. Doosra wahi idempotency key pay ko seedha bhejta hai aur wahi `chargeId` wapas aata hai, naya charge nahi. Teesra pay band hone par hai: retry backoff se koshish karta hai, phir fallback `PAYMENT_PENDING` deta hai. Jhootha `PAID` kabhi nahi aata.

Khud try karo, naya input: order-99 ka pehla attempt charge kar deta hai par jawab gum ho jaata hai. Kisi ne code badal kar har attempt par nayi key bana di hai, to doosra attempt `charge-order-99-2` bhejta hai. Customer se kitni baar paisa katega?

:::answer
Do baar. Pay ke liye key hi pehchaan hai: `charge-order-99-2` nayi key hai, isliye woh naya charge banata hai, jabki pehla charge ho chuka tha. Sahi code mein key order se banti hai aur har attempt par wahi `charge-order-99` rehti hai, to doosra attempt pehla result wapas laata hai aur paisa ek hi baar kat-ta hai.
:::

## Common mistakes

- Retry pehle lagana, idempotency baad mein sochna. Jawab gum ho to do baar paisa katega.
- Andha `while` retry bina max attempts ke, jitter ka daava par code mein na hona, aur 4xx par bhi retry karna. Ginati bandho aur wait mein random hissa sach mein jodo, warna fail hote pay par load badhkar outage bada hota hai; request galat hai to dobara bhejne se bhi galat hi rahegi.
- Fallback mein jhootha `paid` dena. Imaandaar status `PAYMENT_PENDING` hai.
- Do services mein ek transaction ki ummeed rakhna. Saga aur compensating action hi raasta hai.
- Outbox row ko `kafka.send()` ke turant baad published mark karna. Send async hai; ack se pehle mark kiya aur send fail hua to event gum. Pehle ack, phir mark; fail ho to unpublished chhodo taaki relay dobara bheje.
- `HALF_OPEN` mein bina ginati ke trial call jaane dena, ya trial ka result breaker ko batana hi bhool jaana. Permit bandhe hue rakho: dono pass to band, ek fail to phir open, 4xx par permit wapas. Warna breaker `HALF_OPEN` mein atka reh sakta hai.

## Summary

- **Apna data.** Order orders rakhta hai, pay charges, beech mein sirf HTTP call hai.
- **Idempotency pehle.** Wahi key wahi result deti hai, isliye retry safe hota hai.
- **Retry wired hai.** 3 attempts, 200 se dugna backoff, code mein jitter, 4xx par retry nahi.
- **Circuit breaker.** CLOSED, OPEN, phir HALF_OPEN mein sirf 2 trial permit: dono pass to band, ek fail to phir open. Fallback imaandaar `payment-pending` hai.
- **Saga aur outbox.** 2PC nahi hota; compensating action aur outbox table se eventual consistency aati hai. Outbox row ack ke baad hi published mark hoti hai, fail par unpublished reh kar dobara jaati hai, isliye consumer `eventId` se dedupe karta hai.

Spring course yahin khatam hota hai. Agla course Low Level Design hai, jahan chhoti classes aur unke rules likhe jaate hain.

## Practice

1. Naya input: pay pehle attempt par charge karke jawab gum kar deta hai, doosre attempt par jawab sahi aata hai. Customer se kitni baar paisa katega aur order ka status kya hoga?

:::answer
Ek hi baar katega. Doosra attempt wahi idempotency key `charge-order-12` bhejta hai, pay dedupe store se pehla result wapas de deta hai, naya charge nahi banata. Order ko `paid` milta hai aur status `PAID` ho jaata hai.
:::

2. Naya input: breaker OPEN hai, 30 second poore ho gaye, aur ek saath 3 order aa gaye. Pay ab bhi down hai. Kitni call pay tak jaayengi aur teesre order ka kya hoga?

:::answer
Sirf 2 call jaayengi, kyunki `HALF_OPEN` mein sirf 2 trial permit hain. Teesre order ko permit nahi milega, use turant fallback milega aur woh `PAYMENT_PENDING` rahega. Trial fail hote hi breaker phir `OPEN` ho jaayega aur 30 second ka timer naye sire se chalega. Dono trial pass hote tabhi breaker `CLOSED` hota.
:::

## Interview Q&A

:::qa
Retry kab safe hota hai?
---
Retry tab safe hai jab kaam idempotent ho, matlab do baar hone par bhi ek hi result aaye. Charge par idempotency key jaati hai aur pay wahi key par pehla result wapas de deta hai. Isiliye hum pehle idempotency lagate hain, retry uske baad.
:::

:::qa
Backoff aur jitter kyun chahiye?
---
Backoff har attempt ke beech wait badhata hai, taaki fail hote pay par load kam ho. Jitter us wait mein random hissa jodta hai, taaki saare caller ek hi pal par retry na karein. Hamare code mein wait 200 millisecond se dugna hota hai aur jitter uske aadhe tak ka hota hai.
:::

:::qa
Circuit breaker ki teen haalatein kya hain?
---
CLOSED mein call normal jaati hai, lagataar fail par breaker OPEN ho jaata hai aur call jaati hi nahi. 30 second baad HALF_OPEN mein bandhe hue trial permit milte hain, hamare code mein 2; dono pass hon to breaker band, ek bhi fail ho to phir open aur timer naye sire se. Resilience4j mein yahi `permittedNumberOfCallsInHalfOpenState` hai. Isse mare hue service ko load nahi milta, breaker HALF_OPEN mein atka nahi rehta, aur jawab turant fallback se aata hai.
:::

:::qa
Do microservices mein transaction kaise hota hai?
---
Ek database transaction do services mein nahi chalta, aur 2PC aam taur par use nahi hota. Har service apna local transaction commit karti hai aur aage ka kadam fail ho to compensating action se peeche ka kadam ulta hota hai. Data har pal nahi, aakhir mein ek jaisa hota hai, isiliye `PENDING` status dikhana padta hai.
:::

:::qa
Outbox row published kab mark karte ho?
---
Sirf Kafka ke ack ke baad. `kafka.send()` async hai, isliye hum future par timeout ke saath wait karte hain; ack mila tabhi `markPublished()` hota hai. Send fail ho to row unpublished rehti hai aur relay use dobara bhejta hai, isliye delivery at-least-once hai aur consumer `eventId` se dedupe karta hai. Ack se pehle mark karna event gum karne ka sabse aasan tareeka hai.
:::
