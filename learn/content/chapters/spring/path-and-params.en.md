---
title: Path and request params
slug: path-and-params
section: spring
description: A path variable is part of the URL, a request parameter sits after ?, and a request header rides in HTTP headers. Spring Boot parent compiles with -parameters so names are preserved.
tags: [path-variable, request-param]
template: concept
code: java
---

## Why it matters

A method that always returns `Meera` cannot answer for `Rahul`, because the name has to arrive with the request. A path variable pulls an item's name straight out of the URL, while a query parameter reads a key after the question mark. Interviewers expect you to know `@PathVariable` and `@RequestParam`, including writing the parameter name explicitly inside the annotation. Where you'll see this in a real job: GET `/desk/Meera` returns `Meera`, and GET `/fee?rupees=40` returns `40`.

## Definition

Think of a parcel delivery: the street address (`/desk/Meera`) is the `@PathVariable`, the delivery note after the question mark (`?rupees=40`) is the `@RequestParam`, and the stamp on the outside of the envelope (`X-Client-Id: web`) is the `@RequestHeader`. `@PathVariable("name")` binds a URL path segment, `@RequestParam("rupees")` binds a query key-value pair, and `@RequestHeader("X-Client-Id")` reads an HTTP request header. Standard `spring-boot-starter-parent` builds compile with `-parameters` (preserving JDK 8+ parameter names in bytecode), so omitting the quoted name works in standard Boot builds; a 500 error on `@PathVariable String name` only happens in custom compiler setups that omit `-parameters`.

Tiny example: `/desk/Meera` returns `Meera`, and `?rupees=40` returns `40`.

## How it works

### The name, `-parameters`, and `@RequestHeader`

`@GetMapping("/desk/{name}")` declares a slot named `name`, and `@PathVariable("name")` fills the method argument from that slot. In a standard Spring Boot Maven/Gradle build using `spring-boot-starter-parent` (4.2.0), the compiler passes `-parameters` automatically, which preserves JDK 8+ parameter names in `.class` files so `@PathVariable String name` works without repeating `"name"`. The 500 error when omitting the name is **compiler-setup-specific**: it occurs only when a build compiles without `-parameters` (such as a bare `javac` call). Writing `"name"` explicitly keeps your code portable across every compiler setup, as `DeskPath` does when calling `/desk/Meera`.

`FeeParam` uses `@RequestParam("rupees")` on `/fee` so `/fee?rupees=40` binds `40` into an `int` argument, which Boot parses from text and returns as `"40"`. A missing `rupees` parameter causes Boot to return a 400 error whose default body includes a timestamp. These samples always send the parameter so the output stays a clean `40`—if you ever want a fallback for a missing parameter, add `defaultValue` on the annotation instead of printing Boot's timestamped error body.

When metadata belongs in HTTP headers rather than the URL—such as an API client ID, locale, or correlation ID—use `@RequestHeader`:

```java
@GetMapping("/whoami")
String whoami(@RequestHeader(value = "X-Client-Id", defaultValue = "unknown") String clientId) {
    return clientId;
}
```

A path variable identifies one item (which desk or which card), a query parameter carries a modifier or filter after `?` (how many rupees, or which page), and `@RequestHeader` reads request metadata from HTTP headers.

For `pom.xml`, Spring Boot `4.2.0` uses `spring-boot-starter-webmvc` (Boot 3 used `spring-boot-starter-web`), and `spring-boot-starter-parent` enables `-parameters` for you:

```xml
<!-- Spring Boot 4.2.0 (Boot 3 used spring-boot-starter-web) -->
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-webmvc</artifactId>
</dependency>
```

### Two programs, two processes

Each sample starts its own server on port `0` and closes the context after one call, so they do not share memory: `DeskPath` knows nothing about `rupees`, and `FeeParam` knows nothing about `Meera`. A later capstone puts both on one controller; here, the lesson focuses on binding. The return type remains `String` and the status remains `200`, while `ResponseEntity` (for 201 or 404) and JSON arrive in the next chapters.

