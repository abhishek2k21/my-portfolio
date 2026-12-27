---
title: Actuator and logging
slug: actuator-and-logging
section: spring
description: Spring Boot Actuator health (Boot 4 vs Boot 3 body), graceful shutdown, structured logging, @Async, @Scheduled, aur application events.
tags: [actuator, health, logging, async, scheduled]
template: concept
code: java
---

## Why it matters

Ek external system—jaise load balancer ya Kubernetes probe—ko bina business endpoints call kiye pata hona chahiye ki aapki service healthy hai ya nahi. Saath hi production services ko deploy ke waqt graceful shutdown, clean logs, aur background tasks chahiye jo HTTP threads ko block na karein.

Interviewers aapse expect karte hain ki aap `health`, `info`, aur `metrics` mein farak samjhein, sensitive endpoints locked rakhein, graceful shutdown configure karein, aur `@Async`, `@Scheduled`, aur `ApplicationEventPublisher` / `@EventListener` wire kar sakein.

Asli job mein: load balancer `/actuator/health` poll karta hai, `SIGTERM` rolling deploy par graceful shutdown trigger karta hai, aur background events HTTP thread se alag chalte hain. Yahan `HealthLock` `/actuator/health` par `200` (`UP`) aur `/actuator/info` tatha `/actuator/metrics` par `404` laata hai, jabki `DeskLog` `INFO` par `desk` log karta hai aur `1` hit ginta hai.

## Definition

Actuator ko gaadi ke dashboard ki tarah samjho: engine-check light (`health`) load balancer ko batati hai ki gaadi chal sakti hai ya nahi, odometer (`metrics`) counts ginta hai, aur black-box recorder (`logging`) execution events record karta hai.

Spring Boot Actuator HTTP par operational endpoints (`health`, `metrics`) deta hai, SLF4J/Logback execution logs likhta hai, aur Spring ke `@Async`, `@Scheduled`, tatha event listeners background kaam sambhalte hain.

## How it works

### Dependency setup: Boot 4.2.0 vs Boot 3.x

```xml
<!-- Spring Boot 4.2.0 (Boot 3.x mein webmvc ki jagah spring-boot-starter-web) -->
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-webmvc</artifactId>
</dependency>
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-actuator</artifactId>
</dependency>
```

### Health endpoint: Boot 4 vs Boot 3 response body

`management.endpoints.web.exposure.include=health` set karne se sirf `/actuator/health` HTTP par khulta hai, aur `info`, `metrics`, `env`, `heapdump` band (`404`) rehte hain. `management.endpoint.health.show-details=never` internal DB details chhupata hai, **lekin Boot 4.2 mein probe groups default mein aate hain**:

- **Spring Boot 4.2:** `{"groups":["liveness","readiness"],"status":"UP"}`
- **Spring Boot 3.x (bina probe groups enable kiye):** `{"status":"UP"}`

`liveness` batata hai process zinda hai; `readiness` batata hai traffic lene ke liye taiyar hai.

### Graceful shutdown aur logging levels

Rolling deploys par Kubernetes `SIGTERM` bhejta hai. Bina graceful shutdown ke chal rahi HTTP requests beech mein kat jaati hain. Ise on karne par Spring Boot nayi requests lena band karke active requests ko timeout tak poora hone deta hai:

```properties
server.shutdown=graceful
spring.lifecycle.timeout-per-shutdown-phase=30s
```

Production mein logging level `INFO` ya `WARN` rakhte hain (`DEBUG` har SQL aur header likhta hai jisse secrets leak ho sakte hain). `DeskLog` root ko `OFF`, `dev.learn.library` ko `INFO`, aur `%msg%n` set karta hai taaki stdout bina timestamp ke `desk` print kare.

### `@Async`, `@Scheduled`, aur Application Events

Slow side effects (jaise email ya audit log) ko HTTP request thread se alag karne ke liye `ApplicationEventPublisher`, `@EventListener`, `@Async`, aur `@Scheduled` use karo:

```java
record CardCreatedEvent(String name) {}

@Service
class CardPublisher {
    private final ApplicationEventPublisher events;
    CardPublisher(ApplicationEventPublisher events) { this.events = events; }

    void create(String name) {
        events.publishEvent(new CardCreatedEvent(name));
    }
}

@Component
class CardSideEffects {
    @Async
    @EventListener
    void onCardCreated(CardCreatedEvent event) {
        // HTTP thread ke bajaye task executor thread par chalta hai
    }

    @Scheduled(fixedDelay = 60_000)
    void sweepExpiredTokens() {
        // Background mein periodically chalta hai (@EnableAsync + @EnableScheduling ke saath)
    }
}
```

