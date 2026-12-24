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

Khali naam wala card save nahi hona chahiye—agar method phir bhi chal jaaye to store khali entry rakh leta hai aur bug baad mein saamne aata hai. Interview mein `@Valid`, `@NotBlank`, aur status `400` ke baare mein poocha jaata hai. Asli job mein khali naam `400` se reject hota hai, jabki `Meera` fee `40` ke saath `200` se accept hoti hai, kisi custom error text ke bina bhi.

## Definition

Validation Jackson ke object banane ke baad aur aapki controller method chalne se pehle fields ko check karti hai: `@NotBlank` ka matlab hai ki string null nahi honi chahiye aur usme kam se kam ek non-space character hona chahiye, aur parameter par laga `@Valid` Boot ko woh checks chalane ke liye kehta hai. Fail hone par Boot method ko call kiye bina status `400` bhejta hai, aur pass hone par method chalkar `200` deti hai.

Chhota example: JSON `{"name":"","fee":40}` par status `400` milta hai, jabki `{"name":"Meera","fee":40}` par `200`.

## How it works

### Check method ke bahar hai

`Card` ek record hai jisme `name` par `@NotBlank` laga hai (aur is sample mein `fee` par koi rule nahi hai). `@PostMapping` `@Valid @RequestBody Card` leta hai: Jackson JSON ko `Card` mein parse karta hai, aur phir `@Valid` `card()` mein jaane se pehle blank check chalata hai. Jab naam `""` hota hai to `card()` chalti hi nahi aur Boot `400` bhej deta hai. `ValidCard` pehle woh `400` print karta hai, phir `Meera` post karke `200` print karta hai—error body print nahi karta kyunki Boot ki default error JSON mein timestamp hota hai jise test mein lock nahi kiya ja sakta (agla chapter us body ko replace karega).

`GoodCard` sirf valid JSON post karta hai aur status aur returned naam dono print karta hai: `200` aur `Meera`.

`@Valid` lagana bhoolna sabse aam galti hai: record par lage constraint annotations tab tak kuch nahi karte jab tak `@Valid` Boot ko unhe chalane ke liye na kahe, isliye akela `@RequestBody Card` khali naam ko seedhe method ke andar jaane deta hai. Number field par `@Min(1)` bhi bilkul isi tarah kaam karta hai jab fee kam se kam 1 honi chahiye (yahan uski zaroorat nahi kyunki sample `40` bhejta hai).

### Jo aap print nahi karte

Boot ki default `400` body ek time-stamped JSON error hoti hai, isliye use assert ya sample output mein print mat karo. Is chapter ka contract sirf status `400` hai; `{"error":"name"}` jaise custom error payloads agle advice chapter (`@RestControllerAdvice`) mein aayenge.

Request `/card` par `Content-Type: application/json` bhejti hai kyunki body ek record hai, aur baaki REST chapters ki tarah port `0` aur logs band rakhe gaye hain.

| | @NotBlank | @Min | bina @Valid |
| --- | --- | --- | --- |
| Kya hai | String mein non-space character hona chahiye | Number kam se kam woh value ho | Annotations kabhi nahi chalte |
| Syntax | `@NotBlank String name` | `@Min(1) int fee` | sada `@RequestBody Card` |
| Kab use karo | Student ka naam | Fee jo zero na ho | Kabhi nahi, agar record pe checks hon |
| Speed ya memory | Method se pehle ek check | Method se pehle ek check | Method buri input pe chalti hai |
| Common pitfall | @Valid bhoolna | Fee 0 jise aap reject karna chahte the | Khali naam store karna |

Kaun sa chunoon? `name` par `@NotBlank` lagao, controller argument par `@Valid` lagao, aur status code padho—custom error JSON ko advice chapter par chhod do aur method ke andar `if` se blank check dubara mat likho.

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
