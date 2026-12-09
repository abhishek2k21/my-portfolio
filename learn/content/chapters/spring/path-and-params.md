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

Jo desk method hamesha Meera return kare woh Rahul ka jawab nahi de sakti. Naam request ke saath aana chahiye. Interviewer `@PathVariable` aur `@RequestParam` chahta hai, aur annotation mein likha naam. Asli job mein: GET `/desk/Meera` Meera return karta hai, aur GET `/fee?rupees=40` 40 return karta hai.

## Definition

Path variable path ka tukda hai, slashes ke beech. Request parameter `?` ke baad ki jodi hai. `@PathVariable("name")` path ke tukde ko baandhta hai. `@RequestParam("rupees")` query ki jodi ko baandhta hai. Annotation ke andar ki string naam hai. Is build pe woh optional nahi hai, kyunki compiler se parameter names rakhne ko nahi kaha gaya.

Darwaze pe kamre ka number aur uske neeche lagi chitthi socho. `/desk/Meera` darwaze ka number hai. `?rupees=40` chitthi hai. Dono visitor ke saath aate hain. Koi bhi method mein hardcoded nahi.

Chhota example: path Meera body Meera ban kar aata hai. Query 40 body 40 ban kar aata hai.

## How it works

### Naam annotation mein hai

`@GetMapping("/desk/{name}")` name naam ka slot declare karta hai. `@PathVariable("name")` method argument ko us slot se bharta hai. Quotes maayne rakhte hain. `"name"` ke bina Boot class file se argument ka naam maangta hai. Is site ka `javac` `-parameters` nahi deta, isliye naam class file mein nahi hai, aur request 500 se fail hoti hai. Annotation mein naam likhna fix hai, aur `DeskPath` wahi karta hai. Client `/desk/Meera` call karta hai. Body Meera hai.

`FeeParam` `/fee` pe `@RequestParam("rupees")` use karta hai. Client `/fee?rupees=40` call karta hai. Argument `int` hai. Boot text 40 ko convert karta hai. Body string `"40"` hai, print 40. Gayab `rupees` Boot se 400 hai, error body jisme timestamp hai. Yeh programs hamesha parameter bhejti hain, isliye output sirf number hai. Default error body mat print karo. Uski shape badalti hai. Jab aap ek value chahte ho, missing value ka fix annotation pe `defaultValue` hai. Sample ko default nahi chahiye, kyunki 40 hi sawal hai.

Path identity ke liye hai: kaun si desk, kaun sa card. Query modifier ke liye hai: kitne rupees, kaun sa page. Fee ko path mein rakhna legal hai aur aam taur pe kharab, kyunki fee cheez ka naam nahi. Student ka naam sirf query mein rakhna bhi legal hai. Programs woh split chunti hain jo interviewer expect karta hai.

### Do programs, do processes

Har program port 0 pe apna server start karta hai aur ek call ke baad context band karta hai. Woh memory share nahi karte. `DeskPath` rupees ko nahi jaanta. `FeeParam` Meera ko nahi jaanta. Yeh theek hai. Baad ka capstone dono ko ek controller pe rakhega. Yahan lesson binding hai.

Return type ab bhi `String` hai. Status 200 rehta hai. `ResponseEntity` agla chapter hai, jab 201 ya 404 chahiye. JSON uske bhi baad hai. In methods se record mat return karo.

| | path variable | request parameter | hardcoded return |
| --- | --- | --- | --- |
| Kya hai | Path ka segment | `?` ke baad ki jodi | Method mein lagi value |
| Syntax | `/desk/{name}` aur `@PathVariable("name")` | `/fee?rupees=40` aur `@RequestParam("rupees")` | `return "Meera"` |
| Kab use karo | Kaun ya kaun sa | Filter, count, flag | Lesson jiska ek fixed jawab ho |
| Speed ya memory | URL se ek string | Text se ek conversion | Koi parsing nahi |
| Common pitfall | Annotation mein naam chhod dena | Boot ki error body print karna, jisme timestamp hai | Method jo Rahul ka jawab na de |

Kaun sa chunoon? Identity path mein. Jo number sawal ko patla kare woh query mein. Is course pe annotation mein naam hamesha likho. Compiler flag on nahi hai, aur likha hua naam padhne mein bhi aasaan hai.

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

