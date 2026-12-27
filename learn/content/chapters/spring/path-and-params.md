---
title: Path aur request params
slug: path-and-params
section: spring
description: Path variable URL ka hissa hai, request parameter ? ke baad aata hai, aur request header HTTP headers mein. Spring Boot parent -parameters se compile karta hai isliye parameter names preserved rehte hain.
tags: [path-variable, request-param]
template: concept
code: java
---

## Why it matters

Jo method hamesha `Meera` return kare, woh `Rahul` ke liye jawab nahi de sakti—naam request ke saath hi aana chahiye. Path variable URL se kisi item ka naam nikaalta hai, jabki query parameter question mark ke baad wali key padhta hai. Interview mein aapse `@PathVariable` aur `@RequestParam` ke saath annotation mein naam likhne ki zaroorat poochhi jaati hai. Asli job mein GET `/desk/Meera` `Meera` return karta hai, aur GET `/fee?rupees=40` `40` return karta hai.

## Definition

Ise parcel delivery ki tarah samjho: ghar ka pata (`/desk/Meera`) `@PathVariable` hai, sawal ke nishaan ke baad wala note (`?rupees=40`) `@RequestParam` hai, aur lifafe ke bahar lagi stamp (`X-Client-Id: web`) `@RequestHeader` hai. `@PathVariable("name")` URL ke path segment ko bind karta hai, `@RequestParam("rupees")` query key-value jodi ko, aur `@RequestHeader("X-Client-Id")` HTTP request header ko padhta hai. Standard `spring-boot-starter-parent` builds `-parameters` flag ke saath compile hoti hain (JDK 8+ parameter names bytecode mein rakhe jaate hain), isliye standard Boot build mein bina quotes ke `@PathVariable String name` bhi chalta hai; 500 error sirf custom compiler setups mein aata hai jahan `-parameters` band ho.

Chhota example: `/desk/Meera` `Meera` return karta hai, aur `?rupees=40` `40` return karta hai.

## How it works

### Naam, `-parameters`, aur `@RequestHeader`

`@GetMapping("/desk/{name}")` URL mein `name` naam ka slot banata hai, aur `@PathVariable("name")` method argument ko usi slot se bharta hai. Standard Spring Boot Maven/Gradle build mein jo `spring-boot-starter-parent` (4.2.0) use karta hai, compiler apne aap `-parameters` pass karta hai—jisse JDK 8+ parameter names `.class` files mein rehte hain aur `@PathVariable String name` bina `"name"` dohraaye chal jaata hai. Naam na likhne par aane wala 500 error **compiler-setup-specific** hai: yeh sirf tab hota hai jab koi build `-parameters` ke bina compile kare (jaise seedha `javac` call). Annotation mein `"name"` likhne se code har compiler setup par chalta hai, jaise `DeskPath` mein hota hai.

`FeeParam` `/fee` par `@RequestParam("rupees")` use karta hai taaki `/fee?rupees=40` se `40` ek `int` argument mein bind ho jaaye, jise Boot text se parse karke `"40"` body ke roop mein bhejta hai. Agar `rupees` na bheja jaaye to Boot 400 error deta hai jiski default body mein timestamp hota hai—isliye yeh samples hamesha parameter bhejti hain taaki output sirf `40` rahe (missing value ke fallback ke liye error body print karne ki jagah annotation par `defaultValue` use karein).

Jab metadata URL ke bajay HTTP headers mein ho—jaise client ID, locale, ya correlation ID—tab `@RequestHeader` use karein:

```java
@GetMapping("/whoami")
String whoami(@RequestHeader(value = "X-Client-Id", defaultValue = "unknown") String clientId) {
    return clientId;
}
```

Path variable kisi ek item ko identify karta hai (kaun si desk ya card), query parameter `?` ke baad filter ya option laata hai (kitne rupees ya kaun sa page), aur `@RequestHeader` HTTP headers se request metadata padhta hai.

`pom.xml` mein Spring Boot `4.2.0` `spring-boot-starter-webmvc` use karta hai (Boot 3 mein `spring-boot-starter-web` tha), aur `spring-boot-starter-parent` `-parameters` khud enable karta hai:

```xml
<!-- Spring Boot 4.2.0 (Boot 3 used spring-boot-starter-web) -->
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-webmvc</artifactId>
</dependency>
```

### Do programs, do processes

Har sample port `0` par apna server start karta hai aur ek call ke baad context band kar deta hai, isliye dono memory share nahi karte—`DeskPath` ko `rupees` se matlab nahi aur `FeeParam` ko `Meera` se nahi. Baad ka capstone dono ko ek controller mein rakhega; yahan focus sirf binding par hai. Return type abhi bhi `String` aur status `200` hai, jabki `ResponseEntity` (201 ya 404 ke liye) aur JSON agle chapters mein aayenge.

