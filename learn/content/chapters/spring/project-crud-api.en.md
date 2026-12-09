---
title: Project: CRUD API
slug: project-crud-api
section: spring
description: CRUD creates, reads, updates, and deletes one resource, and a bad input comes back in one error shape.
tags: [crud, h2, validation, advice]
template: concept
code: java
---

## Why it matters

Until now each idea lived in its own program. You need one API that creates a row, reads it, changes it, and removes it, rejects a blank name, answers a missing id with 404, and keeps two saves in one transaction. Without one place you see the rules apart, not together.

An interviewer asks for this stack: Spring Data, a DTO, validation, advice, one transactional method, and H2. Spring Data gives you the repository methods. A DTO is a small object you send across the API, not the database entity.

Where you'll see this in a real job: student Meera starts at fee `40`, the fee becomes `50`, and then the row is gone. Security is not in this chapter. The output is stable: id `1`, the name Meera, then missing, then `name`.

## Definition

CRUD is create, read, update, and delete. One API does all four on one resource. The resource here is one student row. A bad input comes back in one error shape, so the caller does not have to learn a new JSON for each mistake.

A tiny example: POST Meera returns `201` and the body `{"id":1,"name":"Meera","fee":40}`.

## How it works

### Four routes

`StudentForm` is the request. `@NotBlank` is on the name. That means the name string cannot be empty. `StudentView` is the response: `id`, `name`, `fee`. The entity `StudentRow` stays in the table. The service builds a row from the form and returns a view. The controller does not return the entity. A later column on the row does not enter the JSON until the view changes.

POST `/students` returns `201`. `201` means the resource was created. GET `/students/{id}` returns `200`. PUT on that same id changes the fee and still returns `200`, with `fee` `50`. DELETE returns `204` and no body. `204` means the work is done and no JSON is sent. The GET `/students/1` after that is `404`, because the row is gone. `404` means the id was not found.

`@PathVariable("id")` puts the name in quotes. Without the name, this compiler turns the request into `500`. `500` means an unexpected failure inside the server. The name is written here, so the number from the path reaches the method.

`server.port` is `0`. HTTP is on, so `web-application-type` is not `none`. The H2 URL is `jdbc:h2:mem:students`. `create-drop` builds tables for this process and drops them when the process stops. The first insert has id `1`, so GET `/students/1` is the row the POST created.

### Bad input

A blank name `{"name":"","fee":40}` stops on `@Valid`. `@Valid` means Spring checks the rules before the method runs. The method does not run. `StudentAdvice` catches `MethodArgumentNotValidException` and puts the first field-error name, `name`, in the JSON. The status is `400`. `400` means the client sent a bad body. Boot's default error JSON, the one with a timestamp, is not printed, because advice writes that exception itself.

`MissingStudent` is thrown when the id is not there. Advice returns `404` and `{"error":"missing"}`. After delete, that same id is missing. GET `9` would also be missing. This program asks for `1` after the delete.

### The transaction

`FeeRoll` is a separate process. A transaction here is a group of database writes that commit or roll back together. `FeeBook.both` saves Meera and Asha, then throws `IllegalStateException`. The call comes from `getBean`, so the proxy runs `@Transactional`. A proxy is the wrapper Spring puts around the bean. The count is `0`. This is the same rule as the previous chapter, now on student rows. There is no `this.both()` here. The call goes through the bean.

The two rows are one group. The throw removes the group. That is why the count is `0`, not `1`. If the call were `this.both()`, each save would commit its own small transaction and the count would stay `2`. This program does not repeat that mistake. It shows the call that works.

| | CRUD route | Advice | Transaction |
| --- | --- | --- | --- |
| What it is | Four methods on one resource | One error shape | Two saves in one unit |
| Syntax | POST, GET, PUT, DELETE | `@RestControllerAdvice` | `@Transactional` on `both` |
| When to use | The desk card | 400 and 404 | Two cards that must land together |
| Speed or memory | One row for one request | A small `ErrBody` | Rollback removes both rows |
| Common pitfall | Returning the entity | The default JSON with a timestamp | `this.both()`, which does not roll back |