| | @PathVariable | @RequestParam | @RequestHeader |
| --- | --- | --- | --- |
| What it is | A segment of the path | A pair after `?` | An HTTP header value |
| Syntax | `/desk/{name}` + `@PathVariable("name")` | `/fee?rupees=40` + `@RequestParam("rupees")` | `@RequestHeader("X-Client-Id")` |
| When to use | Who or which resource | A filter, count, or flag | Client metadata or correlation ID |
| Performance or memory | One string from the URL | One conversion from text | One header lookup |
| Common pitfall | Missing `"name"` in a non-`-parameters` build | Missing required param causing 400 | Assuming header names are case-sensitive (HTTP headers are case-insensitive) |

Which one should you pick? Put item identity in `@PathVariable`, filtering or numeric options in `@RequestParam`, and transport metadata in `@RequestHeader`. Keep explicit annotation names if your code might compile outside `spring-boot-starter-parent` without `-parameters`.

## Example

The path, then the query. Guess the bodies.

```java DeskPath.java run
package dev.learn.library;

import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RestController;

@SpringBootApplication
@RestController
public class DeskPath {
    public static void main(String[] args) throws Exception {
        // the name in the path is the body
        System.setProperty("server.port", "0");
        System.setProperty("spring.main.banner-mode", "off");
        System.setProperty("logging.level.root", "OFF");
        System.setProperty("spring.main.log-startup-info", "false");
        try (var ctx = SpringApplication.run(DeskPath.class, args)) {
            String port = ctx.getEnvironment().getProperty("local.server.port");
            HttpResponse<String> res = HttpClient.newHttpClient().send(
                    HttpRequest.newBuilder(URI.create("http://127.0.0.1:" + port + "/desk/Meera")).build(),
                    HttpResponse.BodyHandlers.ofString());
            System.out.println(res.body());
        }
    }

    @GetMapping("/desk/{name}")
    String desk(@PathVariable("name") String name) {
        return name;
    }
}
```

**Expected output**

```output
Meera
```

```java FeeParam.java run
package dev.learn.library;

import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@SpringBootApplication
@RestController
public class FeeParam {
    public static void main(String[] args) throws Exception {
        // rupees arrives after the question mark
        System.setProperty("server.port", "0");
        System.setProperty("spring.main.banner-mode", "off");
        System.setProperty("logging.level.root", "OFF");
        System.setProperty("spring.main.log-startup-info", "false");
        try (var ctx = SpringApplication.run(FeeParam.class, args)) {
            String port = ctx.getEnvironment().getProperty("local.server.port");
            HttpResponse<String> res = HttpClient.newHttpClient().send(
                    HttpRequest.newBuilder(URI.create("http://127.0.0.1:" + port + "/fee?rupees=40")).build(),
                    HttpResponse.BodyHandlers.ofString());
            System.out.println(res.body());
        }
    }

    @GetMapping("/fee")
    String fee(@RequestParam("rupees") int rupees) {
        return Integer.toString(rupees);
    }
}
```

**Expected output**

```output
40
```

`/desk/Meera` fills `name`. The method returns that string. The body is Meera. `/fee?rupees=40` fills an int. `Integer.toString` makes the body 40. Both programs write the name explicitly inside the annotation so they work even if compiled outside Boot's parent POM without `-parameters` (whereas `spring-boot-starter-parent` enables `-parameters` by default). The programs print the body only, because both calls succeed.

Try it yourself. What body does GET `/desk/Meera` produce?

:::answer
Meera. The path variable is bound from the slot {name}. The method returns that string. Rahul in the path would return Rahul. The fee query is the other program.
:::

## Common mistakes

