---
title: DTO aur mapping
slug: dto-mapping
section: spring
description: DTO woh chhota object hai jo aap API ke paar bhejte ho, database ki entity nahi.
tags: [dto, mapping, jackson]
template: concept
code: java
---

## Why it matters

Agar aap database entity ko seedha controller se return kar doge, toh uski internal `id`—aur aage judne wala har naya column—caller ke API contract mein aa jaayega. Caller ko sirf naam aur fee chahiye, database ka internal number nahi. Bina alag DTO object ke aapka HTTP response format aur database table ka structure ek hi cheez se bandh jaate hain.

Interviewer aapse request DTO, response DTO, aur haath se ki gayi field mapping (ek object se doosre object mein fields copy karna) ke baare mein poochta hai.

Asli job mein screen par sirf naam aur fee dikhte hain, aur table ki `id` us screen ke contract ka hissa nahi hoti. Yahan `DtoGet` `200` ke saath `{"name":"Meera","fee":40}` deta hai, aur `DtoPost` `201` ke saath wahi JSON deta hai—bina kisi mapping library ke, sirf do lines ki manual mapping se.

## Definition

DTO (Data Transfer Object) ek chhota object hai jo aap API ke paar bhejte ho, aur yeh database entity se alag hota hai. Entity woh Java class hai jo database table ki row se judi rehti hai aur usme `id` hota hai, jabki DTO mein sirf wahi fields rakhe jaate hain jo caller ko chahiye.

Chhota example: GET ki response body `{"name":"Meera","fee":40}` hai, jisme `id` kahin nahi hai kyunki DTO mein `id` field hai hi nahi.

## How it works

### Response

`CardView` ek Java record hai jiske components ek fixed order mein likhe hain: pehle `name`, phir `fee`. Jackson library isi component order mein record ko JSON text mein likhti hai (aur JSON ko wapas record banati hai); kyunki isme koi `id` component nahi hai, JSON mein `id` nahi aati.

`ViewRow` database entity hai jisme `id`, `name`, aur `fee` teenon hain. `ViewService.one()` row ko save karta hai aur `new CardView(row.getName(), row.getFee())` return karta hai, isliye controller entity ke bajay `CardView` return karta hai. `DtoGet` `GET /card` ke liye status `200` aur yahi JSON body print karta hai.

Agar controller seedha `ViewRow` return karta toh body mein `id` (jaise `1`) bhi aa jaati, jo database ki apni cheez hai aur table khali shuru hone par badal sakti hai. `CardView` mein sirf `name` aur `fee` rakhne se API contract stable rehta hai.

### Request

`CardForm` woh record hai jo POST body se banta hai, aur `CardOut` woh record hai jo response mein wapas jaata hai—dono mein `name` aur `fee` hain, `id` nahi. `FormService.take()` `CardForm` se `FormRow` entity banata hai, use save karta hai, aur row ke getters se `CardOut` return karta hai. Yahan saari mapping haath se ki gayi hai aur classpath par koi mapper library nahi hai.

`DtoPost` `Content-Type: application/json` header ke saath `{"name":"Meera","fee":40}` bhejta hai, jisse Spring Boot samajh jaata hai ki request bytes ko JSON maan kar `CardForm` mein badalna hai. Yeh `ResponseEntity.status(201)` se status `201` aur `CardOut` JSON body bhejta hai, aur entity kabhi bahar nahi jaati.

Yahan `server.port=0` ek random port chunta hai, HTTP isliye chalu hai kyunki yeh chapter asli endpoints test karta hai, H2 memory mein `create-drop` ke saath chalta hai, aur banner tatha logs band rakhe gaye hain taaki sirf status aur body saaf dikhein.

Bhale hi `CardForm` aur `CardOut` ke fields abhi ek jaise hon, dono ko alag types rakhna zaroori hai: kal ko request mein ek `note` field aa sakta hai jo response mein nahi dikhana ho, aur agar ek hi record dono kaam karega toh woh alag nahi reh paayega. Dhyan dein ki `DtoGet` view banane se pehle row save karta hai isliye table mein `id` banti hai, par printed output kabhi `row.getId()` ko nahi chhoota kyunki yeh contract sirf `name` aur `fee` ko lock karta hai.

| | entity | DTO |
| --- | --- | --- |
| Kya hai | Row, id ke saath | Wire pe naam aur fee |
| Syntax | `@Entity class ViewRow` | `record CardView(String name, int fee)` |
| Kab use karo | save aur find | HTTP body |
| Speed ya memory | Persistence object | Chhota record |
| Common pitfall | Controller se return kar dena | Field copy karna bhoolna |

Kaun sa chunoon? Service aur repository ke andar entity rakho, aur controller ke edge par DTO use karo. `DtoGet` aur `DtoPost` dono `{"name":"Meera","fee":40}` print karte hain, aur `id` un lines mein nahi aati.

Agla chapter in sab cheezon ko ek complete CRUD API mein jodega: validation, controller advice, aur ek transactional method (security se pehle).

