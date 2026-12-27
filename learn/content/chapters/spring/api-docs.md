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

Chhapa hua menu socho. Menu order se pehle dish ka naam aur price batata hai, par menu kuch pakata nahi. OpenAPI menu hai; controller kitchen hai.

Doosri team aapke endpoint ko tab tak sahi se call nahi kar sakti jab tak path, status codes, aur required fields ek clear contract mein na likhe hon. Agar sirf README ka paragraph padh kar kaam chalaya jaaye, toh yeh baat easily chhoot sakti hai ki kaun sa field required hai. Interviewer Java annotations aur OpenAPI YAML file ko ek hi contract ke do roop maanta hai. Asli job mein: `GET /cards/{id}` ek card return karta hai jahan query mein `name` required nahi hota, jabki required `name` aur `fee` fields `POST` ki body mein rehte hain.

## Definition

OpenAPI ek aisa document hai jise machine padh sakti hai—English mein ise OpenAPI contract kehte hain. Isme aapki API ke paths, HTTP methods, aur fields likhe hote hain. `@Operation` aur `@ApiResponse` annotations wahi details controller method ke upar likhte hain, aur ek chhoti YAML file usi contract ko OpenAPI `3.0.3` format mein likhti hai taaki Swagger UI use page par dikha sake.

Chhota example: `GET /cards/{id}` mein path variable `id` card ki pehchan hai, jabki `POST /cards` ki request body mein `name` aur `fee` required hain.

## How it works

### Path id card ki pehchan batata hai

`@GetMapping("/cards/{id}")` GET request ko us path se jodta hai, jahan `{id}` ek required path parameter hai kyunki bina id ke URL ban hi nahi sakta. Yeh method id ko asli store (yahan `ConcurrentHashMap`) mein dhoondhta hai aur wahi `Card` return karta hai, jaise id `c1`, name `Meera`, aur fee `40`. Jo id kabhi bani hi nahi, jaise `c9`, map mein nahi hai, isliye method asli 404 return karta hai. Unknown id par woh card ghadta nahi. Method ke upar `@Operation(summary = "Read one card")` uska chhota summary likhta hai, `@ApiResponse(responseCode = "200", description = "The card")` success response batata hai, aur doosra `@ApiResponse` `404` likhta hai kyunki card na milna bhi ek valid response hai.

`name` ko `GET /cards` par required query parameter mat banao. Yahan read karne ke liye card ka address path ka `id` hai; `?name=` jaisi query baad mein filter ke kaam aa sakti hai, par woh identifier nahi hai. Agar query parameter ko required bana doge toh caller ko card ki id pata hone par bhi `name` bhejna padega, aur khali search bhi 400 error ban jaayegi. Identifier ko URL ke path mein hi rakho kyunki yahan GET ek specific card maang raha hai, list nahi.

`@PathVariable String id` URL ka woh hissa method ke andar laata hai. `c1` request body mein nahi aata kyunki body tab use hoti hai jab client naya data bhejta hai. Isliye read aur create do alag methods hain—inhe `GET /cards` par required `name` ke saath mat jodo.

### Required fields POST body mein hote hain

`@PostMapping("/cards")` naya card banata hai aur `@RequestBody CardRequest` se `name` aur `fee` leta hai. Yeh dono fields required hain kyunki bina naam ya fee ke card adhoora hoga. Inhe URL path par bhi nahi chipkana chahiye, kyunki create ke waqt server khud naya id (`c1` is sample mein) assign karta hai, client use path mein nahi bhejta.

YAML file bhi wahi do paths `openapi: "3.0.3"` format mein likhti hai. `"/cards/{id}"` ke `get` mein parameter `id` par `in: path` aur `required: true` likha hota hai. `/cards` ke `post` mein `requestBody` par `required: true` hota hai aur schema ki `required` list mein `name` aur `fee` aate hain—query parameter `name` is file mein kahin nahi hota. Machine is file ko padh kar forms ya client code bana sakti hai, aur insaan iski summary padh sakta hai, isliye dono ka Java code se match hona zaroori hai.

