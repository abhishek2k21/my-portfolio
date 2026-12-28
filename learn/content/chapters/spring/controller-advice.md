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

Socho ek bade daftar ka help desk: har kamre ki shikayat ek hi desk par jaati hai aur wahi ek jaise jawab deta hai. Controller advice wahi help desk hai jo har controller ke error ka jawab deta hai.

Bina stable body ke status 400 har caller ko Spring Boot ka default error document parse karne par majboor karta hai, aur us document mein ek badalta hua timestamp bhi aata hai. Agar missing card par bina handler exception throw ho toh woh 500 ban jaata hai, par validation fail hone par bina advice ke bhi status 400 hi rehta hai — advice sirf body ka shape badalti hai. Interviewer ek aisi advice class dekhna chahta hai jo exceptions ko ek chhoti, predictable JSON body se map kare. Asli job mein: khali naam par `{"error":"name"}` 400 status ke saath aata hai, aur missing card 2 ke liye `{"error":"missing"}` 404 status ke saath milta hai.

## Definition

Controller advice ek aisi class hai jo kai saare controllers ke errors ko ek hi jagah handle karti hai. `@RestControllerAdvice` annotation us bean ko mark karta hai, aur uske andar ke `@ExceptionHandler` methods tab chalte hain jab koi controller exception throw kare ya validation fail ho. Har handler method HTTP status aur response body return karta hai—yahan body ek `Err` record hai jisme sirf ek `error` field hai aur koi timestamp nahi hai.

Har controller ko apni alag error handling nahi likhni padti. Ek hi class poore app mein error ka shape same rakhti hai aur `error` field ka naam fixed rehta hai.

Chhota example: khali naam bhejne par 400 status aur `{"error":"name"}` print hota hai.

## How it works

### Validation aapki likhi body ban jaati hai

`AdviceCard` mein `{"name":"","fee":40}` post hota hai, jisse pichhle chapter ki tarah `@Valid` aur `@NotBlank` fail ho jaate hain. Yeh failure `MethodArgumentNotValidException` raise karta hai, jise `CardAdvice` pakadta hai aur `ResponseEntity.badRequest().body(new Err("name"))` return karta hai. Jackson ise `{"error":"name"}` mein convert karta hai, isliye output mein status 400 aur woh JSON aata hai bina kisi timestamp ke. Handler chahe toh exception se exact failing field ka naam padh sakta hai, par yeh sample hamesha `"name"` return karta hai kyunki is program mein sirf naam wala constraint hi fail hota hai.

`AdviceMiss` validation use nahi karta, balki `GET /card/2` call hone par `MissingCard` naam ka ek chhota `RuntimeException` throw karta hai. `MissAdvice` us exception type ko catch karta hai aur `Err("missing")` ke saath 404 return karta hai, jisse output mein 404 aur `{"error":"missing"}` milta hai. Agar id `1` maangi jaati toh yeh `"Meera"` return karta aur koi exception throw nahi karta, par client `2` maangta hai.

Ab exception throw karna safe hai kyunki controller advice use catch kar leti hai. Pichhle chapter mein missing id par throw karne se mana kiya gaya tha kyunki tab use koi pakadne wala nahi tha. Asli fix yeh advice class hai, na ki chupchaap 500 error aane dena. Controller ab bhi bina throw kiye seedha `ResponseEntity` return kar sakta hai, jabki advice un common errors ke liye hai jo kai controllers share karte hain—jaise galat input ya missing card. Saara logic ek hi class mein rehta hai, har method mein alag se copy nahi karna padta.

### Advice kya nahi karti

Controller advice khud validation nahi karti (`@Valid` ab bhi wahi kaam karta hai) aur na hi woh JSON banati hai (woh kaam ab bhi Jackson karta hai). Advice sirf baad mein tab chalti hai jab koi error aaye aur aap uska response khud tay karna chahte ho. Jis aam exception ka na handler ho na `@ResponseStatus`, woh 500 deti hai; isliye `MissingCard` ka handler hone ke bawajood ek aam `NullPointerException` ka koi handler nahi hai—use kabhi missing card ki tarah use mat karo.

