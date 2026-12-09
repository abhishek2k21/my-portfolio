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

Jo method hamesha 200 return kare, woh caller ko nahi bata sakti ki card bana ya id kabhi thi hi nahi. Caller ko body se andaza lagana padta hai. Interviewer `ResponseEntity` aur aam status codes chahta hai. Asli job mein: naam Meera post karna 201 deta hai, aur card 2 poochna 404 deta hai, shabd missing ke saath.

## Definition

`ResponseEntity` status aur body ko ek jawab mein rakhta hai. `status(201)` ka matlab hai card bana. `status(404)` ka matlab hai id nahi mili. `@RequestBody` posted text ko `String` mein padhta hai. In jawabon ki body abhi text hai. JSON nahi hai.

Status number batata hai kya hua. Body woh text hai jo caller padhta hai. Gayab card pe 200 likhna galat hai, kyunki 200 ka matlab mila hota hai, aur id mili hi nahi.

Chhota example: text Meera POST karo. Lines 201 aur Meera hain.

## How it works

### Aap status chunte ho

Aam return 200 hai. Woh pichhla chapter tha. `MakeCard` `ResponseEntity.status(201).body(name)` return karta hai. Client status print karta hai, phir body. Lines 201 aur Meera hain. Posted text request ki body hai. `@RequestBody String name` use padhti hai. Yeh path variable nahi hai. Yeh query param bhi nahi hai. Yeh headers ke baad ke bytes hain. Client unhe `POST` aur `BodyPublishers.ofString("Meera")` se bhejta hai. Raw string ke liye content type zaroori nahi. JSON ko content type chahiye. Woh agla chapter hai.

`MissCard` id dhoondhta hai. Id 1, 200 aur Meera return karta. Client 2 maangta hai. 2, 1 nahi hai. Method `ResponseEntity.status(404).body("missing")` return karti hai. Lines 404 aur missing hain. Method throw nahi karti. Woh jawab deti hai. Throw hui exception 500 ban jati hai, Boot ki error JSON ke saath. Us JSON mein timestamp hota hai. Yeh programs throw nahi karti. Isliye body woh shabd hai jo aapne likha.

### Jo codes aap sach mein use karoge

200 ka matlab GET ne dhoondh liya. 201 ka matlab POST ne banaya. 204 ka matlab safalta bina body hai. Is chapter ko woh nahi chahiye. 400 ka matlab caller ne buri request bheji. 404 ka matlab id wahan nahi hai. 500 ka matlab server toota. Aap yahan 201 aur 404 chunte ho. Aap 500 nahi chunte. 500 dikhe to method ne throw kiya. Sample galat hai.

`@PostMapping("/card")` `@GetMapping` ka POST joda hai. Path doosri method ke GET jaisa text ho sakta hai. Yeh do programs alag processes hain. Isliye path share nahi karti. Baad ki class dono rakh sakti hai.

`String` request body poora post hai. Aap usse fee naam ka field nahi maang sakte. Woh parse Jackson karta hai. Tab tak raw text pe raho.

| | 200 | 201 | 404 |
| --- | --- | --- | --- |
| Kya hai | Mila, ya sadi safalta | Bana | Wahan nahi |
| Syntax | aam return, ya `ResponseEntity.ok` | `ResponseEntity.status(201).body(name)` | `ResponseEntity.status(404).body("missing")` |
| Kab use karo | GET `/card/1` | POST jo naam store kare | GET `/card/2` jab 2 store hui hi na ho |
| Speed ya memory | Woh body jo aap return karo | Woh body jo aap return karo | Chhota shabd, stack trace nahi |
| Common pitfall | Naye card ke liye 200 | Read ke liye 201 | Throw karna, jo 500 banta hai |

Kaun sa chunoon? Jo POST naya naam le, woh 201 aur naam return kare. Jo GET id na dhoondhe, woh 404 aur missing return kare. Gayab id pe throw mat karo. Jawab dena hi fix hai.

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

`MakeCard` posted string padhta hai aur use 201 ke saath wapas bhejta hai. Abhi list nahi hai. Status hi lesson hai. `MissCard` sirf id 1 ko maujood maanta hai. Client 2 maangta hai. Body shabd missing hai. Status 404 hai. Path ka naam `"id"` likha hai. `status(404)` ki jagah throw 500 aur timestamp hota. Method jawab deti hai.