Swagger UI is YAML ko ya annotations se generate hui spec ko web page par draw karta hai. Par dhyan rahe ki yeh UI chalte hue method ka proof nahi hai: agar aap annotation badal dein aur static YAML ko purana chhod dein, toh page galat jaankari dikhayega. Dono mein facts same rehne chahiye—jaise card milne par `200`, missing id par `404`, aur create par `201`. Status code bhi contract ka hissa hai, sirf Java ka return type nahi.

### Document aur method saath-saath chalte hain

Contract teen cheezein lock karta hai: path kya hai, method GET hai ya POST, aur kaun se fields required hain aur kahan aate hain (path parameter, query, ya body). Is API mein read ke liye path `id` required hai, create ke liye body required hai, aur koi query parameter required nahi hai.

Agar YAML mein `GET /cards` likha ho aur Java code `GET /cards/{id}` rakhe, toh client galat URL banayega—aur yahi drift sabse aam API bug hota hai. Annotations method ke bilkul paas rehti hain isliye signature badalte hi woh nazar aa jaati hain, jabki YAML tab kaam aati hai jab doosri team aapka Java source nahi dekhti. Dono ko dhyan se likho aur ek baar match zaroor karo.

`Card` record mein `id`, `name`, aur `fee` teenon fields hote hain. `GET` yeh teenon lautata hai kyunki card mil chuka hai, jabki `POST` sirf `name` aur `fee` maangta hai kyunki client ke paas abhi `id` nahi hota—aur `201` response mein server apna diya hua `id` jod kar naya card lautata hai, saath mein `Location: /cards/c1` header jo naye card ki taraf ishara karta hai, `ResponseEntity.created(URI.create("/cards/" + id))` se bana. `required` list sirf request fields ke liye hoti hai, response ki har field usme nahi jaati.

### springdoc se asli banana

Annotations akeli kuch nahi karti jab tak koi library unhe padhe na. Woh library springdoc-openapi hai. Use pom mein jodo (yeh course Boot 4.2.0 par hai; springdoc ki version Boot parent manage nahi karta, isliye khud likhni padti hai):

```xml
<dependency>
    <groupId>org.springdoc</groupId>
    <artifactId>springdoc-openapi-starter-webmvc-ui</artifactId>
    <version>3.2.1</version>
</dependency>
```

Interview baseline: Boot 3.x par artifact wahi hai, `springdoc-openapi-starter-webmvc-ui`, par version line 2.x hai (jaise 2.8.x). Boot 4 ko 3.x line chahiye; dono mix mat karo. Dependency lag jaaye aur app chale, to springdoc controllers ko scan karke generated contract `/v3/api-docs` (JSON) par aur clickable page `/swagger-ui.html` par deta hai (woh `/swagger-ui/index.html` par redirect karta hai). Course build mein springdoc nahi hai, isliye is page ka code apne project mein paste karne wala snippet hai, is page par chalne wala program nahi.

### Document karna enforce karna nahi hai

`@Operation`, `@ApiResponse`, aur `@Schema` sirf document likhte hain. Woh galat request rok nahi sakte. Enforce validation chapter (chapter 14) se aata hai: `CardRequest` par `@NotBlank` aur `@Positive`, aur parameter par `@Valid`, blank naam ya zero fee par 400 dete hain. springdoc un validation annotations ko padh kar document mein required fields likh deta hai, par `@Valid` hata do to document ab bhi "required" kahega jabki server chup chaap blank naam le lega. Documented codes code ke behaviour se match karein: GET par 200 aur 404, POST par `Location` ke saath 201 aur 400 — annotations mein, YAML mein, aur chalte method mein.

| | Path id | POST body |
| --- | --- | --- |
| Kya hai | Card ka identifier URL mein | Create ke fields body mein |
| Syntax | `GET /cards/{id}` | `required` list `name` aur `fee` |
| Kab use karo | Ek card padhna | Naya card banana |
| Speed ya memory | Route path se chunta hai | Body parse hoti hai |
| Common pitfall | `name` ko required query bana dena | Required fields path par chipka dena |

