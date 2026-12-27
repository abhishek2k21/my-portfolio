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

Analogy pehle: ek badi dukaan mein khana, mithaas aur billing ek hi counter par hai. Billing wala bimaar pade to poori dukaan ruk jaati hai. Alag-alag chhoti dukaanen hon to mithaas wali band ho tab bhi khana bikta rehta hai, bas billing ke liye doosri dukaan tak jaana padta hai. Microservices wahi alag dukaanen hain: har service apna kaam, apna data, aur beech mein network call.

Chapter 28 ki service ek hi app thi. Ab order aur pay alag apps hain. Network call method call jaisi nahi hoti: woh slow ho sakti hai, fail ho sakti hai, aur sabse khatarnaak, jawab gum ho sakta hai jabki kaam ho chuka ho. Isi liye is chapter ka order fix hai: pehle idempotency, phir retry. Ulta order matlab customer se do baar paisa.

Interviewer poochta hai: shared database kyun nahi, retry kab safe hai, circuit breaker kya karta hai, do services mein transaction kaise hota hai. In chaaron ke jawab is chapter mein code ke saath hain.

## Definition

Microservice ek independent application hai jo ek kaam karti hai, us kaam ka data khud rakhti hai, aur doosri services se network par baat karti hai. Monolith mein order aur pay ek hi process ke method hote hain. Yahan boundary HTTP call hai: order kabhi pay ki table par SQL nahi chalata, pay kabhi order ki table nahi padhta.

Chhota example: `POST /orders` order service mein row banata hai, pay service ko `POST /charges` call karta hai, aur jawab `{"orderId":"order-12","status":"PAID","chargeId":"ch-7f3a..."}` aata hai. Status pay ke jawab se aata hai, hardcode nahi hota.

## How it works

### Har service apna data

Order service sirf orders table rakhti hai, pay service sirf charges. Shared database isliye kharab hai ki pay mein column badla to order ki query chupchaap toot sakti hai, aur dono ko ek saath deploy karna padta hai. Network call hi saajhi boundary hai: chhota JSON jaata hai, table nahi khulti.

Scope ki imaandaari: API gateway, service discovery aur config server is chapter mein bane nahi hain. Gateway client ke liye ek front door hota hai jo request sahi service tak bhejta hai, discovery batata hai ki service kis host par hai, config server sabki config ek jagah rakhta hai. Yahan pay ka address `pay.base-url` environment variable se aata hai, jo chhote setup mein kaafi hai. Yeh teeno alag topics hain, yahan sirf naam aur kaam samjho.

### Pehle idempotency, phir retry

Asli khatra yeh hai: pay ne charge kar liya, par jawab network mein gum gaya. Order ko lagta hai call fail hui. Agar order bina soche retry kare to customer se do baar paisa katega.

Iska ilaaj idempotency key hai. Har charge ke saath ek key jaati hai, yahan `charge-order-12`. Pay service pehli baar charge karke result key ke saath rakh leti hai. Wahi key dobara aaye to woh charge dobara nahi karti, pehla result wapas de deti hai. Retry tab safe hota hai jab yeh bandobast pehle se ho.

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

Demo mein dedupe store ek `ConcurrentHashMap` hai, jo ek hi instance par kaam karta hai. Production mein yeh database table hoti hai jisme key par unique constraint hota hai, taaki pay ke saare instance ek hi store dekhein. `computeIfAbsent` ka matlab hai: key nayi hai tabhi charge wala kaam chalega.

### Retry: bounded, backoff aur jitter ke saath, code mein wired

Retry ke teen rule hain. Ek, ginati bandhi hui: zyada se zyada 3 attempts, andha `while` nahi. Do, har attempt ke beech wait badhta hai: 200, phir 400 millisecond. Teen, wait mein jitter hai, matlab thoda random hissa, taaki sau order ek hi pal par retry karke pay ko phir na gira dein. Aur har attempt par wahi idempotency key jaati hai, isliye retry doosra charge nahi bana sakta.

Timeout bhi do alag hain. Connect timeout 200 millisecond socket khulne ka wait hai. Read timeout 500 millisecond jawab ke bytes ka wait hai. Dono ek number mat banao: pehla batata hai peer mila hi nahi, doosra batata hai peer mila par jawab poora nahi aaya.

