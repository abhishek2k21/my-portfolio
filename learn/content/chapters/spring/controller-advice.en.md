---
title: Controller advice
slug: controller-advice
section: spring
description: "@RestControllerAdvice turns a blank name into 400 and {\"error\":\"name\"}, and a missing card into 404 and {\"error\":\"missing\"}. No timestamp."
tags: [controller-advice, exception, error]
template: concept
code: java
---

## Why it matters

Picture the help desk of a big office: every room's complaint goes to one desk, and that desk gives one consistent answer. Controller advice is that help desk for every controller's errors.

Returning status 400 without a stable response body forces every caller to parse Spring Boot's default error document, which includes a changing timestamp. A missing card thrown with no handler becomes a 500, but a validation failure is still 400 even without advice — advice only changes the shape of the body. Interviewers expect a single advice class that maps exceptions to a small, predictable JSON body. Where you'll see this in a real job: a blank name returns `{"error":"name"}` with status 400, and requesting missing card 2 returns `{"error":"missing"}` with status 404.

## Definition

Controller advice is a single class that handles errors across many controllers. You mark that bean with `@RestControllerAdvice`, and its `@ExceptionHandler` methods run whenever a controller throws an exception or validation fails. Each handler method returns the HTTP status and response body—here, an `Err` record with one `error` field and no timestamp.

Instead of every controller writing its own error handling, one class keeps the same response shape everywhere and preserves the `error` field name.

Tiny example: a blank name returns status 400 and `{"error":"name"}`.

## How it works

### Validation becomes a body you wrote

`AdviceCard` posts `{"name":"","fee":40}`, causing `@Valid` and `@NotBlank` to fail just as in the previous chapter. That failure raises a `MethodArgumentNotValidException`, which `CardAdvice` catches and maps to `ResponseEntity.badRequest().body(new Err("name"))`. Jackson serializes that record as `{"error":"name"}`, so the client receives status 400 and a fixed JSON body without Spring Boot's timestamp. While a handler could inspect the exception to read the exact failing field name, this sample always returns `"name"` because the name constraint is the only one that fails here.

`AdviceMiss` skips validation and instead throws a custom `MissingCard` `RuntimeException` when `GET /card/2` is called. `MissAdvice` catches `MissingCard` and returns status 404 with `Err("missing")`, producing `{"error":"missing"}`. Requesting id `1` would return `"Meera"` without throwing, whereas requesting id `2` triggers the exception.

Throwing an exception is safe here because controller advice catches it. The previous chapter warned against throwing for a missing id only because nothing was catching it yet. The advice class is the proper fix rather than letting an uncaught exception turn into a silent 500. A controller can still return `ResponseEntity` directly without throwing, while advice handles the failures shared across many controllers—such as bad input or a missing resource—in one central class rather than copying logic into every method.

### What advice does not do

Controller advice does not perform validation itself (`@Valid` still handles that), and it does not serialize the response (Jackson still does that). It only runs afterward when an error occurs and you want to shape the response. A plain exception with neither a matching handler nor `@ResponseStatus` still produces a 500, so while `MissingCard` has a handler, an unexpected `NullPointerException` does not and should never be used to represent a missing card.

Because the `Err` record has a single component, its JSON field order is fixed to that one `error` name, following the same rule from the Jackson chapter. Returning a plain string would also be stable, but using a record keeps the error response as a single-field JSON object. Callers that already parse JSON objects for cards can parse errors the exact same way by looking for `error` instead of a timestamp, path, or stack trace. Keep the handler simple: its only job is choosing the status (400 or 404) and the single word that names the problem.

### ProblemDetail: the Boot 3+ standard error shape (RFC 9457)

Your own `Err` record is small and clear, but Boot 3+ (course 4.2.0, interview baseline 3.x) also has a standard shape: `ProblemDetail`, based on RFC 9457. When a handler returns it, the body carries fixed fields such as `title`, `status`, and `detail`, which other programs can parse without guessing:

```java
@RestControllerAdvice
class CardAdvice {
    @ExceptionHandler(MissingCard.class)
    ProblemDetail missing(MissingCard ex) {
        ProblemDetail problem = ProblemDetail.forStatusAndDetail(
                HttpStatus.NOT_FOUND, "card not found");
        problem.setTitle("Missing card");
        return problem;
    }
}
```

