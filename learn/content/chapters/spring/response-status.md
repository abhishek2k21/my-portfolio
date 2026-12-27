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

Socho post office ki receipt par mohar: mohar batati hai parcel mila, bana, ya pata galat tha. HTTP status wahi mohar hai aur body receipt par likhi baat hai.

Jo method hamesha `200` return kare, woh caller ko yeh nahi bata sakti ki card naya bana ya woh ID kabhi maujood hi nahi thi, jisse caller ko body text se andaza lagana padta hai. Interview mein `ResponseEntity` aur aam HTTP status codes poochhe jaate hain. Asli job mein naam `Meera` post karne par `201` milta hai, aur card `2` maangne par `404` ke saath shabd `missing` milta hai.

## Definition

`ResponseEntity` ek hi jawab mein HTTP status code aur response body dono rakhta hai: `status(201)` ka matlab hai card ban gaya, aur `status(404)` ka matlab hai ID nahi mili. `@RequestBody` post kiye gaye text ko `String` mein padhta hai, isliye in jawabon ki body abhi bhi plain text hai, JSON nahi.

Status number batata hai ki kya hua aur body woh text hai jise caller padhta hai, isliye gayab card par `200` bhejna galat hai kyunki `200` ka matlab "mil gaya" hota hai.

Chhota example: text `Meera` POST karne par `201` aur `Meera` print hota hai.

## How it works

### Aap status chunte ho

Aam return value default mein `200` bhejti hai, par yeh hamesha ka rule nahi hai: `@ResponseStatus` annotation, `ResponseEntity`, ya exception handler us status ko badal sakte hain. `MakeCard` iske bajay `ResponseEntity.status(201).body(name)` return karta hai, jisse client `201` aur phir `Meera` print karta hai. Post kiya gaya text request ki body (headers ke baad ke bytes) mein aata hai, jise `@RequestBody String name` padhta hai—yeh na path variable hai aur na query parameter. Client ise `POST` aur `BodyPublishers.ofString("Meera")` se bhejta hai, aur raw string ke liye `Content-Type` header zaroori nahi hota (JSON ko woh agle chapter mein chahiye hoga).

`MissCard` ek ID dhoondhta hai jahan `1` par `200` aur `Meera` milta, par client `2` maangta hai. Kyunki `2`, `1` nahi hai, method `ResponseEntity.status(404).body("missing")` return karti hai aur `404` phir `missing` print hota hai. Method exception throw karne ke bajay saaf jawab deti hai. Bina handler ke throw ki gayi aam exception par Boot `500` aur timestamp wali error JSON bhejta hai, par throw hamesha 500 nahi hota: `@ResponseStatus` lagi exception ya ch15 ka exception handler use 404 jaise status mein badal sakta hai. `ResponseEntity` wahi shabd bhejta hai jo aapne likha.

### Jo codes aap sach mein use karoge

`200` ka matlab hai GET ko resource mil gaya, `201` ka matlab hai POST ne resource banaya, aur `204` ka matlab hai bina body ke safalta (yahan use nahi hua). `400` ka matlab caller ne galat request bheji, `404` ka matlab ID nahi mili, aur `500` ka matlab server toot gaya—yahan aap `201` aur `404` chunte ho, `500` jaan-boojh kar nahi. `500` dikhe to aam taur par koi unhandled exception hai, par har throw 500 nahi hota — handler ya `@ResponseStatus` use doosra status de sakta hai (ch15).

`@PostMapping("/card")` `@GetMapping` ka POST joda hai. Ek hi controller mein alag methods par GET aur POST same path rakh sakti hain; yahan dono programs alag processes mein hain aur baad ki class dono ko saath rakhegi.

`String` `@RequestBody` poora post kiya gaya text hota hai—aap usse `fee` jaise field nahi maang sakte jab tak agle chapter mein Jackson na aa jaaye, isliye abhi raw text par raho.

### @ResponseStatus: annotation se status

Status method par annotation se bhi set hota hai. Yeh plain return ke default 200 ko badal deta hai:

```java
@ResponseStatus(HttpStatus.CREATED) // 201
@PostMapping("/card2")
String make(@RequestBody String name) {
    return name;
}
```

Wahi annotation exception class par lage to throw ka status bhi wahi hota hai, 500 nahi:

```java
@ResponseStatus(HttpStatus.NOT_FOUND) // 404
class MissingCard extends RuntimeException {}
```

Toh teen raaste yaad rakho: plain return default 200 (annotation badal sakta hai), `ResponseEntity` status + body ek saath, aur throw ka status handler ya `@ResponseStatus` tay karta hai (bina dono ke aam exception 500 hai).

