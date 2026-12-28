---
title: Actuator and logging
slug: actuator-and-logging
section: spring
description: Actuator exposes health and metrics endpoints, and this chapter opens only health.
tags: [actuator, health, logging]
template: concept
code: java
---

## Why it matters

Think of a hospital monitor. What is happening inside the patient shows on a screen — without operating. Actuator is that monitor: whether the service is alive and how many requests arrived is visible from outside. But put every monitor button in public and anyone can read the inside report.

Interviewers ask about health, metrics, endpoint exposure, cache, async, and graceful shutdown. This chapter teaches opening the monitor correctly — and closing it correctly.

In a real job the load balancer reads only `/actuator/health`. Here `HealthLock` returns `200` and `UP` on health, `404` on `info` and `metrics`, and `DeskLog` returns `desk`, `Meera`, `1` for one request.

## Definition

Spring Boot Actuator provides operational endpoints — `health` (can the service answer?) and `metrics` (numbers like request count). A log is one line recording that something happened.

Small example: GET `/actuator/health` returns `200` and `"status":"UP"`. In this chapter `info` and `metrics` return `404`, because only health is exposed.

## How it works

### First the pom

Here is the complete `pom.xml` — copy it and this chapter's code runs with it. The parent is Boot 4.2.0; in Boot 3.x the web and test starters have different names (see the comments), while actuator, cache, and data-jpa keep the same names in both. `MeterRegistry` comes from the Micrometer that actuator brings, the cache starter backs `@Cacheable`, and the demo datasource is H2.

```xml pom.xml
<?xml version="1.0" encoding="UTF-8"?>
<project xmlns="http://maven.apache.org/POM/4.0.0"
         xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
         xsi:schemaLocation="http://maven.apache.org/POM/4.0.0 https://maven.apache.org/xsd/maven-4.0.0.xsd">
  <modelVersion>4.0.0</modelVersion>
  <parent>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-parent</artifactId>
    <version>4.2.0</version>   <!-- course version; interview baseline 3.x -->
    <relativePath/>
  </parent>
  <groupId>dev.learn</groupId>
  <artifactId>library-actuator</artifactId>
  <version>0.0.1-SNAPSHOT</version>
  <properties>
    <java.version>21</java.version>
  </properties>
  <dependencies>
    <!-- Boot 3.x name for the same starter: spring-boot-starter-web -->
    <dependency>
      <groupId>org.springframework.boot</groupId>
      <artifactId>spring-boot-starter-webmvc</artifactId>
    </dependency>
    <dependency>
      <groupId>org.springframework.boot</groupId>
      <artifactId>spring-boot-starter-data-jpa</artifactId>
    </dependency>
    <!-- health/metrics endpoints; also brings Micrometer (MeterRegistry) -->
    <dependency>
      <groupId>org.springframework.boot</groupId>
      <artifactId>spring-boot-starter-actuator</artifactId>
    </dependency>
    <!-- @Cacheable support; same name in Boot 3.x -->
    <dependency>
      <groupId>org.springframework.boot</groupId>
      <artifactId>spring-boot-starter-cache</artifactId>
    </dependency>
    <dependency>
      <groupId>com.h2database</groupId>
      <artifactId>h2</artifactId>
      <scope>runtime</scope>
    </dependency>
    <!-- Boot 3.x: one spring-boot-starter-test instead of the split test starters -->
    <dependency>
      <groupId>org.springframework.boot</groupId>
      <artifactId>spring-boot-starter-webmvc-test</artifactId>
      <scope>test</scope>
    </dependency>
  </dependencies>
  <build>
    <plugins>
      <plugin>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-maven-plugin</artifactId>
      </plugin>
    </plugins>
  </build>
</project>
```

### Expose only health

`management.endpoints.web.exposure.include=health` means only health is open over HTTP. Being on the classpath does not open an endpoint; if it is not in the include list, the URL returns `404`. `show-details=never` hides the inner details.

