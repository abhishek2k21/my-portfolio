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

Parcel label aur warehouse shelf socho. Label par sirf wahi dikhta hai jo receiver ko chahiye; shelf record mein cost price, supplier, aur internal notes hote hain. Shelf record kabhi ship nahi hota.

Agar aap database entity ko seedha controller se return kar doge, toh uski internal `id`—aur aage judne wala har naya column—caller ke API contract mein aa jaayega. Caller ko sirf naam aur fee chahiye, database ka internal number nahi. Bina alag DTO object ke aapka HTTP response format aur database table ka structure ek hi cheez se bandh jaate hain.

Interviewer aapse request DTO, response DTO, haath se ki gayi field mapping, aur naam se MapStruct ke baare mein poochta hai.

Asli job mein screen par sirf naam aur fee dikhte hain, aur table ki `id` us screen ke contract ka hissa nahi hoti. Yahan `DtoGet` `200` ke saath `{"name":"Meera","fee":40}` deta hai, aur `DtoPost` `201` ke saath wahi JSON deta hai—sirf do lines ki manual mapping se. MapStruct neeche library option ki tarah naam aur code ke saath dikhaya gaya hai; chalne wala code manual rehta hai taaki har copied field dikhe.

## Definition

DTO (Data Transfer Object) ek chhota object hai jo aap API ke paar bhejte ho, aur yeh database entity se alag hota hai. Entity woh Java class hai jo database table ki row se judi rehti hai aur usme `id` hota hai, jabki DTO mein sirf wahi fields rakhe jaate hain jo caller ko chahiye.

Chhota example: GET ki response body `{"name":"Meera","fee":40}` hai, jisme `id` kahin nahi hai kyunki DTO mein `id` field hai hi nahi.

## How it works

### Response

`CardView` ek Java record hai jiske components ek fixed order mein likhe hain: pehle `name`, phir `fee`. Jackson library isi component order mein record ko JSON text mein likhti hai (aur JSON ko wapas record banati hai); kyunki isme koi `id` component nahi hai, JSON mein `id` nahi aati.

`ViewRow` database entity hai jisme `id`, `name`, aur `fee` teenon hain. `ViewService.one()` row ko save karta hai aur `new CardView(row.getName(), row.getFee())` return karta hai, isliye controller entity ke bajay `CardView` return karta hai. `DtoGet` `GET /card` ke liye status `200` aur yahi JSON body print karta hai.

Agar controller seedha `ViewRow` return karta toh body mein `id` (jaise `1`) bhi aa jaati, jo database ki apni cheez hai aur table khali shuru hone par badal sakti hai. `CardView` mein sirf `name` aur `fee` rakhne se API contract stable rehta hai. Rule pakka hai: entity ko kabhi seedha bahar mat bhejo. Teen wajah jo interviewer maanta hai: har naya column (password hash, internal flag) apne aap API mein leak ho jaayega; LAZY relationships (chapter 19) transaction ke bahar JSON serialization mein `LazyInitializationException` ya kabhi na khatam hone wale nested JSON se phat sakti hain; aur andar aate waqt JSON ko seedha entity par baandhne se client woh fields set kar sakta hai jo use kabhi chhune nahi chahiye, jaise `id` ya `role` flag (mass assignment). DTO dono dishaon mein allow-list hai.

### Request

`CardForm` woh record hai jo POST body se banta hai, aur `CardOut` woh record hai jo response mein wapas jaata hai—dono mein `name` aur `fee` hain, `id` nahi. `FormService.take()` `CardForm` se `FormRow` entity banata hai, use save karta hai, aur row ke getters se `CardOut` return karta hai. Chalne wale code mein saari mapping haath se ki gayi hai; neeche wala MapStruct naam wala library alternative hai, is course classpath par nahi hai.

`DtoPost` `Content-Type: application/json` header ke saath `{"name":"Meera","fee":40}` bhejta hai, jisse Spring Boot samajh jaata hai ki request bytes ko JSON maan kar `CardForm` mein badalna hai. Yeh `ResponseEntity.status(201)` se status `201` aur `CardOut` JSON body bhejta hai, aur entity kabhi bahar nahi jaati.

Yahan `server.port=0` ek random port chunta hai, HTTP isliye chalu hai kyunki yeh chapter asli endpoints test karta hai, H2 memory mein `create-drop` ke saath chalta hai, aur banner tatha logs band rakhe gaye hain taaki sirf status aur body saaf dikhein.

Bhale hi `CardForm` aur `CardOut` ke fields abhi ek jaise hon, dono ko alag types rakhna zaroori hai: kal ko request mein ek `note` field aa sakta hai jo response mein nahi dikhana ho, aur agar ek hi record dono kaam karega toh woh alag nahi reh paayega. Dhyan dein ki `DtoGet` view banane se pehle row save karta hai isliye table mein `id` banti hai, par printed output kabhi `row.getId()` ko nahi chhoota kyunki yeh contract sirf `name` aur `fee` ko lock karta hai.

### Manual mapping, aur naam se MapStruct

