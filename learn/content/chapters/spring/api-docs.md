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

OpenAPI ko restaurant ke aise menu ki tarah samjho jo seedha kitchen ki live recipe book se print hota hai: woh customers ko exact dish ke naam, daam, aur zaroori options batata hai, na ki koi purana haath se likha flyer.

OpenAPI ek aisa document hai jise machine padh sakti hai—ise OpenAPI contract kehte hain. Isme aapki API ke paths, HTTP methods, aur fields likhe hote hain. `@Operation`, `@ApiResponse`, aur `@Schema` annotations wahi details controller method aur DTO par likhte hain, aur `springdoc-openapi-starter-webmvc-ui` `/v3/api-docs` par live JSON spec aur `/swagger-ui.html` (ya `/swagger-ui/index.html`) par interactive Swagger UI dikhata hai.

Chhota example: `GET /cards/{id}` mein path variable `id` card ki pehchan hai (`200` ya `404` deta hai), jabki `POST /cards` ki request body mein `name` aur `fee` required hain (`201` aur `Location` header deta hai, ya invalid input par `400`).

## How it works

### Path id card ki pehchan batata hai

`@GetMapping("/cards/{id}")` GET request ko us path se jodta hai, jahan `{id}` ek required path parameter hai kyunki bina id ke URL ban hi nahi sakta. Yeh method ek `Card` return karta hai, jaise id `c1`, name `Meera`, aur fee `40`. Method ke upar `@Operation(summary = "Read one card")` uska chhota summary likhta hai, `@ApiResponse(responseCode = "200", description = "The card")` success response batata hai, aur doosra `@ApiResponse` `404` likhta hai kyunki card na milna bhi ek valid response hai.

`name` ko `GET /cards` par required query parameter mat banao. Yahan read karne ke liye card ka address path ka `id` hai; `?name=` jaisi query baad mein filter ke kaam aa sakti hai, par woh identifier nahi hai. Agar query parameter ko required bana doge toh caller ko card ki id pata hone par bhi `name` bhejna padega, aur khali search bhi 400 error ban jaayegi. Identifier ko URL ke path mein hi rakho kyunki yahan GET ek specific card maang raha hai, list nahi.

`@PathVariable String id` URL ka woh hissa method ke andar laata hai. `c1` request body mein nahi aata kyunki body tab use hoti hai jab client naya data bhejta hai. Isliye read aur create do alag methods hain—inhe `GET /cards` par required `name` ke saath mat jodo.

### Required fields POST body mein hote hain

`@PostMapping("/cards")` naya card banata hai aur `@RequestBody CardRequest` se `name` aur `fee` leta hai. Yeh dono fields required hain kyunki bina naam ya fee ke card adhoora hoga. Inhe URL path par bhi nahi chipkana chahiye, kyunki create ke waqt server khud naya id (`c1` is sample mein) assign karta hai, client use path mein nahi bhejta.

YAML file bhi wahi do paths `openapi: "3.0.3"` format mein likhti hai. `"/cards/{id}"` ke `get` mein parameter `id` par `in: path` aur `required: true` likha hota hai. `/cards` ke `post` mein `requestBody` par `required: true` hota hai aur schema ki `required` list mein `name` aur `fee` aate hain—query parameter `name` is file mein kahin nahi hota. Machine is file ko padh kar forms ya client code bana sakti hai, aur insaan iski summary padh sakta hai, isliye dono ka Java code se match hona zaroori hai.

Swagger UI is YAML ko ya annotations se generate hui spec ko web page par draw karta hai. Par dhyan rahe ki yeh UI chalte hue method ka proof nahi hai: agar aap annotation badal dein aur static YAML ko purana chhod dein, toh page galat jaankari dikhayega. Dono mein facts same rehne chahiye—jaise card milne par `200`, missing id par `404`, aur create par `201`. Status code bhi contract ka hissa hai, sirf Java ka return type nahi.

### springdoc-openapi jodna aur document-vs-enforce

