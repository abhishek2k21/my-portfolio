---
title: DTO aur mapping
slug: dto-mapping
section: spring
description: JPA entity ko kabhi seedha expose mat karo—over-posting, LazyInitializationException, field leaks, aur API coupling rokne ke liye manual mapping ya MapStruct ke saath DTOs use karo.
tags: [dto, mapping, jackson]
template: concept
code: java
---

## Why it matters

`@RestController` se `@Entity` seedha return ya accept karne par chaar asli production bugs aate hain:
1. **Over-posting (mass assignment):** Attacker POST/PUT JSON mein extra fields (`role`, `balance`, `id`) bhej kar protected columns badal sakta hai.
2. **Lazy-loading `LazyInitializationException`:** Jab `open-in-view=false` ho, toh transaction ke bahar Jackson `LAZY` association getter call karke crash ho jaata hai (ya `open-in-view=true` par N+1 queries chalata hai).
3. **Internal fields leak:** Database `id`, `passwordHash`, ya audit columns wire par bahar aa jaate hain.
4. **API coupling:** Database column rename karte hi mobile aur web clients toot jaate hain.

Interviewer aapse yeh chaaron risks, alag request/response DTOs, aur manual mapping vs **MapStruct** ke baare mein poochta hai. Yahan `DtoGet` `200` aur `DtoPost` `201` ke saath `{"name":"Meera","fee":40}` deta hai.

## Definition

DTO ko restaurant ke menu card jaisa samjho vs kitchen ki inventory sheet: customer menu (request DTO) se order deta hai aur tayyar plate (response DTO) paata hai, kabhi kitchen ka raw register nahi jisme supplier rate aur shelf IDs likhe hon (JPA entity).

Formally, **DTO (Data Transfer Object)** controller boundary par ek dedicated request ya response contract (aksar Java `record`) hai, jo `@Entity` persistence model se alag rehta hai.

Chhota example: `GET /card` `{"name":"Meera","fee":40}` deta hai, jisme `id` nahi hai kyunki `CardView` mein sirf `name` aur `fee` hain.

## How it works

### Boot 4.2.0 pom.xml: manual mapping vs MapStruct

`spring-boot-starter-parent` `4.2.0` mein (`spring-boot-starter-webmvc` Boot 3 ke `spring-boot-starter-web` ki jagah leta hai, `jakarta.*` ke saath), chhote DTOs (2–5 fields) ke liye explicit manual mapping (`new CardView(row.getName(), row.getFee())`) sabse saaf hai. 15+ fields ya nested lists wale bade objects ke liye **MapStruct** (`org.mapstruct:mapstruct`) lagayein, jo compile time par type-safe, zero-reflection mapping code banata hai:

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

Bhale hi `CardForm` (request) aur `CardOut` (response) ke fields aaj ek jaise hon, dono ko alag `record` types rakhein. Kal `CardForm` mein `couponCode` ya `password` aa sakta hai jo `CardOut` mein wapas nahi jaana chahiye, aur `CardOut` mein server-computed `status` aa sakta hai jo caller set nahi kar sakta.

| | `@Entity` | Manual DTO mapping | MapStruct `@Mapper` |
| --- | --- | --- | --- |
| Kya hai | Database row model | Haath se `record` copy | Compile-time generated mapper |
| Kab use ho | Sirf service & repository | Chhote DTOs (2–5 fields) | Bade ya nested DTOs |
| Runtime cost | Persistence proxy + lazy traps | Zero overhead | Zero reflection overhead |
| Common pitfall | Controller se seedha return karna | Koi field copy karna bhoolna | Annotation processor setup miss hona |

`server.port=0` random HTTP port chunta hai, H2 memory mein `create-drop` ke saath chalta hai, aur `open-in-view=false` entities ko strictly service layer ke andar rakhta hai.

## Example

Pehle GET jo `CardView` (`200`) deta hai, phir POST jo `CardForm` le kar manual mapping se `CardOut` (`201`) deta hai. Guess: `200` aur JSON, phir `201` aur wahi JSON.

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

Khud try karo. Agar `FormDesk.make` `CardForm` ki jagah seedha `FormRow` accept karta, toh caller JSON body mein kya bhej sakta tha?

:::answer
Caller {"id":99,"name":"Meera","fee":40} (ya role, balance jaise internal fields) bhej sakta tha jo seedha JPA entity par bind ho jaate—yahi over-posting (mass assignment) vulnerability hai.
:::

## Common mistakes

