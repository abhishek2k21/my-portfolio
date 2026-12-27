---
title: Testing
slug: testing-spring
section: spring
description: Test real service behavior, MockMvc slices with jsonPath and @WithMockUser, @DataJpaTest, and Testcontainers in Spring Boot 4.2.0 vs 3.x.
tags: [junit, mockito, webmvctest, testcontainers]
template: concept
code: java
---

## Why it matters

Even if your CRUD API worked once on your laptop, the very next edit can quietly break that `201` response or fee discount without you noticing. Without automated tests, your confidence only applies to that one manual run, not to future builds.

Interviewers expect you to know JUnit 5, Mockito (`@Mock` vs `@InjectMocks`), `@WebMvcTest` (including security and `jsonPath`), `@DataJpaTest`, and `@SpringBootTest` with Testcontainers.

Where you'll see this in a real job: checking that a student discount returns `40` becomes an automated assertion on every CI build. Here, `StubFee` tests real calculation logic with a mocked discount lookup (`40`), `BootFee` boots the full Spring context to return `200` and `40`, and the test snippets cover unit, web slice, JPA slice, and real Postgres integration tests.

## Definition

Think of testing like inspecting a car at different stages: you bench-test the brake caliper alone (unit test), test the dashboard wiring without an engine (web slice), test the fuel pump on a rig (JPA slice), and finally drive the assembled car on a test track (full-context integration test).

A test is a small program that locks in one expected behavior so a regression fails loudly. You specify the expected value, run the real code under test, and fail the build whenever the actual behavior differs.

## How it works

### Dependency setup: Boot 4.2.0 vs Boot 3.x

Spring Boot 4.2.0 splits test auto-configuration into modular starters, whereas Boot 3.x bundles everything into `spring-boot-starter-test`.

```xml
<!-- Spring Boot 4.2.0 -->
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
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-testcontainers</artifactId>
    <scope>test</scope>
</dependency>
<dependency>
    <groupId>org.testcontainers</groupId>
    <artifactId>testcontainers-postgresql</artifactId>
    <scope>test</scope>
</dependency>

<!-- Spring Boot 3.x equivalent:
     spring-boot-starter-test + spring-security-test
     + spring-boot-testcontainers + org.testcontainers:postgresql -->
```

### Unit tests: real behavior with `@Mock` and `@InjectMocks`

Never write a tautological test that mocks `repo.findByName("Meera")` and immediately asserts `repo.findByName("Meera")` returns that same object—that only tests Mockito itself. Instead, test real business logic inside a service:

- **`@Mock`** creates a fake collaborator (`CardRepo`) whose return values you control with `when(...).thenReturn(...)`.
- **`@InjectMocks`** creates the real class under test (`FeeService`) and injects those `@Mock` fields into its constructor.

```java
package dev.learn.library;

import java.util.Optional;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
public class FeeServiceTest {

    @Mock
    CardRepo cards;

    @InjectMocks
    FeeService service;

    @Test
    void studentDiscountHalvesBaseFee() {
        when(cards.findByName("Meera")).thenReturn(Optional.of(new CardRow("Meera", 80)));
        // Tests real discount math inside FeeService, not just the mock return value
        int payable = service.payableFee("Meera", true);
        assertEquals(40, payable);
    }
}
```

### Web slice: `@WebMvcTest`, `jsonPath`, and `@WithMockUser`

`@WebMvcTest(FeeDesk.class)` loads only the web layer (controllers, Jackson JSON serialization, `@ControllerAdvice`, and security filters)—not JPA repositories or databases. In **Boot 4.2.0**, import `org.springframework.boot.webmvc.test.autoconfigure.WebMvcTest`; in **Boot 3.x**, import `org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest` (and `@MockBean` in Boot 3.0–3.3 vs `@MockitoBean` in Boot 3.4+ and 4.x).

Important: if `spring-boot-starter-security` is on the classpath, Spring Security **does** boot in `@WebMvcTest`. Either supply a simulated user with `@WithMockUser` to test authorization, or explicitly disable filters when testing pure routing.