Which one should you pick? Send a view from the route. Send an `error` field from advice. For two saves, call `@Transactional` on the bean. `CrudApi` prints status and body. `FeeRoll` prints only the count `0`. No SQL. No security. The next chapter locks these calls in tests.

## Example

The whole API first, then the rollback. Guess: `201`, the view, `200`, the view, `200`, fee 50, `204`, `404`, missing, `400`, name, then `0`.

```java CrudApi.java run
package dev.learn.library;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.RestControllerAdvice;

record StudentForm(@NotBlank String name, int fee) {}
record StudentView(Long id, String name, int fee) {}
record ErrBody(String error) {}

class MissingStudent extends RuntimeException {}

@Entity
class StudentRow {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String name;
    private int fee;
    public StudentRow() {}
    public StudentRow(String name, int fee) { this.name = name; this.fee = fee; }
    public Long getId() { return id; }
    public String getName() { return name; }
    public int getFee() { return fee; }
    public void setName(String name) { this.name = name; }
    public void setFee(int fee) { this.fee = fee; }
}

interface StudentRepo extends JpaRepository<StudentRow, Long> {}

@Service
class StudentService {
    private final StudentRepo repo;
    public StudentService(StudentRepo repo) { this.repo = repo; }
    public StudentView create(StudentForm form) {
        StudentRow row = repo.save(new StudentRow(form.name(), form.fee()));
        return view(row);
    }
    public StudentView one(Long id) {
        return view(repo.findById(id).orElseThrow(MissingStudent::new));
    }
    public StudentView replace(Long id, StudentForm form) {
        StudentRow row = repo.findById(id).orElseThrow(MissingStudent::new);
        row.setName(form.name());
        row.setFee(form.fee());
        return view(repo.save(row));
    }
    public void remove(Long id) {
        if (!repo.existsById(id)) throw new MissingStudent();
        repo.deleteById(id);
    }
    private StudentView view(StudentRow row) {
        return new StudentView(row.getId(), row.getName(), row.getFee());
    }
}

@RestController
class StudentDesk {
    private final StudentService service;
    public StudentDesk(StudentService service) { this.service = service; }
    @PostMapping("/students")
    public ResponseEntity<StudentView> create(@Valid @RequestBody StudentForm form) {
        return ResponseEntity.status(201).body(service.create(form));
    }
    @GetMapping("/students/{id}")
    public StudentView one(@PathVariable("id") Long id) { return service.one(id); }
    @PutMapping("/students/{id}")
    public StudentView replace(@PathVariable("id") Long id, @Valid @RequestBody StudentForm form) {
        return service.replace(id, form);
    }
    @DeleteMapping("/students/{id}")
    public ResponseEntity<Void> remove(@PathVariable("id") Long id) {
        service.remove(id);
        return ResponseEntity.status(204).build();
    }
}

@RestControllerAdvice
class StudentAdvice {
    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<ErrBody> bad(MethodArgumentNotValidException ex) {
        String field = ex.getBindingResult().getFieldErrors().get(0).getField();
        return ResponseEntity.status(400).body(new ErrBody(field));
    }
    @ExceptionHandler(MissingStudent.class)
    public ResponseEntity<ErrBody> missing() {
        return ResponseEntity.status(404).body(new ErrBody("missing"));
    }
}

@SpringBootApplication
public class CrudApi {
    public static void main(String[] args) throws Exception {
        // CRUD on H2: create, read, replace, delete, then the two errors
        System.setProperty("server.port", "0");
        System.setProperty("spring.main.banner-mode", "off");
        System.setProperty("logging.level.root", "OFF");
        System.setProperty("spring.main.log-startup-info", "false");
        System.setProperty("spring.datasource.url", "jdbc:h2:mem:students;DB_CLOSE_DELAY=-1");
        System.setProperty("spring.datasource.username", "sa");
        System.setProperty("spring.datasource.password", "");
        System.setProperty("spring.jpa.hibernate.ddl-auto", "create-drop");
        System.setProperty("spring.jpa.open-in-view", "false");
        try (var ctx = SpringApplication.run(CrudApi.class, args)) {
            String port = ctx.getEnvironment().getProperty("local.server.port");
            HttpClient http = HttpClient.newHttpClient();
            show(http, send(http, port, "POST", "/students", "{\"name\":\"Meera\",\"fee\":40}"));
            show(http, send(http, port, "GET", "/students/1", null));
            show(http, send(http, port, "PUT", "/students/1", "{\"name\":\"Meera\",\"fee\":50}"));
            HttpResponse<String> deleted = send(http, port, "DELETE", "/students/1", null);
            System.out.println(deleted.statusCode());
            show(http, send(http, port, "GET", "/students/1", null));
            show(http, send(http, port, "POST", "/students", "{\"name\":\"\",\"fee\":40}"));
        }
    }
    static HttpResponse<String> send(HttpClient http, String port, String method, String path, String json) throws Exception {
        HttpRequest.Builder b = HttpRequest.newBuilder(URI.create("http://127.0.0.1:" + port + path));
        if (json == null) b.method(method, HttpRequest.BodyPublishers.noBody());
        else b.header("Content-Type", "application/json").method(method, HttpRequest.BodyPublishers.ofString(json));
        return http.send(b.build(), HttpResponse.BodyHandlers.ofString());
    }
    static void show(HttpClient http, HttpResponse<String> res) {
        System.out.println(res.statusCode());
        System.out.println(res.body());
    }
}
```