- Assuming `@PathVariable String name` always fails with 500—that only happens if your compiler setup omits `-parameters` (Spring Boot's parent POM enables `-parameters` by default).
- Putting a required fee only in the path and calling it a filter. The fee is not the item's name.
- Forgetting `defaultValue` or `required = false` on `@RequestParam` / `@RequestHeader` when a key or header is optional, causing a 400 error.
- Expecting `/desk/Meera` to hit a method mapped only to `/desk`.
- Returning the int from `fee` and being surprised it still becomes text. The body is text either way.
- Two servers in one program fighting for a fixed port. These programs use port 0 and one call each.

## Summary

- **Path.** `@PathVariable` binds a URL segment (`/desk/Meera` -> `Meera`).
- **Query.** `@RequestParam` binds a key after `?` (`/fee?rupees=40` -> `40`).
- **Header.** `@RequestHeader("X-Client-Id")` reads HTTP header metadata cleanly with optional `defaultValue`.
- **`-parameters`.** `spring-boot-starter-parent` compiles with `-parameters` (JDK 8+ parameter names preserved), so a 500 from omitting `"name"` is compiler-setup-specific.
- **Status.** Normal returns default to 200. Choosing 201 or 404 is the next chapter.

Next, `ResponseEntity` sets the status, and a request body carries the posted text.

## Practice

1. You call GET `/desk/Rahul` on `DeskPath`. What is printed, and would `@PathVariable String name` work under `spring-boot-starter-parent`?

:::answer
Rahul is printed. Yes, @PathVariable String name works under spring-boot-starter-parent because it compiles with -parameters by default, preserving parameter names in bytecode; writing @PathVariable("name") is only needed for compiler setups that omit -parameters.
:::

2. A method has `@RequestHeader(value = "X-Client-Id", defaultValue = "unknown") String clientId`. What does it return if the request sends `X-Client-Id: mobile-app`, and what if the header is omitted?

:::answer
It returns "mobile-app" when the header is sent, and "unknown" when omitted because defaultValue is provided (avoiding a 400 Bad Request).
:::

## Interview Q&A

:::qa
When do you use @PathVariable vs @RequestParam vs @RequestHeader?
---
Use @PathVariable to identify a specific resource in the URL path (/desk/Meera), @RequestParam for query filters, pagination, or options after ? (/fee?rupees=40), and @RequestHeader for request metadata like X-Client-Id or correlation IDs.
:::

:::qa
Does omitting the name in @PathVariable String name always cause a 500 error?
---
No—that 500 error is compiler-setup-specific. Spring Boot's parent POM (spring-boot-starter-parent) compiles with -parameters by default (preserving JDK 8+ parameter names in .class files), so @PathVariable String name works directly. A 500 only happens when a build compiles without -parameters; adding ("name") makes it work everywhere.
:::

:::qa
What does Boot do with rupees=40?
---
The query value is text. The parameter type is int. Boot parses 40 and passes the int. The method turns it back into a string for the body. The printed line is 40. A value that is not an int fails the request with 400 before the method runs.
:::

:::qa
Why are these two programs separate?
---
Each lesson call starts one server, makes one request, and closes the context. DeskPath does not contain the fee mapping. FeeParam does not contain the desk mapping. Splitting them here keeps the path lesson and the query lesson from sharing a port or a class.
:::

:::qa
What is still not in this chapter?
---
A status other than 200, a request body, and JSON. ResponseEntity is next. A posted string comes after that. A record that becomes {"name":"Meera","fee":40} is the Jackson chapter.
:::

### Say this in the interview:

- "Use `@PathVariable` for resource identity in the URL path, `@RequestParam` for query filters after `?`, and `@RequestHeader` for HTTP metadata headers."
- "Omitting the name in `@PathVariable String id` only throws a 500 if compiled without `-parameters`; `spring-boot-starter-parent` enables `-parameters` by default so JDK 8+ parameter names are preserved."
- "Add `defaultValue` or `required = false` on `@RequestParam` and `@RequestHeader` so missing optional inputs return a fallback instead of a 400 Bad Request."
