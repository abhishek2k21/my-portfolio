---
title: Validation
slug: validation
section: spring
description: "@Valid and @NotBlank reject a blank name before the method runs. The status is 400. A real name is 200. The error body is the next chapter."
tags: [validation, notblank, valid]
template: concept
code: java
---

## Why it matters

A card with an empty name should not be saved. If the method runs anyway, the store keeps a blank, and the bug shows up later. Interviewers want `@Valid`, `@NotBlank`, and status 400. Where you'll see this in a real job: a blank name is rejected with 400, and Meera with fee 40 is accepted with 200, before any custom error text.

## Definition

Validation checks fields before the method runs. `@NotBlank` means the string is not null and not only spaces. `@Valid` on the argument tells Boot to run those checks. Failure is status 400. Success is your method, and the status is 200.

The check is not inside the method. The object already exists. Then the rule runs. If the rule fails, the method is not called.

Tiny example: JSON `{"name":"","fee":40}` is 400. `{"name":"Meera","fee":40}` is 200.

## How it works

### The check is outside the method

`Card` is a record. `@NotBlank` sits on `name`. `fee` is an int with no rule in this sample. `@PostMapping` takes `@Valid @RequestBody Card`. `@RequestBody` is Jackson, from the last chapter. `@Valid` is the new part. Boot builds the record, then runs the blank check. If the name is `""`, `card()` does not run. The status is 400. `ValidCard` prints that status, then posts Meera and prints 200. It does not print the error body. Boot's default body includes a timestamp, so a test cannot lock the text. The next chapter replaces that body. This chapter only locks the status.

`GoodCard` posts only the valid JSON and prints the status and the name. The method returns `card.name()`, which is Meera. The lines are 200 and Meera. That is the path the check lets through.

A missing `@Valid` is the mistake. The annotation on the record does nothing until something asks for it. Without `@Valid`, a blank name enters the method and can be stored. The fix is the parameter you see: `@Valid @RequestBody`. Both programs have it.

`@Min` on a number is the same idea for a fee that must be at least 1. The sample does not send a zero fee, so the output does not depend on it. The name is the check that runs.

### What you do not print

The default 400 body looks like a JSON error with a time. Do not assert it. Do not log it into the sample output. Status 400 is the contract of this chapter. The words `{"error":"name"}` belong to the advice chapter. Showing them here would use `@RestControllerAdvice` before that lesson.

The content type is `application/json` because the body is a record. The path is `/card`. Port 0 is set, logs are off, same as the REST chapters.

| | @NotBlank | @Min | no @Valid |
| --- | --- | --- | --- |
| What it is | The string must have a non-space character | The number must be at least the value | The annotations never run |
| Syntax | `@NotBlank String name` | `@Min(1) int fee` | a bare `@RequestBody Card` |
| When to use | A student name | A fee that cannot be zero | Never, if the record has checks |
| Performance or memory | One check before the method | One check before the method | The method runs on bad input |
| Common pitfall | Forgetting @Valid | A fee of 0 that you meant to reject | Storing a blank name |

Which one should you pick? Put `@NotBlank` on the name, put `@Valid` on the argument, and read the status. Leave the error sentence to the advice chapter. Do not write the blank check again with `if` inside the method. Do not forget the annotation. One place.

## Example

A blank name, then a real one. Guess the statuses. The second program prints the name too.

```java ValidCard.java run
package dev.learn.library;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

@SpringBootApplication
@RestController
public class ValidCard {
    public static void main(String[] args) throws Exception {
        // blank name is 400, Meera is 200, bodies of the error are not printed
        System.setProperty("server.port", "0");
        System.setProperty("spring.main.banner-mode", "off");
        System.setProperty("logging.level.root", "OFF");
        System.setProperty("spring.main.log-startup-info", "false");
        try (var ctx = SpringApplication.run(ValidCard.class, args)) {
            String port = ctx.getEnvironment().getProperty("local.server.port");
            HttpClient client = HttpClient.newHttpClient();
            HttpRequest bad = HttpRequest.newBuilder(URI.create("http://127.0.0.1:" + port + "/card"))
                    .header("Content-Type", "application/json")
                    .POST(HttpRequest.BodyPublishers.ofString("{\"name\":\"\",\"fee\":40}"))
                    .build();
            HttpRequest ok = HttpRequest.newBuilder(URI.create("http://127.0.0.1:" + port + "/card"))
                    .header("Content-Type", "application/json")
                    .POST(HttpRequest.BodyPublishers.ofString("{\"name\":\"Meera\",\"fee\":40}"))
                    .build();
            System.out.println(client.send(bad, HttpResponse.BodyHandlers.ofString()).statusCode());
            System.out.println(client.send(ok, HttpResponse.BodyHandlers.ofString()).statusCode());
        }
    }

    @PostMapping("/card")
    String card(@Valid @RequestBody Card card) {
        return card.name();
    }
}

record Card(@NotBlank String name, int fee) {}
```

