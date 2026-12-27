---
title: ResponseEntity aur status
slug: response-status
section: spring
description: ResponseEntity status set karta hai. Text Meera ka POST 201 deta hai. Anjaan id 404 aur shabd missing deti hai. Body abhi text hai.
tags: [response-entity, status, request-body]
template: concept
code: java
---

## Why it matters

Jo method har haal mein default `200` status par nirbhar rahe, woh caller ko yeh nahi bata sakti ki card naya bana ya woh ID kabhi maujood hi nahi thi, jisse caller ko body text se andaza lagana padta hai. Interview mein `ResponseEntity`, `@ResponseStatus`, aur aam HTTP status codes poochhe jaate hain. Asli job mein naam `Meera` post karne par `201` milta hai, aur card `2` maangne par `404` ke saath shabd `missing` milta hai.

## Definition

`ResponseEntity` ko courier parcel ke bahar lage tracking stamp ki tarah samjho: stamp par `201` ka matlab "naya parcel bana," `404` ka matlab "pata nahi mila," aur body box ke andar ka note hai. `ResponseEntity` ek hi return value mein HTTP status code aur response body dono rakhta hai. Plain return value `200` par default hoti hai jab tak `@ResponseStatus` ya `ResponseEntity` use badal na de, aur `@RequestBody` post kiye gaye text ko `String` mein padhta hai (abhi plain text, JSON nahi).

Chhota example: text `Meera` POST karne par `201` aur `Meera` print hota hai.

## How it works

### Aap status chunte ho

Plain return value safal hone par **`200` par default hoti hai**—halanki `@ResponseStatus(HttpStatus.CREATED)` method par is default ko statically badal sakta hai, aur `ResponseEntity` aapko har request ke hisaab se dynamically status chunne deta hai. `MakeCard` `ResponseEntity.status(201).body(name)` return karta hai, jisse client `201` aur phir `Meera` print karta hai. Post kiya gaya text request ki body (headers ke baad ke bytes) mein aata hai, jise `@RequestBody String name` padhta hai—yeh na path variable hai aur na query parameter. Client ise `POST` aur `BodyPublishers.ofString("Meera")` se bhejta hai, aur raw string ke liye `Content-Type` header zaroori nahi hota (JSON ko woh agle chapter mein chahiye hoga).

`MissCard` ek ID dhoondhta hai jahan `1` par `200` aur `Meera` milta, par client `2` maangta hai. Kyunki `2`, `1` nahi hai, method `ResponseEntity.status(404).body("missing")` return karti hai aur `404` phir `missing` print hota hai. Method **unhandled** exception throw karne ke bajay `ResponseEntity` return karti hai—unhandled exception `500` par default hota hai (Boot ki timestamp wali error JSON ke saath), **jab tak** exception class par `@ResponseStatus` na ho ya `@ExceptionHandler` / `@RestControllerAdvice` use `404` ya `400` jaise status mein map na kare (jo Ch15 mein aayega).

### Jo codes aap sach mein use karoge

`200` ka matlab hai GET ko resource mil gaya, `201` ka matlab hai POST ne resource banaya, aur `204` ka matlab hai bina body ke safalta (yahan use nahi hua). `400` ka matlab caller ne galat request bheji, `404` ka matlab ID nahi mili, aur `500` ka matlab unhandled server error hua—yahan aap `201` aur `404` khud chunte ho.

`@PostMapping("/card")` `@GetMapping` ka POST joda hai. Ek hi controller mein alag methods par GET aur POST same path rakh sakti hain; yahan dono programs alag processes mein hain aur baad ki class dono ko saath rakhegi.

`pom.xml` mein Spring Boot `4.2.0` `ResponseEntity`, `@ResponseStatus`, aur `@RequestBody` ko `spring-boot-starter-webmvc` ke zariye deta hai (Boot 3 mein `spring-boot-starter-web` tha):

```xml
<!-- Spring Boot 4.2.0 (Boot 3 used spring-boot-starter-web) -->
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-webmvc</artifactId>
</dependency>
```

