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

CRUD ek baar chal gaya, aapke laptop pe. Agli badlav us `201` ko tod sakti hai aur aap dekhoge nahi. Bina test ke result sirf us run pe hai, agle build pe nahi.

Interviewer JUnit, Mockito, `@WebMvcTest`, aur `@SpringBootTest` maangta hai. JUnit test method chalata hai aur result compare karta hai. Mockito ek khali object deta hai jiska jawab aap likhte ho.

Asli job mein fee `40` ek assert hai jo har build pe chalti hai. `StubFee` database ke bina `40` print karta hai. `BootFee` poora context kholta hai aur `200` phir `40` deta hai. Maven `FeeMathTest`, `FeeDeskTest`, aur `JpaLibraryTests` chalata hai. Slice test database nahi kholta. Poora test kholta hai.

## Definition

Test ek chhota program hai jo ek result lock karta hai. Fail ka matlab woh result nahi aaya. Aap expected value likhte ho, code actual value deta hai, aur dono alag hon to test fail hota hai.

Chhota example: stub `40` print karta hai. Poora context `200` aur `40` print karta hai. Dono `40` ek hi contract hai.

## How it works

### Char tools

JUnit method pe `@Test` lagata hai aur `assertEquals` expected ko actual se milata hai. `FeeMathTest` mock se `40` maangta hai. Agar stub `30` de, test fail. Yeh database nahi kholta.

Mockito `mock` ek khali object deta hai jiske methods aap set karte ho. `when(...).thenReturn(...)` agle call ka jawab hai. `StubFee` ek local `Price` mock karta hai aur `fee()` se `40` print karta hai. Asli repository nahi banti. Isliye yeh test tez hai aur H2 pe depend nahi karta. H2 woh chhota database hai jo memory mein chalta hai.

`@WebMvcTest(FeeDesk.class)` sirf web layer kholta hai. Web layer ka matlab controller aur HTTP mapping, poori application nahi. `FeeDeskTest` `MockMvc` se GET `/fee` karta hai. `MockMvc` server start kiye bina request bhejta hai. `@MockitoBean` `CardRepo` ki jagah stub lagata hai. Stub ka matlab asal object ki jagah woh jawab jo aapne likha. `status().isOk()` `200` hai. `content().string("40")` body hai. Database, JPA, aur security is slice mein nahi jaagte. Slice ka matlab test ka chhota hissa, poora context nahi. Isliye yeh test tab use karo jab sirf route aur body check karni ho.

`@SpringBootTest` poora context kholta hai. Context ka matlab saari beans jo Boot start karta hai. `JpaLibraryTests` `Fee` bean se `price()` `40` assert karta hai. Yeh tab use karo jab wiring, database, ya ek saath kai beans check karne hon. Har route pe poora context mat kholo. Woh dheema hai. `BootFee` wahi idea ek main mein dikhata hai: row save, GET `/fee`, print `200` aur `40`.

Maven `mvn test` in teen test classes ko chalata hai, chapter ke mains ke alawa. Mains isliye hain taaki page ka output dikhe. Tests isliye hain taaki build bina page ke fail ho sake.

```java FeeMathTest.java
package dev.learn.library;

import java.util.Optional;

import org.junit.jupiter.api.Test;
import org.mockito.Mockito;

import static org.junit.jupiter.api.Assertions.assertEquals;

public class FeeMathTest {

    @Test
    void stubbedFeeIsForty() {
        // A stub returns Meera's fee without a database
        CardRepo cards = Mockito.mock(CardRepo.class);
        Mockito.when(cards.findByName("Meera")).thenReturn(Optional.of(new CardRow("Meera", 40)));
        assertEquals(40, cards.findByName("Meera").orElseThrow().getFee());
    }
}
```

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
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.content;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@WebMvcTest(FeeDesk.class)
public class FeeDeskTest {

    @Autowired
    MockMvc mvc;

    @MockitoBean
    CardRepo cards;

    @Test
    void feeIsForty() throws Exception {
        // The slice checks status and body without booting the database
        when(cards.findByName("Meera")).thenReturn(Optional.of(new CardRow("Meera", 40)));
        mvc.perform(get("/fee")).andExpect(status().isOk()).andExpect(content().string("40"));
    }
}
```

| | JUnit | Mockito | Web slice | Full context |
| --- | --- | --- | --- | --- |
| Kya hai | Assert | Stub | Sirf controller | Saari beans |
| Syntax | `@Test` aur `assertEquals` | `mock` aur `when` | `@WebMvcTest` | `@SpringBootTest` |
| Kab use karo | Har check | Jab database na chahiye | Jab route aur body check karni ho | Jab wiring check karni ho |
| Speed ya memory | Method jitna | Koi server nahi | Web layer, H2 nahi | Poora Boot aur H2 |
| Common pitfall | Assert bhoolna | Stub set kiye bina call | Poori app is slice mein dhundna | Har test pe poora context |

Kaun sa chunoon? Ek number ke liye JUnit aur, jab collaborator na chahiye, Mockito. Route ke liye slice. Wiring ke liye poora context, kam baar. `StubFee` pehla rasta hai. `BootFee` aakhri. Beech ka slice Maven chalata hai aur body `40` lock karta hai.

Stderr pe Mockito ek agent warning likh sakta hai. Woh stdout nahi hai. Stdout woh text hai jo program `System.out` pe likhta hai. `StubFee` ki stdout sirf `40` hai. `BootFee` banner band karta hai, isliye `200` aur `40` ke alawa kuch nahi. Test ka naam method ka kaam bataye, jaise `feeIsForty`. Ek test mein do alag sawal mat daalo. Fee alag hai, status alag hai, lekin slice unhe ek request pe check karta hai kyunki woh ek hi HTTP call hai. Doosra sawal, jaise rollback, alag test maangta hai.

## Example

Pehle stub. Phir poora context. Guess: `40`, phir `200` aur `40`.

```java StubFee.java run
package dev.learn.library;

