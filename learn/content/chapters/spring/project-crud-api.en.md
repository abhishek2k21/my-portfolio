---
title: Project: CRUD API
slug: project-crud-api
section: spring
description: Build a complete Spring Boot 4.2.0 CRUD API with Location headers, Pageable sorting, PUT vs PATCH, validation, @Cacheable, MultipartFile upload, and @Transactional rollback.
tags: [crud, h2, validation, advice]
template: concept
code: java
---

## Why it matters

Until now each idea lived in its own isolated program. Real backend interviews ask you to combine Spring Data JPA, DTOs, `@Valid`, `@RestControllerAdvice`, pagination (`Pageable`), `201` `Location` headers, `PUT` vs `PATCH`, `@Cacheable` caching, `MultipartFile` uploads, and `@Transactional` rollback into one cohesive API.

Where you'll see this in a real job: student Meera is created (`201` with `Location: /students/1`), listed via a sorted `Page`, updated with `PUT` and `PATCH`, cached on reads, deleted (`204`), and missing or blank inputs return one consistent error JSON.

## Definition

Think of a CRUD API like a library front desk: you register a new member and hand them a card number (`POST` + `Location`), browse the directory page by page (`GET` with `Pageable`), replace or tweak a record (`PUT` vs `PATCH`), or close the membership (`DELETE`), while invalid forms get a polite, standard rejection slip (`@RestControllerAdvice`).

Formally, **CRUD** (Create, Read, Update, Delete) maps HTTP verbs to resource operations backed by DTOs, validation, transactions, and caching. A tiny example: `POST /students` returns `201`, `Location: /students/1`, and `{"id":1,"name":"Meera","fee":40}`.

## How it works

### Boot 4.2.0 pom.xml and `-parameters`

