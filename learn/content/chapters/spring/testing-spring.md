---
title: Testing
slug: testing-spring
section: spring
description: Test ek chhota program hai jo ek result lock karta hai, taaki agla badlav us result ko chup ke na tod de.
tags: [junit, mockito, webmvctest]
template: concept
code: java
---

## Why it matters

Socho stage show se pehle ki rehearsal. Show ke din galti mehngi padti hai, rehearsal mein wahi galti sasti padti hai. Test wahi rehearsal hai: code badalne par purana behaviour tootta hai toh build wahin ruk jaata hai, production mein nahi.

Interviewer JUnit, Mockito, `@WebMvcTest`, `@DataJpaTest`, aur `@SpringBootTest` ka farq poochta hai. Sabse bada sawal: test asli behaviour check karta hai ya sirf apni hi stub ko dohraata hai?

Asli job mein chapter 23 ke routes test mein band hote hain: fee par late charge, route ka status aur body, repository ki query, aur chapter 25 ke baad security ke `401`/`403`. Yahan `LateFee` `45` print karta hai aur `BootFee` poora context khol kar `200` aur `40` deta hai.

## Definition

Test ek chhota program hai jo ek expected behaviour lock karta hai, taaki naya badlav use chupchaap na tod sake. Expected value aap likhte ho, code actual deta hai, alag hon toh test fail hota hai.

Chhota example: stored fee `40` aur late charge `5` par service `45` deti hai. Agar kal koi addition hata de, test wahin fail hoga.

## How it works

### Asli behaviour, tautology nahi

Galat test woh hai jo mock ko `40` return karne ko kehta hai aur phir mock se hi `40` assert karta hai — woh sirf apni stub dohraata hai, koi logic check nahi hoti. Sahi test mein mock sirf data deta hai aur assert asli code ke result par hota hai. Neeche `FeeService` fee mein late charge jodta hai aur gayab student par exception phekta hai; dono behaviour test hote hain.

`@Mock` nakli collaborator banata hai, `@InjectMocks` asli service banakar usme mock ghusa deta hai. `@ExtendWith(MockitoExtension.class)` in annotations ko chalata hai. Bina Spring ke yeh test milliseconds mein chalta hai.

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

### Web slice aur jsonPath

`@WebMvcTest(FeeDesk.class)` sirf web layer load karta hai: controller, advice, aur filters. Database aur JPA nahi jaagte, repository `@MockitoBean` se stub hoti hai. Lekin dhyaan do — security band nahi hoti: classpath par Spring Security ho toh security filters slice mein aate hain, isliye bina user ke `401` aa sakta hai. `@WithMockUser` neeche isiliye hai.

Import ka farq yaad rakho. Course Boot 4.2.0 mein import hai `org.springframework.boot.webmvc.test.autoconfigure.WebMvcTest`. Interview baseline Boot 3.x mein wahi annotation `org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest` hai. Kaam ek, package alag.

`MockMvc` bina server ke request bhejta hai. `jsonPath("$").value(40)` body ka JSON number check karta hai. Student wale JSON par `jsonPath("$.name").value("Meera")` aur `jsonPath("$.fee").value(40)` field-by-field check hote hain — poori string compare karne se behtar, kyunki field order badalne par test nahi tootta.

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

### Repository slice aur Testcontainers

`@DataJpaTest` sirf JPA layer kholta hai: entities, repositories, aur ek test database. Har test transaction mein chalta hai aur aakhir mein roll back ho jaata hai, isliye tests ek-doosre ka data nahi dekhte. `EntityManager` se row daalo, `clear()` karo taaki cache se nahi, database se padha jaaye, phir repository query assert karo. Boot 4 mein import `org.springframework.boot.data.jpa.test.autoconfigure.DataJpaTest` hai; Boot 3.x mein `org.springframework.boot.test.autoconfigure.orm.jpa.DataJpaTest`.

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

H2 par pass hone wali query Postgres par fail ho sakti hai — dialect, types, aur constraints alag hain. Testcontainers asli Postgres Docker container mein chalata hai. (Aage ka topic: Docker chapter 27 mein hai; yahan sirf test ka shape dekho.) `@ServiceConnection` container ka URL, username, password Spring ko khud de deta hai. Yeh test slow hai, isliye har query par nahi, khaas queries aur migrations par chalao.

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

Chapter 25 ka `/admin` sirf `ROLE_ADMIN` ko khulta hai. `@WithMockUser(roles = "ADMIN")` bina login ke woh user bana deta hai. Teen cases lock karo: bina user `401`, `USER` role par `403`, `ADMIN` par `200`. (Aage ka topic: security chapter 25 mein hai; yeh test usi app par chalega.)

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

Test jars `test` scope mein rehte hain, production jar mein nahi jaate. Boot 4 mein test starters alag-alag hain; Boot 3.x mein ek `spring-boot-starter-test` aur `spring-security-test` aata tha. Versions parent pom (Boot 4.2.0) deta hai, isliye snippet mein version nahi hai.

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

`@SpringBootTest` poora context kholta hai — saari beans, database, sab. Wiring aur poori flow ke liye rakho, har route ke liye nahi; `BootFee` neeche wahi poora rasta `main` se dikhata hai.