```java
package dev.learn.library;

import java.util.Optional;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.webmvc.test.autoconfigure.WebMvcTest;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;

import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@WebMvcTest(FeeDesk.class)
public class FeeDeskTest {

    @Autowired
    MockMvc mvc;

    @MockitoBean
    CardRepo cards;

    @Test
    @WithMockUser(username = "meera", roles = "USER")
    void authenticatedUserGetsJsonFee() throws Exception {
        when(cards.findByName("Meera")).thenReturn(Optional.of(new CardRow("Meera", 40)));
        mvc.perform(get("/cards/Meera"))
           .andExpect(status().isOk())
           .andExpect(jsonPath("$.name").value("Meera"))
           .andExpect(jsonPath("$.fee").value(40));
    }

    @Test
    void unauthenticatedRequestReturns401() throws Exception {
        mvc.perform(get("/cards/Meera")).andExpect(status().isUnauthorized());
    }
}
```

### Data slice (`@DataJpaTest`) and Testcontainers Postgres

`@DataJpaTest` boots only JPA entities, repositories, and an embedded database so you can verify custom queries and constraints fast. To verify real PostgreSQL behavior (SQL dialect, migrations, unique constraints) without mocking, use `@SpringBootTest` with Testcontainers and `@ServiceConnection` (Spring Boot 3.1+ and 4.x):

```java
@DataJpaTest
class CardRepoTest {
    @Autowired CardRepo cards;

    @Test
    void findsSavedCardByName() {
        cards.save(new CardRow("Meera", 40));
        assertEquals(40, cards.findByName("Meera").orElseThrow().getFee());
    }
}
```

```java
@SpringBootTest
@Testcontainers
class PostgresLibraryIT {
    @Container
    @ServiceConnection
    static PostgreSQLContainer<?> postgres = new PostgreSQLContainer<>("postgres:16-alpine");

    @Autowired CardRepo cards;

    @Test
    void persistsAndQueriesRealPostgres() {
        cards.save(new CardRow("Meera", 40));
        assertEquals(40, cards.findByName("Meera").orElseThrow().getFee());
    }
}
```

| | Unit (`Mockito`) | Web slice (`@WebMvcTest`) | JPA slice (`@DataJpaTest`) | Full (`@SpringBootTest` + Testcontainers) |
| --- | --- | --- | --- | --- |
| What boots | Single class under test | Controller, Jackson, Security | Entities and repositories | All beans and real Postgres |
| Collaborators | `@Mock` + `@InjectMocks` | `@MockitoBean` for services/repos | Embedded DB or Testcontainers | Real wired beans |
| When to use | Business rules and math | Routes, JSON, `401`/`403`, validation | JPQL/SQL queries and constraints | End-to-end wiring and DB dialect |
| Speed | Milliseconds | Fast (hundreds of ms) | Fast | Slower (container + full context) |
| Common pitfall | Testing the stub instead of logic | Assuming security is off | Skipping real Postgres dialect checks | Running it on every trivial check |

## Example

First, a runnable unit-level demo where `FeeCalculator` applies a mocked discount rate to compute the net fee (`50 - 10 = 40`). Second, `BootFee` boots a full Spring context, saves a row, and hits `GET /fee` over HTTP (`200` and `40`).

```java StubFee.java run
package dev.learn.library;

import org.mockito.Mockito;

public class StubFee {
    interface DiscountRepo { int discountFor(String tier); }

    static class FeeCalculator {
        private final DiscountRepo repo;
        FeeCalculator(DiscountRepo repo) { this.repo = repo; }
        int netFee(int baseFee, String tier) {
            return Math.max(0, baseFee - repo.discountFor(tier));
        }
    }

    public static void main(String[] args) {
        // Mock only the lookup; test the real subtraction in FeeCalculator
        DiscountRepo repo = Mockito.mock(DiscountRepo.class);
        Mockito.when(repo.discountFor("STUDENT")).thenReturn(10);
        FeeCalculator calc = new FeeCalculator(repo);
        System.out.println(calc.netFee(50, "STUDENT"));
    }
}
```

**Expected output**

