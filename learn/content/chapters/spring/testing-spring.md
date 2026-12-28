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

Neeche har test wahi chhote app types use karta hai, yahan ek baar defined taaki koi test undefined class na maange: `CardRow` (entity), `CardRepo` (repository), `FeeService`, `FeeDesk` (`GET /fee`), `DeskAuth` (`GET /admin`, chapter 25 ke controller ka minimal stand-in), aur `SecurityConfig` (asli rules: `/admin` ko `ROLE_ADMIN` chahiye, baaki sab ko logged-in user). Tumhare project mein har type apni file mein rahega; chapter chhota rakhne ke liye yahan ek file mein dikhaye hain.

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

### Asli behaviour, tautology nahi

Galat test woh hai jo mock ko `40` return karne ko kehta hai aur phir mock se hi `40` assert karta hai — woh sirf apni stub dohraata hai, koi logic check nahi hoti. Sahi test mein mock sirf data deta hai aur assert asli code ke result par hota hai. Neeche `FeeService` (upar `LibraryTypes` mein defined) fee mein late charge jodta hai aur gayab student par exception phekta hai; dono behaviour test hote hain.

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

### Web slice aur jsonPath

`@WebMvcTest(FeeDesk.class)` sirf web layer load karta hai: controller, advice, aur filters. Database aur JPA nahi jaagte, repository `@MockitoBean` se stub hoti hai. Lekin dhyaan do — security band nahi hoti, aur tumhare apne security rules khud load bhi nahi hote: slice `SecurityConfig` jaisi plain `@Configuration` class nahi uthata, isliye `@Import(SecurityConfig.class)` lagana padta hai, warna test tumhare rules ke bajay Boot ki default security par chalta hai. Config import hone par `/fee` ko logged-in user chahiye, isliye bina user ke `401` aata hai; neeche test class par `@WithMockUser` isiliye hai, aur uske saath stub ki hui fee `200` aur `40` deti hai.

Import ka farq yaad rakho. Course Boot 4.2.0 mein import hai `org.springframework.boot.webmvc.test.autoconfigure.WebMvcTest`. Interview baseline Boot 3.x mein wahi annotation `org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest` hai. Kaam ek, package alag.

`MockMvc` bina server ke request bhejta hai. `jsonPath("$").value(40)` body ka JSON number check karta hai. Student wale JSON par `jsonPath("$.name").value("Meera")` aur `jsonPath("$.fee").value(40)` field-by-field check hote hain — poori string compare karne se behtar, kyunki field order badalne par test nahi tootta.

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

H2 par pass hone wali query Postgres par fail ho sakti hai — dialect, types, aur constraints alag hain. Testcontainers asli Postgres Docker container mein chalata hai. (Aage ka topic: Docker chapter 27 mein hai; yahan sirf test ka shape dekho.) `@ServiceConnection` container ka URL, username, password Spring ko khud de deta hai, isliye `@DynamicPropertySource` se copy karne ki zaroorat nahi. Jaal doosri annotation hai: default mein `@DataJpaTest` tumhara datasource embedded database se badal deta hai, isliye bina `@AutoConfigureTestDatabase(replace = AutoConfigureTestDatabase.Replace.NONE)` ke Spring chup chaap H2 ko datasource bana sakta hai. Dhyaan do kya nahi hota: test Docker band hone par pass ho hi nahi sakta — `@Testcontainers` ke saath `@Container` tests se pehle Postgres container start karta hai, isliye Docker band ho to container startup hi fail ho jaata hai. Asli jaal chup-chaap wala hai: Docker chalu hai, container start hota hai, par assertions H2 par chalti hain, isliye start hua Postgres bina use hue pada rehta hai aur test Postgres ke baare mein kuch saabit nahi karta. `Replace.NONE` kehta hai: asli (container) datasource rakho, taaki start hua container hi sach mein query ho. Boot 4.2.0 mein import `org.springframework.boot.jdbc.test.autoconfigure.AutoConfigureTestDatabase` hai; Boot 3.x mein `org.springframework.boot.test.autoconfigure.jdbc.AutoConfigureTestDatabase`. Testcontainers 2.x (Boot 4) ne container class bhi `org.testcontainers.postgresql.PostgreSQLContainer` par bhej di, bina generic parameter ke; Boot 3.x / Testcontainers 1.x mein woh `org.testcontainers.containers.PostgreSQLContainer<?>` thi. Test `ddl-auto=create-drop` bhi test-only property ke roop mein set karta hai, kyunki non-embedded database par table khud nahi banti — is throwaway container par yeh surakshit hai, aur asli project mein Flyway migrations table banayengi. Yeh test slow hai, isliye har query par nahi, khaas queries aur migrations par chalao. Ise Docker chalu chahiye aur yeh is build mein chalaya nahi gaya; dikhaye types aur dependencies se yeh by-construction sahi hai.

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