`pom.xml` mein `springdoc-openapi-starter-webmvc-ui` jodo (Spring Boot 3 ke liye `2.x` aur Boot 4.2.0 ke liye `3.x`). Iske baad `/v3/api-docs` par live OpenAPI JSON aur `/swagger-ui.html` par interactive Swagger UI khul jaati hai:

```xml
<!-- Spring Boot 4.2.0 mein springdoc 3.x (Boot 3 mein springdoc 2.x) -->
<dependency>
    <groupId>org.springdoc</groupId>
    <artifactId>springdoc-openapi-starter-webmvc-ui</artifactId>
    <version>3.0.0</version>
</dependency>
```

**Document vs enforce** ko alag samjho: `@Schema(requiredMode = Schema.RequiredMode.REQUIRED)` sirf Swagger UI aur `/v3/api-docs` mein field ko *document* karta hai—runtime par galat input nahi rokta. Asli enforcement Jakarta Bean Validation (`@NotBlank`, `@Min(1)`) aur `@Valid` se hoti hai, jo invalid payload par `400` lautati hai.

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
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import java.net.URI;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicInteger;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

record Card(String id, String name, int fee) {}

record CardRequest(
        @Schema(requiredMode = Schema.RequiredMode.REQUIRED, example = "Meera")
        @NotBlank String name,
        @Schema(requiredMode = Schema.RequiredMode.REQUIRED, example = "40")
        @Min(1) int fee) {}

@RestController
class CardDoc {
    private final Map<String, Card> store = new ConcurrentHashMap<>(
            Map.of("c1", new Card("c1", "Meera", 40)));
    private final AtomicInteger seq = new AtomicInteger(1);

    @Operation(summary = "Read one card")
    @ApiResponse(responseCode = "200", description = "The card")
    @ApiResponse(responseCode = "404", description = "No card for this id")
    @GetMapping("/cards/{id}")
    Card getById(@PathVariable String id) {
        Card card = store.get(id);
        if (card == null) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Card not found");
        }
        return card;
    }

    @Operation(summary = "Create a card")
    @ApiResponse(responseCode = "201", description = "Created")
    @ApiResponse(responseCode = "400", description = "Invalid card input")
    @PostMapping("/cards")
    ResponseEntity<Card> create(@Valid @RequestBody CardRequest body) {
        String id = "c" + seq.incrementAndGet();
        Card created = new Card(id, body.name(), body.fee());
        store.put(id, created);
        return ResponseEntity.created(URI.create("/cards/" + id)).body(created);
    }
}
```

Neeche ka JSON sample hai, `GET /cards/c1` ki body ka.

```output
{"id":"c1","name":"Meera","fee":40}
```

`@Operation` summary likhta hai. `getById` `200` aur `404` document karta hai aur `store` mein id na milne par sach mein `ResponseStatusException(HttpStatus.NOT_FOUND)` throw karta hai. `create` `201` aur `400` document karta hai, `@Valid` se `@NotBlank` aur `@Min(1)` enforce karta hai, aur `ResponseEntity.created(...)` se `201` aur `Location` header (`/cards/c2`) lautata hai. `@Schema` Swagger UI mein fields document karta hai, jabki `@NotBlank` + `@Valid` unhe enforce karta hai.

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
        "400":
          description: Invalid card input
```

`get` par `id` path mein required hai. `post` par body required hai, aur uske andar `name` aur `fee` required hain. `GET /cards` naam ki koi query is file mein nahi hai. `200` card hai, `404` missing id hai, `201` `Location` ke saath create hai, aur `400` validation failure hai.

Khud try karo. Client `GET /cards?name=Meera` bheje aur `name` required query ho. Is chapter ka contract use theek kyun nahi maanta?

:::answer
Is contract mein card ka identifier path `id` hai. `GET /cards/{id}` bina id ke banta hi nahi. `name` create ki body ka required field hai, read ki query nahi. `GET /cards?name=Meera` is yaml ke kisi get path se nahi milta. Padhne ke liye client `GET /cards/c1` call karta hai.
:::

## Common mistakes

