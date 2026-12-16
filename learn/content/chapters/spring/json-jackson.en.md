---
title: JSON and Jackson
slug: json-jackson
section: spring
description: Jackson turns a record into JSON and a JSON body back into a record. The fields stay name then fee, with no timestamp.
tags: [json, jackson, record]
template: concept
code: java
---

## Why it matters

A posted string Meera has no fee. The caller needs the name and the fee, and the caller is not going to send Java. Interviewers want a record, `Content-Type: application/json`, and the exact text Jackson writes. Where you'll see this in a real job: GET `/card` returns `{"name":"Meera","fee":40}`, and a POST of that same text comes back unchanged.

## Definition

JSON is text that stores objects and lists. An object sits in curly braces, with a name and a value. A list sits in square brackets. Jackson is the library that turns JSON into Java objects and back. Boot uses Jackson to write a record as that text. The record's component order is the field order. A timestamp is not added unless you put one on the type.

JSON is not the student. It is text. The Java object is separate. Jackson converts between the two.

Tiny example: `new Card("Meera", 40)` as a GET body is `{"name":"Meera","fee":40}`.

## How it works

### Out and back

`Card` is a record with `name` and `fee`. `CardJson` returns `new Card("Meera", 40)` from `@GetMapping("/card")`. The class is a `@RestController`. Boot does not write the word Card. It asks Jackson. Jackson writes the components in order. Names go in quotes. Numbers stay bare. The body is exactly `{"name":"Meera","fee":40}`. The sample does not depend on a space Jackson does not write. This Boot version writes no extra spaces.

`CardEcho` accepts `@RequestBody Card` on POST. The client sends that same JSON and sets `Content-Type` to `application/json`. Without that header, Boot does not treat the bytes as JSON. Jackson builds a `Card`. The method returns the record. The body is the same text. The round trip is the proof the names match. A field spelled `Name` in the JSON does not fill `name`. The sample uses the record's names.

Unknown properties are ignored by Boot's Jackson default. A JSON object with an extra `"note":"x"` still becomes a card. That is convenient. It is also how a typo hides. This chapter's programs send only the two fields. The output does not depend on that default. Failing on unknown fields later is a setting. It is not this lesson.

### Not a Map

A `Map` would also become JSON. The key order is not a promise you should lock a test to. A record's order is the order of the components. That is why the sample uses a record. It is the same record idea you met in Java Core. Do not add a `createdAt` field. The clock changes every run.

The status is still 200, because these methods return the record normally. `ResponseEntity` can wrap a record when you need 201. The capstone will. This chapter prints the body only. The lesson is the text.

| | record | Map | raw String |
| --- | --- | --- | --- |
| What it is | Named components Jackson writes in order | Keys and values | Text you already built |
| Syntax | `record Card(String name, int fee)` | `Map.of("name", "Meera")` | `return "Meera"` |
| When to use | A card with a name and a fee | A bag you do not want to name | A body that is not an object |
| Performance or memory | One small object | One map, order not a contract | No parse |
| Common pitfall | A timestamp field | Printing the map and expecting key order | Calling it JSON when it has no braces |

Which one should you pick? A card is a record. Send `application/json`. Read the body back as the same record. Leave a map for a case with no stable shape. Leave a raw string for the chapters you already finished.

## Example

A GET, then a POST that echoes. Guess the bodies.

```java CardJson.java run
package dev.learn.library;

import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@SpringBootApplication
@RestController
public class CardJson {
    public static void main(String[] args) throws Exception {
        // Jackson writes the record in component order
        System.setProperty("server.port", "0");
        System.setProperty("spring.main.banner-mode", "off");
        System.setProperty("logging.level.root", "OFF");
        System.setProperty("spring.main.log-startup-info", "false");
        try (var ctx = SpringApplication.run(CardJson.class, args)) {
            String port = ctx.getEnvironment().getProperty("local.server.port");
            HttpResponse<String> res = HttpClient.newHttpClient().send(
                    HttpRequest.newBuilder(URI.create("http://127.0.0.1:" + port + "/card")).build(),
                    HttpResponse.BodyHandlers.ofString());
            System.out.println(res.body());
        }
    }

    @GetMapping("/card")
    Card card() {
        return new Card("Meera", 40);
    }
}

record Card(String name, int fee) {}
```

**Expected output**

```output
{"name":"Meera","fee":40}
```

