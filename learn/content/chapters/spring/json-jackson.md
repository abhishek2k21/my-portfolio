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

Socho ek form jisme har khane ka naam likha hai: naam wala khana, fee wala khana. JSON wahi form hai jo do programs ke beech text ban kar jaata hai.

Sirf `Meera` string post karne se `fee` nahi jaati—caller ko naam aur fee dono chahiye, aur woh network par Java objects nahi bhej sakta. Interview mein record, `Content-Type: application/json`, aur Jackson jo exact text likhta hai uske baare mein poocha jaata hai. Asli job mein GET `/card` `{"name":"Meera","fee":40}` return karta hai, aur usi text ko POST karne par wahi JSON wapas aata hai.

## Definition

JSON objects aur lists store karne ka ek text format hai: object curly braces mein field names aur values ke saath rehta hai, jabki list square brackets mein. Jackson woh library hai jisse Boot Java objects ko JSON text mein aur JSON ko wapas Java objects mein badalta hai; record ke fields usi order mein likhe jaate hain jis order mein uske components declare hon, aur bina aapke jode koi timestamp nahi lagta.

Chhota example: GET par `new Card("Meera", 40)` return karne se body `{"name":"Meera","fee":40}` banti hai.

## How it works

### Bahar aur wapas

`Card` ek record hai jisme `name` aur `fee` hain, aur `CardJson` `@GetMapping("/card")` se `new Card("Meera", 40)` return karta hai. Kyunki class `@RestController` hai, Boot record ko Jackson ke paas bhejta hai, jo components ko order mein likhta hai—naam quotes mein aur numbers bina quotes ke—jisse bina kisi extra space ke `{"name":"Meera","fee":40}` banta hai.

`CardEcho` POST par `@RequestBody Card` leta hai, jahan client wahi JSON `Content-Type: application/json` header ke saath bhejta hai. Us header ke bina Boot incoming bytes ko JSON nahi maanta. Jackson `Card` banata hai aur method wahi record return karti hai, jisse bahar jaate waqt wahi text banta hai—yeh saboot hai ki field names match karte hain (agar JSON mein `Name` likha hota to woh `name` ko nahi bharta).

Boot mein Jackson ka default behavior unknown properties ko ignore karna hai, isliye extra `"note":"x"` wala JSON object bhi `Card` ban jaata hai. Yeh suvidha typos ko chhupa bhi sakti hai; is chapter ke samples sirf do expected fields bhejti hain, aur unknown fields par fail karne ki setting baad mein on ki ja sakti hai.

### Map nahi

`Map` bhi JSON ban sakta hai, par uski key order fixed nahi hoti, isliye test ko `Map` ki string output par lock karna bharosemand nahi hai. Record ka order uske components ke declaration order par chalta hai (wahi record jo aapne Java Core mein seekha), aur `createdAt` jaisa field na jodne se output har run mein ek jaisa rehta hai.

Status abhi bhi `200` hai kyunki yeh methods record ko seedhe return karti hain (`201` chahiye ho to `ResponseEntity` record ko wrap kar sakta hai, jo capstone mein dikhega).

### Field ka naam badalna: @JsonProperty

Java field ka naam aur JSON ka naam alag rakhna ho to `@JsonProperty` lagao. Neeche Java mein `holderName` hai, par JSON mein `holder_name` aayega, dono dishaon mein:

```java
record Card(@JsonProperty("holder_name") String holderName, int fee) {}
// JSON: {"holder_name":"Meera","fee":40}
```

### Date/time: Boot 4 mein built-in, Boot 3 mein JavaTimeModule

Course Boot 4.2.0 hai, jo Jackson 3 use karta hai. Jackson 3 mein `LocalDate` / `LocalDateTime` (`java.time`) ka support built-in hai: koi `JavaTimeModule` register nahi karna padta aur koi alag date dependency nahi chahiye. Date ISO text mein jaati hai, numberon ki list mein nahi:

```java
record Card(String name, LocalDate issuedOn) {}
// JSON: {"name":"Meera","issuedOn":"2026-12-28"}
```

Boot 3.x (interview baseline) alag hai: woh Jackson 2 use karta hai, jahan `java.time` ke liye `jackson-datatype-jsr310` dependency ka `JavaTimeModule` chahiye. Boot 3 ke web starter ke saath woh module khud register ho jaata hai; Boot 3 / Jackson 2 mein khud `ObjectMapper` banao to `mapper.registerModule(new JavaTimeModule())` khud likhna padega. Yeh registration wali baat Boot 3 ki hai, Boot 4 ki nahi. Format hamesha ISO rakho (`2026-12-28`), apna custom format mat banao, taaki doosra program use parse kar sake.

### Unknown properties

Boot ka default unknown JSON field ko ignore karna hai: `{"name":"Meera","fee":40,"note":"x"}` bhi `Card` ban jaata hai aur `note` gayab ho jaata hai. Typo pakadna ho to sakht setting on karo:

```properties
spring.jackson.deserialization.fail-on-unknown-properties=true
```

Tab extra field par request 400 se fail hogi. Chhoti API mein ignore theek hai; paiso wali API mein sakht setting zyada safe hai.