**Expected output**

```output
400
200
```

```java GoodCard.java run
package dev.learn.library;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

@SpringBootApplication
@RestController
public class GoodCard {
    public static void main(String[] args) throws Exception {
        // the check lets Meera through
        System.setProperty("server.port", "0");
        System.setProperty("spring.main.banner-mode", "off");
        System.setProperty("logging.level.root", "OFF");
        System.setProperty("spring.main.log-startup-info", "false");
        try (var ctx = SpringApplication.run(GoodCard.class, args)) {
            String port = ctx.getEnvironment().getProperty("local.server.port");
            HttpRequest ok = HttpRequest.newBuilder(URI.create("http://127.0.0.1:" + port + "/card"))
                    .header("Content-Type", "application/json")
                    .POST(HttpRequest.BodyPublishers.ofString("{\"name\":\"Meera\",\"fee\":40}"))
                    .build();
            HttpResponse<String> res = HttpClient.newHttpClient().send(ok, HttpResponse.BodyHandlers.ofString());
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
```

**Expected output**

```output
200
Meera
```

The blank name never becomes a stored card. The method is not called. Status 400 is Boot's answer. Meera passes. The method returns the name. The status is 200. `GoodCard` prints that name so you can see the method did run. Neither program prints Boot's error document.

Try it yourself. What status does `{"name":"","fee":40}` get?

:::answer
400. @NotBlank fails on the empty string. @Valid makes the check run. The method card() does not run. The sample prints the status and not the error body, because that body includes a timestamp.
:::

## Common mistakes

- `@NotBlank` without `@Valid`. The blank name walks into the method.
- Printing the default 400 JSON. It has a timestamp.
- Checking the name with `if` and also forgetting the annotation, so two rules drift.
- A space-only name. `@NotBlank` rejects that too. The sample uses `""`.
- Forgetting `Content-Type: application/json`, so the body is not a `Card` and the failure is not the blank check.
- Treating 400 as 500. Validation is the caller's mistake, not a broken server.

## Summary

- **Check.** `@NotBlank` on the name, `@Valid` on the argument.
- **Blank.** `{"name":"","fee":40}` is status 400. The method does not run.
- **Good.** Meera is status 200 and the body is Meera.
- **Body.** The default error document is not printed. It contains a timestamp.
- **One place.** The annotation is the rule. Do not keep a second copy in the method.

Next, advice turns that 400 into `{"error":"name"}` with no clock in the text.

## Practice

1. `ValidCard` posts a blank name, then Meera. What are the two lines?

:::answer
400, then 200. The blank name fails @NotBlank before card() runs. Meera passes and the method returns the name, which this program does not print. Only the statuses are printed, so a timestamp in the error document cannot break the sample.
:::

2. `GoodCard` posts Meera. What is printed?

:::answer
200, then Meera. The check passes. card() returns card.name(). The status is the normal 200. The JSON content type is set so Jackson builds the record before validation runs.
:::

## Interview Q&A

:::qa
What does @Valid do?
---
It asks Boot to run the constraint annotations on the object after Jackson builds it and before your method. ValidCard posts {"name":"","fee":40} and prints 400 because @NotBlank fails. The method is not entered. A second post of Meera prints 200. Without @Valid, @NotBlank sits on the record and does nothing. The blank name would be returned or stored.
:::

:::qa
Why not print the 400 body?
---
Boot's default error JSON includes a timestamp. A sample that expects the whole document fails tomorrow. This chapter's contract is the status: 400 for a blank name, 200 for Meera. The next chapter writes a body you control, {"error":"name"}, with no clock. Until that advice exists, print the number only.
:::

:::qa
Where do the annotations sit?
---
@NotBlank is on the record component name. @Valid is on the controller argument, next to @RequestBody. Jackson still needs Content-Type application/json. Validation does not parse JSON. It checks the object Jackson already built. @Min(1) on a fee is the same pattern for a number. The sample's failing case is the name, the field this card cannot leave empty.
:::

:::qa
Is a blank name a 500?
---
No. 500 means the server threw something you did not handle as a client error. Validation is 400. The caller sent a name that is empty. GoodCard shows the happy path is still 200 and Meera. If you throw inside the method for a blank name, you have replaced a 400 with a 500. Leave the check on the annotation.
:::

:::qa
What does @NotBlank reject besides empty quotes?
---
Null and a string of spaces. A name of three spaces is blank. The sample uses the empty string because that is the JSON a form sends when the line is left empty. The method does not trim or substitute guest. A rejected name is not stored. The fix is a real name, which GoodCard sends.
:::
