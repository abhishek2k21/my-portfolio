---
title: REST controller
slug: rest-controller
section: spring
description: "@RestController aur @GetMapping HTTP GET ka jawab dete hain, body Meera aur status 200."
tags: [rest, getmapping, controller]
template: concept
code: java
---

## Why it matters

Jo method sirf `main` ke andar chalti hai, woh kisi browser ya doosre program ka jawab nahi de sakti—library desk ko HTTP requests sunni padti hain. Interview mein `@RestController`, `@GetMapping`, aur status aur body ka farak poocha jaata hai. Asli job mein `/desk` par GET karne se status 200 ke saath `Meera` milta hai, aur `/hours` par GET karne se `open`—dono abhi plain text hain.

## Definition

HTTP woh request hai jo client server ko bhejta hai, aur GET uska read method hai jo `/desk` jaise path par jaata hai. Controller ek managed bean hai jiske methods HTTP ka jawab dete hain: `@RestController` class par lagta hai, aur `@GetMapping` us method par jo us path ke GET par chalti hai. Method ki return value response body (caller ko milne wala text) banti hai, aur status default mein `200` rehta hai, jiska matlab method sahi tarah poori hui.

Chhota example: GET `/desk` status 200 aur body `Meera` print karta hai.

## How it works

### Method jawab hai

`HelloDesk` par `@SpringBootApplication` aur `@RestController` dono lage hain. Kyunki yahan `web-application-type` ko `none` nahi rakha gaya, Boot is process ke andar hi embedded server start kar deta hai. `server.port` ko `0` set karne se operating system koi bhi khali port de deta hai, jise `run` ke baad `local.server.port` se padhkar `HttpClient` `http://127.0.0.1` (isi machine) par call karta hai—isliye do programs 8080 par nahi ladte.

`@GetMapping("/desk")` GET `/desk` par `desk()` chalata hai aur `"Meera"` return karta hai. Kyunki class `@RestController` hai, yeh string seedhe HTTP body banti hai, view name (HTML banane wala page template) nahi. Client pehle status `200` aur phir body `Meera` print karta hai.

`OpenDesk` wahi pattern `/hours` par chalata hai aur `"open"` return karta hai, jisse `200` aur `open` print hota hai. Do mappings ka matlab path ke hisaab se do methods hain, aur har sample alag process mein chalne se ports nahi takrate. Dhyan rahe ki `/desk` aur `/desk/` alag paths hain, isliye mapping client ke URL se milni chahiye.

Khamosh properties banner aur logs band rakhti hain par web server chalu rehne deti hain—agar yahan `web-application-type` ko `none` kar dein to port hi nahi milega aur client fail ho jaayega. Logging band karne se `500` (method ke andar ka error) ya `404` (us path par koi method nahi) chhupta nahi, kyunki client status code seedhe print karta hai.

### Abhi JSON nahi

Yahan body ek plain Java `String` hai. Agle chapters mein path variable (path ka hissa, jaise naam), request parameter (URL mein `?` ke baad ki value), aur apna status code aayenge. JSON—braces aur field names ke saath object ko text mein likhna—apna alag chapter hai; abhi record return karne par Boot JSON likh dega jis library ko aapne abhi padha nahi hai, isliye tab tak `String` hi return karein.

Bina `Rest` wala `@Controller` page template dhoondhta hai, jabki `@RestController` return value ko seedhe response mein likhta hai. Server par HTML banana ek alag stack hai; yeh course seedhe values likhta hai.

| | @RestController | @Controller | main ka print |
| --- | --- | --- | --- |
| Kya hai | Methods HTTP body likhte hain | Methods view ka naam dete hain | Process output pe line |
| Syntax | `@GetMapping("/desk")` | wahi mapping, aur view | `System.out.println` |
| Kab use karo | Service jise doosra program call kare | Template se HTML ka page | Lesson jisme client na ho |
| Speed ya memory | Ek server, ek port | Ek server, aur templates | Koi socket nahi |
| Common pitfall | Record return karna jab JSON abhi nahi | Yeh ummeed ki string body hai | Print ko HTTP response maan lena |

Kaun sa chunoon? Is course ke liye `@RestController` aur `String` chuno. `main` ka client bina browser ke status aur body dikhata hai, bilkul kisi asli HTTP caller ki tarah—bas deployed service mein `0` ki jagah config se ek fixed port hota hai.

## Example

Desk, phir hours. Lines guess karo.

```java HelloDesk.java run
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
public class HelloDesk {
    public static void main(String[] args) throws Exception {
        // port 0 picks a free port; the body is text
        System.setProperty("server.port", "0");
        System.setProperty("spring.main.banner-mode", "off");
        System.setProperty("logging.level.root", "OFF");
        System.setProperty("spring.main.log-startup-info", "false");
        try (var ctx = SpringApplication.run(HelloDesk.class, args)) {
            String port = ctx.getEnvironment().getProperty("local.server.port");
            HttpRequest req = HttpRequest.newBuilder(URI.create("http://127.0.0.1:" + port + "/desk")).build();
            HttpResponse<String> res = HttpClient.newHttpClient().send(req, HttpResponse.BodyHandlers.ofString());
            System.out.println(res.statusCode());
            System.out.println(res.body());
        }
    }

    @GetMapping("/desk")
    String desk() {
        return "Meera";
    }
}
```

