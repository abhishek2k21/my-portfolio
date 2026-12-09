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

Ab tak har idea alag program mein tha. Ek API chahiye jo card banaye, padhe, badle, aur hataaye, khali naam roke, gayab id pe 404 de, aur do saves ko ek transaction mein rakhe. Bina ek jagah ke aap in rules ko alag alag dekhte ho, saath nahi.

Interviewer yahi stack maangta hai: Spring Data, DTO, validation, advice, ek transactional method, aur H2. Spring Data repository methods deta hai. DTO woh chhota object hai jo API ke paar jaata hai, entity nahi.

Asli job mein student Meera fee `40` se shuru hoti hai, fee `50` ho jaati hai, phir row hat jaati hai. Security is chapter mein nahi hai. Output stable hai: id `1`, naam Meera, phir missing, phir `name`.

## Definition

CRUD create, read, update, aur delete hai. Ek API un charon ko ek resource pe karti hai. Resource yahan ek student row hai. Galat input ek hi error shape mein lautata hai, taaki caller ko har galti pe naya JSON na samajhna pade.

Chhota example: POST Meera `201` deta hai aur body `{"id":1,"name":"Meera","fee":40}` hai.

## How it works

### Char routes

`StudentForm` request hai. `@NotBlank` naam pe hai. Iska matlab naam ki string khali nahi ho sakti. `StudentView` response hai, `id`, `name`, `fee`. Entity `StudentRow` table mein rehti hai. Service form se row banati hai aur view return karti hai. Controller entity return nahi karta. Isliye table ka extra column JSON mein nahi aata jab tak view na badle.

POST `/students` `201` deta hai. `201` ka matlab resource ban gayi. GET `/students/{id}` `200` deta hai. PUT wahi id pe fee badalta hai, phir bhi `200`, body `fee` `50`. DELETE `204` deta hai aur body nahi. `204` ka matlab kaam ho gaya aur koi JSON nahi bhejni. Uske baad GET `/students/1` `404` hai, kyunki row gayab hai. `404` ka matlab id mili nahi.

`@PathVariable("id")` naam quotes mein hai. Bina naam ke yeh compiler request ko `500` bana deta hai. `500` ka matlab server ke andar unexpected failure. Yahan naam likha hai, isliye path ka number method tak pahunchta hai.

`server.port=0` hai. HTTP on hai, isliye `web-application-type=none` nahi hai. H2 URL `jdbc:h2:mem:students` hai. `create-drop` tables is process ke liye banata hai aur process ke baad mita deta hai. Pehli insert ki id `1` hai, isliye GET `/students/1` wahi row hai jo POST ne banayi.

### Galat input

Khali naam `{"name":"","fee":40}` `@Valid` pe rukta hai. `@Valid` ka matlab Spring method se pehle rules check karta hai. Method chalti nahi. `StudentAdvice` `MethodArgumentNotValidException` pakadta hai aur pehli field error ka naam `name` JSON mein deta hai. Status `400` hai. `400` ka matlab client ne galat body bheji. Boot ka default error JSON, jisme timestamp hota hai, print nahi hota, kyunki advice us exception ko khud likhti hai.

`MissingStudent` tab udti hai jab id na ho. Advice `404` aur `{"error":"missing"}` deti hai. Delete ke baad wahi id missing hai. GET `9` bhi missing hota. Yeh program delete ke baad `1` maangta hai.

### Transaction

`FeeRoll` alag process hai. Transaction yahan database writes ka woh group hai jo saath commit hota hai ya saath roll back hota hai. `FeeBook.both` Meera aur Asha save karta hai, phir `IllegalStateException` phekta hai. Call `getBean` se aati hai, isliye proxy `@Transactional` chalata hai. Proxy woh wrapper hai jo Spring bean ke around rakhta hai. Count `0` hai. Yeh wahi rule hai jo pichhle chapter mein tha, ab student rows pe. `this.both()` yahan nahi hai. Call bean ke through hai.

Do rows ek group hain. Throw group ko hata deta hai. Isliye count `0` hai, `1` nahi. Agar call `this.both()` hoti, to har save apna chhota transaction commit kar leti aur count `2` rehta. Yeh program woh galti dohraata nahi. Woh sahi call dikhata hai.

| | CRUD route | Advice | Transaction |
| --- | --- | --- | --- |
| Kya hai | Char methods ek resource pe | Ek error shape | Do saves ek unit |
| Syntax | POST, GET, PUT, DELETE | `@RestControllerAdvice` | `@Transactional` on `both` |
| Kab use karo | Desk ki card | 400 aur 404 | Do cards jo saath hon |
| Speed ya memory | Ek row ek request | Chhota `ErrBody` | Rollback dono rows |
| Common pitfall | Entity return kar dena | Timestamp wala default JSON | `this.both()` jo rollback na kare |

Kaun sa chunoon? Route se view bhejo. Advice se `error` field bhejo. Do saves ke liye bean pe `@Transactional` call karo. `CrudApi` status aur body print karta hai. `FeeRoll` sirf count `0` print karta hai. SQL nahi. Security nahi. Agla chapter in calls ko test mein band karega.

## Example

