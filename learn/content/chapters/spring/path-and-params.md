---
title: Path aur request params
slug: path-and-params
section: spring
description: "Path variable URL ka hissa hai, request parameter sawal ke nishaan ke baad. Naam annotation mein likhna safe hai; bina naam wala roop compiler ke -parameters flag par nirbhar hai."
tags: [path-variable, request-param]
template: concept
code: java
---

## Why it matters

Socho ghar ka pata aur darwaze par lagi ghanti ki plate: pata batata hai kaun sa ghar, plate par extra jaankari hoti hai. URL mein path pata hai aur `?` ke baad ki cheez extra jaankari hai.

Jo method hamesha `Meera` return kare, woh `Rahul` ke liye jawab nahi de sakti—naam request ke saath hi aana chahiye. Path variable URL se kisi item ka naam nikaalta hai, jabki query parameter question mark ke baad wali key padhta hai. Interview mein aapse `@PathVariable` aur `@RequestParam` ke saath annotation mein naam likhne ki zaroorat poochhi jaati hai. Asli job mein GET `/desk/Meera` `Meera` return karta hai, aur GET `/fee?rupees=40` `40` return karta hai.

## Definition

Path variable URL ka woh hissa hai jo ek item ki pehchaan batata hai—`/desk/Meera` mein `Meera` desk ka naam hai. Query parameter question mark ke baad ki key-value jodi hai—`/fee?rupees=40` mein key `rupees` aur value `40` hai. `@PathVariable("name")` path ke hisse ko method argument se jodta hai, aur `@RequestParam("rupees")` query key ko. Annotation ke andar quotes mein naam likhna hamesha safe hai. Bina naam wala roop (`@PathVariable String name`) tabhi chalta hai jab class `-parameters` flag se compile hui ho — Spring Boot parent (course Boot 4.2.0, interview baseline Boot 3.x) yahi flag lagata hai, isliye aam Boot project mein bina naam bhi chalta hai.

Chhota example: path `/desk/Meera` body `Meera` ban kar aata hai, aur query `?rupees=40` body `40` ban kar.

## How it works

### Naam annotation mein hai

`@GetMapping("/desk/{name}")` URL mein `name` naam ka ek slot banata hai, aur `@PathVariable("name")` method argument ko usi slot se bharta hai. Quotes safe raasta hain: `"name"` ke bina Spring class file se argument ka naam dhoondhta hai. Yeh compiler-setup par nirbhar hai — Boot parent `-parameters` flag se compile karta hai, isliye aam Boot project mein naam mil jaata hai aur bina quotes bhi chalta hai; par jis build mein woh flag na ho, wahan naam nahi milta aur request fail ho jaati hai (aam taur par 500). Is course ke samples naam likhte hain taaki code har build par chale —`DeskPath` yahi karta hai jab client `/desk/Meera` call karke `Meera` paata hai.

`FeeParam` `/fee` par `@RequestParam("rupees")` use karta hai taaki `/fee?rupees=40` se `40` ek `int` argument mein bind ho jaaye, jise Boot text se parse karke `"40"` body ke roop mein bhejta hai. Agar `rupees` na bheja jaaye to Boot 400 error deta hai jiski default body mein timestamp hota hai—isliye yeh samples hamesha parameter bhejti hain taaki output sirf `40` rahe (missing value ke fallback ke liye error body print karne ki jagah annotation par `defaultValue` use karein).

Path variable kisi ek item ko identify karta hai (kaun si desk ya kaun sa card), jabki query parameter question mark ke baad filter ya option laata hai (kitne rupees ya kaun sa page). Fee ko path mein rakhna ya student ka naam query mein bhejna technically chal sakta hai, par identity ko path mein aur filters ko query mein rakhna wahi saaf REST split hai jo interviewer expect karta hai.

### Do programs, do processes

Har sample port `0` par apna server start karta hai aur ek call ke baad context band kar deta hai, isliye dono memory share nahi karte—`DeskPath` ko `rupees` se matlab nahi aur `FeeParam` ko `Meera` se nahi. Baad ka capstone dono ko ek controller mein rakhega; yahan focus sirf binding par hai. Return type abhi bhi `String` aur status `200` hai, jabki `ResponseEntity` (201 ya 404 ke liye) aur JSON agle chapters mein aayenge.

| | path variable | request parameter | hardcoded return |
| --- | --- | --- | --- |
| Kya hai | Path ka segment | `?` ke baad ki jodi | Method mein lagi value |
| Syntax | `/desk/{name}` aur `@PathVariable("name")` | `/fee?rupees=40` aur `@RequestParam("rupees")` | `return "Meera"` |
| Kab use karo | Kaun ya kaun sa | Filter, count, flag | Lesson jiska ek fixed jawab ho |
| Speed ya memory | URL se ek string | Text se ek conversion | Koi parsing nahi |
| Common pitfall | Bina naam ke bharosa jab build mein `-parameters` na ho | Boot ki error body print karna, jisme timestamp hai | Method jo Rahul ka jawab na de |