| | `health` | `info` | `metrics` |
| --- | --- | --- | --- |
| Kya hai | Process traffic le sakta hai ya nahi | Build version ya commit metadata | Numeric counters aur timers |
| Syntax | `/actuator/health` | `/actuator/info` | `/actuator/metrics` |
| Kab use karo | Load balancers aur k8s probes | Internal deploy verification | Auth/internal net ke peeche dashboards |
| Common pitfall | `show-details=always` public rakhna | Ise readiness check samajhna | `include=*` (`env`, `heapdump`) kholna |

## Example

Pehle health aur do closed paths (`200`, UP JSON, `404`, `404`). Phir ek logged request (`desk`, `Meera`, `1`).

```java HealthLock.java run
package dev.learn.library;

import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class HealthLock {
    public static void main(String[] args) throws Exception {
        // Sirf health khula hai. info aur metrics band hain.
        System.setProperty("server.port", "0");
        System.setProperty("spring.main.banner-mode", "off");
        System.setProperty("logging.level.root", "OFF");
        System.setProperty("spring.main.log-startup-info", "false");
        System.setProperty("management.endpoints.web.exposure.include", "health");
        System.setProperty("management.endpoint.health.show-details", "never");
        System.setProperty("spring.datasource.url", "jdbc:h2:mem:health;DB_CLOSE_DELAY=-1");
        System.setProperty("spring.datasource.username", "sa");
        System.setProperty("spring.datasource.password", "");
        System.setProperty("spring.jpa.hibernate.ddl-auto", "create-drop");
        System.setProperty("spring.jpa.open-in-view", "false");
        try (var ctx = SpringApplication.run(HealthLock.class, args)) {
            String port = ctx.getEnvironment().getProperty("local.server.port");
            HttpClient http = HttpClient.newHttpClient();
            HttpResponse<String> health = http.send(
                HttpRequest.newBuilder(URI.create("http://127.0.0.1:" + port + "/actuator/health")).build(),
                HttpResponse.BodyHandlers.ofString());
            System.out.println(health.statusCode());
            System.out.println(health.body());
            HttpResponse<String> info = http.send(
                HttpRequest.newBuilder(URI.create("http://127.0.0.1:" + port + "/actuator/info")).build(),
                HttpResponse.BodyHandlers.ofString());
            System.out.println(info.statusCode());
            HttpResponse<String> metrics = http.send(
                HttpRequest.newBuilder(URI.create("http://127.0.0.1:" + port + "/actuator/metrics")).build(),
                HttpResponse.BodyHandlers.ofString());
            System.out.println(metrics.statusCode());
        }
    }
}
```

**Expected output**

```output
200
{"groups":["liveness","readiness"],"status":"UP"}
404
404
```

```java DeskLog.java run
package dev.learn.library;

import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
class LogDesk {
    private static final Logger log = LoggerFactory.getLogger(LogDesk.class);
    private int hits;
    @GetMapping("/desk")
    public String desk() {
        hits++;
        log.info("desk");
        return "Meera";
    }
    public int hits() { return hits; }
}

@SpringBootApplication
public class DeskLog {
    public static void main(String[] args) throws Exception {
        // Log line mein timestamp nahi hai taaki stdout deterministic rahe.
        System.setProperty("server.port", "0");
        System.setProperty("spring.main.banner-mode", "off");
        System.setProperty("spring.main.log-startup-info", "false");
        System.setProperty("logging.level.root", "OFF");
        System.setProperty("logging.level.dev.learn.library", "INFO");
        System.setProperty("logging.pattern.console", "%msg%n");
        try (var ctx = SpringApplication.run(DeskLog.class, args)) {
            String port = ctx.getEnvironment().getProperty("local.server.port");
            HttpResponse<String> res = HttpClient.newHttpClient().send(
                HttpRequest.newBuilder(URI.create("http://127.0.0.1:" + port + "/desk")).build(),
                HttpResponse.BodyHandlers.ofString());
            System.out.println(res.body());
            System.out.println(ctx.getBean(LogDesk.class).hits());
        }
    }
}
```

**Expected output**

```output
desk
Meera
1
```

Khud try karo. Actuator classpath par hone ke bawajood `/actuator/metrics` `404` kyun deta hai?

:::answer
management.endpoints.web.exposure.include sirf health par set hai. Classpath par Actuator hone se endpoints internally bante hain, lekin HTTP par sirf exposure list wale endpoints hi khulte hain.
:::

