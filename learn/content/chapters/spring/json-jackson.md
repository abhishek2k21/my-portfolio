---
title: JSON aur Jackson
slug: json-jackson
section: spring
description: Jackson record ko JSON banata hai aur JSON body ko record. Fields name phir fee rehte hain, bina timestamp ke.
tags: [json, jackson, record]
template: concept
code: java
---

## Why it matters

Sirf `Meera` string post karne se `fee` nahi jaati—caller ko naam aur fee dono chahiye, aur woh network par Java objects nahi bhej sakta. Interview mein record, `Content-Type: application/json`, aur Jackson jo exact text likhta hai uske baare mein poocha jaata hai. Asli job mein GET `/card` `{"name":"Meera","fee":40}` return karta hai, aur usi text ko POST karne par wahi JSON wapas aata hai.

## Definition

Jackson ko warehouse ke shipping packer ki tarah samjho: aapka Java `record` app ki memory mein rehta hai, aur jab use HTTP par bhejna hota hai to Jackson use labeled JSON text mein pack karta hai—aur doosre end par aaye JSON text ko wapas Java `record` mein unpack karta hai. JSON objects aur lists store karne ka ek text format hai: object curly braces mein quoted field names aur values ke saath rehta hai, jabki list square brackets mein. Jackson record ke fields ko unke declaration order mein likhta hai, bina kisi timestamp ke jab tak aap khud na jodein.

Chhota example: GET par `new Card("Meera", 40)` return karne se body `{"name":"Meera","fee":40}` banti hai.

## How it works

### Bahar aur wapas

`Card` ek record hai jisme `name` aur `fee` hain, aur `CardJson` `@GetMapping("/card")` se `new Card("Meera", 40)` return karta hai. Kyunki class `@RestController` hai, Boot record ko Jackson ke paas bhejta hai, jo components ko order mein likhta hai—naam quotes mein aur numbers bina quotes ke—jisse bina kisi extra space ke `{"name":"Meera","fee":40}` banta hai.

`CardEcho` POST par `@RequestBody Card` leta hai, jahan client wahi JSON `Content-Type: application/json` header ke saath bhejta hai. Us header ke bina Boot incoming bytes ko JSON nahi maanta. Jackson `Card` banata hai aur method wahi record return karti hai, jisse bahar jaate waqt wahi text banta hai—yeh saboot hai ki field names match karte hain (agar JSON mein `Name` likha hota to woh `name` ko nahi bharta).

Boot mein Jackson ka default behavior unknown properties ko ignore karna hai, isliye extra `"note":"x"` wala JSON object bhi `Card` ban jaata hai. Yeh suvidha typos ko chhupa bhi sakti hai; is chapter ke samples sirf do expected fields bhejti hain, aur unknown fields par fail karne ki setting baad mein on ki ja sakti hai.

### Map nahi

`Map` bhi JSON ban sakta hai, par uski key order fixed nahi hoti, isliye test ko `Map` ki string output par lock karna bharosemand nahi hai. Record ka order uske components ke declaration order par chalta hai (wahi record jo aapne Java Core mein seekha), aur `createdAt` jaisa field na jodne se output har run mein ek jaisa rehta hai.

Status abhi bhi `200` hai kyunki yeh methods record ko seedhe return karti hain (`201` chahiye ho to `ResponseEntity` record ko wrap kar sakta hai, jo capstone mein dikhega).

| | record | Map | raw String |
| --- | --- | --- | --- |
| Kya hai | Named components jo Jackson order mein likhe | Keys aur values | Text jo aap pehle se banao |
| Syntax | `record Card(String name, int fee)` | `Map.of("name", "Meera")` | `return "Meera"` |
| Kab use karo | Card jisme naam aur fee ho | Bag jiska shape na ho | Body jo object na ho |
| Speed ya memory | Ek chhota object | Ek map, order contract nahi | Koi parse nahi |
| Common pitfall | Timestamp field | Map print karke key order ki ummeed | Use JSON kehna jab braces na hon |

Kaun sa chunoon? Card ko record ki tarah model karo, `Content-Type: application/json` bhejo, aur body ko usi record mein wapas padho—`Map` tabhi rakho jab shape fixed na ho aur raw `String` plain-text jawabon ke liye.

### `@JsonProperty` aur `LocalDate` / `Instant` serialization