Under `spring-boot-starter-parent` `4.2.0` (`spring-boot-starter-webmvc` replaces Boot 3's `spring-boot-starter-web`, using `jakarta.*`):

```xml
<dependencies>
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
    <artifactId>spring-boot-starter-validation</artifactId>
  </dependency>
  <dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-cache</artifactId>
  </dependency>
</dependencies>
```

Notice `@PathVariable Long id`: `spring-boot-starter-parent` compiles Maven projects with the `-parameters` flag, so Spring reads parameter names directly from bytecode without needing `@PathVariable("id")`. You only write `@PathVariable("id")` if compiling with raw `javac` without `-parameters` or when the Java parameter name differs from the URL template variable.

### `Location` header, `Pageable`, and `PUT` vs `PATCH`

- **`POST /students` (`201` + `Location`):** Return `ResponseEntity.created(URI.create("/students/" + view.id())).body(view)` so clients receive both `201 Created` and the `Location: /students/1` header.
- **`GET /students` (`Pageable` + `Page<StudentView>`):** Never return an unbounded `List` on list endpoints. Accept `Pageable` (e.g., `?page=0&size=2&sort=id,asc`) and return `repo.findAll(pageable).map(this::view)`.
- **`PUT` vs `PATCH`:** `PUT /students/{id}` is an idempotent **full replacement** (`@Valid StudentForm` requires all fields). `PATCH /students/{id}` is a **partial update** (`StudentPatch(String name, Integer fee)` updates only non-null fields).

### `@Cacheable` caching and `MultipartFile` upload

Enable caching with `@EnableCaching`. Put `@Cacheable("students")` on `one(Long id)` and `@CacheEvict(value = "students", key = "#id")` on `replace`, `patch`, and `remove`. Watch for two traps:
1. **Self-invocation trap:** Calling `this.one(id)` inside `StudentService` bypasses the proxy, so `@Cacheable` never runs.
2. **Missing eviction trap:** Updating or deleting without `@CacheEvict` serves stale cached data.

For file uploads (e.g., student ID photos), accept `MultipartFile` and cap size in `application.properties` (`spring.servlet.multipart.max-file-size=5MB`):

```java
@PostMapping(value = "/students/{id}/photo", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
public ResponseEntity<String> uploadPhoto(@PathVariable Long id,
                                          @RequestParam("file") MultipartFile file) {
    if (file.isEmpty()) throw new IllegalArgumentException("empty");
    return ResponseEntity.ok(file.getOriginalFilename() + ":" + file.getSize());
}
```

### Validation, advice, and transactions

`@Valid` checks `@NotBlank` before the controller runs; `StudentAdvice` catches `MethodArgumentNotValidException` (`400`) and `MissingStudent` (`404`) into `ErrBody`. `FeeRoll` runs `FeeBook.both()` through the Spring proxy so `IllegalStateException` rolls both saves back to `0`.

| | `PUT` (replace) | `PATCH` (partial) | `GET` list (`Pageable`) |
| --- | --- | --- | --- |
| Semantics | Full resource replacement | Update non-null fields only | Paginated + sorted slice |
| Cache rule | `@CacheEvict(key = "#id")` | `@CacheEvict(key = "#id")` | Avoid caching fast-changing pages |
| Status | `200` (with view) | `200` (with view) | `200` (`Page<StudentView>`) |

## Example

First `CrudApi` (`POST` with `Location`, `GET` paged list, `PUT`, `PATCH`, `DELETE`, `404`, `400`), then `FeeRoll` (`0`).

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
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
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
record StudentPatch(String name, Integer fee) {}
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
        if (patch.name() != null) row.setName(patch.name());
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
        return ResponseEntity.created(URI.create("/students/" + created.id())).body(created);
    }
    @GetMapping("/students")
    public Page<StudentView> list(Pageable pageable) {
        return service.list(pageable);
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
        // CRUD on H2: create with Location, list page, PUT, PATCH, delete, and errors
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
            show(created);
            System.out.println(created.headers().firstValue("Location").orElse(""));
            HttpResponse<String> page = send(http, port, "GET", "/students?page=0&size=2&sort=id,asc", null);
            System.out.println(page.statusCode() + " " + page.body().contains("\"totalElements\":1"));
            show(send(http, port, "PUT", "/students/1", "{\"name\":\"Meera\",\"fee\":50}"));
            show(send(http, port, "PATCH", "/students/1", "{\"fee\":60}"));
            System.out.println(send(http, port, "DELETE", "/students/1", null).statusCode());
            show(send(http, port, "GET", "/students/1", null));
            show(send(http, port, "POST", "/students", "{\"name\":\"\",\"fee\":40}"));
        }
    }
    static HttpResponse<String> send(HttpClient http, String port, String method, String path, String json) throws Exception {
        HttpRequest.Builder b = HttpRequest.newBuilder(URI.create("http://127.0.0.1:" + port + path));
        if (json == null) b.method(method, HttpRequest.BodyPublishers.noBody());
        else b.header("Content-Type", "application/json").method(method, HttpRequest.BodyPublishers.ofString(json));
        return http.send(b.build(), HttpResponse.BodyHandlers.ofString());
    }
    static void show(HttpResponse<String> res) {
        System.out.println(res.statusCode());
        System.out.println(res.body());
    }
}
```

**Expected output**

```output
201
{"id":1,"name":"Meera","fee":40}
/students/1
200 true
200
{"id":1,"name":"Meera","fee":50}
200
{"id":1,"name":"Meera","fee":60}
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

Try it yourself. Why does `PATCH /students/1` with `{"fee":60}` keep `name` as `"Meera"` while `PUT` would reject a missing `name`?

:::answer
PATCH uses StudentPatch(String name, Integer fee) without @NotBlank and only updates non-null fields, so name stays "Meera" and fee becomes 60. PUT uses @Valid StudentForm(@NotBlank String name, int fee) for full replacement, so omitting name triggers 400.
:::

## Common mistakes

