---
title: Validation
slug: validation
section: spring
description: "@Valid aur @NotBlank khali naam ko method se pehle rokte hain. Status 400 hai. Asli naam 200 hai. Error body agla chapter hai."
tags: [validation, notblank, valid]
template: concept
code: java
---

## Why it matters

Khali naam wala card save nahi hona chahiye. Method phir bhi chale to store khali rakh leti hai, aur bug baad mein dikhta hai. Interviewer `@Valid`, `@NotBlank`, aur status 400 chahta hai. Asli job mein: khali naam 400 se reject hota hai, aur Meera fee 40 ke saath 200 se accept hoti hai, kisi custom error text se pehle.

## Definition

Validation fields ko method chalne se pehle check karti hai. `@NotBlank` ka matlab string null nahi aur sirf spaces nahi. Argument pe `@Valid` Boot ko woh checks chalane ko kehta hai. Failure status 400 hai. Safalta aapki method hai, status 200.

Check method ke andar nahi hota. Object ban chuka hota hai. Phir rule chalta hai. Rule fail ho to method call hoti hi nahi.

Chhota example: JSON `{"name":"","fee":40}` 400 hai. `{"name":"Meera","fee":40}` 200 hai.

## How it works

### Check method ke bahar hai

`Card` record hai. `@NotBlank` `name` pe baithta hai. `fee` int hai, is sample mein bina rule ke. `@PostMapping` `@Valid @RequestBody Card` leta hai. `@RequestBody` Jackson hai, pichhle chapter se. `@Valid` naya hissa hai. Boot record banata hai, phir blank check chalata hai. Naam `""` ho to `card()` nahi chalti. Status 400 hai. `ValidCard` woh status print karti hai, phir Meera post karti hai aur 200 print karti hai. Woh error body print nahi karti. Boot ki default body mein timestamp hota hai, isliye test text lock nahi kar sakta. Agla chapter us body ko badalta hai. Yeh chapter sirf status lock karta hai.

`GoodCard` sirf valid JSON post karta hai aur status aur naam print karta hai. Method `card.name()` return karti hai, jo Meera hai. Lines 200 aur Meera hain. Yahi woh raasta hai jise check jaane deta hai.

Gayab `@Valid` galti hai. Record pe annotation tab tak kuch nahi karta jab tak koi use na maange. `@Valid` ke bina khali naam method mein ghus sakta hai aur store ho sakta hai. Fix woh parameter hai jo aap dekhte ho: `@Valid @RequestBody`. Dono programs mein woh hai.

Number pe `@Min` wahi idea hai fee ke liye jo kam se kam 1 ho. Sample zero fee nahi bhejta, isliye output uspe nahi tikta. Naam woh check hai jo chalta hai.

### Jo aap print nahi karte

Default 400 body time wali JSON error jaisi dikhti hai. Use assert mat karo. Use sample output mein log mat karo. Status 400 is chapter ka contract hai. Shabd `{"error":"name"}` advice chapter ke hain. Unhe yahan dikhana `@RestControllerAdvice` use karna hai, us lesson se pehle.

Content type `application/json` hai kyunki body record hai. Path `/card` hai. Port 0 hai, logs band hain, REST chapters jaisa.

| | @NotBlank | @Min | bina @Valid |
| --- | --- | --- | --- |
| Kya hai | String mein non-space character hona chahiye | Number kam se kam woh value ho | Annotations kabhi nahi chalte |
| Syntax | `@NotBlank String name` | `@Min(1) int fee` | sada `@RequestBody Card` |
| Kab use karo | Student ka naam | Fee jo zero na ho | Kabhi nahi, agar record pe checks hon |
| Speed ya memory | Method se pehle ek check | Method se pehle ek check | Method buri input pe chalti hai |
| Common pitfall | @Valid bhoolna | Fee 0 jise aap reject karna chahte the | Khali naam store karna |

Kaun sa chunoon? Naam pe `@NotBlank` rakho, argument pe `@Valid` rakho, aur status padho. Error ka vakya advice chapter pe chhod do. Method ke andar `if` se blank check dubara mat likho. Annotation mat bhoolna. Ek jagah.

## Example

Khali naam, phir asli. Statuses guess karo. Doosra program naam bhi print karta hai.

```java ValidCard.java run
package dev.learn.library;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

@SpringBootApplication
@RestController
public class ValidCard {
    public static void main(String[] args) throws Exception {
        // blank name is 400, Meera is 200, bodies of the error are not printed
        System.setProperty("server.port", "0");
        System.setProperty("spring.main.banner-mode", "off");
        System.setProperty("logging.level.root", "OFF");
        System.setProperty("spring.main.log-startup-info", "false");
        try (var ctx = SpringApplication.run(ValidCard.class, args)) {
            String port = ctx.getEnvironment().getProperty("local.server.port");
            HttpClient client = HttpClient.newHttpClient();
            HttpRequest bad = HttpRequest.newBuilder(URI.create("http://127.0.0.1:" + port + "/card"))
                    .header("Content-Type", "application/json")
                    .POST(HttpRequest.BodyPublishers.ofString("{\"name\":\"\",\"fee\":40}"))
                    .build();
            HttpRequest ok = HttpRequest.newBuilder(URI.create("http://127.0.0.1:" + port + "/card"))
                    .header("Content-Type", "application/json")
                    .POST(HttpRequest.BodyPublishers.ofString("{\"name\":\"Meera\",\"fee\":40}"))
                    .build();
            System.out.println(client.send(bad, HttpResponse.BodyHandlers.ofString()).statusCode());
            System.out.println(client.send(ok, HttpResponse.BodyHandlers.ofString()).statusCode());
        }
    }

    @PostMapping("/card")
    String card(@Valid @RequestBody Card card) {
        return card.name();
    }
}

record Card(@NotBlank String name, int fee) {}
```

