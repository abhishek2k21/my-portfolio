---
title: "OpenAPI"
slug: api-docs
section: spring
description: "GET /cards/{id} par @Operation aur @ApiResponse card likhte hain. Required fields POST body par rehte hain."
tags: ["openapi", "swagger", "contract"]
code: none
template: concept
---

## Why it matters

Doosri team aapka method tab tak theek se call nahi kar sakti jab tak path, status, aur required field ek contract mein na hon. README ka paragraph insaan padhta hai, aur usme se required gir sakta hai. Interviewer annotation aur yaml ko ek hi contract ke do roop maanta hai. Asli job mein `GET /cards/{id}` card lautata hai, aur `name` query par required nahi hota. Required `name` aur `fee` POST body par rehte hain.

## Definition

OpenAPI ek aisa document hai jise machine padh sakti hai. English mein ise OpenAPI contract kehte hain. Usme path, HTTP method, aur fields likhe hote hain. `@Operation` aur `@ApiResponse` wohi facts method ke upar likhte hain. Chhoti yaml file OpenAPI `3.0.3` mein wahi contract dubara likhti hai. Swagger UI us document ko page par dikhata hai.

Chhota example: `GET /cards/{id}` path ka `id` card ka identifier hai. `POST /cards` ki body mein `name` aur `fee` required hain.

## How it works

### Path id card ko kehta hai

`@GetMapping("/cards/{id}")` GET ko us path se jodta hai. `{id}` path parameter hai. Bina id ke URL banta hi nahi, isliye woh parameter required hai. Method `Card` return karti hai, jaise id `c1`, name `Meera`, fee `40`. `@Operation(summary = "Read one card")` us method ka chhota naam likhta hai. `@ApiResponse(responseCode = "200", description = "The card")` theek jawab likhta hai. Doosra `@ApiResponse` `404` likhta hai, kyunki us id par card na ho to woh bhi sach jawab hai.

`name` ko `GET /cards` ki required query mat banao. Is chapter mein padhne ka pata path ka `id` hai. Query `?name=` filter ho sakti hai, par woh identifier nahi hai. Required query laga doge to khali list bhi 400 ban jaayegi, aur caller ko card ka id pata hote hue bhi `name` bhejna padega. Identifier URL ke path mein rehta hai. Filter baad ka faisla hai. Yahan GET ek card maangta hai, list nahi.

`@PathVariable String id` URL ka tukda method tak laata hai. `c1` body mein nahi aata. Body tab aati hai jab client naya data bheje. Isliye read aur create alag method hain. Dono ko ek hi `GET /cards` par required `name` se mat jodo.

### Required fields POST body par hain

`@PostMapping("/cards")` naya card banata hai. `@RequestBody CardRequest` `name` aur `fee` leta hai. Yeh fields required hain, kyunki bina naam ya bina fee ke row adhoori hai. Path par inhe chipkana galat hai, kyunki create ke waqt id abhi server de sakta hai. Sample id `c1` method ke andar banta hai. Client use path mein nahi bhejta.

Yaml wahi do paths likhti hai. `openapi: "3.0.3"` version hai. `"/cards/{id}"` ke `get` par parameter `id` hai, `in: path`, `required: true`. `POST /cards` ke `requestBody` par `required: true` hai, aur schema ki `required` list `name` aur `fee` hai. Query `name` is file mein hai hi nahi. Machine is file ko padh kar form bana sakti hai. Insaan summary padh sakta hai. Dono ko method se milna chahiye.

Swagger UI us yaml ko, ya annotations se bani file ko, page par draw karta hai. Drawing chal rahe method ka proof nahi hai. Annotation badlo aur yaml purani chhod do to page jhoot bolegi. Isliye dono ek hi facts rakhte hain. `200` card hai. `404` missing id hai. `201` create hai. Status code contract ka hissa hai, sirf Java ka return type nahi.

### Document aur method saath rehte hain