Ek card padhne ke liye path `id` chuno, aur create ke required fields POST body mein rakho, kyunki id card ki pehchan hoti hai aur body woh data hai jo client bhejta hai.

Yeh page server start nahi karta, kyunki course pom mein springdoc nahi hai. Apne project mein upar wali dependency jodo, phir wahi controller `/v3/api-docs` aur `/swagger-ui.html` dega.

## Example

`GET /cards/c1` kaun se fields lautayega, yeh pehle guess karo.

```java
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Positive;
import java.net.URI;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicInteger;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

record Card(String id, String name, int fee) {}

record CardRequest(@NotBlank String name, @Positive int fee) {}

@RestController
class CardDoc {
    private final Map<String, Card> cards = new ConcurrentHashMap<>();
    private final AtomicInteger next = new AtomicInteger(1);

    @Operation(summary = "Read one card")
    @ApiResponse(responseCode = "200", description = "The card")
    @ApiResponse(responseCode = "404", description = "No card for this id")
    @GetMapping("/cards/{id}")
    ResponseEntity<Card> card(@PathVariable String id) {
        Card card = cards.get(id);
        if (card == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(card);
    }

    @Operation(summary = "Create a card")
    @ApiResponse(responseCode = "201", description = "Created, Location holds the new URL")
    @ApiResponse(responseCode = "400", description = "Blank name or fee is not positive")
    @PostMapping("/cards")
    ResponseEntity<Card> create(@Valid @RequestBody CardRequest body) {
        String id = "c" + next.getAndIncrement();
        Card card = new Card(id, body.name(), body.fee());
        cards.put(id, card);
        return ResponseEntity.created(URI.create("/cards/" + id)).body(card);
    }
}
```

Pehle POST `{"name":"Meera","fee":40}` karo. Server use `c1` bana kar store karta hai, 201 deta hai, aur `Location: /cards/c1` bhejta hai. Phir `GET /cards/c1` neeche wala JSON deta hai. `GET /cards/c9` khali body ke saath 404 deta hai, kyunki `c9` kabhi bana hi nahi.

```output
{"id":"c1","name":"Meera","fee":40}
```

`@Operation` summary likhta hai. Do `@ApiResponse` `200` aur `404` likhte hain, aur code sach mein dono karta hai: mili id card deti hai, unknown id `ResponseEntity.notFound()` deti hai. Create card store karta hai, id deta hai, aur `Location` header ke saath 201 return karta hai. `@Valid` blank naam ya non-positive fee ko asli 400 banata hai, jo document mein bhi likha hai. `name` query par required nahi hai.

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
          headers:
            Location:
              description: URL of the new card
              schema:
                type: string
        "400":
          description: Blank name or fee is not positive