**Expected output**

```output
201
{"id":1,"name":"Meera","fee":40}
200
{"id":1,"name":"Meera","fee":40}
200
{"id":1,"name":"Meera","fee":50}
204
404
{"error":"missing"}
400
{"error":"name"}
```

```java FeeRoll.java run
package dev.learn.library;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Entity
class FeeRow {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String name;
    private int fee;
    public FeeRow() {}
    public FeeRow(String name, int fee) { this.name = name; this.fee = fee; }
}

interface FeeRepo extends JpaRepository<FeeRow, Long> {}

@Service
class FeeBook {
    private final FeeRepo repo;
    public FeeBook(FeeRepo repo) { this.repo = repo; }
    @Transactional
    public void both() {
        repo.save(new FeeRow("Meera", 40));
        repo.save(new FeeRow("Asha", 30));
        throw new IllegalStateException("short");
    }
}

@SpringBootApplication
public class FeeRoll {
    public static void main(String[] args) {
        // Two cards and a short payment roll back together
        System.setProperty("spring.main.banner-mode", "off");
        System.setProperty("logging.level.root", "OFF");
        System.setProperty("spring.main.log-startup-info", "false");
        System.setProperty("spring.main.web-application-type", "none");
        System.setProperty("spring.datasource.url", "jdbc:h2:mem:fees;DB_CLOSE_DELAY=-1");
        System.setProperty("spring.datasource.username", "sa");
        System.setProperty("spring.datasource.password", "");
        System.setProperty("spring.jpa.hibernate.ddl-auto", "create-drop");
        System.setProperty("spring.jpa.open-in-view", "false");
        try (var ctx = SpringApplication.run(FeeRoll.class, args)) {
            try {
                ctx.getBean(FeeBook.class).both();
            } catch (IllegalStateException ex) {
                // rollback finished before this catch
            }
            System.out.println(ctx.getBean(FeeRepo.class).count());
        }
    }
}
```

**Expected output**

```output
0
```

