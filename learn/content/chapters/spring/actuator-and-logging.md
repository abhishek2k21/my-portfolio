---
title: Actuator aur logging
slug: actuator-and-logging
section: spring
description: Actuator health aur metrics ke endpoints kholta hai, aur is chapter mein sirf health khula hai.
tags: [actuator, health, logging]
template: concept
code: java
---

## Why it matters

Socho hospital ka monitor hai. Mareez ke andar kya ho raha hai, woh screen par dikhta hai — bina operation kiye. Actuator wahi monitor hai: service zinda hai ya nahi, kitni requests aayi, yeh bahar se dikhta hai. Par monitor ke saare button public kar doge toh koi bhi andar ki report padh lega.

Interviewer health, metrics, endpoint exposure, cache, async, aur graceful shutdown poochta hai. Yeh chapter monitor ko sahi se kholna aur band karna sikhata hai.

Asli job mein load balancer sirf `/actuator/health` padhta hai. Yahan `HealthLock` health par `200` aur `UP` deta hai, `info` aur `metrics` par `404`, aur `DeskLog` ek request par `desk`, `Meera`, `1` deta hai.

## Definition

Spring Boot Actuator operational endpoints deta hai — `health` (service jawab de sakti hai ya nahi) aur `metrics` (request count jaise numbers). Log ek line hai jo kisi kaam ka record rakhti hai.

Chhota example: GET `/actuator/health` par `200` aur `"status":"UP"` aata hai. Is chapter mein `info` aur `metrics` `404` dete hain, kyunki sirf health khula hai.

## How it works

### Pehle pom

Poora `pom.xml` yeh hai — copy karke is chapter ka code chalega. Parent Boot 4.2.0 hai; Boot 3.x mein web aur test starter ke naam alag hain (comment dekho), actuator, cache aur data-jpa ke naam dono mein ek hain. `MeterRegistry` actuator ke saath aane wale Micrometer se milta hai, `@Cacheable` ke liye cache starter hai, aur demo datasource H2 hai.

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

### Sirf health kholo

`management.endpoints.web.exposure.include=health` ka matlab HTTP par sirf health khula hai. Classpath par hone se endpoint khul nahi jaata; include list mein na ho toh URL `404` deta hai. `show-details=never` andar ki details chhupata hai.

Health body ka version farq yaad rakho. Course Boot 4.2.0 mein body hai `{"groups":["liveness","readiness"],"status":"UP"}` — details band hon tab bhi probe groups dikhte hain. Interview baseline Boot 3.x mein aam body sirf `{"status":"UP"}` hoti hai; groups tab aate hain jab probes enable hon. Isliye test mein poori string lock mat karo, `status` field assert karo — version badalte hi string badal jaayegi. `liveness` matlab process zinda hai, `readiness` matlab ab traffic le sakta hai.

Exposure ki chetaavni: `env` environment variables aur property values dikhata hai, `heapdump` poori memory ki file deta hai jisme secret aur password ho sakte hain, `beans` aur `threaddump` andar ki banawat batate hain. `include=*` kabhi public par mat lagao. Jo endpoint kholo, use authentication ya internal network ke peeche rakho; sirf health aam taur par khula rehta hai, woh bhi details band karke.

### Metrics aur Micrometer

Micrometer woh library hai jo metrics ikattha karti hai; Actuator use `/actuator/metrics` par dikhata hai, jaise `http.server.requests` ka count aur time. Apna counter banana ho toh `MeterRegistry` se banao. (Aage ka topic: Prometheus/Grafana dashboard; yahan sirf counter ka shape dekho.) Tag mein student id jaisi har-request alag value mat daalo — har nayi value ek nayi series banati hai aur memory bhar jaati hai. Ise cardinality kehte hain.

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

`DeskLog` root level `OFF` rakhta hai taaki Boot ki startup lines na aayein, package `INFO` par hai, pattern `%msg%n` hai — timestamp nahi, isliye output har run wahi hai. Production mein pattern mein time hota hai aur level `INFO` ya `WARN`. `DEBUG` har SQL aur header likh sakta hai, jisme token aa sakta hai; bug pakadne ke liye thodi der chalao, phir wapas `INFO`. Password aur token kabhi log mat karo, kisi level par nahi.

### Cache: @Cacheable