`/admin` sirf `ROLE_ADMIN` ko khulta hai — woh rule upar `SecurityConfig` mein hai (chapter 25 poora JWT version banata hai; is chapter ka `DeskAuth` usi route ka minimal stand-in hai). `@WithMockUser(roles = "ADMIN")` bina login ke woh user bana deta hai. Teen cases lock karo: bina user `401`, `USER` role par `403`, `ADMIN` par `200`. Yeh codes sirf isliye aate hain kyunki `@Import(SecurityConfig.class)` asli chain ko slice mein load karta hai: bina import ke `@WebMvcTest` tumhari `@Configuration` chhod deta hai, Boot ki default security jawab deti hai, aur plain `USER` par bataya gaya `403` pakka nahi rehta — test tumhara rule nahi, default behaviour lock karega. Import ke saath bina user entry point par rukta hai (`401`), logged-in `USER` authenticated hai par authorised nahi (`403`), aur `ADMIN` nikal jaata hai (`200`).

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

Test jars `test` scope mein rehte hain, production jar mein nahi jaate. Boot 4.2.0 mein test starters technology ke hisaab se alag hain — `spring-boot-starter-webmvc-test`, `spring-boot-starter-data-jpa-test`, `spring-boot-starter-security-test` — aur `@ServiceConnection` ko `spring-boot-testcontainers` ke saath Testcontainers 2.x modules `testcontainers-postgresql` aur `testcontainers-junit-jupiter` chahiye. Boot 3.x ke barabar naam: ek `spring-boot-starter-test`, `org.springframework.security:spring-security-test`, wahi `spring-boot-testcontainers`, aur Testcontainers 1.x modules jinke naam sirf `postgresql` aur `junit-jupiter` the. Dono name sets ek pom mein mat milao. Versions `spring-boot-starter-parent` 4.2.0 ke BOM se aate hain, jo Testcontainers ko bhi manage karta hai, isliye snippet mein koi version pin nahi; woh parent na ho to jar versions guess karne ke bajay `dependencyManagement` mein `spring-boot-dependencies` aur `testcontainers-bom` BOMs import karo. Snippet app starters aur H2/Postgres drivers bhi dohraata hai taaki woh akele mein poora ho.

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

`@SpringBootTest` poora context kholta hai — saari beans, database, sab. Wiring aur poori flow ke liye rakho, har route ke liye nahi; `BootFee` neeche wahi poora rasta `main` se dikhata hai.

| | Unit | Web slice | JPA slice | Full context |
| --- | --- | --- | --- | --- |
| Kya hai | Ek class, mock saathi | Controller + filters | Repository + DB | Saari beans |
| Syntax | `@Mock`, `@InjectMocks` | `@WebMvcTest` | `@DataJpaTest` | `@SpringBootTest` |
| Kab use karo | Logic | Route, status, JSON | Query | Wiring, poora flow |
| Speed | Sabse tez | Beech | Beech | Sabse slow |
| Pitfall | Stub ko hi assert karna | Security config ka `@Import` bhoolna | Container start, par bina `Replace.NONE` ke H2 chup chaap datasource, Postgres unused | Har test par poora context |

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

Khud try karo, naye numbers. Ravi ki stored fee `55` hai. Ek test `findByName("Ravi")` ko `CardRow("Ravi", 55)` dene ke liye stub karta hai, `feeWithLateCharge("Ravi", 7)` bulata hai, aur `62` assert karta hai. Phir koi `FeeService` se `+ lateCharge` hata deta hai. Test kya batayega, aur kaun si line stub hai aur kaun si asli behaviour?

:::answer
Service ab 55 degi, assertEquals 62 maangta hai, isliye test fail hoga — bilkul wahi jo hona chahiye. Stub sirf `when(...)` wali line hai jo Ravi ki stored 55 deti hai; asli behaviour `FeeService` ke andar ka addition hai, aur assert 55 + 7 = 62 lock karta hai. Assert mock ki 55 ko check karta to addition hatane se kuch na badalta aur test green rehta jabki bug ship ho jaata.
:::

## Common mistakes

- Mock ko stub karke mock ko hi assert karna. Koi logic check nahi hoti; hamesha asli code ka result assert karo.
- `@WebMvcTest` mein security band — ya poori load — samajhna. Slice tumhari `@Configuration` chhod deta hai, isliye bina `@Import(SecurityConfig.class)` ke Boot ki default security jawab deti hai aur tumhara `403` rule kabhi test nahi hota; import ke saath bina user `401` hai, isliye jahan login chahiye wahan `@WithMockUser` lagao.
- Har test par `@SpringBootTest`. Route ke liye slice kaafi hai aur tez hai.
- H2 test ko Postgres ka saboot samajhna, ya `@AutoConfigureTestDatabase(replace = Replace.NONE)` bhool jaana jisse `@DataJpaTest` chup chaap H2 ko datasource bana de: `@Container` phir bhi Postgres start karta hai, par woh bina use hue pada rehta hai aur assertions H2 par chalti hain. Khaas query container par chalao, `Replace.NONE` aur `@ServiceConnection` ke saath.
- Poori JSON string compare karna. `jsonPath` se field check karo, order se test nahi tootega.
- Assert ke bina test. Woh hamesha pass dikhega.

