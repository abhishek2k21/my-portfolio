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

Bina stable body ke status 400 har caller ko Spring Boot ka default error document parse karne par majboor karta hai, aur us document mein ek badalta hua timestamp bhi aata hai. Agar missing card par exception throw ho aur koi use handle na kare, toh woh 500 error ban jaata hai. Interviewer ek aisi advice class dekhna chahta hai jo exceptions ko ek chhoti, predictable JSON body se map kare. Asli job mein: khali naam par `{"error":"name"}` 400 status ke saath aata hai, aur missing card 2 ke liye `{"error":"missing"}` 404 status ke saath milta hai.

## Definition

`@RestControllerAdvice` ko mall ke central customer-service desk ki tarah samjho: kisi bhi dukaan mein koi problem aaye toh customer ek hi desk par jaata hai aur sabko ek jaisa clean slip milta hai, har dukaan apna alag form nahi banati.

Controller advice ek aisi class hai jo kai saare controllers ke errors ko ek hi jagah handle karti hai. `@RestControllerAdvice` annotation us bean ko mark karta hai, aur uske andar ke `@ExceptionHandler` methods tab chalte hain jab koi controller exception throw kare ya validation fail ho. Har handler method HTTP status aur response body return karta hai—yahan body ek `Err` record hai jisme sirf ek `error` field hai aur koi timestamp nahi hai.

Har controller ko apni alag error handling nahi likhni padti. Ek hi class poore app mein error ka shape same rakhti hai aur `error` field ka naam fixed rehta hai.

Chhota example: khali naam bhejne par 400 status aur `{"error":"name"}` print hota hai.

## How it works

### Validation aapki likhi body ban jaati hai

`AdviceCard` mein `{"name":"","fee":40}` post hota hai, jisse pichhle chapter ki tarah `@Valid` aur `@NotBlank` fail ho jaate hain. Yeh failure `MethodArgumentNotValidException` raise karta hai, jise `CardAdvice` pakadta hai aur `ResponseEntity.badRequest().body(new Err("name"))` return karta hai. Jackson ise `{"error":"name"}` mein convert karta hai, isliye output mein status 400 aur woh JSON aata hai bina kisi timestamp ke. Handler chahe toh exception se exact failing field ka naam padh sakta hai, par yeh sample hamesha `"name"` return karta hai kyunki is program mein sirf naam wala constraint hi fail hota hai.

`AdviceMiss` validation use nahi karta, balki `GET /card/2` call hone par `MissingCard` naam ka ek chhota `RuntimeException` throw karta hai. `MissAdvice` us exception type ko catch karta hai aur `Err("missing")` ke saath 404 return karta hai, jisse output mein 404 aur `{"error":"missing"}` milta hai. Agar id `1` maangi jaati toh yeh `"Meera"` return karta aur koi exception throw nahi karta, par client `2` maangta hai.

Ab exception throw karna safe hai kyunki controller advice use catch kar leti hai. Pichhle chapter mein missing id par throw karne se mana kiya gaya tha kyunki tab use koi pakadne wala nahi tha. Asli fix yeh advice class hai, na ki chupchaap 500 error aane dena. Controller ab bhi bina throw kiye seedha `ResponseEntity` return kar sakta hai, jabki advice un common errors ke liye hai jo kai controllers share karte hain—jaise galat input ya missing card. Saara logic ek hi class mein rehta hai, har method mein alag se copy nahi karna padta.

### Advice kya nahi karti

Controller advice khud validation nahi karti (`@Valid` ab bhi wahi kaam karta hai) aur na hi woh JSON banati hai (woh kaam ab bhi Jackson karta hai). Advice sirf baad mein tab chalti hai jab koi error aaye aur aap uska response khud tay karna chahte ho. Jis exception ka koi handler na ho woh ab bhi 500 hi deti hai, isliye `MissingCard` ka handler hone ke bawajood ek aam `NullPointerException` ka koi handler nahi hai—use kabhi missing card ki tarah use mat karo.

`Err` record mein sirf ek hi component hai, isliye Jackson chapter ke rule ke mutabik JSON field ka order bhi usi ek `error` naam par fixed rehta hai. Handler chahe toh `Err` ki jagah plain string bhi return kar sakta hai, par record use karne se body ek single-field JSON object bani rehti hai. Jo callers pehle se cards ke JSON objects parse karte hain, woh is error object ko bhi bilkul usi tarah parse kar sakte hain—unhe sirf `error` field dekhna hota hai, na ki timestamp, path ya stack trace. Handler ko simple rakho: iska kaam sirf status (400 ya 404) aur problem batane wala ek shabd chunna hai.

### Boot 3 aur 4.2.0 mein ProblemDetail (RFC 9457)

Production services mein (Spring Boot 3+ aur 4.2.0) aapko khud ka `Err` record banane ki bhi zaroorat nahi—Spring built-in `org.springframework.http.ProblemDetail` (RFC 9457) deta hai (`type`, `title`, `status`, `detail`, `instance`):

```java
@RestControllerAdvice
class ProblemAdvice {
    @ExceptionHandler(MissingCard.class)
    ProblemDetail missing(MissingCard ex) {
        ProblemDetail pd = ProblemDetail.forStatusAndDetail(HttpStatus.NOT_FOUND, "Card not found");
        pd.setTitle("Missing Card");
        return pd;
    }
}
```