Khud try karo. `/card` pe text Meera POST karo. Do lines kya hain?

:::answer
201, phir Meera. ResponseEntity.status(201) status set karta hai. Body request body hai, bina badle. 200 create ke liye galat status hota. 404 doosra program hai, id 2 ke liye.
:::

## Common mistakes

- Create ke liye 200 return karna. Caller read aur write ko alag nahi kar sakta.
- Gayab id pe throw karna. Woh 500 banta hai, aur body Boot ki error JSON hai.
- Woh error JSON print karna. Usme timestamp hai.
- `@RequestBody` bhoolna, isliye posted text aata hi nahi.
- `@PathVariable` bina `"id"` ke. Wahi 500 jo pichhle chapter mein tha.
- GET ke liye 201. Created likhne ke liye hai.

## Summary

- **Create.** POST Meera 201 aur Meera return karta hai.
- **Body.** `@RequestBody String` posted text hai, JSON nahi.
- **Gayab.** GET `/card/2` 404 aur missing return karta hai.
- **Jawab.** Method `ResponseEntity` return karti hai. Woh throw nahi karti.
- **Codes.** 200 mila, 201 bana, 404 wahan nahi. 500 ka matlab method tooti.

Aage Jackson record ko JSON banata hai, naam aur fee ke saath.

## Practice

1. `MakeCard` text Meera post karta hai. Kya print hota hai?

:::answer
201, phir Meera. Status ResponseEntity.status(201) se aata hai. Body @RequestBody string hai. Aam return 200 hota. Yeh method 201 isliye chunti hai kyunki call create hai, bhale sample naam store abhi nahi karta.
:::

2. `MissCard` `/card/2` GET karta hai. Kya print hota hai, aur 500 kyun nahi?

:::answer
404, phir missing. Method dekhti hai ki id 1 nahi hai aur status 404 body missing ke saath return karti hai. Woh throw nahi karti. Throw 500 hota aur error JSON jisme timestamp ho. ResponseEntity se jawab dena hi fix hai.
:::

## Interview Q&A

:::qa
ResponseEntity kya jodta hai?
---
Woh status ko body ke saath jodta hai. MakeCard 201 aur posted naam Meera return karta hai. MissCard 404 aur shabd missing return karta hai. Sadi String return method safal hone pe hamesha 200 hai. ResponseEntity se aap created ya not found kehte ho, throw kiye bina. Throw 500 banta hai, jiska matlab server fail hua, yeh nahi ki id gayab thi.
:::

:::qa
@RequestBody String kya hai?
---
Woh POST ka raw text hai, headers ke baad. MakeCard Meera BodyPublishers.ofString se bhejta hai aur use argument name ki tarah wapas padhta hai. Woh path segment nahi aur query jodi nahi. Uske fields nahi. Name aur fee wala JSON object agla chapter hai. Tab tak body ek string hai, aur status wahi hai jo badla.
:::

:::qa
Yahan kaun se status codes maayne rakhte hain?
---
200 safal read hai, jo MissCard id 1 ke liye use karta. 201 create hai, jo MakeCard use karta hai. 404 not found hai, jo id 2 use karti hai. 400 buri request hai, jo validation ke saath aayegi. 204 bina body ki safalta hai, yahan use nahi. 500 bug hai. Aap 500 jaan boojh kar return nahi karte. Sample 500 print kare to method ne throw kiya.
:::

:::qa
MissCard throw kyun nahi karti?
---
Gayab card aam jawab hai. Caller ko 404 aur shabd missing dikhna chahiye, jispe woh branch kar sake. Exception Boot ki error body banti hai, aur us body mein timestamp hota hai, isliye test use lock nahi kar sakta. Method ResponseEntity.status(404).body("missing") return karti hai. Yahi poora fix hai. Path variable ka naam "id" hai taaki binding compiler ke -parameters flag ke bina chale.
:::

:::qa
Kya ek class POST aur GET dono rakh sakti hai?
---
Haan. Yeh samples alag hain taaki har output ek kahani ho. Controller POST /card aur GET /card/{id} saath map kar sakta hai. Capstone karega. Rules nahi badalte. Text ka POST 201 aur text hai. Anjaan id ka GET 404 aur missing hai. Jaani id ka GET 200 aur naam hai.
:::
