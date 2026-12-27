---
title: "OpenAPI"
slug: api-docs
section: spring
description: "@Operation and @ApiResponse describe GET /cards/{id}. Required fields live on the POST body."
tags: ["openapi", "swagger", "contract"]
code: none
template: concept
---

## Why it matters

Another team cannot call your endpoint cleanly until the path, status codes, and required fields live in one clear contract. When a developer relies only on a README paragraph, details like which fields are required are easy to miss. Interviewers treat Java annotations and the OpenAPI YAML file as two forms of the same contract. Where you'll see this in a real job: `GET /cards/{id}` returns a single card without requiring `name` as a query parameter, while required `name` and `fee` fields live in the `POST` request body.

## Definition

Think of OpenAPI like a restaurant menu printed directly from the kitchen's live recipe book: it tells guests the exact dish names, prices, and required choices, instead of a hand-typed flyer that goes out of date.

OpenAPI is a machine-readable document—called an OpenAPI contract—that describes your API's paths, HTTP methods, and fields. Annotations like `@Operation`, `@ApiResponse`, and `@Schema` record those same facts directly above your controller method and DTO, while `springdoc-openapi-starter-webmvc-ui` serves the live JSON spec at `/v3/api-docs` and the interactive UI at `/swagger-ui.html` (or `/swagger-ui/index.html`).

A small example: on `GET /cards/{id}`, the path variable `id` identifies the card (returning `200` or `404`), while in `POST /cards`, `name` and `fee` are required inside the request body (returning `201` with a `Location` header, or `400` if invalid).

## How it works

### The path id names the card

`@GetMapping("/cards/{id}")` binds GET requests to that path, where `{id}` is a required path parameter because the URL cannot be formed without it. The method returns a `Card` such as id `c1`, name `Meera`, and fee `40`. Above the method, `@Operation(summary = "Read one card")` sets the short summary, `@ApiResponse(responseCode = "200", description = "The card")` documents the success response, and a second `@ApiResponse` documents `404` because a missing card is also a valid outcome.

Do not make `name` a required query parameter on `GET /cards`. Here, the path `id` is the card's address; a query like `?name=` can work as a filter later, but it is not an identifier. Making a query parameter required forces callers to send `name` even when they already know the card id, and it turns an empty search into a 400 error. Keep the identifier in the URL path since this GET endpoint asks for one specific card, not a filtered list.

`@PathVariable String id` pulls that segment out of the URL and passes it into the method. The `c1` id does not arrive in a request body because a body is used when the client sends new data. That is why reading and creating are separate methods rather than combining them into `GET /cards` with a required `name`.

### Required fields live on the POST body

`@PostMapping("/cards")` creates a new card using `@RequestBody CardRequest`, which expects `name` and `fee`. Both fields are required because a card without a name or fee is incomplete. You should not put them in the URL path either, because the server generates the id (`c1` in this sample) when the card is created rather than receiving it from the client.

The YAML file describes those exact same two endpoints under `openapi: "3.0.3"`. Under `"/cards/{id}"`, the `get` operation defines parameter `id` with `in: path` and `required: true`. Under `/cards`, the `post` operation marks `requestBody` as `required: true` and lists `name` and `fee` in the schema's `required` array, with no `name` query parameter anywhere in the file. A machine can read this YAML to generate forms or clients, while a developer can read its summaries—and both should match the Java code.

Swagger UI renders either this YAML file or the spec generated from your annotations onto a web page. Keep in mind that the UI is only a view of the spec, not proof of how the running method behaves: if you change an annotation and leave a static YAML file outdated, the page will lie. Both must stay in sync, including status codes like `200` for a found card, `404` for a missing id, and `201` for creation—status codes are part of the contract, not just the Java return type.

### Wiring springdoc-openapi and document-vs-enforce

Add `springdoc-openapi-starter-webmvc-ui` to `pom.xml` (use `2.x` for Spring Boot 3 and `3.x` for Spring Boot 4.2.0). Once added, `/v3/api-docs` returns the live OpenAPI JSON and `/swagger-ui.html` renders the interactive Swagger UI:

