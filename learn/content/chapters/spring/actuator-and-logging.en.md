---
title: Actuator and logging
slug: actuator-and-logging
section: spring
description: Spring Boot Actuator health (Boot 4 vs Boot 3 body), graceful shutdown, structured logging, @Async, @Scheduled, and application events.
tags: [actuator, health, logging, async, scheduled]
template: concept
code: java
---

## Why it matters

An external system—like a load balancer or Kubernetes probe—needs to know whether your service is healthy without calling business endpoints. At the same time, production services need graceful shutdown during deploys, structured logs, and background tasks that do not block HTTP threads.

Interviewers expect you to distinguish `health`, `info`, and `metrics`, explain why sensitive endpoints stay locked down, configure graceful shutdown, and wire `@Async`, `@Scheduled`, and `ApplicationEventPublisher` / `@EventListener`.

Where you'll see this in a real job: a load balancer polls `/actuator/health`, `SIGTERM` triggers graceful shutdown during rolling deploys, and background events run asynchronously off the request thread. Here, `HealthLock` gets `200` (`UP`) on `/actuator/health` and `404` on `/actuator/info` and `/actuator/metrics`, while `DeskLog` logs `desk` at `INFO` and counts `1` hit.

## Definition

Think of Actuator as a car's dashboard: the engine-check light (`health`) tells the driver—or load balancer—whether the car can drive, the odometer (`metrics`) tracks counts, and the black-box recorder (`logging`) records discrete events.

Spring Boot Actuator exposes operational endpoints such as `health` and `metrics` over HTTP, while SLF4J/Logback records structured execution events, and Spring's `@Async`, `@Scheduled`, and event listeners handle background work.

## How it works

### Dependency setup: Boot 4.2.0 vs Boot 3.x

```xml
<!-- Spring Boot 4.2.0 (Boot 3.x uses spring-boot-starter-web instead of webmvc) -->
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

Setting `management.endpoints.web.exposure.include=health` exposes only `/actuator/health`, leaving `info`, `metrics`, `env`, and `heapdump` closed (`404`). With `management.endpoint.health.show-details=never`, internal DB/disk details are hidden, **but Boot 4.2 includes probe groups by default**:

- **Spring Boot 4.2:** `{"groups":["liveness","readiness"],"status":"UP"}`
- **Spring Boot 3.x (default without probe groups):** `{"status":"UP"}`

`liveness` means the process is alive; `readiness` means it can accept traffic.

### Graceful shutdown and logging levels

During rolling deploys, Kubernetes sends `SIGTERM`. Without graceful shutdown, in-flight HTTP requests are killed mid-response. Enabling it lets Spring Boot stop accepting new requests and finish active ones up to a timeout:

```properties
server.shutdown=graceful
spring.lifecycle.timeout-per-shutdown-phase=30s
```

For logging, production sticks to `INFO` or `WARN` (`DEBUG` logs verbose SQL/headers that can leak secrets). `DeskLog` sets root to `OFF`, `dev.learn.library` to `INFO`, and `%msg%n` so stdout prints `desk` deterministically without timestamps.

### `@Async`, `@Scheduled`, and Application Events

Decouple slow side effects (like sending an email or audit log) from HTTP request threads using `ApplicationEventPublisher`, `@EventListener`, `@Async`, and `@Scheduled`:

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
        // Runs on a task executor thread, not the HTTP request thread
    }

    @Scheduled(fixedDelay = 60_000)
    void sweepExpiredTokens() {
        // Runs periodically in the background (@EnableAsync + @EnableScheduling on @SpringBootApplication)
    }
}
```

| | `health` | `info` | `metrics` |
| --- | --- | --- | --- |
| What it is | Whether the process can take traffic | Build version or commit metadata | Numeric counters and timers |
| Syntax | `/actuator/health` | `/actuator/info` | `/actuator/metrics` |
| When to use | Load balancers and k8s probes | Internal deploy verification | Dashboards behind auth/internal net |
| Common pitfall | Exposing `show-details=always` publicly | Treating it as a readiness check | Opening `include=*` (`env`, `heapdump`) |

## Example

Health and two closed paths first (`200`, UP JSON, `404`, `404`). Then one logged request (`desk`, `Meera`, `1`).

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
        // Only health is exposed. info and metrics stay closed.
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
        // The log line has no timestamp so stdout stays deterministic.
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