```java CardEcho.java run
package dev.learn.library;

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
public class CardEcho {
    public static void main(String[] args) throws Exception {
        // the same JSON comes back as a record and out again
        System.setProperty("server.port", "0");
        System.setProperty("spring.main.banner-mode", "off");
        System.setProperty("logging.level.root", "OFF");
        System.setProperty("spring.main.log-startup-info", "false");
        try (var ctx = SpringApplication.run(CardEcho.class, args)) {
            String port = ctx.getEnvironment().getProperty("local.server.port");
            HttpRequest req = HttpRequest.newBuilder(URI.create("http://127.0.0.1:" + port + "/card"))
                    .header("Content-Type", "application/json")
                    .POST(HttpRequest.BodyPublishers.ofString("{\"name\":\"Meera\",\"fee\":40}"))
                    .build();
            HttpResponse<String> res = HttpClient.newHttpClient().send(req, HttpResponse.BodyHandlers.ofString());
            System.out.println(res.body());
        }
    }

    @PostMapping("/card")
    Card card(@RequestBody Card card) {
        return card;
    }
}

record Card(String name, int fee) {}
```

**Expected output**

```output
{"name":"Meera","fee":40}
```

GET builds the record in Java. Jackson writes it. POST reads the JSON into a record. Jackson writes that record. The header `Content-Type: application/json` tells Boot to use Jackson on the way in. The field order is name then fee, because that is the record. No clock is in the text.

Try it yourself. What is the body of GET `/card`?

:::answer
{"name":"Meera","fee":40}. name comes before fee because the record lists them in that order. The fee is a number, not a string. There is no timestamp. The POST of the same text returns the same body.
:::

## Common mistakes

- Forgetting `Content-Type: application/json` on the POST. The body will not become a record.
- Using a `Map` and asserting key order.
- Adding a timestamp field, then failing the sample tomorrow.
- Spelling the JSON key `Name` and expecting it to fill `name`.
- Returning the record from a chapter that has not reached Jackson. You are here now. Earlier chapters stayed with strings on purpose.
- Pretty-printing. The sample is one line, no extra spaces.

## Summary

- **Record.** `Card(String name, int fee)` is the shape.
- **GET.** The body is `{"name":"Meera","fee":40}`.
- **POST.** The same text, with the JSON content type, comes back unchanged.
- **Order.** Components write in declaration order. A map does not promise that.
- **Clock.** No timestamp. The line is stable.

The next chapter is XML, a body made of tags. After that, `@NotBlank` rejects an empty name.

## Practice

1. What does `CardJson` print?

:::answer
{"name":"Meera","fee":40}. Jackson writes the record Card("Meera", 40). name is a JSON string. fee is a JSON number. The order follows the record. There is no space the chapter depends on beyond Jackson's compact form, and no timestamp.
:::

2. `CardEcho` posts that JSON with `Content-Type: application/json`. What is printed, and what fails if the header is missing?

:::answer
The same {"name":"Meera","fee":40}. The header tells Boot to parse JSON into the record. Without it, the POST is not treated as a card and the call does not return that body. The method returns the record it received, so the trip out uses Jackson again.
:::

## Interview Q&A

:::qa
What does Jackson do in a Boot controller?
---
It converts a returned record into JSON and a JSON request body into a record. CardJson returns new Card("Meera", 40) and the body is {"name":"Meera","fee":40}. CardEcho reads that text back into a Card because the request says application/json, then returns the record, which becomes the same text. You do not call Jackson yourself. @RestController and the web starter do.
:::

:::qa
Why a record instead of a Map?
---
A record has a fixed order and fixed names. name then fee is the component list. A Map's JSON key order is not a contract, so a test that expects a particular spelling of the whole object flakes. Java Core already taught records. This chapter is those records on the wire. A timestamp field would make the line change every run, so the card does not have one.
:::

:::qa
Why is the content type required on the POST?
---
The bytes {"name":"Meera","fee":40} could be a raw string, which is what the previous chapter posted. Content-Type application/json tells Boot to use Jackson. CardEcho sets that header. A GET does not need it, because the server is the one writing JSON. Miss the header on the POST and the argument is not a Card.
:::

:::qa
What happens to an unknown JSON field?
---
Boot's default is to ignore it. A note field beside name and fee still builds a Card, and the extra text disappears. That hides typos. These programs send only name and fee, so the output does not depend on the extra field. Failing on unknown properties is a Jackson setting you can turn on later. It is not required to read this chapter's output.
:::

:::qa
Does the status change because the body is JSON?
---
No. Both methods return the record normally, so the status is 200. The samples print the body only. ResponseEntity still wraps a record when you need 201. The capstone will return the card with 201. The JSON text stays {"name":"Meera","fee":40}. The status is a separate number, which you already set for plain strings.
:::
