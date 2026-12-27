---
title: DTOs and mapping
slug: dto-mapping
section: spring
description: Never expose JPA entities directly—use request and response DTOs with manual mapping or MapStruct to prevent over-posting, LazyInitializationException, field leaks, and API coupling.
tags: [dto, mapping, jackson]
template: concept
code: java
---

## Why it matters

Returning or accepting a `@Entity` directly in a `@RestController` creates four real production bugs:
1. **Over-posting (mass assignment):** An attacker can send extra JSON fields (`role`, `balance`, `id`) in a POST/PUT body and overwrite protected columns.
2. **Lazy-loading `LazyInitializationException`:** When `open-in-view=false`, Jackson calling a `LAZY` association getter outside the transaction crashes serialization (or fires N+1 queries if `open-in-view=true`).
3. **Leaking internal fields:** Database `id`, `passwordHash`, or audit columns leak onto the wire.
4. **API coupling:** Renaming or adding a database column breaks mobile and web clients immediately.

Interviewers expect you to explain those four risks, separate request/response DTOs, and know when to use manual mapping vs **MapStruct**. Here, `DtoGet` returns `200` and `DtoPost` returns `201` with `{"name":"Meera","fee":40}`.

## Definition

Think of a DTO like a restaurant menu card vs the kitchen's inventory sheet: the customer orders from the menu (request DTO) and receives a plated dish (response DTO), never the kitchen's raw ledger with supplier prices and shelf IDs (the JPA entity).

Formally, a **DTO (Data Transfer Object)** is a dedicated request or response contract (often a Java `record`) at the controller boundary, kept separate from the `@Entity` persistence model.

A tiny example: `GET /card` returns `{"name":"Meera","fee":40}` with no `id` because `CardView` has only `name` and `fee`.

## How it works

### Boot 4.2.0 pom.xml: manual mapping vs MapStruct

