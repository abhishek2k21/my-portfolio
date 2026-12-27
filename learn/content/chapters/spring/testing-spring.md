---
title: Testing
slug: testing-spring
section: spring
description: Spring Boot 4.2.0 vs 3.x mein real service behavior, jsonPath aur @WithMockUser ke saath @WebMvcTest, @DataJpaTest, aur Testcontainers test karna.
tags: [junit, mockito, webmvctest, testcontainers]
template: concept
code: java
---

## Why it matters

Maan lijiye aapka CRUD API laptop par ek baar chal gaya, par agle hi code change mein woh `201` response ya fee discount chupchaap toot sakta hai aur aapko pata bhi nahi chalega. Bina automated test ke aapka bharosa sirf us ek manual run tak seemit rehta hai, agle build par nahi.

Interviewer aapse JUnit 5, Mockito (`@Mock` vs `@InjectMocks`), `@WebMvcTest` (security aur `jsonPath` ke saath), `@DataJpaTest`, aur Testcontainers ke saath `@SpringBootTest` ke baare mein poochta hai.

Asli job mein: student discount ke baad fee `40` aani chahiye—yeh check har CI build par chalne wala assertion ban jaata hai. Yahan `StubFee` mocked discount lookup ke saath real calculation logic test karta hai (`40`), `BootFee` poora Spring context khol kar `200` aur `40` deta hai, aur test snippets unit, web slice, JPA slice, aur real Postgres integration tests dikhate hain.

## Definition

Testing ko gaadi ki alag-alag stages par jaanch samjho: pehle sirf brake caliper ko bench par test karna (unit test), phir bina engine ke dashboard wiring check karna (web slice), phir fuel pump ko rig par test karna (JPA slice), aur aakhir mein poori gaadi ko test track par chalana (full-context integration test).

Test ek chhota program hai jo kisi ek expected behavior ko lock karta hai taaki koi naya badlav use chupchaap na tod sake. Aap expected value likhte ho, real code under test chalta hai, aur mismatch hone par build fail ho jaata hai.

## How it works

### Dependency setup: Boot 4.2.0 vs Boot 3.x

Spring Boot 4.2.0 mein test auto-configuration modular starters mein banti hai, jabki Boot 3.x mein sab kuch `spring-boot-starter-test` ke andar aata hai.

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

### Unit tests: `@Mock` aur `@InjectMocks` ke saath real behavior

Kabhi aisa tautological test mat likho jo `repo.findByName("Meera")` ko stub kare aur turant `repo.findByName("Meera")` par hi assert kare—usse sirf Mockito test hota hai, aapka code nahi. Asli business logic kisi service ke andar test karo:

- **`@Mock`** ek nakli collaborator (`CardRepo`) banata hai jiska return value aap `when(...).thenReturn(...)` se tay karte ho.
- **`@InjectMocks`** asli class under test (`FeeService`) banata hai aur uske constructor mein `@Mock` fields inject karta hai.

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
        // FeeService ki real discount math test hoti hai, sirf mock return nahi
        int payable = service.payableFee("Meera", true);
        assertEquals(40, payable);
    }
}
```

### Web slice: `@WebMvcTest`, `jsonPath`, aur `@WithMockUser`

`@WebMvcTest(FeeDesk.class)` sirf web layer (controllers, Jackson JSON serialization, `@ControllerAdvice`, aur security filters) load karta hai—JPA repositories ya database nahi. **Boot 4.2.0** mein `org.springframework.boot.webmvc.test.autoconfigure.WebMvcTest` import hota hai, jabki **Boot 3.x** mein `org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest` (aur Boot 3.0–3.3 mein `@MockBean`, Boot 3.4+ aur 4.x mein `@MockitoBean`).

Dhyan rakho: agar classpath par `spring-boot-starter-security` hai, toh `@WebMvcTest` mein Spring Security filters **boot hote hain**. Authorization test karne ke liye `@WithMockUser` use karo, ya sirf routing test karte waqt filters ko explicitly disable karo.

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

### Data slice (`@DataJpaTest`) aur Testcontainers Postgres

`@DataJpaTest` sirf JPA entities, repositories, aur embedded database start karta hai taaki custom queries jaldi verify ho sakein. Asli PostgreSQL behavior (SQL dialect, migrations, unique constraints) bina mocking ke test karne ke liye `@SpringBootTest` ke saath Testcontainers aur `@ServiceConnection` (Spring Boot 3.1+ aur 4.x) use karo:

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
| Kya boot hota hai | Sirf ek class under test | Controller, Jackson, Security | Entities aur repositories | Saare beans aur asli Postgres |
| Collaborators | `@Mock` + `@InjectMocks` | `@MockitoBean` services/repos | Embedded DB ya Testcontainers | Asli wired beans |
| Kab use karo | Business rules aur math | Routes, JSON, `401`/`403`, validation | JPQL/SQL queries aur constraints | End-to-end wiring aur DB dialect |
| Speed | Milliseconds | Tez (hundreds of ms) | Tez | Dheema (container + full context) |
| Common pitfall | Logic ki jagah stub test karna | Security off samajh lena | Asli Postgres dialect skip karna | Har chhote check par chalana |

## Example

Pehle ek runnable unit-level demo jahan `FeeCalculator` mocked discount rate use karke net fee nikalta hai (`50 - 10 = 40`). Doosre mein `BootFee` poora Spring context khol kar row save karta hai aur HTTP par `GET /fee` se `200` aur `40` laata hai.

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
        // Sirf lookup mock hai; FeeCalculator ki real subtraction test ho rahi hai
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
        // Full context Meera ko save karta hai aur desk uski fee lautata hai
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

Khud try karo. Agar classpath par `spring-boot-starter-security` ho aur aap `@WithMockUser` hata do, toh `FeeDeskTest` `401` kyun dega?

:::answer
Jab spring-boot-starter-security classpath par hoti hai, toh @WebMvcTest mein Spring Security ka filter chain load hota hai. Bina @WithMockUser (ya filters ko explicitly disable kiye), unauthenticated MockMvc request 401 Unauthorized se reject ho jaati hai.
:::

## Common mistakes

- Aisa tautological test likhna jo `repo.find(...)` ko stub kare aur `repo.find(...)` par hi assert kare—hamesha `@InjectMocks` se real service logic test karo.
- Yeh maan lena ki `@WebMvcTest` Spring Security ko disable kar deta hai—jab `spring-boot-starter-security` classpath par ho toh filters load hote hain, isliye `@WithMockUser` use karo ya filters explicitly off karo.
- Boot 4.2.0 project mein Boot 3 ka package (`org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest`) use karna, jabki Boot 4 mein `org.springframework.boot.webmvc.test.autoconfigure.WebMvcTest` hota hai.
- Har chhoti unit logic par Testcontainers ke saath `@SpringBootTest` chalana, jabki fast Mockito ya slice tests kaafi hote hain.
- Production mein PostgreSQL hone ke bawajood tests sirf H2 par chhod dena—Postgres-specific SQL aur constraints Testcontainers se check hone chahiye.

## Summary

- **Unit (`@Mock` + `@InjectMocks`).** Real service behavior jaise discount math test karo (`StubFee` `40` print karta hai), sirf stub ka return value nahi.
- **Web slice (`@WebMvcTest`).** HTTP status, `jsonPath` fields, aur security (`@WithMockUser`) verify karo; Boot 4.2.0 vs Boot 3.x package difference dhyan rakho.
- **Data slice (`@DataJpaTest`).** Bina controllers boot kiye custom repository queries aur JPA mappings test karo.
- **Integration (`@SpringBootTest` + Testcontainers).** Critical flows par full wiring aur asli PostgreSQL behavior (`@ServiceConnection`) verify karo.
- **Speed pyramid.** Zyada tests unit aur slice level par rakho taaki CI tez aur reliable rahe.

Agla chapter batata hai ki aap kaun ho, `BCrypt` aur JWT `exp` claims kaise kaam karte hain, aur missing ya expired token `401` kyun deta hai.

## Practice

1. Maan lo `DiscountRepo` `"ALUMNI"` ke liye `15` return karta hai aur `FeeCalculator.netFee(60, "ALUMNI")` chalta hai. Output kya hoga, aur yeh tautological test kyun nahi hai?

:::answer
Output 45 hoga (60 - 15). Yeh tautological nahi hai kyunki yeh FeeCalculator ki real subtraction aur Math.max(0, ...) logic check karta hai, na ki seedhe repo.discountFor("ALUMNI") par assert karta hai.
:::

2. Ek controller endpoint `POST /books` ko `ROLE_ADMIN` chahiye. Agar aap `@WebMvcTest` mein `@WithMockUser(username = "ravi", roles = "USER")` laga kar `post("/books")` bhejo, toh kaun sa status code milega aur kyun?

:::answer
403 Forbidden (agar test config mein CSRF handled/disabled ho). @WithMockUser Ravi ko ROLE_USER ke saath authenticate kar deta hai (isliye 401 nahi), lekin authorization reject kar deti hai kyunki ROLE_ADMIN chahiye.
:::

## Interview Q&A

:::qa
@Mock aur @InjectMocks mein kya farak hai?
---
@Mock kisi dependency (jaise CardRepo) ka nakli object banata hai jiska jawab aap when(...).thenReturn(...) se set karte ho. @InjectMocks asli class under test (jaise FeeService) banata hai aur usmein @Mock fields inject karta hai taaki service ki asli business logic test ho sake.
:::

:::qa
@WebMvcTest, @DataJpaTest, aur @SpringBootTest mein kya farak hai?
---
@WebMvcTest sirf web layer (controllers, JSON serialization, aur classpath par security hone par security filters) load karta hai aur services/repos ko @MockitoBean se replace karta hai. @DataJpaTest sirf JPA entities aur repositories ko test database par chalata hai. @SpringBootTest poora application context boot karta hai aur end-to-end checks ke liye Testcontainers Postgres ke saath best rehta hai.
:::

:::qa
Spring Boot 4.2.0 mein @WebMvcTest Boot 3.x se kaise alag hai?
---
Spring Boot 4.2.0 test starters ko modular banata hai (jaise spring-boot-starter-webmvc-test aur spring-boot-starter-data-jpa-test) aur @WebMvcTest ka package org.springframework.boot.webmvc.test.autoconfigure.WebMvcTest hai, jabki Boot 3.x mein spring-boot-starter-test aur org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest use hota hai.
:::

:::qa
Sirf H2 ki jagah PostgreSQL ke saath Testcontainers kyun use karein?
---
H2 in-memory apne SQL dialect par chalta hai aur Postgres-specific bugs jaise native queries, unique constraints, ya Flyway/Liquibase migration errors chhupa sakta hai. Testcontainers asli PostgreSQL container chalata hai aur @ServiceConnection se clean wire hota hai.
:::

### Interview me ye bolo:

- "`@Mock` fake dependency banata hai, jabki `@InjectMocks` asli service object bana kar usmein mocks inject karta hai taaki hum stub nahi balki real logic test karein."
- "`@WebMvcTest` sirf web layer load karta hai—aur agar Spring Security classpath par hai toh filters boot hote hain, isliye hum `@WithMockUser` se auth aur `jsonPath` se JSON body check karte hain."
- "Repository queries ke liye `@DataJpaTest` aur asli Postgres dialect ya migrations verify karne ke liye Testcontainers (`@ServiceConnection`) ke saath `@SpringBootTest` use karte hain."
