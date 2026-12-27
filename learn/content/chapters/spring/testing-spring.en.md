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

### Real behaviour, not a tautology

The wrong test tells a mock to return `40` and then asserts `40` from the mock itself — it only repeats its stub and checks no logic. In the right test the mock only supplies data and the assertion is on the real code's result. Below, `FeeService` adds a late charge to the fee and throws for a missing student; both behaviours are tested.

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

interface FeeRepo {
    Optional<CardRow> findByName(String name);
}

class FeeService {
    private final FeeRepo repo;
    FeeService(FeeRepo repo) { this.repo = repo; }
    int feeWithLateCharge(String name, int lateCharge) {
        CardRow row = repo.findByName(name)
                .orElseThrow(() -> new IllegalArgumentException("missing: " + name));
        return row.getFee() + lateCharge;
    }
}

@ExtendWith(MockitoExtension.class)
public class FeeServiceTest {
    // The mock only supplies data; assertions check the real service logic.

    @Mock
    FeeRepo repo;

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

`@WebMvcTest(FeeDesk.class)` loads only the web layer: controller, advice, and filters. The database and JPA do not start; the repository is stubbed with `@MockitoBean`. But note — security is not switched off: if Spring Security is on the classpath, its filters join the slice, so a request without a user can return `401`. That is why `@WithMockUser` appears below.

Remember the import difference. In this course's Boot 4.2.0 the import is `org.springframework.boot.webmvc.test.autoconfigure.WebMvcTest`. In the Boot 3.x interview baseline the same annotation is `org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest`. Same job, different package.

`MockMvc` sends requests without a server. `jsonPath("$").value(40)` checks the JSON number in the body. On student JSON, `jsonPath("$.name").value("Meera")` and `jsonPath("$.fee").value(40)` check field by field — better than comparing the whole string, because a field-order change does not break the test.

```java FeeDeskTest.java
package dev.learn.library;

import java.util.Optional;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.webmvc.test.autoconfigure.WebMvcTest;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;

import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@WebMvcTest(FeeDesk.class)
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

A query that passes on H2 can fail on Postgres — dialect, types, and constraints differ. Testcontainers runs a real Postgres in a Docker container. (Ahead of teaching: Docker is chapter 27; here, just see the test's shape.) `@ServiceConnection` hands the container's URL, username, and password to Spring automatically. This test is slow, so run it on special queries and migrations, not every query.

```java CardRepoPostgresTest.java
package dev.learn.library;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.data.jpa.test.autoconfigure.DataJpaTest;
import org.springframework.boot.testcontainers.service.connection.ServiceConnection;
import org.testcontainers.containers.PostgreSQLContainer;
import org.testcontainers.junit.jupiter.Container;
import org.testcontainers.junit.jupiter.Testcontainers;

import static org.junit.jupiter.api.Assertions.assertEquals;

@DataJpaTest
@Testcontainers
public class CardRepoPostgresTest {
    // Real Postgres via Testcontainers, not an H2 substitute.

    @Container
    @ServiceConnection
    static PostgreSQLContainer<?> postgres = new PostgreSQLContainer<>("postgres:16");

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

Chapter 25's `/admin` opens only for `ROLE_ADMIN`. `@WithMockUser(roles = "ADMIN")` creates that user without a login. Lock three cases: no user `401`, `USER` role `403`, `ADMIN` `200`. (Ahead of teaching: security is chapter 25; this test runs against that app.)

```java AdminDeskTest.java
package dev.learn.library;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.webmvc.test.autoconfigure.WebMvcTest;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.test.web.servlet.MockMvc;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@WebMvcTest(DeskAuth.class)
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

Test jars stay in `test` scope and never enter the production jar. Boot 4 splits the test starters; Boot 3.x had one `spring-boot-starter-test` plus `spring-security-test`. The parent pom (Boot 4.2.0) supplies versions, so the snippet has none.

```xml pom.xml
<dependencies>
    <!-- Course: Spring Boot 4.2.0. Boot 3.x uses spring-boot-starter-test instead
         of the split test starters below. -->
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
        <groupId>org.testcontainers</groupId>
        <artifactId>postgresql</artifactId>
        <scope>test</scope>
    </dependency>
    <dependency>
        <groupId>org.testcontainers</groupId>
        <artifactId>junit-jupiter</artifactId>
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
| Pitfall | Asserting the stub itself | Forgetting security | Treating H2 as Postgres | Full context per test |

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

Try it yourself. In `FeeServiceTest`, what if the late charge becomes `0` instead of `5`?

:::answer
The service returns 40 + 0 = 40, but assertEquals demands 45, so the test fails. That is correct: the test locked behaviour, not the stub. The stub still returns the same 40.
:::

## Common mistakes

- Stubbing a mock and asserting the mock itself. No logic is checked; always assert the real code's result.
- Assuming security is off in `@WebMvcTest`. The filters join; without a user you can get `401`, so add `@WithMockUser`.
- `@SpringBootTest` on every test. A slice is enough for a route, and faster.
- Treating an H2 test as proof for Postgres. Run special queries on Testcontainers.
- Comparing the whole JSON string. Check fields with `jsonPath` so order changes do not break the test.
- A test with no assertion. It always looks green.

## Summary

- **Unit.** `@Mock` supplies data, `@InjectMocks` the real service; the assert is on `45`.
- **Slice.** `@WebMvcTest` is web layer plus security filters, no database; `jsonPath` checks the body.
- **JPA.** `@DataJpaTest` covers repository and rollback; Testcontainers gives real Postgres.
- **Security.** `@WithMockUser` locks `401`, `403`, and `200`.
- **Full.** `BootFee` returns `200` and `40`; run the full context rarely.

Next, chapter 25 adds security and JWT — that is where `/admin` is built.

## Practice

1. New student Sana has a stored fee of `70` and a late charge of `8`. What does `feeWithLateCharge("Sana", 8)` return, and what are the stub and the assert in the test?

:::answer
78. Stub: when repo.findByName("Sana") is called, return CardRow("Sana", 70). The assert is on the service result 78, not on the mock. If the addition breaks, the test fails.
:::

2. Write two `jsonPath` assertions for student JSON `{"id":9,"name":"Sana","fee":70}`. Why not compare the whole string?

:::answer
jsonPath("$.name").value("Sana") and jsonPath("$.fee").value(70). The whole string breaks on field order or a new field while behaviour stays the same. jsonPath locks only the field that matters.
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
WebMvcTest loads only the web layer: controller, advice, filters, with the repository stubbed. SpringBootTest opens the full context, database included. Use a slice for routes and the full context for wiring, and that rarely.
:::

:::qa
When @DataJpaTest, and when Testcontainers?
---
DataJpaTest is fast and checks basic query behaviour on H2, with rollback per test. Testcontainers runs real Postgres, so dialect-specific queries get caught there. It is slow, so run it on special queries.
:::

:::qa
What is the difference between @Mock and @InjectMocks?
---
Mock is the fake collaborator whose answers you stub. InjectMocks builds the real class and injects the mocks into it. The logic runs for real while partners like the database stay fake.
:::

:::qa
How do you lock 401 and 403 in a security test?
---
Assert 401 for a request with no user. Assert 403 with WithMockUser roles USER and 200 with roles ADMIN. Security filters join WebMvcTest, so all three check inside the slice.
:::
