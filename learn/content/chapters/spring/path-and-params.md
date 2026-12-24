---
title: Path aur request params
slug: path-and-params
section: spring
description: Path variable URL ka hissa hai. Request parameter sawal ke nishaan ke baad baithta hai. Naam annotation mein likha hai taaki compiler andaza na lagaye.
tags: [path-variable, request-param]
template: concept
code: java
---

## Why it matters

Jo method hamesha `Meera` return kare, woh `Rahul` ke liye jawab nahi de sakti—naam request ke saath hi aana chahiye. Path variable URL se kisi item ka naam nikaalta hai, jabki query parameter question mark ke baad wali key padhta hai. Interview mein aapse `@PathVariable` aur `@RequestParam` ke saath annotation mein naam likhne ki zaroorat poochhi jaati hai. Asli job mein GET `/desk/Meera` `Meera` return karta hai, aur GET `/fee?rupees=40` `40` return karta hai.

## Definition

Path variable URL ka woh hissa hai jo ek item ki pehchaan batata hai—`/desk/Meera` mein `Meera` desk ka naam hai. Query parameter question mark ke baad ki key-value jodi hai—`/fee?rupees=40` mein key `rupees` aur value `40` hai. `@PathVariable("name")` path ke hisse ko method argument se jodta hai, aur `@RequestParam("rupees")` query key ko. Is build par annotation ke andar quotes mein naam likhna zaroori hai, kyunki compiler se class file mein parameter names rakhne ko nahi kaha gaya hai.

Chhota example: path `/desk/Meera` body `Meera` ban kar aata hai, aur query `?rupees=40` body `40` ban kar.

## How it works

### Naam annotation mein hai

`@GetMapping("/desk/{name}")` URL mein `name` naam ka ek slot banata hai, aur `@PathVariable("name")` method argument ko usi slot se bharta hai. Quotes bahut zaroori hain: `"name"` ke bina Boot class file se argument ka naam poochta hai, aur kyunki is site ka `javac` `-parameters` pass nahi karta, naam class file mein nahi milta aur request 500 se fail ho jaati hai. Annotation mein naam likhna hi iska fix hai—`DeskPath` yahi karta hai jab client `/desk/Meera` call karke `Meera` paata hai.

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
| Common pitfall | Annotation mein naam chhod dena | Boot ki error body print karna, jisme timestamp hai | Method jo Rahul ka jawab na de |

Kaun sa chunoon? Item ki identity path variable mein rakho aur filter ya count jaise options query parameter mein, aur annotation mein naam hamesha likho taaki `-parameters` flag na hone par bhi code sahi chale.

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

`/desk/Meera` `name` bharta hai. Method woh string return karti hai. Body Meera hai. `/fee?rupees=40` int bharta hai. `Integer.toString` body 40 banata hai. Naam dono programs mein annotation ke andar hai. Quotes hatao to is site ka compiler Boot ko `name` ya `rupees` dikha nahi pata. Status 500 ho jata hai. Programs sirf body print karti hain, kyunki dono calls safal hain.

Khud try karo. GET `/desk/Meera` kaun si body deta hai?

:::answer
Meera. Path variable slot {name} se bind hota hai. Method woh string waisi return karti hai. Path mein Rahul ho to body Rahul hoti hai. Fee wali query doosra program hai.
:::

## Common mistakes

- `@PathVariable` bina `"name"` ke. Phir 500 aata hai, kyunki parameter names rakhe nahi gaye.
- Zaroori fee ko sirf path mein rakhna aur use filter kehna. Fee item ka naam nahi hai.
- Missing parameter ki error JSON print karna. Us body mein timestamp hota hai.
- Yeh ummeed karna ki `/desk/Meera` us method ko lage jo sirf `/desk` pe mapped ho.
- `fee` se int return karke hairaan hona ki woh phir bhi text banta hai. Body dono taraf text hai.
- Ek program mein do servers jo fixed port pe laden. Yeh programs port 0 aur ek call use karti hain.

## Summary

- **Path.** Path variable ek item ka naam hai. `/desk/Meera` `name` bind karta hai. Body Meera hai.
- **Query.** Query param sawal ke nishaan ke baad wali key hai. `/fee?rupees=40` int bind karta hai. Body 40 hai.
- **Naam.** Annotation `"name"` ya `"rupees"` rakhti hai. Compiler flag band hai.
- **Split.** Identity path mein hai. Jo number sawal ko patla kare woh query mein hai.
- **Status.** Dono calls 200 hain. 201 ya 404 chunna agla chapter hai.

Aage `ResponseEntity` status set karta hai, aur request body posted text uthati hai.

## Practice

1. `DeskPath` pe GET `/desk/Meera`. Kya print hota hai?

:::answer
Meera. @PathVariable("name") path ka tukda padhta hai. Method woh tukda return karti hai. Status 200 hai aur is program mein print nahi hota. Bina quoted name ke is build pe request 500 se fail hoti hai.
:::

2. `FeeParam` pe GET `/fee?rupees=40`. Kya print hota hai, aur argument ka type kya hai?

:::answer
40. Argument int hai. Boot query ka text number mein badalta hai. Integer.toString use body banata hai. Gayab rupees parameter 400 hai. Default body mein timestamp hota hai, isliye yeh program hamesha parameter bhejta hai aur sirf 40 print karta hai.
:::

## Interview Q&A

:::qa
Path variable request parameter ki jagah kab?
---
Path variable URL ka woh tukda hai jo ek item ka naam leta hai. /desk/Meera desk ka naam hai. Query param sawal ke nishaan ke baad wali key hai. /fee?rupees=40 sawal ko patla karta hai. Dono wire pe text hain. Path variable body Meera return karta hai. Request parameter 40 return karta hai. Unhe ulta karna legal hai. Padhna mushkil ho jata hai. Interviewer woh split dhoondhta hai.
:::

:::qa
Annotation naam quotes mein kyun rakhti hai?
---
Boot ko naam name ya rupees chahiye. Agar aap @PathVariable String name likho aur class -parameters ke bina compile hui ho, naam class file mein nahi hota. Request 500 se fail hoti hai. Yeh site aise hi compile karti hai. @PathVariable("name") aur @RequestParam("rupees") naam source mein likhte hain. Yahi fix hai. DeskPath aur FeeParam wahi karte hain.
:::

:::qa
Boot rupees=40 ka kya karta hai?
---
Query ki value text hai. Parameter ka type int hai. Boot 40 parse karta hai aur int pass karta hai. Method use body ke liye string banata hai, isliye printed line 40 hai. Jo value int na ho, woh method se pehle request fail karti hai. Sample number bhejta hai. Woh error body print nahi karta, kyunki us body mein timestamp hota hai.
:::

:::qa
Yeh do programs alag kyun hain?
---
Har lesson call ek server start karti hai, ek request karti hai, aur context band karti hai. DeskPath mein fee mapping nahi hai. FeeParam mein desk mapping nahi hai. Ek controller dono rakh sakta hai. Capstone rakhega. Yahan unhe alag rakhna path lesson aur query lesson ko ek port ya ek class share karne se rokta hai. Output ek line rehta hai.
:::

:::qa
Is chapter mein abhi kya nahi hai?
---
200 ke alawa status, request body, aur JSON. ResponseEntity agla hai. Posted string uske baad hai. Record jo {"name":"Meera","fee":40} bane, woh Jackson chapter hai. Agar aap woh record ab return karo, aap course se aage ho. Woh string return karo jo binding ne di.
:::