| | Unit | Web slice | JPA slice | Full context |
| --- | --- | --- | --- | --- |
| Kya hai | Ek class, mock saathi | Controller + filters | Repository + DB | Saari beans |
| Syntax | `@Mock`, `@InjectMocks` | `@WebMvcTest` | `@DataJpaTest` | `@SpringBootTest` |
| Kab use karo | Logic | Route, status, JSON | Query | Wiring, poora flow |
| Speed | Sabse tez | Beech | Beech | Sabse slow |
| Pitfall | Stub ko hi assert karna | Security bhoolna | H2 ko Postgres samajhna | Har test par poora context |

Kaun sa chunoon? Logic unit mein, route slice mein, query JPA slice mein, aur poora context kam se kam.

## Example

Pehle asli logic mock data par, phir poora context. Guess: `45`, phir `200` aur `40`.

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

`LateFee` mein mock sirf fee `40` deta hai; `45` service ke addition se aata hai. Addition hata do toh output `40` hoga aur test fail hoga — yahi asli behaviour test hai. `BootFee` row save karke GET `/fee` se `200` aur `40` deta hai. Mockito ki agent warning stderr par ja sakti hai; stdout sirf number hai.

Khud try karo. `FeeServiceTest` mein late charge `5` ki jagah `0` kar dein toh kya hoga?

:::answer
Service 40 + 0 = 40 degi, par assertEquals 45 maangta hai, isliye test fail hoga. Yahi sahi hai: test ne behaviour lock kiya hai, stub nahi. Stub wahi 40 deti rehti hai.
:::

## Common mistakes

- Mock ko stub karke mock ko hi assert karna. Koi logic check nahi hoti; hamesha asli code ka result assert karo.
- `@WebMvcTest` mein security band samajhna. Filters aate hain; bina user `401` aa sakta hai, `@WithMockUser` lagao.
- Har test par `@SpringBootTest`. Route ke liye slice kaafi hai aur tez hai.
- H2 test ko Postgres ka saboot samajhna. Khaas query Testcontainers par chalao.
- Poori JSON string compare karna. `jsonPath` se field check karo, order se test nahi tootega.
- Assert ke bina test. Woh hamesha pass dikhega.

## Summary

- **Unit.** `@Mock` data deta hai, `@InjectMocks` asli service; assert `45` par hai.
- **Slice.** `@WebMvcTest` web layer + security filters, database nahi; `jsonPath` body check karta hai.
- **JPA.** `@DataJpaTest` repository aur rollback; Testcontainers asli Postgres deta hai.
- **Security.** `@WithMockUser` se `401`, `403`, `200` teeno lock hote hain.
- **Full.** `BootFee` `200` aur `40`; poora context kam baar chalao.

Agla chapter 25 security aur JWT laata hai — wahi `/admin` wahan banta hai.

## Practice

1. Nayi student Sana ki stored fee `70` hai, late charge `8` hai. `feeWithLateCharge("Sana", 8)` kya dega, aur test mein stub aur assert kya honge?

:::answer
78. Stub: when repo.findByName("Sana") par CardRow("Sana", 70) do. Assert service ke result 78 par hai, mock par nahi. Addition tootegi toh test fail hoga.
:::

2. Student JSON `{"id":9,"name":"Sana","fee":70}` ke liye do `jsonPath` assertions likho. Poori string compare kyun nahi?

:::answer
jsonPath("$.name").value("Sana") aur jsonPath("$.fee").value(70). Poori string field order ya naye field se toot jaati hai, jabki behaviour wahi rehta hai. jsonPath sirf woh field lock karta hai jo matter karta hai.
:::

## Interview Q&A

:::qa
Mockito test tautology kab ban jaata hai?
---
Jab aap mock ko 40 return karne ko kaho aur mock se hi 40 assert karo. Sahi test mein mock sirf data deta hai aur assert asli service ke result par hota hai, jaise 40 + 5 = 45. Logic tootegi toh test fail hoga.
:::

:::qa
@WebMvcTest aur @SpringBootTest mein farq kya hai?
---
WebMvcTest sirf web layer load karta hai: controller, advice, filters, repository stub ke saath. SpringBootTest poora context kholta hai, database samet. Route ke liye slice, wiring ke liye poora context, aur woh bhi kam baar.
:::

:::qa
@DataJpaTest kab, Testcontainers kab?
---
DataJpaTest tez hai aur query ka basic behaviour H2 par check karta hai, har test rollback ke saath. Testcontainers asli Postgres chalata hai, isliye dialect wali query wahan pakdi jaati hai. Slow hai, isliye khaas queries par chalao.
:::

:::qa
@Mock aur @InjectMocks mein farq kya hai?
---
Mock nakli collaborator hai jiska jawab aap stub karte ho. InjectMocks asli class banata hai aur usme mocks ghusa deta hai. Isse logic asli chalti hai aur database jaise saathi nakli rehte hain.
:::

:::qa
Security test mein 401 aur 403 kaise lock karte ho?
---
Bina user request par 401 assert karo. WithMockUser roles USER par 403 aur roles ADMIN par 200 assert karo. WebMvcTest mein security filters aate hain, isliye yeh teeno slice mein hi check ho jaate hain.
:::
