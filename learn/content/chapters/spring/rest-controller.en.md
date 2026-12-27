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

A method that runs only inside `main` cannot answer a browser or another program—the library desk has to listen for requests over HTTP. Interviewers ask about `@RestController`, `@GetMapping`, and the difference between the status code and the response body. Where you'll see this in a real job: a GET to `/desk` returns the name Meera with status 200, and a GET to `/hours` returns `open`, both as plain text.

## Definition

Think of a restaurant takeout counter versus a dine-in kitchen: a dine-in `@Controller` hands a waiter a template name to plate up an HTML page, whereas `@RestController` hands the caller the food box directly in the HTTP response body. Formally, `@RestController = @Controller + @ResponseBody`—it is a controller stereotype whose methods write their return values straight into the response body instead of looking up a view template. HTTP is the request a client sends to a server, GET is the method used to read from a path such as `/desk`, `@GetMapping` binds that GET path to a method, and the status defaults to `200`, meaning the method finished normally.

Tiny example: GET `/desk` prints status 200 and body `Meera`.

## How it works

### The method is the answer

`HelloDesk` is marked with both `@SpringBootApplication` and `@RestController`. Because `web-application-type` is not set to `none`, Boot starts an embedded server inside this process. Setting `server.port` to `0` asks the operating system for any free port, which you can read from `local.server.port` after `run` returns, so `HttpClient` can call `http://127.0.0.1` (this machine) on that port without two programs fighting over 8080.

`@GetMapping("/desk")` runs `desk()` for GET `/desk` and returns `"Meera"`. Because the class is a `@RestController`, that string goes straight into the HTTP body rather than being treated as a view name (a page template for building HTML). The client prints the status and then the body: `200` and `Meera`.

`OpenDesk` uses the same shape on `/hours`, returning `"open"` so the client prints `200` and `open`. Two mappings are simply two methods chosen by path, and running each sample in its own process ensures the servers never collide on a port. Note that `/desk` and `/desk/` are distinct paths, so the mapping must match what the client calls.

The quiet properties turn off the banner and logs while leaving the web server enabled—setting `web-application-type` to `none` here would remove the port and cause the client to fail. Turning logging off also does not hide a `500` (an error inside your method) or a `404` (no method on that path), because the client prints the status code directly.

### Not JSON yet

Here, the body is a plain Java `String`. The next chapters add path variables (pieces of the path such as a name), request parameters (values after `?` in the URL), and custom status codes. JSON—text representing an object with braces and field names—gets its own chapter; returning a record here would make Boot serialize JSON using a library you have not studied yet, so stick to `String` until then.

A plain `@Controller` without `@ResponseBody` looks up a page template, whereas `@RestController = @Controller + @ResponseBody`, so every method writes its return value directly into the HTTP response body. Server-rendered HTML is a different stack; this course writes values directly.

To get `@RestController`, `@GetMapping`, and the embedded server in `pom.xml`, Spring Boot `4.2.0` uses `spring-boot-starter-webmvc` (whereas Boot 3 used `spring-boot-starter-web`):

```xml
<!-- Spring Boot 4.2.0 (Boot 3 used spring-boot-starter-web) -->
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
- A mapping that does not match the URL the client calls. `/desk` is separate from `/desk/`.

## Summary

- **Controller.** `@RestController = @Controller + @ResponseBody`, so return values write straight to the HTTP body.
- **GET.** `@GetMapping("/desk")` answers GET `/desk` with Meera.
- **Status.** A normal return defaults to 200. The sample prints the status, then the body.
- **Hours.** `/hours` returns open, the same shape, a second path.
- **Text.** The body is a string. JSON is a later chapter.

The next chapter is Spring MVC. It shows a view name beside a body. After that, the name can sit in the path.

## Practice

1. You add `@GetMapping("/status")` returning `"ready"` on a `@RestController`. What status and body does GET `/status` return?

:::answer
Status 200 and body ready. Because @RestController = @Controller + @ResponseBody, the string "ready" is written directly into the response body with the default status 200.
:::

2. If you change `@RestController` to `@Controller` on a class whose method returns `"ready"` without `@ResponseBody`, what happens?

:::answer
Spring treats "ready" as a view name (a template name) rather than response body text. Unless a template named ready exists or you add @ResponseBody, it will not send "ready" as plain body text.
:::

## Interview Q&A

:::qa
What does @RestController equal and what does it change?
---
@RestController = @Controller + @ResponseBody. It marks the class as a web controller bean and applies @ResponseBody to every handler method, so return values go straight into the HTTP response body. A plain @Controller without @ResponseBody treats a returned String as a view name instead.
:::

:::qa
Why is the port 0?
---
Port 0 asks the operating system for a free port. local.server.port is that number after the server starts. The client uses it and does not print it. Two samples can run without fighting over 8080. A deployed service uses a fixed port from config, in place of 0. The sample uses 0 so the output stays the status and the body.
:::

:::qa
What is the difference between the status and the body?
---
The status is the number, 200 in these programs. The body is the text, Meera or open. Callers branch on the status and read the body for the value. Printing only the body would hide a 500. These programs print both. A later chapter sets a status other than 200 with ResponseEntity. Until then, a normal return defaults to 200.
:::

:::qa
Why return text in place of a card object?
---
Boot would turn that object into JSON. JSON is text with braces, and its chapter arrives with Jackson. This chapter's contract is text: Meera and open. Mixing JSON in now would use a library you have not seen, and the output would be braces in place of the word. Stay with String until the chapter that names Jackson.
:::

:::qa
Does logging off hide errors?
---
It hides the server's log lines. It leaves the status the client prints visible. A broken mapping prints 500 or 404 in the sample output, and the build fails because the expected lines are 200 and the body. The quiet properties exist so a banner does not appear above 200. They are separate from a way to swallow a failed request.
:::

### Say this in the interview:

- "`@RestController` is a convenience stereotype equal to `@Controller + @ResponseBody`, writing every handler's return value straight to the HTTP response body."
- "Use `@GetMapping` to bind HTTP GET requests to a path, and remember `/desk` and `/desk/` are distinct paths unless configured otherwise."
- "In Spring Boot 4.2.0, web MVC controllers and the embedded server come from `spring-boot-starter-webmvc` (Boot 3 used `spring-boot-starter-web`)."
