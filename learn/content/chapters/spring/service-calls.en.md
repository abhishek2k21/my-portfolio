---
title: "Sync and async between services"
slug: service-calls
section: spring
description: "Learn sync versus async between services where payment waits and mail is an event."
tags: ["sync","async","events"]
code: none
---

## Why it matters

The food-order API is one Spring Boot project, and this chapter is the piece named KitchenClientConfig.java. A cook posts a dosa at 120 rupees with two items, dosa and sambar. The same project later lists that order on a page, rejects a blank dish, refuses a request with no token, and refuses a second save that still carries an old version. You are not looking at a toy class that prints a sentence. You are looking at the class the Maven test actually loads.

## Definition

Spring Boot 4.2 starts this project from FoodOrderApplication. The web stack is the webmvc starter, persistence is Spring Data JPA on H2, the schema is Flyway, and security is a stateless SecurityFilterChain plus a JWT filter. KitchenClientConfig.java is the part of that chain this chapter names. A bean is an object the container builds. A starter is the set of jars that makes the annotation real instead of a comment.

:::diagram
title: The call waits until the timeout
caption: Orders waits for payments on this call. If payments is slow, the request stays open until the timeout. The timeout is the cap on that wait.
lane: orders | HTTP call | payments
:::

## Example

Brute force is a main method that pretends to be a controller and prints a status code. The better step is the annotation on the real class, compiled with the Spring Boot parent. The optimal check is the Maven test in learn/projects/food-order: it boots the context, runs Flyway, and calls the HTTP API. If this file drifts away from the project, the site build fails before the test even starts.

```java project:src/main/java/dev/learn/foodorder/config/KitchenClientConfig.java
package dev.learn.foodorder.config;

import java.time.Duration;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.client.SimpleClientHttpRequestFactory;
import org.springframework.web.client.RestClient;

@Configuration
public class KitchenClientConfig {

    @Bean
    RestClient kitchenClient() {
        SimpleClientHttpRequestFactory factory = new SimpleClientHttpRequestFactory();
        factory.setConnectTimeout(Duration.ofMillis(200));
        factory.setReadTimeout(Duration.ofMillis(500));
        return RestClient.builder()
                .baseUrl("http://127.0.0.1:9")
                .requestFactory(factory)
                .build();
    }
}
```

```java project:src/main/java/dev/learn/foodorder/notify/TicketNotifier.java
package dev.learn.foodorder.notify;

import java.util.concurrent.CountDownLatch;
import java.util.concurrent.TimeUnit;
import java.util.concurrent.atomic.AtomicReference;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;

@Service
public class TicketNotifier {

    private final AtomicReference<String> threadName = new AtomicReference<>();
    private final CountDownLatch done = new CountDownLatch(1);

    @Async
    public void printed(Long orderId) {
        threadName.set(Thread.currentThread().getName());
        done.countDown();
    }

    public boolean await() throws InterruptedException {
        return done.await(3, TimeUnit.SECONDS);
    }

    public String threadName() {
        return threadName.get();
    }
}
```

## Dry run

Walk the test placesAPagedOrderAndRejectsABlankDish with this file in mind. A POST /api/orders with no Authorization header is 401, because the entry point answers missing authentication with unauthorized. A POST with a Bearer token and the JSON dish dosa, priceRupees 120, items dosa and sambar is 201. The JSON body has version 0 and the two item names. GET /api/orders?page=0&size=10 returns a page whose content includes that dosa, which means the items were loaded inside the transaction and copied onto the DTO. A blank dish is 400 and the error field says invalid dish. The cache test calls priceOf("dosa") twice and sees one load and the number 120. The async test records a thread name that is not the caller. The version test saves idli, updates the price in a second transaction, and the stale object then fails with OptimisticLockingFailureException.

## Common mistakes

- Editing KitchenClientConfig.java in the chapter and forgetting the copy under learn/projects/food-order. The build compares them.
- Leaving spring.jpa.open-in-view at its old default. This project sets it to false, so a lazy list touched after the transaction throws.
- Catching every exception in the controller. OrderExceptionHandler is the one place that turns a bad body into 400 and a stale version into 409.
- A new Thread inside the request. TicketNotifier uses @Async, and the pool is the one Spring starts because @EnableAsync is on the application class.

## Summary

- KitchenClientConfig.java is source in the food-order Maven project, and the site build runs that project's tests.
- A dosa order is created with price 120 and the items dosa and sambar, and the response version starts at 0.
- Missing a token is 401. A blank dish is 400. A stale @Version save fails.
- Flyway creates kitchen_order and order_item. Hibernate validates that mapping. It does not invent the tables.
- The DTO is what leaves the transaction. The entity, including its lazy items, stays inside OrderService.

## Practice

1. What does the food-order test prove about KitchenClientConfig.java?

:::answer
The Maven test boots the Spring context and calls the API. KitchenClientConfig.java is on that classpath. A dosa at 120 with items dosa and sambar comes back as 201, version 0. The test would fail if this file were only a comment.
:::

