---
title: "Project: Library API"
slug: project-library-api
section: spring
description: Controller, service, aur in-memory store. POST Meera 201 aur card deta hai. GET 0 wahi card deta hai. Khali list 404 deti hai.
tags: [project, rest, layers]
template: concept
code: java
---

## Why it matters

Ek class jo JSON parse kare, naam check kare, aur list rakhe, teen kaam ek jagah karti hai. Ab woh HTTP pe hai. Library ko controller, service, aur store chahiye. Interviewer woh teen chahta hai, un tools ke saath jo aapke paas pehle se hain: abhi database nahi. Asli job mein: Meera ka card 40 pe POST karo, phir index 0 se GET karke wapas lo, aur khali list pe GET 404 hai.

## Definition

Layered API ko restaurant ki tarah samjho: waiter (`@RestController`) order leta aur plate laata hai, kitchen manager (`@Service`) kaam coordinate karta hai, aur pantry (`@Repository`) saman rakhti aur nikalti hai. Waiter dining room mein khana nahi pakata.

Controller HTTP bolta hai. Service woh rule hai jise controller call karta hai. Store list rakhta hai. Card woh record hai jise aap pehle se JSON banate ho. Is project mein id list ka index hai, 0 se.

Aap store ko controller ke andar nahi rakhte. Controller service ko call karta hai. Service store ko call karti hai. Har request naya store nahi banati.

Chhota example: Meera POST karo, phir GET `/cards/0`. Lines 201, JSON, 200, aur wahi JSON hain.

## How it works

### Teen types

`Card` pe naam `@NotBlank` hai, validation chapter se. `CardStore` `@Repository` hai jisme `ArrayList` hai. `add` jodta hai. `find` null return karta hai jab index list se bahar ho. `CardService` `@Service` hai jo store constructor mein leti hai. Woh store pe `new` nahi karti. `Cards` `@RestController` hai. Woh service leti hai. POST `add` call karti hai aur 201 card ke saath return karti hai. GET `find` call karti hai. Null `LibraryMiss` mein 404 aur khali body banta hai. Mili card 200 aur JSON banti hai.

`LibraryApi` `{"name":"Meera","fee":40}` JSON content type ke saath post karta hai, status aur body print karta hai, phir `/cards/0` GET karta hai aur unhe bhi print karta hai. Chaar lines 201, JSON, 200, aur phir JSON hain. List ek process ke andar rehti hai. Doosri request card dekhti hai kyunki wahi server hai, doosra program nahi.

`LibraryMiss` naya server start karta hai aur bina kuch store kiye `/cards/0` GET karta hai, aur isme bhi poori `Cards` (`@RestController`) -> `CardService` (`@Service`) -> `CardStore` (`@Repository`) chain wired rehti hai. `find` null lautata hai. Status 404 hai. Body khali hai kyunki `ResponseEntity.status(404).build()` JSON nahi bhejta. Sample sirf status print karta hai, isliye timestamp nahi. Advice us 404 ko bol sakti thi. Yeh project controller mein jawab deta hai, jo aap pehle se jaante ho. List bas khali hai.

`pom.xml` mein Boot 4.2.0 `spring-boot-starter-webmvc` use karta hai (Boot 3 `spring-boot-starter-web` use karta hai) aur `spring-boot-starter-validation` saath mein:

```xml
<!-- Spring Boot 4.2.0 (Boot 3 mein spring-boot-starter-web) -->
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-webmvc</artifactId>
</dependency>
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-validation</artifactId>
</dependency>
```

### Yahan kya nahi hai

Database nahi hai. Process rukte hi list mar jati hai. In-memory store ka yahi point hai: aap layers dekh sakte ho bina aise server ke jo aapne install na kiya ho. Course ka agla hissa wahi card H2 mein rakhega. Password, profile, ya token mat jodo. Woh baad ke chapters hain. Yeh project JSON, validation, status codes, aur constructor injection use karta hai. Aur kuch nahi.

Id index hai, database key nahi. Pehla card POST karo to id 0 hai. Sample mein doosra card nahi. GET 0 Meera hai. Khali list pe GET 0 404 hai.

| | controller | service | store |
| --- | --- | --- | --- |
| Kya hai | HTTP andar aur bahar | Woh call jo khidki karti hai | List |
| Syntax | `@RestController` `Cards` | `@Service` `CardService` | `@Repository` `CardStore` |
| Kab use karo | Status aur JSON | Card ko aage dena | `ArrayList` add aur find |
| Speed ya memory | Ek bean | Ek bean | List process mein rehti hai |
| Common pitfall | Parse aur store ek hi class mein | Store pe `new` | Index ko permanent id maan lena |

Kaun sa chunoon? HTTP controller mein, aage dena service mein, list store mein. Context unhe jodta hai. `main` sirf Boot start karti hai aur client banti hai.

## Example

Save aur read, phir khali list. Lines guess karo.

