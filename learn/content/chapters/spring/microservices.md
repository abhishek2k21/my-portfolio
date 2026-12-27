---
title: Microservices
slug: microservices
section: spring
description: RestClient timeouts, retry se pehle Idempotency-Key, exponential backoff + jitter, circuit breakers, Sagas, aur Kafka outbox ke saath Microservices.
tags: [microservices, restclient, idempotency, resilience4j, kafka]
code: java
template: concept
---

## Why it matters

Jab order aur payment ek hi process aur ek hi database share karte hain, toh payment slow hone par order creation bhi atak jaata hai. Unhe alag services mein baantne se har service apna data own karti hai, lekin network failures, timeouts, aur retries par duplicate-charge ka risk aata hai.

Interviewers aapse database-per-service, `RestClient` connect/read timeouts, **retry se pehle `POST /charges` par `Idempotency-Key` kyun zaroori hai**, exponential backoff with jitter, circuit breakers, Sagas (no 2PC), aur Kafka transactional outbox poochte hain.

Asli job mein: `OrderController` `OrderService` ko call karta hai, jo apni DB mein order save karke `PayClient` (`POST /charges`) ko `Idempotency-Key` header, bounded timeouts, aur circuit breaker ke saath call karta hai—ya eventual consistency ke liye Kafka outbox event publish karta hai.

## Definition

Food court ki tarah socho: billing counter aur dosa stall alag-alag counters hain jinke apne registers hain. Agar dosa stall slow ho jaaye toh billing counter freeze nahi hota—dono numbered order slips (`Idempotency-Key`) se baat karte hain taaki ek hi slip dobara aane par do dosa na ban jaayein.

Microservice ek independently deployable application hai jo ek business capability aur apna private database own karti hai, aur doosri services se HTTP (`RestClient`) ya async events (Kafka) se baat karti hai.

## How it works

### Dependency setup: Boot 4.2.0 vs Boot 3.x

```xml
<!-- Spring Boot 4.2.0 (Boot 3.x mein webmvc ki jagah spring-boot-starter-web) -->
<dependency><groupId>org.springframework.boot</groupId><artifactId>spring-boot-starter-webmvc</artifactId></dependency>
<dependency><groupId>io.github.resilience4j</groupId><artifactId>resilience4j-spring-boot3</artifactId></dependency>
<dependency><groupId>org.springframework.kafka</groupId><artifactId>spring-kafka</artifactId></dependency>
```

### Real call chain, timeouts, aur retry se pehle `Idempotency-Key`

Bina collaborator ko call kiye fake `"placed"` response hardcode mat karo. Real call chain mein `OrderController` `OrderService.placeOrder(cmd)` ko call karta hai, jo apni DB mein `PENDING` order save karke `PayClient.charge(...)` (`SimpleClientHttpRequestFactory` par alag `200ms` connect aur `500ms` read timeout ke saath) call karta hai, aur order ko `PAID` ya `FAILED` mark karta hai.

**Critical rule:** `POST /charges` naturally idempotent **nahi** hai. Agar `Pay` card charge kar de aur response `500ms` par timeout ho jaaye, toh blind retry customer ko do baar charge kar dega! Hamesha `Idempotency-Key` header (`idem-ord-501`) bhejo aur server-side dedupe store mein processed keys rakho taaki same key dobara aane par purana result hi return ho.

### Exponential backoff + jitter aur Circuit Breaker

- **Retry with backoff + jitter:** Idempotent calls par Resilience4j `Retry` (`maxAttempts(3)`, `IntervalFunction.ofExponentialRandomBackoff(200, 2)`) lagao. Jitter delays ko thoda aage-peeche karke synchronized thundering-herd spike rokta hai.
- **Circuit Breaker:** Sliding window mein failures ginta hai. **CLOSED** mein calls jaate hain; failure threshold (jaise 50%) paar hote hi yeh **OPEN** hokar `Pay` ko call kiye bina fast fail karta hai; wait duration ke baad **HALF-OPEN** kuch probe requests bhej kar check karta hai ki service recover hui ya nahi.

