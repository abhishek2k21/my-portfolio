---
title: DTOs and mapping
slug: dto-mapping
section: spring
description: A DTO is a small object you send across the API, not the database entity.
tags: [dto, mapping, jackson]
template: concept
code: java
---

## Why it matters

Think of a parcel label versus the warehouse shelf. The label shows only what the receiver needs; the shelf record holds cost price, supplier, and internal notes. You never ship the shelf record.

If you return a database entity directly from a controller, its internal `id`—and every future column you add—leaks into the caller's API contract. The caller only needs `name` and `fee`, not your internal database primary key. Without a separate DTO, your HTTP wire format and your database table shape stay tightly coupled.

Interviewers expect you to know request DTOs, response DTOs, manual field mapping, and MapStruct by name.

Where you'll see this in a real job: the UI screen displays a name and a fee, while the table `id` stays hidden on the server. Here, `DtoGet` returns `200` with `{"name":"Meera","fee":40}`, and `DtoPost` returns `201` with that same JSON—using two lines of manual mapping. MapStruct is named and shown below as the library option; the runnable code stays manual so you see every copied field.

## Definition

A DTO (Data Transfer Object) is a small object designed specifically to travel across your API boundary, separate from your database entity. While an `@Entity` class stays tied to a database table row and holds an `id`, the DTO keeps only the fields the API caller actually needs.

A tiny example: the GET response body is `{"name":"Meera","fee":40}`, with no `id` anywhere in the JSON because the DTO does not have one.

## How it works

### The response

`CardView` is a Java record whose components are declared in order: `name`, then `fee`. Jackson serializes the record into JSON text (and deserializes JSON back into a record) using that exact component order, so because there is no `id` component, no `id` appears in the JSON.

`ViewRow` is the database entity containing `id`, `name`, and `fee`. `ViewService.one()` saves the row and returns `new CardView(row.getName(), row.getFee())`, so the controller returns `CardView` rather than the entity. `DtoGet` then prints status `200` and that JSON body for `GET /card`.

If the controller had returned `ViewRow` directly, the JSON would expose `id` (such as `1`), which belongs to the database and could change whenever the table starts empty. Keeping `CardView` limited to `name` and `fee` keeps the API contract stable. The rule is absolute: never expose the entity directly. Three reasons interviewers accept: every new column (a password hash, an internal flag) would leak into the API automatically; LAZY relationships (chapter 19) can explode during JSON serialization outside a transaction with `LazyInitializationException` or endless nested JSON; and on the way in, binding JSON straight onto an entity lets a client set fields it should never touch, like `id` or a `role` flag (mass assignment). A DTO is the allow-list in both directions.

### The request

`CardForm` is the record parsed from the POST request body, and `CardOut` is the record sent back in the response—both hold `name` and `fee`, with no `id`. `FormService.take()` builds a `FormRow` entity from `CardForm`, saves it, and maps the saved row's getters back into a `CardOut`. All mapping in the runnable code is done by hand; MapStruct below is the named library alternative, not on this course classpath.

`DtoPost` sends `{"name":"Meera","fee":40}` with `Content-Type: application/json`, which tells Spring Boot to parse the request bytes as JSON into `CardForm`. It returns status `201` via `ResponseEntity.status(201)` along with the `CardOut` JSON body, never exposing the entity.

`server.port` is set to `0` for a random port, HTTP is enabled because this chapter tests real endpoints, H2 runs in memory with `create-drop`, and banners/logs are turned off so only the status and body print.

Even though `CardForm` and `CardOut` have identical fields right now, keeping them as two separate types matters: a request might later accept a `note` field that the response should not echo back, which becomes impossible if one record serves both roles. Note that `DtoGet` saves the row before building the view, so the database generates an `id`, but the printed output never touches or logs `row.getId()` because this contract only locks `name` and `fee`.

### Manual mapping, and MapStruct by name

The runnable code maps by hand: `new CardOut(row.getName(), row.getFee())`. Two fields, fully visible, nothing to configure. When a project has dozens of DTOs, the standard library is MapStruct: you declare a mapper interface and an annotation processor generates the copying code at compile time (no reflection at runtime, and unmapped fields can fail the build). The same two directions look like this (snippet only: MapStruct is not in the course pom, so this page does not run it):

```java
import org.mapstruct.Mapper;

@Mapper(componentModel = "spring")
interface CardMapper {
    CardOut toOut(FormRow row);

    FormRow toRow(CardForm form);
}
```

```xml
<dependency>
    <groupId>org.mapstruct</groupId>
    <artifactId>mapstruct</artifactId>
    <version>1.6.3</version>
</dependency>
<!-- plus the mapstruct-processor on the compiler plugin's annotationProcessorPaths -->
```

`componentModel = "spring"` makes the generated mapper a Spring bean you inject like any service. Field names must match (`name` to `name`), or you write `@Mapping(source = "...", target = "...")`. Interview line: manual for two fields, MapStruct when mapping code repeats across many DTOs, and either way the entity stays inside.

