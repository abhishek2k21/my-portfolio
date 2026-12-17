---
title: "Microservices"
slug: microservices
section: spring
description: "Order app apna data rakhti hai aur pay ko RestClient se call karti hai. Timeout aur bounded retry us call ko rokte hain."
tags: ["microservices", "restclient", "retry"]
code: none
template: concept
---

## Why it matters

Order aur pay ek hi process mein hon to pay ka atakna order ko bhi rok sakta hai. Alag app apna data rakhti hai aur doosri app se HTTP par baat karti hai. Bina timeout ke woh call der tak latki rehti hai. Interviewer apna database, gateway, aur retry ka farak poochta hai. Asli job mein order JSON `placed` lautata hai, pay JSON `paid` lautata hai, aur fail par retry teen attempts par rukta hai.

## Definition

Microservice ek app hai jo ek kaam karti hai, us kaam ka data khud rakhti hai, aur doosri app se network par baat karti hai. English mein ise microservice kehte hain. Monolith ek app hai jisme order aur pay dono methods ek hi process mein rehte hain. Yahan saajhi boundary HTTP call hai. Order pay ki table par SQL nahi chalata.

Chhota example: order endpoint `{"orderId":"order-12","status":"placed"}` lautata hai. Pay endpoint `{"orderId":"order-12","status":"paid"}` lautata hai.

## How it works

### Har service apna data rakhti hai

Monolith mein order aur pay ek process ke methods hain aur aksar ek hi database hai. Pay ruk jaaye to wahi process order ko bhi rok sakti hai. Microservice mein order app sirf orders rakhti hai. Pay app sirf charges rakhti hai. Order ka database order ki rows rakhta hai. Pay ka database charge ki rows rakhta hai. Koi doosre ki table par `INSERT` nahi karta.

Saajha database isliye bura maalik hai kyunki pay ek column badle to order ki query toot sakti hai. Do processes hon aur data ka ek hi owner ho to boundary dhundhli ho jaati hai. Network call hi saajhi rekha rehni chahiye. Order apni row `placed` ke saath likhta hai. Pay apni row `paid` ke saath likhta hai. Beech mein chhota JSON jaata hai. Koi method `placed` ya `paid` ko sirf `println` se nahi banata. Woh text endpoint ki body hai.

API gateway ek front door hai. Client paanch hosts yaad nahi rakhta. Woh gateway ko call karta hai, aur gateway order ya pay tak request ko aage bhejta hai. Gateway order ki rows ka maalik nahi hai. Woh route karta hai. Data us service ke paas rehta hai jo use likhti hai. Doosra front door bana doge to client ko pata nahi chalega kaun si door sach hai.

### Timeout connect aur read alag hain

`SimpleClientHttpRequestFactory` dono waits rakhti hai. `setConnectTimeout(Duration.ofMillis(200))` socket khulne ka wait hai. Pay ka host accept na kare to call 200 milliseconds par fail ho jaati hai, der tak latakne ki jagah. `setReadTimeout(Duration.ofMillis(500))` response ke bytes ka wait hai, connection ke baad. Pay socket accept kar le aur phir body na bheje to call 500 milliseconds par fail ho jaati hai. Dono ko ek number mat banao. Connect fail ka matlab peer mila hi nahi. Read fail ka matlab peer mila aur jawab adhoora raha.

`RestClient.builder()` base URL `http://pay.internal` lagata hai aur `requestFactory(factory)` yahi waits lagata hai. Order `post().uri("/charges")` se charge bhejta hai. `retrieve().body(String.class)` pay ka JSON text lautata hai. Spring Boot 3 yeh `RestClient` apne web stack mein rakhta hai. `FeignClient` bhi wahi HTTP call likh sakta hai. Is chapter ka code `RestClient` hai, kyunki timeout factory par seedha dikhta hai.

### Andha while outage ko aur bura banata hai

