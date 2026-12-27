---
title: Project: CRUD API
slug: project-crud-api
section: spring
description: CRUD ek resource pe create, read, update, aur delete hai, aur galat input ek hi error shape mein lautata hai.
tags: [crud, h2, validation, advice]
template: concept
code: java
---

## Why it matters

Socho ek library register hai. Naya card banana, ek page par sirf kuch naam dikhana, ek naam badalna, aur purana card hatana — yahi CRUD hai. Bina in routes ke har client ko database se seedha baat karni padti, jo surakshit nahi hai.

Interviewer yahi stack maangta hai: Spring Data, DTO, validation, advice, pagination, aur sahi status codes. DTO woh chhota object hai jo API ke paar jaata hai, entity nahi. `201` ke saath `Location` header, list par `Pageable`, aur PUT banam PATCH — yeh teen cheezein aksar poochhi jaati hain.

Asli job mein Meera, Asha, aur Ravi bante hain, list fee ke hisaab se sorted aati hai, Meera ki fee badalti hai, phir row hat jaati hai. Security chapter 25 mein hai, yahan nahi.

## Definition

CRUD create, read, update, aur delete hai — ek resource par chaar kaam. Yahan resource ek student row hai. Galat input ek hi error shape mein lautata hai, taaki caller ko har galti par naya JSON na samajhna pade.

Chhota example: POST Meera `201` deta hai, body `{"id":1,"name":"Meera","fee":40}` hai, aur `Location: /students/1` header nayi row ka pata deta hai.

## How it works

### Routes, Location, aur list

`StudentForm` request hai, `@NotBlank` naam par hai. `StudentView` response hai. Entity `StudentRow` table mein rehti hai; controller entity return nahi karta, isliye table ka extra column JSON mein nahi aata jab tak view na badle.

POST `/students` par `ResponseEntity.created(location)` `201` aur `Location: /students/1` deta hai. `201` ka matlab resource ban gayi; `Location` batata hai use kahan padhein. Sirf `201` bina `Location` ke aadha jawab hai.

List ke liye GET `/students?page=0&size=2&sort=fee,desc` hai. Controller `Pageable` leta hai — page number, size, aur sort ek saath. Service `repo.findAll(pageable)` se `Page<StudentView>` laati hai. Controller use `PageView` mein badal kar bhejta hai: `content` (is page ki rows), `page`, `size`, `totalElements`, `totalPages`. Yahan teen students hain, size `2` hai, fee descending hai, isliye pehla page Ravi `60`, phir Meera `40`; `totalElements` `3` aur `totalPages` `2` hai. Bina pagination ke list hazaaron rows ek saath bhej degi — slow aur mehngi. Sort field entity ka field naam hota hai, jaise `fee,desc` ya `name,asc`.

`@PathVariable("id")` mein naam quotes mein likha hai. Naam chhodna tabhi chalta hai jab code `-parameters` flag se compile ho (Spring Boot ka parent pom yeh flag lagata hai), taaki parameter ke naam bytecode mein rahein. Bina naam aur bina `-parameters` ke Spring naam nahi jaan paata aur request `500` par fail hoti hai. Naam likh dena sabse surakshit hai — compiler setting par nirbhar nahi.

### PUT banam PATCH

PUT poori replacement hai: body mein poora `StudentForm` aata hai, naam aur fee dono set hote hain. PUT mein fee bhool gaye toh `int fee` `0` ban jaayegi — chupchaap data kharab. PATCH aadha update hai: `StudentPatch` mein sirf bheje gaye fields badalte hain. `{"fee":55}` bhejne par naam Meera hi rehta hai, fee `55` ho jaati hai, kyunki `name` null hai aur code null ko chhod deta hai. Isliye patch fields `Integer` aur `String` hain, `int` nahi — null ka matlab "mat badlo" hai.

DELETE `204` deta hai, body nahi. Uske baad GET `/students/1` `404` hai. Khali naam `@Valid` par rukta hai; method chalti nahi. `StudentAdvice` pehli field error ka naam `name` deti hai, status `400`. Gayab id par advice `404` aur `{"error":"missing"}` deti hai. Boot ka timestamp wala default error JSON nahi aata, kyunki advice dono exception khud likhti hai.

### Transaction

`FeeRoll` alag process hai. `FeeBook.both` Meera aur Asha save karta hai, phir throw karta hai. Call `getBean` se aati hai, isliye proxy `@Transactional` chalata hai aur dono rows roll back hoti hain; count `0` hai. `this.both()` proxy ko bypass kar degi — yahi self-invocation trap hai, jo chapter 26 mein cache aur async par phir milega.

`server.port=0` hai, H2 memory mein hai, `create-drop` sirf is process ke liye tables banata hai. Pehli insert ki id `1` hai.