Jab koi external API snake_case `"card_holder"` bheje aur aapke Java record mein camelCase `cardHolder` ho, tab `@JsonProperty` unhe map karta hai. Aur jab aapke record mein `java.time.LocalDate` ya `java.time.Instant` ho, to Spring Boot ka Jackson setup unhe numeric array ke bajay saaf ISO-8601 strings (`"2026-04-15"` aur `"2026-04-15T10:30:00Z"`) mein serialize karta hai (custom date pattern ke liye `@JsonFormat(pattern = "dd-MM-yyyy")` lagayein):

```java
import com.fasterxml.jackson.annotation.JsonFormat;
import com.fasterxml.jackson.annotation.JsonProperty;
import java.time.Instant;
import java.time.LocalDate;

record MemberCard(
    @JsonProperty("card_holder") String cardHolder,
    @JsonFormat(pattern = "yyyy-MM-dd") LocalDate issuedOn,
    Instant createdAt
) {}
// Serializes as: {"card_holder":"Meera","issuedOn":"2026-04-15","createdAt":"2026-04-15T10:30:00Z"}
```

`pom.xml` mein Spring Boot `4.2.0` Jackson JSON support ko `spring-boot-starter-webmvc` ke zariye laata hai (jabki Boot 3 mein `spring-boot-starter-web` tha):

```xml
<!-- Spring Boot 4.2.0 (Boot 3 used spring-boot-starter-web) -->
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-webmvc</artifactId>
</dependency>
```

## Example

Ek GET, phir POST jo echo kare. Bodies guess karo.

```java CardJson.java run
package dev.learn.library;

import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@SpringBootApplication
@RestController
public class CardJson {
    public static void main(String[] args) throws Exception {
        // Jackson writes the record in component order
        System.setProperty("server.port", "0");
        System.setProperty("spring.main.banner-mode", "off");
        System.setProperty("logging.level.root", "OFF");
        System.setProperty("spring.main.log-startup-info", "false");
        try (var ctx = SpringApplication.run(CardJson.class, args)) {
            String port = ctx.getEnvironment().getProperty("local.server.port");
            HttpResponse<String> res = HttpClient.newHttpClient().send(
                    HttpRequest.newBuilder(URI.create("http://127.0.0.1:" + port + "/card")).build(),
                    HttpResponse.BodyHandlers.ofString());
            System.out.println(res.body());
        }
    }

    @GetMapping("/card")
    Card card() {
        return new Card("Meera", 40);
    }
}

record Card(String name, int fee) {}
```

**Expected output**

```output
{"name":"Meera","fee":40}
```

```java CardEcho.java run
package dev.learn.library;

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
public class CardEcho {
    public static void main(String[] args) throws Exception {
        // the same JSON comes back as a record and out again
        System.setProperty("server.port", "0");
        System.setProperty("spring.main.banner-mode", "off");
        System.setProperty("logging.level.root", "OFF");
        System.setProperty("spring.main.log-startup-info", "false");
        try (var ctx = SpringApplication.run(CardEcho.class, args)) {
            String port = ctx.getEnvironment().getProperty("local.server.port");
            HttpRequest req = HttpRequest.newBuilder(URI.create("http://127.0.0.1:" + port + "/card"))
                    .header("Content-Type", "application/json")
                    .POST(HttpRequest.BodyPublishers.ofString("{\"name\":\"Meera\",\"fee\":40}"))
                    .build();
            HttpResponse<String> res = HttpClient.newHttpClient().send(req, HttpResponse.BodyHandlers.ofString());
            System.out.println(res.body());
        }
    }

    @PostMapping("/card")
    Card card(@RequestBody Card card) {
        return card;
    }
}

record Card(String name, int fee) {}
```

**Expected output**

```output
{"name":"Meera","fee":40}
```

GET record Java mein banata hai. Jackson use likhta hai. POST JSON ko record mein padhta hai. Jackson us record ko likhta hai. Header `Content-Type: application/json` Boot ko andar aate waqt Jackson use karne ko kehta hai. Field order name phir fee hai, kyunki record waisa hai. Text mein ghadi nahi hai.

Khud try karo. GET `/card` ki body kya hai?

:::answer
{"name":"Meera","fee":40}. name fee se pehle hai kyunki record unhe us order mein likhta hai. Fee number hai, string nahi. Timestamp nahi hai. Usi text ka POST wahi body return karta hai.
:::

## Common mistakes

