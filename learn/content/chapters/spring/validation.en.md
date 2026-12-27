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

Picture a guard at a school gate: no ID card, no entry, and the guard stops you at the gate itself. Validation is that guard, stopping a bad request before your method.

A card with an empty name should not be saved—if the method runs anyway, the store keeps a blank entry and the bug surfaces later. Interviewers ask about `@Valid`, `@NotBlank`, and status `400`. Where you'll see this in a real job: a blank name is rejected with `400`, while `Meera` with fee `40` is accepted with `200`, even before you add any custom error message.

## Definition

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

### The dependency first

Validation needs its starter; without it the annotations do nothing. This course is Boot 4.2.0 (interview baseline Boot 3.x, same starter name), and the parent manages the version:

```xml
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-validation</artifactId>
</dependency>
```

The annotations live in the `jakarta.validation.*` package (it is `jakarta` in both Boot 3+ and 4).

### Nested objects: cascade validation

When a card holds a nested object such as an address, put `@Valid` on that field too, or the inner checks never run. That is cascade validation:

```java
record Address(@NotBlank String city) {}
record Card(@NotBlank String name, @Valid Address address) {}
```

Without `@Valid` on the nested field, an empty `city` still passes — a common hidden bug.

### Groups: @Validated

Sometimes create needs a strict check and update a lighter one. Then give the constraint a group and put `@Validated(Group.class)` on the controller:

```java
interface Create {}
record Card(@NotBlank(groups = Create.class) String name) {}

@PostMapping("/card")
String make(@Validated(Create.class) @RequestBody Card card) { ... }
```

Groups are rare in daily work; learn plain `@Valid` first and reach for groups only when create/update rules truly differ.

### A custom constraint: one example

For your own rule, write an annotation plus a validator. Example: the fee must always be a multiple of 10:

```java
@Constraint(validatedBy = MultipleOfTenValidator.class)
@Target({ElementType.FIELD, ElementType.PARAMETER, ElementType.RECORD_COMPONENT})
@Retention(RetentionPolicy.RUNTIME)
@interface MultipleOfTen {
    String message() default "fee must be a multiple of 10";
    Class<?>[] groups() default {};
    Class<? extends Payload>[] payload() default {};
}

class MultipleOfTenValidator implements ConstraintValidator<MultipleOfTen, Integer> {
    public boolean isValid(Integer fee, ConstraintValidatorContext ctx) {
        return fee != null && fee % 10 == 0;
    }
}
```

Then put `@MultipleOfTen int fee` in the record and keep `@Valid` on the controller; a failed rule gives the same 400.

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
- Printing the default 400 JSON. It has a timestamp.
- Checking the name with `if` and also forgetting the annotation, so two rules drift.
- A space-only name. `@NotBlank` rejects that too. The sample uses `""`.
- Forgetting `Content-Type: application/json`, so the body is not a `Card` and the failure is not the blank check.
- Forgetting `@Valid` on a nested object. The inner checks never run and an empty city passes.

## Summary

- **Check.** `@NotBlank` on the name, `@Valid` on the argument.
- **Blank/Good.** `{"name":"","fee":40}` is status 400 and the method does not run; Meera is status 200 and the body is Meera.
- **Body.** The default error document is not printed. It contains a timestamp.
- **One place.** The annotation is the rule. Do not keep a second copy in the method.
- **Nested/groups/custom.** `@Valid` on a nested object (cascade), `@Validated` groups for differing rules, a custom constraint for your own rule; the dependency is `spring-boot-starter-validation`.

Next, advice turns that 400 into `{"error":"name"}` with no clock in the text.

## Practice

1. New input: `{"name":"Rahul","fee":60}` is posted to the same `@NotBlank` Card. What is the status?

:::answer
200. The name is not blank, so the `@Valid` check passes and the method runs.
:::

2. New input: the Card holds an `Address` with `@NotBlank String city`, but the address field in Card has no `@Valid`. What happens when `city` is sent empty?

:::answer
The request passes, because without cascade validation the inner check never runs. The fix is `@Valid` on the address field; then an empty city gives 400.
:::
## Interview Q&A

:::qa
What does @Valid do?
---
`@Valid` tells Boot to run the constraint annotations after Jackson builds the object and before your method. A failed check means the method never runs and the status is 400.
:::

:::qa
What is cascade validation?
---
Putting `@Valid` on a nested object's field makes the inner checks run too, so an empty city inside Address is rejected. Forget that `@Valid` and the inner rule never runs at all.
:::

:::qa
When are @Validated groups used?
---
When create and update have different rules, you give the constraint a group and put `@Validated(Create.class)` on the controller. In daily work plain `@Valid` is usually enough.
:::

:::qa
How do you write a custom constraint?
---
Write an annotation carrying `@Constraint(validatedBy = ...)` and a validator class implementing `ConstraintValidator` with the rule in `isValid`. Then use it on a field just like `@NotBlank`.
:::

:::qa
Which dependency does validation need?
---
`spring-boot-starter-validation`, or the annotations do nothing. The annotations are in the `jakarta.validation.*` package in both Boot 3.x and 4.2.0.
:::
