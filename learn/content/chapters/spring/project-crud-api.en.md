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

Think of a library register. Adding a card, showing only a few names per page, changing one name, and removing an old card — that is CRUD. Without these routes every client would talk to the database directly, which is not safe.

Interviewers ask for this exact stack: Spring Data, DTOs, validation, advice, pagination, and correct status codes. A DTO is the small object that crosses the API, not the entity. Three details come up often: a `Location` header with `201`, `Pageable` on the list, and PUT versus PATCH.

In a real job Meera, Asha, and Ravi are created, the list comes back sorted by fee, Meera's fee changes, then her row is deleted. Security arrives in chapter 25, not here.

## Definition

CRUD is create, read, update, and delete — four operations on one resource. Here the resource is a student row. Bad input returns in one error shape, so the caller does not learn a new JSON for every mistake.

Small example: POST Meera returns `201`, body `{"id":1,"name":"Meera","fee":40}`, and a `Location: /students/1` header giving the new row's address.

## How it works

### Routes, Location, and the list

`StudentForm` is the request, with `@NotBlank` on the name. `StudentView` is the response. The entity `StudentRow` stays in the table; the controller never returns it, so an extra table column never reaches JSON until the view changes.

POST `/students` uses `ResponseEntity.created(location)`, giving `201` and `Location: /students/1`. `201` means the resource was created; `Location` says where to read it. A bare `201` without `Location` is half an answer.

