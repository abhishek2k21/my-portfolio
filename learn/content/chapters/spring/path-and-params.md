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

Jo method hamesha Meera return kare, woh Rahul ka jawab nahi de sakti. Naam request ke saath aana chahiye. Path variable URL ka woh tukda hai jo ek item ka naam leta hai. Query param sawal ke nishaan ke baad wali key hai. Interviewer `@PathVariable` aur `@RequestParam` chahta hai, aur annotation mein likha hua naam. Asli job mein: GET `/desk/Meera` Meera return karta hai, aur GET `/fee?rupees=40` 40 return karta hai.

## Definition

Path variable URL ka woh tukda hai jo ek item ka naam leta hai. `/desk/Meera` mein tukda Meera hai. Yeh desk ka naam hai. Query param sawal ke nishaan ke baad wali key hai. `/fee?rupees=40` mein key `rupees` hai aur value 40 hai. `@PathVariable("name")` path ke tukde ko method ke argument se baandhta hai. `@RequestParam("rupees")` query ki key ko baandhta hai. Annotation ke andar ki string hi naam hai. Is build pe woh optional nahi hai, kyunki compiler se parameter names rakhne ko nahi kaha gaya.

Dono values request pe aati hain. Method ke andar koi fixed return nahi likha hota.

Chhota example: path Meera body Meera ban kar aata hai. Query 40 body 40 ban kar aata hai.

## How it works

### Naam annotation mein hai

`@GetMapping("/desk/{name}")` name naam ka slot declare karta hai. `@PathVariable("name")` method argument ko us slot se bharta hai. Quotes maayne rakhti hain. `"name"` ke bina Boot class file se argument ka naam maangta hai. Is site ka `javac` `-parameters` nahi deta. Isliye naam class file mein nahi hota. Request 500 se fail hoti hai. Annotation mein naam likhna hi fix hai. `DeskPath` wahi karta hai. Client `/desk/Meera` call karta hai. Body Meera hai.

`FeeParam` `/fee` pe `@RequestParam("rupees")` use karta hai. Client `/fee?rupees=40` call karta hai. Argument `int` hai. Boot text 40 ko number mein badalta hai. Body string `"40"` hai. Print 40 hai. Gayab `rupees` Boot se 400 hai. Error body mein timestamp hota hai. Yeh programs hamesha parameter bhejti hain. Isliye output sirf number hai. Default error body mat print karo. Uski shape badalti hai. Jab missing value ke liye ek khadi value chahiye, annotation pe `defaultValue` hai. Sample ko default nahi chahiye, kyunki 40 hi sawal hai.

Path variable ek item ka naam hai. Woh item kaun si desk hai, ya kaun sa card. Query param sawal ke nishaan ke baad wali key hai. Woh modifier hai, jaise kitne rupees, ya kaun sa page. Fee ko path mein rakhna legal hai. Fee item ka naam nahi hai, isliye path uske liye sahi jagah nahi. Student ka naam sirf query mein rakhna bhi legal hai. Programs woh split chunti hain jo interviewer expect karta hai.

### Do programs, do processes

Har program port 0 pe apna server start karta hai. Ek call ke baad context band ho jata hai. Woh memory share nahi karte. `DeskPath` rupees ko nahi jaanta. `FeeParam` Meera ko nahi jaanta. Yeh theek hai. Baad ka capstone dono ko ek controller pe rakhega. Yahan lesson binding hai.

Return type ab bhi `String` hai. Status 200 rehta hai. `ResponseEntity` agla chapter hai, jab 201 ya 404 chahiye. JSON uske bhi baad hai. In methods se record mat return karo.

| | path variable | request parameter | hardcoded return |
| --- | --- | --- | --- |
| Kya hai | Path ka segment | `?` ke baad ki jodi | Method mein lagi value |
| Syntax | `/desk/{name}` aur `@PathVariable("name")` | `/fee?rupees=40` aur `@RequestParam("rupees")` | `return "Meera"` |
| Kab use karo | Kaun ya kaun sa | Filter, count, flag | Lesson jiska ek fixed jawab ho |
| Speed ya memory | URL se ek string | Text se ek conversion | Koi parsing nahi |
| Common pitfall | Annotation mein naam chhod dena | Boot ki error body print karna, jisme timestamp hai | Method jo Rahul ka jawab na de |

Kaun sa chunoon? Path variable ek item ka naam hai, isliye identity path mein rakho. Query param sawal ke nishaan ke baad wali key hai, isliye jo number sawal ko patla kare woh query mein rakho. Is course pe annotation mein naam hamesha likho. Compiler flag on nahi hai. Likha hua naam padhne mein bhi aasaan hai.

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
