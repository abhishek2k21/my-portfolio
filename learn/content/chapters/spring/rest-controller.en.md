---
title: REST controller
slug: rest-controller
section: spring
description: "@RestController and @GetMapping answer an HTTP GET with the body Meera and status 200."
tags: [rest, getmapping, controller]
template: concept
code: java
---

## Why it matters

Picture a bell on a library desk: a visitor rings it, and the desk answers. Here the bell is the HTTP request and the answer is the body.

A method that runs only inside `main` cannot answer a browser or another program—the library desk has to listen for requests over HTTP. Interviewers ask about `@RestController`, `@GetMapping`, and the difference between the status code and the response body. Where you'll see this in a real job: a GET to `/desk` returns the name Meera with status 200, and a GET to `/hours` returns `open`, both as plain text.

## Definition

HTTP is the request a client sends to a server, and GET is the method used to read from a path such as `/desk`. A controller is a managed bean whose methods answer HTTP requests: `@RestController` marks the class, and `@GetMapping` marks the method that runs for a GET on that path. The method's return value becomes the response body (the text the caller reads), while a plain return defaults to status `200` (choosing your own status is ch11), meaning the method finished normally.

Tiny example: GET `/desk` prints status 200 and body `Meera`.

## How it works

### The method is the answer

`HelloDesk` is marked with both `@SpringBootApplication` and `@RestController`. Because `web-application-type` is not set to `none`, Boot starts an embedded server inside this process. Setting `server.port` to `0` asks the operating system for any free port, which you can read from `local.server.port` after `run` returns, so `HttpClient` can call `http://127.0.0.1` (this machine) on that port without two programs fighting over 8080.

`@GetMapping("/desk")` runs `desk()` for GET `/desk` and returns `"Meera"`. Because the class is a `@RestController`, that string goes straight into the HTTP body rather than being treated as a view name (a page template for building HTML). The client prints the status and then the body: `200` and `Meera`.

`OpenDesk` uses the same shape on `/hours`, returning `"open"` so the client prints `200` and `open`. Two mappings are simply two methods chosen by path, and running each sample in its own process ensures the servers never collide on a port. Note that `/desk` and `/desk/` are distinct paths, so the mapping must match what the client calls.

The quiet properties turn off the banner and logs while leaving the web server enabled—setting `web-application-type` to `none` here would remove the port and cause the client to fail. Turning logging off also does not hide a `500` (an error inside your method) or a `404` (no method on that path), because the client prints the status code directly.

### Not JSON yet

Here, the body is a plain Java `String`. The next chapters add path variables (pieces of the path such as a name), request parameters (values after `?` in the URL), and custom status codes. JSON—text representing an object with braces and field names—gets its own chapter; returning a record here would make Boot serialize JSON using a library you have not studied yet, so stick to `String` until then.

A plain `@Controller` without `Rest` looks up a page template, whereas `@RestController` writes the return value directly into the response. Server-rendered HTML is a different stack; this course writes values directly.

### Reading a header: @RequestHeader

Small extra facts travel in request headers, such as the wanted language. `@RequestHeader("X-Lang")` puts that value into a method argument. If the header may be absent, use `required = false` or `defaultValue`, or Spring answers 400.

```java
@GetMapping("/greet")
String greet(@RequestHeader(value = "X-Lang", defaultValue = "hi") String lang) {
    return "lang=" + lang;
}
```

### File upload: MultipartFile

A photo or PDF upload arrives as form-data. `@RequestParam("file") MultipartFile file` gives you the file; you can read `file.getOriginalFilename()` and `file.getSize()`. Size limits come from properties:

```properties
spring.servlet.multipart.max-file-size=2MB
spring.servlet.multipart.max-request-size=5MB
```

```java
@PostMapping("/upload")
String upload(@RequestParam("file") MultipartFile file) {
    return file.getOriginalFilename() + " " + file.getSize();
}
```

Caution: never trust the user's filename and never write the file to disk under that name — path traversal (`../`) and huge files are both risks. Check size and type first, use your own generated name, and see the full storage safety later, after ch25 (security).

### CORS pointer

When a browser blocks a call from another website (another origin), that is CORS. For now just remember the name: `@CrossOrigin` or a global config declares the allowed origins. The full CORS setup is later, after ch25 (security), because wrong CORS is a security hole.

Dependency reminder: this course uses `spring-boot-starter-webmvc` on Boot 4.2.0 (on the Boot 3.x interview baseline the same starter was called `spring-boot-starter-web`). The parent manages versions, so the starter carries no version.

```xml
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-webmvc</artifactId>
</dependency>
```

| | @RestController | @Controller | a main print |
| --- | --- | --- | --- |
| What it is | Methods write the HTTP body | Methods name a view | A line on the process output |
| Syntax | `@GetMapping("/desk")` | the same mapping, plus a view | `System.out.println` |
| When to use | A service another program calls | A page of HTML from a template | A lesson that has no client |
| Performance or memory | One server, one port | One server, plus templates | No socket |
| Common pitfall | Returning a record before you mean JSON | Expecting the string to be the body | Thinking a print is an HTTP response |

Which one should you pick? For this course, use `@RestController` and return a `String`. The client in `main` displays the status and body with no browser needed, just like a real caller over HTTP—except a deployed service uses a fixed port from config instead of `0`.