- `@NotBlank` / `@Valid` ke bina `@Schema(requiredMode = ...)` laga kar samajhna ki Swagger UI validation enforce karega—`@Schema` sirf document karta hai; `400` enforce `@Valid` karta hai.
- Anjaan ID par `GET /cards/{id}` se `404` (`ResponseStatusException`) throw karne ke bajay hardcoded card (`200`) lautana.
- `@ApiResponse` mein `201` likh kar `POST /cards` se seedha `Card` (`200`) lautana—`Location` header ke saath `ResponseEntity.created(...)` return karo.
- `GET /cards` par `name` ko required query banana ya `name` aur `fee` ko path par chipkana.
- Annotation badal kar static YAML purani chhodna, ya `springdoc-openapi-starter-webmvc-ui` lagana bhoolna.

## Summary

- **Starter aur endpoints.** `springdoc-openapi-starter-webmvc-ui` (Boot 4.2.0 mein 3.x, Boot 3 mein 2.x) jodo taaki `/v3/api-docs` aur `/swagger-ui.html` chalein.
- **Asli status codes.** `getById` `200` deta hai ya `404` (`ResponseStatusException`) throw karta hai; `create` `ResponseEntity.created(...)` (`201` + `Location`) ya `400` deta hai.
- **Document vs enforce.** `@Schema` / `@ApiResponse` sirf contract likhte hain; runtime par `400` `@NotBlank` / `@Min` + `@Valid` enforce karta hai.
- **POST body.** `name` aur `fee` `POST /cards` body mein required hain, jabki `id` `GET /cards/{id}` path mein rehta hai.
- **Sync mein rakho.** Documented status codes (`200`, `201`, `400`, `404`) controller ke asli runtime behavior se match karne chahiye.

Agla chapter API versioning hai, jahan v1 sirf fee deta hai aur v2 fee ke saath tax deta hai.

## Practice

1. Jab `store` mein sirf `c1` hai, tab client `GET /cards/c99` call karta hai aur phir `POST /cards` par `{"name":"Asha","fee":60}` bhejta hai. Kaun se statuses aur headers milenge?

:::answer
`GET /cards/c99` `ResponseStatusException(HttpStatus.NOT_FOUND)` throw karke `404` lautata hai. `POST /cards` `@Valid` pass karta hai, `c2` store karta hai, aur `Location: /cards/c2` header ke saath `201 Created` aur body `{"id":"c2","name":"Asha","fee":60}` lautata hai.
:::

2. Agar aap `CardRequest.name` par `@Schema(requiredMode = Schema.RequiredMode.REQUIRED)` lagao par `@NotBlank` aur `@Valid` hata do, toh `{"name":"","fee":60}` post karne par kya hoga?

:::answer
`201 Created` (koi `400` nahi!). `@Schema` sirf `/v3/api-docs` aur Swagger UI mein field ko required dikhata hai; runtime par validation enforce nahi karta. `400` ke liye `@NotBlank` + `@Valid` zaroori hai.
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
`GET /cards/{id}` hamesha card nahi laata. `store.get(id)` `null` ho toh `getById` `ResponseStatusException(HttpStatus.NOT_FOUND)` throw karke `404` lautata hai. `@ApiResponse(responseCode = "404")` aur OpenAPI YAML `responses` is asli behavior se match karne chahiye—aur `POST /cards` ko bhi `201` (`Location` ke saath) aur `400` (`@Valid` se) se match karna chahiye.
:::

### Interview me ye bolo:
- "Spring Boot 3 aur 4.2.0 mein `springdoc-openapi-starter-webmvc-ui` controllers se seedha `/v3/api-docs` aur `/swagger-ui.html` deta hai."
- "`@Schema` aur `@ApiResponse` sirf contract *document* karte hain; runtime enforcement Jakarta `@NotBlank`/`@Min` + `@Valid` aur asli `ResponseEntity.created(...)` / `404` code se hoti hai."
- "Documented status codes (`201` + `Location`, `404`, `400`) controller ke asli response se hamesha match karne chahiye."