```java LibraryApi.java run
package dev.learn.library;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.util.ArrayList;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Repository;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

@SpringBootApplication
public class LibraryApi {
    public static void main(String[] args) throws Exception {
        // one server: create Meera, then read index 0
        System.setProperty("server.port", "0");
        System.setProperty("spring.main.banner-mode", "off");
        System.setProperty("logging.level.root", "OFF");
        System.setProperty("spring.main.log-startup-info", "false");
        try (var ctx = SpringApplication.run(LibraryApi.class, args)) {
            String port = ctx.getEnvironment().getProperty("local.server.port");
            HttpClient client = HttpClient.newHttpClient();
            HttpRequest post = HttpRequest.newBuilder(URI.create("http://127.0.0.1:" + port + "/cards"))
                    .header("Content-Type", "application/json")
                    .POST(HttpRequest.BodyPublishers.ofString("{\"name\":\"Meera\",\"fee\":40}"))
                    .build();
            HttpResponse<String> made = client.send(post, HttpResponse.BodyHandlers.ofString());
            System.out.println(made.statusCode());
            System.out.println(made.body());
            HttpResponse<String> got = client.send(
                    HttpRequest.newBuilder(URI.create("http://127.0.0.1:" + port + "/cards/0")).build(),
                    HttpResponse.BodyHandlers.ofString());
            System.out.println(got.statusCode());
            System.out.println(got.body());
        }
    }
}

@RestController
class Cards {
    private final CardService cards;

    Cards(CardService cards) {
        this.cards = cards;
    }

    @PostMapping("/cards")
    ResponseEntity<Card> add(@Valid @RequestBody Card card) {
        cards.add(card);
        return ResponseEntity.status(201).body(card);
    }

    @GetMapping("/cards/{id}")
    ResponseEntity<Card> one(@PathVariable("id") int id) {
        Card card = cards.find(id);
        if (card == null) {
            return ResponseEntity.status(404).build();
        }
        return ResponseEntity.ok(card);
    }
}

@Service
class CardService {
    private final CardStore store;

    CardService(CardStore store) {
        this.store = store;
    }

    void add(Card card) {
        store.add(card);
    }

    Card find(int id) {
        return store.find(id);
    }
}

@Repository
class CardStore {
    private final ArrayList<Card> cards = new ArrayList<Card>();

    void add(Card card) {
        cards.add(card);
    }

    Card find(int id) {
        if (id < 0 || id >= cards.size()) {
            return null;
        }
        return cards.get(id);
    }
}

record Card(@NotBlank String name, int fee) {}
```

**Expected output**

```output
201
{"name":"Meera","fee":40}
200
{"name":"Meera","fee":40}
```

```java LibraryMiss.java run
package dev.learn.library;

import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.util.ArrayList;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Repository;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RestController;

@SpringBootApplication
public class LibraryMiss {
    public static void main(String[] args) throws Exception {
        // nothing was stored, so index 0 is missing through controller -> service -> repository
        System.setProperty("server.port", "0");
        System.setProperty("spring.main.banner-mode", "off");
        System.setProperty("logging.level.root", "OFF");
        System.setProperty("spring.main.log-startup-info", "false");
        try (var ctx = SpringApplication.run(LibraryMiss.class, args)) {
            String port = ctx.getEnvironment().getProperty("local.server.port");
            HttpResponse<String> res = HttpClient.newHttpClient().send(
                    HttpRequest.newBuilder(URI.create("http://127.0.0.1:" + port + "/cards/0")).build(),
                    HttpResponse.BodyHandlers.ofString());
            System.out.println(res.statusCode());
        }
    }
}

@RestController
class Cards {
    private final CardService cards;

    Cards(CardService cards) {
        this.cards = cards;
    }

    @GetMapping("/cards/{id}")
    ResponseEntity<Card> one(@PathVariable("id") int id) {
        Card card = cards.find(id);
        if (card == null) {
            return ResponseEntity.status(404).build();
        }
        return ResponseEntity.ok(card);
    }
}

@Service
class CardService {
    private final CardStore store;

    CardService(CardStore store) {
        this.store = store;
    }

    Card find(int id) {
        return store.find(id);
    }
}

@Repository
class CardStore {
    private final ArrayList<Card> cards = new ArrayList<Card>();

    Card find(int id) {
        if (id < 0 || id >= cards.size()) {
            return null;
        }
        return cards.get(id);
    }
}

record Card(String name, int fee) {}
```

**Expected output**

```output
404
```

Pehla program ek process hai. POST Meera jodta hai. Id 0 hai kyunki list khali thi. GET 0 wahi card padhta hai. JSON milta hai kyunki Jackson woh record likhta hai jo store ne rakha. Doosra program kabhi post nahi karta. Index 0 range se bahar hai. Status 404, aur sample body print nahi karta. List database nahi hai. Process roko aur card gaya.

Khud try karo. Meera ke ek POST ke baad GET `/cards/0` kya return karta hai?

