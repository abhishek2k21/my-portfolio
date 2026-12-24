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

OpenAPI is a machine-readable document—called an OpenAPI contract—that describes your API's paths, HTTP methods, and fields. Annotations like `@Operation` and `@ApiResponse` record those same facts directly above your controller method, while a small YAML file writes the contract in OpenAPI `3.0.3` format so tools like Swagger UI can render it on a page.

A small example: on `GET /cards/{id}`, the path variable `id` identifies the card, while in `POST /cards`, `name` and `fee` are required inside the request body.

## How it works

### The path id names the card

`@GetMapping("/cards/{id}")` binds GET requests to that path, where `{id}` is a required path parameter because the URL cannot be formed without it. The method returns a `Card` such as id `c1`, name `Meera`, and fee `40`. Above the method, `@Operation(summary = "Read one card")` sets the short summary, `@ApiResponse(responseCode = "200", description = "The card")` documents the success response, and a second `@ApiResponse` documents `404` because a missing card is also a valid outcome.

Do not make `name` a required query parameter on `GET /cards`. Here, the path `id` is the card's address; a query like `?name=` can work as a filter later, but it is not an identifier. Making a query parameter required forces callers to send `name` even when they already know the card id, and it turns an empty search into a 400 error. Keep the identifier in the URL path since this GET endpoint asks for one specific card, not a filtered list.

`@PathVariable String id` pulls that segment out of the URL and passes it into the method. The `c1` id does not arrive in a request body because a body is used when the client sends new data. That is why reading and creating are separate methods rather than combining them into `GET /cards` with a required `name`.

### Required fields live on the POST body

`@PostMapping("/cards")` creates a new card using `@RequestBody CardRequest`, which expects `name` and `fee`. Both fields are required because a card without a name or fee is incomplete. You should not put them in the URL path either, because the server generates the id (`c1` in this sample) when the card is created rather than receiving it from the client.

The YAML file describes those exact same two endpoints under `openapi: "3.0.3"`. Under `"/cards/{id}"`, the `get` operation defines parameter `id` with `in: path` and `required: true`. Under `/cards`, the `post` operation marks `requestBody` as `required: true` and lists `name` and `fee` in the schema's `required` array, with no `name` query parameter anywhere in the file. A machine can read this YAML to generate forms or clients, while a developer can read its summaries—and both should match the Java code.

Swagger UI renders either this YAML file or the spec generated from your annotations onto a web page. Keep in mind that the UI is only a view of the spec, not proof of how the running method behaves: if you change an annotation and leave a static YAML file outdated, the page will lie. Both must stay in sync, including status codes like `200` for a found card, `404` for a missing id, and `201` for creation—status codes are part of the contract, not just the Java return type.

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

The JSON below is a sample of the body of `GET /cards/c1`.

```output
{"id":"c1","name":"Meera","fee":40}
```

`@Operation` writes the summary. Two `@ApiResponse` lines write `200` and `404`. The path variable `id` is the identifier. The returned `Card` is the body. `name` is not required on a query. Create is a separate method. It takes `name` and `fee` from `CardRequest`, and the server assigns the id `c1`.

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
```

On `get`, `id` is required in the path. On `post`, the body is required, and inside it `name` and `fee` are required. No query on `GET /cards` appears in this file. `200` is the card, `404` is a missing id, and `201` is the create.

Try it yourself. The client sends `GET /cards?name=Meera` and `name` is a required query. Why does this chapter's contract not accept that call?

:::answer
In this contract the card's identifier is the path `id`. `GET /cards/{id}` cannot be built without the id. `name` is a required field of the create body, not of the read query. `GET /cards?name=Meera` matches no get path in this yaml. To read, the client calls `GET /cards/c1`.
:::

## Common mistakes

- Making `name` a required query on `GET /cards`. The identifier is the path `id`.
- Sticking create `name` and `fee` onto the path. Those are required fields of the POST body.
- Dropping `404` from `@ApiResponse`. A missing id is part of the document too.
- Changing the annotation and leaving the yaml old. Both are the contract, and drift gives the client the wrong URL.
- Treating the Swagger UI drawing as proof of the running method. The drawing shows the document.

## Summary

- **Path id.** `GET /cards/{id}` names the card by id, and `name` is not a required query.
- **Annotations.** `@Operation` writes the summary, and `@ApiResponse` writes `200` and `404`.
- **POST body.** `name` and `fee` are on the create required list, not on the path.
- **Yaml.** OpenAPI `3.0.3` writes those paths, the path parameter, and the required body fields.
- **Together.** The annotation and the yaml keep the same facts, or the client builds the wrong URL.

The next chapter is API versioning, where v1 returns only the fee and v2 returns the fee with the tax.

## Practice

1. On `GET /cards/c1`, which field is the identifier, and where is `name` required?

:::answer
The identifier is the path `id`, here `c1`. `name` is not required on the GET query. `name` and `fee` are required in the body of `POST /cards`. GET returns all three fields of the card, because the card has been found. Create does not ask the client for an id.
:::

2. Why is `id` marked `in: path` and `required: true` in the yaml?

:::answer
`/cards/{id}` is not a URL without the id, so the parameter is required and its place is the path. A query would let the URL exist without the id, and the contract would be weaker. `404` is for the id that has no card. The create required list is separate, `name` and `fee`, inside the body.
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
`GET /cards/{id}` does not always return a card. When no row has that id, the answer is `404`, with a description of the missing card. `@ApiResponse` writes that status on the method, and the yaml `responses` hold the same `404`. If you write only `200`, the client treats a missing id as a bug. Both answers belong to the contract.
:::
