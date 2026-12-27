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

Picture a form where every box has a label: a name box, a fee box. JSON is that form travelling between two programs as text.

A posted string like `Meera` carries no fee—the caller needs both the name and the fee, and it is not going to send raw Java objects over the wire. Interviewers expect you to know records, `Content-Type: application/json`, and the exact JSON text Jackson produces. Where you'll see this in a real job: GET `/card` returns `{"name":"Meera","fee":40}`, and POSTing that same JSON comes back unchanged.

## Definition

JSON is a text format for objects and lists: an object sits in curly braces with quoted field names and values, while a list sits in square brackets. Jackson is the library Boot uses to convert between Java objects and JSON text, writing a record's fields in the exact order of its components without adding any timestamp unless you put one on the type.

Tiny example: returning `new Card("Meera", 40)` from a GET produces the body `{"name":"Meera","fee":40}`.

## How it works

### Out and back

`Card` is a record with `name` and `fee`, and `CardJson` returns `new Card("Meera", 40)` from `@GetMapping("/card")`. Because the class is a `@RestController`, Boot hands the record to Jackson, which writes the components in order with quoted names and bare numbers—producing `{"name":"Meera","fee":40}` with no extra spaces.

`CardEcho` accepts `@RequestBody Card` on POST, where the client sends that same JSON with `Content-Type` set to `application/json`. Without that header, Boot does not treat the incoming bytes as JSON. Jackson builds a `Card` and the method returns it, producing the exact same text on the way out—proving the field names match (whereas a field spelled `Name` in the JSON would not populate `name`).

By default in Boot, Jackson ignores unknown JSON properties, so an object with an extra `"note":"x"` still builds a `Card`. While convenient, that default can hide typos; these samples send only the two expected fields, and failing on unknown fields is a setting you can enable later.

### Not a Map

A `Map` can also serialize to JSON, but its key order is not guaranteed—so locking a test to a `Map`'s string output is fragile. A record's field order matches its component declaration (using the same record feature you learned in Java Core), and leaving out a `createdAt` field keeps the output deterministic across runs.

The status remains `200` because these methods return the record directly (`ResponseEntity` can wrap a record when you need `201`, which the capstone will do).

### Renaming a field: @JsonProperty

When the Java field name and the JSON name must differ, use `@JsonProperty`. Below the Java name is `holderName`, but the JSON says `holder_name`, in both directions:

```java
record Card(@JsonProperty("holder_name") String holderName, int fee) {}
// JSON: {"holder_name":"Meera","fee":40}
```

### Date/time: JavaTimeModule and ISO format

Jackson needs the `JavaTimeModule` for `LocalDate` / `LocalDateTime`. Spring Boot (course 4.2.0, interview baseline 3.x) registers that module itself with the web starter, so a date travels as ISO text, not as a list of numbers:

```java
record Card(String name, LocalDate issuedOn) {}
// JSON: {"name":"Meera","issuedOn":"2026-12-28"}
```

If you build your own `ObjectMapper` (outside Boot), you must write `mapper.registerModule(new JavaTimeModule())` yourself. Always keep the ISO format (`2026-12-28`) instead of inventing a custom one, so the other program can parse it.

### Unknown properties

Boot's default is to ignore unknown JSON fields: `{"name":"Meera","fee":40,"note":"x"}` still becomes a `Card` and `note` disappears. To catch typos, turn on the strict setting:

```properties
spring.jackson.deserialization.fail-on-unknown-properties=true
```

Then an extra field fails the request with 400. Ignoring is fine for a small API; the strict setting is safer for a money API.

| | record | Map | raw String |
| --- | --- | --- | --- |
| What it is | Named components Jackson writes in order | Keys and values | Text you already built |
| Syntax | `record Card(String name, int fee)` | `Map.of("name", "Meera")` | `return "Meera"` |
| When to use | A card with a name and a fee | A bag you do not want to name | A body that is not an object |
| Performance or memory | One small object | One map, order not a contract | No parse |
| Common pitfall | A timestamp field | Printing the map and expecting key order | Calling it JSON when it has no braces |

Which one should you pick? Model a card as a record, send `Content-Type: application/json`, and read the body back into the same record—saving `Map` for unstructured bags and raw `String` for plain-text responses.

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
- Sending a date in a custom format. Keep ISO format (`2026-12-28`); Boot registers `JavaTimeModule` itself.

## Summary

- **Record.** `Card(String name, int fee)` is the shape.
- **GET/POST.** The GET body is `{"name":"Meera","fee":40}`; on POST the same text, with the JSON content type, comes back unchanged.
- **Order.** Components write in declaration order. A map does not promise that.
- **Name/date.** `@JsonProperty` renames the JSON field; `LocalDate` becomes ISO text (`2026-12-28`) through Boot's `JavaTimeModule`.
- **Unknown field.** Boot ignores it by default; `fail-on-unknown-properties=true` makes it strict.

The next chapter is XML, a body made of tags. After that, `@NotBlank` rejects an empty name.

## Practice

1. New input: `new Card("Rahul", 60)` is returned from record `Card(@JsonProperty("holder_name") String holderName, int fee)`. What is the JSON body?

:::answer
`{"holder_name":"Rahul","fee":60}`. `@JsonProperty` keeps the JSON name `holder_name`, not the Java name `holderName`.
:::

2. New input: the POST body `{"name":"Rahul","fee":60,"note":"x"}` arrives and the strict setting is off. What happens, and what if it were on?

:::answer
The Card is created and `note` is ignored, because Boot's default is to ignore unknown fields. With `fail-on-unknown-properties=true` on, the request would fail with 400.
:::
## Interview Q&A

:::qa
What does Jackson do in a Boot controller?
---
Jackson turns the returned record into JSON and the JSON request body back into a record. You never call it yourself; `@RestController` and the web starter do that work.
:::

:::qa
When do you use @JsonProperty?
---
When the JSON field name must differ from the Java name, such as Java `holderName` and JSON `holder_name`. It works in both directions, reading and writing.
:::

:::qa
How does a LocalDate travel in JSON?
---
Boot registers the `JavaTimeModule` itself, so a `LocalDate` becomes ISO text such as `"2026-12-28"`. If you build your own `ObjectMapper`, you must register the module yourself.
:::

:::qa
What happens to an unknown JSON field?
---
Boot's default is to ignore it, so a Card is still created with an extra `note` field. With `spring.jackson.deserialization.fail-on-unknown-properties=true`, that same request fails with 400.
:::

:::qa
Why a record instead of a Map?
---
A record's field names and order are fixed, so the JSON is identical on every run. A `Map` makes no promise about key order.
:::
