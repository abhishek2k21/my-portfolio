---
title: "Project: Library API"
slug: project-library-api
section: spring
description: A controller, a service, and an in-memory store. POST Meera returns 201 and the card. GET 0 returns the same card. An empty list returns 404.
tags: [project, rest, layers]
template: concept
code: java
---

## Why it matters

Think of a library counter. One person takes your request at the window, a second person checks the rules, and a third keeps the register on the shelf. No one does all three jobs.

A single class that parses JSON, checks the name, and keeps the list does three jobs in one place. Now those jobs sit on HTTP. The library needs a controller, a service, and a store. Interviewers want those three, with only the tools you already have: no database yet. Where you'll see this in a real job: POST a card for Meera at 40, then GET it back by the index 0, and GET on an empty list is 404.

## Definition

The controller speaks HTTP. The service is the rule the controller calls. The store holds the list. A card is the record you already turn into JSON. The id in this project is the list index, starting at 0.

You do not keep the store inside the controller. The controller calls the service. The service calls the store. Each request does not build a new store.

Tiny example: POST Meera, then GET `/cards/0`. The lines are 201, the JSON, 200, and the same JSON.

## How it works

### Three types

`Card` is `@NotBlank` on the name, from the validation chapter. `CardStore` is a `@Repository` with an `ArrayList`. `add` appends. `find` returns null when the index is outside the list. `CardService` is a `@Service` that takes the store in its constructor. It does not call `new` on the store. `Cards` is the `@RestController`. It takes the service. POST calls `add` and returns 201 with the card. GET calls `find`. Null becomes 404 with an empty body in `LibraryMiss`. A found card becomes 200 and the JSON.

`LibraryApi` posts `{"name":"Meera","fee":40}` with the JSON content type, prints the status and the body, then GETs `/cards/0` and prints those too. The four lines are 201, the JSON, 200, and the JSON again. The list lives inside one process. The second request sees the card because it is the same server, not a second program.

`LibraryMiss` starts a fresh server with the same three layers and GETs `/cards/0` with nothing stored. The request still travels the full path: controller `Cards.one` calls service `CardService.find`, which calls store `CardStore.find`. The store returns null because the list is empty, the service passes null back, and the controller turns null into 404. A miss does not delete a layer; only the answer changes. The body is empty because `ResponseEntity.status(404).build()` sends no JSON. The sample prints only the status, so there is no timestamp. Advice could phrase that 404. This project answers in the controller, which you already know how to do. The list is simply empty.

### What is not here

There is no database. The list dies when the process stops. That is the point of an in-memory store: you can see the layers without a server you did not install. The next part of the course puts the same card in H2. Do not add a password, a profile, or a token. Those are later chapters. This project uses JSON, validation, status codes, and constructor injection. Nothing else.

The id is the index, not a database key. POST the first card and the id is 0. There is no second card in the sample. GET 0 is Meera. GET 0 on an empty list is 404.

| | controller | service | store |
| --- | --- | --- | --- |
| What it is | HTTP in and out | The call the window makes | The list |
| Syntax | `@RestController` `Cards` | `@Service` `CardService` | `@Repository` `CardStore` |
| When to use | Status and JSON | Passing the card through | `ArrayList` add and find |
| Performance or memory | One bean | One bean | The list lives in the process |
| Common pitfall | Parsing and storing in the same class | Calling `new` on the store | Treating the index as a permanent id |

Which one should you pick? Keep HTTP in the controller, the pass-through in the service, and the list in the store. The context wires them. `main` only starts Boot and acts as the client.

## Example

Save and read, then an empty list. Guess the lines.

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

The first program is one process. POST appends Meera. The id is 0 because the list was empty. GET 0 reads that same card. The JSON matches because Jackson writes the record the store kept. The second program never posts. Index 0 is out of range. Status 404, and the sample does not print a body. The list is not a database. Stop the process and the card is gone.

Try it yourself. After one POST of Meera, what does GET `/cards/0` return?

:::answer
Status 200 and {"name":"Meera","fee":40}. The store's first index is 0. The controller returns the card the service found. A second process that never posted returns 404 for the same path.
:::

## Common mistakes

- Keeping the list inside the controller and calling that a layer. Neither `LibraryApi` nor `LibraryMiss` does; the miss also goes controller, service, store.
- Expecting the card to survive a new process. The second program starts empty.
- Using a timestamp in the JSON. The card is name and fee.
- Treating the index as a permanent database id. It is the list position.
- Forgetting `@Valid`, so a blank name is stored.
- Printing a 404 body you did not write. `LibraryMiss` prints the status only.

## Summary

- **Layers.** Controller, service, and store. The context wires the constructors.
- **Create.** POST Meera is 201 and `{"name":"Meera","fee":40}`.
- **Read.** GET `/cards/0` in that same process is 200 and the same JSON.
- **Empty.** A fresh server returns 404 for index 0.
- **Memory.** The list dies with the process. A database is the next part of the course.

The next chapter is OpenAPI, the written contract for this API. A version chapter follows it. Then an entity keeps the card in H2.

## Practice

1. A fresh server gets POST `{"name":"Ravi","fee":55}`, then GET `/cards/0`, then GET `/cards/5`. What are the three status codes, in order?

:::answer
201, then 200, then 404. The POST appends Ravi at index 0 through controller, service, and store, so GET `/cards/0` finds him. Index 5 is outside the one-item list, so the store returns null and the controller answers 404 with an empty body.
:::

2. On a fresh server with no POST, a client GETs `/cards/3`. Trace the call layer by layer. What is printed if the client prints only the status?

:::answer
Status 404. `Cards.one` calls `CardService.find(3)`, which calls `CardStore.find(3)`. The list is empty, so the store returns null, and the controller returns `ResponseEntity.status(404).build()`. All three layers ran; the card simply does not exist.
:::

## Interview Q&A

:::qa
Why three types instead of one controller?
---
The controller knows HTTP, the service holds the rule, and the store owns the list. Splitting them means a database store can replace `CardStore` later without rewriting the status codes.
:::

:::qa
What is the id in this project?
---
It is the list index, starting at 0, so the first POST is index 0 and GET `/cards/0` returns it with 200. It is not a database key and does not survive a restart, which is why a fresh server answers 404 for the same path.
:::

:::qa
What happens on a miss, layer by layer?
---
The controller calls the service, the service calls the store, and the store returns null for an index outside the list. The controller turns that null into a real 404 with an empty body. The layers are the same on a hit and a miss; only the answer changes.
:::

:::qa
Why is the 404 body empty?
---
`ResponseEntity.status(404).build()` sends no body, so there is no JSON and no timestamp. Advice (chapter 15) could phrase the error, but this project answers honestly in the controller.
:::

:::qa
What breaks if the name is blank?
---
`@Valid` with `@NotBlank` rejects the POST with 400 before `add` runs, so no empty card is stored. A valid name like Meera takes the normal path: 201 on POST, then 200 on GET.
:::