| | 200 | 201 | 404 |
| --- | --- | --- | --- |
| Kya hai | Mila, ya sadi safalta | Bana | Wahan nahi |
| Syntax | aam return, ya `ResponseEntity.ok` | `ResponseEntity.status(201).body(name)` | `ResponseEntity.status(404).body("missing")` |
| Kab use karo | GET `/card/1` | POST jo naam store kare | GET `/card/2` jab 2 store hui hi na ho |
| Speed ya memory | Woh body jo aap return karo | Woh body jo aap return karo | Chhota shabd, stack trace nahi |
| Common pitfall | Naye card ke liye 200 | Read ke liye 201 | Bina handler throw karna, jo aam taur par 500 banta hai |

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

`MakeCard` posted string padhta hai aur use 201 ke saath wapas bhejta hai. Abhi list nahi hai. Status hi lesson hai. `MissCard` sirf id 1 ko maujood maanta hai. Client 2 maangta hai. Body shabd missing hai. Status 404 hai. Path ka naam `"id"` likha hai. `status(404)` ki jagah bina handler throw karne par aam taur par 500 aur timestamp hota; `@ResponseStatus` ya ch15 ka handler hota to throw bhi 404 ban sakta tha. Method yahan seedha jawab deti hai.

Khud try karo. `/card` pe text Meera POST karo. Do lines kya hain?

:::answer
201, phir Meera. ResponseEntity.status(201) status set karta hai. Body request body hai, bina badle. 200 create ke liye galat status hota. 404 doosra program hai, id 2 ke liye.
:::

## Common mistakes

- Create ke liye 200 return karna. Caller read aur write ko alag nahi kar sakta.
- Gayab id pe bina handler ya `@ResponseStatus` ke throw karna. Woh aam taur par 500 banta hai, aur body Boot ki error JSON hai.
- Woh error JSON print karna. Usme timestamp hai.
- `@RequestBody` bhoolna, isliye posted text aata hi nahi.
- Yeh maan lena ki plain return hamesha 200 aur throw hamesha 500 hota hai. `@ResponseStatus`, `ResponseEntity`, aur handler dono badal sakte hain.
- GET ke liye 201. Created likhne ke liye hai.

## Summary

- **Create.** POST Meera 201 aur Meera return karta hai.
- **Body.** `@RequestBody String` posted text hai, JSON nahi.
- **Gayab.** GET `/card/2` 404 aur missing return karta hai.
- **Jawab.** Method `ResponseEntity` return karti hai. Woh throw nahi karti.
- **Codes.** 200 mila, 201 bana, 404 wahan nahi. Plain return default 200 hai aur bina handler throw aam taur par 500, par `@ResponseStatus`/`ResponseEntity`/handler dono badal sakte hain.

Aage Jackson record ko JSON banata hai, naam aur fee ke saath.

## Practice

1. Naya input: POST `/card` par text `Rahul` bheja gaya, wahi `MakeCard` method. Status aur body kya honge?

:::answer
201, phir Rahul. `ResponseEntity.status(201)` status set karta hai aur body posted text hai.
:::

2. Naya input: ek exception class par `@ResponseStatus(HttpStatus.NOT_FOUND)` laga hai aur method use throw karti hai, bina kisi handler ke. Status 500 hoga ya 404?

:::answer
404 hoga. Throw hamesha 500 nahi hota; `@ResponseStatus` exception ka status tay karta hai. Bina annotation aur bina handler ke aam exception hi 500 banti hai.
:::
## Interview Q&A

:::qa
ResponseEntity kya jodta hai?
---
`ResponseEntity` status aur body ek hi jawab mein jodta hai, jaise 201 ke saath naam ya 404 ke saath `missing`. Plain return default 200 hai, par `@ResponseStatus` use badal sakta hai.
:::

:::qa
@RequestBody String kya hai?
---
Woh POST ka raw text hai jo headers ke baad aata hai. Uske fields nahi hote; naam aur fee wala JSON object ch12 mein Jackson se aayega.
:::

:::qa
Yahan kaun se status codes maayne rakhte hain?
---
200 safal read, 201 create, 400 galat request, 404 not found, aur 204 bina body ki safalta hai. 500 unhandled server error hai, jo jaan-boojh kar return nahi karte.
:::

:::qa
Kya throw karna hamesha 500 hota hai?
---
Nahi. Bina handler ke aam exception 500 banti hai, par `@ResponseStatus` lagi exception ya ch15 ka exception handler use 404 jaise status mein badal sakta hai.
:::

:::qa
Kya ek class POST aur GET dono rakh sakti hai?
---
Haan, ek controller `POST /card` aur `GET /card/{id}` dono map kar sakta hai. Yeh samples alag hain taaki har output ek hi kahani ho.
:::
