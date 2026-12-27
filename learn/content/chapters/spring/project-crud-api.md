---
title: Project: CRUD API
slug: project-crud-api
section: spring
description: Spring Boot 4.2.0 mein complete CRUD API—Location header, Pageable sorting, PUT vs PATCH, validation, @Cacheable, MultipartFile upload, aur @Transactional rollback.
tags: [crud, h2, validation, advice]
template: concept
code: java
---

## Why it matters

Ab tak har idea alag program mein tha. Asli backend interviews mein aapse Spring Data JPA, DTOs, `@Valid`, `@RestControllerAdvice`, pagination (`Pageable`), `201` `Location` header, `PUT` vs `PATCH`, `@Cacheable` caching, `MultipartFile` upload, aur `@Transactional` rollback ko ek saath jodne ko kaha jaata hai.

Asli job mein: student Meera create hoti hai (`201` aur `Location: /students/1`), sorted `Page` mein list hoti hai, `PUT` aur `PATCH` se update hoti hai, reads cache hoti hain, delete (`204`) hoti hai, aur galat input ek hi error JSON mein aata hai.

## Definition

CRUD API ko library front desk jaisa samjho: naya member register karke card number do (`POST` + `Location`), directory page by page dekho (`GET` + `Pageable`), record badlo ya thoda edit karo (`PUT` vs `PATCH`), ya membership band karo (`DELETE`), aur galat form par ek standard rejection slip (`@RestControllerAdvice`) do.

Formally, **CRUD** (Create, Read, Update, Delete) HTTP verbs ko DTOs, validation, transactions, aur caching ke saath resource operations se jodta hai. Chhota example: `POST /students` `201`, `Location: /students/1`, aur `{"id":1,"name":"Meera","fee":40}` deta hai.

## How it works

### Boot 4.2.0 pom.xml aur `-parameters`

`spring-boot-starter-parent` `4.2.0` mein (`spring-boot-starter-webmvc` Boot 3 ke `spring-boot-starter-web` ki jagah leta hai, `jakarta.*` ke saath):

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

`@PathVariable Long id` par dhyan dein: `spring-boot-starter-parent` Maven projects ko `-parameters` flag ke saath compile karta hai, isliye Spring bytecode se parameter naam padh leta hai aur `@PathVariable("id")` likhna zaroori nahi hota. `@PathVariable("id")` sirf tab chahiye jab raw `javac` bina `-parameters` ke chalayein ya URL variable naam alag ho.

### `Location` header, `Pageable`, aur `PUT` vs `PATCH`

- **`POST /students` (`201` + `Location`):** `ResponseEntity.created(URI.create("/students/" + view.id())).body(view)` return karein taaki client ko `201 Created` aur `Location: /students/1` header dono milein.
- **`GET /students` (`Pageable` + `Page<StudentView>`):** List endpoints par kabhi poori `List` mat bhejein. `Pageable` (`?page=0&size=2&sort=id,asc`) lein aur `repo.findAll(pageable).map(this::view)` return karein.
- **`PUT` vs `PATCH`:** `PUT /students/{id}` idempotent **full replacement** hai (`@Valid StudentForm` saare fields maangta hai). `PATCH /students/{id}` **partial update** hai (`StudentPatch(String name, Integer fee)` sirf non-null fields badalta hai).

### `@Cacheable` caching aur `MultipartFile` upload

`@EnableCaching` on karein, `one(Long id)` par `@Cacheable("students")` aur `replace`, `patch`, `remove` par `@CacheEvict(value = "students", key = "#id")` lagayein. Do traps se bachein:
1. **Self-invocation trap:** `StudentService` ke andar `this.one(id)` call karne se proxy bypass hoti hai aur `@Cacheable` nahi chalta.
2. **Missing eviction trap:** Update/delete par `@CacheEvict` na lagane se purana (stale) data milta rehta hai.

File upload (jaise student photo) ke liye `MultipartFile` lein aur `spring.servlet.multipart.max-file-size=5MB` set karein:

```java
@PostMapping(value = "/students/{id}/photo", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
public ResponseEntity<String> uploadPhoto(@PathVariable Long id,
                                          @RequestParam("file") MultipartFile file) {
    if (file.isEmpty()) throw new IllegalArgumentException("empty");
    return ResponseEntity.ok(file.getOriginalFilename() + ":" + file.getSize());
}
```

### Validation, advice, aur transactions

`@Valid` controller chalne se pehle `@NotBlank` check karta hai; `StudentAdvice` `MethodArgumentNotValidException` (`400`) aur `MissingStudent` (`404`) ko `ErrBody` mein badalta hai. `FeeRoll` `FeeBook.both()` ko Spring proxy se chalata hai taaki `IllegalStateException` dono saves ko `0` par roll back kare.

| | `PUT` (replace) | `PATCH` (partial) | `GET` list (`Pageable`) |
| --- | --- | --- | --- |
| Semantics | Poora resource replace | Sirf non-null fields update | Paginated + sorted slice |
| Cache rule | `@CacheEvict(key = "#id")` | `@CacheEvict(key = "#id")` | Badalte pages cache na karein |
| Status | `200` (view ke saath) | `200` (view ke saath) | `200` (`Page<StudentView>`) |

## Example

Pehle `CrudApi` (`Location` ke saath `POST`, `GET` paged list, `PUT`, `PATCH`, `DELETE`, `404`, `400`), phir `FeeRoll` (`0`).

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

