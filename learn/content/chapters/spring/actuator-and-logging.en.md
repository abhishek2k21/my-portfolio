---
title: Actuator and logging
slug: actuator-and-logging
section: spring
description: Actuator exposes health and metrics endpoints, and this chapter opens only health.
tags: [actuator, health, logging]
template: concept
code: java
---

## Why it matters

Something outside the process has to know whether the service can answer, without opening the card list. Without one small URL you turn the whole API into the probe.

An interviewer separates health, info, and metrics, and also wants those endpoints closed unless you mean to open them. An endpoint is a URL a client can call.

Where you'll see this in a real job: a load balancer reads only health. A load balancer sends traffic to a process that can answer. `HealthLock` returns `200`, the body status is `UP`, and `/actuator/info` and `/actuator/metrics` are `404`. `DeskLog` writes `desk` for one request, the body is `Meera`, and the counter is `1`. The log line has no clock, so the output stays stable.

## Definition

Actuator exposes health and metrics endpoints. Health says the process can answer. Metrics are numbers, such as how many requests arrived. A log is a line that records one piece of work.

A tiny example: GET `/actuator/health` is `200`, and the JSON contains `"status":"UP"`. Info and metrics are `404` in this chapter.

## How it works

### Health only

`management.endpoints.web.exposure.include=health` means only health is on HTTP. The include list is the set of names that open as URLs. Info and metrics can sit on the classpath and the URL is still `404`. `404` means that path is not mapped. `show-details=never` hides the inner list, and Boot 4.2 still puts groups in the body. `HealthLock` prints the whole body, because this version returns this text:

`{"groups":["liveness","readiness"],"status":"UP"}`

`liveness` means the process is alive. `readiness` means it can take traffic now. Both are UP in this sample, so the top status is `UP`. `HealthUpTest` locks that string, and it asserts that info and metrics are both `404`. Heap, env, and beans are not on the include list. Opening them is wrong, because they show the inside of the process, such as passwords or bean names.

The path is `/actuator/health`. Another path, such as `/health`, is not mapped in this sample. Give the balancer this path, and leave it public. Keep the rest of actuator closed.

### Log level

`DeskLog` sets the root level to `OFF`, so Boot's startup lines do not appear. The package `dev.learn.library` is `INFO`. A level says how much detail to write. The pattern is `%msg%n`, so the time and the thread name do not reach stdout. `log.info("desk")` writes one line, `desk`. The method then returns `Meera`, and `hits()` is `1`. One request, one line, one count. A second request would make the count `2`. This program calls it once.

DEBUG writes every SQL statement and every header. In production keep INFO or WARN. Turn DEBUG on only while you are looking at one bug, then turn it off. ERROR is for a failed action. In this sample the info line is the contract, because it has no clock.

The H2 properties are in `HealthLock` because the actuator classpath also brings JPA. Health does not read those rows. `DeskLog` does not open a database. It is only the web layer and the log. The counter lives in memory and disappears with the process. It is not an uptime store. The next process starts its counter at zero.

| | health | info | metrics |
| --- | --- | --- | --- |
| What it is | Whether the process can answer | A build name or version | Numbers, such as a request count |
| Syntax | `/actuator/health` | `/actuator/info` | `/actuator/metrics` |
| When to use | A balancer and uptime | A deploy note, kept closed | A dashboard, kept closed until it is locked |
| Speed or memory | A small JSON body | A small JSON body | More series, and it can get expensive |
| Common pitfall | Opening details always | Treating it as health | Showing heap and threads in public |

Which one should you pick? Health for the balancer. Info and metrics are `404` in this chapter, on purpose. Open them when something in front of them checks the caller, such as a token. The include list here is only health.

## Example

Health and two closed paths first. Then the line for one request. Guess: `200`, the UP JSON, `404`, `404`, then `desk`, `Meera`, `1`.

```java HealthLock.java run
package dev.learn.library;

import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class HealthLock {
    public static void main(String[] args) throws Exception {
        // Only health is exposed. info stays closed.
        System.setProperty("server.port", "0");
        System.setProperty("spring.main.banner-mode", "off");
        System.setProperty("logging.level.root", "OFF");
        System.setProperty("spring.main.log-startup-info", "false");
        System.setProperty("management.endpoints.web.exposure.include", "health");
        System.setProperty("management.endpoint.health.show-details", "never");
        System.setProperty("spring.datasource.url", "jdbc:h2:mem:health;DB_CLOSE_DELAY=-1");
        System.setProperty("spring.datasource.username", "sa");
        System.setProperty("spring.datasource.password", "");
        System.setProperty("spring.jpa.hibernate.ddl-auto", "create-drop");
        System.setProperty("spring.jpa.open-in-view", "false");
        try (var ctx = SpringApplication.run(HealthLock.class, args)) {
            String port = ctx.getEnvironment().getProperty("local.server.port");
            HttpClient http = HttpClient.newHttpClient();
            HttpResponse<String> health = http.send(
                HttpRequest.newBuilder(URI.create("http://127.0.0.1:" + port + "/actuator/health")).build(),
                HttpResponse.BodyHandlers.ofString());
            System.out.println(health.statusCode());
            System.out.println(health.body());
            HttpResponse<String> info = http.send(
                HttpRequest.newBuilder(URI.create("http://127.0.0.1:" + port + "/actuator/info")).build(),
                HttpResponse.BodyHandlers.ofString());
            System.out.println(info.statusCode());
            HttpResponse<String> metrics = http.send(
                HttpRequest.newBuilder(URI.create("http://127.0.0.1:" + port + "/actuator/metrics")).build(),
                HttpResponse.BodyHandlers.ofString());
            System.out.println(metrics.statusCode());
        }
    }
}
```