Kaun sa chunoon? Item ki identity path variable mein rakho aur filter ya count jaise options query parameter mein, aur annotation mein naam likho taaki code `-parameters` flag ho ya na ho, dono build par sahi chale (Boot parent woh flag lagata hai, isliye wahan bina naam bhi chalta hai).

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

`/desk/Meera` `name` bharta hai. Method woh string return karti hai. Body Meera hai. `/fee?rupees=40` int bharta hai. `Integer.toString` body 40 banata hai. Naam dono programs mein annotation ke andar hai. Quotes hatao to result compiler setup par nirbhar hai: Boot parent `-parameters` lagata hai isliye aam Boot project mein phir bhi chalta hai, par bina us flag wali build mein naam nahi milta aur request fail hoti hai. Programs sirf body print karti hain, kyunki dono calls safal hain.

Khud try karo. GET `/desk/Meera` kaun si body deta hai?

:::answer
Meera. Path variable slot {name} se bind hota hai. Method woh string waisi return karti hai. Path mein Rahul ho to body Rahul hoti hai. Fee wali query doosra program hai.
:::

## Common mistakes

- `@PathVariable` bina `"name"` ke aisi build par jahan `-parameters` flag nahi hai. Boot parent woh flag lagata hai, isliye aam Boot project mein bina naam chalta hai; naam likhna har build par safe hai.
- Zaroori fee ko sirf path mein rakhna aur use filter kehna. Fee item ka naam nahi hai.
- Missing parameter ki error JSON print karna. Us body mein timestamp hota hai.
- Yeh ummeed karna ki `/desk/Meera` us method ko lage jo sirf `/desk` pe mapped ho.
- `fee` se int return karke hairaan hona ki woh phir bhi text banta hai. Body dono taraf text hai.
- Ek program mein do servers jo fixed port pe laden. Yeh programs port 0 aur ek call use karti hain.

## Summary

- **Path.** Path variable ek item ka naam hai. `/desk/Meera` `name` bind karta hai. Body Meera hai.
- **Query.** Query param sawal ke nishaan ke baad wali key hai. `/fee?rupees=40` int bind karta hai. Body 40 hai.
- **Naam.** Annotation `"name"` ya `"rupees"` rakhti hai, jo har build par safe hai. Bina naam wala roop `-parameters` flag maangta hai, jo Boot parent lagata hai.
- **Split.** Identity path mein hai. Jo number sawal ko patla kare woh query mein hai.
- **Status.** Dono calls 200 hain. 201 ya 404 chunna agla chapter hai.

Aage `ResponseEntity` status set karta hai, aur request body posted text uthati hai.

## Practice

1. Naya input: GET `/desk/Rahul` usi `DeskPath` method par. Body kya hogi?

:::answer
Rahul. `@PathVariable("name")` path ka tukda `Rahul` bind karta hai aur method wahi return karti hai.
:::

2. Naya input: GET `/fee?rupees=75`, aur saath mein sawal — `@PathVariable String name` bina quotes ke aam Boot project mein chalega ya nahi?

:::answer
Body `75` hogi, kyunki query ka text `int` mein parse hota hai. Bina quotes wala roop aam Boot project mein chalega, kyunki Boot parent `-parameters` flag se compile karta hai; naam likhna phir bhi har build par safe hai.
:::
## Interview Q&A

:::qa
Path variable request parameter ki jagah kab?
---
Path variable ek item ki pehchaan hai, jaise `/desk/Meera`, jabki query parameter filter ya option hai, jaise `/fee?rupees=40`. Identity path mein aur options query mein rakhna saaf REST split hai.
:::

:::qa
Annotation naam quotes mein kyun rakhti hai?
---
Naam likhna (`@PathVariable("name")`) har build par safe hai. Bina naam wala roop `-parameters` compiler flag maangta hai, jo Spring Boot parent lagata hai, isliye aam Boot project mein woh bhi chalta hai.
:::

:::qa
Boot rupees=40 ka kya karta hai?
---
Query ki value text hoti hai aur parameter `int` hai, isliye Boot use parse karke number pass karta hai. Jo value number na ho, woh method se pehle 400 se fail hoti hai.
:::

:::qa
Missing request parameter par kya hota hai?
---
Zaroori `@RequestParam` gayab ho to Spring 400 deta hai aur method nahi chalti. Fallback chahiye to annotation par `defaultValue` rakho ya `required = false` karo.
:::

:::qa
Is chapter mein abhi kya nahi hai?
---
Apna status code ch11 mein `ResponseEntity` se aayega aur JSON ch12 mein Jackson se. Tab tak return `String` aur status 200 rakho.
:::