The status is 404. The body depends on the version: on the course's Boot 4, when `type` is the default `about:blank`, that field is left out of the body entirely, so the body is `{"title":"Missing card","status":404,"detail":"card not found"}`. On the interview baseline, Boot 3, the same body included `type`: `{"type":"about:blank","title":"Missing card","status":404,"detail":"card not found"}`. If you set a custom `type` URI yourself, it shows on both versions. `ProblemDetail` is a good default for a new API because the shape is standard; this chapter's samples keep the `Err` record so you can see the handler's job clearly. Pick one shape and keep it across the whole API.

| | advice | ResponseEntity in the method | a raw throw |
| --- | --- | --- | --- |
| What it is | One class for shared failures | The method answers itself | An uncaught exception |
| Syntax | `@ExceptionHandler(MissingCard.class)` | `ResponseEntity.status(404)` | `throw new MissingCard()` with no advice |
| When to use | Blank name, missing card, many controllers | One method with a special status | Never for a client mistake |
| Performance or memory | One bean | No extra hop | A 500 and a stack |
| Common pitfall | Forgetting the handler, so it is still 500 | Copying the same if in every controller | Printing Boot's timestamp body |

Which one should you pick? Put shared failures in controller advice using a record without a timestamp, and keep a status that belongs to just one method as a `ResponseEntity` inside that method. Never throw an exception and hope for the best—the `@ExceptionHandler` is what turns it into a clean response.

## Example

A blank name, then a missing id. Guess the lines.

```java AdviceCard.java run
package dev.learn.library;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.RestControllerAdvice;

@SpringBootApplication
@RestController
public class AdviceCard {
    public static void main(String[] args) throws Exception {
        // validation becomes a body with no timestamp
        System.setProperty("server.port", "0");
        System.setProperty("spring.main.banner-mode", "off");
        System.setProperty("logging.level.root", "OFF");
        System.setProperty("spring.main.log-startup-info", "false");
        try (var ctx = SpringApplication.run(AdviceCard.class, args)) {
            String port = ctx.getEnvironment().getProperty("local.server.port");
            HttpRequest bad = HttpRequest.newBuilder(URI.create("http://127.0.0.1:" + port + "/card"))
                    .header("Content-Type", "application/json")
                    .POST(HttpRequest.BodyPublishers.ofString("{\"name\":\"\",\"fee\":40}"))
                    .build();
            HttpResponse<String> res = HttpClient.newHttpClient().send(bad, HttpResponse.BodyHandlers.ofString());
            System.out.println(res.statusCode());
            System.out.println(res.body());
        }
    }

    @PostMapping("/card")
    String card(@Valid @RequestBody Card card) {
        return card.name();
    }
}

record Card(@NotBlank String name, int fee) {}

@RestControllerAdvice
class CardAdvice {
    @ExceptionHandler(MethodArgumentNotValidException.class)
    ResponseEntity<Err> invalid(MethodArgumentNotValidException ex) {
        return ResponseEntity.badRequest().body(new Err("name"));
    }
}

record Err(String error) {}
```

**Expected output**

```output
400
{"error":"name"}
```

```java AdviceMiss.java run
package dev.learn.library;

import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.RestControllerAdvice;

@SpringBootApplication
@RestController
public class AdviceMiss {
    public static void main(String[] args) throws Exception {
        // a missing card is 404 with a fixed body
        System.setProperty("server.port", "0");
        System.setProperty("spring.main.banner-mode", "off");
        System.setProperty("logging.level.root", "OFF");
        System.setProperty("spring.main.log-startup-info", "false");
        try (var ctx = SpringApplication.run(AdviceMiss.class, args)) {
            String port = ctx.getEnvironment().getProperty("local.server.port");
            HttpResponse<String> res = HttpClient.newHttpClient().send(
                    HttpRequest.newBuilder(URI.create("http://127.0.0.1:" + port + "/card/2")).build(),
                    HttpResponse.BodyHandlers.ofString());
            System.out.println(res.statusCode());
            System.out.println(res.body());
        }
    }

    @GetMapping("/card/{id}")
    String card(@PathVariable("id") int id) {
        if (id != 1) {
            throw new MissingCard();
        }
        return "Meera";
    }
}

class MissingCard extends RuntimeException {}

@RestControllerAdvice
class MissAdvice {
    @ExceptionHandler(MissingCard.class)
    ResponseEntity<Err> missing(MissingCard ex) {
        return ResponseEntity.status(404).body(new Err("missing"));
    }
}

record Err(String error) {}
```

