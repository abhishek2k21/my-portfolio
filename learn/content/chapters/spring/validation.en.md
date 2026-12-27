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

A card with an empty name should not be saved—if the method runs anyway, the store keeps a blank entry and the bug surfaces later. Interviewers ask about `@Valid`, `@NotBlank`, and status `400`. Where you'll see this in a real job: a blank name is rejected with `400`, while `Meera` with fee `40` is accepted with `200`, even before you add any custom error message.

## Definition

Think of validation like an airport security gate: your boarding pass and ID are checked *before* you step onto the plane, so an invalid ticket never reaches the cabin crew.

Validation checks fields after Jackson builds the object and before your controller method runs: `@NotBlank` requires a string to be non-null and contain at least one non-space character, and `@Valid` on the parameter tells Boot to run those checks. If validation fails, Boot returns status `400` without calling your method; if it passes, your method runs and returns `200`.

Tiny example: JSON `{"name":"","fee":40}` gets status `400`, while `{"name":"Meera","fee":40}` gets status `200`.

## How it works

### The check is outside the method

`Card` is a record with `@NotBlank` on `name` (and no rule on `fee` in this sample). `@PostMapping` takes `@Valid @RequestBody Card`: Jackson parses the JSON into a `Card`, and then `@Valid` runs the blank check before entering `card()`. When the name is `""`, `card()` never runs and Boot replies with `400`. `ValidCard` prints that `400`, then posts `Meera` and prints `200`—omitting the error body because Boot's default error JSON includes a timestamp that cannot be locked in a test (the next chapter replaces that body).

`GoodCard` posts only the valid JSON and prints both the status and the returned name: `200` and `Meera`.

Forgetting `@Valid` is the classic mistake: constraint annotations on a record do nothing unless `@Valid` asks Boot to check them, so a bare `@RequestBody Card` lets a blank name walk straight into your method. Also remember the string distinction interviewers love: `@NotNull` allows `""`, `@NotEmpty` allows `"   "` (spaces only), whereas `@NotBlank` rejects `null`, `""`, and whitespace-only strings. `@Min(1)` on a numeric field works the exact same way when a fee must be at least 1 (not needed here since the sample sends `40`).

### What you do not print

Boot's default `400` body is a JSON error object containing a timestamp, so do not assert it or print it in your sample output. Status `400` is the contract for this chapter; custom error payloads like `{"error":"name"}` belong to the advice chapter (`@RestControllerAdvice`), which comes next.

The request uses `Content-Type: application/json` because the body is a record on `/card`, with port `0` and logging off just like the previous REST chapters.

To enable Bean Validation in Spring Boot 4.2.0 (and Boot 3), add `spring-boot-starter-validation` to `pom.xml`—both use `jakarta.validation.*`:

```xml
<!-- Spring Boot 4.2.0 (same coordinate in Boot 3; uses jakarta.validation.*) -->
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-validation</artifactId>
</dependency>
```

### Cascade validation on nested DTOs and lists

`@Valid` only checks top-level fields unless you also place `@Valid` on nested objects or list elements. Without `@Valid` on `address` or `List<@Valid Card>`, a blank `city` or blank card `name` inside the nested structure slips straight through:

```java
record Address(@NotBlank String city) {}
record Member(@NotBlank String name, @Valid Address address, List<@Valid Card> cards) {}
```

### Validation groups with @Validated

Sometimes the same DTO needs different rules for create vs update—for example, `id` must be null on create (`POST`) but non-null on update (`PUT`). Standard `@Valid` does not accept groups, so use Spring's `@Validated(OnCreate.class)` or `@Validated(OnUpdate.class)` on the controller parameter:

```java
interface OnCreate {}
interface OnUpdate {}

record CardForm(
        @Null(groups = OnCreate.class) @NotNull(groups = OnUpdate.class) Long id,
        @NotBlank(groups = {OnCreate.class, OnUpdate.class}) String name,
        @Min(value = 1, groups = {OnCreate.class, OnUpdate.class}) int fee) {}

// @PostMapping("/cards") String create(@Validated(OnCreate.class) @RequestBody CardForm form)
// @PutMapping("/cards")  String update(@Validated(OnUpdate.class) @RequestBody CardForm form)
```