## Common mistakes

- Production mein `management.endpoints.web.exposure.include=*` set karna, jisse `env`, `beans`, aur `heapdump` khul jaate hain.
- `server.shutdown` ko `graceful` ki jagah `immediate` chhod dena, jisse `SIGTERM` par active requests toot jaati hain.
- Production mein root logging `DEBUG` par chhodna, jisse logs bharte hain aur tokens/headers leak ho sakte hain.
- `@Async` ya `@Scheduled` lagate waqt `@EnableAsync` ya `@EnableScheduling` bhool jaana.
- Ek hi class ke andar `this.asyncMethod()` call karna—Spring proxy bypass hota hai aur method synchronously chalta hai.

## Summary

- **Health lock.** Publicly sirf `health` kholo (`200`, `UP`); Boot 4.2 `liveness`/`readiness` groups dikhata hai jabki Boot 3 default `{"status":"UP"}` deta hai.
- **Closed endpoints.** `info`, `metrics`, `env`, aur `heapdump` ko band (`404`) ya internal auth ke peeche rakho.
- **Graceful shutdown.** `server.shutdown=graceful` aur `timeout-per-shutdown-phase` set karo taaki rolling deploys active requests poori karein.
- **Logging.** Production mein `INFO`/`WARN` rakho; `DeskLog` deterministic output ke liye `%msg%n` use karta hai.
- **Background work.** Decoupled async aur periodic jobs ke liye `ApplicationEventPublisher` + `@EventListener`, `@Async`, aur `@Scheduled` use karo.

Agla chapter aapke JAR ko multi-stage Docker image mein pack karta hai aur Docker Compose se Postgres jodta hai.

## Practice

1. Ek pod ko `SIGTERM` milta hai jab ek `POST /orders` request ko poora hone mein 4 seconds aur lagenge. `server.shutdown=graceful` aur `spring.lifecycle.timeout-per-shutdown-phase=30s` ke saath kya hoga?

:::answer
Spring Boot nayi requests lena band karega, readiness ko OUT_OF_SERVICE mark karega, aur JVM band karne se pehle 30 seconds tak wait karega taaki 4-second wali in-flight request cleanly poori ho sake.
:::

2. Aap `OrderService` ke andar `sendReceipt()` par `@Async` lagate ho aur usi class ke `placeOrder()` se `this.sendReceipt()` call karte ho. Kya woh background thread par chalega?

:::answer
Nahi. Self-invocation Spring AOP proxy ko bypass kar deta hai, isliye sendReceipt() HTTP request thread par hi synchronously chalega. Ise alag bean mein rakho ya ApplicationEventPublisher + @Async @EventListener se trigger karo.
:::

## Interview Q&A

:::qa
show-details=never hone par Boot 4 aur Boot 3 ke /actuator/health body mein kya farak hai?
---
Spring Boot 3 mein (bina probe groups enable kiye) /actuator/health {"status":"UP"} return karta hai. Spring Boot 4.2 mein show-details=never par bhi liveness aur readiness probe groups default mein aate hain, isliye body {"groups":["liveness","readiness"],"status":"UP"} hoti hai.
:::

:::qa
Production mein management.endpoints.web.exposure.include=* khatarnak kyun hai?
---
Isse /actuator/env, /actuator/beans, aur /actuator/heapdump jaise sensitive endpoints HTTP par khul jaate hain, jo config properties, internal class names, ya memory dump leak kar sakte hain. Publicly sirf health kholo aur metrics/info ko auth ya internal network ke peeche rakho.
:::

:::qa
Graceful shutdown, @Async, aur ApplicationEventPublisher production mein saath kaise kaam karte hain?
---
server.shutdown=graceful SIGTERM par naya traffic rok kar in-flight requests ko poora hone deta hai. ApplicationEventPublisher side effects ko main transaction se decouple karta hai, aur @Async @EventListener unhe HTTP thread block kiye bina background executor par chalata hai.
:::

### Interview me ye bolo:

- "Hum publicly sirf `/actuator/health` (`show-details=never`) kholte hain aur `env` tatha `heapdump` band rakhte hain; Boot 4.2 mein health JSON mein `liveness`/`readiness` groups default aate hain."
- "`server.shutdown=graceful` set karne se rolling deploy ke `SIGTERM` par Spring Boot active requests ko beech mein kaatne ke bajaye drain karke exit karta hai."
- "Side effects ko decouple karne ke liye `ApplicationEventPublisher` ke saath `@Async` `@EventListener` aur periodic jobs ke liye `@Scheduled` use karte hain."