2. What is the status when the token is missing, and when the dish is blank?

:::answer
A POST with no Authorization header is 401. A POST with a token and an empty dish is 400, and the JSON error says invalid dish. Those are two different failures. One is authentication. The other is validation.
:::

3. Why does the page of orders include item names?

:::answer
OrderService.list runs inside a read-only transaction, and OrderRepository.findAll uses an EntityGraph on items. OrderResponse.from copies the names before the transaction ends. open-in-view is false, so the copy has to happen there.
:::

## Interview Q&A

:::qa
Where does SecurityConfig.java live?
---
It lives in learn/projects/food-order, and the chapter shows the same bytes. The build reads the project file and the fence and fails if they differ. The Maven test then compiles that file with the rest of the food-order API.
:::

:::qa
Where does OrderController.java live?
---
It lives in learn/projects/food-order, and the chapter shows the same bytes. The build reads the project file and the fence and fails if they differ. The Maven test then compiles that file with the rest of the food-order API.
:::

:::qa
Where does TicketNotifier.java live?
---
It lives in learn/projects/food-order, and the chapter shows the same bytes. The build reads the project file and the fence and fails if they differ. The Maven test then compiles that file with the rest of the food-order API.
:::

:::qa
Where does MenuService.java live?
---
It lives in learn/projects/food-order, and the chapter shows the same bytes. The build reads the project file and the fence and fails if they differ. The Maven test then compiles that file with the rest of the food-order API.
:::

:::qa
Where does MenuService.java live?
---
It lives in learn/projects/food-order, and the chapter shows the same bytes. The build reads the project file and the fence and fails if they differ. The Maven test then compiles that file with the rest of the food-order API.
:::

:::qa
Where does application.properties live?
---
It lives in learn/projects/food-order, and the chapter shows the same bytes. The build reads the project file and the fence and fails if they differ. The Maven test then compiles that file with the rest of the food-order API.
:::

:::qa
Where does application.properties live?
---
It lives in learn/projects/food-order, and the chapter shows the same bytes. The build reads the project file and the fence and fails if they differ. The Maven test then compiles that file with the rest of the food-order API.
:::

:::qa
Where does OrderExceptionHandler.java live?
---
It lives in learn/projects/food-order, and the chapter shows the same bytes. The build reads the project file and the fence and fails if they differ. The Maven test then compiles that file with the rest of the food-order API.
:::

:::qa
Where does KitchenClientConfig.java live?
---
It lives in learn/projects/food-order, and the chapter shows the same bytes. The build reads the project file and the fence and fails if they differ. The Maven test then compiles that file with the rest of the food-order API.
:::

:::qa
Where does OrderItem.java live?
---
It lives in learn/projects/food-order, and the chapter shows the same bytes. The build reads the project file and the fence and fails if they differ. The Maven test then compiles that file with the rest of the food-order API.
:::

:::qa
Where does KitchenClientConfig.java live?
---
It lives in learn/projects/food-order, and the chapter shows the same bytes. The build reads the project file and the fence and fails if they differ. The Maven test then compiles that file with the rest of the food-order API.
:::

:::qa
Where does OrderController.java live?
---
It lives in learn/projects/food-order, and the chapter shows the same bytes. The build reads the project file and the fence and fails if they differ. The Maven test then compiles that file with the rest of the food-order API.
:::

:::qa
Where does FoodOrderApplication.java live?
---
It lives in learn/projects/food-order, and the chapter shows the same bytes. The build reads the project file and the fence and fails if they differ. The Maven test then compiles that file with the rest of the food-order API.
:::

:::qa
Where does OrderService.java live?
---
It lives in learn/projects/food-order, and the chapter shows the same bytes. The build reads the project file and the fence and fails if they differ. The Maven test then compiles that file with the rest of the food-order API.
:::

:::qa
Where does KitchenOrder.java live?
---
It lives in learn/projects/food-order, and the chapter shows the same bytes. The build reads the project file and the fence and fails if they differ. The Maven test then compiles that file with the rest of the food-order API.
:::

:::qa
Where does SecurityConfig.java live?
---
It lives in learn/projects/food-order, and the chapter shows the same bytes. The build reads the project file and the fence and fails if they differ. The Maven test then compiles that file with the rest of the food-order API.
:::

## Problems

Read these next. They are the official pages for the libraries this project uses.

1. [Spring Boot reference](https://docs.spring.io/spring-boot/reference/index.html)
2. [Spring Framework core](https://docs.spring.io/spring-framework/reference/core.html)
3. [Spring Web MVC](https://docs.spring.io/spring-framework/reference/web/webmvc.html)
4. [Spring Data JPA](https://docs.spring.io/spring-data/jpa/reference/jpa.html)
5. [Transaction management](https://docs.spring.io/spring-framework/reference/data-access/transaction.html)
6. [Servlet security](https://docs.spring.io/spring-security/reference/servlet/architecture.html)
