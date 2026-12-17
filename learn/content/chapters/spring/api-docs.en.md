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

Another team cannot call your method cleanly until the path, the status, and the required field live in one contract. A person reads a README paragraph, and the word required can fall out of it. An interviewer treats the annotation and the yaml as two shapes of one contract. Where you'll see this in a real job, `GET /cards/{id}` returns a card, and `name` is not required on a query. Required `name` and `fee` live on the POST body.

## Definition

OpenAPI is a document a machine can read. In English it is called an OpenAPI contract. It writes the path, the HTTP method, and the fields. `@Operation` and `@ApiResponse` write those same facts above the method. A small yaml file writes that contract again in OpenAPI `3.0.3`. Swagger UI draws that document on a page.

A small example: on `GET /cards/{id}` the path `id` is the card's identifier. In the body of `POST /cards`, `name` and `fee` are required.

## How it works

### The path id names the card

`@GetMapping("/cards/{id}")` binds GET to that path. `{id}` is a path parameter. The URL cannot be built without the id, so that parameter is required. The method returns a `Card`, such as id `c1`, name `Meera`, and fee `40`. `@Operation(summary = "Read one card")` writes the short name of that method. `@ApiResponse(responseCode = "200", description = "The card")` writes the successful answer. A second `@ApiResponse` writes `404`, because a missing card for that id is a real answer too.

Do not make `name` a required query on `GET /cards`. In this chapter the address for a read is the path `id`. A query `?name=` can be a filter, but it is not the identifier. A required query turns an empty list into a 400 as well, and the caller must send `name` even when the card id is already known. The identifier stays in the path of the URL. A filter is a later decision. Here GET asks for one card, not a list.

`@PathVariable String id` brings that piece of the URL into the method. `c1` does not arrive in the body. A body arrives when the client sends new data. That is why read and create are different methods. Do not join them on one `GET /cards` with a required `name`.

### Required fields live on the POST body

`@PostMapping("/cards")` creates a card. `@RequestBody CardRequest` takes `name` and `fee`. Those fields are required, because a row without a name or without a fee is incomplete. Sticking them on the path is wrong, because the server can assign the id at create time. The sample id `c1` is built inside the method. The client does not send it in the path.

The yaml writes those same two paths. `openapi: "3.0.3"` is the version. On `get` of `"/cards/{id}"` the parameter `id` has `in: path` and `required: true`. On `POST /cards` the `requestBody` has `required: true`, and the schema `required` list is `name` and `fee`. A query named `name` is not in this file. A machine can read the file and build a form. A person can read the summary. Both should match the method.

Swagger UI draws that yaml, or the file generated from the annotations, on a page. The drawing is not proof of the running method. Change the annotation and leave the yaml old, and the page will lie. That is why both keep the same facts. `200` is the card. `404` is a missing id. `201` is the create. The status code is part of the contract, not only the Java return type.

### The document and the method stay together

The contract locks three things. What the path is. Whether the method is GET or POST. Which field is required, and where it sits. A path parameter, a query, and a body are three places. In this API the required piece of a read is the path `id`. The required piece of a create is the body. The query is not required on this read.

If the yaml says `GET /cards` and the Java keeps `GET /cards/{id}`, the client builds the wrong URL. That drift is the most common bug. The annotation sits next to the method, so a changed signature is visible there. The yaml matters when another team does not open the Java source. Write both, and match them once.

The `Card` record holds `id`, `name`, and `fee`. GET returns all three, because the card has been found. POST asks only for `name` and `fee`, because the client does not have an `id` yet. The `201` response returns the new card, with the server's `id` attached. The required list belongs to the request. Not every response field goes into that list.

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