Contract teen cheezein lock karta hai. Path kya hai. Method GET hai ya POST. Kaun sa field required hai, aur woh kahan hai. Path parameter, query, aur body teen jagah hain. Is API mein read ka required piece path `id` hai. Create ka required piece body hai. Query is read par required nahi hai.

Agar yaml `GET /cards` likhe aur Java `GET /cards/{id}` rakhe, to client galat URL banayega. Woh drift hi sabse aam bug hai. Annotation method ke paas rehti hai, isliye signature badalte hi aankh us par jaati hai. Yaml tab kaam aati hai jab doosri team Java source nahi kholti. Dono likho, aur dono ko ek baar milao.

`Card` record `id`, `name`, aur `fee` rakhta hai. GET un teeno ko lautata hai, kyunki card mil chuka hai. POST sirf `name` aur `fee` maangta hai, kyunki `id` abhi client ke paas nahi hai. Response `201` naya card lautata hai, jisme server wala `id` jud chuka hota hai. Required list request ki hai, response ki har field required list mein nahi jaati.

| | Path id | POST body |
| --- | --- | --- |
| Kya hai | Card ka identifier URL mein | Create ke fields body mein |
| Syntax | `GET /cards/{id}` | `required` list `name` aur `fee` |
| Kab use karo | Ek card padhna | Naya card banana |
| Speed ya memory | Route path se chunta hai | Body parse hoti hai |
| Common pitfall | `name` ko required query bana dena | Required fields path par chipka dena |

Ek card padhne ke liye path `id` chuno, aur create ke required fields POST body mein rakho, kyunki id card ko kehti hai aur body woh data hai jo client bhejta hai.

Yeh page server start nahi karti.

## Example

`GET /cards/c1` kaun se fields lautayega, yeh pehle guess karo.

```java
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

record Card(String id, String name, int fee) {}

record CardRequest(String name, int fee) {}

@RestController
class CardDoc {
    @Operation(summary = "Read one card")
    @ApiResponse(responseCode = "200", description = "The card")
    @ApiResponse(responseCode = "404", description = "No card for this id")
    @GetMapping("/cards/{id}")
    Card card(@PathVariable String id) {
        return new Card(id, "Meera", 40);
    }

    @Operation(summary = "Create a card")
    @ApiResponse(responseCode = "201", description = "Created")
    @PostMapping("/cards")
    Card create(@RequestBody CardRequest body) {
        return new Card("c1", body.name(), body.fee());
    }
}
```

Neeche ka JSON sample hai, `GET /cards/c1` ki body ka.

```output
{"id":"c1","name":"Meera","fee":40}
```

`@Operation` summary likhta hai. Do `@ApiResponse` `200` aur `404` likhte hain. Path variable `id` identifier hai. Return `Card` body hai. `name` query par required nahi hai. Create alag method hai. Woh `CardRequest` se `name` aur `fee` leta hai aur id `c1` server deta hai.

Yaml wahi contract `3.0.3` mein hai. `GET /cards` par required `name` query hai ya path `id`, yeh pehle guess karo.

```yaml
openapi: "3.0.3"
info:
  title: Cards
  version: "1"
paths:
  "/cards/{id}":
    get:
      summary: Read one card
      parameters:
        - name: id
          in: path
          required: true
          schema:
            type: string
      responses:
        "200":
          description: The card
        "404":
          description: No card for this id
  /cards:
    post:
      summary: Create a card
      requestBody:
        required: true
        content:
          application/json:
            schema:
              type: object
              required:
                - name
                - fee
              properties:
                name:
                  type: string
                fee:
                  type: integer
      responses:
        "201":
          description: Created
```

`get` par `id` path mein required hai. `post` par body required hai, aur uske andar `name` aur `fee` required hain. `GET /cards` naam ki koi query is file mein nahi hai. `200` card hai, `404` missing id hai, aur `201` create hai.

Khud try karo. Client `GET /cards?name=Meera` bheje aur `name` required query ho. Is chapter ka contract use theek kyun nahi maanta?