**Expected output**

```output
200
Meera
```

```java OpenDesk.java run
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
public class OpenDesk {
    public static void main(String[] args) throws Exception {
        // a second path, still text, still 200
        System.setProperty("server.port", "0");
        System.setProperty("spring.main.banner-mode", "off");
        System.setProperty("logging.level.root", "OFF");
        System.setProperty("spring.main.log-startup-info", "false");
        try (var ctx = SpringApplication.run(OpenDesk.class, args)) {
            String port = ctx.getEnvironment().getProperty("local.server.port");
            HttpRequest req = HttpRequest.newBuilder(URI.create("http://127.0.0.1:" + port + "/hours")).build();
            HttpResponse<String> res = HttpClient.newHttpClient().send(req, HttpResponse.BodyHandlers.ofString());
            System.out.println(res.statusCode());
            System.out.println(res.body());
        }
    }

    @GetMapping("/hours")
    String hours() {
        return "open";
    }
}
```

**Expected output**

```output
200
open
```

`run` server start karta hai. Client path GET karta hai. Status 200 default hai jab method aam taur pe return kare. Body woh string hai jo method ne return ki. `/desk` Meera hai. `/hours` open hai. Jis path pe method na ho woh 404 hota, jo yeh programs call nahi karti. Context print ke baad band hota hai, jo server rokta hai. Method ke andar `System.out.println` body nahi hai. Return value body hai.

Khud try karo. `HelloDesk` pe GET `/desk`. Do lines kya hain?

:::answer
200, phir Meera. 200 status hai. Meera body hai, desk() ki return value. Port startup pe chunta hai aur output ka hissa nahi. open doosre program ka hai, /hours pe.
:::

## Common mistakes

- Web type `none` set karke phir path GET karna.
- Record return karke yeh ummeed ki body shabd Meera hogi. Woh baad mein JSON banta hai.
- `@RestController` bhoolna aur yeh sochna ki string body kyun nahi.
- Do programs jo saath chalen unme port 8080 hardcoded karna. Port 0 usse bachata hai.
- Method ke andar `System.out.println` ko HTTP body maan lena. Return value body hai.
- Mapping jo client ke URL se na mile. `/desk` `/desk/` nahi hai.

## Summary

- **Controller.** `@RestController` return value ko body likhta hai.
- **GET.** `@GetMapping("/desk")` GET `/desk` ka jawab Meera se deta hai.
- **Status.** Aam return 200 hai. Sample status print karta hai, phir body.
- **Hours.** `/hours` open return karta hai, wahi shape, doosra path.
- **Text.** Body string hai. JSON baad ka chapter hai.

Agla chapter Spring MVC hai. Woh view name aur body ka farak dikhata hai. Uske baad naam path mein baithta hai.

## Practice

1. GET `/desk` pe `HelloDesk` kya print karta hai?

:::answer
200, phir Meera. Status safal method ka default hai. Body woh string hai jo desk() return karti hai. Server port random hai aur print nahi hota.
:::

2. `OpenDesk` `/hours` map karta hai. Kya print hota hai, aur woh Meera kyun nahi hai?

:::answer
200, phir open. Path /hours hours() call karta hai, jo open return karti hai. /desk doosre program ki doosri method hai. Status phir bhi 200 hai kyunki method aam taur pe return karti hai.
:::

## Interview Q&A

:::qa
@RestController kya badalta hai?
---
Woh controller hai jiski return value HTTP body hai. HelloDesk Meera return karta hai aur client 200 phir Meera print karta hai. Plain @Controller view ka naam dhoondhta hai, string ko body mein nahi likhta. Yeh course RestController use karta hai kyunki caller ko text chahiye, HTML template nahi. Class bean bhi hai, usi scan se jo pehle components ki thi.
:::

:::qa
Port 0 kyun hai?
---
Port 0 operating system se khali port maangta hai. local.server.port woh number hai jab server start ho. Client use karta hai aur print nahi karta. Do samples 8080 pe ladhe bina chal sakte hain. Deployed service fixed port use karti hai, config se, 0 nahi. Sample 0 isliye use karta hai taaki output status aur body rahe.
:::

:::qa
Status aur body mein farak kya hai?
---
Status number hai, in programs mein 200. Body text hai, Meera ya open. Callers status pe branch karte hain aur value ke liye body padhte hain. Sirf body print karna 500 chhupa deta. Yeh programs dono print karti hain. Baad ka chapter ResponseEntity se 200 ke alawa status set karta hai. Tab tak aam return 200 hai.
:::

:::qa
Abhi card object kyun return na karo?
---
Boot us object ko JSON bana deta. JSON braces wala text hai, aur uska chapter Jackson ke saath aata hai. Is chapter ka contract text hai: Meera aur open. Abhi JSON milana aisi library use karta jo aapne nahi dekhi, aur output braces hota, shabd nahi. Jackson wale chapter tak String pe raho.
:::

:::qa
Kya logging band karna errors chhupata hai?
---
Woh server ki log lines chhupata hai. Client jo status print karta hai use nahi. Tooti mapping sample output mein 500 ya 404 print karti hai, aur build fail hoti hai kyunki expected lines 200 aur body hain. Khamosh properties isliye hain taaki banner 200 ke upar na aaye. Woh fail hui request nigalne ka tareeka nahi hain.
:::