**Expected output**

```output
200
{"groups":["liveness","readiness"],"status":"UP"}
404
404
```

```java DeskLog.java run
package dev.learn.library;

import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
class LogDesk {
    private static final Logger log = LoggerFactory.getLogger(LogDesk.class);
    private int hits;
    @GetMapping("/desk")
    public String desk() {
        hits++;
        log.info("desk");
        return "Meera";
    }
    public int hits() { return hits; }
}

@SpringBootApplication
public class DeskLog {
    public static void main(String[] args) throws Exception {
        // The log line has no clock. The counter is the same request.
        System.setProperty("server.port", "0");
        System.setProperty("spring.main.banner-mode", "off");
        System.setProperty("spring.main.log-startup-info", "false");
        System.setProperty("logging.level.root", "OFF");
        System.setProperty("logging.level.dev.learn.library", "INFO");
        System.setProperty("logging.pattern.console", "%msg%n");
        try (var ctx = SpringApplication.run(DeskLog.class, args)) {
            String port = ctx.getEnvironment().getProperty("local.server.port");
            HttpResponse<String> res = HttpClient.newHttpClient().send(
                HttpRequest.newBuilder(URI.create("http://127.0.0.1:" + port + "/desk")).build(),
                HttpResponse.BodyHandlers.ofString());
            System.out.println(res.body());
            System.out.println(ctx.getBean(LogDesk.class).hits());
        }
    }
}
```

**Expected output**

```output
desk
Meera
1
```

`HealthLock` prints the health body the way Boot 4.2 writes it. Info is `404`. Metrics is `404`. `DeskLog` prints the log line, then the response body, then the counter. The pattern has no clock, so `desk` is the same on every run.

Line by line, `HealthLock` GETs health, then info, then metrics, and prints the status. `DeskLog` runs `log.info` on one GET, returns the body `Meera`, and increments `hits`. The three lines come from that one call.

Try it yourself. Why is metrics `404` when actuator is on the classpath?

:::answer
The include list is only health. A metrics class on the classpath does not open the URL. HealthLock prints 404 for GET /actuator/metrics. info is 404 too. The balancer needs only health.
:::

## Common mistakes

- Setting `include=*`. Env and beans leave the process.
- Always showing the full health details. `show-details=never` hides the inner list.
- Leaving the time in the log pattern, so the test fails on every run.
- Leaving the root at DEBUG. Boot's noise joins the output.
- Treating info as health. Info would name a version, not uptime.
- Treating the counter and the log as two requests. Both come from this one GET.

## Summary

- **Health.** The status is `200` and the body status is `UP`, with the groups.
- **Closed.** Info and metrics are `404`, because the include list is only health.
- **Line.** `DeskLog` writes `desk`, with no clock.
- **Count.** That same request has `hits` `1` and the body `Meera`.
- **Level.** Root is `OFF`. The package is `INFO`. DEBUG is not on.

The next chapter puts one jar in an image, and the port comes from the environment.

## Practice

1. What is the status inside the `HealthLock` body, and what are the next two lines?

:::answer
The status is UP, with the groups liveness and readiness. The next line is 404 for info. The line after that is 404 for metrics. Neither is on the include list.
:::

2. Why are the three lines of `DeskLog` in that order?

:::answer
log.info writes desk first, and the pattern is only the message. Then the response Meera is printed. Then hits is 1, because the desk method ran once. There is no second call in this program.
:::

## Interview Q&A

:::qa
Why are health, info, and metrics different?
---
Health says whether the process can take traffic. The HealthLock body status is UP. Info would carry a version or a build name, and here it is 404. Metrics are numbers, such as a request count, and here they are 404 too. Actuator exposes these endpoints, and the include list keeps only health. A balancer needs health. The other two belong behind a check.
:::

:::qa
What do the liveness and readiness groups say?
---
liveness means the process is alive. readiness means it can take traffic now. Boot 4.2 keeps both groups in the health JSON even when details are never. In this sample both are UP, so the top status is UP. The test locks the whole string, so a new group cannot appear quietly.
:::

:::qa
Why is there no time on the log line?
---
The time changes on every run. DeskLog sets the pattern to %msg%n and the root to OFF. The package at INFO writes only desk. Then the body Meera and the count 1 follow. A production pattern includes the time, for the log file. This page's contract is the message, not the clock.
:::

:::qa
Why is DEBUG the wrong production level?
---
DEBUG can write every query and every header, and those can include a token or a password. This chapter's level is INFO, one line per request. The root is OFF so Boot's startup lines stay out of the contract. When one bug is open, turn DEBUG on for that package, then put INFO back. Do not leave it on.
:::

:::qa
Why is it acceptable for health to be public?
---
A balancer reads this path with no token. The body has a status and groups, not cards and not the environment. HealthLock sets details to never. Info and metrics are closed. If health ever included a database password, close it. This sample does not contain that text.
:::