Chalne wala code haath se map karta hai: `new CardOut(row.getName(), row.getFee())`. Do fields, poori tarah dikhte hue, configure karne ko kuch nahi. Jab project mein darjanon DTOs hon, standard library MapStruct hai: tum mapper interface declare karte ho aur annotation processor compile time par copying code generate kar deta hai (runtime par reflection nahi, aur unmapped fields build fail kar sakte hain). Wahi do dishaein aisi dikhti hain (sirf snippet: MapStruct course pom mein nahi hai, isliye yeh page use chalata nahi):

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

`componentModel = "spring"` generated mapper ko Spring bean banata hai jise tum kisi service ki tarah inject karte ho. Field naam match karne chahiye (`name` se `name`), varna `@Mapping(source = "...", target = "...")` likhte ho. Interview line: do fields ke liye manual, jab mapping code kai DTOs mein dohraaye to MapStruct, aur dono haal mein entity andar rehti hai.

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
- Do fields ke liye MapStruct jodna, ya pachaas DTOs mein haath se mapping. Yahan manual, dohraaye to MapStruct; mapper ko test dono haal mein karo.
- POST pe `Content-Type: application/json` bhoolna. Bina header ke record nahi banta.
- `web-application-type=none` laga dena, phir HTTP band ho jaana.
- Id ko JSON contract mein lock karna, jab sample ka contract naam aur fee hai.

## Summary

- **View.** `CardView` mein name aur fee hain. GET body mein id nahi hai.
- **Status aur form.** `DtoGet` `200` hai; `DtoPost` `201` hai, kyunki code ne status set kiya. POST `CardForm` leta hai aur `CardOut` deta hai, text wahi hai.
- **Copy aur MapStruct.** Chalne wale code mein `name()` aur `fee()` haath se row pe jaate hain; DTOs badhne par `@Mapper(componentModel = "spring")` wahi copy compile time par generate karta hai. Yahan naam liya gaya hai, chalaya nahi gaya.
- **Kabhi bahar nahi.** Entity bahar jaaye to columns aur LAZY graphs leak hote hain; entity andar aaye to mass assignment hota hai. DTO allow-list hai.
- **Entity.** `ViewRow` aur `FormRow` table mein rehte hain. Wire pe nahi jaate.

Agla chapter student CRUD hai: validation, advice, aur ek transaction, H2 pe.

## Practice

1. Client `DtoPost` ko POST `{"name":"Ravi","fee":55}` karta hai. Mapping trace karo: har step par data kis object mein hai, aur exact response kya hai?

:::answer
Jackson `CardForm("Ravi", 55)` banata hai. `FormService.take` use haath se `FormRow` entity mein copy karke save karta hai; database ek id deta hai jo koi print nahi karta. Saved row wapas `CardOut("Ravi", 55)` mein map hoti hai, aur response 201 ke saath `{"name":"Ravi","fee":55}` hai. Entity controller boundary kabhi paar nahi karti.
:::

2. Agle mahine `FormRow` mein login kaam (chapter 25) ke liye `passwordHash` column judta hai. Controller ab bhi `CardOut` return karta hai. Hash leak hoga kya? Controller seedha `FormRow` return karta to kya hota?

:::answer
`CardOut` ke saath nahi: record mein sirf `name` aur `fee` hain, isliye Jackson woh field print kar hi nahi sakta jo hai hi nahi. Seedha `FormRow` return karne par `passwordHash` (aur `id`) apne aap JSON mein jud jaata, kyunki Jackson har getter serialize karta hai. Yahi chup chaap leak hai jis ke liye entity kabhi bahar nahi bhejte.
:::

## Interview Q&A

:::qa
Entity aur DTO alag kyun hain?
---
Entity table ki row hai uski id aur internal columns ke saath; DTO woh allow-list hai jo tum API ke paar bhejte ho. Entity return karne se har bhavishya ka column leak hota hai, LAZY serialization fail ho sakta hai, aur client andar aate waqt `id` jaise fields mass-assign kar sakta hai.
:::

:::qa
Manual mapping ya MapStruct?
---
Kuch fields ke liye manual: `new CardOut(row.getName(), row.getFee())` dikhta hai aur test hota hai. Jab mapping kai DTOs mein dohraaye to MapStruct: `@Mapper(componentModel = "spring")` compile time par copy code generate karta hai, runtime reflection ke bina.
:::

:::qa
Request aur response DTOs alag kyun?
---
Woh alag wajah se badalte hain. Request ek `note` le sakti hai jo response kabhi wapas nahi deta, aur response server field jod sakta hai jo client ko bhejna mana hai. Ek shared type dono dishaon ko ek doosre mein leak kar deta hai.
:::

:::qa
POST status 201 aur GET status 200 kyun hai?
---
`DtoGet` record normal tareeke se return karta hai, isliye 200. `DtoPost` `ResponseEntity.status(201)` set karta hai kyunki resource bana hai; body dono mein wahi JSON shape hai, kyunki status aur body alag facts hain.
:::

:::qa
Id response mein kab honi chahiye?
---
Jab caller ko agle GET ke liye woh chahiye ho aur woh stable ho, jaise aage wale CRUD chapter (23) mein. Tab bhi woh tumhare chune hue DTO field ki tarah jaati hai, kabhi isliye nahi ki entity seedha return ho gayi.
:::