Khud try karo. `PATCH /students/1` mein `{"fee":60}` bhejne par `name` `"Meera"` kyun rehta hai jabki `PUT` missing `name` par `400` deta hai?

:::answer
PATCH bina @NotBlank ke StudentPatch(String name, Integer fee) use karta hai aur sirf non-null fields update karta hai, isliye name "Meera" rehta hai aur fee 60 ho jaati hai. PUT full replacement ke liye @Valid StudentForm(@NotBlank String name, int fee) use karta hai, isliye name na hone par 400 aata hai.
:::

## Common mistakes

- `GET /students` par `Page<StudentView>` (`Pageable` aur `Sort`) ki jagah poori `List<StudentView>` return karna.
- `201` ke saath naye resource ka `Location` header (`/students/{id}`) na bhejna.
- `PUT`/`PATCH`/`DELETE` par `@CacheEvict` ke bina `@Cacheable` lagana, ya `this.one(id)` self-invocation se cache proxy bypass kar dena.
- `MultipartFile` accept karte waqt `file.isEmpty()` check ya `spring.servlet.multipart.max-file-size` set na karna.
- Yeh maan lena ki Boot Maven builds mein `@PathVariable("id")` hamesha zaroori hai—`spring-boot-starter-parent` `-parameters` ke saath compile karta hai (sirf raw `javac` bina `-parameters` ke naam maangta hai).

## Summary

- **Create + `Location`.** `POST /students` `201`, `Location: /students/1`, aur `StudentView` deta hai.
- **Pagination.** `GET /students` `Pageable` (`?page=0&size=2&sort=id,asc`) le kar `Page<StudentView>` deta hai.
- **`PUT` vs `PATCH`.** `PUT` poora resource replace karta hai; `PATCH` sirf non-null fields (`fee` -> `60`) update karta hai.
- **Caching & upload.** `@Cacheable` ko writes par `@CacheEvict` aur bahar se proxy calls chahiye; `MultipartFile` multipart uploads sambhalta hai.
- **Validation & rollback.** `@RestControllerAdvice` `400`/`404` errors format karta hai, aur `@Transactional` `FeeRoll` ko `0` par roll back karta hai.

Agla chapter in routes ko JUnit, Mockito, aur ek web slice test se check karta hai.

## Practice

1. Maan lo aap `StudentService.one(Long id)` par `@Cacheable("students")` lagate ho aur `StudentService.patch(...)` par `@CacheEvict(value = "students", key = "#id")` bhool jaate ho. `GET /students/1` (`fee: 40`) aur `PATCH /students/1` (`{"fee": 60}`) ke baad agla `GET /students/1` kya dega?

:::answer
{"id":1,"name":"Meera","fee":40} (stale data). @CacheEvict (ya @CachePut) ke bina cache mein purana StudentView rehta hai bhale hi database row 60 par update ho chuki ho.
:::

2. Agar do students (`Meera` fee `40`, `Asha` fee `30`) ke saath `GET /students?page=0&size=1&sort=fee,desc` bhejein, toh `totalElements` kya hoga aur `content` mein kaun sa student aayega?

:::answer
totalElements 2 hoga, aur content mein 1 item Meera (fee 40) hogi, kyunki sort=fee,desc sabse zyada fee pehle rakhta hai.
:::

## Interview Q&A

:::qa
REST API mein PUT aur PATCH mein kya farak hai?
---
PUT idempotent full replacement hai jisme client saare required fields (@Valid StudentForm) bhejta hai. PATCH partial update hai jisme client sirf badalne wali fields (jaise StudentPatch se {"fee": 60}) bhejta hai aur null fields untouched rehti hain.
:::

:::qa
POST par 201 ke saath Location header aur GET list par Pageable kyun zaroori hai?
---
201 Created ke saath Location: /students/1 client ko naye resource ka exact URI deta hai. GET /students par Pageable poori table memory mein load karne se rokta hai aur sort order tatha totalElements ke saath ek bounded Page<StudentView> slice deta hai.
:::

:::qa
Spring Boot mein @Cacheable ke do sabse bade traps kya hain?
---
(1) Self-invocation: usi service mein this.cachedMethod() call karne se Spring AOP proxy bypass hoti hai aur caching nahi chalti. (2) Update/delete par @CacheEvict ya @CachePut bhool jaana, jisse cache stale data deta rehta hai.
:::

:::qa
@PathVariable("id") kab chahiye aur @PathVariable Long id kab kaam karta hai?
---
spring-boot-starter-parent (Boot 3.2+ aur 4.2.0) -parameters flag ke saath compile karta hai, isliye @PathVariable Long id bina naam dohraaye kaam karta hai. @PathVariable("id") sirf tab chahiye jab raw javac bina -parameters ke chalayein ya URL variable naam Java parameter se alag ho.
:::

### Interview me ye bolo:

- "`POST` `201 Created` ke saath `Location` header deta hai, `GET` list endpoints `Pageable` le kar `Page<DTO>` dete hain, aur `PUT` replace karta hai jabki `PATCH` partial update karta hai."
- "`@Cacheable` ke saath writes par main hamesha `@CacheEvict` lagata hoon aur `this.` self-invocation avoid karta hoon taaki proxy bypass na ho."
- "Spring Boot 4.2.0 Maven builds mein `spring-boot-starter-parent` `-parameters` enable karta hai, isliye `@PathVariable Long id` seedha bind ho jaata hai."
