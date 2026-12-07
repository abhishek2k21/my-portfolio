---
title: "Spring Security and JWT"
slug: spring-security-jwt
section: spring
description: "Learn Spring Security and JWT through a token check and a role check."
tags: ["security","jwt","authorization"]
code: none
---

## Why it matters

The food-order API is one Spring Boot project, and this chapter is the piece named SecurityConfig.java. A cook posts a dosa at 120 rupees with two items, dosa and sambar. The same project later lists that order on a page, rejects a blank dish, refuses a request with no token, and refuses a second save that still carries an old version. You are not looking at a toy class that prints a sentence. You are looking at the class the Maven test actually loads.

## Definition

Spring Boot 4.2 starts this project from FoodOrderApplication. The web stack is the webmvc starter, persistence is Spring Data JPA on H2, the schema is Flyway, and security is a stateless SecurityFilterChain plus a JWT filter. SecurityConfig.java is the part of that chain this chapter names. A bean is an object the container builds. A starter is the set of jars that makes the annotation real instead of a comment.

:::diagram
title: The filter runs before the controller
caption: The filter runs before the controller. A bad token stops the request. A good token lets the controller run. The filter itself is not the controller.
lane: request | auth filter | token ok | controller
lane: request | auth filter | token bad | stop
:::

## Example

Brute force is a main method that pretends to be a controller and prints a status code. The better step is the annotation on the real class, compiled with the Spring Boot parent. The optimal check is the Maven test in learn/projects/food-order: it boots the context, runs Flyway, and calls the HTTP API. If this file drifts away from the project, the site build fails before the test even starts.

```java project:src/main/java/dev/learn/foodorder/config/SecurityConfig.java
package dev.learn.foodorder.config;

import dev.learn.foodorder.security.JwtAuthFilter;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.http.HttpStatus;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.HttpStatusEntryPoint;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

@Configuration
public class SecurityConfig {

    @Bean
    SecurityFilterChain filterChain(HttpSecurity http, JwtAuthFilter jwt) throws Exception {
        return http
                .exceptionHandling(ex -> ex.authenticationEntryPoint(new HttpStatusEntryPoint(HttpStatus.UNAUTHORIZED)))
                .csrf(csrf -> csrf.disable())
                .sessionManagement(session -> session.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
                .authorizeHttpRequests(auth -> auth
                        .requestMatchers("/actuator/health").permitAll()
                        .requestMatchers(HttpMethod.GET, "/api/menu/**").permitAll()
                        .anyRequest().authenticated())
                .addFilterBefore(jwt, UsernamePasswordAuthenticationFilter.class)
                .build();
    }
}
```

```java project:src/main/java/dev/learn/foodorder/security/JwtAuthFilter.java
package dev.learn.foodorder.security;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.io.IOException;
import java.util.List;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

@Component
public class JwtAuthFilter extends OncePerRequestFilter {

    private final JwtService tokens;

    public JwtAuthFilter(JwtService tokens) {
        this.tokens = tokens;
    }

    @Override
    protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain chain)
            throws ServletException, IOException {
        String header = request.getHeader("Authorization");
        if (header != null && header.startsWith("Bearer ")) {
            String subject = tokens.subject(header.substring(7));
            if (subject != null && SecurityContextHolder.getContext().getAuthentication() == null) {
                var auth = new UsernamePasswordAuthenticationToken(
                        subject, null, List.of(new SimpleGrantedAuthority("ROLE_COOK")));
                SecurityContextHolder.getContext().setAuthentication(auth);
            }
        }
        chain.doFilter(request, response);
    }
}
```

Read SecurityConfig.java as one step in a kitchen, not as a lonely class. The cook is the caller. The token says the cook is allowed in. The body names the dish and the price in rupees, and the list of item names is what the kitchen will plate. OrderRequest rejects a blank dish before OrderService runs. OrderService.place opens a transaction, builds a KitchenOrder, adds each item so both sides of the relationship are set, and saves. The database row is the Flyway table kitchen_order, and each plate line is order_item. The version column starts at 0. OrderResponse copies the id, the dish, the price, the version, and the item names into a record Jackson can write. The controller never returns the entity. That is why a lazy list is safe: the copy happens while the transaction is still open.

The list call is the next step the test makes. Pageable carries page 0 and size 10. The repository method is the JpaRepository findAll, with an EntityGraph that fetches items in the same load. The page JSON has content, totalElements, and the item names. If the graph were missing, open-in-view false would throw when the DTO reads the items, and the test would fail.