`/desk/Meera` `name` bharta hai. Method woh string return karti hai, isliye body Meera hai. `/fee?rupees=40` int bharta hai. `Integer.toString` body 40 banata hai. Naam dono mein annotation ke andar hai. Quotes hatao to is site ka compiler Boot ko `name` ya `rupees` dikha nahi pata, aur status 500 ho jata hai. Programs sirf body print karti hain, kyunki dono calls safal hain.

Khud try karo. GET `/desk/Meera` kaun si body deta hai?

:::answer
Meera. Path variable name slot {name} se bind hota hai. Method use waisa return karti hai. Path mein Rahul Rahul return karta. Fee query doosra program hai.
:::

## Common mistakes

- `@PathVariable` bina `"name"` ke, phir 500 kyunki parameter names rakhe nahi gaye.
- Zaroori fee ko sirf path mein rakhna aur use filter kehna.
- Missing parameter ki error JSON print karna. Usme timestamp hai.
- Yeh ummeed ki `/desk/Meera` us method ko lage jo `/desk` pe mapped ho.
- `fee` se int return karke hairaan hona ki woh phir bhi text banta hai. Body dono taraf text hai.
- Ek program mein do servers jo fixed port pe laden. Yeh port 0 aur ek call use karte hain.

## Summary

- **Path.** `/desk/Meera` `name` bind karta hai. Body Meera hai.
- **Query.** `/fee?rupees=40` int bind karta hai. Body 40 hai.
- **Naam.** Annotation `"name"` ya `"rupees"` rakhti hai. Compiler flag band hai.
- **Split.** Identity path hai. Jo number sawal ko patla kare woh query hai.
- **Status.** Dono calls 200 hain. 201 ya 404 chunna agla chapter hai.

Aage `ResponseEntity` status set karta hai, aur request body posted text uthati hai.

## Practice

1. `DeskPath` pe GET `/desk/Meera`. Kya print hota hai?

:::answer
Meera. @PathVariable("name") path segment padhta hai. Method woh segment return karti hai. Status 200 hai aur is program mein print nahi hota. Bina quoted name ke is build pe request 500 se fail hoti hai.
:::

2. `FeeParam` pe GET `/fee?rupees=40`. Kya print hota hai, aur argument ka type kya hai?

:::answer
40. Argument int hai. Boot query text convert karta hai. Integer.toString use body banata hai. Gayab rupees parameter 400 hai jiski default body mein timestamp hai, isliye yeh program hamesha parameter bhejta hai aur sirf 40 print karta hai.
:::

## Interview Q&A

:::qa
Path variable request parameter ki jagah kab?
---
Path identity ke liye use karo, woh cheez jiske baare mein URL hai. /desk/Meera desk ka naam hai. Query modifier ke liye use karo. /fee?rupees=40 sawal ko patla karta hai. Dono wire pe text hain. Path variable body Meera return karta hai. Request parameter 40 return karta hai. Unhe ulta karna legal hai aur aam taur pe padhna mushkil. Interviewer woh split dhoondhta hai.
:::

:::qa
Annotation naam quotes mein kyun rakhti hai?
---
Boot ko naam name ya rupees chahiye. Agar aap @PathVariable String name likho aur class -parameters ke bina compile hui ho, naam class file mein nahi hai. Request 500 se fail hoti hai. Yeh site aise compile karti hai. @PathVariable("name") aur @RequestParam("rupees") naam source mein kehte hain. Yahi fix hai, aur DeskPath aur FeeParam wahi karte hain.
:::

:::qa
Boot rupees=40 ka kya karta hai?
---
Query value text hai. Parameter type int hai. Boot 40 parse karta hai aur int pass karta hai. Method use body ke liye string banata hai, isliye printed line 40 hai. Jo value int na ho woh method se pehle request fail karti hai. Sample number bhejta hai. Woh error body print nahi karta, kyunki us body mein timestamp hota hai.
:::

:::qa
Yeh do programs alag kyun hain?
---
Har lesson call ek server start karti hai, ek request karti hai, aur context band karti hai. DeskPath mein fee mapping nahi hai. FeeParam mein desk mapping nahi hai. Ek controller dono rakh sakta hai, aur capstone rakhega. Yahan unhe alag rakhna path lesson aur query lesson ko port ya class share karne se rokta hai. Output ek line rehta hai.
:::

:::qa
Is chapter mein abhi kya nahi hai?
---
200 ke alawa status, request body, aur JSON. ResponseEntity agla hai. Posted string agla hai. Record jo {"name":"Meera","fee":40} bane woh Jackson chapter hai. Agar aap woh record ab return karo, aap course se aage ho. Woh string return karo jo binding ne di.
:::
