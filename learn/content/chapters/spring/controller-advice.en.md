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

Returning status 400 without a stable response body forces every caller to parse Spring Boot's default error document, which includes a changing timestamp. A missing card that throws an unhandled exception turns into a 500 Internal Server Error. Interviewers expect a single advice class that maps exceptions to a small, predictable JSON body. Where you'll see this in a real job: a blank name returns `{"error":"name"}` with status 400, and requesting missing card 2 returns `{"error":"missing"}` with status 404.

## Definition

Think of `@RestControllerAdvice` like a mall's central customer-service desk: if any shop runs into a problem, the customer goes to one desk and gets the same clear slip back, instead of every shop inventing its own form.

Controller advice is a single class that handles errors across many controllers. You mark that bean with `@RestControllerAdvice`, and its `@ExceptionHandler` methods run whenever a controller throws an exception or validation fails. Each handler method returns the HTTP status and response body—here, an `Err` record with one `error` field and no timestamp.

Instead of every controller writing its own error handling, one class keeps the same response shape everywhere and preserves the `error` field name.

Tiny example: a blank name returns status 400 and `{"error":"name"}`.

## How it works

### Validation becomes a body you wrote

`AdviceCard` posts `{"name":"","fee":40}`, causing `@Valid` and `@NotBlank` to fail just as in the previous chapter. That failure raises a `MethodArgumentNotValidException`, which `CardAdvice` catches and maps to `ResponseEntity.badRequest().body(new Err("name"))`. Jackson serializes that record as `{"error":"name"}`, so the client receives status 400 and a fixed JSON body without Spring Boot's timestamp. While a handler could inspect the exception to read the exact failing field name, this sample always returns `"name"` because the name constraint is the only one that fails here.

`AdviceMiss` skips validation and instead throws a custom `MissingCard` `RuntimeException` when `GET /card/2` is called. `MissAdvice` catches `MissingCard` and returns status 404 with `Err("missing")`, producing `{"error":"missing"}`. Requesting id `1` would return `"Meera"` without throwing, whereas requesting id `2` triggers the exception.

Throwing an exception is safe here because controller advice catches it. The previous chapter warned against throwing for a missing id only because nothing was catching it yet. The advice class is the proper fix rather than letting an uncaught exception turn into a silent 500. A controller can still return `ResponseEntity` directly without throwing, while advice handles the failures shared across many controllers—such as bad input or a missing resource—in one central class rather than copying logic into every method.

### What advice does not do

Controller advice does not perform validation itself (`@Valid` still handles that), and it does not serialize the response (Jackson still does that). It only runs afterward when an error occurs and you want to shape the response. Any exception without a matching handler still produces a 500, so while `MissingCard` has a handler, an unexpected `NullPointerException` does not and should never be used to represent a missing card.

Because the `Err` record has a single component, its JSON field order is fixed to that one `error` name, following the same rule from the Jackson chapter. Returning a plain string would also be stable, but using a record keeps the error response as a single-field JSON object. Callers that already parse JSON objects for cards can parse errors the exact same way by looking for `error` instead of a timestamp, path, or stack trace. Keep the handler simple: its only job is choosing the status (400 or 404) and the single word that names the problem.

### ProblemDetail (RFC 9457) in Boot 3 and 4.2.0

In real production services on Spring Boot 3+ and 4.2.0, you don't even have to invent a custom `Err` record—Spring ships `org.springframework.http.ProblemDetail` (RFC 9457) out of the box (`type`, `title`, `status`, `detail`, `instance`):

```java
@RestControllerAdvice
class ProblemAdvice {
    @ExceptionHandler(MissingCard.class)
    ProblemDetail missing(MissingCard ex) {
        ProblemDetail pd = ProblemDetail.forStatusAndDetail(HttpStatus.NOT_FOUND, "Card not found");
        pd.setTitle("Missing Card");
        return pd;
    }
}
```

You can also set `spring.mvc.problemdetails.enabled=true` so Boot's built-in Spring MVC exceptions (including validation) automatically serialize as RFC 9457 `ProblemDetail`. In `pom.xml`, Boot 4.2.0 uses `spring-boot-starter-webmvc` (Boot 3 uses `spring-boot-starter-web`) alongside `spring-boot-starter-validation`:

```xml
<!-- Spring Boot 4.2.0 (Boot 3 uses spring-boot-starter-web) -->
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-webmvc</artifactId>
</dependency>
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-validation</artifactId>
</dependency>
```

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

