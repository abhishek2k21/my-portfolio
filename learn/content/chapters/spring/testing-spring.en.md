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

Even if your CRUD API worked once on your laptop, the very next edit can quietly break that `201` response without you noticing. Without automated tests, your confidence only applies to that one manual run, not to future builds.

Interviewers expect you to know JUnit, Mockito, `@WebMvcTest`, and `@SpringBootTest`. JUnit runs test methods and asserts expected outcomes, while Mockito creates stub objects whose return values you control.

Where you'll see this in a real job: checking that the fee is `40` becomes an assertion that runs on every build. Here, `StubFee` prints `40` with no database at all, `BootFee` boots the full Spring context to return `200` and `40`, and Maven runs `FeeMathTest`, `FeeDeskTest` (a web slice without a database), and `JpaLibraryTests` (a full-context test).

## Definition

A test is a small program that locks in one expected behavior so a regression fails loudly. You specify the expected value, run the code under test, and fail the build whenever the actual value differs.

A tiny example: the mocked stub prints `40`, and the full Spring context prints `200` and `40`—both verifying the same `40` fee contract at different levels.

## How it works

### Four tools

JUnit marks test methods with `@Test` and uses `assertEquals` to compare the expected value against the actual result. `FeeMathTest` expects `40` from a mock repository; if the stub returns `30` instead, the test fails immediately without ever opening a database.

Mockito's `mock()` creates a lightweight stand-in object whose behavior you define using `when(...).thenReturn(...)`. `StubFee` mocks a local `Price` interface so `fee()` returns `40` without creating a real repository, making the test fast and completely independent of H2 (the in-memory database).

`@WebMvcTest(FeeDesk.class)` loads only the web layer—the controller and its HTTP mappings—rather than the entire application. `FeeDeskTest` uses `MockMvc` to send a `GET /fee` request without starting an HTTP server, and `@MockitoBean` swaps in a stub for `CardRepo` so `status().isOk()` checks `200` and `content().string("40")` checks the body. Because JPA, H2, and security never boot in this slice, use `@WebMvcTest` whenever you only need to verify routes and HTTP responses.

`@SpringBootTest` boots the full Spring application context (all beans wired together). `JpaLibraryTests` uses it to verify that the `Fee` bean's `price()` returns `40`. Save `@SpringBootTest` for checking bean wiring, database integration, or multiple layers together, because booting the full context for every route is slow. `BootFee` demonstrates the same full-context flow in a `main` method by saving a row, calling `GET /fee`, and printing `200` and `40`.

Running `mvn test` executes all three test classes alongside the chapter's `main` programs—the `main` classes let this page show runnable output, while the test classes let your build fail automatically when something breaks.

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
| What it is | An assertion | A stub | Only the controller | All the beans |
| Syntax | `@Test` and `assertEquals` | `mock` and `when` | `@WebMvcTest` | `@SpringBootTest` |
| When to use | Every check | When no database is needed | When the route and the body are the check | When wiring is the check |
| Speed or memory | The method itself | No server | The web layer, no H2 | All of Boot and H2 |
| Common pitfall | Forgetting the assertion | Calling before `when` | Looking for the whole app in the slice | A full context on every test |

Which one should you pick? JUnit for a number and, when the collaborator is not needed, Mockito. A slice for a route. The full context for wiring, and less often. `StubFee` is the first path. `BootFee` is the last. The slice in the middle is what Maven runs, and it locks the body `40`.

Mockito can write an agent warning on stderr. That is not stdout. Stdout is the text the program writes to `System.out`. The stdout of `StubFee` is only `40`. `BootFee` turns the banner off, so nothing appears besides `200` and `40`. Name the test after the job, as in `feeIsForty`. Do not put two separate questions in one test. The fee and the status are different facts, and the slice checks them on one request because they are one HTTP call. A second question, such as a rollback, needs its own test.

## Example

The stub first, then the full context. Guess: `40`, then `200` and `40`.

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

