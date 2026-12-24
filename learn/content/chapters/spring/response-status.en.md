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

A method that always returns `200` cannot tell a caller whether a card was created or the ID never existed, forcing the caller to guess from the body text. Interviewers ask about `ResponseEntity` and the standard HTTP status codes. Where you'll see this in a real job: posting the name `Meera` answers `201`, and requesting card `2` answers `404` with the word `missing`.

## Definition

`ResponseEntity` pairs an HTTP status code and a response body in a single return value: `status(201)` means the card was created, while `status(404)` means the ID was not found. `@RequestBody` reads the posted text into a `String`, so the bodies in these answers are still plain text rather than JSON.

The status number says what happened while the body carries the text the caller reads, so returning `200` for a missing card is wrong because `200` means found.

Tiny example: POSTing the text `Meera` prints `201` and `Meera`.

## How it works

### You choose the status

A plain return value always sends `200`, as you saw in the last chapter. `MakeCard` instead returns `ResponseEntity.status(201).body(name)`, so the client prints `201` and then `Meera`. The posted text arrives in the request body (the bytes after the headers), which `@RequestBody String name` reads—it is neither a path variable nor a query parameter. The client sends it with `POST` and `BodyPublishers.ofString("Meera")`, and no `Content-Type` header is required for a raw string (JSON requires one in the next chapter).

`MissCard` looks up an ID where `1` would return `200` and `Meera`, while the client asks for `2`. Because `2` is not `1`, the method returns `ResponseEntity.status(404).body("missing")` and prints `404` then `missing`. Notice that the method returns an answer instead of throwing an exception—an uncaught exception turns into a `500` with Boot's error JSON containing a timestamp, whereas returning `ResponseEntity` gives the exact word you wrote.

### Codes you will actually use

`200` means a GET found the resource, `201` means a POST created it, and `204` means success with no body (unused in this chapter). `400` means the caller sent a bad request, `404` means the ID is not there, and `500` means the server broke—here you choose `201` and `404`, never `500` (if you see `500`, the method threw an exception).

`@PostMapping("/card")` is the POST counterpart to `@GetMapping`. A POST and a GET can share the same path string on different methods in one controller; here the two programs run in separate processes, and a later class combines both.

A `String` `@RequestBody` holds the entire posted text—you cannot ask it for a field like `fee` until Jackson arrives in the next chapter, so stick with raw text for now.

| | 200 | 201 | 404 |
| --- | --- | --- | --- |
| What it is | Found, or a plain success | Created | Not there |
| Syntax | a normal return, or `ResponseEntity.ok` | `ResponseEntity.status(201).body(name)` | `ResponseEntity.status(404).body("missing")` |
| When to use | GET `/card/1` | POST that stores a name | GET `/card/2` when 2 was never stored |
| Performance or memory | The body you return | The body you return | A short word, not a stack trace |
| Common pitfall | Using 200 for a brand new card | Using 201 for a read | Throwing, which becomes 500 |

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

`MakeCard` reads the posted string and sends it back with 201. There is no list yet. The status is the lesson. `MissCard` treats only id 1 as present. The client asks for 2. The body is the word missing. The status is 404. The path name is written as `"id"`. A throw instead of `status(404)` is a 500 and a timestamp. The method answers.

Try it yourself. POST the text Meera to `/card`. What are the two lines?

:::answer
201, then Meera. ResponseEntity.status(201) sets the status. The body is the request body, unchanged. 200 is the wrong status for a create. 404 is the other program, for id 2.
:::

## Common mistakes

- Returning 200 for a create. The caller cannot tell a read from a write.
- Throwing for a missing id. That becomes 500, and the body is Boot's error JSON.
- Printing that error JSON. It contains a timestamp.
- Forgetting `@RequestBody`, so the posted text never arrives.
- `@PathVariable` without `"id"`. Same 500 as the previous chapter.
- Using 201 for a GET. Created is for the write.

## Summary

- **Create.** POST Meera returns 201 and Meera.
- **Body.** `@RequestBody String` is the posted text, not JSON.
- **Missing.** GET `/card/2` returns 404 and missing.
- **Answer.** The method returns a `ResponseEntity`. It does not throw.
- **Codes.** 200 found, 201 created, 404 not there. 500 means the method broke.

Next, Jackson turns a record into JSON with a name and a fee.

## Practice

1. `MakeCard` posts the text Meera. What is printed?

:::answer
201, then Meera. The status comes from ResponseEntity.status(201). The body is the @RequestBody string. A normal return would have been 200. This method chooses 201 because the call is a create, even though the sample does not store the name yet.
:::

2. `MissCard` GETs `/card/2`. What is printed, and why not 500?

:::answer
404, then missing. The method sees that id is not 1 and returns status 404 with the body missing. It does not throw. A throw would be 500 and an error JSON that includes a timestamp. Answering with ResponseEntity is the fix.
:::

## Interview Q&A

:::qa
What does ResponseEntity add?
---
It pairs a status with a body. MakeCard returns 201 and the posted name Meera. MissCard returns 404 and the word missing. A plain String return is always 200 when the method succeeds. ResponseEntity is how you say created or not found without throwing. Throwing turns into 500, which means the server failed, not that the id was absent.
:::

:::qa
What is @RequestBody String?
---
It is the raw text of the POST, after the headers. MakeCard sends Meera with BodyPublishers.ofString and reads it back as the argument name. It is not a path segment and not a query pair. It has no fields. A JSON object with name and fee is the next chapter. Until then the body is one string, and the status is what changed.
:::

:::qa
Which status codes matter here?
---
200 is a successful read, which MissCard would use for id 1. 201 is a create, which MakeCard uses. 404 is not found, which id 2 uses. 400 is a bad request, which you will meet with validation. 204 is success with an empty body, unused here. 500 is a bug. You do not return 500 on purpose. If a sample prints 500, the method threw.
:::

:::qa
Why does MissCard not throw?
---
A missing card is a normal answer. The caller should see 404 and the word missing, which they can branch on. An exception becomes Boot's error body, and that body includes a timestamp, so a test cannot lock it. The method returns ResponseEntity.status(404).body("missing"). That is the whole fix. The path variable is named "id" so the binding works without the compiler -parameters flag.
:::

:::qa
Can one class hold POST and GET?
---
Yes. These samples are separate so each output is one story. A controller can map POST /card and GET /card/{id} together. The capstone will. The rules do not change. POST of text is 201 and the text. GET of an unknown id is 404 and missing. GET of a known id is 200 and the name.
:::