With `spring-boot-starter-parent` `4.2.0` (`spring-boot-starter-webmvc` replaces Boot 3's `spring-boot-starter-web`, using `jakarta.*`), small DTOs (2–5 fields) are cleanest with explicit manual mapping (`new CardView(row.getName(), row.getFee())`). For larger objects with 15+ fields or nested lists, add **MapStruct** (`org.mapstruct:mapstruct`), which generates type-safe, zero-reflection mapping code at compile time:

```xml
<dependency>
  <groupId>org.springframework.boot</groupId>
  <artifactId>spring-boot-starter-webmvc</artifactId>
</dependency>
<dependency>
  <groupId>org.mapstruct</groupId>
  <artifactId>mapstruct</artifactId>
  <version>1.6.3</version>
</dependency>
```

```java
@Mapper(componentModel = "spring")
public interface CardMapper {
    CardView toView(ViewRow row);
    FormRow toEntity(CardForm form);
}
```

### Request vs response DTOs

Even when `CardForm` (request) and `CardOut` (response) share the same fields today, keep them as separate `record` types. Tomorrow `CardForm` might accept a `couponCode` or `password` that `CardOut` must never echo back, and `CardOut` might include a computed `status` that callers cannot set on input.

| | `@Entity` | Manual DTO mapping | MapStruct `@Mapper` |
| --- | --- | --- | --- |
| What it is | Database row model | Hand-written `record` copy | Compile-time generated mapper |
| When to use | Service & repository only | Small DTOs (2–5 fields) | Large or nested DTOs |
| Runtime cost | Persistence proxy + lazy traps | Zero overhead | Zero reflection overhead |
| Common pitfall | Exposing directly in controller | Forgetting a field | Missing annotation processor setup |

`server.port=0` picks a random HTTP port, H2 runs in memory with `create-drop`, and `open-in-view=false` ensures entities stay strictly inside the service layer.

## Example

A GET returning `CardView` (`200`), then a POST accepting `CardForm` and returning `CardOut` (`201`) using manual mapping. Guess: `200` and JSON, then `201` and the same JSON.

```java DtoGet.java run
package dev.learn.library;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

record CardView(String name, int fee) {}

@Entity
class ViewRow {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String name;
    private int fee;
    public ViewRow() {}
    public ViewRow(String name, int fee) { this.name = name; this.fee = fee; }
    public String getName() { return name; }
    public int getFee() { return fee; }
}

interface ViewRepo extends JpaRepository<ViewRow, Long> {}

@Service
class ViewService {
    private final ViewRepo repo;
    public ViewService(ViewRepo repo) { this.repo = repo; }
    public CardView one() {
        ViewRow row = repo.save(new ViewRow("Meera", 40));
        return new CardView(row.getName(), row.getFee());
    }
}

@RestController
class ViewDesk {
    private final ViewService service;
    public ViewDesk(ViewService service) { this.service = service; }
    @GetMapping("/card")
    public CardView card() { return service.one(); }
}

@SpringBootApplication
public class DtoGet {
    public static void main(String[] args) throws Exception {
        // Return the view, not the row, so the id stays off the wire
        System.setProperty("server.port", "0");
        System.setProperty("spring.main.banner-mode", "off");
        System.setProperty("logging.level.root", "OFF");
        System.setProperty("spring.main.log-startup-info", "false");
        System.setProperty("spring.datasource.url", "jdbc:h2:mem:dto;DB_CLOSE_DELAY=-1");
        System.setProperty("spring.datasource.username", "sa");
        System.setProperty("spring.datasource.password", "");
        System.setProperty("spring.jpa.hibernate.ddl-auto", "create-drop");
        System.setProperty("spring.jpa.open-in-view", "false");
        try (var ctx = SpringApplication.run(DtoGet.class, args)) {
            String port = ctx.getEnvironment().getProperty("local.server.port");
            HttpResponse<String> res = HttpClient.newHttpClient().send(
                HttpRequest.newBuilder(URI.create("http://127.0.0.1:" + port + "/card")).build(),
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
{"name":"Meera","fee":40}
```

```java DtoPost.java run
package dev.learn.library;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

record CardForm(String name, int fee) {}
record CardOut(String name, int fee) {}

@Entity
class FormRow {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String name;
    private int fee;
    public FormRow() {}
    public FormRow(String name, int fee) { this.name = name; this.fee = fee; }
    public String getName() { return name; }
    public int getFee() { return fee; }
}

interface FormRepo extends JpaRepository<FormRow, Long> {}

@Service
class FormService {
    private final FormRepo repo;
    public FormService(FormRepo repo) { this.repo = repo; }
    public CardOut take(CardForm form) {
        FormRow row = repo.save(new FormRow(form.name(), form.fee()));
        return new CardOut(row.getName(), row.getFee());
    }
}

@RestController
class FormDesk {
    private final FormService service;
    public FormDesk(FormService service) { this.service = service; }
    @PostMapping("/cards")
    public ResponseEntity<CardOut> make(@RequestBody CardForm form) {
        return ResponseEntity.status(201).body(service.take(form));
    }
}

@SpringBootApplication
public class DtoPost {
    public static void main(String[] args) throws Exception {
        // Map the request record to a row, then return a response record
        System.setProperty("server.port", "0");
        System.setProperty("spring.main.banner-mode", "off");
        System.setProperty("logging.level.root", "OFF");
        System.setProperty("spring.main.log-startup-info", "false");
        System.setProperty("spring.datasource.url", "jdbc:h2:mem:form;DB_CLOSE_DELAY=-1");
        System.setProperty("spring.datasource.username", "sa");
        System.setProperty("spring.datasource.password", "");
        System.setProperty("spring.jpa.hibernate.ddl-auto", "create-drop");
        System.setProperty("spring.jpa.open-in-view", "false");
        try (var ctx = SpringApplication.run(DtoPost.class, args)) {
            String port = ctx.getEnvironment().getProperty("local.server.port");
            HttpRequest req = HttpRequest.newBuilder(URI.create("http://127.0.0.1:" + port + "/cards"))
                .header("Content-Type", "application/json")
                .POST(HttpRequest.BodyPublishers.ofString("{\"name\":\"Meera\",\"fee\":40}"))
                .build();
            HttpResponse<String> res = HttpClient.newHttpClient().send(req, HttpResponse.BodyHandlers.ofString());
            System.out.println(res.statusCode());
            System.out.println(res.body());
        }
    }
}
```

**Expected output**

```output
201
{"name":"Meera","fee":40}
```

Try it yourself. If `FormDesk.make` accepted `FormRow` directly instead of `CardForm`, what could a caller send in the JSON body?

:::answer
A caller could send {"id":99,"name":"Meera","fee":40} (or any internal field like role or balance) and bind it straight onto the JPA entity—that is the over-posting (mass assignment) vulnerability.
:::

## Common mistakes

- Returning a `@Entity` from a controller, which leaks internal fields (`id`, `passwordHash`) and triggers `LazyInitializationException` when `open-in-view=false`.
- Accepting a `@Entity` in `@RequestBody`, exposing the API to over-posting / mass assignment attacks.
- Reusing one DTO type for both request input and response output, coupling input validation to response fields.
- Coupling the database schema directly to the JSON contract so any column rename breaks API clients.
- Using reflection-heavy runtime mappers when manual `record` mapping or compile-time **MapStruct** is faster and type-safe.

## Summary

- **Never expose entities.** Exposing `@Entity` causes over-posting, `LazyInitializationException`, internal field leaks, and tight API coupling.
- **Separate DTOs.** Use distinct request (`CardForm`) and response (`CardView`, `CardOut`) Java `record` types at the controller boundary.
- **Manual vs MapStruct.** Use manual mapping for small 2–5 field DTOs and **MapStruct** (`@Mapper(componentModel = "spring")`) for large or nested objects.
- **Status codes.** `DtoGet` returns `200` and `DtoPost` returns `201` with `{"name":"Meera","fee":40}` and no `id`.
- **Layer boundary.** Keep `ViewRow` and `FormRow` strictly inside services and repositories with `open-in-view=false`.

The next chapter combines DTOs, pagination, `Location` headers, `PUT` vs `PATCH`, caching, and file upload into a full CRUD API.

## Practice

1. Suppose `ViewRow` has a `@ManyToOne(fetch = FetchType.LAZY) DeskRow desk;` field, `open-in-view=false`, and a controller returns `ViewRow` directly instead of `CardView`. What happens when Jackson serializes the response?

:::answer
Jackson invokes getDesk() outside the closed Hibernate session, throwing LazyInitializationException (and failing the HTTP response with 500). Mapping to CardView inside the service avoids touching lazy associations during JSON serialization.
:::

2. In `DtoPost`, if the client sends `{"name":"Asha","fee":60,"extra":"ignored"}`, what does `DtoPost` return (assuming Jackson's default unknown-property handling)?

:::answer
201 and {"name":"Asha","fee":60}. CardForm only has name and fee, so extra is never copied into FormRow or CardOut.
:::

## Interview Q&A

:::qa
Why should you never expose a JPA entity directly from a REST controller?
---
Four reasons: (1) over-posting—clients can inject protected fields like role or id via @RequestBody; (2) LazyInitializationException—Jackson triggers LAZY getters outside the transaction when open-in-view=false; (3) leaking internal fields like passwordHash or internal IDs; and (4) API coupling—renaming a DB column breaks clients.
:::

:::qa
When do you use manual mapping vs MapStruct?
---
Manual mapping (constructor or Java record factory) is explicit and best for small DTOs with 2–5 fields, as in DtoGet and DtoPost. MapStruct (@Mapper(componentModel = "spring")) is ideal for large or nested objects because it generates plain Java mapping code at compile time with zero reflection overhead.
:::

:::qa
Why separate request DTOs from response DTOs even if their fields match today?
---
Requests and responses evolve independently: a request DTO may later need validation annotations or write-only fields (like password or couponCode), while a response DTO may include server-generated fields (like id or createdAt). Keeping them separate prevents accidental data leaks.
:::

:::qa
How does MapStruct differ from runtime reflection mappers?
---
MapStruct runs as an annotation processor at compile time and generates plain getter/setter or constructor calls, catching missing or mismatched fields at build time with zero reflection cost.
:::

### Say this in the interview:

- "I never expose JPA entities at the controller boundary because it risks over-posting, `LazyInitializationException`, internal field leaks, and tight DB-to-API coupling."
- "I separate request and response DTOs as Java `record`s—using manual mapping for small DTOs and **MapStruct** for large or nested models with zero reflection overhead."
- "With `open-in-view=false`, all DTO mapping happens inside the service layer before Jackson serializes the JSON."
