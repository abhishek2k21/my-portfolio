---
title: Controller advice
slug: controller-advice
section: spring
description: "@RestControllerAdvice khali naam ko 400 aur {\"error\":\"name\"} banata hai, aur gayab card ko 404 aur {\"error\":\"missing\"}. Koi timestamp nahi."
tags: [controller-advice, exception, error]
template: concept
code: java
---

## Why it matters

Bina stable body ke status 400 har caller ko Boot ka error document parse karne pe majboor karta hai, aur us document mein ghadi hai. Gayab card jo throw kare 500 ban jata hai. Interviewer ek advice class chahta hai jo exceptions ko chhoti JSON body se map kare. Asli job mein: khali naam `{"error":"name"}` 400 ke saath deta hai, aur card 2 `{"error":"missing"}` 404 ke saath.

## Definition

Controller advice ek class hai jo kai controllers ki errors sambhalti hai. `@RestControllerAdvice` woh bean hai. Uske `@ExceptionHandler` methods tab chalte hain jab controller throw kare, ya validation fail ho. Method status aur body return karti hai. Body yahan record `Err` hai, ek field `error`. Koi time store nahi hota.

Har controller apna alag vakya nahi likhta. Ek class wahi shape deti hai. Field ka naam `error` rehta hai.

Chhota example: khali naam 400 aur `{"error":"name"}` print karta hai.

## How it works

### Validation body ban jati hai jo aapne likhi

`AdviceCard` `{"name":"","fee":40}` post karta hai. `@Valid` aur `@NotBlank` fail hote hain, pichhle chapter jaisa. Woh failure `MethodArgumentNotValidException` hai. `CardAdvice` use sambhalta hai aur `ResponseEntity.badRequest().body(new Err("name"))` return karta hai. Jackson `{"error":"name"}` likhta hai. Lines 400 aur woh JSON hain. Field ka naam handler mein fixed hai. Woh Boot ka timestamp copy nahi karta. Handler exception se field padh sakta tha. Yeh sample hamesha name kehta hai, kyunki program mein jo constraint fail hota hai woh naam hai.

`AdviceMiss` validation use nahi karta. GET `/card/2` `MissingCard` throw karta hai, chhota `RuntimeException`. `MissAdvice` us type ko sambhalta hai aur 404 `Err("missing")` ke saath return karta hai. Lines 404 aur `{"error":"missing"}` hain. Id 1 string Meera return karti aur throw nahi karti. Client 2 maangta hai.

Throw karna ab safe hai kyunki advice use pakadti hai. Pichhle chapter ne kaha tha gayab id pe throw mat karo, kyunki koi pakad nahi raha tha. Fix advice class hai, chup 500 nahi. Controller bina throw ke `ResponseEntity` phir bhi return kar sakta hai. Advice un cases ke liye hai jo kai controllers share karein: buri input, gayab card. Ek class hai. Har method mein copy nahi hai.

### Advice kya nahi karti

Woh validate nahi karti. `@Valid` ab bhi karta hai. Woh card nahi banati. Jackson banata hai. Woh unke baad chalti hai, jab result aisi failure ho jise aap bolna chahte ho. Bina handler ki exception ab bhi 500 hai. `MissingCard` ka handler hai. Random `NullPointerException` ka nahi. Use gayab card ki tarah use nahi karna chahiye.

Record `Err` ka ek component hai. JSON field order wahi ek naam hai. Jackson chapter wahi rule hai. Jo handler `Err` ki jagah string return kare woh bhi stable hota hai. Record isliye hai taaki body ek field wala JSON object rahe. Jo callers cards parse karte hain woh is object ko bhi usi tarah parse kar sakte hain. Woh `error` dhoondhte hain. Timestamp, path, ya stack line nahi. Handler seedha rakho. Asli faisla status tha, 400 ya 404, aur woh ek shabd jo problem ka naam le.

| | advice | method mein ResponseEntity | raw throw |
| --- | --- | --- | --- |
| Kya hai | Shared failures ke liye ek class | Method khud jawab deti hai | Uncaught exception |
| Syntax | `@ExceptionHandler(MissingCard.class)` | `ResponseEntity.status(404)` | `throw new MissingCard()` bina advice |
| Kab use karo | Khali naam, gayab card, kai controllers | Ek method jiska status local ho | Client ki galti ke liye kabhi nahi |
| Speed ya memory | Ek bean | Koi extra hop nahi | 500 aur stack |
| Common pitfall | Handler bhoolna, phir bhi 500 | Har controller mein wahi if copy karna | Boot ki timestamp body print karna |