- Returning `List<StudentView>` on `GET /students` instead of `Page<StudentView>` with `Pageable` and `Sort`.
- Returning `201` without a `Location` header pointing to the newly created resource (`/students/{id}`).
- Using `@Cacheable` without `@CacheEvict` on `PUT`/`PATCH`/`DELETE`, or calling `this.one(id)` (self-invocation) so the cache proxy never runs.
- Accepting `MultipartFile` without checking `file.isEmpty()` or configuring `spring.servlet.multipart.max-file-size`.
- Assuming `@PathVariable` always requires `"id"` in Boot Maven builds—`spring-boot-starter-parent` compiles with `-parameters` automatically (only raw `javac` without `-parameters` needs it).

## Summary

- **Create + `Location`.** `POST /students` returns `201`, `Location: /students/1`, and `StudentView`.
- **Pagination.** `GET /students` takes `Pageable` (`?page=0&size=2&sort=id,asc`) and returns `Page<StudentView>`.
- **`PUT` vs `PATCH`.** `PUT` replaces the full resource; `PATCH` updates only non-null fields (`fee` -> `60`).
- **Caching & upload.** `@Cacheable` requires `@CacheEvict` on writes and external proxy calls; `MultipartFile` handles multipart uploads safely.
- **Validation & rollback.** `@RestControllerAdvice` standardizes `400`/`404` errors, and `@Transactional` rolls `FeeRoll` back to `0`.

The next chapter verifies these routes with JUnit, Mockito, and a web slice test.

## Practice

1. Suppose you add `@Cacheable("students")` to `StudentService.one(Long id)` and forget `@CacheEvict(value = "students", key = "#id")` on `StudentService.patch(...)`. After `GET /students/1` (`fee: 40`) and `PATCH /students/1` (`{"fee": 60}`), what does the next `GET /students/1` return?

:::answer
{"id":1,"name":"Meera","fee":40} (stale data). Without @CacheEvict (or @CachePut), the cache still holds the old StudentView even though the database row was updated to 60.
:::

2. If you send `GET /students?page=0&size=1&sort=fee,desc` when two students exist (`Meera` fee `40`, `Asha` fee `30`), what is `totalElements` and which student appears in `content`?

:::answer
totalElements is 2, and content has 1 item: Meera (fee 40), because sort=fee,desc puts the highest fee first.
:::

## Interview Q&A

:::qa
What is the difference between PUT and PATCH in a REST API?
---
PUT is an idempotent full replacement of the resource—the client sends all required fields (validated with @Valid StudentForm). PATCH is a partial update—the client sends only the fields to change (e.g., {"fee": 60} via StudentPatch), and null fields are left untouched.
:::

:::qa
Why should POST return 201 with a Location header, and GET list use Pageable?
---
201 Created with Location: /students/1 tells the client the exact URI of the new resource. Using Pageable on GET /students prevents loading an entire growing table into memory by returning a bounded Page<StudentView> slice with sort order and totalElements.
:::

:::qa
What are the two biggest traps with @Cacheable in Spring Boot?
---
(1) Self-invocation: calling this.cachedMethod() inside the same service bypasses the Spring AOP proxy, so caching never activates. (2) Missing @CacheEvict or @CachePut on update/delete methods, which leaves stale values in the cache.
:::

:::qa
When do you need @PathVariable("id") vs @PathVariable Long id?
---
spring-boot-starter-parent (Boot 3.2+ and 4.2.0) compiles with the -parameters flag, so @PathVariable Long id works without repeating the name. You only need @PathVariable("id") when compiling with raw javac without -parameters or when the Java parameter name differs from the URL variable.
:::

### Say this in the interview:

- "`POST` returns `201 Created` with a `Location` header, `GET` list endpoints take `Pageable` and return `Page<DTO>`, and `PUT` replaces while `PATCH` partially updates."
- "With `@Cacheable`, I always pair writes with `@CacheEvict` to prevent stale reads and avoid `this.` self-invocation that bypasses the proxy."
- "In Spring Boot 4.2.0 Maven builds, `spring-boot-starter-parent` enables `-parameters`, so `@PathVariable Long id` binds cleanly without repeating the name."