## Example

Desk, then hours. Guess the lines.

```java HelloDesk.java run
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
public class HelloDesk {
    public static void main(String[] args) throws Exception {
        // port 0 picks a free port; the body is text
        System.setProperty("server.port", "0");
        System.setProperty("spring.main.banner-mode", "off");
        System.setProperty("logging.level.root", "OFF");
        System.setProperty("spring.main.log-startup-info", "false");
        try (var ctx = SpringApplication.run(HelloDesk.class, args)) {
            String port = ctx.getEnvironment().getProperty("local.server.port");
            HttpRequest req = HttpRequest.newBuilder(URI.create("http://127.0.0.1:" + port + "/desk")).build();
            HttpResponse<String> res = HttpClient.newHttpClient().send(req, HttpResponse.BodyHandlers.ofString());
            System.out.println(res.statusCode());
            System.out.println(res.body());
        }
    }

    @GetMapping("/desk")
    String desk() {
        return "Meera";
    }
}
```

**Expected output**

```output
200
Meera
```

```java OpenDesk.java run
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
public class OpenDesk {
    public static void main(String[] args) throws Exception {
        // a second path, still text, still 200
        System.setProperty("server.port", "0");
        System.setProperty("spring.main.banner-mode", "off");
        System.setProperty("logging.level.root", "OFF");
        System.setProperty("spring.main.log-startup-info", "false");
        try (var ctx = SpringApplication.run(OpenDesk.class, args)) {
            String port = ctx.getEnvironment().getProperty("local.server.port");
            HttpRequest req = HttpRequest.newBuilder(URI.create("http://127.0.0.1:" + port + "/hours")).build();
            HttpResponse<String> res = HttpClient.newHttpClient().send(req, HttpResponse.BodyHandlers.ofString());
            System.out.println(res.statusCode());
            System.out.println(res.body());
        }
    }

    @GetMapping("/hours")
    String hours() {
        return "open";
    }
}
```

**Expected output**

```output
200
open
```

`run` starts the server. The client GETs the path. Status 200 is the default for a method that returns in the normal way. The body is the string the method returned. `/desk` is Meera. `/hours` is open. A path with no method would be 404, which these programs do not call. The context closes after the print, which stops the server. A `System.out.println` inside the method is separate from the body. The return value is the body.

Try it yourself. GET `/desk` on `HelloDesk`. What are the two lines?

:::answer
200, then Meera. 200 is the status. Meera is the body, the return value of desk(). The port is chosen at startup and is absent from the output. open is the other program, on /hours.
:::

## Common mistakes

- Setting the web type to `none` and then trying to GET a path.
- Returning a record and expecting the body to be the word Meera. That becomes JSON later.
- Forgetting `@RestController` and wondering why the string is missing from the body.
- Hardcoding port 8080 in two programs that run together. Port 0 avoids that.
- Treating `System.out.println` inside the method as the HTTP body. The return value is the body.
- Writing an uploaded file to disk under the user's filename. Use a generated name and set a size limit.

## Summary

- **Controller.** `@RestController` writes the return value as the body.
- **GET/Hours.** `@GetMapping("/desk")` answers GET `/desk` with Meera; `/hours` returns open, the same shape, a second path.
- **Status.** A normal return is 200. The sample prints the status, then the body.
- **Text.** The body is a string. JSON is a later chapter (ch12).
- **Header/upload/CORS.** `@RequestHeader` reads a header; `MultipartFile` takes an upload, with a size-limit property and no trust in the filename; CORS is a browser call from another origin, with the full setup later, after ch25.

The next chapter is Spring MVC. It shows a view name beside a body. After that, the name can sit in the path.

## Practice

1. New input: a method `@GetMapping("/city")` returns the string `"Pune"`. What are the status and body for GET `/city`?

:::answer
200, then Pune. A plain return defaults to status 200, and the return value is the body.
:::

2. New input: GET `/greet` arrives with no `X-Lang` header, and the method above has `defaultValue = "hi"`. What is the body, and what happens without the default?

:::answer
The body is `lang=hi`, because `defaultValue` stands in for the missing header. Without it, a required header that is absent makes Spring answer 400.
:::
## Interview Q&A

:::qa
What does @RestController change?
---
`@RestController` writes the return value straight into the HTTP body instead of looking up a view name. That is why `/desk` gives body `Meera` with status 200.
:::

:::qa
Why is the port 0?
---
Port 0 asks the operating system for any free port, so samples never fight over 8080. A real service uses a fixed port from config.
:::

:::qa
What is the difference between the status and the body?
---
The status is the number (200 here) that callers branch on, and the body is the text the caller reads. Choosing your own status comes in ch11 with `ResponseEntity`.
:::

:::qa
What do @RequestHeader and MultipartFile do?
---
`@RequestHeader` puts a request header value into an argument, and `defaultValue` covers a missing header. `MultipartFile` gives you an uploaded file, and `spring.servlet.multipart.max-file-size` sets the size limit.
:::

:::qa
What is CORS?
---
CORS is the browser rule that blocks calls from another origin until the server declares allowed origins. The full setup in this course is later, after ch25 (security).
:::
