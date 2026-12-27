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

A posted string like `Meera` carries no fee—the caller needs both the name and the fee, and it is not going to send raw Java objects over the wire. Interviewers expect you to know records, `Content-Type: application/json`, and the exact JSON text Jackson produces. Where you'll see this in a real job: GET `/card` returns `{"name":"Meera","fee":40}`, and POSTing that same JSON comes back unchanged.

## Definition

Think of Jackson like a shipping packer at a warehouse: your Java `record` stays inside the app's memory, and when it needs to travel over HTTP, Jackson packs it into labeled JSON text—and unpacks incoming JSON text back into a Java `record` at the other end. JSON is a text format where an object sits in curly braces with quoted field names and values, while a list sits in square brackets. Jackson writes a record's fields in the exact order of its components without adding any timestamp unless you put one on the type.

Tiny example: returning `new Card("Meera", 40)` from a GET produces the body `{"name":"Meera","fee":40}`.

## How it works

### Out and back

`Card` is a record with `name` and `fee`, and `CardJson` returns `new Card("Meera", 40)` from `@GetMapping("/card")`. Because the class is a `@RestController`, Boot hands the record to Jackson, which writes the components in order with quoted names and bare numbers—producing `{"name":"Meera","fee":40}` with no extra spaces.

`CardEcho` accepts `@RequestBody Card` on POST, where the client sends that same JSON with `Content-Type` set to `application/json`. Without that header, Boot does not treat the incoming bytes as JSON. Jackson builds a `Card` and the method returns it, producing the exact same text on the way out—proving the field names match (whereas a field spelled `Name` in the JSON would not populate `name`).

By default in Boot, Jackson ignores unknown JSON properties, so an object with an extra `"note":"x"` still builds a `Card`. While convenient, that default can hide typos; these samples send only the two expected fields, and failing on unknown fields is a setting you can enable later.

### Not a Map

A `Map` can also serialize to JSON, but its key order is not guaranteed—so locking a test to a `Map`'s string output is fragile. A record's field order matches its component declaration (using the same record feature you learned in Java Core), and leaving out a `createdAt` field keeps the output deterministic across runs.

The status remains `200` because these methods return the record directly (`ResponseEntity` can wrap a record when you need `201`, which the capstone will do).

| | record | Map | raw String |
| --- | --- | --- | --- |
| What it is | Named components Jackson writes in order | Keys and values | Text you already built |
| Syntax | `record Card(String name, int fee)` | `Map.of("name", "Meera")` | `return "Meera"` |
| When to use | A card with a name and a fee | A bag you do not want to name | A body that is not an object |
| Performance or memory | One small object | One map, order not a contract | No parse |
| Common pitfall | A timestamp field | Printing the map and expecting key order | Calling it JSON when it has no braces |

Which one should you pick? Model a card as a record, send `Content-Type: application/json`, and read the body back into the same record—saving `Map` for unstructured bags and raw `String` for plain-text responses.

### `@JsonProperty` and `LocalDate` / `Instant` serialization

When an external API uses snake_case like `"card_holder"` while your Java record uses camelCase `cardHolder`, `@JsonProperty` maps between them. And when your record includes `java.time.LocalDate` or `java.time.Instant`, Spring Boot's Jackson configuration serializes them as clean ISO-8601 strings (`"2026-04-15"` and `"2026-04-15T10:30:00Z"`) instead of numeric arrays or timestamps (use `@JsonFormat(pattern = "dd-MM-yyyy")` if you need a custom date pattern):

```java
import com.fasterxml.jackson.annotation.JsonFormat;
import com.fasterxml.jackson.annotation.JsonProperty;
import java.time.Instant;
import java.time.LocalDate;

record MemberCard(
    @JsonProperty("card_holder") String cardHolder,
    @JsonFormat(pattern = "yyyy-MM-dd") LocalDate issuedOn,
    Instant createdAt
) {}
// Serializes as: {"card_holder":"Meera","issuedOn":"2026-04-15","createdAt":"2026-04-15T10:30:00Z"}
```

In `pom.xml`, Spring Boot `4.2.0` brings Jackson JSON support through `spring-boot-starter-webmvc` (whereas Boot 3 used `spring-boot-starter-web`):

```xml
<!-- Spring Boot 4.2.0 (Boot 3 used spring-boot-starter-web) -->
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-webmvc</artifactId>
</dependency>
```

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

- **Record.** `Card(String name, int fee)` serializes to `{"name":"Meera","fee":40}` in declaration order.
- **POST.** Sending JSON with `Content-Type: application/json` deserializes into `@RequestBody Card`.
- **Renaming.** `@JsonProperty("card_holder")` maps JSON snake_case keys to Java camelCase fields.
- **Dates.** `LocalDate` and `Instant` serialize as ISO-8601 strings by default (customizable with `@JsonFormat`).
- **Stability.** Avoid `Map` for contracts and avoid dynamic timestamps in snapshot-tested responses.

The next chapter is XML, a body made of tags. After that, `@NotBlank` rejects an empty name.

## Practice

1. You have `record MemberCard(@JsonProperty("full_name") String fullName, LocalDate joinedOn) {}` and return `new MemberCard("Kiran", LocalDate.of(2026, 5, 1))`. What JSON is produced?

:::answer
{"full_name":"Kiran","joinedOn":"2026-05-01"}. @JsonProperty renames fullName to "full_name", and Jackson serializes LocalDate as an ISO-8601 string "2026-05-01".
:::

2. A client POSTs `{"name":"Rahul","fee":75}` to `CardEcho` without setting `Content-Type: application/json`. What happens?

:::answer
Boot does not treat the incoming bytes as JSON for @RequestBody Card and rejects the request (typically 415 Unsupported Media Type) instead of deserializing the record.
:::

## Interview Q&A

:::qa
What does Jackson do in a Boot controller?
---
It converts a returned record into JSON and a JSON request body into a record. CardJson returns new Card("Meera", 40) and the body is {"name":"Meera","fee":40}. CardEcho reads that text back into a Card because the request says application/json, then returns the record, which becomes the same text.
:::

:::qa
How do you map snake_case JSON keys and Java time types in Jackson?
---
Use @JsonProperty("card_holder") on the record component or field to map between JSON snake_case and Java camelCase. For java.time types like LocalDate and Instant, Boot's Jackson setup serializes them as ISO-8601 strings ("2026-04-15" and "2026-04-15T10:30:00Z") by default, and @JsonFormat can customize the pattern.
:::

:::qa
Why a record instead of a Map?
---
A record has a fixed order and fixed names. name then fee is the component list. A Map's JSON key order is not a contract, so a test that expects a particular spelling of the whole object flakes. A timestamp field would make the line change every run, so keep test DTOs deterministic.
:::

:::qa
Why is the content type required on the POST?
---
The bytes {"name":"Meera","fee":40} could be a raw string, which is what the previous chapter posted. Content-Type: application/json tells Boot to use Jackson to deserialize the body into Card.
:::

:::qa
What happens to an unknown JSON field?
---
Boot's default is to ignore unknown JSON properties. A note field beside name and fee still builds a Card, and the extra text disappears. Failing on unknown properties is a Jackson setting you can turn on later.
:::

### Say this in the interview:

- "Jackson serializes Java `record` components in declaration order and requires `Content-Type: application/json` to deserialize `@RequestBody` payloads."
- "Use `@JsonProperty` to map differing JSON key names (like `card_holder` to `cardHolder`), while `LocalDate` and `Instant` serialize as ISO-8601 strings by default."
- "By default in Spring Boot, Jackson ignores unknown JSON properties—you can enable strict failure on unknown properties when needed."