POST builds the view, id `1`. GET brings that view back at `200`. PUT sets the fee to `50` and the id stays. DELETE is `204` with an empty body, so the next printed line is `404` from the following GET. That GET is missing. A blank name is `400` and the error field is `name`. `FeeRoll` writes two rows and the throw removes both. The count is `0`. The two programs use separate H2 memory. A delete in one does not change the count in the other.

Line by line, `CrudApi` posts, then GETs that id, then changes the fee with PUT, then DELETEs, then GETs that id, then posts a blank name. `FeeRoll` is a separate context. `both` throws after two saves, and the proxy rolls the group back.

Try it yourself. Why is GET `1` a `404` after DELETE?

:::answer
remove deletes the row. If existsById is false, MissingStudent is thrown before the delete. After the delete the row is gone. one then throws MissingStudent. Advice returns 404 and error missing. Id 1 is not created again, because this program has no later POST.
:::

## Common mistakes

- `@PathVariable` without the name. The compiler fails that request, and the status can become `500`.
- Returning the entity. The id and later columns leave the service.
- Skipping advice, so the JSON with a timestamp comes back.
- Treating the empty `204` body as JSON. That status has no body.
- Calling the transaction through `this.both()`. The count does not stay `0`, because the proxy does not run.
- Putting `create-drop` on a shared database. This chapter uses memory H2, not a shared database.

## Summary

- **Create.** POST Meera is `201`. The body is id `1`, name Meera, fee `40`.
- **Replace.** PUT sets the fee to `50`. The id stays `1`.
- **Delete.** After `204`, GET is `404` and `missing`.
- **Blank.** A blank name is `400` and the error is `name`.
- **Rollback.** `FeeRoll` leaves a count of `0` after two saves and a throw.

The next chapter checks these routes with JUnit, Mockito, and a web slice.

## Practice

1. Which call in `CrudApi` produces fee `50`?

:::answer
PUT /students/1 with body {"name":"Meera","fee":50}. replace changes the row fee and saves the same id. The status is 200. The GET before that shows fee 40. Delete removes the row after that.
:::

2. Why is the `FeeRoll` count `0` when two saves were written?

:::answer
both has @Transactional and the call comes from getBean. IllegalStateException is a runtime exception, so the proxy rolls the group back. Meera and Asha are both removed. The count is 0. SQL is not printed.
:::

## Interview Q&A

:::qa
Why are the DTO and the entity separate in this API?
---
StudentForm and StudentView are the wire. A DTO is a small object you send across the API, not the entity. StudentRow is the table. The service builds the view, and the controller does not return the row. The CrudApi body is id, name, and fee, because those are the view components. An extra column on the row does not change the JSON until the view changes. That is why the form and the row are two types.
:::

:::qa
Why do the 400 and 404 bodies look alike?
---
Both are an ErrBody, a field named error. A blank name uses the field name, so the JSON is {"error":"name"}. A missing id makes advice write missing. The status differs: 400 and 404. Boot's timestamp JSON does not appear, because MethodArgumentNotValidException and MissingStudent are both handled. The test locks those two lines.
:::

:::qa
Why is id 1 the same on every run?
---
H2 memory starts empty, and IDENTITY gives the first insert 1. IDENTITY means the database picks the next number. CrudApi does one POST, then GET and PUT use that id. A second POST would be id 2. After delete, 1 is gone. FeeRoll has its own memory database. Its count is 0, and its id is not in that print.
:::

:::qa
Why is there no body on 204?
---
ResponseEntity.status(204).build() has an empty body. The program prints only the status, not a println of the body. The next line is 404, the GET after delete. There is no blank line in between. 204 means the resource was removed, and no JSON is sent.
:::

:::qa
What does the transactional method do in this program?
---
FeeBook.both saves two rows and then throws. A transaction is that group of writes. The call goes through the bean, so the rollback runs and the count is 0. The CrudApi routes do not call this method. It is a separate process so the HTTP output and the count stay apart. Self-invocation is not shown here. That was the previous chapter.
:::