- POST pe `Content-Type: application/json` bhoolna. Body record nahi banegi.
- `Map` use karke key order assert karna.
- Timestamp field jodna, phir kal sample fail karna.
- JSON key `Name` likhna aur yeh ummeed ki woh `name` bharega.
- Jackson wale chapter se pehle record return karna. Aap ab yahan ho. Pehle chapters jaan boojh kar strings pe the.
- Pretty-print. Sample ek line hai, extra spaces nahi.

## Summary

- **Record.** `Card(String name, int fee)` declaration order mein `{"name":"Meera","fee":40}` banta hai.
- **POST.** `Content-Type: application/json` ke saath JSON bhejne par `@RequestBody Card` mein deserialize hota hai.
- **Renaming.** `@JsonProperty("card_holder")` JSON snake_case keys ko Java camelCase fields se map karta hai.
- **Dates.** `LocalDate` aur `Instant` default mein ISO-8601 strings ki tarah serialize hote hain (`@JsonFormat` se customize kar sakte hain).
- **Stability.** Contracts ke liye `Map` aur snapshot tests mein dynamic timestamps se bachein.

Agla chapter XML hai, JSON jaisa hi ek body, tags ke saath. Uske baad `@NotBlank` khali naam rokta hai.

## Practice

1. Aapke paas `record MemberCard(@JsonProperty("full_name") String fullName, LocalDate joinedOn) {}` hai aur aap `new MemberCard("Kiran", LocalDate.of(2026, 5, 1))` return karte ho. Kaun sa JSON banega?

:::answer
{"full_name":"Kiran","joinedOn":"2026-05-01"}. @JsonProperty fullName ko "full_name" mein rename karta hai, aur Jackson LocalDate ko ISO-8601 string "2026-05-01" ke roop mein serialize karta hai.
:::

2. Ek client `CardEcho` par `{"name":"Rahul","fee":75}` POST karta hai bina `Content-Type: application/json` bheje. Kya hoga?

:::answer
Boot incoming bytes ko @RequestBody Card ke liye JSON nahi maanta aur record deserialize karne ke bajay request ko reject kar deta hai (aam taur par 415 Unsupported Media Type).
:::

## Interview Q&A

:::qa
Boot controller mein Jackson kya karta hai?
---
Woh return hue record ko JSON banata hai aur JSON request body ko record. CardJson new Card("Meera", 40) return karta hai aur body {"name":"Meera","fee":40} hai. CardEcho us text ko Card mein padhta hai kyunki request application/json kehti hai, phir record return karta hai, jo wahi text banta hai.
:::

:::qa
Jackson mein snake_case JSON keys aur Java time types kaise map karte hain?
---
JSON snake_case aur Java camelCase ke beech map karne ke liye record component ya field par @JsonProperty("card_holder") lagayein. LocalDate aur Instant jaise java.time types ko Boot ka Jackson setup default mein ISO-8601 strings ("2026-04-15" aur "2026-04-15T10:30:00Z") ki tarah serialize karta hai, aur @JsonFormat pattern customize kar sakta hai.
:::

:::qa
Map ki jagah record kyun?
---
Record ka order aur naam fixed hain. name phir fee component list hai. Map ke JSON key order ka contract nahi, isliye test jo poore object ki ek spelling expect kare flake karta hai. Timestamp field line ko har run badal deta, isliye test DTOs deterministic rakho.
:::

:::qa
POST pe content type kyun zaroori hai?
---
Bytes {"name":"Meera","fee":40} raw string ho sakte hain, jo pichhla chapter post karta tha. Content-Type: application/json Boot ko body ko Card mein deserialize karne ke liye Jackson use karne ko kehta hai.
:::

:::qa
Unknown JSON field ka kya hota hai?
---
Boot ka default unknown JSON properties ko ignore karna hai. name aur fee ke bagal mein note field phir bhi Card banati hai, aur extra text gayab ho jata hai. Unknown properties pe fail karna Jackson ki setting hai jo aap baad mein on kar sakte ho.
:::

### Interview me ye bolo:

- "Jackson Java `record` components ko declaration order mein serialize karta hai aur `@RequestBody` payloads ko deserialize karne ke liye `Content-Type: application/json` maangta hai."
- "Alag JSON key names (jaise `card_holder` ko `cardHolder`) map karne ke liye `@JsonProperty` use karo, jabki `LocalDate` aur `Instant` default mein ISO-8601 strings ki tarah serialize hote hain."
- "Spring Boot mein Jackson default taur par unknown JSON properties ignore karta hai—zaroorat ho to unknown properties par fail karna on kar sakte hain."