4xx par retry nahi hota, kyunki galti hamari request mein hai, dobara bhejne se wahi galti wapas aayegi. Retry sirf 5xx aur timeout par hai, jahan dikkat kuch der ki ho sakti hai.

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

Jitter code mein saaf dikh raha hai: `backoff` 200 se dugna hota hai, `jitter` uske aadhe tak ka random number hai, aur neend `backoff + jitter` ki hai. Yeh sirf daava nahi hai, `sleepWithJitter` har fail attempt ke baad sach mein call hota hai.

### Circuit breaker: fail fast aur imaandaar fallback

Pay lagataar fail ho raha ho to har order ka 3 attempt tak rukna bekaar hai. Circuit breaker teen haalaton mein rehta hai. `CLOSED` matlab sab theek, call jaati hai. Lagataar fail par woh `OPEN` ho jaata hai: call jaati hi nahi, jawab turant fallback se aata hai. Kuch der baad `HALF_OPEN` mein ek trial call jaati hai; woh pass ho to breaker band, fail ho to phir open.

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

Fallback imaandaar hona chahiye. Yahan fallback `payment-pending` hai, jhootha `paid` nahi. Order `PAYMENT_PENDING` status mein rehta hai aur baad mein phir koshish hoti hai. Yeh breaker seekhne ke liye haath ka bana hai; production mein Resilience4j jaisi library use hoti hai, haalatein wahi rehti hain.

### Order service: asli call chain

Order pehle apni row `PENDING` status se banata hai, phir pay ko call karta hai, phir pay ke jawab se status badalta hai. Koi status hardcode nahi hai: pay `paid` bole tabhi `PAID`, warna `PAYMENT_PENDING`.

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

Sach yeh hai: do services ke beech ek database transaction nahi chal sakta. 2PC, matlab dono ko ek saath commit karwana, microservices mein aam taur par use nahi hota, kyunki woh dono ko bandh deta hai aur ek ke rukne par doosra bhi ruk jaata hai.

Uske badle saga hai: har service apna local transaction commit karti hai, aur aage ka kadam fail ho to peeche ka kadam ulta kiya jaata hai. Use compensating action kehte hain. Yahan charge fail ho to order `PAYMENT_PENDING` rehta hai aur baad mein ya to charge phir hota hai ya order `CANCELLED` hota hai. Beech ke samay mein data aakhir mein ek jaisa hota hai, har pal nahi. Ise eventual consistency kehte hain, aur user ko `PENDING` status dikhana usi ka hissa hai.

### Kafka aur outbox: aage ka topic, shape yahan

Yeh hissa aage ka hai: Kafka is Spring course mein padhaya nahi gaya, woh alag course hai. Yahan sirf shape samjho. Problem yeh hai: order row commit ho jaaye par event bhejna fail ho jaaye to doosri service ko pata hi nahi chalega. Outbox ka ilaaj hai: event ko usi local transaction mein ek outbox table mein likho jisme order row likhi hai. Dono commit honge ya dono nahi. Phir ek relay woh table padh kar Kafka par event bhejta hai aur row ko published mark karta hai.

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

Consumer taraf delivery at-least-once hoti hai: ek event do baar aa sakta hai. Isliye consumer `eventId` se dedupe karta hai, bilkul idempotency key ki tarah. Yahi is poore chapter ka ek hi sabak hai: network par har cheez do baar ho sakti hai, isliye har kaam aisa banao ki do baar hone par bhi nuksaan na ho.

| Tool | Kaam | Kab | Galti jo rokta hai |
| --- | --- | --- | --- |
| Idempotency key | Wahi key, wahi result | Har charge par, retry se pehle | Do baar paisa katna |
| Bounded retry | 3 attempts, backoff, jitter | 5xx ya timeout par | Kuch der ki dikkat par haar maan lena |
| Circuit breaker | Open ho to call hi nahi | Lagataar fail par | Mare hue pay ko aur load dena |
| Saga | Compensating action | Do services ka kaam | Aadha kaam latka rehna |
| Outbox | Event table mein, relay bheje | Event bhejna ho tab | Row commit, event gum |