| | 200 | 201 | 404 |
| --- | --- | --- | --- |
| Kya hai | Mila, ya default plain safalta | Bana | Wahan nahi |
| Syntax | aam return, ya `ResponseEntity.ok` | `ResponseEntity.status(201).body(name)` | `ResponseEntity.status(404).body("missing")` |
| Kab use karo | GET `/card/1` | POST jo naam store kare | GET `/card/2` jab 2 store hui hi na ho |
| Speed ya memory | Woh body jo aap return karo | Woh body jo aap return karo | Chhota shabd, stack trace nahi |
| Common pitfall | Naye card ke liye default 200 | Read ke liye 201 | Bina `@ResponseStatus` ya `@ExceptionHandler` ke exception throw karna, jo 500 par default hota hai |

Kaun sa chunoon? Naya naam lene wala POST `201` aur naam return kare, aur ID na milne par GET exception throw karne ke bajay `404` aur `missing` return kare.

## Example

Create, phir ek miss. Lines guess karo.

```java MakeCard.java run
package dev.learn.library;

import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

@SpringBootApplication
@RestController
public class MakeCard {
    public static void main(String[] args) throws Exception {
        // the posted text comes back with 201
        System.setProperty("server.port", "0");
        System.setProperty("spring.main.banner-mode", "off");
        System.setProperty("logging.level.root", "OFF");
        System.setProperty("spring.main.log-startup-info", "false");
        try (var ctx = SpringApplication.run(MakeCard.class, args)) {
            String port = ctx.getEnvironment().getProperty("local.server.port");
            HttpRequest req = HttpRequest.newBuilder(URI.create("http://127.0.0.1:" + port + "/card"))
                    .POST(HttpRequest.BodyPublishers.ofString("Meera"))
                    .build();
            HttpResponse<String> res = HttpClient.newHttpClient().send(req, HttpResponse.BodyHandlers.ofString());
            System.out.println(res.statusCode());
            System.out.println(res.body());
        }
    }

    @PostMapping("/card")
    ResponseEntity<String> card(@RequestBody String name) {
        return ResponseEntity.status(201).body(name);
    }
}
```

**Expected output**

```output
201
Meera
```

```java MissCard.java run
package dev.learn.library;

import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RestController;

@SpringBootApplication
@RestController
public class MissCard {
    public static void main(String[] args) throws Exception {
        // id 2 was never stored
        System.setProperty("server.port", "0");
        System.setProperty("spring.main.banner-mode", "off");
        System.setProperty("logging.level.root", "OFF");
        System.setProperty("spring.main.log-startup-info", "false");
        try (var ctx = SpringApplication.run(MissCard.class, args)) {
            String port = ctx.getEnvironment().getProperty("local.server.port");
            HttpResponse<String> res = HttpClient.newHttpClient().send(
                    HttpRequest.newBuilder(URI.create("http://127.0.0.1:" + port + "/card/2")).build(),
                    HttpResponse.BodyHandlers.ofString());
            System.out.println(res.statusCode());
            System.out.println(res.body());
        }
    }

    @GetMapping("/card/{id}")
    ResponseEntity<String> card(@PathVariable("id") int id) {
        if (id == 1) {
            return ResponseEntity.ok("Meera");
        }
        return ResponseEntity.status(404).body("missing");
    }
}
```

**Expected output**

```output
404
missing
```

`MakeCard` posted string padhta hai aur use 201 ke saath wapas bhejta hai. Abhi list nahi hai. Status hi lesson hai. `MissCard` sirf id 1 ko maujood maanta hai. Client 2 maangta hai. Body shabd missing hai. Status 404 hai. Path ka naam `"id"` likha hai. Bina `@ResponseStatus` ya `@ExceptionHandler` ke unhandled exception throw karna `500` aur error JSON par default hota hai, jabki `ResponseEntity` seedhe `404` aur `"missing"` return karta hai.

Khud try karo. `/card` pe text Meera POST karo. Do lines kya hain?

:::answer
201, phir Meera. ResponseEntity.status(201) status set karta hai. Body request body hai, bina badle. 200 create ke liye galat status hota. 404 doosra program hai, id 2 ke liye.
:::

## Common mistakes

- Create ke liye `ResponseEntity` ya `@ResponseStatus` ki jagah default `200` return karna.
- Gayab id par bina `@ResponseStatus` ya `@ExceptionHandler` / `@RestControllerAdvice` ke unhandled exception throw karna—woh `500` aur Boot ki error JSON par default hota hai.
- Test mein us error JSON ko exact string ke liye print karna—usme timestamp hota hai.
- `@RequestBody` bhoolna, isliye posted text aata hi nahi.
- GET ke liye `201` use karna. Created likhne ke liye hai.

