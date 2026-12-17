---
title: "Microservices"
slug: microservices
section: spring
description: "The order app owns its data and calls pay with RestClient. A timeout and a bounded retry limit that call."
tags: ["microservices", "restclient", "retry"]
code: none
template: concept
---

## Why it matters

When order and pay share one process, a stuck pay can stall order as well. A separate app owns its data and talks to the other app over HTTP. Without a timeout that call can hang for a long time. An interviewer asks how a private database, a gateway, and a retry differ. Where you'll see this in a real job, order returns JSON `placed`, pay returns JSON `paid`, and a failure stops the retry after three attempts.

## Definition

A microservice is an app that does one job, keeps that job's data itself, and talks to another app over the network. In English it is called a microservice. A monolith is one app in which the order and pay methods live in the same process. Here the shared boundary is the HTTP call. Order does not run SQL on pay's table.

A small example: the order endpoint returns `{"orderId":"order-12","status":"placed"}`. The pay endpoint returns `{"orderId":"order-12","status":"paid"}`.

## How it works

### Each service owns its data

In a monolith, order and pay are methods of one process and often share one database. If pay stalls, that same process can stall order. In a microservice the order app keeps only orders. The pay app keeps only charges. The order database holds order rows. The pay database holds charge rows. Neither runs `INSERT` on the other's table.

A shared database is a poor owner because a column change in pay can break a query in order. Two processes and one owner of the data make the boundary blurry. The network call should remain the shared line. Order writes its own row with `placed`. Pay writes its own row with `paid`. A small JSON body travels between them. No method builds `placed` or `paid` with only `println`. That text is the body of an endpoint.

An API gateway is one front door. The client does not remember five hosts. It calls the gateway, and the gateway forwards the request to order or to pay. The gateway does not own the order rows. It routes. The data stays with the service that writes it. A second front door leaves the client unsure which door is the real one.

### Connect timeout and read timeout are different

`SimpleClientHttpRequestFactory` holds both waits. `setConnectTimeout(Duration.ofMillis(200))` is the wait for the socket to open. If pay's host does not accept, the call fails at 200 milliseconds instead of hanging. `setReadTimeout(Duration.ofMillis(500))` is the wait for the response bytes, after the connection. If pay accepts the socket and then sends no body, the call fails at 500 milliseconds. Do not fold them into one number. A connect failure means the peer was never reached. A read failure means the peer was reached and the answer stayed incomplete.

`RestClient.builder()` sets the base URL `http://pay.internal` and `requestFactory(factory)` applies these waits. Order sends the charge with `post().uri("/charges")`. `retrieve().body(String.class)` returns pay's JSON text. Spring Boot 3 keeps this `RestClient` in its web stack. A `FeignClient` can write the same HTTP call. The code in this chapter is `RestClient`, because the timeout sits directly on the factory.

### A blind while makes the outage worse

If pay is already failing and order calls it again at once from a `while`, every failure drops more load on that same pay. The extra load makes the outage worse. The service that cannot keep up receives still more requests. The loop has no maximum, so a growing number of callers presses pay harder.

The usual practice is a bounded retry with exponential backoff. `RetryConfig.custom().maxAttempts(3)` stops after three tries. The first call counts as an attempt. `intervalFunction(IntervalFunction.ofExponentialBackoff(200, 2))` starts the wait at 200 milliseconds and grows it with multiplier 2. The wait sits between tries, unlike an immediate `while`. Jitter shifts that wait a little earlier or later so the retries of many callers do not land on the same instant. Landing together gives pay another spike. Jitter spreads that spike out.

| | Monolith | Microservice |
| --- | --- | --- |
| What it is | Order and pay in one process | Each app has its job and its data |
| Syntax | One method calls another method | `RestClient` does `POST /charges` |
| When to use | One small app, one database | Separate releases, separate failures |
| Speed or memory | A call inside the process | Network, timeouts of 200 and 500 ms |
| Common pitfall | A stuck pay stalls order too | A blind `while` adds load on pay |

Choose a microservice when you need a separate release, because each app owns its data and the call stops at a timeout and at three attempts.

This page does not start a server.

## Example

Guess whether the order endpoint returns `placed` or `paid`, before you read the JSON.

```java
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RestController;

record OrderView(String orderId, String status) {}

@RestController
class OrderApi {
    @PostMapping("/orders")
    OrderView place() {
        return new OrderView("order-12", "placed");
    }
}
```

The JSON below is a sample of the endpoint body.

```output
{"orderId":"order-12","status":"placed"}
```

`place` returns the view of the order row. The status is `placed`, because pay still has to write the charge. This is not a fixed word from `println`. It is the text that goes in the body of `POST /orders`. Order owns its row.

Now order calls pay. Connect is 200 ms and read is 500 ms. Guess which JSON pay returns, before you read the next result.