```output
40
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

Try it yourself. Why would `FeeDeskTest` return `401` if you removed `@WithMockUser` when `spring-boot-starter-security` is present?

:::answer
When spring-boot-starter-security is on the classpath, @WebMvcTest still loads Spring Security's filter chain. Without @WithMockUser (or explicitly disabling security filters for a routing-only test), the unauthenticated MockMvc request is rejected with 401 Unauthorized.
:::

## Common mistakes

- Writing a tautological test that stubs `repo.find(...)` and asserts `repo.find(...)` returns that stub—always test real service logic with `@InjectMocks`.
- Assuming `@WebMvcTest` disables Spring Security—security filters boot whenever `spring-boot-starter-security` is on the classpath, so use `@WithMockUser` or disable filters explicitly.
- Using the Boot 3 `@WebMvcTest` package (`org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest`) in a Boot 4.2.0 project instead of `org.springframework.boot.webmvc.test.autoconfigure.WebMvcTest`.
- Running `@SpringBootTest` with Testcontainers on every small unit rule instead of fast Mockito or slice tests.
- Relying only on H2 in tests when production runs PostgreSQL—Postgres-specific SQL and constraints must be tested with Testcontainers.

## Summary

- **Unit (`@Mock` + `@InjectMocks`).** Test real service behavior like discount math (`StubFee` prints `40`), never just the stub's return value.
- **Web slice (`@WebMvcTest`).** Verify HTTP status, `jsonPath` fields, and security (`@WithMockUser`); note Boot 4.2.0 vs Boot 3.x package differences.
- **Data slice (`@DataJpaTest`).** Test custom repository queries and JPA mappings without booting controllers.
- **Integration (`@SpringBootTest` + Testcontainers).** Verify full wiring and real PostgreSQL behavior (`@ServiceConnection`) on critical flows.
- **Speed pyramid.** Keep most tests at the unit and slice layers so CI stays fast and reliable.

The next chapter explains who you are, how `BCrypt` and JWT `exp` claims work, and why a missing or expired token returns `401`.

## Practice

1. Suppose `DiscountRepo` returns `15` for `"ALUMNI"` and `FeeCalculator.netFee(60, "ALUMNI")` runs. What does it print, and why is this not a tautological test?

:::answer
It prints 45 (60 - 15). It is not tautological because it exercises FeeCalculator's real subtraction and Math.max(0, ...) logic, rather than asserting directly on repo.discountFor("ALUMNI").
:::

2. A controller endpoint `POST /books` requires `ROLE_ADMIN`. If you write a `@WebMvcTest` with `@WithMockUser(username = "ravi", roles = "USER")` and perform `post("/books")`, what status code do you expect and why?

:::answer
403 Forbidden (assuming CSRF is handled or disabled in test config). @WithMockUser authenticates Ravi with ROLE_USER, so he passes authentication (not 401), but authorization rejects the request because ROLE_ADMIN is required.
:::

## Interview Q&A

:::qa
What is the difference between @Mock and @InjectMocks?
---
@Mock creates a mock instance of a dependency (such as CardRepo) whose behavior you stub with when(...).thenReturn(...). @InjectMocks creates a real instance of the class under test (such as FeeService) and injects those @Mock objects into it so you can test the service's actual business logic.
:::

:::qa
How does @WebMvcTest differ from @DataJpaTest and @SpringBootTest?
---
@WebMvcTest loads only the web layer (controllers, JSON serialization, and security filters when Security is on the classpath) and mocks services/repos with @MockitoBean. @DataJpaTest loads only JPA entities and repositories against a test database. @SpringBootTest boots the entire application context and is best paired with Testcontainers Postgres for end-to-end integration checks.
:::

:::qa
What changed for @WebMvcTest in Spring Boot 4.2.0 compared to Boot 3.x?
---
Spring Boot 4.2.0 modularizes test starters (such as spring-boot-starter-webmvc-test and spring-boot-starter-data-jpa-test) and moves @WebMvcTest to org.springframework.boot.webmvc.test.autoconfigure.WebMvcTest, whereas Boot 3.x uses spring-boot-starter-test and org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest.
:::

:::qa
Why use Testcontainers with PostgreSQL instead of only H2?
---
H2 runs in memory with its own SQL dialect and can hide Postgres-specific issues such as native queries, index/constraint behavior, or Flyway/Liquibase migration errors. Testcontainers spins up a real PostgreSQL container and wires it cleanly with @ServiceConnection.
:::

### Say this in the interview:

- "`@Mock` creates the fake dependency, while `@InjectMocks` builds the real service under test and injects those mocks so we test actual logic rather than stubs."
- "`@WebMvcTest` loads only the web layer—and Spring Security filters still boot if security is on the classpath, so we test auth rules with `@WithMockUser` and JSON bodies with `jsonPath`."
- "We use `@DataJpaTest` for repository queries and `@SpringBootTest` with Testcontainers Postgres (`@ServiceConnection`) for real database dialect and migration checks."