| | @NotBlank | @Min | no @Valid |
| --- | --- | --- | --- |
| What it is | The string must have a non-space character | The number must be at least the value | The annotations never run |
| Syntax | `@NotBlank String name` | `@Min(1) int fee` | a bare `@RequestBody Card` |
| When to use | A student name | A fee that cannot be zero | Never, if the record has checks |
| Performance or memory | One check before the method | One check before the method | The method runs on bad input |
| Common pitfall | Forgetting @Valid | A fee of 0 that you meant to reject | Storing a blank name |

Which one should you pick? Put `@NotBlank` on `name`, put `@Valid` on the controller argument, and check the status code—leaving custom error JSON to the advice chapter instead of duplicating the blank check with an `if` inside your method.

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
- Placing a nested DTO or `List<Card>` without `@Valid` on the field or type argument, so inner constraints are skipped.
- Using `@Valid` when you need `OnCreate` / `OnUpdate` groups—use `@Validated(OnCreate.class)` instead.
- Printing the default 400 JSON. It has a timestamp.
- Checking the name with `if` and also forgetting the annotation, so two rules drift.
- Treating 400 as 500. Validation is the caller's mistake, not a broken server.

## Summary

- **Starter & gate.** Add `spring-boot-starter-validation` (`jakarta.validation.*` in Boot 3 and 4.2.0), put `@NotBlank` on `name`, and `@Valid` on the argument.
- **Blank vs valid.** `{"name":"","fee":40}` is status `400` without calling `card()`, while `Meera` is `200`.
- **Cascade `@Valid`.** Put `@Valid` on nested DTO fields and `List<@Valid Card>` so inner constraints also run.
- **Groups.** Use `@Validated(OnCreate.class)` / `@Validated(OnUpdate.class)` when create and update rules differ.
- **Body.** The default error document is not printed because it contains a timestamp; advice shapes it next.

Next, advice turns that 400 into `{"error":"name"}` with no clock in the text.

## Practice

1. A caller posts `{"name":"   ","fee":0}` to `/card` with `@NotBlank` on `name` and `@Valid` on `@RequestBody Card`. What status is returned, and does `card()` run?

:::answer
`400`. `@NotBlank` rejects whitespace-only strings (`"   "`) just like `""` and `null`, and `@Valid` runs the check before `card()` is entered. The method does not run.
:::

2. A `Member` record has `@Valid Address address`, where `Address` has `@NotBlank String city`. If a caller posts `{"name":"Kiran","address":{"city":""},"cards":[]}`, what happens—and what if `@Valid` were omitted from `address`?

:::answer
With `@Valid` on `address`, cascade validation checks `city`, fails on `""`, and returns `400`. If `@Valid` were omitted from `address`, Spring would validate only `Member.name` (`"Kiran"`) and skip `Address.city`, letting the blank city into the controller.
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
How do cascade validation and validation groups work?
---
Put `@Valid` on nested DTO fields and collection elements (`@Valid Address address`, `List<@Valid Card>`) so validation cascades into nested objects instead of stopping at the outer DTO. When create and update need different rules (such as `id` being `@Null` on create and `@NotNull` on update), use Spring's `@Validated(OnCreate.class)` or `@Validated(OnUpdate.class)` because standard `@Valid` does not accept group classes.
:::

### Say this in the interview:
- "Put `@Valid` on the `@RequestBody` parameter and on any nested DTO or `List<@Valid ...>` field—without cascade `@Valid`, nested constraints are silently skipped."
- "Use `@Validated(OnCreate.class)` and `@Validated(OnUpdate.class)` when the same DTO has different rules for `POST` vs `PUT`, because `@Valid` does not support validation groups."
- "Boot 3 and 4.2.0 use `jakarta.validation.*` via `spring-boot-starter-validation`, and a failed check returns `400 Bad Request` before the controller method runs."