Pehle poori API. Phir rollback. Guess: `201`, view, `200`, view, `200`, fee 50, `204`, `404`, missing, `400`, name, phir `0`.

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

POST view banata hai, id `1`. GET wahi view `200` pe laata hai. PUT fee `50` karta hai aur id wahi rehti hai. DELETE `204` hai, body khali hai, isliye agla print us status ke baad seedha `404` hai. GET ab missing hai. Khali naam `400` hai aur error field `name` hai. `FeeRoll` do rows likhta hai aur throw pe dono mita deta hai. Count `0` hai. Dono programs alag H2 memory hain. Ek ki delete doosri ki ginti nahi badalti.

Line by line, `CrudApi` pehle POST karta hai, phir usi id ko GET karta hai, phir PUT se fee badalta hai, phir DELETE, phir wahi id GET karta hai, phir khali naam POST karta hai. `FeeRoll` alag context hai. `both` do saves ke baad throw karta hai, aur proxy rollback karta hai.

Khud try karo. DELETE ke baad GET `1` kyun `404` hai?

:::answer
remove row delete karta hai. existsById false ho to MissingStudent udti hai, delete se pehle. Delete ke baad row nahi hai. one phir MissingStudent phekta hai. Advice 404 aur error missing deti hai. Id 1 dobara nahi banti, kyunki naya POST is program mein uske baad nahi hai.
:::

## Common mistakes

- `@PathVariable` bina naam ke. Compiler us request ko fail karta hai aur status `500` ban sakta hai.
- Entity ko response bana dena. Id ke saath aur columns bahar aa jaate hain.
- Advice na likhna, phir timestamp wala JSON aa jaata hai.
- Khali body wale `204` ko JSON samajhna. Us status pe body nahi hoti.
- Transaction ko `this.both()` se call karna. Count `0` nahi rehta, kyunki proxy nahi chalta.
- `create-drop` ko shared database pe laga dena. Yahan memory H2 hai, shared database nahi.

## Summary

- **Create.** POST Meera `201` hai. Body id `1`, name Meera, fee `40` hai.
- **Replace.** PUT fee `50` karta hai. Id `1` rehti hai.
- **Delete.** `204` ke baad GET `404` aur `missing` hai.
- **Blank.** Khali naam `400` hai aur error `name` hai.
- **Rollback.** `FeeRoll` do saves aur throw pe count `0` hai.

Agla chapter in routes ko JUnit, Mockito, aur ek web slice se check karta hai.

## Practice

1. `CrudApi` mein fee `50` kis call se aati hai?

:::answer
PUT /students/1 body {"name":"Meera","fee":50} se. replace row ki fee badalta hai aur wahi id save karta hai. Status 200 hai. Usse pehle GET fee 40 dikhata hai. Delete uske baad row hata deta hai.
:::

2. `FeeRoll` count `0` kyun hai jab do save likhe gaye?

:::answer
both par @Transactional hai aur call getBean se aati hai. IllegalStateException runtime hai, isliye proxy rollback karta hai. Meera aur Asha dono mit jaate hain. count 0 hai. SQL print nahi hota.
:::

## Interview Q&A

:::qa
Is API mein DTO aur entity alag kyun hain?
---
StudentForm aur StudentView wire hain. DTO woh chhota object hai jo API ke paar jaata hai. StudentRow table ki entity hai. Service view banati hai, controller row return nahi karta. CrudApi ki body id, name, aur fee hai, kyunki view mein wahi hain. Extra column row pe ho to bhi JSON nahi badalta jab tak view na badle. Yahi wajah hai ki form aur row do types hain.
:::

:::qa
400 aur 404 ka body ek jaise kyun dikhta hai?
---
Dono ErrBody hain, field error. Khali naam pe field name hai, isliye {"error":"name"}. Gayab id pe advice missing likhti hai. Status alag hai, 400 aur 404. Boot ka timestamp JSON isliye nahi aata kyunki MethodArgumentNotValidException aur MissingStudent dono advice mein hain. Test un do lines ko lock karta hai.
:::

:::qa
Id 1 har run pe kyun wahi hai?
---
H2 memory khali shuru hoti hai aur IDENTITY pehli insert ko 1 deti hai. IDENTITY ka matlab database agla number khud deta hai. CrudApi ek hi POST karta hai, phir usi id ko GET aur PUT karte hain. Doosra POST hota to id 2 hoti. Delete ke baad 1 gayab hai. FeeRoll apni memory database hai, uska count 0 hai, uski id is print mein hai hi nahi.
:::

:::qa
204 pe body kyun nahi?
---
ResponseEntity.status(204).build() khali body hai. Program sirf status print karta hai, println body ka nahi. Agli line 404 hai, jo delete ke baad ki GET hai. Khali line beech mein nahi hai. 204 ka matlab resource hat gayi, JSON nahi bhejni.
:::

:::qa
Transactional method is program mein kya karti hai?
---
FeeBook.both do rows save karti hai aur throw pe rukti hai. Transaction un writes ka group hai. Call bean ke through hai, isliye rollback hota hai aur count 0 hai. CrudApi ki routes is method ko call nahi karti. Woh alag process hai taaki HTTP output aur count alag rahein. Self-invocation yahan nahi dikhayi. Woh pichhla chapter tha.
:::