:::answer
Status 200 aur {"name":"Meera","fee":40}. Store ka pehla index 0 hai. Controller woh card return karta hai jo service ne dhoondha. Doosri process jo kabhi post na kare usi path pe 404 deti hai.
:::

## Common mistakes

- List controller ke andar rakhna aur use layer kehna. `LibraryApi` aisa nahi karta.
- Yeh ummeed ki card nayi process mein bache. Doosra program khali start hota hai.
- JSON mein timestamp. Card naam aur fee hai.
- Index ko permanent database id maan lena. Woh list ki position hai.
- `@Valid` bhoolna, isliye khali naam store ho.
- 404 ki body print karna jo aapne nahi likhi. `LibraryMiss` sirf status print karta hai.

## Summary

- **Layers.** Controller, service, aur store. Context constructors jodta hai.
- **Create.** POST Meera 201 aur `{"name":"Meera","fee":40}` hai.
- **Read.** Usi process mein GET `/cards/0` 200 aur wahi JSON hai.
- **Khali.** Naya server index 0 pe 404 deta hai.
- **Memory.** List process ke saath mar jati hai. Database course ka agla hissa hai.

Agla chapter OpenAPI hai, is API ka likha hua contract. Uske baad version aata hai. Phir entity card ko H2 mein rakhegi.

## Practice

1. `LibraryApi` `{"name":"Rohan","fee":75}` post karta hai aur phir `/cards/0` GET karta hai. Chaar lines kya hain?

:::answer
`201`, phir `{"name":"Rohan","fee":75}`, phir `200`, phir wahi JSON. POST card ko `Cards -> CardService -> CardStore` ke zariye jodta hai aur `201` lautata hai. Id `0` hai kyunki woh pehla element hai. GET usi server mein us index ko use karta hai. Jackson `name` phir `fee` likhta hai.
:::

2. `LibraryMiss` khali store par `/cards/5` GET karta hai. Kaun se layers chalte hain, aur kya print hota hai?

:::answer
Teeno layers chalte hain (`Cards.one` -> `CardService.find` -> `CardStore.find`), `CardStore.find(5)` `null` lautata hai, `Cards.one` `ResponseEntity.status(404).build()` deta hai, aur bina body ke `404` print hota hai.
:::

## Interview Q&A

:::qa
Ek controller ki jagah teen types kyun?
---
Controller HTTP jaanta hai: paths, status, JSON. Service woh method hai jo controller call karta hai. Store ArrayList ka malik hai. LibraryApi unhe constructor se jodta hai, aur context unhe banata hai. Jo controller list bhi rakhe woh teen kaam ek class mein karta hai, web pe. Unhe todna ka matlab baad ka database store CardStore ki jagah le sake, status codes dobara likhe bina.
:::

:::qa
Id kya hai?
---
List ka index, 0 se. Pehla POST index 0 hai. GET /cards/0 woh card 200 ke saath return karta hai. Woh database key nahi aur restart ke paar stable nahi. LibraryMiss nayi process start karta hai, list khali hai, aur wahi path 404 hai. Jab H2 aayega, id database se aayegi. Tab tak yeh mat samjho ki index bacha rehta hai.
:::

:::qa
Yeh project kaun se pehle chapters use karta hai?
---
Constructor injection aur teen stereotypes. JSON records aur Content-Type application/json. @NotBlank aur @Valid. ResponseEntity 201 aur 404. Woh profile, database, security, ya advice use nahi karta. 404 controller se return hota hai. Advice available rehti hai. Project usi ke andar rehta hai jo aap chala chuke ho.
:::

:::qa
LibraryMiss mein 404 ki body khali kyun hai?
---
ResponseEntity.status(404).build() koi body nahi bhejta. Sample status print karta hai, 404, aur ruk jata hai. Khali body mein timestamp nahi ho sakta. Pichhle chapter ka AdviceMiss {"error":"missing"} bhejta tha. Dono imaan daar hain. Yeh project status dikhata hai. Woh doosri error shape nahi ghadta.
:::

:::qa
Naam khali ho to kya tootta hai?
---
@Valid aur @NotBlank POST ko add se pehle reject karte hain. Status 400 hai, jo validation chapter pehle se print kar chuka hai. LibraryApi Meera bhejta hai, isliye jo raasta aap dekhte ho woh 201 phir 200 hai. Khali naam index 0 pe store nahi hota. List ko khali card nahi milta jise GET baad mein return kare.
:::

### Interview me ye bolo:
- "HTTP status codes aur `@Valid` `@RestController` mein rakho, business rules `@Service` mein, aur data access `@Repository` mein—`404` miss path par bhi controller service aur repository ke zariye hi jaata hai."
- "Teeno layers mein constructor injection use karo taaki dependencies saaf rahein aur baad mein `CardStore` ko JPA repository se badalna aasan ho."
- "In-memory `ArrayList` ke indexes process restart hote hi khatam ho jaate hain; permanent IDs agle JPA chapters mein database se aayengi."