Try it yourself. Why does `HealthLock` return `404` for `/actuator/metrics` even though Actuator is on the classpath?

:::answer
management.endpoints.web.exposure.include is set to health only. Having Actuator on the classpath enables the endpoints internally, but only endpoints in the web exposure list are reachable over HTTP.
:::

## Common mistakes

- Setting `management.endpoints.web.exposure.include=*` in production, which exposes `env`, `beans`, and `heapdump`.
- Leaving `server.shutdown` at `immediate` instead of `graceful`, killing in-flight requests on `SIGTERM`.
- Leaving root logging at `DEBUG` in production, flooding logs and risking leaking tokens/headers.
- Forgetting `@EnableAsync` or `@EnableScheduling` when adding `@Async` or `@Scheduled` methods.
- Calling an `@Async` method on `this` inside the same class—Spring's proxy is bypassed and the method runs synchronously.

## Summary

- **Health lock.** Expose only `health` publicly (`200`, `UP`); Boot 4.2 includes `liveness`/`readiness` groups while Boot 3 defaults to `{"status":"UP"}`.
- **Closed endpoints.** Keep `info`, `metrics`, `env`, and `heapdump` closed (`404`) or behind internal auth.
- **Graceful shutdown.** Set `server.shutdown=graceful` and `timeout-per-shutdown-phase` so rolling deploys finish active requests.
- **Logging.** Use `INFO`/`WARN` in production; `DeskLog` formats `%msg%n` for deterministic output.
- **Background work.** Use `ApplicationEventPublisher` + `@EventListener`, `@Async`, and `@Scheduled` for decoupled async and periodic jobs.

The next chapter packages your JAR into a multi-stage Docker image and wires Postgres with Docker Compose.

## Practice

1. A pod receives `SIGTERM` while a `POST /orders` request still needs 4 seconds to finish. With `server.shutdown=graceful` and `spring.lifecycle.timeout-per-shutdown-phase=30s`, what happens?

:::answer
Spring Boot stops accepting new requests, marks readiness as OUT_OF_SERVICE, and waits up to 30 seconds for the 4-second in-flight request to complete cleanly before shutting down the JVM.
:::

2. You annotate `sendReceipt()` with `@Async` inside `OrderService` and call `this.sendReceipt()` from `placeOrder()` in the same class. Does it run on a background thread?

:::answer
No. Self-invocation bypasses the Spring AOP proxy, so sendReceipt() executes synchronously on the HTTP request thread. Move sendReceipt() to a separate bean or trigger it via ApplicationEventPublisher + @Async @EventListener.
:::

## Interview Q&A

:::qa
How does Boot 4's /actuator/health body differ from Boot 3 when show-details=never?
---
In Spring Boot 3 (without probe groups explicitly enabled), /actuator/health returns {"status":"UP"}. In Spring Boot 4.2, liveness and readiness probe groups are included by default even with show-details=never, returning {"groups":["liveness","readiness"],"status":"UP"}.
:::

:::qa
Why is management.endpoints.web.exposure.include=* dangerous in production?
---
It exposes sensitive operational endpoints such as /actuator/env, /actuator/beans, and /actuator/heapdump over HTTP, which can leak configuration properties, internal class names, or memory contents. Expose only health publicly and protect metrics/info behind authentication or an internal network.
:::

:::qa
How do graceful shutdown, @Async, and ApplicationEventPublisher work together in production?
---
server.shutdown=graceful ensures the web server stops accepting new traffic on SIGTERM and finishes in-flight requests before exiting. ApplicationEventPublisher decouples side effects from the main transaction, and @Async @EventListener runs those side effects on a background executor rather than blocking the HTTP thread.
:::

### Say this in the interview:

- "We expose only `/actuator/health` publicly (`show-details=never`), keep `env` and `heapdump` disabled, and note that Boot 4.2 includes `liveness`/`readiness` groups in the health JSON by default."
- "Setting `server.shutdown=graceful` lets Spring Boot drain in-flight HTTP requests on `SIGTERM` during rolling deployments instead of dropping active connections."
- "We decouple side effects with `ApplicationEventPublisher` and `@Async` `@EventListener`, and run periodic cleanup with `@Scheduled`."