- Controller se `@Entity` return karna, jisse internal fields (`id`, `passwordHash`) leak hote hain aur `open-in-view=false` par `LazyInitializationException` aata hai.
- `@RequestBody` mein `@Entity` accept karna, jisse over-posting / mass assignment attacks hote hain.
- Request input aur response output ke liye ek hi DTO type reuse karna.
- Database schema ko seedha JSON contract se jod dena taaki column rename hote hi clients toot jaayein.
- Manual `record` mapping ya compile-time **MapStruct** ki jagah reflection-heavy runtime mappers use karna.

## Summary

- **Entities kabhi expose mat karo.** `@Entity` expose karne se over-posting, `LazyInitializationException`, internal field leaks, aur tight API coupling hoti hai.
- **Alag DTOs.** Controller boundary par alag request (`CardForm`) aur response (`CardView`, `CardOut`) Java `record` types rakhein.
- **Manual vs MapStruct.** Chhote 2–5 field DTOs ke liye manual mapping aur bade/nested objects ke liye **MapStruct** (`@Mapper(componentModel = "spring")`) use karein.
- **Status codes.** `DtoGet` `200` aur `DtoPost` `201` deta hai, `{"name":"Meera","fee":40}` ke saath aur bina `id` ke.
- **Layer boundary.** `open-in-view=false` ke saath `ViewRow` aur `FormRow` ko service aur repository ke andar hi rakhein.

Agla chapter DTOs, pagination, `Location` header, `PUT` vs `PATCH`, caching, aur file upload ko ek complete CRUD API mein jodta hai.

## Practice

1. Maan lo `ViewRow` mein `@ManyToOne(fetch = FetchType.LAZY) DeskRow desk;` field hai, `open-in-view=false` hai, aur controller `CardView` ki jagah seedha `ViewRow` return karta hai. Jackson response serialize karte waqt kya hoga?

:::answer
Jackson band ho chuke Hibernate session ke bahar getDesk() call karega, jisse LazyInitializationException aayega aur HTTP response 500 se fail hoga. Service ke andar CardView mein map karne se JSON serialization lazy associations ko nahi chhooti.
:::

2. `DtoPost` mein agar client `{"name":"Asha","fee":60,"extra":"ignored"}` bheje, toh `DtoPost` kya return karega (Jackson ke default unknown-property behavior ke saath)?

:::answer
201 aur {"name":"Asha","fee":60}. CardForm mein sirf name aur fee hain, isliye extra kabhi FormRow ya CardOut mein copy nahi hota.
:::

## Interview Q&A

:::qa
REST controller se JPA entity seedha expose kyun nahi karni chahiye?
---
Chaar wajahon se: (1) over-posting—clients @RequestBody mein role ya id jaise protected fields bhej sakte hain; (2) LazyInitializationException—open-in-view=false par Jackson transaction ke bahar LAZY getters trigger karke crash hota hai; (3) passwordHash ya internal IDs leak hote hain; aur (4) API coupling—DB column rename karne se clients toot jaate hain.
:::

:::qa
Manual mapping aur MapStruct kab use karte hain?
---
Manual mapping (constructor ya Java record factory) 2–5 fields wale chhote DTOs ke liye explicit aur best hai, jaise DtoGet aur DtoPost mein. MapStruct (@Mapper(componentModel = "spring")) bade ya nested objects ke liye best hai kyunki yeh compile time par plain Java mapping code generate karta hai, zero reflection overhead ke saath.
:::

:::qa
Request DTO aur response DTO ko alag kyun rakhte hain jab fields same hon?
---
Requests aur responses alag-alag badalte hain: request DTO mein baad mein validation annotations ya write-only fields (password, couponCode) aa sakti hain, jabki response DTO mein server-generated fields (id, createdAt) ho sakti hain. Alag rakhne se accidental data leak rukta hai.
:::

:::qa
MapStruct runtime reflection mappers se kaise alag hai?
---
MapStruct compile time par annotation processor ki tarah chalta hai aur plain getter/setter ya constructor calls generate karta hai, jisse build time par hi missing fields pakdi jaati hain aur runtime reflection cost zero hoti hai.
:::

### Interview me ye bolo:

- "Main controller boundary par JPA entities kabhi expose nahi karta kyunki isse over-posting, `LazyInitializationException`, internal field leaks, aur DB-to-API coupling ka risk rehta hai."
- "Main request aur response DTOs ko alag Java `record`s rakhta hoon—chhote DTOs ke liye manual mapping aur bade/nested models ke liye **MapStruct** use karta hoon."
- "`open-in-view=false` ke saath saari DTO mapping service layer ke andar hoti hai, Jackson serialization se pehle."
