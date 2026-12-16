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

A method that only runs inside `main` cannot answer a browser or another program. The library desk has to listen. An interviewer wants `@RestController`, `@GetMapping`, and the difference between the status and the body. Where you'll see this in a real job: a GET to `/desk` returns the name Meera with status 200, and a GET to `/hours` returns open. Both are still text.

## Definition

HTTP is the request a client sends to a server. GET is one method of that request, a read. A path is the address of the request, such as `/desk`. A controller is a bean whose methods answer HTTP. A bean is one object the framework manages. `@RestController` marks the class. `@GetMapping` marks the method that runs for a GET on that path. The method's return value is the body. The body is the text the caller reads. The status is a number. When you leave it unset, the status is 200. 200 means the method finished in the normal way.

Tiny example: GET `/desk` prints status 200 and body Meera.

## How it works

### The method is the answer

`HelloDesk` is `@SpringBootApplication` and `@RestController`. Boot starts an embedded server because this program leaves the web type off `none`. Embedded means the server runs inside this process. `server.port` is `0`, so the server picks a free port. A port is the number the server listens on. `0` asks the operating system for a free number. `local.server.port` is that port after `run` returns. `HttpClient` calls `http://127.0.0.1` on that port. `127.0.0.1` is this machine. The call stays on this machine. The sample does not depend on a port you chose in advance, so two programs do not fight over 8080.

`@GetMapping("/desk")` runs `desk()` for GET `/desk`. The method returns the string Meera. Because the class is a `@RestController`, that string is the body. It is separate from a view name. A view is a page template the server looks up when it builds HTML. The client prints the status, then the body. The lines are 200 and Meera.

`OpenDesk` is the same shape on `/hours`. The method returns open. The lines are 200 and open. Two mappings are two methods. The path is the choice. A second class is a second process, so the two servers do not share a port and do not collide. `/desk` and `/desk/` are different paths. The mapping must be the path the client calls.

The quiet properties leave the banner and the logs off. They leave the web type off `none`. Setting `none` would remove the port, and the client would fail. Logging off does not hide a 500 in these programs, because the client prints the status. A 500 would show up as 500, and the build would miss 200. 500 means an error inside the method. 404 means no method on that path. These programs do not call a 404.

### Not JSON yet

The body is a Java `String`. The next chapters add a path variable, a request parameter, and a status you choose. A path variable is a piece of the path, such as a name. A request parameter is a value after `?` in the URL. JSON, a record turned into text with braces, is its own chapter. JSON is text that writes an object with braces and names. If this method returned a record, Boot would write JSON. You would be using a library you have not studied. Return text until that chapter. The output stays a word.

`@Controller` without `Rest` looks for a page template. `@RestController` writes the return value into the response. A response is the reply the server sends. This course writes the value. HTML built on the server is a different stack. A stack is another set of tools.

| | @RestController | @Controller | a main print |
| --- | --- | --- | --- |
| What it is | Methods write the HTTP body | Methods name a view | A line on the process output |
| Syntax | `@GetMapping("/desk")` | the same mapping, plus a view | `System.out.println` |
| When to use | A service another program calls | A page of HTML from a template | A lesson that has no client |
| Performance or memory | One server, one port | One server, plus templates | No socket |
| Common pitfall | Returning a record before you mean JSON | Expecting the string to be the body | Thinking a print is an HTTP response |

Which one should you pick? For this course, `@RestController` and a `String`. The client in `main` shows the status and the body with no browser. A real caller is the same HTTP, from another machine. The port is fixed, from config, in place of `0`. The sample uses `0` so the output stays the status and the body.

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

- **Controller.** `@RestController` writes the return value as the body.
- **GET.** `@GetMapping("/desk")` answers GET `/desk` with Meera.
- **Status.** A normal return is 200. The sample prints the status, then the body.
- **Hours.** `/hours` returns open, the same shape, a second path.
- **Text.** The body is a string. JSON is a later chapter.

The next chapter is Spring MVC. It shows a view name beside a body. After that, the name can sit in the path.

## Practice

1. What does `HelloDesk` print for GET `/desk`?

:::answer
200, then Meera. The status is the default for a method that finishes in the normal way. The body is the string desk() returns. The server port is chosen at startup and is absent from the print.
:::

2. `OpenDesk` maps `/hours`. What is printed, and why is the body open?

:::answer
200, then open. The path /hours calls hours(), which returns open. /desk is a different method in a different program. The status is still 200 because the method returns in the normal way.
:::

## Interview Q&A

:::qa
What does @RestController change?
---
It is a controller whose return value is the HTTP body. HelloDesk returns Meera and the client prints 200 then Meera. A plain @Controller looks for a view name and leaves the string out of the body. This course uses RestController because the caller wants the text, separate from an HTML template. The class is also a bean, started by the same scan as the earlier components.
:::

:::qa
Why is the port 0?
---
Port 0 asks the operating system for a free port. local.server.port is that number after the server starts. The client uses it and does not print it. Two samples can run without fighting over 8080. A deployed service uses a fixed port from config, in place of 0. The sample uses 0 so the output stays the status and the body.
:::

:::qa
What is the difference between the status and the body?
---
The status is the number, 200 in these programs. The body is the text, Meera or open. Callers branch on the status and read the body for the value. Printing only the body would hide a 500. These programs print both. A later chapter sets a status other than 200 with ResponseEntity. Until then, a normal return is 200.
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
