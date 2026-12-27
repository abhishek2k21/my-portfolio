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

Picture the stamp on a post-office receipt: the stamp says delivered, created, or wrong address. The HTTP status is that stamp and the body is the writing on the receipt.

A method that always returns `200` cannot tell a caller whether a card was created or the ID never existed, forcing the caller to guess from the body text. Interviewers ask about `ResponseEntity` and the standard HTTP status codes. Where you'll see this in a real job: posting the name `Meera` answers `201`, and requesting card `2` answers `404` with the word `missing`.

## Definition

`ResponseEntity` pairs an HTTP status code and a response body in a single return value: `status(201)` means the card was created, while `status(404)` means the ID was not found. `@RequestBody` reads the posted text into a `String`, so the bodies in these answers are still plain text rather than JSON.

The status number says what happened while the body carries the text the caller reads, so returning `200` for a missing card is wrong because `200` means found.

Tiny example: POSTing the text `Meera` prints `201` and `Meera`.

## How it works

### You choose the status

A plain return value sends `200` by default, but that is not an always-rule: a `@ResponseStatus` annotation, a `ResponseEntity`, or an exception handler can change the status. `MakeCard` instead returns `ResponseEntity.status(201).body(name)`, so the client prints `201` and then `Meera`. The posted text arrives in the request body (the bytes after the headers), which `@RequestBody String name` reads—it is neither a path variable nor a query parameter. The client sends it with `POST` and `BodyPublishers.ofString("Meera")`, and no `Content-Type` header is required for a raw string (JSON requires one in the next chapter).

`MissCard` looks up an ID where `1` would return `200` and `Meera`, while the client asks for `2`. Because `2` is not `1`, the method returns `ResponseEntity.status(404).body("missing")` and prints `404` then `missing`. Notice that the method returns an answer instead of throwing an exception. An uncaught plain exception becomes a `500` with Boot's timestamped error JSON, but throwing is not always 500: an exception carrying `@ResponseStatus`, or an exception handler (ch15), can turn it into a status such as 404.

### Codes you will actually use

`200` means a GET found the resource, `201` means a POST created it, and `204` means success with no body (unused in this chapter). `400` means the caller sent a bad request, `404` means the ID is not there, and `500` means the server broke—here you choose `201` and `404`, never `500` on purpose. A `500` usually means an unhandled exception, but not every throw is 500 — a handler or `@ResponseStatus` can give it another status (ch15).

`@PostMapping("/card")` is the POST counterpart to `@GetMapping`. A POST and a GET can share the same path string on different methods in one controller; here the two programs run in separate processes, and a later class combines both.

A `String` `@RequestBody` holds the entire posted text—you cannot ask it for a field like `fee` until Jackson arrives in the next chapter, so stick with raw text for now.

### @ResponseStatus: status by annotation

You can also set the status with an annotation on the method. It overrides the plain return's default 200:

```java
@ResponseStatus(HttpStatus.CREATED) // 201
@PostMapping("/card2")
String make(@RequestBody String name) {
    return name;
}
```

The same annotation on an exception class sets the throw's status too, not 500:

```java
@ResponseStatus(HttpStatus.NOT_FOUND) // 404
class MissingCard extends RuntimeException {}
```

So remember three routes: a plain return defaults to 200 (an annotation can change it), `ResponseEntity` carries status plus body together, and a throw's status is decided by a handler or `@ResponseStatus` (with neither, a plain exception is 500).

| | 200 | 201 | 404 |
| --- | --- | --- | --- |
| What it is | Found, or a plain success | Created | Not there |
| Syntax | a normal return, or `ResponseEntity.ok` | `ResponseEntity.status(201).body(name)` | `ResponseEntity.status(404).body("missing")` |
| When to use | GET `/card/1` | POST that stores a name | GET `/card/2` when 2 was never stored |
| Performance or memory | The body you return | The body you return | A short word, not a stack trace |
| Common pitfall | Using 200 for a brand new card | Using 201 for a read | Throwing with no handler, which usually becomes 500 |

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

`MakeCard` reads the posted string and sends it back with 201. There is no list yet. The status is the lesson. `MissCard` treats only id 1 as present. The client asks for 2. The body is the word missing. The status is 404. The path name is written as `"id"`. Throwing with no handler instead of `status(404)` would usually be a 500 with a timestamp; with `@ResponseStatus` or a ch15 handler, a throw could also become 404. Here the method answers directly.

Try it yourself. POST the text Meera to `/card`. What are the two lines?

:::answer
201, then Meera. ResponseEntity.status(201) sets the status. The body is the request body, unchanged. 200 is the wrong status for a create. 404 is the other program, for id 2.
:::

## Common mistakes

- Returning 200 for a create. The caller cannot tell a read from a write.
- Throwing for a missing id with no handler and no `@ResponseStatus`. That usually becomes 500, and the body is Boot's error JSON.
- Printing that error JSON. It contains a timestamp.
- Forgetting `@RequestBody`, so the posted text never arrives.
- Assuming a plain return is always 200 and a throw is always 500. `@ResponseStatus`, `ResponseEntity`, and handlers can change both.
- Using 201 for a GET. Created is for the write.

## Summary

- **Create.** POST Meera returns 201 and Meera.
- **Body.** `@RequestBody String` is the posted text, not JSON.
- **Missing.** GET `/card/2` returns 404 and missing.
- **Answer.** The method returns a `ResponseEntity`. It does not throw.
- **Codes.** 200 found, 201 created, 404 not there. A plain return defaults to 200 and a throw with no handler is usually 500, but `@ResponseStatus`/`ResponseEntity`/a handler can change both.

Next, Jackson turns a record into JSON with a name and a fee.

## Practice

1. New input: the text `Rahul` is posted to `/card` on the same `MakeCard` method. What are the status and body?

:::answer
201, then Rahul. `ResponseEntity.status(201)` sets the status and the body is the posted text.
:::

2. New input: an exception class carries `@ResponseStatus(HttpStatus.NOT_FOUND)` and a method throws it, with no handler. Is the status 500 or 404?

:::answer
404. Throwing is not always 500; `@ResponseStatus` decides the exception's status. Only a plain exception with no annotation and no handler becomes 500.
:::
## Interview Q&A

:::qa
What does ResponseEntity add?
---
`ResponseEntity` pairs a status with a body in one answer, such as 201 with a name or 404 with `missing`. A plain return defaults to 200, but `@ResponseStatus` can change that.
:::

:::qa
What is @RequestBody String?
---
It is the raw text of the POST, arriving after the headers. It has no fields; a JSON object with name and fee arrives in ch12 with Jackson.
:::

:::qa
Which status codes matter here?
---
200 is a successful read, 201 is a create, 400 is a bad request, 404 is not found, and 204 is success with no body. 500 is an unhandled server error, never returned on purpose.
:::

:::qa
Is throwing always a 500?
---
No. A plain exception with no handler becomes 500, but an exception carrying `@ResponseStatus`, or an exception handler in ch15, can turn it into a status such as 404.
:::

:::qa
Can one class hold both POST and GET?
---
Yes, one controller can map both `POST /card` and `GET /card/{id}`. These samples stay separate so each output tells one story.
:::