`Err` record mein sirf ek hi component hai, isliye Jackson chapter ke rule ke mutabik JSON field ka order bhi usi ek `error` naam par fixed rehta hai. Handler chahe toh `Err` ki jagah plain string bhi return kar sakta hai, par record use karne se body ek single-field JSON object bani rehti hai. Jo callers pehle se cards ke JSON objects parse karte hain, woh is error object ko bhi bilkul usi tarah parse kar sakte hain—unhe sirf `error` field dekhna hota hai, na ki timestamp, path ya stack trace. Handler ko simple rakho: iska kaam sirf status (400 ya 404) aur problem batane wala ek shabd chunna hai.

### ProblemDetail: Boot 3+ ka standard error shape (RFC 9457)

Apna `Err` record chhota aur saaf hai, par Boot 3+ (course 4.2.0, interview baseline 3.x) mein ek standard shape bhi hai: `ProblemDetail`, jo RFC 9457 par based hai. Handler use return kare to body mein `title`, `status`, `detail` jaise fixed field aate hain, jinhe doosre program bina guess kiye parse kar sakte hain:

```java
@RestControllerAdvice
class CardAdvice {
    @ExceptionHandler(MissingCard.class)
    ProblemDetail missing(MissingCard ex) {
        ProblemDetail problem = ProblemDetail.forStatusAndDetail(
                HttpStatus.NOT_FOUND, "card not found");
        problem.setTitle("Missing card");
        return problem;
    }
}
```

Jawab ka status 404 hoga. Body version par nirbhar hai: course ke Boot 4 mein, jab `type` default `about:blank` ho, woh field body mein aata hi nahi, isliye body hai `{"title":"Missing card","status":404,"detail":"card not found"}`. Interview baseline Boot 3 mein wahi body `type` ke saath aati thi: `{"type":"about:blank","title":"Missing card","status":404,"detail":"card not found"}`. Agar tum khud koi custom `type` URI set karo to woh dono version mein dikhega. Nayi API mein `ProblemDetail` achha default hai kyunki shape standard hai; is chapter ke samples `Err` record rakhte hain taaki tum handler ka kaam saaf dekho. Dono mein se ek shape chun kar poori API mein wahi rakho.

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

Khali naam kabhi stored card nahi banta. Advice validation exception ko 400 aur `{"error":"name"}` banati hai. Anjaan id `MissingCard` throw karti hai. Advice use 404 aur `{"error":"missing"}` banati hai. Kisi body mein time nahi. Advice class hatao to dono calls ek jaise nahi bigadti: khali naam phir bhi 400 rahega (validation bina advice ke bhi 400 deta hai, bas body Boot ka default document hogi), jabki gayab card wala throw bina handler 500 ban jaayega. Handler body ka shape aur throw ka status tay karta hai.

Khud try karo. Naya input: `{"name":" ","fee":60}` post hua (naam mein sirf ek space hai). Status aur body kya hogi?

:::answer
Status 400 aur body {"error":"name"}. `@NotBlank` sirf-space wale naam ko bhi reject karta hai, isliye `CardAdvice` wahi handler chalata hai. Shabd name wahi hai jo handler likhta hai, timestamp nahi hai.
:::

## Common mistakes

- `MissingCard` throw karna bina `@ExceptionHandler` ke. Client 500 dekhta hai.
- Handler se Boot ki default error body return karna. Aap timestamp wapas rakh dete ho.
- `@RestControllerAdvice` bhoolna, isliye handler ordinary unused method reh jaye.
- `Exception` sambhalna aur har bug ko `{"error":"name"}` chhupa dena.
- Boot 4 ki `ProblemDetail` body mein `type:"about:blank"` dhoondhna. Woh shape Boot 3 ki hai; Boot 4 mein default `about:blank` par `type` field aata hi nahi. Stack trace bhi JSON mein mat bhejo; record ka ek field hai.
- Yeh maan lena ki advice hatane se validation bhi 500 ho jaayega. Bina advice ke bhi khali naam 400 hai; sirf body Boot ki default hogi.

