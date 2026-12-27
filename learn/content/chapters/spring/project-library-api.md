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

Library counter socho. Ek aadmi khidki par request leta hai, doosra rules check karta hai, teesra shelf par register rakhta hai. Koi ek teeno kaam nahi karta.

Ek class jo JSON parse kare, naam check kare, aur list rakhe, teen kaam ek jagah karti hai. Ab woh HTTP pe hai. Library ko controller, service, aur store chahiye. Interviewer woh teen chahta hai, un tools ke saath jo aapke paas pehle se hain: abhi database nahi. Asli job mein: Meera ka card 40 pe POST karo, phir index 0 se GET karke wapas lo, aur khali list pe GET 404 hai.

## Definition

Controller HTTP bolta hai. Service woh rule hai jise controller call karta hai. Store list rakhta hai. Card woh record hai jise aap pehle se JSON banate ho. Is project mein id list ka index hai, 0 se.

Aap store ko controller ke andar nahi rakhte. Controller service ko call karta hai. Service store ko call karti hai. Har request naya store nahi banati.

Chhota example: Meera POST karo, phir GET `/cards/0`. Lines 201, JSON, 200, aur wahi JSON hain.

## How it works

### Teen types

`Card` pe naam `@NotBlank` hai, validation chapter se. `CardStore` `@Repository` hai jisme `ArrayList` hai. `add` jodta hai. `find` null return karta hai jab index list se bahar ho. `CardService` `@Service` hai jo store constructor mein leti hai. Woh store pe `new` nahi karti. `Cards` `@RestController` hai. Woh service leti hai. POST `add` call karti hai aur 201 card ke saath return karti hai. GET `find` call karti hai. Null `LibraryMiss` mein 404 aur khali body banta hai. Mili card 200 aur JSON banti hai.

`LibraryApi` `{"name":"Meera","fee":40}` JSON content type ke saath post karta hai, status aur body print karta hai, phir `/cards/0` GET karta hai aur unhe bhi print karta hai. Chaar lines 201, JSON, 200, aur phir JSON hain. List ek process ke andar rehti hai. Doosri request card dekhti hai kyunki wahi server hai, doosra program nahi.

`LibraryMiss` wahi teen layers ke saath naya server start karta hai aur bina kuch store kiye `/cards/0` GET karta hai. Request poora rasta chalti hai: controller `Cards.one` service `CardService.find` ko call karta hai, service store `CardStore.find` ko. List khali hai isliye store null return karta hai, service null wapas deti hai, aur controller null ko 404 banata hai. Miss par koi layer gayab nahi hoti; sirf jawab badalta hai. Body khali hai kyunki `ResponseEntity.status(404).build()` JSON nahi bhejta. Sample sirf status print karta hai, isliye timestamp nahi. Advice us 404 ko bol sakti thi. Yeh project controller mein jawab deta hai, jo aap pehle se jaante ho. List bas khali hai.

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
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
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
public class LibraryMiss {
    public static void main(String[] args) throws Exception {
        // nothing was stored, so index 0 is missing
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
404
```

Pehla program ek process hai. POST Meera jodta hai. Id 0 hai kyunki list khali thi. GET 0 wahi card padhta hai. JSON milta hai kyunki Jackson woh record likhta hai jo store ne rakha. Doosra program kabhi post nahi karta. Index 0 range se bahar hai. Status 404, aur sample body print nahi karta. List database nahi hai. Process roko aur card gaya.

Khud try karo. Meera ke ek POST ke baad GET `/cards/0` kya return karta hai?

:::answer
Status 200 aur {"name":"Meera","fee":40}. Store ka pehla index 0 hai. Controller woh card return karta hai jo service ne dhoondha. Doosri process jo kabhi post na kare usi path pe 404 deti hai.
:::

## Common mistakes

- List controller ke andar rakhna aur use layer kehna. Na `LibraryApi` aisa karta hai na `LibraryMiss`; miss bhi controller, service, store se jaata hai.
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

1. Fresh server par POST `{"name":"Ravi","fee":55}` aata hai, phir GET `/cards/0`, phir GET `/cards/5`. Teen status codes order mein kya hain?

:::answer
201, phir 200, phir 404. POST Ravi ko controller, service, store se index 0 par jodta hai, isliye GET `/cards/0` use dhoondh leta hai. Index 5 ek-item list se bahar hai, store null return karta hai aur controller khali body ke saath 404 deta hai.
:::

2. Fresh server par bina POST ke client GET `/cards/3` karta hai. Call ko layer by layer trace karo. Client sirf status print kare to kya print hoga?

:::answer
Status 404. `Cards.one` `CardService.find(3)` ko call karta hai, woh `CardStore.find(3)` ko. List khali hai, store null return karta hai, aur controller `ResponseEntity.status(404).build()` return karta hai. Teenon layers chali; card bas hai hi nahi.
:::

## Interview Q&A

:::qa
Ek controller ki jagah teen types kyun?
---
Controller HTTP jaanta hai, service rule rakhti hai, store list ka malik hai. Inhe alag rakhne se baad mein database store `CardStore` ki jagah le sakta hai, status codes dobara likhe bina.
:::

:::qa
Is project mein id kya hai?
---
Woh list ka index hai, 0 se, isliye pehla POST index 0 hai aur GET `/cards/0` use 200 ke saath return karta hai. Woh database key nahi hai aur restart ke paar nahi bachta, isliye fresh server usi path par 404 deta hai.
:::

:::qa
Miss par layer by layer kya hota hai?
---
Controller service ko call karta hai, service store ko, aur store list se bahar wale index par null return karta hai. Controller us null ko asli 404 banata hai, khali body ke saath. Hit aur miss par layers wahi rehti hain; sirf jawab badalta hai.
:::

:::qa
404 ki body khali kyun hai?
---
`ResponseEntity.status(404).build()` koi body nahi bhejta, isliye na JSON hai na timestamp. Advice (chapter 15) error ko shabdon mein bol sakti thi, par yeh project controller mein imaan dari se jawab deta hai.
:::

:::qa
Naam blank ho to kya tootega?
---
`@Valid` aur `@NotBlank` POST ko `add` chalne se pehle 400 se rok dete hain, isliye khali card store nahi hota. Sahi naam, jaise Meera, normal rasta leta hai: POST par 201, phir GET par 200.
:::