Baar-baar wahi row padhna mehnga ho toh `@Cacheable` result yaad rakh leta hai: pehli call database, agli calls cache se. `@EnableCaching` aur cache starter chahiye. Do trap yaad rakho. Pehla, self-invocation: `this.one(id)` proxy ko bypass karta hai, cache kabhi lagta hi nahi — bilkul chapter 23 ke `this.both()` jaisa. Doosra, eviction: fee update karke cache na hataya toh purani fee milti rahegi. Isliye update par `@CacheEvict` lagao, ya TTL rakho taaki entry khud expire ho. Cache hamesha purana data de sakta hai — paisa aur permission jaise data par soch kar lagao.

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

### Async, scheduling, aur events

`@Async` method doosre thread par chalti hai; request wait nahi karti, jaise welcome mail bhejna. `@EnableAsync` chahiye, aur yahan bhi self-invocation trap hai — `this.sendWelcome()` usi thread par chalegi. Async mein exception caller ko nahi milta, isliye log ya `CompletableFuture` se pakdo. Thread pool seemit rakho, warna har request naya thread bana degi.

`@Scheduled(fixedRate = 60_000)` har 60 second chalti hai; `cron` expression bhi de sakte ho. Kaam chhota aur idempotent rakho — do baar chal jaaye toh nuksaan na ho. Kai instances hon toh scheduled kaam har instance par chalega; lock ya ek hi instance chahiye hoga.

Application events mein ek hissa `publishEvent` karta hai, doosra `@EventListener` se sunta hai — dono ek-doosre ko seedha nahi jaante. `@TransactionalEventListener(AFTER_COMMIT)` tab chalti hai jab transaction commit ho jaaye, isliye mail us student ko nahi jaati jo rollback ho gaya. Iske liye publish karne wali method par `@Transactional` hona zaroori hai, jaise neeche `createStudent()` par hai. Transaction hi na ho toh `AFTER_COMMIT` kabhi chalegi hi nahi — event chupchaap kho jaayega, koi error bhi nahi aayega. Agar mail bina transaction ke bhi bhejni hai toh listener par `fallbackExecution = true` lagao; warna `@Transactional` hi sahi fix hai.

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

Deploy par process band hote waqt chalti requests kat jaayein toh user ko error milta hai. `server.shutdown=graceful` lagao: server nayi requests lena band kar deta hai, chalti requests ko poora hone deta hai, phir band hota hai. `spring.lifecycle.timeout-per-shutdown-phase=30s` woh zyada-se-zyada wait hai; uske baad process zabardasti band hota hai. Readiness pehle `DOWN` hoti hai taaki load balancer naya traffic bhejna band kar de.

| | health | metrics | env/heapdump |
| --- | --- | --- | --- |
| Kya hai | Traffic le sakta hai ya nahi | Numbers, count aur time | Andar ki report aur memory |
| Syntax | `/actuator/health` | `/actuator/metrics` | include list se bahar |
| Kab kholo | Balancer ke liye, details band | Auth ya internal network peeche | Public par kabhi nahi |
| Pitfall | Details always | Tag mein id, cardinality | Secret leak |

Kaun sa chunoon? Health kholo, metrics band karke rakho jab tak suraksha na ho, baaki endpoints include list se bahar.

## Example

Pehle health aur do band paths, phir ek request ki log line. Guess: `200`, UP wala JSON, `404`, `404`, phir `desk`, `Meera`, `1`.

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

Line by line: `HealthLock` health ki body waisi print karta hai jaisi Boot 4.2 likhta hai, phir info aur metrics ke `404`. `DeskLog` mein pehle log line `desk`, phir body `Meera`, phir counter `1` — teeno ek hi GET se. Event ka dry-run: `createStudent()` ka transaction commit hua, tab `onCreated()` chala, phir `sendWelcome()` doosre thread par gaya. Rollback hota toh mail jaati hi nahi.

Khud try karo. Naya input: kisi ne `createStudent()` se `@Transactional` hata diya. Student save ho gaya, par welcome mail nahi gaya aur error bhi koi nahi aaya. Kyun, aur do fix kya hain?

:::answer
AFTER_COMMIT listener sirf tab chalta hai jab koi transaction commit ho. Transaction hi nahi hai, isliye onCreated() kabhi chalega hi nahi aur event chupchaap kho jaayega — error isliye nahi aata kyunki publishEvent khud fail nahi hota. Fix ek: createStudent() par @Transactional wapas lagao. Fix do: listener par fallbackExecution = true, agar mail bina transaction ke bhi bhejni hai.
:::