| | @PathVariable | @RequestParam | @RequestHeader |
| --- | --- | --- | --- |
| Kya hai | Path ka segment | `?` ke baad ki jodi | HTTP header ki value |
| Syntax | `/desk/{name}` + `@PathVariable("name")` | `/fee?rupees=40` + `@RequestParam("rupees")` | `@RequestHeader("X-Client-Id")` |
| Kab use karo | Kaun ya kaun sa resource | Filter, count, flag | Client metadata ya correlation ID |
| Speed ya memory | URL se ek string | Text se ek conversion | Ek header lookup |
| Common pitfall | Bina `-parameters` wali build mein `"name"` chhodna | Zaroori param chhodne se 400 | Header names ko case-sensitive samajhna |

Kaun sa chunoon? Item ki identity `@PathVariable` mein rakho, filter ya count `@RequestParam` mein, aur transport metadata `@RequestHeader` mein. Agar code `spring-boot-starter-parent` ke bahar bina `-parameters` ke compile ho sakta hai, to annotation mein naam likh do.

## Example

Path, phir query. Bodies guess karo.

```java DeskPath.java run
package dev.learn.library;

import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RestController;

@SpringBootApplication
@RestController
public class DeskPath {
    public static void main(String[] args) throws Exception {
        // the name in the path is the body
        System.setProperty("server.port", "0");
        System.setProperty("spring.main.banner-mode", "off");
        System.setProperty("logging.level.root", "OFF");
        System.setProperty("spring.main.log-startup-info", "false");
        try (var ctx = SpringApplication.run(DeskPath.class, args)) {
            String port = ctx.getEnvironment().getProperty("local.server.port");
            HttpResponse<String> res = HttpClient.newHttpClient().send(
                    HttpRequest.newBuilder(URI.create("http://127.0.0.1:" + port + "/desk/Meera")).build(),
                    HttpResponse.BodyHandlers.ofString());
            System.out.println(res.body());
        }
    }

    @GetMapping("/desk/{name}")
    String desk(@PathVariable("name") String name) {
        return name;
    }
}
```

**Expected output**

```output
Meera
```

```java FeeParam.java run
package dev.learn.library;

import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@SpringBootApplication
@RestController
public class FeeParam {
    public static void main(String[] args) throws Exception {
        // rupees arrives after the question mark
        System.setProperty("server.port", "0");
        System.setProperty("spring.main.banner-mode", "off");
        System.setProperty("logging.level.root", "OFF");
        System.setProperty("spring.main.log-startup-info", "false");
        try (var ctx = SpringApplication.run(FeeParam.class, args)) {
            String port = ctx.getEnvironment().getProperty("local.server.port");
            HttpResponse<String> res = HttpClient.newHttpClient().send(
                    HttpRequest.newBuilder(URI.create("http://127.0.0.1:" + port + "/fee?rupees=40")).build(),
                    HttpResponse.BodyHandlers.ofString());
            System.out.println(res.body());
        }
    }

    @GetMapping("/fee")
    String fee(@RequestParam("rupees") int rupees) {
        return Integer.toString(rupees);
    }
}
```

**Expected output**

```output
40
```

`/desk/Meera` `name` bharta hai. Method woh string return karti hai. Body Meera hai. `/fee?rupees=40` int bharta hai. `Integer.toString` body 40 banata hai. Dono programs annotation ke andar naam likhte hain taaki Boot ke parent POM ke bahar bina `-parameters` ke compile hone par bhi code chale (jabki `spring-boot-starter-parent` default mein `-parameters` enable karta hai). Programs sirf body print karti hain, kyunki dono calls safal hain.

Khud try karo. GET `/desk/Meera` kaun si body deta hai?

:::answer
Meera. Path variable slot {name} se bind hota hai. Method woh string waisi return karti hai. Path mein Rahul ho to body Rahul hoti hai. Fee wali query doosra program hai.
:::

## Common mistakes

- Yeh maan lena ki `@PathVariable String name` hamesha 500 deta hai—yeh sirf tab hota hai jab aapka compiler setup `-parameters` na lagaye (`spring-boot-starter-parent` default mein `-parameters` enable karta hai).
- Zaroori fee ko sirf path mein rakhna aur use filter kehna. Fee item ka naam nahi hai.
- Optional `@RequestParam` ya `@RequestHeader` par `defaultValue` / `required = false` bhoolna, jisse missing value par 400 error aata hai.
- Yeh ummeed karna ki `/desk/Meera` us method ko lage jo sirf `/desk` pe mapped ho.
- `fee` se int return karke hairaan hona ki woh phir bhi text banta hai. Body dono taraf text hai.
- Ek program mein do servers jo fixed port pe laden. Yeh programs port 0 aur ek call use karti hain.