## Summary

- **Khali/Gayab.** Advice khali naam par 400 aur `{"error":"name"}` deti hai; `MissingCard` 404 aur `{"error":"missing"}` banta hai.
- **Record.** `Err` ka ek component hai. Koi ghadi nahi.
- **Fix.** Handler throw ko 500 banne se rokta hai aur validation ki body ka shape deta hai; bina advice ke validation phir bhi 400 hai, 500 nahi.
- **ProblemDetail.** Boot 3+ ka standard error shape (RFC 9457) hai; nayi API mein achha default hai. Boot 4 mein default `about:blank` par `type` field gayab rehta hai, Boot 3 mein woh `"type":"about:blank"` ke saath aata tha.
- **Daira.** Advice un failures ke liye hai jo kai methods share karein. Ek-off status method mein reh sakte hain.

Aage ch16 mein chhoti library API Meera ko memory mein rakhti hai aur wapas padhti hai.

## Practice

1. Naya input: khali naam `{"name":"","fee":60}` post hua aur advice class delete kar di gayi hai. Status 400 hoga ya 500?

:::answer
400 hoga. Validation bina advice ke bhi 400 deta hai; advice sirf body ko `{"error":"name"}` jaisa shape deti thi. Bina advice body Boot ka default error document hogi.
:::

2. Naya input: `GET /card/9` par `MissingCard` throw hua aur handler `ProblemDetail` return karta hai, bina koi custom `type` set kiye. Course ke Boot 4 par status aur body kya hogi, aur Boot 3 par kya alag hota?

:::answer
Status 404 hoga. Boot 4 par body `{"title":"Missing card","status":404,"detail":"card not found"}` hogi, kyunki default `about:blank` par `type` field nahi aata. Boot 3 par wahi body `{"type":"about:blank","title":"Missing card","status":404,"detail":"card not found"}` hoti.
:::
## Interview Q&A

:::qa
@RestControllerAdvice kya hai?
---
Woh ek bean hai jo sab controllers ki exceptions ek jagah handle karta hai, validation exception samet. Har handler status aur body tay karta hai, isliye error ka shape poori API mein ek jaisa rehta hai.
:::

:::qa
Advice delete karne se validation ka kya hoga?
---
Khali naam phir bhi 400 rahega, kyunki validation bina advice ke bhi 400 deta hai. Sirf body badlegi: tumhare `{"error":"name"}` ki jagah Boot ka default error document aayega.
:::

:::qa
ProblemDetail kya hai?
---
`ProblemDetail` Boot 3+ ka standard error shape hai, RFC 9457 par based, jisme `title`, `status`, `detail` field hote hain. Ek farq yaad rakho: Boot 3 mein default par `"type":"about:blank"` bhi aata tha, Boot 4 mein `about:blank` ho to `type` field aata hi nahi (custom `type` URI set karo to dono mein dikhega). Nayi API mein yeh achha default hai kyunki doosre program use bina guess kiye parse kar sakte hain.
:::

:::qa
Throw kab, aur ResponseEntity kab?
---
Jab kai methods ek failure share karein aur advice use handle kare, tab chhoti exception throw karo. Jab ek hi method ka status local aur saaf ho, tab `ResponseEntity` return karo.
:::

:::qa
Kya advice @Valid ki jagah leti hai?
---
Nahi, `@Valid` aur `@NotBlank` hi tay karte hain ki naam invalid hai. Advice sirf uske baad error ka jawab likhti hai; `@Valid` hatao to handler chalega hi nahi.
:::