| | entity | DTO |
| --- | --- | --- |
| What it is | The row, with an id | The name and the fee on the wire |
| Syntax | `@Entity class ViewRow` | `record CardView(String name, int fee)` |
| When to use | save and find | The HTTP body |
| Speed or memory | The persistence object | A small record |
| Common pitfall | Returning it from the controller | Forgetting to copy a field |

Which one should you pick? Keep the entity inside your service and repository layers, and use DTOs at the controller boundary. Both `DtoGet` and `DtoPost` print `{"name":"Meera","fee":40}`, keeping the `id` out of the response.

The next chapter combines validation, controller advice, and a transactional method into a complete CRUD API (before adding security).

## Example

A GET that builds a view, then a POST that takes a form. Guess: `200` and the JSON, then `201` and the same JSON.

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

`DtoGet` saves a row and returns a view. A plain return has status `200`. The body has no id, because the record has no id. `DtoPost` turns the form into a row and sends `CardOut` with `201`. The header is JSON. The two bodies match: name, then fee.

Line by line, `DtoGet` starts the context, reads the port, and sends GET `/card`. The service saves Meera and `40`, then copies only the name and the fee. Jackson writes those two fields. `DtoPost` posts that same JSON, sets `Content-Type`, and prints status `201`. The entity id is absent from both prints.

Try it yourself. Why is the id missing from the body?

:::answer
CardView and CardOut have only name and fee. Jackson writes those components. The entity id stays inside the service. The controller does not return the entity, so 1 is not in the JSON.
:::

## Common mistakes

- Returning the entity from the controller. The id shows up in the body.
- Using one type for the request DTO and the entity. A later extra field would change the contract.
- Adding MapStruct for two fields, or mapping by hand across fifty DTOs. Manual here, MapStruct when it repeats; test the mapper either way.
- Forgetting `Content-Type: application/json` on the POST. Without the header, the record is not built.
- Setting `web-application-type` to `none`, which turns HTTP off.
- Locking the id into the JSON contract when the sample's contract is the name and the fee.

## Summary

- **View.** `CardView` has the name and the fee. The GET body has no id.
- **Status and form.** `DtoGet` is `200`; `DtoPost` is `201`, because the code set that status. The POST takes `CardForm` and returns `CardOut`, and the text matches.
- **Copy and MapStruct.** `name()` and `fee()` are copied onto the row by hand in the runnable code; when DTOs multiply, `@Mapper(componentModel = "spring")` generates the same copy at compile time. Named here, not run here.
- **Never expose.** Entity out leaks columns and LAZY graphs; entity in allows mass assignment. DTO is the allow-list.
- **Entity.** `ViewRow` and `FormRow` stay in the table. They do not go on the wire.

The next chapter is a student CRUD API: validation, advice, and one transaction, on H2.

## Practice

1. A client POSTs `{"name":"Ravi","fee":55}` to `DtoPost`. Trace the mapping: which object holds the data at each step, and what is the exact response?

:::answer
Jackson builds `CardForm("Ravi", 55)`. `FormService.take` copies it by hand into a `FormRow` entity and saves it; the database assigns an id that nobody prints. The saved row is mapped back into `CardOut("Ravi", 55)`, and the response is 201 with `{"name":"Ravi","fee":55}`. The entity never crosses the controller boundary.
:::

2. Next month `FormRow` gains a `passwordHash` column for login work (chapter 25). The controller still returns `CardOut`. Does the hash leak? What if the controller returned `FormRow` directly?

:::answer
With `CardOut`, no: the record has only `name` and `fee`, so Jackson cannot print a field that is not there. Returning `FormRow` directly would add `passwordHash` (and `id`) to the JSON automatically, because Jackson serializes every getter. That silent leak is why the entity is never exposed.
:::

## Interview Q&A

:::qa
Why are the entity and the DTO separate?
---
The entity is the table row with its id and internal columns; the DTO is the allow-list you send across the API. Returning the entity leaks every future column, risks LAZY serialization failures, and lets clients mass-assign fields like `id` on the way in.
:::

:::qa
Manual mapping or MapStruct?
---
Manual for a few fields: `new CardOut(row.getName(), row.getFee())` is visible and testable. MapStruct when mapping repeats across many DTOs: `@Mapper(componentModel = "spring")` generates the copy code at compile time, with no runtime reflection.
:::

:::qa
Why separate request and response DTOs?
---
They change for different reasons. A request may accept a `note` the response never echoes, and the response may add a server field the client must not send. One shared type makes both directions leak into each other.
:::

:::qa
Why is the POST status 201 and the GET status 200?
---
`DtoGet` returns the record normally, so 200. `DtoPost` sets `ResponseEntity.status(201)` because a resource was created; the body is the same JSON shape in both, because status and body are different facts.
:::

:::qa
When should the id be in the response?
---
When the caller needs it for the next GET and it is stable, as in the CRUD chapter (23) that follows. Even then it travels as a DTO field you chose, never because the entity was returned directly.
:::