**Expected output**

```output
404
{"error":"missing"}
```

The blank name never reaches a stored card. Advice turns the validation exception into 400 and `{"error":"name"}`. The unknown id throws `MissingCard`. Advice turns that into 404 and `{"error":"missing"}`. Neither body has a time. Delete the advice class and the two calls do not break the same way: the blank name is still 400 (validation returns 400 even without advice; only the body becomes Boot's default document), while the missing-card throw with no handler becomes 500. The handler decides the body's shape and the throw's status.

Try it yourself. New input: `{"name":" ","fee":60}` is posted (the name is a single space). What are the status and the body?

:::answer
Status 400 and body {"error":"name"}. `@NotBlank` rejects a space-only name too, so `CardAdvice` runs the same handler. The word name is what the handler writes; it is not a timestamp.
:::

## Common mistakes

- Throwing `MissingCard` with no `@ExceptionHandler`. The client sees 500.
- Returning Boot's default error body from the handler. You just put the timestamp back.
- Forgetting `@RestControllerAdvice`, so the handler is an ordinary unused method.
- Handling `Exception` and hiding every bug as `{"error":"name"}`.
- Looking for `type:"about:blank"` in a Boot 4 `ProblemDetail` body. That shape is Boot 3's; on Boot 4 the `type` field is omitted when it is the default `about:blank`. Keep stack traces out of the JSON too; the record has one field.
- Assuming deleting the advice makes validation a 500 too. Without advice a blank name is still 400; only the body becomes Boot's default.

## Summary

- **Blank/Missing.** Advice answers a blank name with 400 and `{"error":"name"}`; `MissingCard` becomes 404 and `{"error":"missing"}`.
- **Record.** `Err` has one component. No clock.
- **Fix.** The handler stops a throw from becoming 500 and gives the validation body its shape; without advice validation is still 400, not 500.
- **ProblemDetail.** The Boot 3+ standard error shape (RFC 9457); a good default for a new API. On Boot 4 the `type` field is omitted for the default `about:blank`; on Boot 3 it appeared as `"type":"about:blank"`.
- **Scope.** Advice is for failures many methods share. One-off statuses can stay in the method.

Next, in ch16, a small library API stores Meera in memory and reads her back.

## Practice

1. New input: a blank name `{"name":"","fee":60}` is posted and the advice class has been deleted. Is the status 400 or 500?

:::answer
400. Validation returns 400 even without advice; the advice only gave the body a shape like `{"error":"name"}`. Without it, the body is Boot's default error document.
:::

2. New input: `GET /card/9` throws `MissingCard` and the handler returns a `ProblemDetail`, with no custom `type` set. On the course's Boot 4, what are the status and body, and what was different on Boot 3?

:::answer
The status is 404. On Boot 4 the body is `{"title":"Missing card","status":404,"detail":"card not found"}`, because the `type` field is omitted for the default `about:blank`. On Boot 3 the same body was `{"type":"about:blank","title":"Missing card","status":404,"detail":"card not found"}`.
:::
## Interview Q&A

:::qa
What is @RestControllerAdvice?
---
It is one bean that handles exceptions from all controllers in one place, including the validation exception. Each handler decides the status and body, so the error shape stays the same across the API.
:::

:::qa
What happens to validation if you delete the advice?
---
A blank name is still 400, because validation returns 400 even without advice. Only the body changes: Boot's default error document replaces your `{"error":"name"}`.
:::

:::qa
What is ProblemDetail?
---
`ProblemDetail` is the Boot 3+ standard error shape, based on RFC 9457, with `title`, `status`, and `detail` fields. Remember one difference: Boot 3 also sent `"type":"about:blank"` by default, while Boot 4 omits the `type` field when it is `about:blank` (a custom `type` URI you set yourself shows on both). It is a good default for a new API because other programs can parse it without guessing.
:::

:::qa
When do you throw, and when do you return ResponseEntity?
---
Throw a small exception when many methods share one failure and advice handles it. Return `ResponseEntity` when one method's status is local and obvious.
:::

:::qa
Does advice replace @Valid?
---
No, `@Valid` and `@NotBlank` still decide that the name is invalid. Advice only writes the error answer afterwards; remove `@Valid` and the handler never runs.
:::
