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

Jo method sirf `main` ke andar chale woh browser ya doosri program ka jawab nahi de sakti. Library desk ko sunna padta hai. Interviewer `@RestController`, `@GetMapping`, aur status aur body ka farak chahta hai. Asli job mein `/desk` pe GET naam Meera status 200 ke saath deta hai, aur `/hours` pe GET open deta hai. Dono abhi text hain.

## Definition

HTTP woh request hai jo client server ko bhejta hai. GET us request ka ek method hai, matlab padho. Path request ka pata hai, jaise `/desk`. Controller woh bean hai jiske methods HTTP ka jawab dete hain. Bean woh ek object hai jise framework sambhalta hai. `@RestController` class pe nishaan hai. `@GetMapping` us method pe nishaan hai jo us path pe GET pe chalti hai. Method ki return value body hai. Body woh text hai jo caller padhta hai. Status number hai. Jab aap use set na karo, status 200 hota hai. 200 ka matlab method aam taur pe khatam hui.

Chhota example: GET `/desk` status 200 aur body Meera print karta hai.

## How it works

### Method jawab hai

`HelloDesk` `@SpringBootApplication` hai aur `@RestController`. Boot embedded server start karta hai kyunki yeh program web type `none` set nahi karta. Embedded ka matlab server isi process ke andar chalta hai. `server.port` `0` hai, isliye server khali port chunta hai. Port woh number hai jis pe server sunta hai. `0` operating system se khaali number maangta hai. `local.server.port` woh port hai jab `run` return kare. `HttpClient` us port pe `http://127.0.0.1` call karta hai. `127.0.0.1` isi machine ka pata hai. Call isi machine pe rehti hai. Sample pehle se chune hue port pe nahi tikta, isliye do programs 8080 pe nahi ladte.

`@GetMapping("/desk")` GET `/desk` pe `desk()` chalata hai. Method string Meera return karti hai. Class `@RestController` hai, isliye woh string body hai. View ka naam nahi. View woh page template hai jo server HTML banane ke liye dhoondhta hai. Client status print karta hai, phir body. Lines 200 aur Meera hain.

`OpenDesk` wahi shape `/hours` pe hai. Method open return karti hai. Lines 200 aur open hain. Do mappings do methods hain. Path hi chunav hai. Doosri class doosri process hai, isliye do servers port share nahi karte aur takrate nahi. `/desk` aur `/desk/` alag path hain. Client jis path ko call kare, mapping wahi honi chahiye.

Khamosh properties banner aur logs band rakhti hain. Woh web type none set nahi karti. Karti to port na hota aur client fail hota. Logging band karna in programs mein 500 aap se nahi chhupata, kyunki client status print karta hai. 500 print hota to build 200 se nahi milta. 500 ka matlab method ke andar error aaya. 404 ka matlab us path pe koi method nahi. Yeh programs 404 call nahi karti.

### Abhi JSON nahi

Body Java `String` hai. Agle chapters path variable, request parameter, aur status jo aap chuno jodenge. Path variable path ka tukda hai, jaise naam. Request parameter URL ke `?` ke baad ki value hai. JSON, record jo braces wale text mein badle, apna chapter hai. JSON text hai jo ek object ko braces aur names se likhta hai. Agar yeh method record return kare, Boot JSON likhega. Aap aisi library use karoge jo aapne padhi nahi. Us chapter tak text return karo. Output shabd rahega, braces nahi.

`@Controller` bina `Rest` page template dhoondhta hai. `@RestController` return value response mein likhta hai. Response woh jawab hai jo server bhejta hai. Yeh course value likhta hai. Server pe bana HTML page alag stack hai. Stack ka matlab tools ka doosra set.

| | @RestController | @Controller | main ka print |
| --- | --- | --- | --- |
| Kya hai | Methods HTTP body likhte hain | Methods view ka naam dete hain | Process output pe line |
| Syntax | `@GetMapping("/desk")` | wahi mapping, aur view | `System.out.println` |
| Kab use karo | Service jise doosra program call kare | Template se HTML ka page | Lesson jisme client na ho |
| Speed ya memory | Ek server, ek port | Ek server, aur templates | Koi socket nahi |
| Common pitfall | Record return karna jab JSON abhi nahi | Yeh ummeed ki string body hai | Print ko HTTP response maan lena |

Kaun sa chunoon? Is course ke liye `@RestController` aur `String`. `main` ka client sample ko status aur body dikhata hai, browser ke bina. Asli caller wahi HTTP hai, doosri machine se. Port fixed hota hai, config mein, `0` ki jagah. Sample `0` isliye use karta hai taaki output sirf status aur body rahe.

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