## Summary

- **Create.** POST Meera `ResponseEntity.status(201)` se `201` aur `Meera` return karta hai.
- **Body.** `@RequestBody String` posted text hai, JSON nahi.
- **Gayab.** GET `/card/2` `ResponseEntity.status(404)` se `404` aur `missing` return karta hai.
- **Defaults aur overrides.** Plain return `200` par default hota hai (`@ResponseStatus` ya `ResponseEntity` se badla ja sakta hai), aur unhandled exception `500` par default hota hai (`@ResponseStatus` ya `@ExceptionHandler` / `@RestControllerAdvice` se badla ja sakta hai).
- **Codes.** `200` mila, `201` bana, `404` wahan nahi, `400` buri request, `500` unhandled server error.

Aage Jackson record ko JSON banata hai, naam aur fee ke saath.

## Practice

1. `MakeCard` body `"Asha"` ke saath POST receive karta hai. Kya status aur body print hogi, aur kaun sa annotation plain `String` method par statically `201` set kar sakta hai?

:::answer
201, phir Asha. ResponseEntity.status(201).body(name) status ko dynamically set karta hai. Plain String method par @ResponseStatus(HttpStatus.CREATED) default 200 ko statically 201 mein badal deta hai.
:::

2. `MissCard` GET `/card/9` receive karta hai. Kya print hota hai, aur yeh `500` ki jagah `404` kyun return karta hai?

:::answer
404, phir missing. Method check karti hai ki id != 1 hai aur ResponseEntity.status(404).body("missing") return karti hai. Woh unhandled exception throw nahi karti; unhandled exception 500 par default hota hai jab tak @ResponseStatus ya @ExceptionHandler / @RestControllerAdvice use map na kare.
:::

## Interview Q&A

:::qa
ResponseEntity kya jodta hai?
---
Woh ek hi return value mein HTTP status code, headers, aur body jodta hai. MakeCard 201 aur Meera return karta hai, jabki MissCard 404 aur missing. Plain return 200 par default hota hai jab tak @ResponseStatus ya ResponseEntity use badle nahi. ResponseEntity ek hi method ko milne par 200 aur na milne par 404 dene deta hai.
:::

:::qa
@RequestBody String kya hai?
---
Woh POST ka raw text hai, headers ke baad. MakeCard Meera BodyPublishers.ofString se bhejta hai aur use argument name ki tarah wapas padhta hai. Woh path segment nahi aur query jodi nahi. Uske fields nahi. Name aur fee wala JSON object agla chapter hai.
:::

:::qa
Yahan kaun se status codes maayne rakhte hain?
---
200 safal read hai (MissCard id 1 ke liye), 201 create hai (MakeCard), 404 not found hai (id 2), 400 buri request hai, 204 bina body ki safalta hai, aur 500 unhandled server exception ka default hai.
:::

:::qa
Kya exception throw karna hamesha 500 deta hai?
---
Nahi. Unhandled exception Boot ki error JSON ke saath 500 par default hota hai, jab tak exception par @ResponseStatus na laga ho ya @ExceptionHandler / @RestControllerAdvice use handle na kare (exception-handling chapter mein). MissCard seedhe ResponseEntity.status(404).body("missing") return karta hai.
:::

:::qa
Kya ek class POST aur GET dono rakh sakti hai?
---
Haan. Yeh samples alag hain taaki har output ek kahani ho. Controller POST /card aur GET /card/{id} saath map kar sakta hai. Text ka POST 201 aur text deta hai, anjaan id ka GET 404 aur missing, aur jaani id ka GET 200 aur naam.
:::

### Interview me ye bolo:

- "Plain controller return `200` par default hota hai, jise `@ResponseStatus` se statically ya `ResponseEntity` se dynamically har request ke liye badal sakte hain."
- "Unhandled exception `500` par default hota hai, jab tak exception par `@ResponseStatus` ya `@ExceptionHandler` / `@RestControllerAdvice` use `404` ya `400` jaise status mein map na kare."
- "Resource creation par `201`, found read par `200`, gayab ID par `404`, aur bina body wali safal action par `204` use karo."