The list is GET `/students?page=0&size=2&sort=fee,desc`. The controller takes a `Pageable` — page number, size, and sort together. The service calls `repo.findAll(pageable)` and gets a `Page<StudentView>`. The controller converts it to a `PageView`: `content` (this page's rows), `page`, `size`, `totalElements`, `totalPages`. With three students, size `2`, fee descending, the first page is Ravi `60`, then Meera `40`; `totalElements` is `3` and `totalPages` is `2`. Without pagination a list sends thousands of rows at once — slow and costly. The sort field is the entity field name, like `fee,desc` or `name,asc`.

`@PathVariable("id")` writes the name in quotes. You may omit the name only when the code is compiled with the `-parameters` flag (Spring Boot's parent pom sets it), so parameter names stay in the bytecode. Without the name and without `-parameters`, Spring cannot know the name and the request fails with `500`. Writing the name is safest — it does not depend on a compiler setting.

### PUT versus PATCH

PUT is full replacement: the body carries the whole `StudentForm`, and both name and fee are set. Forget the fee in a PUT and `int fee` becomes `0` — silent data loss. PATCH is a partial update: only the fields sent in `StudentPatch` change. Sending `{"fee":55}` keeps the name Meera and sets fee `55`, because `name` is null and the code skips nulls. That is why patch fields are `Integer` and `String`, not `int` — null means "do not change".

DELETE returns `204` with no body. After that GET `/students/1` is `404`. A blank name stops at `@Valid`; the method never runs. `StudentAdvice` returns the first field error name, `name`, with status `400`. A missing id gives `404` and `{"error":"missing"}`. Boot's timestamped default error JSON never appears, because the advice writes both exceptions itself.

### Transaction

`FeeRoll` is a separate process. `FeeBook.both` saves Meera and Asha, then throws. The call comes through `getBean`, so the proxy runs `@Transactional` and both rows roll back; the count is `0`. Calling `this.both()` would bypass the proxy — the self-invocation trap, which returns in chapter 26 for cache and async.

`server.port=0`, H2 is in memory, and `create-drop` builds tables only for this process. The first insert gets id `1`.

| | Create | List | PUT | PATCH |
| --- | --- | --- | --- | --- |
| What it is | New row | One page of rows | Full replacement | Partial update |
| Syntax | POST + `Location` | `Pageable`, `sort=fee,desc` | Whole form | Only changed field |
| When to use | New student | Large list | All fields new | One field changes |
| Pitfall | Forgetting `Location` | All rows, no page | Forgotten fee becomes `0` | `int` field, no null |

Which do I pick? `201` + `Location` on create. Lists always paginated and sorted. PUT for a whole form, PATCH for one field.

## Example

First the whole API, then the rollback. Guess: three `201`s, one sorted page, PUT `50`, PATCH `55`, `204`, `404`, `400`, then `0`.

```java CrudApi.java run
package dev.learn.library;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import java.net.URI;
import java.util.List;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.RestControllerAdvice;

record StudentForm(@NotBlank String name, int fee) {}
record StudentView(Long id, String name, int fee) {}
record ErrBody(String error) {}
record StudentPatch(String name, Integer fee) {}
record PageView(List<StudentView> content, int page, int size, long totalElements, int totalPages) {}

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
    public Page<StudentView> list(Pageable pageable) {
        return repo.findAll(pageable).map(this::view);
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
    public StudentView patch(Long id, StudentPatch patch) {
        StudentRow row = repo.findById(id).orElseThrow(MissingStudent::new);
        if (patch.name() != null && !patch.name().isBlank()) row.setName(patch.name());
        if (patch.fee() != null) row.setFee(patch.fee());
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
        StudentView created = service.create(form);
        URI location = URI.create("/students/" + created.id());
        return ResponseEntity.created(location).body(created);
    }
    @GetMapping("/students")
    public PageView list(Pageable pageable) {
        Page<StudentView> page = service.list(pageable);
        return new PageView(page.getContent(), page.getNumber(), page.getSize(),
                page.getTotalElements(), page.getTotalPages());
    }
    @GetMapping("/students/{id}")
    public StudentView one(@PathVariable("id") Long id) { return service.one(id); }
    @PutMapping("/students/{id}")
    public StudentView replace(@PathVariable("id") Long id, @Valid @RequestBody StudentForm form) {
        return service.replace(id, form);
    }
    @PatchMapping("/students/{id}")
    public StudentView patch(@PathVariable("id") Long id, @RequestBody StudentPatch patch) {
        return service.patch(id, patch);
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
            HttpResponse<String> created = send(http, port, "POST", "/students", "{\"name\":\"Meera\",\"fee\":40}");
            show(http, created);
            System.out.println("Location: " + created.headers().firstValue("Location").orElse("none"));
            show(http, send(http, port, "POST", "/students", "{\"name\":\"Asha\",\"fee\":30}"));
            show(http, send(http, port, "POST", "/students", "{\"name\":\"Ravi\",\"fee\":60}"));
            show(http, send(http, port, "GET", "/students?page=0&size=2&sort=fee,desc", null));
            show(http, send(http, port, "GET", "/students/1", null));
            show(http, send(http, port, "PUT", "/students/1", "{\"name\":\"Meera\",\"fee\":50}"));
            show(http, send(http, port, "PATCH", "/students/1", "{\"fee\":55}"));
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
Location: /students/1
201
{"id":2,"name":"Asha","fee":30}
201
{"id":3,"name":"Ravi","fee":60}
200
{"content":[{"id":3,"name":"Ravi","fee":60},{"id":1,"name":"Meera","fee":40}],"page":0,"size":2,"totalElements":3,"totalPages":2}
200
{"id":1,"name":"Meera","fee":40}
200
{"id":1,"name":"Meera","fee":50}
200
{"id":1,"name":"Meera","fee":55}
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

Line by line: three POSTs create ids `1`, `2`, `3`. The list, page `0`, size `2`, fee descending, gives Ravi and Meera; Asha is on page two. PUT sets fee `50`, PATCH sets only fee `55`, the name stays. After DELETE, GET is `404`; a blank name is `400`. `FeeRoll` saves twice, throws, and counts `0`.

Try it yourself. Who is on page `1`?

:::answer
Asha, fee 30. Sorting by fee descending gives Ravi 60, Meera 40, Asha 30. Size is 2, so page 0 holds the first two and page 1 holds Asha alone. totalElements 3 and totalPages 2 stay the same.
:::

## Common mistakes

- `201` without a `Location` header. The caller never learns the new row's address.
- A list without pagination. Thousands of rows go out in one response.
- Forgetting a field in PUT. `int fee` silently becomes `0`; use PATCH for one field.
- `@PathVariable` with no name and no `-parameters` compile flag. The request fails with `500`.
- Returning the entity as the response. Extra table columns leak out.
- Calling the transaction with `this.both()`. The proxy never runs, so no rollback.

## Summary

- **Create.** POST returns `201`, the body, and `Location: /students/1`.
- **List.** `Pageable` takes page, size, sort; the reply carries `content` and totals.
- **PUT/PATCH.** PUT replaces the whole form; PATCH changes only the sent field.
- **Errors.** Blank name `400` `name`, missing id `404` `missing`, delete `204`.
- **Rollback.** `FeeRoll` counts `0`.

Next, chapter 24 locks these routes in tests. Chapter 25 adds security.

## Practice

1. New students: Sana fee `70`, Kabir fee `20`, Isha fee `50`. What does GET `/students?page=0&size=1&sort=fee,asc` return?

:::answer
Content holds only Kabir, fee 20, because sorting is fee ascending and size is 1. page 0, size 1, totalElements 3, totalPages 3. Sana is on the last page.
:::

2. You PATCH Kabir's row with `{"name":"Kabir Shah"}`. What happens to fee `20`, and what is the risk of doing this with PUT?

:::answer
In PATCH the fee is null, so fee 20 stays and only the name changes. PUT needs the whole form; forget the fee and int fee becomes 0, wiping the old fee.
:::

## Interview Q&A

:::qa
Why a Location header with 201?
---
201 says the resource was created, Location says where it is. Here POST returns the /students/1 address so the caller can GET it directly. Without Location the caller must dig the id out of the body.
:::

:::qa
How does pagination work with Pageable?
---
The controller takes a Pageable holding page, size, and sort from the query. The repository returns a Page with content plus totalElements and totalPages. A large list then travels in small pages, not as the whole table at once.
:::

:::qa
What is the difference between PUT and PATCH?
---
PUT is full replacement, so every field must be sent. PATCH is a partial update, so only the sent field changes. Here PATCH sets fee 55 and the name stays Meera, while forgetting the fee in PUT would make it 0.
:::

:::qa
When is the name in @PathVariable required?
---
You can omit the name only when the code is compiled with -parameters, which Boot's parent sets. Without that flag Spring does not know the parameter name and the request fails. Writing the name is always safe.
:::