## Common mistakes

- `include=*` laga dena. `env` aur `heapdump` se secret leak hota hai.
- Health body ki poori string test mein lock karna. Boot 3 aur Boot 4 ki body alag hai; `status` field assert karo.
- Cache update par evict na karna. Purani fee milti rahegi.
- `this.one(id)` ya `this.sendWelcome()` call karna. Proxy bypass, cache aur async dono nahi lagte. Aur `AFTER_COMMIT` listener bina `@Transactional` publisher ke kabhi chalega hi nahi — event chupchaap kho jaata hai.
- Metric tag mein student id daalna. Cardinality se series aur memory phool jaati hai.
- Graceful shutdown na lagana. Deploy par chalti requests kat jaati hain.

## Summary

- **Health.** `200`, status `UP`; Boot 4 mein groups bhi, Boot 3 mein aam taur par sirf status.
- **Exposure.** Sirf health khula; `env`/`heapdump` public par kabhi nahi.
- **Metrics/Log.** Micrometer counter, tag mein id nahi; production log `INFO`, token kabhi nahi.
- **Cache/Async.** `@Cacheable` + `@CacheEvict`, `@Async` + `@Scheduled` + events; self-invocation trap dono jagah. `AFTER_COMMIT` ke liye publisher par `@Transactional` zaroori, warna event kho jaata hai.
- **Shutdown.** `server.shutdown=graceful` chalti requests poori hone deta hai.

Agla chapter 27 Docker hai — wahi image jisme yeh service chalegi. Chapter 28 library service aur 29 microservices hain.

## Practice

1. Student `7` ki fee cache mein `40` hai. Fee `65` update hui par `@CacheEvict` nahi laga. Agli `one(7)` kya degi, aur sahi fix kya hai?

:::answer
Purani fee 40, kyunki cache entry abhi bhi wahi hai aur database nahi padha jaayega. Fix: update method par @CacheEvict(value = "students", key = "#id") lagao, ya chhota TTL rakho. Evict ke baad agli call database se 65 laayegi.
:::

2. `@Scheduled(fixedRate = 60_000)` wala heartbeat teen instances par chal raha hai. Ek minute mein kitni baar chalega, aur kya dikkat hai?

:::answer
Teen baar, har instance par ek baar, kyunki scheduling har process ke andar hoti hai. Dikkat: ek hi kaam teen baar hoga, jaise teen mail. Fix: kaam idempotent rakho, ya distributed lock lagao, ya sirf ek instance ko scheduled kaam do.
:::

## Interview Q&A

:::qa
Health, metrics, aur env mein farq kya hai?
---
Health batata hai service traffic le sakti hai ya nahi, isliye balancer use padhta hai. Metrics numbers hain, jaise request count, jo Micrometer ikattha karta hai. Env property values dikhata hai, isliye use public par kabhi nahi kholte.
:::

:::qa
Boot 3 aur Boot 4 ki health body mein kya farq hai?
---
Boot 4 mein details band hon tab bhi groups liveness aur readiness body mein dikhte hain. Boot 3 mein aam body sirf status UP hoti hai, groups probes enable karne par aate hain. Isliye test mein poori string nahi, status field assert karte hain.
:::

:::qa
@Cacheable ke do trap kya hain?
---
Pehla self-invocation: this.one(id) proxy bypass karta hai aur cache lagta hi nahi. Doosra eviction bhoolna: update ke baad purana data milta rehta hai. Isliye update par CacheEvict ya TTL rakho.
:::

:::qa
@Async, @Scheduled, aur AFTER_COMMIT listener kab use karte ho?
---
Async tab jab request ko wait na karna pade, jaise welcome mail doosre thread par. Scheduled tab jab kaam samay par khud chale, jaise har minute heartbeat. AFTER_COMMIT tab jab kaam sirf commit ke baad ho — par publish karne wali method par @Transactional hona chahiye, warna listener kabhi chalega hi nahi aur event chupchaap kho jaayega.
:::

:::qa
Graceful shutdown kya karta hai?
---
Server nayi requests lena band kar deta hai par chalti requests ko poora hone deta hai, phir band hota hai. Readiness pehle DOWN hoti hai taaki balancer naya traffic na bheje. Timeout ke baad process zabardasti band hota hai.
:::