## Summary

- **Path.** `@PathVariable` URL segment bind karta hai (`/desk/Meera` -> `Meera`).
- **Query.** `@RequestParam` `?` ke baad ki key bind karta hai (`/fee?rupees=40` -> `40`).
- **Header.** `@RequestHeader("X-Client-Id")` HTTP header metadata padhta hai, optional `defaultValue` ke saath.
- **`-parameters`.** `spring-boot-starter-parent` `-parameters` ke saath compile karta hai (JDK 8+ parameter names preserved), isliye `"name"` chhodne par 500 error compiler-setup-specific hai.
- **Status.** Aam returns 200 par default hote hain. 201 ya 404 chunna agla chapter hai.

Aage `ResponseEntity` status set karta hai, aur request body posted text uthati hai.

## Practice

1. Aap `DeskPath` par GET `/desk/Rahul` call karte ho. Kya print hota hai, aur kya `spring-boot-starter-parent` ke neeche `@PathVariable String name` chalega?

:::answer
Rahul print hota hai. Haan, spring-boot-starter-parent ke neeche @PathVariable String name chalega kyunki woh default mein -parameters ke saath compile karta hai aur parameter names bytecode mein rakhta hai; @PathVariable("name") sirf un compiler setups ke liye zaroori hai jo -parameters chhod dete hain.
:::

2. Ek method mein `@RequestHeader(value = "X-Client-Id", defaultValue = "unknown") String clientId` hai. Agar request `X-Client-Id: mobile-app` bheje to kya return hoga, aur agar header na bheje to?

:::answer
Header bhejne par "mobile-app" return hoga, aur header na bhejne par "unknown" return hoga kyunki defaultValue diya gaya hai (jisse 400 Bad Request nahi aati).
:::

## Interview Q&A

:::qa
@PathVariable, @RequestParam, aur @RequestHeader kab use karte hain?
---
URL path mein kisi specific resource ko pehchanne ke liye @PathVariable (/desk/Meera), ? ke baad filter ya options ke liye @RequestParam (/fee?rupees=40), aur X-Client-Id ya correlation ID jaise HTTP metadata ke liye @RequestHeader use karte hain.
:::

:::qa
Kya @PathVariable String name mein naam chhodne se hamesha 500 error aata hai?
---
Nahi—yeh 500 error compiler-setup-specific hai. Spring Boot ka parent POM (spring-boot-starter-parent) default mein -parameters ke saath compile karta hai (JDK 8+ parameter names .class files mein rehte hain), isliye @PathVariable String name seedhe chalta hai. 500 sirf tab aata hai jab build -parameters ke bina compile kare; ("name") likhne se code har jagah chalta hai.
:::

:::qa
Boot rupees=40 ka kya karta hai?
---
Query ki value text hai. Parameter ka type int hai. Boot 40 parse karta hai aur int pass karta hai. Method use body ke liye string banata hai, isliye printed line 40 hai. Jo value int na ho, woh method se pehle 400 ke saath request fail karti hai.
:::

:::qa
Yeh do programs alag kyun hain?
---
Har lesson call ek server start karti hai, ek request karti hai, aur context band karti hai. DeskPath mein fee mapping nahi hai. FeeParam mein desk mapping nahi hai. Yahan unhe alag rakhna path lesson aur query lesson ko ek port ya ek class share karne se rokta hai.
:::

:::qa
Is chapter mein abhi kya nahi hai?
---
200 ke alawa status, request body, aur JSON. ResponseEntity agla hai. Posted string uske baad hai. Record jo {"name":"Meera","fee":40} bane, woh Jackson chapter hai.
:::

### Interview me ye bolo:

- "URL path mein resource identity ke liye `@PathVariable`, `?` ke baad query filters ke liye `@RequestParam`, aur HTTP metadata headers ke liye `@RequestHeader` use karo."
- "`@PathVariable String id` mein naam chhodne par 500 sirf tab aata hai jab build `-parameters` ke bina compile ho; `spring-boot-starter-parent` `-parameters` default mein enable karta hai."
- "Optional `@RequestParam` ya `@RequestHeader` par `defaultValue` ya `required = false` lagao taaki missing input par 400 Bad Request ke bajay fallback mile."