```java
import java.time.Duration;
import org.springframework.http.client.SimpleClientHttpRequestFactory;
import org.springframework.web.client.RestClient;

record Charge(String orderId, int amount) {}

class PayCall {
    String charge() {
        SimpleClientHttpRequestFactory factory = new SimpleClientHttpRequestFactory();
        factory.setConnectTimeout(Duration.ofMillis(200));
        factory.setReadTimeout(Duration.ofMillis(500));
        RestClient pay = RestClient.builder()
            .baseUrl("http://pay.internal")
            .requestFactory(factory)
            .build();
        return pay.post()
            .uri("/charges")
            .body(new Charge("order-12", 100))
            .retrieve()
            .body(String.class);
    }
}
```

```output
{"orderId":"order-12","status":"paid"}
```

The factory sets connect and read apart. `RestClient` sends `Charge` to `http://pay.internal/charges`. Pay writes its own row and returns `paid`. Order does not write that table itself. If the socket does not open in 200 ms, or the body does not arrive in 500 ms, the call fails.

The retry config shows three attempts and backoff.

```java
import io.github.resilience4j.core.IntervalFunction;
import io.github.resilience4j.retry.RetryConfig;

RetryConfig config = RetryConfig.custom()
    .maxAttempts(3)
    .intervalFunction(IntervalFunction.ofExponentialBackoff(200, 2))
    .build();
```

`maxAttempts(3)` stops after three tries. Backoff starts at 200 milliseconds and grows with multiplier 2. Jitter spreads those waits so the retries do not land together. A blind `while` has no such pause, so the load on pay keeps growing.

Try it yourself. If order runs `INSERT` straight on pay's table, where does the boundary break?

:::answer
The boundary breaks when order becomes the owner of pay's data. A column change can then break order's query. The right boundary is HTTP. Order calls `/charges` with `RestClient`, and pay writes its own row. The gateway is only the front door. It does not own the rows.
:::

## Common mistakes

- Keeping order and pay on one database, then breaking the other app's query when a column changes.
- Treating the connect timeout and the read timeout as one number. The first is the socket, and the second is the body.
- Running an immediate `while` on failure. It adds load on pay and makes the outage worse.
- Leaving a retry without a maximum number of attempts. The call should stop after three tries.
- Making the gateway the owner of the data. It is one front door, and the rows stay with the service.

## Summary

- **Own data.** Order writes orders and pay writes charges, with no SQL on the other table.
- **RestClient.** Order does `POST /charges`, with a connect of 200 ms and a read of 500 ms.
- **JSON.** Order returns `placed` and pay returns `paid`, and both are endpoint bodies.
- **Retry.** `maxAttempts(3)` and exponential backoff replace a blind `while`.
- **Gateway.** One front door shows the client a route, and ownership of the rows stays with the service.

The next course is Low Level Design, where small classes and their rules are written down.

## Practice

1. If pay's host does not accept the socket, which timeout fails the call?

:::answer
The connect timeout fails it, `Duration.ofMillis(200)`. The socket never opened, so the read timeout does not get a turn. The read timeout matters after the connection exists and the body does not arrive within 500 milliseconds. Both waits are set separately on `SimpleClientHttpRequestFactory`.
:::

2. Pay is already failing and order runs an immediate `while`. What happens to the outage?

:::answer
Every failure sends more requests to that same pay. Pay already cannot keep up, so the extra load makes the outage worse. `RetryConfig` stops at `maxAttempts(3)`. `ofExponentialBackoff(200, 2)` grows the wait, and jitter keeps the retries from landing on the same instant.
:::

## Interview Q&A

:::qa
What is the difference between a microservice and a monolith?
---
In a monolith, order and pay are methods of one process, often with one database. If pay stalls, order can stall too. In a microservice each app owns its data. Order writes orders and pay writes charges. Between them is an HTTP call, not a shared table. A gateway can be the front door for that call, not the owner of the data.
:::

:::qa
Why are the connect timeout and the read timeout different?
---
The connect timeout is the wait for the socket to open. If pay does not accept, the call fails at 200 milliseconds. The read timeout is the wait for the body after that. If pay holds the connection and sends no bytes, the call fails at 500 milliseconds. Both are set on `SimpleClientHttpRequestFactory`, and `RestClient.builder().requestFactory` uses them.
:::

:::qa
Why is a blind while retry a bad idea?
---
If pay is already failing, an immediate `while` drops more load on it. That extra load makes the outage worse, because the loop does not stop. A bounded retry stops at `maxAttempts(3)`. `IntervalFunction.ofExponentialBackoff(200, 2)` grows the wait from 200 milliseconds. Jitter spreads those retries so they do not land on the same instant.
:::

:::qa
Why is the API gateway not the owner of the data?
---
The gateway is one front door. The client calls it, and it forwards the request to order or to pay. Order rows stay in the order database. Pay rows stay in the pay database. If the gateway writes those tables, the two apps share one pile of data again. Routing is the gateway's job. Ownership is the service's job.
:::