## Summary

- **Unit.** `@Mock` data deta hai, `@InjectMocks` asli service; assert `45` par hai.
- **Slice.** `@WebMvcTest` web layer hai, database nahi; `@Import(SecurityConfig.class)` tumhare asli security rules usme load karta hai, aur `jsonPath` body check karta hai.
- **JPA.** `@DataJpaTest` repository aur rollback; Testcontainers asli Postgres sirf `@AutoConfigureTestDatabase(replace = Replace.NONE)` aur `@ServiceConnection` ke saath deta hai, warna `@Container` phir bhi Postgres start karta hai par H2 chup chaap datasource ban jaata hai aur container bina use hue pada rehta hai.
- **Security.** `@Import(SecurityConfig.class)` aur `@WithMockUser` se `401` (bina user), `403` (`USER`), aur `200` (`ADMIN`) teeno lock hote hain.
- **Full.** `BootFee` `200` aur `40`; poora context kam baar chalao.

Agla chapter 25 security aur JWT laata hai — wahi `/admin` wahan banta hai.

## Practice

1. Nayi student Sana ki stored fee `70` hai, late charge `8` hai. `feeWithLateCharge("Sana", 8)` kya dega, aur test mein stub aur assert kya honge?

:::answer
78. Stub: when repo.findByName("Sana") par CardRow("Sana", 70) do. Assert service ke result 78 par hai, mock par nahi. Addition tootegi toh test fail hoga.
:::

2. Do checks. (a) Student JSON `{"id":9,"name":"Sana","fee":70}` ke liye do `jsonPath` assertions likho; poori string compare kyun nahi? (b) Ek saathi ka `CardRepoPostgresTest` green hai aur Postgres container start hota dikh bhi raha hai, phir bhi Postgres-only query bug nikal jaata hai. Kaun si annotation shayad gayab hai, aur test phir bhi pass kyun hua? (Aur Docker band hone par woh pass kyun nahi hoga?)

:::answer
(a) jsonPath("$.name").value("Sana") aur jsonPath("$.fee").value(70). Poori string field order ya naye field se toot jaati hai, jabki behaviour wahi rehta hai; jsonPath sirf woh field lock karta hai jo matter karta hai. (b) `@AutoConfigureTestDatabase(replace = AutoConfigureTestDatabase.Replace.NONE)` shayad gayab hai, isliye `@DataJpaTest` ne datasource ko embedded H2 se badal diya. `@Container` ne phir bhi pehle Postgres start kiya — isiliye Docker band hota to class kisi test se pehle hi fail ho jaati — par use query kisi ne nahi kiya: assertions H2 par chali, test Postgres ka daava karke H2 ka behaviour saabit karta raha. `Replace.NONE` lagao (`@ServiceConnection` container ko jodta hai) taaki start hua container hi woh datasource ho jo sach mein query hota hai.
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
WebMvcTest sirf web layer load karta hai: controller, advice, filters, repository stub ke saath — aur tumhari security config sirf tab jab tum use `@Import` karo. SpringBootTest poora context kholta hai, database samet. Route ke liye slice, wiring ke liye poora context, aur woh bhi kam baar.
:::

:::qa
@DataJpaTest kab, Testcontainers kab?
---
DataJpaTest tez hai aur query ka basic behaviour H2 par check karta hai, har test rollback ke saath. Testcontainers asli Postgres chalata hai, isliye dialect wali query wahan pakdi jaati hai — par sirf `@AutoConfigureTestDatabase(replace = Replace.NONE)` ke saath, warna slice chup chaap embedded H2 ko datasource bana deta hai jabki `@Container` phir bhi Postgres start karke use bina use hue chhod deta hai — assertions H2 par chalti hain, aur Docker band ho to container startup hi fail ho jaata hai, isliye aisa test bina Docker ke pass ho hi nahi sakta; `@ServiceConnection` phir container ka URL aur credentials jod deta hai. Slow hai, isliye khaas queries par chalao.
:::

:::qa
@Mock aur @InjectMocks mein farq kya hai?
---
Mock nakli collaborator hai jiska jawab aap stub karte ho. InjectMocks asli class banata hai aur usme mocks ghusa deta hai. Isse logic asli chalti hai aur database jaise saathi nakli rehte hain.
:::

:::qa
Security test mein 401 aur 403 kaise lock karte ho?
---
Pehle asli config ko `@Import(SecurityConfig.class)` se slice mein lao — WebMvcTest tumhari `@Configuration` khud load nahi karta, isliye bina iske tum Boot ki default security test karte ho, apna rule nahi. Phir bina user request par 401, WithMockUser roles USER par 403, aur roles ADMIN par 200 assert karo.
:::