import org.mockito.Mockito;

public class StubFee {
    interface Price { int fee(); }
    public static void main(String[] args) {
        // A stub stands in for the desk and returns 40
        Price price = Mockito.mock(Price.class);
        Mockito.when(price.fee()).thenReturn(40);
        System.out.println(price.fee());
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

`StubFee` `Price` ka mock banata hai aur `fee()` ko `40` deta hai. Koi Spring, koi H2 nahi. `BootFee` row save karta hai, phir GET `/fee` usi naam se fee padhta hai. Status `200` hai kyunki method int return karti hai. Body `40` hai. Dono `40` ek hi contract hai, alag machines: ek stub, ek database.

Line by line, `StubFee` mock banata hai, `when` se jawab set karta hai, aur number print karta hai. `BootFee` properties set karta hai, row save karta hai, phir HTTP se `/fee` padhta hai. Pehli line status hai. Doosri line body hai.

Khud try karo. Slice test database kyun nahi kholta?

:::answer
@WebMvcTest sirf FeeDesk kholta hai. CardRepo @MockitoBean hai, asli repository nahi. findByName stub se Optional of CardRow("Meera", 40) deta hai. MockMvc body 40 aur status 200 check karta hai. H2 start nahi hoti.
:::

## Common mistakes

- Har test pe `@SpringBootTest`. Route ke liye slice kaafi hai, aur poora context dheema hai.
- Mock pe `when` bhoolna, phir default `0` ya null aa jaata hai.
- Slice mein asli `CardRepo` dhundna. Woh bean is test mein stub hai.
- Stderr ki agent warning ko output samajhna. Stdout sirf `40` hai.
- Assert ke bina test. Woh hamesha pass dikhega, kyunki kuch compare nahi hota.
- `@WebMvcTest` pe poori application ki beans maangna. Slice unhe nahi laati.

## Summary

- **Stub.** `StubFee` database ke bina `40` print karta hai.
- **JUnit.** `FeeMathTest` wahi `40` `assertEquals` se lock karta hai.
- **Slice.** `FeeDeskTest` status 200 aur body `40` check karta hai, H2 ke bina.
- **Full.** `BootFee` `200` aur `40` print karta hai. `JpaLibraryTests` wiring check karta hai.
- **Maven.** `mvn test` teeno test classes chalata hai. Warning stderr pe rehti hai.

Agla chapter batata hai kaun ho, aur token ke bina request `401` kyun hoti hai. Token woh text hai jo client wapas bhejta hai.

## Practice

1. `StubFee` kya print karta hai, aur database kahan hai?

:::answer
40. Price ek mock hai. when fee ko 40 deta hai. Spring start nahi hota aur H2 file nahi banti. Stdout sirf woh number hai. Agent warning stderr pe ho sakti hai, usse count nahi hota.
:::

2. `BootFee` aur slice test ka farq kya hai?

:::answer
BootFee poora context kholta hai, row save karta hai, aur GET /fee se 200 aur 40 deta hai. FeeDeskTest MockMvc se wahi body maangta hai, lekin CardRepo stub hai. Slice H2 nahi kholta. Dono contract 40 hai. Poora context tab jab wiring check karni ho.
:::

## Interview Q&A

:::qa
Mockito database se sasta kyun hai?
---
mock ek object hai jiska jawab aap likhte ho. StubFee Price.fee ko 40 deta hai aur print wahi hai. Koi connection, koi schema, koi port nahi. FeeMathTest CardRepo ko isi tarah stub karta hai aur assertEquals 40 maangta hai. Jab asli query check karni ho, tab H2 wala SpringBootTest use karo, har method pe nahi.
:::

:::qa
@WebMvcTest @SpringBootTest se alag kyun hai?
---
WebMvcTest sirf web layer hai. FeeDeskTest FeeDesk kholta hai aur CardRepo ko MockitoBean se badal deta hai. MockMvc status 200 aur body 40 check karta hai. SpringBootTest saari beans kholta hai, JpaLibraryTests ki tarah. BootFee wahi poora rasta ek main se dikhata hai: 200 phir 40. Route ke liye slice. Wiring ke liye poora context.
:::

:::qa
Maven in tests ko kaise chalata hai?
---
spring-library-jpa ka mvn test FeeMathTest, FeeDeskTest, aur JpaLibraryTests chalata hai. Page ke do mains alag compile hote hain aur stdout lock karte hain. Test fail ho to build fail. Isliye chapter ka daava sirf prose nahi hai. Stub 40 hai, slice body 40 hai, poora context 200 aur 40 hai.
:::

:::qa
Warning stdout kyun nahi bigadti?
---
Mockito JDK pe agent load karta hai aur warning stderr pe likhta hai. Runner stdout se compare karta hai. StubFee ki stdout 40 hai, warning ke bina. BootFee logging band karta hai, isliye uski stdout 200 aur 40 hai. Warning ko expected output mein mat likho. Woh line stable contract nahi hai.
:::

:::qa
Kab slice kam padta hai?
---
Jab check database, transaction, ya do beans ki wiring ho. FeeDeskTest repo ko stub karta hai, isliye save aur rollback nahi dikhte. Woh JpaLibraryTests aur BootFee ka kaam hai. Slice tab jhooth bol sakti hai jab controller theek ho aur query galat ho. Dono test rakho, har request pe poora context nahi.
:::
