---
title: "Services ke beech sync aur async"
slug: service-calls
section: spring
description: "Services ke beech sync aur async ko ek chhota example se samjho, kyunki payment ka wait aur mail ka event alag faisle hain."
tags: ["sync","async","events"]
code: none
---

## Why it matters

food-order API ek hi Spring Boot project hai, aur yeh chapter us hisse ka hai jiska file KitchenClientConfig.java hai. Cook dosa post karta hai, 120 rupaye, do items: dosa aur sambar. Wahi project baad mein order ko page pe dikhata hai, khaali dish ko reject karta hai, bina token wali request ko mana karta hai, aur purane version wala doosra save bhi mana karta hai. Yeh koi aisi class nahi hai jo sirf ek line print kare. Yeh woh class hai jise Maven test sach mein load karta hai.

## Definition

Spring Boot 4.2 is project ko FoodOrderApplication se start karta hai. Web stack webmvc starter hai, persistence H2 pe Spring Data JPA hai, schema Flyway hai, aur security stateless SecurityFilterChain aur JWT filter hai. KitchenClientConfig.java usi chain ka woh hissa hai jiska naam is chapter mein hai. Bean woh object hai jo container banata hai. Starter woh jars hain jin se annotation comment nahi rehta, compile hota hai.

:::diagram
title: Call tab tak wait karti hai
caption: Orders is call pe payments ka wait karta hai. Payments slow ho to request timeout tak khuli rehti hai. Timeout us wait ki limit hai.
lane: orders | HTTP call | payments
:::

## Example

Brute force ek main method hai jo controller banne ka natak karta hai aur status code print karta hai. Better step asli class pe annotation hai, Spring Boot parent ke saath compile. Optimal check learn/projects/food-order ka Maven test hai: woh context boot karta hai, Flyway chalata hai, aur HTTP API ko call karta hai. Agar yeh file project se alag ho jaaye, site build test se pehle hi fail ho jaati hai.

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

Test placesAPagedOrderAndRejectsABlankDish ko is file ke saath chalo. POST /api/orders bina Authorization header ke 401 hai, kyunki entry point missing authentication ko unauthorized se jawab deta hai. Bearer token ke saath POST, JSON mein dish dosa, priceRupees 120, items dosa aur sambar, 201 hai. JSON body mein version 0 hai aur dono item names hain. GET /api/orders?page=0&size=10 ek page laata hai jisme woh dosa hai. Iska matlab items transaction ke andar load hue aur DTO pe copy hue. Khaali dish 400 hai aur error field invalid dish kehta hai. Cache test priceOf("dosa") ko do baar call karta hai, ek load dekhta hai, aur number 120. Async test ek thread name record karta hai jo caller nahi hai. Version test idli save karta hai, doosre transaction mein price badalta hai, aur stale object OptimisticLockingFailureException pe fail hota hai.

## Common mistakes

- KitchenClientConfig.java ko chapter mein badalna aur learn/projects/food-order ki copy bhoolna. Build dono ko milata hai.
- spring.jpa.open-in-view ko purane default pe chhodna. Yeh project use false karta hai, isliye transaction ke baad lazy list chhuoge to throw hota hai.
- Controller mein har exception pakadna. OrderExceptionHandler hi woh jagah hai jo kharab body ko 400 aur stale version ko 409 banati hai.
- Request ke andar new Thread. TicketNotifier @Async use karta hai, aur pool wohi hai jo Spring start karta hai kyunki application class pe @EnableAsync hai.

## Summary

- KitchenClientConfig.java food-order Maven project ka source hai, aur site build us project ke tests chalati hai.
- Dosa order price 120 aur items dosa aur sambar ke saath banta hai, aur response version 0 se shuru hota hai.
- Token na ho to 401. Dish khaali ho to 400. Purana @Version wala save fail hota hai.
- Flyway kitchen_order aur order_item banata hai. Hibernate us mapping ko validate karta hai. Woh tables khud nahi banata.
- DTO transaction se bahar jaata hai. Entity, uski lazy items samet, OrderService ke andar rehti hai.

## Practice

1. food-order test KitchenClientConfig.java ke baare mein kya sabit karta hai?

:::answer
Maven test Spring context boot karta hai aur API call karta hai. KitchenClientConfig.java us classpath pe hai. 120 wala dosa, items dosa aur sambar, 201 ke saath aata hai, version 0. Agar yeh file sirf comment hoti, test fail hota.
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
OrderController.java kahan rehta hai?
---
Woh learn/projects/food-order mein rehta hai, aur chapter wahi bytes dikhata hai. Build project file aur fence ko padhta hai aur alag hone pe fail hota hai. Maven test phir us file ko baaki food-order API ke saath compile karta hai.
:::

:::qa
TicketNotifier.java kahan rehta hai?
---
Woh learn/projects/food-order mein rehta hai, aur chapter wahi bytes dikhata hai. Build project file aur fence ko padhta hai aur alag hone pe fail hota hai. Maven test phir us file ko baaki food-order API ke saath compile karta hai.
:::