Pay pehle se fail ho raha ho aur order `while` se turant dubara call kare, to har fail par aur load usi pay par girta hai. Woh extra load outage ko aur bura bana deta hai. Jo service sanbhal nahi pa rahi, use aur requests milti hain. Loop ka koi max nahi hota, isliye callers ki sankhya badhte hi pay aur dabta hai.

Usual practice bounded retry hai, exponential backoff ke saath. `RetryConfig.custom().maxAttempts(3)` teen tries ke baad rukta hai. Pehli call bhi attempt mein ginti hai. `intervalFunction(IntervalFunction.ofExponentialBackoff(200, 2))` wait ko 200 milliseconds se shuru karta hai aur multiplier 2 se badhata hai. Beech ka wait agle try se pehle hota hai, turant ke `while` ki tarah nahi. Jitter us wait ko thoda aage peeche karta hai taaki kai callers ki retries ek hi pal par na giren. Ek saath girne se pay ko phir se ek jhatka milta hai. Jitter us jhatke ko failata hai.

| | Monolith | Microservice |
| --- | --- | --- |
| Kya hai | Order aur pay ek process | Har app apna kaam aur apna data |
| Syntax | Ek method doosre method ko call kare | `RestClient` se `POST /charges` |
| Kab use karo | Ek chhoti app, ek database | Alag release, alag fail |
| Speed ya memory | Call process ke andar | Network, timeout 200 aur 500 ms |
| Common pitfall | Pay ruke to order bhi ruke | Andha `while` pay par aur load daale |

Alag release chahiye ho to microservice chuno, kyunki har app apna data rakhti hai aur call timeout aur teen attempts par rukti hai.

Yeh page server start nahi karti.

## Example

Order endpoint kaun sa JSON lautayega, `placed` ya `paid`, yeh pehle guess karo.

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

Neeche ka JSON sample hai, endpoint ki body ka.

```output
{"orderId":"order-12","status":"placed"}
```

`place` order ki row ka view lautata hai. Status `placed` hai, kyunki pay abhi charge likhega. Yeh `println` ka fixed shabd nahi hai. Yeh woh text hai jo `POST /orders` ki body mein jaata hai. Order apni row ka maalik hai.

Ab order pay ko call karta hai. Connect 200 ms hai aur read 500 ms hai. Pay kaun sa JSON lautayega, yeh pehle guess karo.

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

Factory connect aur read alag set karti hai. `RestClient` `http://pay.internal/charges` par `Charge` bhejta hai. Pay apni row likh kar `paid` lautata hai. Order us table ko khud nahi likhta. Socket 200 ms mein na khule, ya body 500 ms mein na aaye, to call fail ho jaati hai.

Retry ka config teen attempts aur backoff dikhata hai.

```java
import io.github.resilience4j.core.IntervalFunction;
import io.github.resilience4j.retry.RetryConfig;

RetryConfig config = RetryConfig.custom()
    .maxAttempts(3)
    .intervalFunction(IntervalFunction.ofExponentialBackoff(200, 2))
    .build();
```

`maxAttempts(3)` teen tries ke baad rukta hai. Backoff 200 milliseconds se shuru hota hai aur multiplier 2 se badhta hai. Jitter un waits ko faila deta hai taaki retries ek saath na giren. Andha `while` yeh rukawat nahi rakhta, isliye pay par load badhta rehta hai.

Khud try karo. Pay ki table par order seedha `INSERT` kare to boundary kahan tut jaati hai?

:::answer
Boundary tab tut jaati hai jab order pay ke data ka maalik ban jaaye. Column badalne par order ki query toot sakti hai. Sahi boundary HTTP hai. Order `RestClient` se `/charges` call karta hai aur pay apni row khud likhta hai. Gateway sirf front door hai. Woh rows ka maalik nahi hai.
:::

## Common mistakes