| | record | Map | raw String |
| --- | --- | --- | --- |
| Kya hai | Named components jo Jackson order mein likhe | Keys aur values | Text jo aap pehle se banao |
| Syntax | `record Card(String name, int fee)` | `Map.of("name", "Meera")` | `return "Meera"` |
| Kab use karo | Card jisme naam aur fee ho | Bag jiska shape na ho | Body jo object na ho |
| Speed ya memory | Ek chhota object | Ek map, order contract nahi | Koi parse nahi |
| Common pitfall | Timestamp field | Map print karke key order ki ummeed | Use JSON kehna jab braces na hon |

Kaun sa chunoon? Card ko record ki tarah model karo, `Content-Type: application/json` bhejo, aur body ko usi record mein wapas padho—`Map` tabhi rakho jab shape fixed na ho aur raw `String` plain-text jawabon ke liye.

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

Khud try karo. Naya input: Boot 4.2.0 app mein record `Card(String name, LocalDate issuedOn)` se `new Card("Asha", LocalDate.of(2027, 1, 5))` return hua, aur koi date module register nahi kiya gaya. Body kya hogi, aur kya yeh chalega?

:::answer
Haan, chalega. Body `{"name":"Asha","issuedOn":"2027-01-05"}` hogi. Boot 4 ke Jackson 3 mein `java.time` support built-in hai, isliye `JavaTimeModule` register karne ki zaroorat nahi. Woh registration Boot 3 / Jackson 2 ki baat hai.
:::

## Common mistakes

- POST pe `Content-Type: application/json` bhoolna. Body record nahi banegi.
- `Map` use karke key order assert karna.
- Timestamp field jodna, phir kal sample fail karna.
- JSON key `Name` likhna aur yeh ummeed ki woh `name` bharega.
- Jackson wale chapter se pehle record return karna. Aap ab yahan ho. Pehle chapters jaan boojh kar strings pe the.
- Date ko custom format mein bhejna, ya Boot 4 mein `JavaTimeModule` register karne ki koshish karna. ISO format (`2026-12-28`) rakho; Boot 4 / Jackson 3 mein `java.time` built-in hai, aur `JavaTimeModule` sirf Boot 3 / Jackson 2 (`jackson-datatype-jsr310`) ka mechanism hai.

## Summary

- **Record.** `Card(String name, int fee)` shape hai.
- **GET/POST.** GET body `{"name":"Meera","fee":40}` hai; POST par wahi text, JSON content type ke saath, bina badle wapas aata hai.
- **Order.** Components declaration order mein likhte hain. Map woh vaada nahi karta.
- **Naam/date.** `@JsonProperty` JSON naam badalta hai; Boot 4 / Jackson 3 mein `LocalDate` built-in support se ISO text (`2026-12-28`) banta hai, bina kisi module registration ke. Boot 3 / Jackson 2 mein yahi kaam `jackson-datatype-jsr310` ka `JavaTimeModule` karta hai.
- **Unknown field.** Boot default mein ignore karta hai; `fail-on-unknown-properties=true` se sakht ho jaata hai.

Agla chapter XML hai, JSON jaisa hi ek body, tags ke saath. Uske baad `@NotBlank` khali naam rokta hai.

## Practice

1. Naya input: record `Card(@JsonProperty("holder_name") String holderName, int fee)` se `new Card("Rahul", 60)` return hua. JSON body kya hogi?

:::answer
`{"holder_name":"Rahul","fee":60}`. `@JsonProperty` JSON naam `holder_name` rakhta hai, Java naam `holderName` nahi.
:::

2. Naya input: POST body `{"name":"Rahul","fee":60,"note":"x"}` aayi aur sakht setting on nahi hai. Kya hoga, aur setting on hoti to?

:::answer
Card ban jaayega aur `note` ignore ho jaayega, kyunki Boot ka default unknown field ignore karna hai. `fail-on-unknown-properties=true` on hota to request 400 se fail hoti.
:::
## Interview Q&A

:::qa
Boot controller mein Jackson kya karta hai?
---
Jackson return hue record ko JSON banata hai aur JSON request body ko wapas record. Tum use khud call nahi karte; `@RestController` aur web starter yeh kaam karte hain.
:::

:::qa
@JsonProperty kab use karte hain?
---
Jab JSON ka field naam Java ke naam se alag rakhna ho, jaise Java `holderName` aur JSON `holder_name`. Yeh dono dishaon mein kaam karta hai, padhne aur likhne mein.
:::

:::qa
LocalDate JSON mein kaise jaata hai?
---
`LocalDate` ISO text banta hai, jaise `"2026-12-28"`. Course ke Boot 4.2.0 mein Jackson 3 hai aur `java.time` support built-in hai, isliye koi module register nahi karna. Interview baseline Boot 3.x mein Jackson 2 hai: wahan `jackson-datatype-jsr310` ka `JavaTimeModule` chahiye, jo Boot 3 web starter ke saath khud register ho jaata hai.
:::

:::qa
Unknown JSON field ka kya hota hai?
---
Boot ka default use ignore karna hai, isliye extra `note` field ke saath bhi Card ban jaata hai. `spring.jackson.deserialization.fail-on-unknown-properties=true` se wohi request 400 se fail hogi.
:::

:::qa
Map ki jagah record kyun?
---
Record ke field naam aur order fixed hote hain, isliye JSON har run mein ek jaisa banta hai. `Map` ke key order ka koi vaada nahi hota.
:::