```xml
<!-- Spring Boot 4.2.0 uses springdoc 3.x (Boot 3 uses springdoc 2.x) -->
<dependency>
    <groupId>org.springdoc</groupId>
    <artifactId>springdoc-openapi-starter-webmvc-ui</artifactId>
    <version>3.0.0</version>
</dependency>
```

Keep **document vs enforce** separate in your head: `@Schema(requiredMode = Schema.RequiredMode.REQUIRED)` only *documents* a field in Swagger UI and `/v3/api-docs`—it does not reject bad input at runtime. Actual enforcement comes from Jakarta Bean Validation (`@NotBlank`, `@Min(1)`) paired with `@Valid` on `@RequestBody`, which rejects invalid payloads with `400`.

### The document and the method stay together

The contract locks three things: what the path is, whether the method is GET or POST, and which fields are required and where they sit (path parameter, query, or body). In this API, the required part of a read is the path `id`, the required part of a create is the body, and no query parameter is required.

If the YAML says `GET /cards` while the Java code expects `GET /cards/{id}`, callers will build the wrong URL—and that kind of drift is the most common API documentation bug. Annotations sit right next to the method so you notice them when changing a signature, whereas a separate YAML file is useful when another team does not read your Java source. Write both carefully and verify they match.

The `Card` record holds `id`, `name`, and `fee`. `GET` returns all three because the card already exists, while `POST` only asks for `name` and `fee` because the client does not have an `id` yet, returning `201` with the server-assigned `id` attached. Only request fields belong in the `required` list, not every field in the response.

| | Path id | POST body |
| --- | --- | --- |
| What it is | The card identifier in the URL | The create fields in the body |
| Syntax | `GET /cards/{id}` | `required` list of `name` and `fee` |
| When to use | Reading one card | Creating a card |
| Speed or memory | The route picks from the path | The body is parsed |
| Common pitfall | Making `name` a required query | Sticking required fields onto the path |

Choose the path `id` to read one card, and keep the create fields required on the POST body, because the id names the card and the body is the data the client sends.

This page does not start a server.

## Example

Guess which fields `GET /cards/c1` returns, before you read the result.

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

The JSON below is a sample of the body of `GET /cards/c1`.

```output
{"id":"c1","name":"Meera","fee":40}
```

`@Operation` writes the summary. `getById` documents `200` and `404` and actually throws `ResponseStatusException(HttpStatus.NOT_FOUND)` when the id is missing in `store`. `create` documents `201` and `400`, enforces `@NotBlank` and `@Min(1)` via `@Valid`, and returns `ResponseEntity.created(...)` with status `201` and a `Location` header (`/cards/c2`). `@Schema` documents the fields in Swagger UI, while `@NotBlank` + `@Valid` enforces them.

The yaml is that same contract in `3.0.3`. Guess whether a required `name` query sits on `GET /cards`, or the path holds `id`, before you read the file.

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

On `get`, `id` is required in the path. On `post`, the body is required, and inside it `name` and `fee` are required. No query on `GET /cards` appears in this file. `200` is the card, `404` is a missing id, `201` is the create with `Location`, and `400` is validation failure.

Try it yourself. The client sends `GET /cards?name=Meera` and `name` is a required query. Why does this chapter's contract not accept that call?

:::answer
In this contract the card's identifier is the path `id`. `GET /cards/{id}` cannot be built without the id. `name` is a required field of the create body, not of the read query. `GET /cards?name=Meera` matches no get path in this yaml. To read, the client calls `GET /cards/c1`.
:::

## Common mistakes

- Using `@Schema(requiredMode = ...)` without `@NotBlank` / `@Valid` and thinking Swagger UI enforces validation—`@Schema` only documents; `@Valid` enforces `400`.
- Returning `200` or a hardcoded card on `GET /cards/{id}` for unknown IDs instead of throwing `404` (`ResponseStatusException`).
- Returning a bare `Card` (`200`) from `POST /cards` when `@ApiResponse` promises `201`—return `ResponseEntity.created(...)` with a `Location` header.
- Making `name` a required query on `GET /cards` or sticking `name` and `fee` onto the path.
- Changing the annotation and leaving a static YAML out of sync, or forgetting `springdoc-openapi-starter-webmvc-ui`.

