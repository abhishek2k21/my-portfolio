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

Posted string Meera ke paas fee nahi hai. Caller ko naam aur fee dono chahiye, aur caller Java nahi bhejega. Interviewer record chahta hai, `Content-Type: application/json`, aur woh exact text jo Jackson likhta hai. Asli job mein: GET `/card` `{"name":"Meera","fee":40}` return karta hai, aur usi text ka POST waisa hi wapas aata hai.

## Definition

JSON text hai jo objects aur lists store karta hai. Ek object curly braces mein hota hai, naam aur value ke saath. Ek list square brackets mein hoti hai. Jackson woh library hai jo JSON ko Java objects mein badalta hai aur wapas. Boot record ko us text mein likhne ke liye Jackson use karta hai. Record ke components ka order field ka order hai. Timestamp tab tak nahi judta jab tak aap use type pe na rakho.

JSON student nahi hai. Yeh text hai. Java object alag hai. Jackson dono ke beech badalta hai.

Chhota example: GET body ke roop mein `new Card("Meera", 40)` `{"name":"Meera","fee":40}` hai.

## How it works

### Bahar aur wapas

`Card` record hai jisme `name` aur `fee` hain. `CardJson` `@GetMapping("/card")` se `new Card("Meera", 40)` return karta hai. Class `@RestController` hai. Boot shabd Card nahi likhta. Woh Jackson se kehta hai. Jackson components order mein likhta hai. Naam quotes mein hote hain. Numbers nange hote hain. Body bilkul `{"name":"Meera","fee":40}` hai. Sample us extra space pe nahi tikta jo Jackson nahi likhta. Yeh Boot version extra spaces nahi likhta.

`CardEcho` POST pe `@RequestBody Card` leta hai. Client wahi JSON bhejta hai aur `Content-Type` `application/json` set karta hai. Us header ke bina Boot bytes ko JSON nahi maanta. Jackson `Card` banata hai. Method record return karti hai. Body wahi text hai. Round trip saboot hai ki naam milte hain. JSON mein `Name` likha field `name` nahi bharta. Sample record ke naam use karta hai.

Unknown properties Boot ke Jackson default se ignore hoti hain. Extra `"note":"x"` wala JSON object phir bhi card banta hai. Yeh aasaan hai. Yahi tarika hai jis se typo chhupti hai. Is chapter ke programs sirf do fields bhejte hain. Isliye output us default pe nahi tikta. Baad mein unknown fields pe fail karna setting hai. Yeh lesson nahi.

### Map nahi

`Map` bhi JSON ban sakta hai. Key order woh vaada nahi hai jise test mein lock karo. Record ka order components ka order hai. Isliye sample record use karta hai. Wahi record idea hai jo aapne Java Core mein dekha. `createdAt` field mat jodo. Ghadi har run badalti hai.

Status ab bhi 200 hai, kyunki yeh methods record aam taur pe return karti hain. `ResponseEntity` record ko lapet sakta hai jab 201 chahiye. Capstone karega. Yeh chapter sirf body print karta hai. Lesson text hai.

| | record | Map | raw String |
| --- | --- | --- | --- |
| Kya hai | Named components jo Jackson order mein likhe | Keys aur values | Text jo aap pehle se banao |
| Syntax | `record Card(String name, int fee)` | `Map.of("name", "Meera")` | `return "Meera"` |
| Kab use karo | Card jisme naam aur fee ho | Bag jiska shape na ho | Body jo object na ho |
| Speed ya memory | Ek chhota object | Ek map, order contract nahi | Koi parse nahi |
| Common pitfall | Timestamp field | Map print karke key order ki ummeed | Use JSON kehna jab braces na hon |

Kaun sa chunoon? Card record hai. `application/json` bhejo. Body ko usi record ki tarah wapas padho. Map tab chhod do jab shape stable na ho. Raw string un chapters ke liye chhod do jo aap khatam kar chuke ho.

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

- **Record.** `Card(String name, int fee)` shape hai.
- **GET.** Body `{"name":"Meera","fee":40}` hai.
- **POST.** Wahi text, JSON content type ke saath, bina badle wapas aata hai.
- **Order.** Components declaration order mein likhte hain. Map woh vaada nahi karta.
- **Ghadi.** Koi timestamp nahi. Line stable hai.

Agla chapter XML hai, JSON jaisa hi ek body, tags ke saath. Uske baad `@NotBlank` khali naam rokta hai.

## Practice

1. `CardJson` kya print karta hai?

:::answer
{"name":"Meera","fee":40}. Jackson record Card("Meera", 40) likhta hai. name JSON string hai. fee JSON number hai. Order record ke peeche chalta hai. Timestamp nahi hai.
:::

2. `CardEcho` woh JSON `Content-Type: application/json` ke saath post karta hai. Kya print hota hai, aur header gayab ho to kya fail hota hai?

:::answer
Wahi {"name":"Meera","fee":40}. Header Boot ko JSON ko record mein parse karne ko kehta hai. Uske bina POST card nahi maana jata aur call woh body return nahi karti. Method jo record use mila use return karti hai, isliye bahar ka safar phir Jackson use karta hai.
:::

## Interview Q&A

:::qa
Boot controller mein Jackson kya karta hai?
---
Woh return hue record ko JSON banata hai aur JSON request body ko record. CardJson new Card("Meera", 40) return karta hai aur body {"name":"Meera","fee":40} hai. CardEcho us text ko Card mein padhta hai kyunki request application/json kehti hai, phir record return karta hai, jo wahi text banta hai. Aap Jackson khud call nahi karte. @RestController aur web starter karte hain.
:::

:::qa
Map ki jagah record kyun?
---
Record ka order aur naam fixed hain. name phir fee component list hai. Map ke JSON key order ka contract nahi, isliye test jo poore object ki ek spelling expect kare flake karta hai. Java Core records pehle se sikha chuka hai. Yeh chapter un records ko wire pe le jata hai. Timestamp field line ko har run badal deta, isliye card pe woh nahi hai.
:::

:::qa
POST pe content type kyun zaroori hai?
---
Bytes {"name":"Meera","fee":40} raw string ho sakte hain, jo pichhla chapter post karta tha. Content-Type application/json Boot ko Jackson use karne ko kehta hai. CardEcho woh header set karta hai. GET ko woh nahi chahiye, kyunki server JSON likh raha hai. POST pe header chhodo to argument Card nahi hai.
:::

:::qa
Unknown JSON field ka kya hota hai?
---
Boot ka default use ignore karna hai. name aur fee ke bagal mein note field phir bhi Card banati hai, aur extra text gayab ho jata hai. Yeh typos chhupata hai. Yeh programs sirf name aur fee bhejte hain, isliye output extra field pe nahi tikta. Unknown properties pe fail karna Jackson ki setting hai jo aap baad mein on kar sakte ho. Is chapter ka output padhne ke liye woh zaroori nahi.
:::

:::qa
Kya status isliye badalta hai kyunki body JSON hai?
---
Nahi. Dono methods record aam taur pe return karti hain, isliye status 200 hai. Samples sirf body print karte hain. ResponseEntity phir bhi record ko lapetta hai jab 201 chahiye. Capstone card 201 ke saath return karega. JSON text {"name":"Meera","fee":40} rehta hai. Status alag number hai, jo aap plain strings ke liye pehle se set kar chuke ho.
:::