Kaun sa chunoon? Shared failures advice mein rakho, bina ghadi wale record ke saath. Ek method ka alag status `ResponseEntity` mein reh sakta hai. Throw karke ummeed mat rakho. Handler hi fix hai, aur yeh programs use print karti hain.

## Example

Khali naam, phir gayab id. Lines guess karo.

```java AdviceCard.java run
package dev.learn.library;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.RestControllerAdvice;

@SpringBootApplication
@RestController
public class AdviceCard {
    public static void main(String[] args) throws Exception {
        // validation becomes a body with no timestamp
        System.setProperty("server.port", "0");
        System.setProperty("spring.main.banner-mode", "off");
        System.setProperty("logging.level.root", "OFF");
        System.setProperty("spring.main.log-startup-info", "false");
        try (var ctx = SpringApplication.run(AdviceCard.class, args)) {
            String port = ctx.getEnvironment().getProperty("local.server.port");
            HttpRequest bad = HttpRequest.newBuilder(URI.create("http://127.0.0.1:" + port + "/card"))
                    .header("Content-Type", "application/json")
                    .POST(HttpRequest.BodyPublishers.ofString("{\"name\":\"\",\"fee\":40}"))
                    .build();
            HttpResponse<String> res = HttpClient.newHttpClient().send(bad, HttpResponse.BodyHandlers.ofString());
            System.out.println(res.statusCode());
            System.out.println(res.body());
        }
    }

    @PostMapping("/card")
    String card(@Valid @RequestBody Card card) {
        return card.name();
    }
}

record Card(@NotBlank String name, int fee) {}

@RestControllerAdvice
class CardAdvice {
    @ExceptionHandler(MethodArgumentNotValidException.class)
    ResponseEntity<Err> invalid(MethodArgumentNotValidException ex) {
        return ResponseEntity.badRequest().body(new Err("name"));
    }
}

record Err(String error) {}
```

**Expected output**

```output
400
{"error":"name"}
```

```java AdviceMiss.java run
package dev.learn.library;

import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.RestControllerAdvice;

@SpringBootApplication
@RestController
public class AdviceMiss {
    public static void main(String[] args) throws Exception {
        // a missing card is 404 with a fixed body
        System.setProperty("server.port", "0");
        System.setProperty("spring.main.banner-mode", "off");
        System.setProperty("logging.level.root", "OFF");
        System.setProperty("spring.main.log-startup-info", "false");
        try (var ctx = SpringApplication.run(AdviceMiss.class, args)) {
            String port = ctx.getEnvironment().getProperty("local.server.port");
            HttpResponse<String> res = HttpClient.newHttpClient().send(
                    HttpRequest.newBuilder(URI.create("http://127.0.0.1:" + port + "/card/2")).build(),
                    HttpResponse.BodyHandlers.ofString());
            System.out.println(res.statusCode());
            System.out.println(res.body());
        }
    }

    @GetMapping("/card/{id}")
    String card(@PathVariable("id") int id) {
        if (id != 1) {
            throw new MissingCard();
        }
        return "Meera";
    }
}

class MissingCard extends RuntimeException {}

@RestControllerAdvice
class MissAdvice {
    @ExceptionHandler(MissingCard.class)
    ResponseEntity<Err> missing(MissingCard ex) {
        return ResponseEntity.status(404).body(new Err("missing"));
    }
}

record Err(String error) {}
```

**Expected output**

```output
404
{"error":"missing"}
```

Khali naam kabhi stored card nahi banta. Advice validation exception ko 400 aur `{"error":"name"}` banati hai. Anjaan id `MissingCard` throw karti hai. Advice use 404 aur `{"error":"missing"}` banati hai. Kisi body mein time nahi. Advice class hatao to dono calls 500 ho jati hain, Boot ke document ke saath. Handler hi fix hai.

Khud try karo. Khali naam kaun si body banati hai?