### Saga (no 2PC) aur Kafka Transactional Outbox

Microservices mein Two-Phase Commit (2PC) databases lock karta hai aur availability girata hai. Iske bajaye **eventual consistency** ke liye **Saga** use karo: har service local commit karti hai aur agla step trigger karti hai (ya failure par `refundCharge` jaisa compensating action chalati hai). Dual-write bug (DB commit pass, Kafka send fail) se bachne ke liye **ek hi `@Transactional` DB commit** mein order aur `outbox_events` row save karo, phir Kafka par publish karo:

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
        // Charge karne se pehle orderId / Idempotency-Key se dedupe karo
    }
}
```

| | Monolith | Microservices (Sync `RestClient` + Saga/Kafka) |
| --- | --- | --- |
| Data ownership | Shared database | Database per service (cross-service SQL nahi) |
| Failure isolation | Ek stall poora process rok sakta hai | Timeouts, Circuit Breaker, exponential backoff + jitter |
| Consistency | Single ACID transaction | Saga + Transactional Outbox (eventual consistency, no 2PC) |
| Safe retries | In-process method call | Retry se pehle `Idempotency-Key` + dedupe store |

## Example

Pehle `RestClient` timeouts aur `Idempotency-Key` ke saath real `OrderController -> OrderService -> PayClient` call chain:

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

Ab `RetryChargeDemo` ek runnable JDK 21 program hai jo `Idempotency-Key` dedupe store wale flaky `PayService` par real exponential backoff + jitter chalata hai:

```java RetryChargeDemo.java run
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.ThreadLocalRandom;

public class RetryChargeDemo {
    // Idempotency-Key dedupe store ke saath simulated Pay service
    static class PayService {
        private final Map<String, String> dedupeStore = new ConcurrentHashMap<>();
        private int calls = 0;

