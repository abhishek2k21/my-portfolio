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

Agar order aur pay ek hi process mein hon, toh pay ke atakne par order bhi ruk sakta hai. Alag app apna data khud rakhta hai aur doosri app se HTTP ke zariye baat karta hai, par bina timeout ke woh call der tak latki reh sakti hai. Interviewer aapse private database, API gateway, aur bounded retry ke beech ka farq poochta hai. Asli job mein: order endpoint JSON `placed` lautata hai, pay endpoint JSON `paid` lautata hai, aur failure par retry teen attempts ke baad ruk jaata hai.

## Definition

Microservice ek aisi independent application hai jo sirf ek kaam karti hai, us kaam ka data khud rakhti hai, aur doosri apps se network par baat karti hai. Iske ulta monolith ek hi app hota hai jisme order aur pay dono ek hi process ke andar chalte hain. Yahan services ke beech ki boundary HTTP call hai—order kabhi pay ki database table par seedha SQL nahi chalata.

Chhota example: order endpoint `{"orderId":"order-12","status":"placed"}` lautata hai, jabki pay endpoint `{"orderId":"order-12","status":"paid"}` lautata hai.

## How it works

### Har service apna data rakhti hai

Monolith mein order aur pay ek hi process ke methods hote hain aur aksar ek hi database share karte hain, isliye pay atakne par order bhi ruk sakta hai. Microservice architecture mein order app sirf orders apni database mein rakhta hai aur pay app sirf charges apni database mein rakhta hai—koi bhi doosre ki table par `INSERT` nahi chalata.

Shared database rakhna isliye kharab hai kyunki agar pay mein ek column badla toh order ki query chupchaap toot sakti hai. Network call ko hi saajhi boundary rakhne se order apni row `placed` ke saath likhta hai aur pay apni row `paid` ke saath, aur dono ke beech sirf ek chhota JSON payload jaata hai.

API gateway ek main darwaze (front door) ki tarah kaam karta hai taaki client ko paanch alag-alag hosts yaad na rakhne padein. Client sirf gateway ko call karta hai aur gateway request ko order ya pay tak route kar deta hai; gateway khud kisi data ka maalik nahi hota, data hamesha usi service ke paas rehta hai jo use likhti hai.

### Connect timeout aur read timeout alag hain

`SimpleClientHttpRequestFactory` dono wait limits alag-alag rakhta hai. `setConnectTimeout(Duration.ofMillis(200))` socket khulne ka wait limit karta hai—agar pay ka host connection accept na kare toh call latakne ke bajay 200 ms mein fail ho jaati hai. `setReadTimeout(Duration.ofMillis(500))` connection banne ke baad response bytes aane ka wait limit karta hai—agar pay socket accept kar le par koi body na bheje toh call 500 ms mein fail ho jaati hai. Dono ko ek number mat banao, kyunki connect failure batata hai ki peer mila hi nahi, jabki read failure batata hai ki peer mila par jawab poora nahi aaya.

`RestClient.builder()` base URL `http://pay.internal` set karta hai aur `requestFactory(factory)` se yeh timeouts lagata hai. Order `post().uri("/charges")` se charge bhejta hai aur `retrieve().body(String.class)` se pay ka JSON text padhta hai. Spring Boot 3 apne web stack mein yeh `RestClient` deta hai; `FeignClient` se bhi wahi HTTP call ho sakti hai, par is chapter mein `RestClient` use hua hai kyunki timeout seedha factory par dikhta hai.

### Andha while outage ko aur bura banata hai

Agar pay pehle se fail ho raha ho aur order ek bina limit wale `while` loop se turant dubara call karne lage, toh har failure usi pareshaan service par aur load daalta hai, jisse chhoti dikkat ek bade outage mein badal jaati hai.

Iska sahi tarika exponential backoff ke saath bounded retry hai. `RetryConfig.custom().maxAttempts(3)` teen tries ke baad ruk jaata hai (pehli call bhi attempt 1 ginti hai), aur `intervalFunction(IntervalFunction.ofExponentialBackoff(200, 2))` wait ko 200 ms se shuru karke har retry par dugna karta hai. Isme jitter jodne se har caller ka wait thoda aage-peeche ho jaata hai taaki sabki retries ek hi pal par pay par na girein.

| | Monolith | Microservice |
| --- | --- | --- |
| Kya hai | Order aur pay ek process | Har app apna kaam aur apna data |
| Syntax | Ek method doosre method ko call kare | `RestClient` se `POST /charges` |
| Kab use karo | Ek chhoti app, ek database | Alag release, alag fail |
| Speed ya memory | Call process ke andar | Network, timeout 200 aur 500 ms |
| Common pitfall | Pay ruke to order bhi ruke | Andha `while` pay par aur load daale |

Alag release chahiye ho toh microservice chuno, kyunki har app apna data khud rakhta hai aur outbound calls timeout tatha teen retry attempts par rukti hain.

Yeh page server start nahi karta.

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
