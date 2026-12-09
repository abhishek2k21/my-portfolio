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

Status 400 without a stable body forces every caller to parse Boot's error document, and that document includes a clock. A missing card that throws becomes 500. Interviewers want one advice class that maps exceptions to a small JSON body. Where you'll see this in a real job: a blank name answers `{"error":"name"}` with 400, and card 2 answers `{"error":"missing"}` with 404.

## Definition

Controller advice is one class that handles errors for many controllers. `@RestControllerAdvice` marks that bean. Its `@ExceptionHandler` methods run when a controller throws, or when validation fails. The method returns the status and the body. The body here is a record `Err` with one field, `error`. No time is stored.

Each controller does not write its own sentence. One class keeps the same shape. The field name stays `error`.

Tiny example: a blank name prints 400 and `{"error":"name"}`.

## How it works

### Validation becomes a body you wrote

`AdviceCard` posts `{"name":"","fee":40}`. `@Valid` and `@NotBlank` fail, as in the last chapter. That failure is a `MethodArgumentNotValidException`. `CardAdvice` handles it and returns `ResponseEntity.badRequest().body(new Err("name"))`. Jackson writes `{"error":"name"}`. The lines are 400 and that JSON. The field name is fixed in the handler. It does not copy Boot's timestamp. The handler could read the field from the exception. This sample always says name, because the only constraint that fails in the program is the name.

`AdviceMiss` does not use validation. GET `/card/2` throws `MissingCard`, a small `RuntimeException`. `MissAdvice` handles that type and returns 404 with `Err("missing")`. The lines are 404 and `{"error":"missing"}`. Id 1 would return the string Meera and would not throw. The client asks for 2.

Throwing is now safe because advice catches it. The previous chapter said not to throw for a missing id, because nothing was catching it. The fix is the advice class, not a silent 500. A controller can still return `ResponseEntity` without throwing. Advice is for the cases many controllers share: bad input, and a missing card. One class. Not a copy in every method.

### What advice does not do

It does not validate. `@Valid` still does that. It does not build the card. Jackson does. It runs after those, when the outcome is a failure you want to phrase. An exception with no handler is still 500. `MissingCard` has a handler. A random `NullPointerException` does not. Do not use it as a missing card.

The record `Err` has one component. JSON field order is that one name. Same rule as the Jackson chapter. A handler that returns a string instead of `Err` is also stable. The record is used so the body stays a JSON object with one field. Callers that already parse cards can parse this object the same way. They look for `error`. They do not look for a timestamp, a path, or a stack line. Keep the handler plain. The decision was the status, 400 or 404, and the single word that names the problem.

| | advice | ResponseEntity in the method | a raw throw |
| --- | --- | --- | --- |
| What it is | One class for shared failures | The method answers itself | An uncaught exception |
| Syntax | `@ExceptionHandler(MissingCard.class)` | `ResponseEntity.status(404)` | `throw new MissingCard()` with no advice |
| When to use | Blank name, missing card, many controllers | One method with a special status | Never for a client mistake |
| Performance or memory | One bean | No extra hop | A 500 and a stack |
| Common pitfall | Forgetting the handler, so it is still 500 | Copying the same if in every controller | Printing Boot's timestamp body |

Which one should you pick? Put shared failures in advice, with a record that has no clock. A status that belongs to one method can stay as `ResponseEntity` in that method. Do not throw and hope. The handler is the fix, and these programs print it.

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

The blank name never reaches a stored card. Advice turns the validation exception into 400 and `{"error":"name"}`. The unknown id throws `MissingCard`. Advice turns that into 404 and `{"error":"missing"}`. Neither body has a time. Delete the advice class and both calls become 500 with Boot's document. The handler is the fix.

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

- **Blank.** Advice answers 400 and `{"error":"name"}`.
- **Missing.** `MissingCard` becomes 404 and `{"error":"missing"}`.
- **Record.** `Err` has one component. No clock.
- **Fix.** The handler is what stops a throw from becoming 500.
- **Scope.** Advice is for failures many methods share. One-off statuses can stay in the method.

Next, a small library API stores Meera in memory and reads her back.

## Practice

1. `AdviceCard` posts a blank name. What is printed?

:::answer
400, then {"error":"name"}. @Valid and @NotBlank raise MethodArgumentNotValidException. CardAdvice returns badRequest with Err("name"). Jackson writes that record. The default Boot error document, which has a timestamp, is not the body.
:::

2. `AdviceMiss` GETs `/card/2`. What is printed?

:::answer
404, then {"error":"missing"}. The method throws MissingCard because the id is not 1. MissAdvice handles that type and returns status 404 with Err("missing"). Without the handler the status would be 500.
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
What belongs in the error record?
---
A stable word: name, or missing. Not the clock, not the stack, not the SQL. Err(String error) is enough for these two failures. Jackson writes {"error":"name"} or {"error":"missing"} because that is the only component. If you add a time field, the sample stops being repeatable. Leave it off.
:::
