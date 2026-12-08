---
title: "Spring Security aur JWT"
slug: spring-security-jwt
section: spring
description: "Spring Security aur JWT ko ek chhota example se samjho, kyunki pehle token check hota hai, phir role."
tags: ["security","jwt","authorization"]
code: none
---

## Why it matters

food-order API ek hi Spring Boot project hai, aur yeh chapter us hisse ka hai jiska file SecurityConfig.java hai. Cook dosa post karta hai, 120 rupaye, do items: dosa aur sambar. Wahi project baad mein order ko page pe dikhata hai, khaali dish ko reject karta hai, bina token wali request ko mana karta hai, aur purane version wala doosra save bhi mana karta hai. Yeh koi aisi class nahi hai jo sirf ek line print kare. Yeh woh class hai jise Maven test sach mein load karta hai.

## Definition

Spring Boot 4.2 is project ko FoodOrderApplication se start karta hai. Web stack webmvc starter hai, persistence H2 pe Spring Data JPA hai, schema Flyway hai, aur security stateless SecurityFilterChain aur JWT filter hai. SecurityConfig.java usi chain ka woh hissa hai jiska naam is chapter mein hai. Bean woh object hai jo container banata hai. Starter woh jars hain jin se annotation comment nahi rehta, compile hota hai.

:::diagram
title: Filter controller se pehle chalti hai
caption: Filter controller se pehle chalti hai. Bura token request rok deta hai. Achha token controller ko chalne deta hai. Filter khud controller nahi hai.
lane: request | auth filter | token ok | controller
lane: request | auth filter | token bad | stop
:::

## Example

Brute force ek main method hai jo controller banne ka natak karta hai aur status code print karta hai. Better step asli class pe annotation hai, Spring Boot parent ke saath compile. Optimal check learn/projects/food-order ka Maven test hai: woh context boot karta hai, Flyway chalata hai, aur HTTP API ko call karta hai. Agar yeh file project se alag ho jaaye, site build test se pehle hi fail ho jaati hai.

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

 SecurityConfig.java ko ek kitchen ke step ki tarah padho, akeli class ki tarah nahi. Cook caller hai. Token kehta hai cook andar aa sakta hai. Body dish ka naam aur price rupayon mein deti hai, aur item names ki list woh hai jo kitchen plate karega. OrderRequest khaali dish ko OrderService se pehle reject karta hai. OrderService.place transaction kholta hai, KitchenOrder banata hai, har item add karta hai taaki relationship ke dono sides set hon, aur save karta hai. Database row Flyway table kitchen_order hai, aur har plate line order_item hai. Version column 0 se shuru hota hai. OrderResponse id, dish, price, version, aur item names ko ek record mein copy karta hai jise Jackson likh sake. Controller entity return nahi karta. Isliye lazy list safe hai: copy tab hoti hai jab transaction abhi khula hai.

List call woh agla step hai jo test karta hai. Pageable page 0 aur size 10 le ke chalta hai. Repository method JpaRepository ka findAll hai, EntityGraph ke saath jo items ko usi load mein laata hai. Page JSON mein content, totalElements, aur item names hote hain. Agar graph missing ho, open-in-view false DTO ke items padhte hi throw karega, aur test fail hoga.

Security dono calls ke aage baithi hai. SecurityFilterChain stateless hai aur CSRF band hai kyunki client token bhejta hai, cookie nahi. JwtAuthFilter username filter se pehle chalta hai. JwtService HMAC SHA-256 se sign karta hai aur signature ko constant-time compare se check karta hai. Test mein subject claim cook hai, aur authority ROLE_COOK hai. Health woh ek GET hai jo public rehta hai, taaki deploy probe /actuator/health ko bina token ke call kar sake.

Do baad ke checks unhi classes ko imaandaar rakhte hain. MenuService.priceOf cache hota hai, isliye dosa ki doosri call load counter nahi badhati, aur price 120 rehta hai. TicketNotifier.printed async hai, isliye countdown wala thread test thread nahi hai. Version test woh hai jo sabit karta hai @Version decoration nahi hai: committed price change version ko aage karta hai, aur purani instance ka save fail hota hai. SecurityConfig.java us path pe hai chahe jo method aap padh rahe ho woh throw na kare.

## Dry run

Test placesAPagedOrderAndRejectsABlankDish ko is file ke saath chalo. POST /api/orders bina Authorization header ke 401 hai, kyunki entry point missing authentication ko unauthorized se jawab deta hai. Bearer token ke saath POST, JSON mein dish dosa, priceRupees 120, items dosa aur sambar, 201 hai. JSON body mein version 0 hai aur dono item names hain. GET /api/orders?page=0&size=10 ek page laata hai jisme woh dosa hai. Iska matlab items transaction ke andar load hue aur DTO pe copy hue. Khaali dish 400 hai aur error field invalid dish kehta hai. Cache test priceOf("dosa") ko do baar call karta hai, ek load dekhta hai, aur number 120. Async test ek thread name record karta hai jo caller nahi hai. Version test idli save karta hai, doosre transaction mein price badalta hai, aur stale object OptimisticLockingFailureException pe fail hota hai.

