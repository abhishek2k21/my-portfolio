---
title: ResponseEntity and status
slug: response-status
section: spring
description: ResponseEntity sets the status. A POST of the text Meera returns 201. An unknown id returns 404 and the word missing. The body is still text.
tags: [response-entity, status, request-body]
template: concept
code: java
---

## Why it matters

A method that relies on the default `200` status for every outcome cannot tell a caller whether a card was created or the ID never existed, forcing the caller to guess from the body text. Interviewers ask about `ResponseEntity`, `@ResponseStatus`, and standard HTTP status codes. Where you'll see this in a real job: posting the name `Meera` answers `201`, and requesting card `2` answers `404` with the word `missing`.

## Definition

Think of `ResponseEntity` like a courier parcel with a tracking stamp on the outside: `201` on the stamp means "new parcel created," `404` means "address not found," and the body is the note inside the box. `ResponseEntity` pairs an HTTP status code and a response body in one return value. A plain return value defaults to `200` unless `@ResponseStatus` or `ResponseEntity` changes it, and `@RequestBody` reads the posted text into a `String` (still plain text rather than JSON).

Tiny example: POSTing the text `Meera` prints `201` and `Meera`.

## How it works

### You choose the status

A plain return value **defaults to `200`** when it succeeds—though `@ResponseStatus(HttpStatus.CREATED)` on a method overrides that default statically, and `ResponseEntity` lets you choose the status dynamically per request. `MakeCard` returns `ResponseEntity.status(201).body(name)`, so the client prints `201` and then `Meera`. The posted text arrives in the request body (the bytes after the headers), which `@RequestBody String name` reads—it is neither a path variable nor a query parameter. The client sends it with `POST` and `BodyPublishers.ofString("Meera")`, and no `Content-Type` header is required for a raw string (JSON requires one in the next chapter).

`MissCard` looks up an ID where `1` would return `200` and `Meera`, while the client asks for `2`. Because `2` is not `1`, the method returns `ResponseEntity.status(404).body("missing")` and prints `404` then `missing`. Notice that the method returns a `ResponseEntity` instead of throwing an unhandled exception—an **unhandled** exception defaults to `500` with Boot's error JSON containing a timestamp, **unless** `@ResponseStatus` on the exception or an `@ExceptionHandler` / `@RestControllerAdvice` maps it to another status such as `404` or `400` (covered in Ch15). Returning `ResponseEntity` here keeps the response explicit without needing an exception handler yet.

### Codes you will actually use

`200` means a GET found the resource, `201` means a POST created it, and `204` means success with no body (unused in this chapter). `400` means the caller sent a bad request, `404` means the ID is not there, and `500` means an unhandled server error occurred—here you choose `201` and `404` explicitly.

`@PostMapping("/card")` is the POST counterpart to `@GetMapping`. A POST and a GET can share the same path string on different methods in one controller; here the two programs run in separate processes, and a later class combines both.

In `pom.xml`, Spring Boot `4.2.0` provides `ResponseEntity`, `@ResponseStatus`, and `@RequestBody` through `spring-boot-starter-webmvc` (Boot 3 used `spring-boot-starter-web`):

```xml
<!-- Spring Boot 4.2.0 (Boot 3 used spring-boot-starter-web) -->
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-webmvc</artifactId>
</dependency>
```

| | 200 | 201 | 404 |
| --- | --- | --- | --- |
| What it is | Found, or default plain success | Created | Not there |
| Syntax | a normal return, or `ResponseEntity.ok` | `ResponseEntity.status(201).body(name)` | `ResponseEntity.status(404).body("missing")` |
| When to use | GET `/card/1` | POST that stores a name | GET `/card/2` when 2 was never stored |
| Performance or memory | The body you return | The body you return | A short word, not a stack trace |
| Common pitfall | Using default 200 for a brand new card | Using 201 for a read | Throwing an unhandled exception without `@ResponseStatus` or `@ExceptionHandler`, which defaults to 500 |

Which one should you pick? A POST that accepts a new name should return `201` with the name, and a GET that cannot find the ID should return `404` with `missing` rather than throwing an exception.

## Example

Create, then a miss. Guess the lines.

```java MakeCard.java run
package dev.learn.library;

import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

@SpringBootApplication
@RestController
public class MakeCard {
    public static void main(String[] args) throws Exception {
        // the posted text comes back with 201
        System.setProperty("server.port", "0");
        System.setProperty("spring.main.banner-mode", "off");
        System.setProperty("logging.level.root", "OFF");
        System.setProperty("spring.main.log-startup-info", "false");
        try (var ctx = SpringApplication.run(MakeCard.class, args)) {
            String port = ctx.getEnvironment().getProperty("local.server.port");
            HttpRequest req = HttpRequest.newBuilder(URI.create("http://127.0.0.1:" + port + "/card"))
                    .POST(HttpRequest.BodyPublishers.ofString("Meera"))
                    .build();
            HttpResponse<String> res = HttpClient.newHttpClient().send(req, HttpResponse.BodyHandlers.ofString());
            System.out.println(res.statusCode());
            System.out.println(res.body());
        }
    }

    @PostMapping("/card")
    ResponseEntity<String> card(@RequestBody String name) {
        return ResponseEntity.status(201).body(name);
    }
}
```

**Expected output**

```output
201
Meera
```

