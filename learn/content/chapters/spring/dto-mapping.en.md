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

Return the entity and the id, plus any later column, becomes part of the caller's contract. The caller needs the name and the fee. The database number is not their business. Without a separate object you keep the wire shape and the table shape as one type.

An interviewer asks for a request DTO, a response DTO, and a mapping written by hand. Mapping means you copy fields from one object into another.

Where you'll see this in a real job: the screen shows a name and a fee. The table id is not that screen's contract. `DtoGet` returns `200` and `{"name":"Meera","fee":40}`. `DtoPost` returns `201` and that same text. There is no mapping library. Two lines are enough.

## Definition

A DTO is a small object you send across the API, not the database entity. An entity is the Java class that stays tied to a table row, and it has an id. The DTO keeps only the fields the caller needs.

A tiny example: the GET body is `{"name":"Meera","fee":40}`. The id is not in that text, because the DTO has no id.

## How it works

### The response

`CardView` is a record. A record is a small type whose components are written in order. Here the components are `name`, then `fee`. Jackson is the library that writes the record as JSON text and builds the record back from that text. Jackson writes the components in order. There is no id component, so the JSON has no id.

`ViewRow` is the entity. It has `id`, `name`, and `fee`. `ViewService.one` saves the row and returns `new CardView(row.getName(), row.getFee())`. The controller returns `CardView`, not the entity. `DtoGet` prints status `200` and that JSON body for GET `/card`.

If the controller returned `ViewRow`, the body would include the id, such as `1`. This chapter does not want that contract. The id belongs to the database. The next request can see a different number when the table starts empty. The name and the fee stay stable. The view keeps those two fields.

### The request

`CardForm` is the record built from the POST body. `CardOut` is the record that goes back. Both have `name` and `fee`, and neither has an id. `FormService.take` builds a `FormRow` from the form, saves it, and returns a `CardOut`. The copy is by hand: `form.name()`, `form.fee()`, then the getters on the row. No mapper library is on the classpath. Add a library when its tests run in this project. This chapter does not add one.

`DtoPost` sends `{"name":"Meera","fee":40}` with `Content-Type: application/json`. Content-Type tells Boot what shape the body text has. Without that header, Boot does not treat the bytes as JSON, and it does not build the record. The status is `201` because the code uses `ResponseEntity.status(201)`. `ResponseEntity` sends a status and a body together. The body is the same JSON. The entity did not leave.

`server.port` is `0`, a random port. `web-application-type` is not set to `none`, because this chapter needs HTTP. H2 is memory. `create-drop` is on, so the tables exist for this process. The banner and the log are off, so nothing hides beside the status and the body.

`CardForm` and `CardOut` have the same fields, and they are still two types. A request can later take a `note` that the response does not show. One record for both jobs stops being able to differ. Returning the entity instead of copying looks shorter, and the id joins the contract. `DtoGet` saves the row before it builds the view, so the table has an id. The print does not touch that id. Do not log `row.getId()`. The first run may show `1`, and a later shape may not. This chapter does not lock that number. The lock is the name and the fee.

| | entity | DTO |
| --- | --- | --- |
| What it is | The row, with an id | The name and the fee on the wire |
| Syntax | `@Entity class ViewRow` | `record CardView(String name, int fee)` |
| When to use | save and find | The HTTP body |
| Speed or memory | The persistence object | A small record |
| Common pitfall | Returning it from the controller | Forgetting to copy a field |

Which one should you pick? The entity inside the service. The DTO at the edge of the controller. `DtoGet` and `DtoPost` both print `{"name":"Meera","fee":40}`. The id is not on those lines.

The next chapter joins these pieces into a CRUD API: validation, advice, and one transactional method. Security is not in that chapter. Validation means a bad input stops before the method runs. Advice means one class turns an exception into a status and a JSON body.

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
- Adding a mapper library without a test. The copy here is two lines, and you can see it.
- Forgetting `Content-Type: application/json` on the POST. Without the header, the record is not built.
- Setting `web-application-type` to `none`, which turns HTTP off.
- Locking the id into the JSON contract when the sample's contract is the name and the fee.

## Summary

- **View.** `CardView` has the name and the fee. The GET body has no id.
- **Status.** `DtoGet` is `200`. `DtoPost` is `201`, because the code set that status.
- **Form.** The POST takes `CardForm` and returns `CardOut`. The text matches.
- **Copy.** `name()` and `fee()` are copied onto the row by hand. There is no library.
- **Entity.** `ViewRow` and `FormRow` stay in the table. They do not go on the wire.

The next chapter is a student CRUD API: validation, advice, and one transaction, on H2.

## Practice

1. What does `DtoGet` print?

:::answer
200 and then {"name":"Meera","fee":40}. The service saves the row and returns CardView. Jackson writes the name and then the fee. The id is not on the record, so it is not in the body.
:::

2. Why does `DtoPost` not return the entity?

:::answer
FormService builds a CardOut, not a FormRow, for the caller. ResponseEntity sends that record with 201. The caller does not need the entity id. The body is the same JSON the GET showed, and the status is different.
:::

## Interview Q&A

:::qa
Why are the entity and the DTO separate?
---
The entity is the table row, with an id. A DTO is a small object you send across the API, not the entity. DtoGet saves a ViewRow and returns a CardView. The body is {"name":"Meera","fee":40}, with no id. If the entity left, the id would become the contract. A later column would change the caller too. Keep the entity inside the service. Let the controller return the DTO.
:::

:::qa
Why is there no mapping library?
---
The copy is two calls: getName and getFee, or form.name and form.fee. DtoPost does that. Add a library when its tests run in this project. This chapter does not add one. A hand copy is visible, so a forgotten field is visible. CardOut has no id, so the copy cannot accidentally include one.
:::

:::qa
Why is the POST status 201 and the GET status 200?
---
DtoGet returns the record in the ordinary way, so the status is 200. DtoPost sets ResponseEntity.status(201), because a resource was created. The body is the same JSON in both. Status and body are different facts. The status is 201 because the code set it, not because the body is JSON.
:::

:::qa
Why does the content type matter?
---
DtoPost sends application/json. Boot uses that header to build a CardForm with Jackson. Without the header, the body does not become a record, and the 201 JSON does not come back. A GET does not need this header, because the server is writing. On a POST the client has to say that the bytes are JSON.
:::

:::qa
When should the id be in the response?
---
When the caller needs that number for the next GET, and the number is stable. This chapter's contract is the name and the fee, so the id is not on the record. The next capstone can include an id, because that API gets a row by id. Here DtoGet and DtoPost both hide the id. The entity still has an id, because the table needs a number.
:::