## Common mistakes

- SecurityConfig.java ko chapter mein badalna aur learn/projects/food-order ki copy bhoolna. Build dono ko milata hai.
- spring.jpa.open-in-view ko purane default pe chhodna. Yeh project use false karta hai, isliye transaction ke baad lazy list chhuoge to throw hota hai.
- Controller mein har exception pakadna. OrderExceptionHandler hi woh jagah hai jo kharab body ko 400 aur stale version ko 409 banati hai.
- Request ke andar new Thread. TicketNotifier @Async use karta hai, aur pool wohi hai jo Spring start karta hai kyunki application class pe @EnableAsync hai.

## Summary

- SecurityConfig.java food-order Maven project ka source hai, aur site build us project ke tests chalati hai.
- Dosa order price 120 aur items dosa aur sambar ke saath banta hai, aur response version 0 se shuru hota hai.
- Token na ho to 401. Dish khaali ho to 400. Purana @Version wala save fail hota hai.
- Flyway kitchen_order aur order_item banata hai. Hibernate us mapping ko validate karta hai. Woh tables khud nahi banata.
- DTO transaction se bahar jaata hai. Entity, uski lazy items samet, OrderService ke andar rehti hai.

## Practice

1. food-order test SecurityConfig.java ke baare mein kya sabit karta hai?

:::answer
Maven test Spring context boot karta hai aur API call karta hai. SecurityConfig.java us classpath pe hai. 120 wala dosa, items dosa aur sambar, 201 ke saath aata hai, version 0. Agar yeh file sirf comment hoti, test fail hota.
:::

2. Token na ho to status kya hai, aur dish khaali ho to?

:::answer
Bina Authorization header ke POST 401 hai. Token ke saath khaali dish wala POST 400 hai, aur JSON error invalid dish kehta hai. Yeh do alag failures hain. Ek authentication hai. Doosra validation hai.
:::

3. Order ke page pe item names kyun aate hain?

:::answer
OrderService.list read-only transaction ke andar chalta hai, aur OrderRepository.findAll items pe EntityGraph use karta hai. OrderResponse.from names ko transaction khatam hone se pehle copy karta hai. open-in-view false hai, isliye copy wahi honi chahiye.
:::

## Interview Q&A

:::qa
SecurityConfig.java kahan rehta hai?
---
Woh learn/projects/food-order mein rehta hai, aur chapter wahi bytes dikhata hai. Build project file aur fence ko padhta hai aur alag hone pe fail hota hai. Maven test phir us file ko baaki food-order API ke saath compile karta hai.
:::

:::qa
Yeh project kaun se annotations sach mein use karta hai?
---
OrderController RestController hai. OrderService Service hai, Transactional methods ke saath. KitchenOrder Entity hai, Version aur lazy OneToMany ke saath. OrderRepository JpaRepository extend karta hai. SecurityConfig SecurityFilterChain deta hai. JwtAuthFilter JWT filter hai. OrderRequest validation use karta hai. OrderExceptionHandler errors sambhalta hai. OrderResponse Jackson DTO hai. List method Pageable leta hai.
:::

:::qa
Flyway yahan kya karta hai?
---
V1__kitchen_orders.sql kitchen_order aur order_item banata hai. spring.jpa.hibernate.ddl-auto validate hai, isliye Hibernate entities ko un tables se check karta hai aur tables khud nahi banata. Test log kehta hai migration version 1 tak chali.
:::

:::qa
JWT filter faisla kaise karta hai?
---
Woh Authorization padhta hai. Agar value Bearer se shuru ho, JwtService HMAC check karta hai aur sub claim padhta hai. Milta hua token ROLE_COOK wali authentication ban jaata hai. Token na ho to authentication set nahi hoti, aur entry point 401 deta hai.
:::

:::qa
Stale version pe kya fail hota hai?
---
KitchenOrder pe @Version hai. Test idli load karta hai, doosre transaction mein naya price commit karta hai, phir purana object save karta hai. Hibernate purana version dekhta hai aur OptimisticLockingFailureException throw karta hai. Advice us type ko HTTP 409 pe map karti hai.
:::

## Problems

Ab yeh padho. Yeh un libraries ke official pages hain jo yeh project use karta hai.

1. [Spring Boot reference](https://docs.spring.io/spring-boot/reference/index.html)
2. [Spring Framework core](https://docs.spring.io/spring-framework/reference/core.html)
3. [Spring Web MVC](https://docs.spring.io/spring-framework/reference/web/webmvc.html)
4. [Spring Data JPA](https://docs.spring.io/spring-data/jpa/reference/jpa.html)
5. [Transaction management](https://docs.spring.io/spring-framework/reference/data-access/transaction.html)
6. [Servlet security](https://docs.spring.io/spring-security/reference/servlet/architecture.html)