The blank name never reaches a stored card. Advice turns the validation exception into `400` and `{"error":"name"}`. The unknown id throws `MissingCard`. Advice turns that into `404` and `{"error":"missing"}`. Neither body has a time. Delete the advice class and `AdviceCard` still returns `400` (with Boot's default timestamped error body, just as the validation chapter proved), whereas `AdviceMiss` becomes `500` because `MissingCard` is an unhandled runtime exception. The handler is what turns `MissingCard` into `404` and replaces Boot's default `400` body with `{"error":"name"}`.

Try it yourself. What body does the blank name produce?

:::answer
{"error":"name"} with status 400. CardAdvice handles MethodArgumentNotValidException. The word name is what the handler writes. It is not a timestamp. The missing card is the other program, and its body is {"error":"missing"}.
:::

## Common mistakes

- Throwing `MissingCard` with no `@ExceptionHandler`. The client sees 500.
- Returning Boot's default error body from the handler. You just put the timestamp back.
- Forgetting `@RestControllerAdvice`, so the handler is an ordinary unused method.
- Handling `Exception` and hiding every bug as `{"error":"name"}`.
- A stack trace in the JSON. The record has one field.
- `@PathVariable` without `"id"` on the miss, which is 500 before your exception runs.

## Summary

- **Blank.** Advice shapes `MethodArgumentNotValidException` into `400` and `{"error":"name"}` (without advice, validation still returns `400` with Boot's default body).
- **Missing.** `MissingCard` becomes `404` and `{"error":"missing"}` instead of an unhandled `500`.
- **Record & RFC 9457.** Use a small `Err` record or Spring Boot 3+ / 4.2.0's built-in `ProblemDetail` (RFC 9457) with no random timestamp.
- **Fix.** `@ExceptionHandler` stops an unhandled throw from becoming `500` and standardizes `400` bodies.
- **Scope.** Advice is for failures many methods share. One-off statuses can stay in the method.

Next, a small library API stores Meera in memory and reads her back.

## Practice

1. `AdviceCard` receives `{"name":"   ","fee":50}`. What is printed, and what status would it return if `CardAdvice` were deleted?

:::answer
`400`, then `{"error":"name"}`. `@Valid` and `@NotBlank` reject `"   "` and raise `MethodArgumentNotValidException`, which `CardAdvice` maps to `Err("name")`. If `CardAdvice` were deleted, Boot would still return `400` (not `500`), but with Boot's default timestamped error JSON instead of `{"error":"name"}`.
:::

2. `AdviceMiss` receives `GET /card/9`. What is printed, and what status would it return if `MissAdvice` were deleted?

:::answer
`404`, then `{"error":"missing"}`. The controller throws `MissingCard` because `9 != 1`, and `MissAdvice` maps it to `404` with `Err("missing")`. If `MissAdvice` were deleted, `MissingCard` would be unhandled and the status would become `500`.
:::

## Interview Q&A

:::qa
What is @RestControllerAdvice?
---
A bean that handles exceptions thrown from controllers, including the validation exception. AdviceCard turns a blank name into 400 and {"error":"name"}. AdviceMiss turns MissingCard into 404 and {"error":"missing"}. One class serves every controller in the application. You do not copy the same catch into each method. The body is a record you wrote, so it has no timestamp.
:::

:::qa
Why not let Boot write the error?
---
Boot's document includes a timestamp and a path. A test that expects the whole text fails on the next run. Callers also see a stack-shaped payload they should not parse. Err has one field, error. The status still says 400 or 404. The body says which problem, in a word you chose. That is the contract.
:::

:::qa
When do you throw, and when do you return ResponseEntity?
---
Throw a small type like MissingCard when many methods share the failure and advice already handles it. Return ResponseEntity when one method has a status that is local and obvious. The previous chapter returned 404 directly. This chapter throws so you can see the handler. Both are valid. An unhandled throw is not. It is 500.
:::

:::qa
Does advice replace @Valid?
---
No. @Valid and @NotBlank still decide that a blank name is invalid. Advice only writes the MethodArgumentNotValidException as the body you chose. Remove @Valid and the handler does not run, because the exception is not raised. The method would see the blank name. Keep both. Validation checks the fields. Advice handles the error.
:::

:::qa
What belongs in the error record, and when should you use ProblemDetail?
---
Keep custom error payloads minimal and deterministic (such as `Err("name")` or `Err("missing")`, with no timestamp or stack trace). In Spring Boot 3 and 4.2.0, prefer `ProblemDetail` (RFC 9457) or `spring.mvc.problemdetails.enabled=true` for a standard `title`, `status`, `detail`, and `instance` contract across services.
:::

### Say this in the interview:
- "`@RestControllerAdvice` centralizes `@ExceptionHandler` methods so controllers don't duplicate try/catch blocks."
- "Without advice, `@Valid` failures still return `400` (Boot's default error body), while an unhandled custom exception like `MissingCard` becomes `500`."
- "In Spring Boot 3 and 4.2.0, `ProblemDetail` (RFC 9457) gives a standard error response format without inventing ad-hoc error fields."