Remember the health-body version difference. In this course's Boot 4.2.0 the body is `{"groups":["liveness","readiness"],"status":"UP"}` — the probe groups show even with details off. In the Boot 3.x interview baseline the usual body is just `{"status":"UP"}`; groups appear when probes are enabled. So never lock the whole string in a test; assert the `status` field — the string changes with the version. `liveness` means the process is alive, `readiness` means it can take traffic now.

Exposure warning: `env` shows environment variables and property values, `heapdump` hands out a file of the whole memory that can hold secrets and passwords, `beans` and `threaddump` reveal the inner structure. Never put `include=*` in public. Whatever endpoint you open, keep it behind authentication or an internal network; usually only health stays open, with details off.

### Metrics and Micrometer

Micrometer is the library that collects metrics; Actuator shows them at `/actuator/metrics`, like the count and time of `http.server.requests`. For your own counter, build it from `MeterRegistry`. (Ahead of teaching: Prometheus/Grafana dashboards; here, just see the counter's shape.) Never put a per-request value like a student id in a tag — every new value creates a new series and memory fills up. That is called cardinality.

```java DeskMetrics.java
package dev.learn.library;

import io.micrometer.core.instrument.Counter;
import io.micrometer.core.instrument.MeterRegistry;
import org.springframework.stereotype.Service;

@Service
public class DeskMetrics {
    private final Counter created;
    DeskMetrics(MeterRegistry registry) {
        this.created = Counter.builder("students.created")
                .description("Students created")
                .register(registry);
    }
    void studentCreated() {
        // One increment per created student; no per-student tag (cardinality).
        created.increment();
    }
}
```

### Log level

`DeskLog` keeps the root level `OFF` so Boot's startup lines stay out, the package at `INFO`, and the pattern `%msg%n` — no timestamp, so output is identical every run. In production the pattern carries time and the level is `INFO` or `WARN`. `DEBUG` can write every SQL statement and header, which may include a token; run it briefly to catch a bug, then return to `INFO`. Never log a password or token, at any level.

### Cache: @Cacheable

When reading the same row again and again is costly, `@Cacheable` remembers the result: first call hits the database, later calls come from cache. You need `@EnableCaching` and the cache starter. Remember two traps. First, self-invocation: `this.one(id)` bypasses the proxy and the cache never applies — exactly like chapter 23's `this.both()`. Second, eviction: update the fee without clearing the cache and the old fee keeps coming back. So put `@CacheEvict` on the update, or set a TTL so entries expire on their own. A cache can always serve stale data — think before caching money or permissions.

```java StudentCache.java
package dev.learn.library;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import org.springframework.cache.annotation.CacheEvict;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.cache.annotation.EnableCaching;
import org.springframework.context.annotation.Configuration;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Service;

@Configuration
@EnableCaching
class CacheConfig {
}

// The types StudentCache uses, defined here so the file compiles as shown.
record StudentView(Long id, String name, int fee) {
}

@Entity
class StudentRow {
    @Id
    private Long id;
    private String name;
    private int fee;

    protected StudentRow() {
    }

    Long getId() { return id; }
    String getName() { return name; }
    int getFee() { return fee; }
    void setFee(int fee) { this.fee = fee; }
}

interface StudentRepo extends JpaRepository<StudentRow, Long> {
}

@Service
public class StudentCache {
    private final StudentRepo repo;
    StudentCache(StudentRepo repo) { this.repo = repo; }

    @Cacheable(value = "students", key = "#id")
    public StudentView one(Long id) {
        return repo.findById(id).map(this::view).orElseThrow();
    }

    @CacheEvict(value = "students", key = "#id")
    public StudentView updateFee(Long id, int fee) {
        StudentRow row = repo.findById(id).orElseThrow();
        row.setFee(fee);
        return view(repo.save(row));
    }

    public StudentView oneViaSelf(Long id) {
        return this.one(id); // trap: bypasses the cache proxy, always hits the DB
    }

    private StudentView view(StudentRow row) {
        return new StudentView(row.getId(), row.getName(), row.getFee());
    }
}
```

### Async, scheduling, and events

An `@Async` method runs on another thread; the request does not wait, like sending a welcome mail. You need `@EnableAsync`, and the self-invocation trap applies here too — `this.sendWelcome()` runs on the same thread. Exceptions in async work do not reach the caller, so log them or catch them through the `CompletableFuture`. Keep the thread pool bounded, or every request spawns a new thread.

`@Scheduled(fixedRate = 60_000)` runs every 60 seconds; a `cron` expression works too. Keep the work small and idempotent — no harm if it runs twice. With several instances, scheduled work runs on every instance; you will need a lock or a single designated instance.

With application events, one part calls `publishEvent` and another listens with `@EventListener` — neither knows the other directly. `@TransactionalEventListener(AFTER_COMMIT)` runs only after the transaction commits, so no mail goes to a student who was rolled back. For that, the publishing method must carry `@Transactional`, as `createStudent()` does below. With no transaction at all, `AFTER_COMMIT` never runs — the event is lost silently, with no error. If the mail must go even without a transaction, set `fallbackExecution = true` on the listener; otherwise `@Transactional` is the right fix.

```java DeskJobs.java
package dev.learn.library;

import java.util.concurrent.CompletableFuture;
import org.springframework.context.ApplicationEventPublisher;
import org.springframework.context.event.EventListener;
import org.springframework.scheduling.annotation.Async;
import org.springframework.scheduling.annotation.EnableAsync;
import org.springframework.scheduling.annotation.EnableScheduling;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.transaction.event.TransactionPhase;
import org.springframework.transaction.event.TransactionalEventListener;

record StudentCreated(Long id, String name) {}

@org.springframework.context.annotation.Configuration
@EnableAsync
@EnableScheduling
class JobsConfig {
}

@Service
class WelcomeMailer {
    @Async
    CompletableFuture<String> sendWelcome(String name) {
        // slow mail work runs on another thread; the request does not wait
        return CompletableFuture.completedFuture("sent to " + name);
    }
}

@Service
public class DeskJobs {
    private final ApplicationEventPublisher events;
    private final WelcomeMailer mailer;
    DeskJobs(ApplicationEventPublisher events, WelcomeMailer mailer) {
        this.events = events; this.mailer = mailer;
    }

    @Transactional
    public void createStudent(Long id, String name) {
        // save the row first, then publish inside the same transaction:
        // AFTER_COMMIT fires only when this transaction commits
        events.publishEvent(new StudentCreated(id, name));
    }

    @TransactionalEventListener(phase = TransactionPhase.AFTER_COMMIT)
    void onCreated(StudentCreated event) {
        mailer.sendWelcome(event.name());
    }

    @Scheduled(fixedRate = 60_000)
    void heartbeat() {
        // runs every 60 seconds; keep it short and idempotent
    }
}
```

### Graceful shutdown

If in-flight requests are cut when the process stops during a deploy, users see errors. Set `server.shutdown=graceful`: the server stops taking new requests, lets running ones finish, then stops. `spring.lifecycle.timeout-per-shutdown-phase=30s` is the maximum wait; after that the process is forced down. Readiness goes `DOWN` first so the load balancer stops sending new traffic.

| | health | metrics | env/heapdump |
| --- | --- | --- | --- |
| What it is | Can it take traffic | Numbers, count and time | Inner report and memory |
| Syntax | `/actuator/health` | `/actuator/metrics` | Outside the include list |
| When to open | For the balancer, details off | Behind auth or internal network | Never in public |
| Pitfall | Details always | Id in a tag, cardinality | Secret leak |

Which do I pick? Open health, keep metrics closed until secured, and keep the rest outside the include list.

## Example

First health and two closed paths, then one request's log line. Guess: `200`, the UP JSON, `404`, `404`, then `desk`, `Meera`, `1`.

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
        // Only health is exposed. info stays closed.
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
        // The log line has no clock. The counter is the same request.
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

Line by line: `HealthLock` prints the health body exactly as Boot 4.2 writes it, then the `404`s for info and metrics. In `DeskLog`, first the log line `desk`, then the body `Meera`, then the counter `1` — all three from one GET. Event dry-run: `createStudent()`'s transaction commits, then `onCreated()` runs, then `sendWelcome()` goes to another thread. On rollback, no mail would go at all.

Try it yourself. New input: someone removed `@Transactional` from `createStudent()`. The student saved, but no welcome mail went out and no error appeared. Why, and what are the two fixes?

:::answer
An AFTER_COMMIT listener runs only when a transaction commits. With no transaction, onCreated() never runs and the event is lost silently — no error appears because publishEvent itself does not fail. Fix one: put @Transactional back on createStudent(). Fix two: fallbackExecution = true on the listener, if the mail must go even without a transaction.
:::

## Common mistakes

- Setting `include=*`. Secrets leak through `env` and `heapdump`.
- Locking the whole health-body string in a test. Boot 3 and Boot 4 bodies differ; assert the `status` field.
- Not evicting the cache on update. The old fee keeps coming back.
- Calling `this.one(id)` or `this.sendWelcome()`. The proxy is bypassed; neither cache nor async applies. And an `AFTER_COMMIT` listener whose publisher has no `@Transactional` never runs at all — the event is lost silently.
- Putting a student id in a metric tag. Cardinality swells the series and memory.
- Skipping graceful shutdown. In-flight requests get cut on deploy.

## Summary

- **Health.** `200`, status `UP`; Boot 4 also shows groups, Boot 3 usually only the status.
- **Exposure.** Only health open; `env`/`heapdump` never in public.
- **Metrics/Log.** Micrometer counters, no id in tags; production logs at `INFO`, never a token.
- **Cache/Async.** `@Cacheable` + `@CacheEvict`, `@Async` + `@Scheduled` + events; the self-invocation trap in both. `AFTER_COMMIT` needs `@Transactional` on the publisher, or the event is lost.
- **Shutdown.** `server.shutdown=graceful` lets running requests finish.

Next is chapter 27, Docker — the image this service will run in. Chapter 28 is the library service and 29 is microservices.

## Practice

1. Student `7`'s fee is cached as `40`. The fee is updated to `65` but `@CacheEvict` is missing. What does the next `one(7)` return, and what is the right fix?

:::answer
The old fee 40, because the cache entry is still there and the database is never read. Fix: put @CacheEvict(value = "students", key = "#id") on the update method, or set a short TTL. After eviction the next call loads 65 from the database.
:::

2. The `@Scheduled(fixedRate = 60_000)` heartbeat runs on three instances. How many times does it run in a minute, and what is the problem?

:::answer
Three times, once per instance, because scheduling happens inside each process. The problem: one job runs three times, like three mails. Fix: keep the work idempotent, add a distributed lock, or give scheduled work to only one instance.
:::

## Interview Q&A

:::qa
What is the difference between health, metrics, and env?
---
Health says whether the service can take traffic, so the balancer reads it. Metrics are numbers like request count, collected by Micrometer. Env shows property values, so it is never opened in public.
:::

:::qa
How do Boot 3 and Boot 4 health bodies differ?
---
In Boot 4 the groups liveness and readiness show in the body even with details off. In Boot 3 the usual body is only status UP, and groups appear when probes are enabled. So tests assert the status field, not the whole string.
:::

:::qa
What are the two @Cacheable traps?
---
First, self-invocation: this.one(id) bypasses the proxy and the cache never applies. Second, forgetting eviction: after an update, stale data keeps coming back. So put CacheEvict on updates or set a TTL.
:::

:::qa
When do you use @Async, @Scheduled, and an AFTER_COMMIT listener?
---
Async when the request should not wait, like a welcome mail on another thread. Scheduled when work must run by itself on time, like a heartbeat every minute. AFTER_COMMIT when work must happen only after commit — but the publishing method needs @Transactional, or the listener never runs and the event is lost silently.
:::

:::qa
What does graceful shutdown do?
---
The server stops taking new requests but lets running ones finish, then stops. Readiness goes DOWN first so the balancer sends no new traffic. After the timeout the process is forced down.
:::
