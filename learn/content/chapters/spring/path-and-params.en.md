---
title: Path and request params
slug: path-and-params
section: spring
description: "A path variable is part of the URL and a request parameter sits after the question mark. Writing the name in the annotation is always safe; the unnamed form depends on the compiler -parameters flag."
tags: [path-variable, request-param]
template: concept
code: java
---

## Why it matters

Picture a house address and a note on the door: the address says which house, and the note carries extra detail. In a URL the path is the address and the part after `?` is the extra detail.

A method that always returns `Meera` cannot answer for `Rahul`, because the name has to arrive with the request. A path variable pulls an item's name straight out of the URL, while a query parameter reads a key after the question mark. Interviewers expect you to know `@PathVariable` and `@RequestParam`, including when the parameter name must be written inside the annotation. Where you'll see this in a real job: GET `/desk/Meera` returns `Meera`, and GET `/fee?rupees=40` returns `40`.

## Definition

A path variable is a segment of the URL that identifies one item—in `/desk/Meera`, that segment is `Meera`, naming the desk. A query parameter is a key-value pair after the question mark—in `/fee?rupees=40`, the key is `rupees` and the value is `40`. `@PathVariable("name")` binds the path segment to a method argument, and `@RequestParam("rupees")` binds the query key. Writing the name in quotes inside the annotation is always safe. The unnamed form (`@PathVariable String name`) works only when the class was compiled with the `-parameters` flag — the Spring Boot parent (course Boot 4.2.0, interview baseline Boot 3.x) sets that flag, so it works in a normal Boot project.

Tiny example: the path `/desk/Meera` comes back as the body `Meera`, and the query `?rupees=40` comes back as the body `40`.

## How it works

### The name is in the annotation

`@GetMapping("/desk/{name}")` declares a slot named `name`, and `@PathVariable("name")` fills the method argument from that slot. The quotes are the safe path: without `"name"`, Spring looks for the argument name in the compiled class file. That depends on the compiler setup — the Boot parent compiles with `-parameters`, so in a normal Boot project the name is present and the unnamed form works; in a build without that flag the name is missing and the request fails (typically 500). This course writes the name so the code works on every build, as `DeskPath` does when the client calls `/desk/Meera` and gets `Meera` back.

`FeeParam` uses `@RequestParam("rupees")` on `/fee` so `/fee?rupees=40` binds `40` into an `int` argument, which Boot parses from text and returns as `"40"`. A missing `rupees` parameter causes Boot to return a 400 error whose default body includes a timestamp. These samples always send the parameter so the output stays a clean `40`—if you ever want a fallback for a missing parameter, add `defaultValue` on the annotation instead of printing Boot's timestamped error body.

A path variable identifies one item (which desk or which card), while a query parameter carries a modifier or filter after the question mark (how many rupees, or which page). Putting the fee in the path or the student's name in a query is technically legal, but keeping identity in the path and filters in the query is the clean REST split interviewers look for.

### Two programs, two processes

Each sample starts its own server on port `0` and closes the context after one call, so they do not share memory: `DeskPath` knows nothing about `rupees`, and `FeeParam` knows nothing about `Meera`. A later capstone puts both on one controller; here, the lesson focuses on binding. The return type remains `String` and the status remains `200`, while `ResponseEntity` (for 201 or 404) and JSON arrive in the next chapters.

| | path variable | request parameter | hardcoded return |
| --- | --- | --- | --- |
| What it is | A segment of the path | A pair after `?` | A value baked into the method |
| Syntax | `/desk/{name}` and `@PathVariable("name")` | `/fee?rupees=40` and `@RequestParam("rupees")` | `return "Meera"` |
| When to use | Who or which | A filter, a count, a flag | A lesson with one fixed answer |
| Performance or memory | One string from the URL | One conversion from text | No parsing |
| Common pitfall | Trusting the unnamed form in a build without `-parameters` | Printing Boot's error body, which has a timestamp | A method that cannot answer for Rahul |

Which one should you pick? Put item identity in a path variable and filtering or numeric options in a query parameter, and write the name inside the annotation so the code works with or without `-parameters` (the Boot parent sets that flag, so the unnamed form works there too).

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

`/desk/Meera` fills `name`. The method returns that string. The body is Meera. `/fee?rupees=40` fills an int. `Integer.toString` makes the body 40. The name sits inside the annotation in both programs. Drop the quotes and the result depends on the compiler setup: the Boot parent sets `-parameters`, so a normal Boot project still works, but a build without that flag cannot find the name and the request fails. The programs print the body only, because both calls succeed.

Try it yourself. What body does GET `/desk/Meera` produce?

:::answer
Meera. The path variable is bound from the slot {name}. The method returns that string. Rahul in the path would return Rahul. The fee query is the other program.
:::

## Common mistakes

- `@PathVariable` with no `"name"` in a build without the `-parameters` flag. The Boot parent sets that flag, so the unnamed form works in a normal Boot project; writing the name is safe on every build.
- Putting a required fee only in the path and calling it a filter. The fee is not the item's name.
- Printing the error JSON Boot sends for a missing parameter. That body contains a timestamp.
- Expecting `/desk/Meera` to hit a method mapped only to `/desk`.
- Returning the int from `fee` and being surprised it still becomes text. The body is text either way.
- Two servers in one program fighting for a fixed port. These programs use port 0 and one call each.

## Summary

- **Path.** A path variable names one item. `/desk/Meera` binds `name`. The body is Meera.
- **Query.** A query param is a key after the question mark. `/fee?rupees=40` binds an int. The body is 40.
- **Name.** The annotation carries `"name"` or `"rupees"`, which is safe on every build. The unnamed form needs the `-parameters` flag, which the Boot parent sets.
- **Split.** Identity stays in the path. A number that narrows the question stays in the query.
- **Status.** Both calls are 200. Choosing 201 or 404 is the next chapter.

Next, `ResponseEntity` sets the status, and a request body carries the posted text.

## Practice

1. New input: GET `/desk/Rahul` on the same `DeskPath` method. What is the body?

:::answer
Rahul. `@PathVariable("name")` binds the path piece `Rahul` and the method returns it.
:::

2. New input: GET `/fee?rupees=75`, plus a question — does `@PathVariable String name` without quotes work in a normal Boot project?

:::answer
The body is `75`, because the query text is parsed into an `int`. The unnamed form does work in a normal Boot project, because the Boot parent compiles with the `-parameters` flag; writing the name is still safe on every build.
:::
## Interview Q&A

:::qa
When is a path variable used instead of a request parameter?
---
A path variable identifies one item, like `/desk/Meera`, while a query parameter is a filter or option, like `/fee?rupees=40`. Identity in the path and options in the query is the clean REST split.
:::

:::qa
Why does the annotation carry the name in quotes?
---
Writing the name (`@PathVariable("name")`) is safe on every build. The unnamed form needs the `-parameters` compiler flag, which the Spring Boot parent sets, so it also works in a normal Boot project.
:::

:::qa
What does Boot do with rupees=40?
---
The query value is text and the parameter is an `int`, so Boot parses it and passes a number. A value that is not a number fails with 400 before the method runs.
:::

:::qa
What happens when a request parameter is missing?
---
A required `@RequestParam` that is absent makes Spring answer 400 and the method never runs. For a fallback, set `defaultValue` on the annotation or use `required = false`.
:::

:::qa
What is not in this chapter yet?
---
Choosing your own status comes in ch11 with `ResponseEntity`, and JSON comes in ch12 with Jackson. Until then, return a `String` with status 200.
:::
