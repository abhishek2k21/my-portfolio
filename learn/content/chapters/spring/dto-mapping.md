---
title: DTO aur mapping
slug: dto-mapping
section: spring
description: GET body name aur fee hai, id nahi. POST 201 pe wahi shape wapas aati hai.
tags: [dto, mapping, jackson]
template: concept
code: java
---

## Why it matters

Entity ko seedha response mein bhejoge to id, aur baad mein koi naya column, caller ke contract mein aa jaata hai. Caller ko naam aur fee chahiye. Database ka number uska kaam nahi. Interviewer request DTO, response DTO, aur haath se mapping maangta hai. Asli job mein desk ki slip pe Meera aur 40 hain. Register ki line pe id bhi hai, slip pe nahi. `DtoGet` `200` aur `{"name":"Meera","fee":40}` deta hai. `DtoPost` `201` aur wahi text deta hai. Mapping library nahi hai. Do lines kaafi hain.

## Definition

DTO woh shape hai jo wire pe jaati hai. Entity woh row hai jo table mein rehti hai. Dono ka record alag hai.

Slip aur register socho. Slip student ke haath mein hai, naam aur fee. Register clerk ke paas hai, usme id bhi hai. Aap slip dete ho, register nahi.

Chhota example: GET body `{"name":"Meera","fee":40}` hai. Id us text mein nahi hai.

## How it works

### Response

`CardView` record hai, components `name` phir `fee`. Jackson usi order mein likhta hai. Id component nahi hai, isliye JSON mein id nahi aati. `ViewRow` entity hai. Uske paas `id`, `name`, aur `fee` hain. `ViewService.one` row save karta hai aur `new CardView(row.getName(), row.getFee())` return karta hai. Controller `CardView` return karta hai, entity nahi. `DtoGet` GET `/card` pe status `200` aur body wahi JSON print karta hai.

Agar controller `ViewRow` return karta, to body mein id bhi hoti, jaise `1`. Yeh chapter woh contract nahi chahta. Id database ki hai. Agle request pe woh number badal sakta hai agar table khali shuru ho. Name aur fee stable hain. Isliye view mein wahi do fields hain.

### Request

`CardForm` woh record hai jo POST body se banta hai. `CardOut` woh record hai jo wapas jaata hai. Dono pe `name` aur `fee` hain, id nahi. `FormService.take` form se `FormRow` banata hai, save karta hai, aur `CardOut` return karta hai. Copy haath se hai: `form.name()`, `form.fee()`, phir row ke getters. Koi mapper library classpath pe nahi hai. Library tab jodna jab uske tests hon. Yeh chapter nahi jodta.

`DtoPost` `Content-Type: application/json` ke saath `{"name":"Meera","fee":40}` bhejta hai. Bina header ke Boot record nahi banata. Status `201` hai, kyunki `ResponseEntity.status(201)` hai. Body wahi JSON hai. Entity bahar nahi gayi.

`server.port=0` random port hai. `web-application-type=none` yahan nahi hai, kyunki HTTP chahiye. H2 memory hai. `create-drop` hai. Banner aur log band hain, taaki status aur body ke alawa kuch na chhupe.

`CardForm` aur `CardOut` ke fields ek jaise hain, phir bhi do types hain. Request kal `note` le sakti hai jab response use na dikhaye. Ek hi record dono kaam ke liye rakhoge to woh alag hona band ho jaata hai. Copy ki jagah entity return karna chhota lagta hai, aur id contract mein aa jaati hai. `DtoGet` view banane se pehle row save karta hai, isliye table mein id hai. Print us id ko nahi chhuta. Log mein `row.getId()` mat daalna. Pehli run pe `1` hota hai, doosri shape pe nahi, aur yeh chapter woh number lock nahi karta. Lock naam aur fee hai.

| | entity | DTO |
| --- | --- | --- |
| Kya hai | Row, id ke saath | Wire pe naam aur fee |
| Syntax | `@Entity class ViewRow` | `record CardView(String name, int fee)` |
| Kab use karo | save aur find | HTTP body |
| Speed ya memory | Persistence object | Chhota record |
| Common pitfall | Controller se return kar dena | Field copy karna bhoolna |

Kaun sa chunoon? Service ke andar entity. Controller ke kinare DTO. `DtoGet` aur `DtoPost` dono `{"name":"Meera","fee":40}` print karte hain. Id un lines mein nahi hai.

Agla chapter in pieces ko ek CRUD API mein jodega: validation, advice, aur ek transactional method. Security abhi nahi.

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

Khud try karo. Id body mein kyun nahi aati?

:::answer
CardView aur CardOut mein sirf name aur fee hain. Jackson wahi components likhta hai. Entity ki id service ke andar rehti hai. Controller entity return nahi karta, isliye 1 JSON mein nahi hai.
:::

## Common mistakes

- Entity ko controller se return karna. Id body mein aa jaati hai.
- Request DTO aur entity ko ek hi type bana dena.
- Mapper library jodna bina test ke. Yahan copy do lines hai.
- POST pe `Content-Type: application/json` bhoolna.
- `web-application-type=none` laga dena, phir HTTP band ho jaana.
- Id ko JSON contract mein lock karna, jab sample ka contract naam aur fee hai.

## Summary

- **View.** `CardView` mein name aur fee hain. GET body mein id nahi hai.
- **Status.** `DtoGet` `200` hai. `DtoPost` `201` hai.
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
Entity table hai, id ke saath. DTO wire hai, name aur fee. DtoGet ViewRow save karta hai aur CardView return karta hai. Body {"name":"Meera","fee":40} hai, id nahi. Agar entity bahar jaati, to id contract ban jaati. Agle column se caller bhi badal jaata. Service ke andar entity rakho. Controller DTO de.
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