:::answer
{"error":"name"} status 400 ke saath. CardAdvice MethodArgumentNotValidException sambhalta hai. Shabd name wahi hai jo handler likhta hai. Woh timestamp nahi hai. Gayab card doosra program hai, aur uski body {"error":"missing"} hai.
:::

## Common mistakes

- `MissingCard` throw karna bina `@ExceptionHandler` ke. Client 500 dekhta hai.
- Handler se Boot ki default error body return karna. Aap timestamp wapas rakh dete ho.
- `@RestControllerAdvice` bhoolna, isliye handler ordinary unused method reh jaye.
- `Exception` sambhalna aur har bug ko `{"error":"name"}` chhupa dena.
- JSON mein stack trace. Record ka ek field hai.
- Miss pe `@PathVariable` bina `"id"` ke, jo 500 hai aapki exception chalne se pehle.

## Summary

- **Khali.** Advice 400 aur `{"error":"name"}` deti hai.
- **Gayab.** `MissingCard` 404 aur `{"error":"missing"}` banta hai.
- **Record.** `Err` ka ek component hai. Koi ghadi nahi.
- **Fix.** Handler hi throw ko 500 banne se rokta hai.
- **Daira.** Advice un failures ke liye hai jo kai methods share karein. Ek-off status method mein reh sakte hain.

Aage chhoti library API Meera ko memory mein rakhti hai aur wapas padhti hai.

## Practice

1. `AdviceCard` khali naam post karta hai. Kya print hota hai?

:::answer
400, phir {"error":"name"}. @Valid aur @NotBlank MethodArgumentNotValidException uthate hain. CardAdvice badRequest Err("name") ke saath return karta hai. Jackson woh record likhta hai. Boot ka default error document, jisme timestamp hai, body nahi hai.
:::

2. `AdviceMiss` `/card/2` GET karta hai. Kya print hota hai?

:::answer
404, phir {"error":"missing"}. Method MissingCard throw karti hai kyunki id 1 nahi hai. MissAdvice us type ko sambhalta hai aur status 404 Err("missing") ke saath return karta hai. Handler ke bina status 500 hota.
:::

## Interview Q&A

:::qa
@RestControllerAdvice kya hai?
---
Woh bean hai jo controllers se throw hui exceptions sambhalta hai, validation exception bhi. AdviceCard khali naam ko 400 aur {"error":"name"} banata hai. AdviceMiss MissingCard ko 404 aur {"error":"missing"} banata hai. Ek class application ke har controller ki seva karti hai. Aap wahi catch har method mein copy nahi karte. Body woh record hai jo aapne likha, isliye usme timestamp nahi.
:::

:::qa
Boot ko error kyun na likhne do?
---
Boot ke document mein timestamp aur path hota hai. Jo test poora text expect kare woh agli run pe fail hota hai. Callers aisa payload bhi dekhte hain jise unhe parse nahi karna chahiye. Err ka ek field hai, error. Status phir bhi 400 ya 404 kehta hai. Body kehti hai kaun si problem, us shabd mein jo aapne chuna. Yahi contract hai.
:::

:::qa
Throw kab, aur ResponseEntity kab?
---
MissingCard jaisi chhoti type tab throw karo jab kai methods failure share karein aur advice use pehle se sambhale. ResponseEntity tab return karo jab ek method ka status local aur saaf ho. Pichhle chapter 404 seedha return karta tha. Yeh chapter throw karta hai taaki aap handler dekho. Dono valid hain. Unhandled throw valid nahi. Woh 500 hai.
:::

:::qa
Kya advice @Valid ki jagah leti hai?
---
Nahi. @Valid aur @NotBlank ab bhi decide karte hain ki khali naam invalid hai. Advice sirf MethodArgumentNotValidException ko bolti hai. @Valid hatao to handler nahi chalta, kyunki exception uthti hi nahi. Method khali naam dekhti. Dono rakho. Validation decide karti hai. Advice bolti hai.
:::

:::qa
Error record mein kya hona chahiye?
---
Stable shabd: name, ya missing. Ghadi nahi, stack nahi, SQL nahi. Err(String error) in do failures ke liye kaafi hai. Jackson {"error":"name"} ya {"error":"missing"} likhta hai kyunki wahi akela component hai. Time field jodo to sample dohraane layak nahi rehta. Use hata ke rakho.
:::
