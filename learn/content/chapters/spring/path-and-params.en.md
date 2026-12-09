---
title: Path and request params
slug: path-and-params
section: spring
description: A path variable is part of the URL. A request parameter sits after the question mark. The name is written in the annotation so the compiler does not have to guess.
tags: [path-variable, request-param]
template: concept
code: java
---

## Why it matters

A method that always returns Meera cannot answer for Rahul. The name has to arrive with the request. A path variable is a piece of the URL that names one item. A query param is a key after the question mark. Interviewers want `@PathVariable` and `@RequestParam`, with the name written in the annotation. Where you'll see this in a real job: GET `/desk/Meera` returns Meera, and GET `/fee?rupees=40` returns 40.

## Definition

A path variable is a piece of the URL that names one item. In `/desk/Meera` that piece is Meera. It names the desk. A query param is a key after the question mark. In `/fee?rupees=40` the key is `rupees` and the value is 40. `@PathVariable("name")` binds the path piece to the method argument. `@RequestParam("rupees")` binds the query key. The string inside the annotation is the name. It is not optional on this build, because the compiler is not asked to keep parameter names.

Both values arrive on the request. Neither one is a fixed return written inside the method.

Tiny example: the path Meera comes back as the body Meera. The query 40 comes back as the body 40.

## How it works

### The name is in the annotation

`@GetMapping("/desk/{name}")` declares a slot called name. `@PathVariable("name")` fills the method argument from that slot. The quotes matter. Without `"name"`, Boot asks the class file for the argument's name. This site's `javac` does not pass `-parameters`. The name is not in the class file. The request fails with 500. Writing the name in the annotation is the fix. `DeskPath` does that. The client calls `/desk/Meera`. The body is Meera.

`FeeParam` uses `@RequestParam("rupees")` on `/fee`. The client calls `/fee?rupees=40`. The argument is an `int`. Boot converts the text 40. The body is the string `"40"`. It prints as 40. A missing `rupees` is a 400 from Boot. The error body includes a timestamp. These programs always send the parameter. The output is only the number. Do not print the default error body. It changes shape. When you want a stand-in for a missing value, the fix is `defaultValue` on the annotation. The sample does not need a default. 40 is the question.

A path variable names one item. That item is which desk, or which card. A query param is a key after the question mark. It carries a modifier, such as how many rupees, or which page. Putting the fee in the path is legal. The fee is not the item's name, so the path is a poor place for it. Putting the student's name only in a query is legal too. The programs pick the split interviewers expect.

### Two programs, two processes

Each program starts its own server on port 0. It closes the context after one call. They do not share memory. `DeskPath` does not know about rupees. `FeeParam` does not know about Meera. That is fine. A later capstone puts both on one controller. Here the lesson is the binding.

The return type is still `String`. Status stays 200. `ResponseEntity` is the next chapter, when you need 201 or 404. JSON is later still. Do not return a record from these methods.

| | path variable | request parameter | hardcoded return |
| --- | --- | --- | --- |
| What it is | A segment of the path | A pair after `?` | A value baked into the method |
| Syntax | `/desk/{name}` and `@PathVariable("name")` | `/fee?rupees=40` and `@RequestParam("rupees")` | `return "Meera"` |
| When to use | Who or which | A filter, a count, a flag | A lesson with one fixed answer |
| Performance or memory | One string from the URL | One conversion from text | No parsing |
| Common pitfall | Omitting the name in the annotation | Printing Boot's error body, which has a timestamp | A method that cannot answer for Rahul |

Which one should you pick? A path variable names one item, so identity goes in the path. A query param is a key after the question mark, so a number that narrows the question goes in the query. Always write the name in the annotation on this course. The compiler flag is not on. The explicit name is easier to read.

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

`/desk/Meera` fills `name`. The method returns that string. The body is Meera. `/fee?rupees=40` fills an int. `Integer.toString` makes the body 40. The name sits inside the annotation in both programs. Drop the quotes and this site's compiler cannot show Boot the words `name` or `rupees`. The status becomes 500. The programs print the body only, because both calls succeed.

Try it yourself. What body does GET `/desk/Meera` produce?

:::answer
Meera. The path variable is bound from the slot {name}. The method returns that string. Rahul in the path would return Rahul. The fee query is the other program.
:::

## Common mistakes

- `@PathVariable` with no `"name"`. The call then fails with 500, because parameter names were not kept.
- Putting a required fee only in the path and calling it a filter. The fee is not the item's name.
- Printing the error JSON Boot sends for a missing parameter. That body contains a timestamp.
- Expecting `/desk/Meera` to hit a method mapped only to `/desk`.
- Returning the int from `fee` and being surprised it still becomes text. The body is text either way.
- Two servers in one program fighting for a fixed port. These programs use port 0 and one call each.

## Summary

- **Path.** A path variable names one item. `/desk/Meera` binds `name`. The body is Meera.
- **Query.** A query param is a key after the question mark. `/fee?rupees=40` binds an int. The body is 40.
- **Name.** The annotation carries `"name"` or `"rupees"`. The compiler flag is off.
- **Split.** Identity stays in the path. A number that narrows the question stays in the query.
- **Status.** Both calls are 200. Choosing 201 or 404 is the next chapter.

Next, `ResponseEntity` sets the status, and a request body carries the posted text.

## Practice

1. GET `/desk/Meera` on `DeskPath`. What is printed?

:::answer
Meera. @PathVariable("name") reads the path piece. The method returns that piece. The status is 200 and is not printed in this program. Without the quoted name, the request fails with 500 on this build.
:::

2. GET `/fee?rupees=40` on `FeeParam`. What is printed, and what is the argument's type?

:::answer
40. The argument is an int. Boot converts the query text. Integer.toString sends it back as the body. A missing rupees parameter is a 400 whose default body includes a timestamp. This program always sends the parameter and prints only 40.
:::

## Interview Q&A

:::qa
When do you use a path variable instead of a request parameter?
---
A path variable is a piece of the URL that names one item. /desk/Meera names the desk. A query param is a key after the question mark. /fee?rupees=40 narrows a question. Both are text on the wire. The path variable returns Meera as the body. The request parameter returns 40. Swapping them is legal. The URL becomes harder to read. Interviewers look for that split.
:::

:::qa
Why does the annotation include the name in quotes?
---
Boot needs the name name or rupees. If you write @PathVariable String name and the class was compiled without -parameters, the name is not in the class file. The request fails with 500. This site compiles that way. @PathVariable("name") and @RequestParam("rupees") write the name in source. That is the fix. DeskPath and FeeParam do that.
:::

:::qa
What does Boot do with rupees=40?
---
The query value is text. The parameter type is int. Boot parses 40 and passes the int. The method turns it back into a string for the body. The printed line is 40. A value that is not an int fails the request before the method runs. The sample sends a number. It does not print the error body, because that body carries a timestamp.
:::

:::qa
Why are these two programs separate?
---
Each lesson call starts one server, makes one request, and closes the context. DeskPath does not contain the fee mapping. FeeParam does not contain the desk mapping. A single controller can hold both. The capstone will. Splitting them here keeps the path lesson and the query lesson from sharing a port or a class. The outputs stay one line each.
:::

:::qa
What is still not in this chapter?
---
A status other than 200, a request body, and JSON. ResponseEntity is next. A posted string comes after that. A record that becomes {"name":"Meera","fee":40} is the Jackson chapter. If you return that record now, you are ahead of the course. Return the string the binding gave you.
:::