- Order aur pay ko ek hi database par rakhna, phir column badalne par doosri app ki query tod dena.
- Connect timeout aur read timeout ko ek hi number samajh lena. Pehla socket hai, doosra body hai.
- Fail par turant `while` chalana. Woh load pay par aur daalta hai aur outage ko aur bura banata hai.
- Retry ko bina max attempts ke chhod dena. Teen tries ke baad call rukni chahiye.
- Gateway ko data ka maalik bana dena. Woh ek front door hai, rows service ke paas rehti hain.

## Summary

- **Apna data.** Order orders likhta hai aur pay charges likhta hai, kisi doosri table par SQL nahi.
- **RestClient.** Order `POST /charges` karta hai, connect 200 ms aur read 500 ms ke saath.
- **JSON.** Order `placed` lautata hai aur pay `paid` lautata hai, dono endpoint ki body hain.
- **Retry.** `maxAttempts(3)` aur exponential backoff andhe `while` ki jagah rehte hain.
- **Gateway.** Ek front door client ko route dikhata hai, aur rows ki maalki service ke paas rehti hai.

Agla course Low Level Design hai, jahan chhoti classes aur unke rules likhe jaate hain.

## Practice

1. Pay ka host socket accept na kare to kaun sa timeout call ko fail karta hai?

:::answer
Connect timeout fail karta hai, `Duration.ofMillis(200)`. Socket khula hi nahi, isliye read timeout ki baari aati hi nahi. Read timeout tab kaam karta hai jab connection ban chuka ho aur body 500 milliseconds mein na aaye. Dono waits `SimpleClientHttpRequestFactory` par alag set hote hain.
:::

2. Pay pehle se fail ho aur order turant `while` chalaye to outage par kya asar padta hai?

:::answer
Har fail par aur requests usi pay par jaati hain. Pay pehle se sanbhal nahi pa raha, isliye extra load outage ko aur bura bana deta hai. `RetryConfig` `maxAttempts(3)` par rukta hai. `ofExponentialBackoff(200, 2)` wait ko badhata hai, aur jitter retries ko ek hi pal par girne se bachata hai.
:::

## Interview Q&A

:::qa
Microservice aur monolith mein farak kya hai?
---
Monolith mein order aur pay ek process ke methods hain, aksar ek database ke saath. Pay ruke to order bhi ruk sakta hai. Microservice mein har app apna data rakhti hai. Order orders likhta hai aur pay charges likhta hai. Beech mein HTTP call hai, saajhi table nahi. Gateway us call ka front door ho sakta hai, data ka maalik nahi.
:::

:::qa
Connect timeout aur read timeout alag kyun hain?
---
Connect timeout socket khulne ka wait hai. Pay accept na kare to call 200 milliseconds par fail hoti hai. Read timeout uske baad body ka wait hai. Pay connection rakh kar bytes na bheje to call 500 milliseconds par fail hoti hai. Dono `SimpleClientHttpRequestFactory` par set hote hain aur `RestClient.builder().requestFactory` unhe use karta hai.
:::

:::qa
Andha while retry bura kyun hai?
---
Pay pehle se fail ho raha ho to turant ka `while` us par aur load daalta hai. Woh extra load outage ko aur bura bana deta hai, kyunki loop rukta nahi. Bounded retry `maxAttempts(3)` par rukta hai. `IntervalFunction.ofExponentialBackoff(200, 2)` wait ko 200 milliseconds se badhata hai. Jitter un retries ko failata hai taaki woh ek hi pal par na giren.
:::

:::qa
API gateway data ka maalik kyun nahi hai?
---
Gateway ek front door hai. Client use call karta hai, aur woh request ko order ya pay tak bhejta hai. Order ki rows order ke database mein rehti hain. Pay ki rows pay ke database mein rehti hain. Gateway un tables par likhe to do apps phir ek hi data share karne lagti hain. Route gateway ka kaam hai. Maalki service ka kaam hai.
:::