:::answer
Is contract mein card ka identifier path `id` hai. `GET /cards/{id}` bina id ke banta hi nahi. `name` create ki body ka required field hai, read ki query nahi. `GET /cards?name=Meera` is yaml ke kisi get path se nahi milta. Padhne ke liye client `GET /cards/c1` call karta hai.
:::

## Common mistakes

- `GET /cards` par `name` ko required query bana dena. Identifier path `id` hai.
- Create ke `name` aur `fee` ko path par chipka dena. Woh POST body ke required fields hain.
- `@ApiResponse` se `404` hata dena. Missing id bhi document ka hissa hai.
- Annotation badal kar yaml purani chhod dena. Dono contract hain, aur drift client ko galat URL deta hai.
- Swagger UI ki drawing ko chal rahe method ka proof maan lena. Drawing document dikhati hai.

## Summary

- **Path id.** `GET /cards/{id}` card ko id se kehta hai, aur `name` query required nahi hai.
- **Annotations.** `@Operation` summary likhta hai, aur `@ApiResponse` `200` aur `404` likhta hai.
- **POST body.** `name` aur `fee` create ki required list mein hain, path par nahi.
- **Yaml.** OpenAPI `3.0.3` wahi paths, path parameter, aur body required fields likhti hai.
- **Saath.** Annotation aur yaml ek hi facts rakhte hain, varna client galat URL bana leta hai.

Agla chapter API versioning hai, jahan v1 sirf fee deta hai aur v2 fee ke saath tax deta hai.

## Practice

1. `GET /cards/c1` par kaun sa field identifier hai, aur `name` kahan required hai?

:::answer
Identifier path ka `id` hai, yahan `c1`. `name` `GET` ki query par required nahi hai. `name` aur `fee` `POST /cards` ki body mein required hain. GET card ke teeno fields lautata hai, kyunki card mil chuka hai. Create client se id nahi maangta.
:::

2. Yaml mein `id` `in: path` aur `required: true` kyun hai?

:::answer
`/cards/{id}` bina id ke URL nahi banta, isliye parameter required hai aur jagah path hai. Query hota to URL bina id ke ban sakta tha aur contract kamzor padta. `404` us id ke liye hai jis par card nahi hai. Create ki required list alag hai, `name` aur `fee`, body ke andar.
:::

## Interview Q&A

:::qa
OpenAPI contract method se alag kya rakhta hai?
---
Contract path, HTTP method, aur required field likhta hai, machine ke padhne ke liye. `@Operation` aur `@ApiResponse` woh facts Java method par likhte hain. Yaml OpenAPI `3.0.3` mein wahi facts file mein likhti hai. Swagger UI file ko draw karta hai. Drawing tab jhoot bolti hai jab annotation aur yaml alag ho jaayein.
:::

:::qa
GET /cards/{id} par name required query kyun nahi hai?
---
Is API mein card ka identifier path ka `id` hai. `GET /cards/c1` usi se card lautata hai, `Meera` aur fee `40` ke saath. `name` filter ho sakta hai, par yahan woh pata nahi hai. Required query khali call ko bhi `name` maangwa deti. `name` create ki POST body mein required hai, read ki query mein nahi.
:::

:::qa
Required fields POST body par kyun rehte hain?
---
Create ke waqt client `name` aur `fee` bhejta hai, aur id abhi server de sakta hai. Path par in fields ko chipkana URL ko data ka form bana deta hai. `CardRequest` body hai. Yaml ki `required` list `name` aur `fee` hai, aur `requestBody` khud `required: true` hai. `201` naya card lautata hai.
:::

:::qa
404 contract mein kyun likha hai?
---
`GET /cards/{id}` hamesha card nahi laata. Us id par row na ho to jawab `404` hai, description missing card ki. `@ApiResponse` yeh status method par likhta hai, aur yaml `responses` mein wahi `404` hai. Sirf `200` likhoge to client missing id ko bug samajh lega. Dono jawab contract ke hain.
:::