| | Create | List | PUT | PATCH |
| --- | --- | --- | --- | --- |
| Kya hai | Nayi row | Ek page rows | Poori replacement | Aadha update |
| Syntax | POST + `Location` | `Pageable`, `sort=fee,desc` | Poora form | Sirf badla field |
| Kab use karo | Naya student | Badi list | Saare fields naye | Ek field badle |
| Pitfall | `Location` bhoolna | Bina page saari rows | Fee bhoolne par `0` | `int` field, null nahi |

Kaun sa chunoon? Create par `201` + `Location`. List hamesha paginated aur sorted. Poora form ho toh PUT, ek field ho toh PATCH.

## Example

Pehle poori API, phir rollback. Guess karo: teen `201`, ek sorted page, PUT `50`, PATCH `55`, `204`, `404`, `400`, phir `0`.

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

Line by line: teen POST id `1`, `2`, `3` banate hain. List page `0`, size `2`, fee descending mein Ravi aur Meera deti hai; Asha doosre page par hai. PUT fee `50` karta hai, PATCH sirf fee `55` karta hai, naam wahi rehta hai. DELETE ke baad GET `404` hai, khali naam `400` hai. `FeeRoll` do saves aur throw par count `0` deta hai.

Khud try karo. Page `1` par kaun hoga?

:::answer
Asha, fee 30. Sort fee descending hai: Ravi 60, Meera 40, Asha 30. Size 2 hai, isliye page 0 par pehle do, page 1 par Asha akeli. totalElements 3 aur totalPages 2 wahi rahenge.
:::

## Common mistakes

- `201` bina `Location` header ke. Caller ko nayi row ka pata nahi milta.
- List bina pagination ke. Hazaaron rows ek response mein jaati hain.
- PUT mein field bhoolna. `int fee` chupchaap `0` ho jaati hai; ek field ke liye PATCH use karo.
- `@PathVariable` bina naam ke aur bina `-parameters` compile ke. Request `500` par fail hoti hai.
- Entity ko response bana dena. Table ke extra columns bahar aa jaate hain.
- Transaction ko `this.both()` se call karna. Proxy nahi chalta, rollback nahi hota.

## Summary

- **Create.** POST `201`, body, aur `Location: /students/1` deta hai.
- **List.** `Pageable` page, size, sort leta hai; jawab mein `content` aur totals hain.
- **PUT/PATCH.** PUT poora form badalta hai; PATCH sirf bheja field.
- **Errors.** Khali naam `400` `name`, gayab id `404` `missing`, delete `204`.
- **Rollback.** `FeeRoll` count `0` hai.

Agla chapter 24 in routes ko test mein band karta hai. Chapter 25 security laata hai.

## Practice

1. Naye students: Sana fee `70`, Kabir fee `20`, Isha fee `50`. GET `/students?page=0&size=1&sort=fee,asc` kya dega?

:::answer
Content mein sirf Kabir, fee 20, kyunki sort fee ascending hai aur size 1 hai. page 0, size 1, totalElements 3, totalPages 3. Sana sabse aakhri page par hai.
:::

2. Kabir ki row par PATCH `{"name":"Kabir Shah"}` bheja. Fee `20` ka kya hoga, aur PUT se yahi kaam karne par kya risk hai?

:::answer
PATCH mein fee null hai, isliye fee 20 wahi rehti hai, sirf naam badalta hai. PUT mein poora form chahiye; fee bhool gaye toh int fee 0 ban jaayegi aur purani fee mit jaayegi.
:::

## Interview Q&A

:::qa
201 ke saath Location header kyun?
---
201 kehta hai resource ban gayi, Location kehta hai woh kahan hai. Yahan POST /students/1 ka pata deta hai, taaki caller seedha GET kar sake. Bina Location ke caller ko id body se nikaalna padta hai.
:::

:::qa
Pagination Pageable se kaise hoti hai?
---
Controller Pageable leta hai, jisme page, size, aur sort query se aate hain. Repository Page deta hai, jisme content ke saath totalElements aur totalPages hote hain. Isse badi list chhote pages mein jaati hai, poori table ek saath nahi.
:::

:::qa
PUT aur PATCH mein farq kya hai?
---
PUT poori replacement hai, saare fields bhejne padte hain. PATCH aadha update hai, sirf bheja field badalta hai. Yahan PATCH fee 55 karta hai aur naam Meera rehta hai, jabki PUT mein fee bhoolne par woh 0 ho jaayegi.
:::

:::qa
@PathVariable mein naam kab zaroori hai?
---
Naam tab chhod sakte ho jab code -parameters flag se compile ho, jo Boot ka parent lagata hai. Bina us flag ke Spring parameter ka naam nahi jaanta aur request fail hoti hai. Naam likh dena hamesha surakshit hai.
:::