## Example

Pehle GET jo view banata hai. Phir POST jo form leta hai. Guess: `200` aur JSON, phir `201` aur wahi JSON.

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

`DtoGet` row save karta hai aur view return karta hai. Status aam return pe `200` hai. Body mein id nahi, kyunki record mein id nahi. `DtoPost` form ko row banata hai aur `CardOut` ko `201` ke saath bhejta hai. Header JSON hai. Dono bodies ek jaise hain: name phir fee.

Line by line, `DtoGet` context start karta hai, port padhta hai, aur GET `/card` bhejta hai. Service Meera aur `40` save karti hai, phir sirf name aur fee copy karti hai. Jackson wahi do fields likhta hai. `DtoPost` wahi JSON POST karta hai, `Content-Type` set karta hai, aur status `201` print karta hai. Entity ki id dono prints mein nahi aati.

Khud try karo. Id body mein kyun nahi aati?

:::answer
CardView aur CardOut mein sirf name aur fee hain. Jackson wahi components likhta hai. Entity ki id service ke andar rehti hai. Controller entity return nahi karta, isliye 1 JSON mein nahi hai.
:::

## Common mistakes

- Entity ko controller se return karna. Id body mein aa jaati hai.
- Request DTO aur entity ko ek hi type bana dena. Kal ek extra field contract ko badal deti hai.
- Mapper library jodna bina test ke. Yahan copy do lines hai, aur woh nazar aati hai.
- POST pe `Content-Type: application/json` bhoolna. Bina header ke record nahi banta.
- `web-application-type=none` laga dena, phir HTTP band ho jaana.
- Id ko JSON contract mein lock karna, jab sample ka contract naam aur fee hai.

## Summary

- **View.** `CardView` mein name aur fee hain. GET body mein id nahi hai.
- **Status.** `DtoGet` `200` hai. `DtoPost` `201` hai, kyunki code ne status set kiya.
- **Form.** POST `CardForm` leta hai aur `CardOut` deta hai. Text wahi hai.
- **Copy.** `name()` aur `fee()` haath se row pe jaate hain. Library nahi hai.
- **Entity.** `ViewRow` aur `FormRow` table mein rehte hain. Wire pe nahi jaate.

Agla chapter student CRUD hai: validation, advice, aur ek transaction, H2 pe.

## Practice

1. `DtoGet` kya print karta hai?

:::answer
200 phir {"name":"Meera","fee":40}. Service row save karta hai aur CardView return karta hai. Jackson name phir fee likhta hai. Id record mein nahi hai, isliye body mein nahi hai.
:::

2. `DtoPost` entity kyun return nahi karta?

:::answer
FormService CardOut banata hai, FormRow nahi. ResponseEntity 201 ke saath us record ko bhejta hai. Entity ki id caller ko nahi chahiye. Body wahi JSON hai jo GET ne dikhayi, status alag hai.
:::

## Interview Q&A

:::qa
Entity aur DTO alag kyun hain?
---
Entity table ki row hai, id ke saath. DTO woh chhota object hai jo API ke paar jaata hai, entity nahi. DtoGet ViewRow save karta hai aur CardView return karta hai. Body {"name":"Meera","fee":40} hai, id nahi. Agar entity bahar jaati, to id contract ban jaati. Agle column se caller bhi badal jaata. Service ke andar entity rakho. Controller DTO de.
:::

:::qa
Mapping library kyun nahi?
---
Copy do calls hai: getName aur getFee, ya form.name aur form.fee. DtoPost wahi karta hai. Library tab jodni hai jab uske tests is project mein chalain. Yeh chapter nahi jodta. Haath ki copy dikhti hai, isliye bhooli hui field nazar aati hai. CardOut mein id hai hi nahi, isliye copy usse chhod hi nahi sakti.
:::

:::qa
POST ka status 201 aur GET ka 200 kyun hai?
---
DtoGet method record return karti hai, isliye status 200 hai. DtoPost ResponseEntity.status(201) set karta hai, kyunki resource bani. Body dono mein wahi JSON hai. Status aur body alag hain. 201 isliye nahi hai kyunki JSON hai. 201 isliye hai kyunki code ne use set kiya.
:::

:::qa
Content-Type kyun zaroori hai?
---
DtoPost application/json bhejta hai. Boot us header pe Jackson se CardForm banata hai. Bina header ke body record nahi banti, aur 201 wala JSON nahi milta. GET ko yeh header nahi chahiye, kyunki server likh raha hai. POST pe client ko kehna padta hai ki bytes JSON hain.
:::

:::qa
Id ko response mein kab rakho?
---
Jab caller ko wahi number agle GET ke liye chahiye, aur woh number stable ho. Is chapter ka contract naam aur fee hai, isliye id record mein nahi hai. Agle capstone mein id aa sakti hai, kyunki wahan GET by id hai. Yahan DtoGet aur DtoPost dono id chhupate hain. Entity pe id phir bhi hai, kyunki table ko number chahiye.
:::