Security sits in front of both calls. SecurityFilterChain is stateless and turns CSRF off because the client sends a token, not a cookie. JwtAuthFilter runs before the username filter. JwtService signs with HMAC SHA-256 and checks the signature with a constant-time compare. The subject claim in the test is cook, and the authority is ROLE_COOK. Health is the one GET that stays public, so a deploy probe can call /actuator/health without a token.

Two later checks keep the same classes honest. MenuService.priceOf is cached, so the second call for dosa does not increment the load counter, and the price stays 120. TicketNotifier.printed is async, so the thread that counts down is not the test thread. The version test is the one that proves @Version is not decoration: a committed price change moves the version, and saving the old instance fails. SecurityConfig.java is on that path even when the method you are reading is not the one that throws.

## Dry run

Walk the test placesAPagedOrderAndRejectsABlankDish with this file in mind. A POST /api/orders with no Authorization header is 401, because the entry point answers missing authentication with unauthorized. A POST with a Bearer token and the JSON dish dosa, priceRupees 120, items dosa and sambar is 201. The JSON body has version 0 and the two item names. GET /api/orders?page=0&size=10 returns a page whose content includes that dosa, which means the items were loaded inside the transaction and copied onto the DTO. A blank dish is 400 and the error field says invalid dish. The cache test calls priceOf("dosa") twice and sees one load and the number 120. The async test records a thread name that is not the caller. The version test saves idli, updates the price in a second transaction, and the stale object then fails with OptimisticLockingFailureException.

## Common mistakes

- Editing SecurityConfig.java in the chapter and forgetting the copy under learn/projects/food-order. The build compares them.
- Leaving spring.jpa.open-in-view at its old default. This project sets it to false, so a lazy list touched after the transaction throws.
- Catching every exception in the controller. OrderExceptionHandler is the one place that turns a bad body into 400 and a stale version into 409.
- A new Thread inside the request. TicketNotifier uses @Async, and the pool is the one Spring starts because @EnableAsync is on the application class.

## Summary

- SecurityConfig.java is source in the food-order Maven project, and the site build runs that project's tests.
- A dosa order is created with price 120 and the items dosa and sambar, and the response version starts at 0.
- Missing a token is 401. A blank dish is 400. A stale @Version save fails.
- Flyway creates kitchen_order and order_item. Hibernate validates that mapping. It does not invent the tables.
- The DTO is what leaves the transaction. The entity, including its lazy items, stays inside OrderService.

## Practice

1. What does the food-order test prove about SecurityConfig.java?

:::answer
The Maven test boots the Spring context and calls the API. SecurityConfig.java is on that classpath. A dosa at 120 with items dosa and sambar comes back as 201, version 0. The test would fail if this file were only a comment.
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
Which annotations does this project actually use?
---
OrderController is a RestController. OrderService is a Service with Transactional methods. KitchenOrder is an Entity with Version and a lazy OneToMany. OrderRepository extends JpaRepository. SecurityConfig exposes a SecurityFilterChain. JwtAuthFilter is the JWT filter. OrderRequest uses validation. OrderExceptionHandler handles the errors. OrderResponse is the Jackson DTO. The list method takes a Pageable.
:::

:::qa
What does Flyway do here?
---
V1__kitchen_orders.sql creates kitchen_order and order_item. spring.jpa.hibernate.ddl-auto is validate, so Hibernate checks the entities against those tables and does not create them itself. The test log says the migration ran to version 1.
:::

:::qa
How does the JWT filter decide?
---
It reads Authorization. If the value starts with Bearer, JwtService checks the HMAC and reads the sub claim. A matching token becomes an authentication with ROLE_COOK. A missing token never sets an authentication, and the entry point returns 401.
:::

:::qa
What fails on a stale version?
---
KitchenOrder has @Version. The test loads an idli, commits a new price in another transaction, then saves the old object. Hibernate sees the old version and throws OptimisticLockingFailureException. The advice maps that type to HTTP 409.
:::

## Problems

Read these next. They are the official pages for the libraries this project uses.

1. [Spring Boot reference](https://docs.spring.io/spring-boot/reference/index.html)
2. [Spring Framework core](https://docs.spring.io/spring-framework/reference/core.html)
3. [Spring Web MVC](https://docs.spring.io/spring-framework/reference/web/webmvc.html)
4. [Spring Data JPA](https://docs.spring.io/spring-data/jpa/reference/jpa.html)
5. [Transaction management](https://docs.spring.io/spring-framework/reference/data-access/transaction.html)
6. [Servlet security](https://docs.spring.io/spring-security/reference/servlet/architecture.html)
