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

Doosri team aapke endpoint ko tab tak sahi se call nahi kar sakti jab tak path, status codes, aur required fields ek clear contract mein na likhe hon. Agar sirf README ka paragraph padh kar kaam chalaya jaaye, toh yeh baat easily chhoot sakti hai ki kaun sa field required hai. Interviewer Java annotations aur OpenAPI YAML file ko ek hi contract ke do roop maanta hai. Asli job mein: `GET /cards/{id}` ek card return karta hai jahan query mein `name` required nahi hota, jabki required `name` aur `fee` fields `POST` ki body mein rehte hain.

## Definition

OpenAPI ek aisa document hai jise machine padh sakti hai—English mein ise OpenAPI contract kehte hain. Isme aapki API ke paths, HTTP methods, aur fields likhe hote hain. `@Operation` aur `@ApiResponse` annotations wahi details controller method ke upar likhte hain, aur ek chhoti YAML file usi contract ko OpenAPI `3.0.3` format mein likhti hai taaki Swagger UI use page par dikha sake.

Chhota example: `GET /cards/{id}` mein path variable `id` card ki pehchan hai, jabki `POST /cards` ki request body mein `name` aur `fee` required hain.

## How it works

### Path id card ki pehchan batata hai

`@GetMapping("/cards/{id}")` GET request ko us path se jodta hai, jahan `{id}` ek required path parameter hai kyunki bina id ke URL ban hi nahi sakta. Yeh method ek `Card` return karta hai, jaise id `c1`, name `Meera`, aur fee `40`. Method ke upar `@Operation(summary = "Read one card")` uska chhota summary likhta hai, `@ApiResponse(responseCode = "200", description = "The card")` success response batata hai, aur doosra `@ApiResponse` `404` likhta hai kyunki card na milna bhi ek valid response hai.

`name` ko `GET /cards` par required query parameter mat banao. Yahan read karne ke liye card ka address path ka `id` hai; `?name=` jaisi query baad mein filter ke kaam aa sakti hai, par woh identifier nahi hai. Agar query parameter ko required bana doge toh caller ko card ki id pata hone par bhi `name` bhejna padega, aur khali search bhi 400 error ban jaayegi. Identifier ko URL ke path mein hi rakho kyunki yahan GET ek specific card maang raha hai, list nahi.

`@PathVariable String id` URL ka woh hissa method ke andar laata hai. `c1` request body mein nahi aata kyunki body tab use hoti hai jab client naya data bhejta hai. Isliye read aur create do alag methods hain—inhe `GET /cards` par required `name` ke saath mat jodo.

### Required fields POST body mein hote hain

`@PostMapping("/cards")` naya card banata hai aur `@RequestBody CardRequest` se `name` aur `fee` leta hai. Yeh dono fields required hain kyunki bina naam ya fee ke card adhoora hoga. Inhe URL path par bhi nahi chipkana chahiye, kyunki create ke waqt server khud naya id (`c1` is sample mein) assign karta hai, client use path mein nahi bhejta.

YAML file bhi wahi do paths `openapi: "3.0.3"` format mein likhti hai. `"/cards/{id}"` ke `get` mein parameter `id` par `in: path` aur `required: true` likha hota hai. `/cards` ke `post` mein `requestBody` par `required: true` hota hai aur schema ki `required` list mein `name` aur `fee` aate hain—query parameter `name` is file mein kahin nahi hota. Machine is file ko padh kar forms ya client code bana sakti hai, aur insaan iski summary padh sakta hai, isliye dono ka Java code se match hona zaroori hai.

Swagger UI is YAML ko ya annotations se generate hui spec ko web page par draw karta hai. Par dhyan rahe ki yeh UI chalte hue method ka proof nahi hai: agar aap annotation badal dein aur static YAML ko purana chhod dein, toh page galat jaankari dikhayega. Dono mein facts same rehne chahiye—jaise card milne par `200`, missing id par `404`, aur create par `201`. Status code bhi contract ka hissa hai, sirf Java ka return type nahi.

### Document aur method saath-saath chalte hain

Contract teen cheezein lock karta hai: path kya hai, method GET hai ya POST, aur kaun se fields required hain aur kahan aate hain (path parameter, query, ya body). Is API mein read ke liye path `id` required hai, create ke liye body required hai, aur koi query parameter required nahi hai.

Agar YAML mein `GET /cards` likha ho aur Java code `GET /cards/{id}` rakhe, toh client galat URL banayega—aur yahi drift sabse aam API bug hota hai. Annotations method ke bilkul paas rehti hain isliye signature badalte hi woh nazar aa jaati hain, jabki YAML tab kaam aati hai jab doosri team aapka Java source nahi dekhti. Dono ko dhyan se likho aur ek baar match zaroor karo.

`Card` record mein `id`, `name`, aur `fee` teenon fields hote hain. `GET` yeh teenon lautata hai kyunki card mil chuka hai, jabki `POST` sirf `name` aur `fee` maangta hai kyunki client ke paas abhi `id` nahi hota—aur `201` response mein server apna diya hua `id` jod kar naya card lautata hai. `required` list sirf request fields ke liye hoti hai, response ki har field usme nahi jaati.

| | Path id | POST body |
| --- | --- | --- |
| Kya hai | Card ka identifier URL mein | Create ke fields body mein |
| Syntax | `GET /cards/{id}` | `required` list `name` aur `fee` |
| Kab use karo | Ek card padhna | Naya card banana |
| Speed ya memory | Route path se chunta hai | Body parse hoti hai |
| Common pitfall | `name` ko required query bana dena | Required fields path par chipka dena |

Ek card padhne ke liye path `id` chuno, aur create ke required fields POST body mein rakho, kyunki id card ki pehchan hoti hai aur body woh data hai jo client bhejta hai.

Yeh page server start nahi karta.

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