```

`get` par `id` path mein required hai. `post` par body required hai, aur uske andar `name` aur `fee` required hain. `GET /cards` naam ki koi query is file mein nahi hai. `200` card hai, `404` missing id hai, `201` create hai `Location` header ke saath, aur `400` galat body hai. Is file ka har code woh hai jo method sach mein return kar sakta hai.

Khud try karo. Client `GET /cards?name=Meera` bheje aur `name` required query ho. Is chapter ka contract use theek kyun nahi maanta?

:::answer
Is contract mein card ka identifier path `id` hai. `GET /cards/{id}` bina id ke banta hi nahi. `name` create ki body ka required field hai, read ki query nahi. `GET /cards?name=Meera` is yaml ke kisi get path se nahi milta. Padhne ke liye client `GET /cards/c1` call karta hai.
:::

## Common mistakes

- `GET /cards` par `name` ko required query bana dena. Identifier path `id` hai.
- Create ke `name` aur `fee` ko path par chipka dena. Woh POST body ke required fields hain.
- `@ApiResponse` se `404` hata dena, ya 404 document karke har id par wahi card return karna. Lookup asli hona chahiye, varna document jhooth bolta hai.
- Annotation badal kar yaml purani chhod dena. Dono contract hain, aur drift client ko galat URL deta hai.
- Swagger UI ki drawing ko chal rahe method ka proof maan lena. Drawing document dikhati hai.
- Yeh samajhna ki `@ApiResponse` ya `@Schema` galat input rokta hai. Sirf `@Valid` jakarta validation ke saath enforce karta hai; baaki sirf document karte hain.

## Summary

- **Path id.** `GET /cards/{id}` card ko id se kehta hai, aur `name` query required nahi hai.
- **POST body.** `name` aur `fee` create ki required list mein hain, path par nahi.
- **Annotations aur yaml.** `@Operation` summary likhta hai, `@ApiResponse` `200` aur `404` likhta hai, aur OpenAPI `3.0.3` yaml wahi paths, path parameter, aur body required fields likhti hai. Dono ek hi facts rakhte hain, varna client galat URL bana leta hai.
- **Asli codes.** Create `Location` ke saath 201 hai, unknown id asli 404 hai, blank naam `@Valid` se 400 hai. Document karna kabhi enforce nahi karta.
- **springdoc.** Boot 4.2 `springdoc-openapi-starter-webmvc-ui` 3.2.1 use karta hai (Boot 3.x: wahi artifact, 2.x). Docs `/v3/api-docs` par, page `/swagger-ui.html` par.

Agla chapter API versioning hai, jahan v1 sirf fee deta hai aur v2 fee ke saath tax deta hai.

## Practice

1. Fresh server par tum POST `{"name":"Asha","fee":30}` do baar karte ho. Do `Location` headers kya hain, aur `GET /cards/c7` kya deta hai?

:::answer
`Location: /cards/c1`, phir `Location: /cards/c2`, dono status 201 ke saath. Counter har card ko nayi id deta hai aur map dono store karta hai. `c7` kabhi bana nahi, isliye lookup miss hota hai aur `GET /cards/c7` khali body ke saath asli 404 deta hai.
:::

2. Client POST `{"name":"","fee":30}` karta hai. Document kehta hai `name` required hai. Kaunsi annotation sach mein is request ko rokti hai, aur kis status ke saath?

:::answer
`CardRequest` par `@NotBlank`, `@Valid` se chalu hokar, use 400 se rokta hai. `@ApiResponse` aur YAML sirf us 400 ko document karte hain; woh request rok nahi sakte. `@Valid` hata do to wahi blank naam store ho jaayega jabki document ab bhi "required" kahega.
:::

## Interview Q&A

:::qa
OpenAPI kya hai, aur springdoc kya karta hai?
---
OpenAPI machine ke padhne wala contract hai: paths, methods, fields, aur status codes. springdoc-openapi runtime par controller annotations padhta hai aur woh contract `/v3/api-docs` par deta hai, Swagger UI `/swagger-ui.html` par.
:::

:::qa
Boot 4 aur Boot 3 ke liye springdoc ki kaunsi version?
---
Artifact dono mein `springdoc-openapi-starter-webmvc-ui` hai. Boot 4.2 3.x line use karta hai (yahan 3.2.1); Boot 3.x 2.x use karta hai, aur version khud likhni padti hai kyunki Boot use manage nahi karta.
:::

:::qa
Document karne aur enforce karne mein kya farq hai?
---
`@Operation` aur `@ApiResponse` sirf document likhte hain; woh kuch rokte nahi. `@Valid` `@NotBlank` aur `@Positive` ke saath enforce karta hai, blank naam ya zero fee par 400 dekar.
:::

:::qa
Create 201 ke saath Location header kyun deta hai?
---
201 ka matlab naya resource bana, aur `Location: /cards/c1` client ko batata hai use GET kahan kare. `ResponseEntity.created(URI.create("/cards/" + id))` dono set karta hai, aur document mein bhi wahi 201 likha hai.
:::

:::qa
Documented 404 code mein asli kyun hona chahiye?
---
Har id par wahi card return ho to contract jhooth bolta hai aur client missing-id check par bharosa nahi kar sakta. Yahan map lookup faisla karta hai: mili id 200, unknown id asli 404, bilkul document jaisa.
:::