Kaun sa chunoon? Yeh paanchon ek doosre ke badle nahi hain, ek saath lagte hain. Order yaad rakho: idempotency pehle, retry uske baad, breaker uske upar.

## Example

Dono service chal rahi hain, order 8080 par aur pay 8081 par. Charge id ka aakhri hissa har baar alag hoga kyunki woh UUID hai, baaki jawab wahi rahega.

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

Line by line: pehla call order banata hai, pay ko charge karta hai aur `PAID` laata hai. Doosra call wahi idempotency key pay ko seedha bhejta hai aur wahi `chargeId` wapas aata hai, naya charge nahi banta. Teesra call pay band hone par hai: retry backoff ke saath koshish karta hai, phir fallback `PAYMENT_PENDING` deta hai. Dhyaan do, jhootha `PAID` kabhi nahi aata.

Khud try karo. Idempotency key har retry attempt par nayi bana di jaaye to kya bigdega?

:::answer
Pay service har attempt ko naya charge samjhegi, kyunki key hi uski pehchaan hai. Pehla charge jawab gum hone par ho chuka hoga, doosra attempt doosra charge bana dega aur customer se do baar paisa katega. Isiliye key order se banti hai aur har attempt par wahi rehti hai.
:::

## Common mistakes

- Retry pehle lagana, idempotency baad mein sochna. Jawab gum ho to do baar paisa katega.
- Andha `while` retry bina max attempts ke. Fail hote pay par load aur badhta hai, outage bada hota hai.
- Jitter ka daava karna par code mein na hona. Wait mein random hissa sach mein judna chahiye.
- 4xx par bhi retry karna. Request galat hai to dobara bhejne se bhi galat hi rahegi.
- Fallback mein jhootha `paid` dena. Imaandaar status `PAYMENT_PENDING` hai.
- Do services mein ek transaction ki ummeed rakhna. Saga aur compensating action hi raasta hai.

## Summary

- **Apna data.** Order orders rakhta hai, pay charges, beech mein sirf HTTP call hai.
- **Idempotency pehle.** Wahi key wahi result deti hai, isliye retry safe hota hai.
- **Retry wired hai.** 3 attempts, 200 se dugna backoff, code mein jitter, 4xx par retry nahi.
- **Circuit breaker.** CLOSED, OPEN, HALF_OPEN; fallback imaandaar `payment-pending` hai.
- **Saga aur outbox.** 2PC nahi hota; compensating action aur outbox table se eventual consistency aati hai.

Spring course yahin khatam hota hai. Agla course Low Level Design hai, jahan chhoti classes aur unke rules likhe jaate hain.

## Practice

1. Naya input: pay pehle attempt par charge karke jawab gum kar deta hai, doosre attempt par jawab sahi aata hai. Customer se kitni baar paisa katega aur order ka status kya hoga?

:::answer
Ek hi baar katega. Doosra attempt wahi idempotency key `charge-order-12` bhejta hai, pay dedupe store se pehla result wapas de deta hai, naya charge nahi banata. Order ko `paid` milta hai aur status `PAID` ho jaata hai.
:::

2. Naya input: pay lagataar fail ho raha hai aur breaker OPEN hai. Naya order aaye to pay ko call jaayegi ya nahi, aur order ka status kya hoga?

:::answer
Call nahi jaayegi. OPEN haalat mein breaker fail fast karta hai aur turant fallback deta hai. Order `PAYMENT_PENDING` status mein rahega, jhootha `PAID` nahi banega. 30 second baad HALF_OPEN mein ek trial call jaayegi.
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
CLOSED mein call normal jaati hai, lagataar fail par breaker OPEN ho jaata hai aur call jaati hi nahi. Kuch der baad HALF_OPEN mein ek trial call jaati hai; pass ho to breaker band, fail ho to phir open. Isse mare hue service ko load nahi milta aur jawab turant fallback se aata hai.
:::

:::qa
Do microservices mein transaction kaise hota hai?
---
Ek database transaction do services mein nahi chalta, aur 2PC aam taur par use nahi hota. Har service apna local transaction commit karti hai aur aage ka kadam fail ho to compensating action se peeche ka kadam ulta hota hai. Data har pal nahi, aakhir mein ek jaisa hota hai, isiliye `PENDING` status dikhana padta hai.
:::