```java MissCard.java run
package dev.learn.library;

import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RestController;

@SpringBootApplication
@RestController
public class MissCard {
    public static void main(String[] args) throws Exception {
        // id 2 was never stored
        System.setProperty("server.port", "0");
        System.setProperty("spring.main.banner-mode", "off");
        System.setProperty("logging.level.root", "OFF");
        System.setProperty("spring.main.log-startup-info", "false");
        try (var ctx = SpringApplication.run(MissCard.class, args)) {
            String port = ctx.getEnvironment().getProperty("local.server.port");
            HttpResponse<String> res = HttpClient.newHttpClient().send(
                    HttpRequest.newBuilder(URI.create("http://127.0.0.1:" + port + "/card/2")).build(),
                    HttpResponse.BodyHandlers.ofString());
            System.out.println(res.statusCode());
            System.out.println(res.body());
        }
    }

    @GetMapping("/card/{id}")
    ResponseEntity<String> card(@PathVariable("id") int id) {
        if (id == 1) {
            return ResponseEntity.ok("Meera");
        }
        return ResponseEntity.status(404).body("missing");
    }
}
```

**Expected output**

```output
404
missing
```

`MakeCard` reads the posted string and sends it back with 201. There is no list yet. The status is the lesson. `MissCard` treats only id 1 as present. The client asks for 2. The body is the word missing. The status is 404. The path name is written as `"id"`. Throwing an unhandled exception without `@ResponseStatus` or `@ExceptionHandler` defaults to `500` and Boot's error JSON, whereas `ResponseEntity` returns `404` and `"missing"` directly.

Try it yourself. POST the text Meera to `/card`. What are the two lines?

:::answer
201, then Meera. ResponseEntity.status(201) sets the status. The body is the request body, unchanged. 200 is the wrong status for a create. 404 is the other program, for id 2.
:::

## Common mistakes

- Returning the default 200 for a create instead of `201` via `ResponseEntity` or `@ResponseStatus`.
- Throwing an unhandled exception for a missing id without `@ResponseStatus` or `@ExceptionHandler` / `@RestControllerAdvice`—it defaults to `500` with Boot's error JSON.
- Printing that error JSON in a test expecting a deterministic string—it contains a timestamp.
- Forgetting `@RequestBody`, so the posted text never arrives.
- Using `201` for a GET read. Created is for a write.

## Summary

- **Create.** POST Meera returns `201` and `Meera` via `ResponseEntity.status(201)`.
- **Body.** `@RequestBody String` is the posted text, not JSON.
- **Missing.** GET `/card/2` returns `404` and `missing` via `ResponseEntity.status(404)`.
- **Defaults and overrides.** A plain return defaults to `200` (overridable by `@ResponseStatus` or `ResponseEntity`), and an unhandled exception defaults to `500` (overridable by `@ResponseStatus` or `@ExceptionHandler` / `@RestControllerAdvice`).
- **Codes.** `200` found, `201` created, `404` not found, `400` bad request, `500` unhandled server error.

Next, Jackson turns a record into JSON with a name and a fee.

## Practice

1. `MakeCard` receives a POST with body `"Asha"`. What status and body are printed, and what annotation could set `201` statically on a plain `String` method?

:::answer
201, then Asha. ResponseEntity.status(201).body(name) sets the status dynamically. On a plain String method, @ResponseStatus(HttpStatus.CREATED) overrides the default 200 statically to 201.
:::

2. `MissCard` receives GET `/card/9`. What is printed, and why does it return `404` instead of `500`?

:::answer
404, then missing. The method checks id != 1 and returns ResponseEntity.status(404).body("missing"). It does not throw an unhandled exception; an unhandled exception defaults to 500 unless mapped by @ResponseStatus or @ExceptionHandler / @RestControllerAdvice.
:::

## Interview Q&A

:::qa
What does ResponseEntity add?
---
It pairs an HTTP status code, headers, and a body in one return value. MakeCard returns 201 and Meera, while MissCard returns 404 and missing. A plain return defaults to 200 unless overridden with @ResponseStatus or ResponseEntity. Using ResponseEntity lets one method return 200 when found and 404 when missing.
:::

:::qa
What is @RequestBody String?
---
It is the raw text of the POST, after the headers. MakeCard sends Meera with BodyPublishers.ofString and reads it back as the argument name. It is not a path segment and not a query pair. It has no fields. A JSON object with name and fee is the next chapter.
:::

:::qa
Which status codes matter here?
---
200 is a successful read (MissCard for id 1), 201 is created (MakeCard), 404 is not found (id 2), 400 is a bad request, 204 is success with no body, and 500 is the default for an unhandled server exception.
:::

:::qa
Does throwing an exception always return 500?
---
No. An unhandled exception defaults to 500 with Boot's error JSON, unless the exception is annotated with @ResponseStatus or caught by an @ExceptionHandler / @RestControllerAdvice (covered in the exception-handling chapter). MissCard returns ResponseEntity.status(404).body("missing") directly so it does not rely on an exception handler.
:::

:::qa
Can one class hold POST and GET?
---
Yes. These samples are separate so each output is one story. A controller can map POST /card and GET /card/{id} together. POST of text returns 201 and the text; GET of an unknown id returns 404 and missing; GET of a known id returns 200 and the name.
:::

### Say this in the interview:

- "A plain controller return defaults to `200`, which you can override statically with `@ResponseStatus` or dynamically per request with `ResponseEntity`."
- "An unhandled exception defaults to `500`, unless `@ResponseStatus` on the exception or `@ExceptionHandler` / `@RestControllerAdvice` maps it to another status like `404` or `400`."
- "Use `201` for resource creation, `200` for a found read, `404` when an ID is absent, and `204` for a successful action with no response body."