## Summary

- **Starter & endpoints.** Add `springdoc-openapi-starter-webmvc-ui` (3.x for Boot 4.2.0, 2.x for Boot 3) to expose `/v3/api-docs` and `/swagger-ui.html`.
- **Real status codes.** `getById` returns `200` or throws `404` (`ResponseStatusException`); `create` returns `ResponseEntity.created(...)` (`201` + `Location` header) or `400`.
- **Document vs enforce.** `@Schema` / `@ApiResponse` only document the contract; `@NotBlank` / `@Min` + `@Valid` actually enforce `400` at runtime.
- **POST body.** `name` and `fee` are required in the `POST /cards` body, while `id` sits in `GET /cards/{id}`.
- **Stay in sync.** Documented status codes (`200`, `201`, `400`, `404`) must match the controller's real runtime behavior.

The next chapter is API versioning, where v1 returns only the fee and v2 returns the fee with the tax.

## Practice

1. A client calls `GET /cards/c99` when only `c1` exists in `store`, and then calls `POST /cards` with `{"name":"Asha","fee":60}`. What statuses and headers are returned?

:::answer
`GET /cards/c99` throws `ResponseStatusException(HttpStatus.NOT_FOUND)` and returns `404`. `POST /cards` passes `@Valid`, stores `c2`, and returns `201 Created` with a `Location: /cards/c2` header and body `{"id":"c2","name":"Asha","fee":60}`.
:::

2. If you put `@Schema(requiredMode = Schema.RequiredMode.REQUIRED)` on `CardRequest.name` but remove `@NotBlank` and `@Valid`, what happens when a client posts `{"name":"","fee":60}`?

:::answer
`201 Created` (no `400`!). `@Schema` only documents the field as required in `/v3/api-docs` and Swagger UI; it does not enforce validation at runtime. You need `@NotBlank` + `@Valid` to enforce `400`.
:::

## Interview Q&A

:::qa
What does an OpenAPI contract keep that the method alone does not show to another team?
---
The contract writes the path, the HTTP method, and the required field for a machine to read. `@Operation` and `@ApiResponse` write those facts on the Java method. The yaml writes the same facts in an OpenAPI `3.0.3` file. Swagger UI draws the file. The drawing lies when the annotation and the yaml drift apart.
:::

:::qa
Why is name not a required query on GET /cards/{id}?
---
In this API the card's identifier is the path `id`. `GET /cards/c1` returns that card, with `Meera` and fee `40`. `name` can be a filter, but here it is not the address. A required query forces `name` even on an empty call. `name` is required in the POST body of create, not in the query of the read.
:::

:::qa
Why do the required fields live on the POST body?
---
On create the client sends `name` and `fee`, and the server can assign the id. Sticking those fields on the path turns the URL into a form for data. `CardRequest` is the body. The yaml `required` list is `name` and `fee`, and the `requestBody` itself is `required: true`. `201` returns the new card.
:::

:::qa
Why is 404 written in the contract?
---
`GET /cards/{id}` does not always return a card. When `store.get(id)` is `null`, `getById` throws `ResponseStatusException(HttpStatus.NOT_FOUND)`, returning `404`. `@ApiResponse(responseCode = "404")` and the OpenAPI YAML `responses` must match that real behavior—and `POST /cards` must similarly match `201` (with `Location`) and `400` (from `@Valid`).
:::

### Say this in the interview:
- "In Spring Boot 3 and 4.2.0, `springdoc-openapi-starter-webmvc-ui` exposes `/v3/api-docs` and `/swagger-ui.html` directly from your controllers."
- "`@Schema` and `@ApiResponse` only *document* the contract; runtime enforcement still requires Jakarta `@NotBlank`/`@Min` + `@Valid` and real `ResponseEntity.created(...)` / `404` code."
- "Documented status codes (`201` + `Location`, `404`, `400`) must match what the controller actually returns."
