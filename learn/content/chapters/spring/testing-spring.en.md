---
title: Testing
slug: testing-spring
section: spring
description: A test is a small program that locks one result so the next edit cannot break it quietly.
tags: [junit, mockito, webmvctest]
template: concept
code: java
---

## Why it matters

Think of a rehearsal before a stage show. A mistake on show day is costly; the same mistake in rehearsal is cheap. A test is that rehearsal: when a code change breaks old behaviour, the build stops there, not in production.

Interviewers ask the difference between JUnit, Mockito, `@WebMvcTest`, `@DataJpaTest`, and `@SpringBootTest`. The biggest question: does the test check real behaviour, or only repeat its own stub?

In a real job, chapter 23's routes get locked in tests: the late charge on a fee, a route's status and body, a repository query, and after chapter 25, security's `401`/`403`. Here `LateFee` prints `45` and `BootFee` opens the full context and returns `200` and `40`.

## Definition

A test is a small program that locks one expected behaviour so a new change cannot break it silently. You write the expected value, the code gives the actual, and if they differ the test fails.

Small example: with a stored fee of `40` and a late charge of `5`, the service returns `45`. If someone removes the addition tomorrow, the test fails on the spot.

## How it works

Every test below uses the same small app types, defined once here so no test references an undefined class: `CardRow` (entity), `CardRepo` (repository), `FeeService`, `FeeDesk` (`GET /fee`), `DeskAuth` (`GET /admin`, a minimal stand-in for chapter 25's controller), and `SecurityConfig` (the real rules: `/admin` needs `ROLE_ADMIN`, anything else needs a logged-in user). In your project each type lives in its own file; they are shown in one file here only to keep the chapter short.

```java LibraryTypes.java
package dev.learn.library;

// Shared app types every test below uses. Put this file in
// src/main/java/dev/learn/library/ and the tests in src/test/java/ in the
// same package. Your @SpringBootApplication main class must also be in
// dev.learn.library, or the slice tests cannot find the configuration.

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import java.util.Optional;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@Entity
@Table(name = "card_row")
class CardRow {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String name;
    private int fee;
    public CardRow() {}
    public CardRow(String name, int fee) { this.name = name; this.fee = fee; }
    public String getName() { return name; }
    public int getFee() { return fee; }
}

interface CardRepo extends JpaRepository<CardRow, Long> {
    Optional<CardRow> findByName(String name);
}

@Service
class FeeService {
    private final CardRepo repo;
    FeeService(CardRepo repo) { this.repo = repo; }
    int feeWithLateCharge(String name, int lateCharge) {
        CardRow row = repo.findByName(name)
                .orElseThrow(() -> new IllegalArgumentException("missing: " + name));
        return row.getFee() + lateCharge;
    }
}

@RestController
class FeeDesk {
    private final CardRepo cards;
    FeeDesk(CardRepo cards) { this.cards = cards; }
    @GetMapping("/fee")
    int fee() { return cards.findByName("Meera").orElseThrow().getFee(); }
}

@RestController
class DeskAuth {
    // Minimal stand-in for chapter 25's controller: same /admin route.
    @GetMapping("/admin")
    String admin() { return "admin"; }
}

@Configuration
@EnableWebSecurity
class SecurityConfig {
    // The real rules the security test locks: /admin needs ROLE_ADMIN,
    // everything else needs a logged-in user, no user means 401.
    @Bean
    SecurityFilterChain chain(HttpSecurity http) throws Exception {
        return http
                .csrf(csrf -> csrf.disable())
                .authorizeHttpRequests(auth -> auth
                        .requestMatchers("/admin").hasRole("ADMIN")
                        .anyRequest().authenticated())
                .httpBasic(Customizer.withDefaults())
                .build();
    }
}

public class LibraryTypes {
    private LibraryTypes() {}
}
```

### Real behaviour, not a tautology

The wrong test tells a mock to return `40` and then asserts `40` from the mock itself — it only repeats its stub and checks no logic. In the right test the mock only supplies data and the assertion is on the real code's result. Below, `FeeService` (defined in `LibraryTypes` above) adds a late charge to the fee and throws for a missing student; both behaviours are tested.

`@Mock` creates the fake collaborator, `@InjectMocks` builds the real service and injects the mocks into it. `@ExtendWith(MockitoExtension.class)` runs these annotations. Without Spring, this test runs in milliseconds.

```java FeeServiceTest.java
package dev.learn.library;

import java.util.Optional;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
public class FeeServiceTest {
    // The mock only supplies data; assertions check the real service logic.

    @Mock
    CardRepo repo;

    @InjectMocks
    FeeService service;

    @Test
    void lateChargeIsAddedToStoredFee() {
        when(repo.findByName("Meera")).thenReturn(Optional.of(new CardRow("Meera", 40)));
        assertEquals(45, service.feeWithLateCharge("Meera", 5));
    }

    @Test
    void missingStudentIsRejected() {
        when(repo.findByName("Ghost")).thenReturn(Optional.empty());
        assertThrows(IllegalArgumentException.class,
                () -> service.feeWithLateCharge("Ghost", 5));
    }
}
```

### Web slice and jsonPath

`@WebMvcTest(FeeDesk.class)` loads only the web layer: controller, advice, and filters. The database and JPA do not start; the repository is stubbed with `@MockitoBean`. But note — security is not switched off, and your own security rules are not loaded automatically either: the slice does not pick up a plain `@Configuration` class like `SecurityConfig`, so you must add `@Import(SecurityConfig.class)` or the test runs against Boot's default security instead of your rules. With the config imported, `/fee` needs a logged-in user, so a request without one returns `401`; that is why `@WithMockUser` is on the test class below, and with it the stubbed fee returns `200` and `40`.

Remember the import difference. In this course's Boot 4.2.0 the import is `org.springframework.boot.webmvc.test.autoconfigure.WebMvcTest`. In the Boot 3.x interview baseline the same annotation is `org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest`. Same job, different package.

`MockMvc` sends requests without a server. `jsonPath("$").value(40)` checks the JSON number in the body. On student JSON, `jsonPath("$.name").value("Meera")` and `jsonPath("$.fee").value(40)` check field by field — better than comparing the whole string, because a field-order change does not break the test.

```java FeeDeskTest.java
package dev.learn.library;

import java.util.Optional;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.webmvc.test.autoconfigure.WebMvcTest;
import org.springframework.context.annotation.Import;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;

import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@WebMvcTest(FeeDesk.class)
@Import(SecurityConfig.class) // slice does not load @Configuration by itself
@WithMockUser // /fee needs a logged-in user, else the chain returns 401
public class FeeDeskTest {
    // Web slice only: stub the repository, assert status and JSON body.

    @Autowired
    MockMvc mvc;

    @MockitoBean
    CardRepo cards;

    @Test
    void feeIsForty() throws Exception {
        when(cards.findByName("Meera")).thenReturn(Optional.of(new CardRow("Meera", 40)));
        mvc.perform(get("/fee"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$").value(40));
    }
}
```

### Repository slice and Testcontainers

`@DataJpaTest` opens only the JPA layer: entities, repositories, and a test database. Each test runs in a transaction that rolls back at the end, so tests never see each other's data. Insert with `EntityManager`, call `clear()` so the read comes from the database and not the cache, then assert the repository query. In Boot 4 the import is `org.springframework.boot.data.jpa.test.autoconfigure.DataJpaTest`; in Boot 3.x it is `org.springframework.boot.test.autoconfigure.orm.jpa.DataJpaTest`.

```java CardRepoTest.java
package dev.learn.library;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.data.jpa.test.autoconfigure.DataJpaTest;
import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;

import static org.junit.jupiter.api.Assertions.assertEquals;

@DataJpaTest
public class CardRepoTest {
    // JPA slice: clear() forces a database read, not a cache hit.

    @Autowired
    CardRepo cards;

    @PersistenceContext
    EntityManager em;

    @Test
    void savedCardIsFoundByName() {
        em.persist(new CardRow("Meera", 40));
        em.flush();
        em.clear();
        assertEquals(40, cards.findByName("Meera").orElseThrow().getFee());
    }
}
```

A query that passes on H2 can fail on Postgres — dialect, types, and constraints differ. Testcontainers runs a real Postgres in a Docker container. (Ahead of teaching: Docker is chapter 27; here, just see the test's shape.) `@ServiceConnection` hands the container's URL, username, and password to Spring automatically, so no `@DynamicPropertySource` copying is needed. The trap is the second annotation: by default `@DataJpaTest` replaces your datasource with an embedded database, so without `@AutoConfigureTestDatabase(replace = AutoConfigureTestDatabase.Replace.NONE)` Spring can silently swap in H2 as the datasource. Note what does not happen: the test cannot pass with Docker stopped — `@Testcontainers` with `@Container` starts the Postgres container before the tests run, so with Docker stopped container startup itself fails. The real trap is quieter: Docker is running, the container starts, but the assertions run on H2, so the started Postgres sits unused and the test proves nothing about Postgres. `Replace.NONE` says: keep the real (container) datasource, so the started container is actually the one queried. In Boot 4.2.0 the import is `org.springframework.boot.jdbc.test.autoconfigure.AutoConfigureTestDatabase`; Boot 3.x uses `org.springframework.boot.test.autoconfigure.jdbc.AutoConfigureTestDatabase`. Testcontainers 2.x (Boot 4) also moved the container class to `org.testcontainers.postgresql.PostgreSQLContainer` with no generic parameter; Boot 3.x / Testcontainers 1.x used `org.testcontainers.containers.PostgreSQLContainer<?>`. The test also sets `ddl-auto=create-drop` as a test-only property, because a non-embedded database gets no automatic table creation — on this throwaway container that is safe, and in a real project Flyway migrations would create the table instead. This test is slow, so run it on special queries and migrations, not every query. It needs Docker running and was not executed in this build; it is correct by construction from the shown types and dependencies.

```java CardRepoPostgresTest.java
package dev.learn.library;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.data.jpa.test.autoconfigure.DataJpaTest;
import org.springframework.boot.jdbc.test.autoconfigure.AutoConfigureTestDatabase;
import org.springframework.boot.testcontainers.service.connection.ServiceConnection;
import org.testcontainers.postgresql.PostgreSQLContainer;
import org.testcontainers.junit.jupiter.Container;
import org.testcontainers.junit.jupiter.Testcontainers;

import static org.junit.jupiter.api.Assertions.assertEquals;

@DataJpaTest(properties = "spring.jpa.hibernate.ddl-auto=create-drop")
@AutoConfigureTestDatabase(replace = AutoConfigureTestDatabase.Replace.NONE)
@Testcontainers
public class CardRepoPostgresTest {
    // Replace.NONE: do not swap in embedded H2. create-drop is test-only,
    // on this throwaway container, so card_row exists before the save.

    @Container
    @ServiceConnection
    static PostgreSQLContainer postgres = new PostgreSQLContainer("postgres:17");

    @Autowired
    CardRepo cards;

    @Test
    void feeRoundTripsThroughPostgres() {
        cards.save(new CardRow("Meera", 40));
        assertEquals(40, cards.findByName("Meera").orElseThrow().getFee());
    }
}
```

### Security test

`/admin` opens only for `ROLE_ADMIN` — that rule lives in `SecurityConfig` above (chapter 25 builds the full JWT version; this chapter's `DeskAuth` is a minimal stand-in with the same route). `@WithMockUser(roles = "ADMIN")` creates that user without a login. Lock three cases: no user `401`, `USER` role `403`, `ADMIN` `200`. Those codes only happen because `@Import(SecurityConfig.class)` loads the real chain into the slice: without the import, `@WebMvcTest` skips your `@Configuration`, Boot's default security answers instead, and the documented `403` for a plain `USER` is not guaranteed — the test would be locking default behaviour, not your rule. With the import, no user hits the entry point (`401`), a logged-in `USER` is authenticated but not authorised (`403`), and `ADMIN` passes (`200`).

```java AdminDeskTest.java
package dev.learn.library;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.webmvc.test.autoconfigure.WebMvcTest;
import org.springframework.context.annotation.Import;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.test.web.servlet.MockMvc;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@WebMvcTest(DeskAuth.class)
@Import(SecurityConfig.class) // without this the /admin rule never loads
public class AdminDeskTest {
    // Three cases: no user 401, USER 403, ADMIN 200.

    @Autowired
    MockMvc mvc;

    @Test
    void noUserIs401() throws Exception {
        mvc.perform(get("/admin")).andExpect(status().isUnauthorized());
    }

    @Test
    @WithMockUser(roles = "USER")
    void plainUserIs403() throws Exception {
        mvc.perform(get("/admin")).andExpect(status().isForbidden());
    }

    @Test
    @WithMockUser(roles = "ADMIN")
    void adminIs200() throws Exception {
        mvc.perform(get("/admin")).andExpect(status().isOk());
    }
}
```

### Dependencies

Test jars stay in `test` scope and never enter the production jar. Boot 4.2.0 splits the test starters per technology — `spring-boot-starter-webmvc-test`, `spring-boot-starter-data-jpa-test`, `spring-boot-starter-security-test` — and `@ServiceConnection` needs `spring-boot-testcontainers` plus the Testcontainers 2.x modules `testcontainers-postgresql` and `testcontainers-junit-jupiter`. Boot 3.x equivalents: one `spring-boot-starter-test`, `org.springframework.security:spring-security-test`, the same `spring-boot-testcontainers`, and Testcontainers 1.x modules named just `postgresql` and `junit-jupiter`. Do not mix the two name sets in one pom. Versions come from the `spring-boot-starter-parent` 4.2.0 BOM, which also manages Testcontainers, so the snippet pins none; without that parent, import the `spring-boot-dependencies` and `testcontainers-bom` BOMs in `dependencyManagement` instead of guessing jar versions. The snippet also repeats the app starters and the H2/Postgres drivers so it is complete on its own.

```xml pom.xml
<dependencies>
    <!-- Course: Spring Boot 4.2.0, Testcontainers 2.x. Every version below is
         managed by the spring-boot-starter-parent 4.2.0 (its BOM also manages
         Testcontainers), so no <version> tags. Without that parent, import
         spring-boot-dependencies and org.testcontainers:testcontainers-bom
         in <dependencyManagement> instead of pinning jars one by one. -->
    <!-- App starters the shown types compile against (already in the app pom
         from earlier chapters; repeated so this snippet is complete alone).
         Boot 3.x: spring-boot-starter-web instead of -webmvc. -->
    <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-webmvc</artifactId>
    </dependency>
    <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-data-jpa</artifactId>
    </dependency>
    <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-security</artifactId>
    </dependency>
    <dependency>
        <groupId>com.h2database</groupId>
        <artifactId>h2</artifactId>
        <scope>test</scope>
    </dependency>
    <dependency>
        <groupId>org.postgresql</groupId>
        <artifactId>postgresql</artifactId>
        <scope>runtime</scope>
    </dependency>
    <!-- Boot 4 split test starters. Boot 3.x instead: one
         spring-boot-starter-test plus org.springframework.security:
         spring-security-test (test scope). -->
    <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-webmvc-test</artifactId>
        <scope>test</scope>
    </dependency>
    <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-data-jpa-test</artifactId>
        <scope>test</scope>
    </dependency>
    <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-security-test</artifactId>
        <scope>test</scope>
    </dependency>
    <!-- @ServiceConnection support. Same artifact name on Boot 3.x. -->
    <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-testcontainers</artifactId>
        <scope>test</scope>
    </dependency>
    <!-- Testcontainers 2.x names. Boot 3.x / Testcontainers 1.x instead:
         org.testcontainers:postgresql and org.testcontainers:junit-jupiter. -->
    <dependency>
        <groupId>org.testcontainers</groupId>
        <artifactId>testcontainers-postgresql</artifactId>
        <scope>test</scope>
    </dependency>
    <dependency>
        <groupId>org.testcontainers</groupId>
        <artifactId>testcontainers-junit-jupiter</artifactId>
        <scope>test</scope>
    </dependency>
</dependencies>
```

`@SpringBootTest` opens the full context — every bean, the database, everything. Keep it for wiring and whole flows, not every route; `BootFee` below shows that full path from a `main` method.

| | Unit | Web slice | JPA slice | Full context |
| --- | --- | --- | --- | --- |
| What it is | One class, mock partners | Controller + filters | Repository + DB | Every bean |
| Syntax | `@Mock`, `@InjectMocks` | `@WebMvcTest` | `@DataJpaTest` | `@SpringBootTest` |
| When to use | Logic | Route, status, JSON | Query | Wiring, whole flow |
| Speed | Fastest | Middle | Middle | Slowest |
| Pitfall | Asserting the stub itself | Forgetting `@Import` of the security config | Container starts but H2 silently takes the datasource, Postgres unused (no `Replace.NONE`) | Full context per test |

Which do I pick? Logic in a unit test, routes in a slice, queries in a JPA slice, and the full context as rarely as possible.

## Example

First real logic on mock data, then the full context. Guess: `45`, then `200` and `40`.

```java LateFee.java run
package dev.learn.library;

import java.util.Optional;
import org.mockito.Mockito;

public class LateFee {
    interface Repo { Optional<Integer> feeOf(String name); }
    static class Service {
        private final Repo repo;
        Service(Repo repo) { this.repo = repo; }
        int feeWithLateCharge(String name, int lateCharge) {
            return repo.feeOf(name).orElseThrow() + lateCharge;
        }
    }
    public static void main(String[] args) {
        // The mock only supplies data; the addition is real service logic.
        Repo repo = Mockito.mock(Repo.class);
        Mockito.when(repo.feeOf("Meera")).thenReturn(Optional.of(40));
        System.out.println(new Service(repo).feeWithLateCharge("Meera", 5));
    }
}
```

**Expected output**

```output
45
```

```java BootFee.java run
package dev.learn.library;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.util.Optional;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@Entity
class BootRow {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    private String name; private int fee;
    public BootRow() {}
    public BootRow(String name, int fee) { this.name = name; this.fee = fee; }
    public int getFee() { return fee; }
}
interface BootRepo extends JpaRepository<BootRow, Long> {
    Optional<BootRow> findByName(String name);
}
@RestController
class BootDesk {
    private final BootRepo repo;
    public BootDesk(BootRepo repo) { this.repo = repo; }
    @GetMapping("/fee") public int fee() { return repo.findByName("Meera").orElseThrow().getFee(); }
}
@SpringBootApplication
public class BootFee {
    public static void main(String[] args) throws Exception {
        // The full context saves Meera and the desk returns her fee
        System.setProperty("server.port", "0");
        System.setProperty("spring.main.banner-mode", "off");
        System.setProperty("logging.level.root", "OFF");
        System.setProperty("spring.main.log-startup-info", "false");
        System.setProperty("spring.datasource.url", "jdbc:h2:mem:bootfee;DB_CLOSE_DELAY=-1");
        System.setProperty("spring.datasource.username", "sa");
        System.setProperty("spring.datasource.password", "");
        System.setProperty("spring.jpa.hibernate.ddl-auto", "create-drop");
        System.setProperty("spring.jpa.open-in-view", "false");
        try (var ctx = SpringApplication.run(BootFee.class, args)) {
            ctx.getBean(BootRepo.class).save(new BootRow("Meera", 40));
            String port = ctx.getEnvironment().getProperty("local.server.port");
            HttpResponse<String> res = HttpClient.newHttpClient().send(
                HttpRequest.newBuilder(URI.create("http://127.0.0.1:" + port + "/fee")).build(),
                HttpResponse.BodyHandlers.ofString());
            System.out.println(res.statusCode());
            System.out.println(res.body());
        }
    }
}
```

**Expected output**

```output
200
40
```

In `LateFee` the mock only supplies fee `40`; `45` comes from the service's addition. Remove the addition and the output becomes `40` and the test fails — that is a real behaviour test. `BootFee` saves a row and GET `/fee` returns `200` and `40`. Mockito's agent warning may go to stderr; stdout is only the number.

Try it yourself, new numbers. Ravi's stored fee is `55`. A test stubs `findByName("Ravi")` to return `CardRow("Ravi", 55)`, calls `feeWithLateCharge("Ravi", 7)`, and asserts `62`. Then someone deletes the `+ lateCharge` from `FeeService`. What does the test report, and which line is the stub and which is the real behaviour?

:::answer
The service now returns 55, assertEquals demands 62, so the test fails — exactly what it should do. The stub is only the `when(...)` line supplying Ravi's stored 55; the real behaviour is the addition inside `FeeService`, and the assert locks 55 + 7 = 62. If the assert had checked the mock's 55 instead, deleting the addition would change nothing and the test would stay green while the bug shipped.
:::

## Common mistakes

- Stubbing a mock and asserting the mock itself. No logic is checked; always assert the real code's result.
- Assuming security is off — or fully loaded — in `@WebMvcTest`. The slice skips your `@Configuration`, so without `@Import(SecurityConfig.class)` Boot's default security answers and your `403` rule is never tested; with the import, no user is `401`, so add `@WithMockUser` where a login is needed.
- `@SpringBootTest` on every test. A slice is enough for a route, and faster.
- Treating an H2 test as proof for Postgres, or forgetting `@AutoConfigureTestDatabase(replace = Replace.NONE)` so `@DataJpaTest` silently swaps H2 in as the datasource: `@Container` still starts Postgres, but it sits unused while the assertions run on H2. Run special queries on the container, with `Replace.NONE` and `@ServiceConnection`.
- Comparing the whole JSON string. Check fields with `jsonPath` so order changes do not break the test.
- A test with no assertion. It always looks green.

## Summary

- **Unit.** `@Mock` supplies data, `@InjectMocks` the real service; the assert is on `45`.
- **Slice.** `@WebMvcTest` is web layer, no database; `@Import(SecurityConfig.class)` loads your real security rules into it, and `jsonPath` checks the body.
- **JPA.** `@DataJpaTest` covers repository and rollback; Testcontainers gives real Postgres only with `@AutoConfigureTestDatabase(replace = Replace.NONE)` plus `@ServiceConnection`, else `@Container` still starts Postgres but H2 is silently swapped in as the datasource and the container sits unused.
- **Security.** `@Import(SecurityConfig.class)` plus `@WithMockUser` locks `401` (no user), `403` (`USER`), and `200` (`ADMIN`).
- **Full.** `BootFee` returns `200` and `40`; run the full context rarely.

Next, chapter 25 adds security and JWT — that is where `/admin` is built.

## Practice

1. New student Sana has a stored fee of `70` and a late charge of `8`. What does `feeWithLateCharge("Sana", 8)` return, and what are the stub and the assert in the test?

:::answer
78. Stub: when repo.findByName("Sana") is called, return CardRow("Sana", 70). The assert is on the service result 78, not on the mock. If the addition breaks, the test fails.
:::

2. Two checks. (a) Write two `jsonPath` assertions for student JSON `{"id":9,"name":"Sana","fee":70}`; why not compare the whole string? (b) A teammate's `CardRepoPostgresTest` is green and a Postgres container visibly starts, yet a Postgres-only query bug sails through. What annotation is probably missing, and why did the test still pass? (And why would it not pass with Docker stopped?)

:::answer
(a) jsonPath("$.name").value("Sana") and jsonPath("$.fee").value(70). The whole string breaks on field order or a new field while behaviour stays the same; jsonPath locks only the field that matters. (b) `@AutoConfigureTestDatabase(replace = AutoConfigureTestDatabase.Replace.NONE)` is probably missing, so `@DataJpaTest` replaced the datasource with embedded H2. `@Container` still started Postgres first — which is why Docker stopped would fail the class before any test ran — but nothing queried it: the assertions ran on H2, proving H2 behaviour while claiming Postgres. Add `Replace.NONE` (with `@ServiceConnection` wiring the container) so the started container is the datasource actually queried.
:::

## Interview Q&A

:::qa
When does a Mockito test become a tautology?
---
When you tell the mock to return 40 and assert 40 from the mock itself. In a right test the mock only supplies data and the assert is on the real service result, like 40 + 5 = 45. If the logic breaks, the test fails.
:::

:::qa
What is the difference between @WebMvcTest and @SpringBootTest?
---
WebMvcTest loads only the web layer: controller, advice, filters, with the repository stubbed — and your security config only if you `@Import` it. SpringBootTest opens the full context, database included. Use a slice for routes and the full context for wiring, and that rarely.
:::

:::qa
When @DataJpaTest, and when Testcontainers?
---
DataJpaTest is fast and checks basic query behaviour on H2, with rollback per test. Testcontainers runs real Postgres, so dialect-specific queries get caught there — but only with `@AutoConfigureTestDatabase(replace = Replace.NONE)`, otherwise the slice silently swaps in embedded H2 as the datasource while `@Container` still starts Postgres and leaves it unused — the assertions run on H2, and with Docker stopped container startup itself fails, so such a test never passes without Docker; `@ServiceConnection` then wires the container's URL and credentials. It is slow, so run it on special queries.
:::

:::qa
What is the difference between @Mock and @InjectMocks?
---
Mock is the fake collaborator whose answers you stub. InjectMocks builds the real class and injects the mocks into it. The logic runs for real while partners like the database stay fake.
:::

:::qa
How do you lock 401 and 403 in a security test?
---
Import the real config into the slice with `@Import(SecurityConfig.class)` first — WebMvcTest does not load your `@Configuration` by itself, so without it you test Boot's default security, not your rule. Then assert 401 for a request with no user, 403 with WithMockUser roles USER, and 200 with roles ADMIN.
:::