        String charge(String idempotencyKey, String orderId, int amount) {
            calls++;
            // Pehle do network attempts par transient 503 simulate karo
            if (calls <= 2) {
                throw new RuntimeException("503 Service Unavailable");
            }
            // Dedupe store guarantee deta hai ki same Idempotency-Key double-charge na kare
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
        // Same Idempotency-Key replay karne par bina dobara charge kiye stored result milta hai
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

Ab `CircuitBreakerDemo` dikhata hai ki circuit breaker lagatar failures ke baad kaise `OPEN` hokar fast-fail karta hai, aur `HALF-OPEN` se recover hota hai:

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
        // CLOSED -> OPEN -> HALF_OPEN -> CLOSED transitions dikhata hai
        Breaker cb = new Breaker();
        System.out.println(cb.call(false));
        System.out.println(cb.call(false));
        System.out.println(cb.call(true)); // OPEN state mein blocked
        cb.halfOpenProbe();
        System.out.println(cb.call(true)); // probe pass -> CLOSED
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

Khud try karo. `PayService` ko card charge karne se *pehle* `Idempotency-Key` se `dedupeStore` kyun check karna chahiye?

:::answer
Agar pehla POST /charges server par successful ho gaya lekin HTTP response timeout ho gaya, toh client ka retry wahi Idempotency-Key bhejega. dedupeStore check karne se customer ko dobara charge kiye bina stored "paid" JSON wapas mil jaata hai.
:::

## Common mistakes

- Bina `Idempotency-Key` aur server-side dedupe store ke `POST /charges` retry karna, jisse read timeout par duplicate charges hote hain.
- Bina max attempts, exponential backoff, aur jitter ke tight `while` loop mein retry karna, jisse outage aur badhta hai.
- Circuit breaker na lagana, jisse slow downstream calls caller ke saare threads block kar dete hain.
- Microservices ke beech Sagas aur eventual consistency ki jagah 2PC distributed transactions maan lena.
- Transactional outbox ke bina DB aur Kafka mein dual-write karna, jisse DB commit aur `kafka.send()` ke beech crash hone par events kho jaate hain.

## Summary

- **Database per service.** Order aur Pay alag schemas own karte hain; shared SQL ke bajaye `RestClient` ya Kafka se baat karte hain.
- **Idempotency first.** `POST /charges` retry karne se pehle hamesha `Idempotency-Key` bhejo aur dedupe store check karo.
- **Resilience.** Alag connect/read timeouts ke saath bounded exponential backoff + jitter (`RetryChargeDemo`) aur Circuit Breaker (`CLOSED -> OPEN -> HALF-OPEN`) lagao.
- **Sagas over 2PC.** Multi-service workflows ko compensating actions aur eventual consistency wale Sagas se chalao.
- **Kafka Outbox.** Kafka par publish karne se pehle ek hi `@Transactional` commit mein domain rows + outbox events likho.

Agla course Low Level Design hai, jahan hum clean classes, interfaces, aur design patterns model karte hain.

## Practice

1. `OrderService` `Idempotency-Key: idem-ord-777` ke saath `POST /charges` bhejta hai, `Pay` card charge karta hai, aur response `500ms` par timeout ho jaata hai. Retry wahi key bhejta hai. `Pay` ko kya karna chahiye?

:::answer
Pay apne dedupe store mein idem-ord-777 check karega, pehle se completed charge record payega, aur customer ko dobara charge kiye bina original 200 JSON response return karega.
:::

2. Baar-baar `503` errors par Circuit Breaker `OPEN` state mein kyun jaata hai, aur `HALF-OPEN` mein kya hota hai?

:::answer
OPEN state struggle kar rahi downstream service ko hit kiye bina locally fast fail karti hai, jisse threads bachte hain aur Pay ko recover hone ka time milta hai. Wait duration ke baad HALF-OPEN kuch probe requests bhejta hai; agar woh pass hon toh CLOSED hota hai, warna wapas OPEN ho jaata hai.
:::

## Interview Q&A

:::qa
POST /charges retry karne se pehle Idempotency-Key kyun zaroori hai?
---
POST /charges idempotent nahi hota. Agar Pay charge process kar de lekin 200 response Order tak pahunchne se pehle network drop ho jaaye, toh bina Idempotency-Key ke retry doosra charge bana dega. Dedupe store mein key ke saath response save karne se retries safely purana result lautate hain.
:::

:::qa
Exponential backoff, jitter, aur circuit breaker ek saath kaise kaam karte hain?
---
Exponential backoff bounded retries ke beech wait double karta hai (jaise 200ms, 400ms), aur jitter randomness jodta hai taaki multiple callers ek hi millisecond par retry na karein. Agar failures threshold paar karein, toh circuit breaker OPEN hokar fast fail karta hai jab tak HALF-OPEN probes pass na hon.
:::

:::qa
Microservices mein 2PC se kyun bachte hain, aur Saga + Kafka Outbox ise kaise solve karte hain?
---
Two-phase commit (2PC) network ke paar locks hold karta hai aur availability girata hai. Saga local ACID transactions aur compensating actions se eventual consistency deta hai. Domain entity ke saath hi @Transactional commit mein outbox table likhne se Kafka publish se pehle koi event miss nahi hota.
:::

### Interview me ye bolo:

- "Kisi bhi non-idempotent `POST /charges` ko retry karne se pehle hum dedupe store ke saath `Idempotency-Key` header lagate hain taaki timeout retries double-charge na karein."
- "Hum `RestClient` par alag connect/read timeouts, exponential backoff + jitter, aur fast-fail ke liye Circuit Breaker (`CLOSED -> OPEN -> HALF-OPEN`) wire karte hain."
- "Hum services ke beech 2PC avoid karke compensating actions wale Sagas aur eventual consistency ke liye Kafka transactional outbox use karte hain."