:::qa
MenuService.java kahan rehta hai?
---
Woh learn/projects/food-order mein rehta hai, aur chapter wahi bytes dikhata hai. Build project file aur fence ko padhta hai aur alag hone pe fail hota hai. Maven test phir us file ko baaki food-order API ke saath compile karta hai.
:::

:::qa
MenuService.java kahan rehta hai?
---
Woh learn/projects/food-order mein rehta hai, aur chapter wahi bytes dikhata hai. Build project file aur fence ko padhta hai aur alag hone pe fail hota hai. Maven test phir us file ko baaki food-order API ke saath compile karta hai.
:::

:::qa
application.properties kahan rehta hai?
---
Woh learn/projects/food-order mein rehta hai, aur chapter wahi bytes dikhata hai. Build project file aur fence ko padhta hai aur alag hone pe fail hota hai. Maven test phir us file ko baaki food-order API ke saath compile karta hai.
:::

:::qa
application.properties kahan rehta hai?
---
Woh learn/projects/food-order mein rehta hai, aur chapter wahi bytes dikhata hai. Build project file aur fence ko padhta hai aur alag hone pe fail hota hai. Maven test phir us file ko baaki food-order API ke saath compile karta hai.
:::

:::qa
OrderExceptionHandler.java kahan rehta hai?
---
Woh learn/projects/food-order mein rehta hai, aur chapter wahi bytes dikhata hai. Build project file aur fence ko padhta hai aur alag hone pe fail hota hai. Maven test phir us file ko baaki food-order API ke saath compile karta hai.
:::

:::qa
KitchenClientConfig.java kahan rehta hai?
---
Woh learn/projects/food-order mein rehta hai, aur chapter wahi bytes dikhata hai. Build project file aur fence ko padhta hai aur alag hone pe fail hota hai. Maven test phir us file ko baaki food-order API ke saath compile karta hai.
:::

:::qa
OrderItem.java kahan rehta hai?
---
Woh learn/projects/food-order mein rehta hai, aur chapter wahi bytes dikhata hai. Build project file aur fence ko padhta hai aur alag hone pe fail hota hai. Maven test phir us file ko baaki food-order API ke saath compile karta hai.
:::

:::qa
KitchenClientConfig.java kahan rehta hai?
---
Woh learn/projects/food-order mein rehta hai, aur chapter wahi bytes dikhata hai. Build project file aur fence ko padhta hai aur alag hone pe fail hota hai. Maven test phir us file ko baaki food-order API ke saath compile karta hai.
:::

:::qa
OrderController.java kahan rehta hai?
---
Woh learn/projects/food-order mein rehta hai, aur chapter wahi bytes dikhata hai. Build project file aur fence ko padhta hai aur alag hone pe fail hota hai. Maven test phir us file ko baaki food-order API ke saath compile karta hai.
:::

:::qa
FoodOrderApplication.java kahan rehta hai?
---
Woh learn/projects/food-order mein rehta hai, aur chapter wahi bytes dikhata hai. Build project file aur fence ko padhta hai aur alag hone pe fail hota hai. Maven test phir us file ko baaki food-order API ke saath compile karta hai.
:::

:::qa
OrderService.java kahan rehta hai?
---
Woh learn/projects/food-order mein rehta hai, aur chapter wahi bytes dikhata hai. Build project file aur fence ko padhta hai aur alag hone pe fail hota hai. Maven test phir us file ko baaki food-order API ke saath compile karta hai.
:::

:::qa
KitchenOrder.java kahan rehta hai?
---
Woh learn/projects/food-order mein rehta hai, aur chapter wahi bytes dikhata hai. Build project file aur fence ko padhta hai aur alag hone pe fail hota hai. Maven test phir us file ko baaki food-order API ke saath compile karta hai.
:::

:::qa
SecurityConfig.java kahan rehta hai?
---
Woh learn/projects/food-order mein rehta hai, aur chapter wahi bytes dikhata hai. Build project file aur fence ko padhta hai aur alag hone pe fail hota hai. Maven test phir us file ko baaki food-order API ke saath compile karta hai.
:::

## Problems

Ab yeh padho. Yeh un libraries ke official pages hain jo yeh project use karta hai.

1. [Spring Boot reference](https://docs.spring.io/spring-boot/reference/index.html)
2. [Spring Framework core](https://docs.spring.io/spring-framework/reference/core.html)
3. [Spring Web MVC](https://docs.spring.io/spring-framework/reference/web/webmvc.html)
4. [Spring Data JPA](https://docs.spring.io/spring-data/jpa/reference/jpa.html)
5. [Transaction management](https://docs.spring.io/spring-framework/reference/data-access/transaction.html)
6. [Servlet security](https://docs.spring.io/spring-security/reference/servlet/architecture.html)
