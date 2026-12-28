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

Socho school gate par guard: bina ID card wala andar nahi jaata, guard gate par hi rok deta hai. Validation wahi guard hai jo galat request ko method se pehle rokta hai.

Khali naam wala card save nahi hona chahiye—agar method phir bhi chal jaaye to store khali entry rakh leta hai aur bug baad mein saamne aata hai. Interview mein `@Valid`, `@NotBlank`, aur status `400` ke baare mein poocha jaata hai. Asli job mein khali naam `400` se reject hota hai, jabki `Meera` fee `40` ke saath `200` se accept hoti hai, kisi custom error text ke bina bhi.

## Definition

Validation Jackson ke object banane ke baad aur aapki controller method chalne se pehle fields ko check karti hai: `@NotBlank` ka matlab hai ki string null nahi honi chahiye aur usme kam se kam ek non-space character hona chahiye, aur parameter par laga `@Valid` Boot ko woh checks chalane ke liye kehta hai. Fail hone par Boot method ko call kiye bina status `400` bhejta hai, aur pass hone par method chalkar `200` deti hai.

Chhota example: JSON `{"name":"","fee":40}` par status `400` milta hai, jabki `{"name":"Meera","fee":40}` par `200`.

## How it works

### Check method ke bahar hai

`Card` ek record hai jisme `name` par `@NotBlank` laga hai (aur is sample mein `fee` par koi rule nahi hai). `@PostMapping` `@Valid @RequestBody Card` leta hai: Jackson JSON ko `Card` mein parse karta hai, aur phir `@Valid` `card()` mein jaane se pehle blank check chalata hai. Jab naam `""` hota hai to `card()` chalti hi nahi aur Boot `400` bhej deta hai. `ValidCard` pehle woh `400` print karta hai, phir `Meera` post karke `200` print karta hai—error body print nahi karta kyunki Boot ki default error JSON mein timestamp hota hai jise test mein lock nahi kiya ja sakta (agla chapter us body ko replace karega).

`GoodCard` sirf valid JSON post karta hai aur status aur returned naam dono print karta hai: `200` aur `Meera`.

`@Valid` lagana bhoolna sabse aam galti hai: record par lage constraint annotations tab tak kuch nahi karte jab tak `@Valid` Boot ko unhe chalane ke liye na kahe, isliye akela `@RequestBody Card` khali naam ko seedhe method ke andar jaane deta hai. Interview wala farq bhi yaad rakho: `@NotNull` `""` ko pass kar deta hai, `@NotEmpty` `"   "` (sirf spaces) ko pass kar deta hai, jabki `@NotBlank` `null`, `""` aur sirf-spaces wali string, teeno ko reject karta hai. Isliye naam ke liye `@NotBlank` sahi hai, `@NotNull` ya `@NotEmpty` nahi. Number field par `@Min(1)` bhi bilkul isi tarah kaam karta hai jab fee kam se kam 1 honi chahiye (yahan uski zaroorat nahi kyunki sample `40` bhejta hai).

### Jo aap print nahi karte

Boot ki default `400` body ek time-stamped JSON error hoti hai, isliye use assert ya sample output mein print mat karo. Is chapter ka contract sirf status `400` hai; `{"error":"name"}` jaise custom error payloads agle advice chapter (`@RestControllerAdvice`) mein aayenge.

Request `/card` par `Content-Type: application/json` bhejti hai kyunki body ek record hai, aur baaki REST chapters ki tarah port `0` aur logs band rakhe gaye hain.

### Dependency pehle

Validation ke liye starter chahiye; bina iske annotations kuch nahi karte. Course Boot 4.2.0 hai (interview baseline Boot 3.x, starter ka naam wahi hai), parent version manage karta hai:

```xml
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-validation</artifactId>
</dependency>
```

Annotations `jakarta.validation.*` package mein hain (Boot 3+ aur 4 dono mein `jakarta` hi hai).

### Nested object: cascade validation

Card ke andar address jaisa nested object ho to uspar bhi `@Valid` lagao, tabhi andar ke checks chalenge. Ise cascade validation kehte hain:

```java
record Address(@NotBlank String city) {}
record Card(@NotBlank String name, @Valid Address address) {}
```

`@Valid` nested field par na ho to `city` khali hone par bhi request pass ho jaayegi — yeh aam chhupa bug hai.

### Groups: @Validated

Kabhi create par sakht check aur update par halka check chahiye. Tab constraint ko group do aur controller par `@Validated(Group.class)` lagao:

```java
interface Create {}
record Card(@NotBlank(groups = Create.class) String name) {}

@PostMapping("/card")
String make(@Validated(Create.class) @RequestBody Card card) { ... }
```

Roz ke kaam mein groups kam lagte hain; pehle sada `@Valid` seekho, groups tab jab create/update ke rule sach mein alag hon.

### Custom constraint: ek example

Apna rule banana ho to annotation + validator banao. Example: fee hamesha 10 ke multiple mein ho:

```java
@Constraint(validatedBy = MultipleOfTenValidator.class)
@Target({ElementType.FIELD, ElementType.PARAMETER, ElementType.RECORD_COMPONENT})
@Retention(RetentionPolicy.RUNTIME)
@interface MultipleOfTen {
    String message() default "fee must be a multiple of 10";
    Class<?>[] groups() default {};
    Class<? extends Payload>[] payload() default {};
}

class MultipleOfTenValidator implements ConstraintValidator<MultipleOfTen, Integer> {
    public boolean isValid(Integer fee, ConstraintValidatorContext ctx) {
        return fee != null && fee % 10 == 0;
    }
}
```

Phir record mein `@MultipleOfTen int fee` lagao aur controller par `@Valid` rakho; rule fail ho to wahi 400 milega.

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

Khud try karo. Naya input: `{"name":"   ","fee":60}` post hua (naam mein sirf spaces hain). Kaun sa status milega?

:::answer
400. `@NotBlank` sirf-spaces wali string ko bhi reject karta hai, isliye `@Valid` check fail hota hai aur method `card()` nahi chalti. `@NotEmpty` hota to yeh naam pass ho jaata, aur `@NotNull` hota to `""` bhi pass ho jaata.
:::

## Common mistakes

- `@NotBlank` bina `@Valid` ke. Khali naam method mein chala jata hai.
- Default 400 JSON print karna. Usme timestamp hai.
- Naam ko `if` se check karna aur annotation bhi bhoolna, isliye do rules alag ho jaayein.
- Naam par `@NotNull` ya `@NotEmpty` lagana. `@NotNull` `""` ko pass kar deta hai aur `@NotEmpty` sirf-spaces wale naam ko; `@NotBlank` `null`, `""` aur sirf spaces, teeno reject karta hai. Sample `""` use karta hai.
- `Content-Type: application/json` bhoolna, isliye body `Card` nahi banti aur failure blank check nahi hai.
- Nested object par `@Valid` bhoolna. Andar ke checks nahi chalenge aur khali city pass ho jaayegi.

## Summary

- **Check.** Naam pe `@NotBlank` (jo `null`, `""` aur sirf spaces teeno reject karta hai; `@NotNull` `""` pass karta hai aur `@NotEmpty` sirf spaces pass karta hai), argument pe `@Valid`.
- **Khali/Theek.** `{"name":"","fee":40}` status 400 hai aur method nahi chalti; Meera status 200 hai aur body Meera hai.
- **Body.** Default error document print nahi hota. Usme timestamp hai.
- **Ek jagah.** Annotation hi rule hai. Method mein doosri copy mat rakho.
- **Nested/groups/custom.** Nested object par `@Valid` (cascade), alag rule ke liye `@Validated` groups, apna rule custom constraint se; dependency `spring-boot-starter-validation` hai.

Aage advice us 400 ko `{"error":"name"}` banati hai, text mein ghadi ke bina.

## Practice

1. Naya input: naam par `@NotBlank` ki jagah `@NotEmpty` laga hai, aur `{"name":"   ","fee":60}` post hua (sirf spaces). Status kya hoga, aur `@NotBlank` hota to?

:::answer
200 hoga, kyunki `@NotEmpty` sirf-spaces wali string ko pass kar deta hai aur method chal jaati hai. `@NotBlank` hota to wahi input 400 deta. Aur `@NotNull` to `""` ko bhi pass kar deta; isliye naam ke liye `@NotBlank` chuno.
:::

2. Naya input: Card ke andar `Address` hai jisme `@NotBlank String city` hai, par Card mein address field par `@Valid` nahi laga. `city` khali bhejne par kya hoga?

:::answer
Request pass ho jaayegi, kyunki cascade validation ke bina andar ka check chalta hi nahi. Fix: address field par `@Valid` lagao, tab khali city par 400 milega.
:::
## Interview Q&A

:::qa
@Valid kya karta hai, aur @NotBlank @NotNull/@NotEmpty se kaise alag hai?
---
`@Valid` Boot ko kehta hai ki Jackson ke object banane ke baad aur method se pehle constraint annotations chalao. Check fail ho to method nahi chalti aur status 400 milta hai. `@NotNull` sirf `null` rokta hai (`""` pass ho jaata hai), `@NotEmpty` `null` aur `""` rokta hai par sirf spaces pass kar deta hai, aur `@NotBlank` teeno rokta hai: `null`, `""` aur sirf spaces. Naam ke liye `@NotBlank` isliye sahi hai.
:::

:::qa
Cascade validation kya hai?
---
Nested object ke field par `@Valid` lagane se andar ke checks bhi chalte hain, jaise Address ki khali city reject hoti hai. Woh `@Valid` bhool jao to andar ka rule kabhi chalta hi nahi.
:::

:::qa
@Validated groups kab use hote hain?
---
Jab create aur update ke rule alag hon, constraint ko group dekar controller par `@Validated(Create.class)` lagate hain. Roz ke kaam mein sada `@Valid` hi kaafi hota hai.
:::

:::qa
Custom constraint kaise banate hain?
---
Ek annotation banao jispar `@Constraint(validatedBy = ...)` ho, aur ek validator class jo `ConstraintValidator` implement karke `isValid` mein rule likhe. Phir use `@NotBlank` ki tarah field par lagao.
:::

:::qa
Validation ke liye kaun si dependency chahiye?
---
`spring-boot-starter-validation` chahiye, warna annotations kuch nahi karte. Annotations `jakarta.validation.*` package mein hain, Boot 3.x aur 4.2.0 dono mein.
:::