Aap `spring.mvc.problemdetails.enabled=true` bhi set kar sakte ho taaki Boot ke built-in Spring MVC exceptions (validation samet) apne aap RFC 9457 `ProblemDetail` mein serialize hon. `pom.xml` mein Boot 4.2.0 `spring-boot-starter-webmvc` use karta hai (Boot 3 `spring-boot-starter-web` use karta hai) aur `spring-boot-starter-validation` saath mein:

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

| | advice | method mein ResponseEntity | raw throw |
| --- | --- | --- | --- |
| Kya hai | Shared failures ke liye ek class | Method khud jawab deti hai | Uncaught exception |
| Syntax | `@ExceptionHandler(MissingCard.class)` | `ResponseEntity.status(404)` | `throw new MissingCard()` bina advice |
| Kab use karo | Khali naam, gayab card, kai controllers | Ek method jiska status local ho | Client ki galti ke liye kabhi nahi |
| Speed ya memory | Ek bean | Koi extra hop nahi | 500 aur stack |
| Common pitfall | Handler bhoolna, phir bhi 500 | Har controller mein wahi if copy karna | Boot ki timestamp body print karna |

Kaun sa chunoon? Shared failures ko controller advice mein rakho aur bina timestamp wala record use karo. Agar kisi ek method ka apna alag status hai, toh woh `ResponseEntity` ke saath usi method mein reh sakta hai. Throw karke bharose par mat chhodo—`@ExceptionHandler` hi woh fix hai jo ise clean response banata hai.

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

Khali naam kabhi stored card nahi banta. Advice validation exception ko `400` aur `{"error":"name"}` banati hai. Anjaan id `MissingCard` throw karti hai. Advice use `404` aur `{"error":"missing"}` banati hai. Kisi body mein time nahi. Advice class hatao to `AdviceCard` ab bhi `400` hi deti hai (Boot ki default timestamp wali error body ke saath, jaisa validation chapter ne dikhaya), jabki `AdviceMiss` `500` ho jaati hai kyunki `MissingCard` unhandled runtime exception hai. Handler hi `MissingCard` ko `404` banata hai aur Boot ki default `400` body ko `{"error":"name"}` se badalta hai.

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

- **Khali.** Advice `MethodArgumentNotValidException` ko `400` aur `{"error":"name"}` banati hai (advice ke bina bhi validation `400` deti hai, Boot ki default body ke saath).
- **Gayab.** `MissingCard` unhandled `500` ke bajay `404` aur `{"error":"missing"}` banta hai.
- **Record aur RFC 9457.** Bina timestamp wala `Err` record ya Spring Boot 3+ / 4.2.0 ka built-in `ProblemDetail` (RFC 9457) use karo.
- **Fix.** `@ExceptionHandler` unhandled throw ko `500` banne se rokta hai aur `400` body ko uniform rakhta hai.
- **Daira.** Advice un failures ke liye hai jo kai methods share karein. Ek-off status method mein reh sakte hain.

Aage chhoti library API Meera ko memory mein rakhti hai aur wapas padhti hai.

## Practice

1. `AdviceCard` ko `{"name":"   ","fee":50}` milta hai. Kya print hota hai, aur agar `CardAdvice` hata diya jaaye toh kaun sa status milega?

:::answer
`400`, phir `{"error":"name"}`. `@Valid` aur `@NotBlank` `"   "` ko reject karke `MethodArgumentNotValidException` uthate hain, jise `CardAdvice` `Err("name")` mein badalta hai. Agar `CardAdvice` hata diya jaaye toh Boot ab bhi `400` hi dega (`500` nahi), par `{"error":"name"}` ke bajay Boot ki default timestamp wali error JSON ke saath.
:::

2. `AdviceMiss` ko `GET /card/9` milta hai. Kya print hota hai, aur agar `MissAdvice` hata diya jaaye toh kaun sa status milega?

:::answer
`404`, phir `{"error":"missing"}`. Controller `9 != 1` par `MissingCard` throw karta hai, aur `MissAdvice` use `404` aur `Err("missing")` mein badalta hai. Agar `MissAdvice` hata diya jaaye toh `MissingCard` unhandled reh jaayegi aur status `500` ho jaayega.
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
Error record mein kya hona chahiye, aur ProblemDetail kab use karein?
---
Custom error payload chhota aur predictable rakho (`Err("name")` ya `Err("missing")`, bina timestamp ya stack trace ke). Spring Boot 3 aur 4.2.0 mein services ke beech standard `title`, `status`, `detail`, aur `instance` contract ke liye `ProblemDetail` (RFC 9457) ya `spring.mvc.problemdetails.enabled=true` prefer karo.
:::

### Interview me ye bolo:
- "`@RestControllerAdvice` `@ExceptionHandler` methods ko ek jagah rakhta hai taaki har controller mein try/catch copy na karna pade."
- "Advice ke bina bhi `@Valid` failure `400` hi deta hai (Boot ki default error body), jabki unhandled custom exception jaise `MissingCard` `500` ban jaati hai."
- "Spring Boot 3 aur 4.2.0 mein `ProblemDetail` (RFC 9457) bina alag custom fields banaye standard error format deta hai."
