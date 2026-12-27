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

Think of a printed menu. The menu tells you the dish name and price before you order, but the menu does not cook anything. OpenAPI is the menu; your controller is the kitchen.

Another team cannot call your endpoint cleanly until the path, status codes, and required fields live in one clear contract. When a developer relies only on a README paragraph, details like which fields are required are easy to miss. Interviewers treat Java annotations and the OpenAPI YAML file as two forms of the same contract. Where you'll see this in a real job: `GET /cards/{id}` returns a single card without requiring `name` as a query parameter, while required `name` and `fee` fields live in the `POST` request body.

## Definition

OpenAPI is a machine-readable document—called an OpenAPI contract—that describes your API's paths, HTTP methods, and fields. Annotations like `@Operation` and `@ApiResponse` record those same facts directly above your controller method, while a small YAML file writes the contract in OpenAPI `3.0.3` format so tools like Swagger UI can render it on a page.

A small example: on `GET /cards/{id}`, the path variable `id` identifies the card, while in `POST /cards`, `name` and `fee` are required inside the request body.

## How it works

### The path id names the card

`@GetMapping("/cards/{id}")` binds GET requests to that path, where `{id}` is a required path parameter because the URL cannot be formed without it. The method looks the id up in a real store (a `ConcurrentHashMap` here) and returns that `Card`, such as id `c1`, name `Meera`, and fee `40`. An id that was never created, like `c9`, is not in the map, so the method returns a real 404. It never invents a card for an unknown id. Above the method, `@Operation(summary = "Read one card")` sets the short summary, `@ApiResponse(responseCode = "200", description = "The card")` documents the success response, and a second `@ApiResponse` documents `404` because a missing card is also a valid outcome.

Do not make `name` a required query parameter on `GET /cards`. Here, the path `id` is the card's address; a query like `?name=` can work as a filter later, but it is not an identifier. Making a query parameter required forces callers to send `name` even when they already know the card id, and it turns an empty search into a 400 error. Keep the identifier in the URL path since this GET endpoint asks for one specific card, not a filtered list.

`@PathVariable String id` pulls that segment out of the URL and passes it into the method. The `c1` id does not arrive in a request body because a body is used when the client sends new data. That is why reading and creating are separate methods rather than combining them into `GET /cards` with a required `name`.

### Required fields live on the POST body

`@PostMapping("/cards")` creates a new card using `@RequestBody CardRequest`, which expects `name` and `fee`. Both fields are required because a card without a name or fee is incomplete. You should not put them in the URL path either, because the server generates the id (`c1` in this sample) when the card is created rather than receiving it from the client.

The YAML file describes those exact same two endpoints under `openapi: "3.0.3"`. Under `"/cards/{id}"`, the `get` operation defines parameter `id` with `in: path` and `required: true`. Under `/cards`, the `post` operation marks `requestBody` as `required: true` and lists `name` and `fee` in the schema's `required` array, with no `name` query parameter anywhere in the file. A machine can read this YAML to generate forms or clients, while a developer can read its summaries—and both should match the Java code.

Swagger UI renders either this YAML file or the spec generated from your annotations onto a web page. Keep in mind that the UI is only a view of the spec, not proof of how the running method behaves: if you change an annotation and leave a static YAML file outdated, the page will lie. Both must stay in sync, including status codes like `200` for a found card, `404` for a missing id, and `201` for creation—status codes are part of the contract, not just the Java return type.

### The document and the method stay together

The contract locks three things: what the path is, whether the method is GET or POST, and which fields are required and where they sit (path parameter, query, or body). In this API, the required part of a read is the path `id`, the required part of a create is the body, and no query parameter is required.

If the YAML says `GET /cards` while the Java code expects `GET /cards/{id}`, callers will build the wrong URL—and that kind of drift is the most common API documentation bug. Annotations sit right next to the method so you notice them when changing a signature, whereas a separate YAML file is useful when another team does not read your Java source. Write both carefully and verify they match.