`StubFee` builds a mock of `Price` and sets `fee()` to `40`. There is no Spring and no H2. `BootFee` saves a row, then GET `/fee` reads the fee for that name. The status is `200` because the method returns an int. The body is `40`. Both `40` values are one contract on different machines: a stub, and a database.

Line by line, `StubFee` builds the mock, sets the answer with `when`, and prints the number. `BootFee` sets the properties, saves the row, and reads `/fee` over HTTP. The first line is the status. The second line is the body.

Try it yourself. Why does the slice test not open a database?

:::answer
@WebMvcTest opens only FeeDesk. CardRepo is a @MockitoBean, not a real repository. findByName returns Optional of CardRow("Meera", 40) from the stub. MockMvc checks body 40 and status 200. H2 does not start.
:::

## Common mistakes

- `@SpringBootTest` on every test. A slice is enough for a route, and the full context is slow.
- Forgetting `when` on a mock, then seeing the default `0` or null.
- Looking for a real `CardRepo` in the slice. That bean is a stub in this test.
- Treating the agent warning on stderr as the output. Stdout is only `40`.
- A test with no assertion. It will look green every time, because nothing is compared.
- Asking `@WebMvcTest` for the whole application's beans. The slice does not load them.

## Summary

- **Stub.** `StubFee` prints `40` without a database.
- **JUnit.** `FeeMathTest` locks that same `40` with `assertEquals`.
- **Slice.** `FeeDeskTest` checks status 200 and body `40`, without H2.
- **Full.** `BootFee` prints `200` and `40`. `JpaLibraryTests` checks the wiring.
- **Maven.** `mvn test` runs the three test classes. The warning stays on stderr.

The next chapter says who you are, and why a request without a token is `401`. A token is the text the client sends back.

## Practice

1. What does `StubFee` print, and where is the database?

:::answer
40. Price is a mock. when sets fee to 40. Spring does not start and no H2 file is created. Stdout is only that number. An agent warning can appear on stderr, and it does not count.
:::

2. What is the difference between `BootFee` and the slice test?

:::answer
BootFee opens the full context, saves a row, and GET /fee returns 200 and 40. FeeDeskTest asks MockMvc for that same body, but CardRepo is a stub. The slice does not open H2. Both contracts are 40. Use the full context when the check is wiring.
:::

## Interview Q&A

:::qa
Why is Mockito cheaper than a database?
---
A mock is an object whose answer you write. StubFee sets Price.fee to 40 and the print is that number. There is no connection, no schema, and no port. FeeMathTest stubs CardRepo the same way and assertEquals demands 40. When the real query is the check, use the H2 SpringBootTest, not on every method.
:::

:::qa
Why is @WebMvcTest different from @SpringBootTest?
---
WebMvcTest is only the web layer. FeeDeskTest opens FeeDesk and replaces CardRepo with a MockitoBean. MockMvc checks status 200 and body 40. SpringBootTest opens every bean, as JpaLibraryTests does. BootFee shows that full path from a main: 200 then 40. Use a slice for a route. Use the full context for wiring.
:::

:::qa
How does Maven run these tests?
---
mvn test in spring-library-jpa runs FeeMathTest, FeeDeskTest, and JpaLibraryTests. The two mains on the page are compiled separately and lock stdout. If a test fails, the build fails. The claim in this chapter is not only prose. The stub is 40, the slice body is 40, and the full context is 200 and 40.
:::

:::qa
Why does the warning not spoil stdout?
---
Mockito loads an agent on this JDK and writes the warning to stderr. The runner compares stdout. StubFee stdout is 40, without the warning. BootFee turns logging off, so its stdout is 200 and 40. Do not put the warning in the expected output. That line is not a stable contract.
:::

:::qa
When is a slice not enough?
---
When the check is the database, a transaction, or the wiring of two beans. FeeDeskTest stubs the repository, so a save and a rollback are not visible. That is the job of JpaLibraryTests and BootFee. A slice can look green when the controller is fine and the query is wrong. Keep both tests. Do not open the full context for every request.
:::