**Expected output**

```output
400
200
```

```java GoodCard.java run
package dev.learn.library;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

@SpringBootApplication
@RestController
public class GoodCard {
    public static void main(String[] args) throws Exception {
        // the check lets Meera through
        System.setProperty("server.port", "0");
        System.setProperty("spring.main.banner-mode", "off");
        System.setProperty("logging.level.root", "OFF");
        System.setProperty("spring.main.log-startup-info", "false");
        try (var ctx = SpringApplication.run(GoodCard.class, args)) {
            String port = ctx.getEnvironment().getProperty("local.server.port");
            HttpRequest ok = HttpRequest.newBuilder(URI.create("http://127.0.0.1:" + port + "/card"))
                    .header("Content-Type", "application/json")
                    .POST(HttpRequest.BodyPublishers.ofString("{\"name\":\"Meera\",\"fee\":40}"))
                    .build();
            HttpResponse<String> res = HttpClient.newHttpClient().send(ok, HttpResponse.BodyHandlers.ofString());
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
```

**Expected output**

```output
200
Meera
```

Khali naam kabhi stored card nahi banta. Method call nahi hoti. Status 400 Boot ka jawab hai. Meera guzarti hai. Method naam return karti hai. Status 200 hai. `GoodCard` woh naam print karta hai taaki aap dekho method chali. Koi program Boot ka error document print nahi karta.

Khud try karo. `{"name":"","fee":40}` ko kaun sa status milta hai?

:::answer
400. @NotBlank khali string pe fail hota hai. @Valid check chalaata hai. Method card() nahi chalti. Sample status print karta hai, error body nahi, kyunki us body mein timestamp hai.
:::

## Common mistakes

- `@NotBlank` bina `@Valid` ke. Khali naam method mein chala jata hai.
- Default 400 JSON print karna. Usme timestamp hai.
- Naam ko `if` se check karna aur annotation bhi bhoolna, isliye do rules alag ho jaayein.
- Sirf spaces wala naam. `@NotBlank` use bhi reject karta hai. Sample `""` use karta hai.
- `Content-Type: application/json` bhoolna, isliye body `Card` nahi banti aur failure blank check nahi hai.
- 400 ko 500 maan lena. Validation caller ki galti hai, toota server nahi.

## Summary

- **Check.** Naam pe `@NotBlank`, argument pe `@Valid`.
- **Khali.** `{"name":"","fee":40}` status 400 hai. Method nahi chalti.
- **Theek.** Meera status 200 hai aur body Meera hai.
- **Body.** Default error document print nahi hota. Usme timestamp hai.
- **Ek jagah.** Annotation hi rule hai. Method mein doosri copy mat rakho.

Aage advice us 400 ko `{"error":"name"}` banati hai, text mein ghadi ke bina.

## Practice

1. `ValidCard` khali naam post karta hai, phir Meera. Do lines kya hain?

:::answer
400, phir 200. Khali naam @NotBlank pe fail hota hai, card() chalne se pehle. Meera guzarti hai aur method naam return karti hai, jo yeh program print nahi karta. Sirf statuses print hote hain, isliye error document ka timestamp sample nahi tod sakta.
:::

2. `GoodCard` Meera post karta hai. Kya print hota hai?

:::answer
200, phir Meera. Check pass hota hai. card() card.name() return karti hai. Status aam 200 hai. JSON content type set hai taaki Jackson record banaye, validation se pehle.
:::

## Interview Q&A

:::qa
@Valid kya karta hai?
---
Woh Boot se kehta hai ki Jackson object banane ke baad aur aapki method se pehle constraint annotations chalao. ValidCard {"name":"","fee":40} post karta hai aur 400 print karta hai kyunki @NotBlank fail hota hai. Method mein entry nahi hoti. Meera ka doosra post 200 print karta hai. @Valid ke bina @NotBlank record pe baitha rehta hai aur kuch nahi karta. Khali naam return ya store ho jata.
:::

:::qa
400 ki body kyun print nahi?
---
Boot ki default error JSON mein timestamp hota hai. Jo sample poora document expect kare woh kal fail hota hai. Is chapter ka contract status hai: khali naam pe 400, Meera pe 200. Agla chapter woh body likhta hai jo aap control karte ho, {"error":"name"}, bina ghadi ke. Jab tak woh advice na ho, sirf number print karo.
:::

:::qa
Annotations kahan baithte hain?
---
@NotBlank record component name pe hai. @Valid controller argument pe hai, @RequestBody ke bagal. Jackson ko ab bhi Content-Type application/json chahiye. Validation JSON parse nahi karti. Woh us object ko check karti hai jo Jackson pehle bana chuka. Fee pe @Min(1) number ke liye wahi pattern hai. Sample ka fail hota case naam hai, woh field jo library form khali nahi chhod sakti.
:::

:::qa
Kya khali naam 500 hai?
---
Nahi. 500 ka matlab server ne kuch throw kiya jise aapne client error nahi maana. Validation 400 hai. Caller ne khali naam bheja. GoodCard dikhata hai ki khush raasta ab bhi 200 aur Meera hai. Khali naam pe method ke andar throw karo to aapne 400 ki jagah 500 rakh diya. Check annotation pe chhod do.
:::

:::qa
@NotBlank khali quotes ke alawa kya reject karta hai?
---
Null aur spaces ki string. Teen spaces wala naam blank hai. Sample khali string use karta hai kyunki form wahi JSON bhejta hai jab line khali chhod di jaaye. Method trim nahi karti aur guest nahi lagati. Rejected naam store nahi hota. Fix asli naam hai, jo GoodCard bhejta hai.
:::