The `Card` record holds `id`, `name`, and `fee`. `GET` returns all three because the card already exists, while `POST` only asks for `name` and `fee` because the client does not have an `id` yet, returning `201` with the server-assigned `id` attached and a `Location: /cards/c1` header that points at the new card, built with `ResponseEntity.created(URI.create("/cards/" + id))`. Only request fields belong in the `required` list, not every field in the response.

### Making it real with springdoc

Annotations alone do nothing until a library reads them. That library is springdoc-openapi. Add it to the pom (this course builds on Boot 4.2.0; springdoc's version is not managed by the Boot parent, so you write it yourself):

```xml
<dependency>
    <groupId>org.springdoc</groupId>
    <artifactId>springdoc-openapi-starter-webmvc-ui</artifactId>
    <version>3.2.1</version>
</dependency>
```

Interview baseline: on Boot 3.x the artifact is the same, `springdoc-openapi-starter-webmvc-ui`, but the version line is 2.x (for example 2.8.x). Boot 4 needs the 3.x line; do not mix them. With the dependency in place and the app running, springdoc scans your controllers and serves the generated contract at `/v3/api-docs` (JSON) and a clickable page at `/swagger-ui.html` (it redirects to `/swagger-ui/index.html`). The course build does not carry springdoc, so this page's code is a snippet to paste into your own project, not a program this page runs.

### Documenting is not enforcing

`@Operation`, `@ApiResponse`, and `@Schema` only write the document. They cannot reject a bad request. Enforcement comes from the validation chapter (chapter 14): `@NotBlank` and `@Positive` on `CardRequest`, plus `@Valid` on the parameter, make Spring answer 400 for a blank name or a fee of zero. springdoc reads those validation annotations and copies them into the document as required fields, but if you delete `@Valid`, the document still says "required" while the server quietly accepts the blank name. Documented codes must match code behaviour: 200 and 404 on the GET, 201 with `Location` and 400 on the POST, in the annotations, in the YAML, and in the running method.

| | Path id | POST body |
| --- | --- | --- |
| What it is | The card identifier in the URL | The create fields in the body |
| Syntax | `GET /cards/{id}` | `required` list of `name` and `fee` |
| When to use | Reading one card | Creating a card |
| Speed or memory | The route picks from the path | The body is parsed |
| Common pitfall | Making `name` a required query | Sticking required fields onto the path |

Choose the path `id` to read one card, and keep the create fields required on the POST body, because the id names the card and the body is the data the client sends.

This page does not start a server, because springdoc is not in the course pom. Add the dependency above in your own project and the same controller serves `/v3/api-docs` and `/swagger-ui.html`.

## Example

Guess which fields `GET /cards/c1` returns, before you read the result.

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

First POST `{"name":"Meera","fee":40}`. The server stores it as `c1`, answers 201, and sends `Location: /cards/c1`. Then `GET /cards/c1` returns the JSON below. `GET /cards/c9` returns 404 with an empty body, because `c9` was never created.

```output
{"id":"c1","name":"Meera","fee":40}
```

`@Operation` writes the summary. Two `@ApiResponse` lines write `200` and `404`, and the code really does both: a found id returns the card, an unknown id returns `ResponseEntity.notFound()`. Create stores the card, assigns the id, and returns 201 with the `Location` header. `@Valid` makes a blank name or a non-positive fee a real 400, which is also documented. `name` is not required on a query.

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
          headers:
            Location:
              description: URL of the new card
              schema:
                type: string
        "400":
          description: Blank name or fee is not positive
```

On `get`, `id` is required in the path. On `post`, the body is required, and inside it `name` and `fee` are required. No query on `GET /cards` appears in this file. `200` is the card, `404` is a missing id, `201` is the create with its `Location` header, and `400` is the invalid body. Every code in this file is a code the method can really return.

Try it yourself. The client sends `GET /cards?name=Meera` and `name` is a required query. Why does this chapter's contract not accept that call?

:::answer
In this contract the card's identifier is the path `id`. `GET /cards/{id}` cannot be built without the id. `name` is a required field of the create body, not of the read query. `GET /cards?name=Meera` matches no get path in this yaml. To read, the client calls `GET /cards/c1`.
:::

## Common mistakes

- Making `name` a required query on `GET /cards`. The identifier is the path `id`.
- Sticking create `name` and `fee` onto the path. Those are required fields of the POST body.
- Dropping `404` from `@ApiResponse`, or documenting 404 while returning the same card for every id. The lookup must be real, or the document lies.
- Changing the annotation and leaving the yaml old. Both are the contract, and drift gives the client the wrong URL.
- Treating the Swagger UI drawing as proof of the running method. The drawing shows the document.
- Thinking `@ApiResponse` or `@Schema` rejects bad input. Only `@Valid` with jakarta validation annotations enforces; the rest only documents.

## Summary

- **Path id.** `GET /cards/{id}` names the card by id, and `name` is not a required query.
- **POST body.** `name` and `fee` are on the create required list, not on the path.
- **Annotations and yaml.** `@Operation` writes the summary, `@ApiResponse` writes `200` and `404`, and the OpenAPI `3.0.3` yaml writes those paths, the path parameter, and the required body fields. Both keep the same facts, or the client builds the wrong URL.
- **Real codes.** Create is 201 with `Location`, unknown id is a real 404, blank name is 400 from `@Valid`. Documenting never enforces.
- **springdoc.** Boot 4.2 uses `springdoc-openapi-starter-webmvc-ui` 3.2.1 (Boot 3.x: same artifact, 2.x). Docs at `/v3/api-docs`, page at `/swagger-ui.html`.

The next chapter is API versioning, where v1 returns only the fee and v2 returns the fee with the tax.

## Practice

1. On a fresh server you POST `{"name":"Asha","fee":30}` twice. What are the two `Location` headers, and what does `GET /cards/c7` return?

:::answer
`Location: /cards/c1`, then `Location: /cards/c2`, both with status 201. The counter gives each card a new id and the map stores both. `c7` was never created, so the lookup misses and `GET /cards/c7` returns a real 404 with an empty body.
:::

2. A client POSTs `{"name":"","fee":30}`. The document says `name` is required. Which annotation actually rejects this request, and with what status?

:::answer
`@NotBlank` on `CardRequest`, switched on by `@Valid`, rejects it with 400. `@ApiResponse` and the YAML only document that 400; they cannot stop the request. Delete `@Valid` and the same blank name would be stored while the document still claimed "required".
:::

## Interview Q&A

:::qa
What is OpenAPI, and what does springdoc do?
---
OpenAPI is the machine-readable contract: paths, methods, fields, and status codes. springdoc-openapi reads your controller annotations at runtime and serves that contract at `/v3/api-docs`, with Swagger UI at `/swagger-ui.html`.
:::

:::qa
Which springdoc version for Boot 4 and for Boot 3?
---
The artifact is `springdoc-openapi-starter-webmvc-ui` in both. Boot 4.2 uses the 3.x line (3.2.1 here); Boot 3.x uses 2.x, and you write the version yourself because Boot does not manage it.
:::

:::qa
What is the difference between documenting and enforcing?
---
`@Operation` and `@ApiResponse` only write the document; they reject nothing. `@Valid` with `@NotBlank` and `@Positive` enforces, answering 400 for a blank name or a zero fee.
:::

:::qa
Why does create return 201 with a Location header?
---
201 means a new resource was created, and `Location: /cards/c1` tells the client where to GET it. `ResponseEntity.created(URI.create("/cards/" + id))` sets both, and the document lists the same 201.
:::

:::qa
Why must the documented 404 be real in code?
---
If every id returns the same card, the contract lies and clients cannot trust a missing-id check. Here the map lookup decides: found is 200, unknown id is a real 404, exactly as documented.
:::
