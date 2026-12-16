---
title: "Microservices"
slug: microservices
section: spring
description: "Microservice ek app hai jo ek kaam aur apna data rakhti hai. Monolith har kaam ek app mein rakhta hai."
tags: ["microservices", "monolith", "gateway"]
code: java
template: concept
---

## Why it matters

Place aur pay ek hi process mein hon to pay ka rukna place ko bhi rok sakta hai. Alag app ek kaam rakhti hai, apna data rakhti hai, aur doosri app se network pe baat karti hai. Pay down ho to caller ek baar rukta hai. Interviewer monolith, apna database, timeout, aur gateway ka farak sunna chahta hai. Asli job mein place `placed` deta hai, pay up ho to `paid` aata hai, aur pay down ho to `stop` aata hai.

## Definition

Microservice ek app hai jo ek kaam aur us kaam ka data rakhti hai, aur doosri app se network pe baat karti hai. Monolith ek app hai jo har kaam rakhta hai. English mein in dono ko microservice aur monolith kehte hain.

Network call hi unke beech ki saajhi boundary hai. Ek doosre ka table nahi likhte.

Chhota example: place `placed` deta hai. Pay up ho to `paid` aata hai. Pay down ho to `stop` aata hai.

## How it works

### Ek kaam, apna data

Monolith mein place aur pay ek hi app ke methods hain, aur ek hi database hai. Pay ruk jaaye, ya usme bug aa jaaye, to wahi process place ko bhi rok sakti hai. Microservice mein order app sirf orders rakhti hai. Pay app sirf payments rakhti hai. Order ka database order ke tables rakhta hai. Pay ka database pay ke tables rakhta hai. Koi doosre ke table pe SQL nahi chalata.

Saajha database isliye galat hai kyunki pay ek column badle to order ki query toot sakti hai. Aapke paas do processes honge aur data ka ek hi owner. Network call hi saajhi boundary rehni chahiye. Order apni row likhta hai. Pay apni row likhta hai. Beech mein sirf ek chhota text jaata hai, placed ke baad charge ka sawal.

### Timeout, aur stop

`RestClient` woh Spring type hai jo doosri app ko call bhejta hai. `SimpleClientHttpRequestFactory` connect timeout aur read timeout rakhta hai. Connect us host ke liye hai jo socket accept hi na kare. Read us host ke liye hai jo socket accept kare aur bytes kabhi na bheje. Limit poori ho to call khatam hoti hai. Caller `stop` print karta hai. Woh pay ko dobara call nahi karta.

Dobara call karna, loop mein, outage ko chhupa deta hai aur threads ko wait pe latka deta hai. Program 2 mein koi loop nahi hai. `charge(false)` pay down ka stand-in hai. Koi socket nahi khulta. `stop` ek baar print hota hai aur method return karti hai.

### Gateway ek darwaza hai

Client order ka host aur pay ka host alag se yaad nahi rakhta. Woh ek host call karta hai. Spring Cloud Gateway woh front door hai. Ek route `/orders` ko order app pe bhejta hai. Doosra route `/payments` ko pay app pe bhejta hai. Client ko har host ki list nahi chahiye. Gateway ke peeche apps badal sakti hain, aur client ka URL wahi rehta hai.

Yeh programs gateway start nahi karte. Program 1 pehle `placed` print karta hai, phir `paid`, kyunki pay up hai. Pehle place, phir charge. Pehle charge karo to aap us card ka paisa le sakte ho jo record hi nahi hua. Program 2 sirf down pay dikhata hai, isliye line `stop` hai. Place ki line us sawal mein nahi hai.

| | monolith | microservices |
| --- | --- | --- |
| Kya hai | Ek app, har kaam, ek database | Ek app, ek kaam, apna database, network call |
| Syntax | Do methods, ek process | `RestClient` call, alag process |
| Kab use karo | Place aur pay ek saath badlen | Pay ka data aur release alag rahe |
| Speed ya memory | Ek process, koi network nahi | Do processes, timeout ke saath ek call |
| Common pitfall | Pay ka bug place ko bhi rok de | Do apps ek hi database share kar len |

Kaun sa chunoon? Jab place aur pay ek saath badlen to ek app rakho, aur jab pay apna data aur apna release maange to alag karo aur call pe timeout rakho taaki down pay `stop` de.

## Example

Place, phir pay up. Dono lines guess karo.

```java PlaceAndPay.java run
public class PlaceAndPay {
    public static void main(String[] args) {
        // order places the card; pay is up, so the charge is paid
        System.out.println(place());
        System.out.println(charge(true));
    }

    static String place() {
        return "placed";
    }

    static String charge(boolean up) {
        if (!up) {
            return "stop";
        }
        return "paid";
    }
}
```

**Expected output**

```output
placed
paid
```

Pehli line order app ka jawab hai. Card record ho gaya. Doosri line pay app ka jawab hai, kyunki `charge(true)` up hai. Order pehle hai, charge baad mein. Koi socket nahi khulta. Dono shabd do kaam ke hain, ek process ke do side effects nahi.

Ab pay down hai. Ek line guess karo. Doosri call nahi honi chahiye.

```java PayDown.java run
public class PayDown {
    public static void main(String[] args) {
        // pay is down, so the caller stops once and does not call again
        System.out.println(charge(false));
    }

    static String charge(boolean up) {
        if (!up) {
            return "stop";
        }
        return "paid";
    }
}
```

**Expected output**

```output
stop
```

`charge(false)` turant `stop` return karta hai. Koi loop nahi hai, isliye `stop` ek baar print hota hai. Timeout ka matlab yahi hai: intezaar ki limit poori hui, jawab nahi aaya, caller ruk gaya. `paid` is path pe nahi aata.

Khud try karo. Pay down hai aur aap `charge` ko do baar call kar do. Is chapter ka program kya karta hai?

:::answer
Woh ek baar `stop` print karta hai aur return kar jaata hai. Doosri call nahi hai. Loop outage ko chhupa deta aur threads ko wait pe latka deta. Timeout ke baad jawab `stop` hai. `paid` tab hai jab pay up ho.
:::

## Common mistakes

- Do apps ko ek hi database pe rakhna. Column badle to doosri app ki query toot-ti hai.
- Timeout ke bina call rakhna. Down pay caller ko hamesha ke liye rok sakta hai.
- Pay down pe loop chalana. Ek `stop` kaafi hai. Doosri call is program mein nahi hai.
- Charge ko place se pehle karna. Paisa us card ka kat sakta hai jo record hi nahi hua.
- Client ko har app ka host dena. Gateway ek front door hai. Yeh programs use start nahi karte.

## Summary

- **Ek kaam.** Microservice ek app hai jo ek job aur uska data rakhti hai. Monolith har job ek app mein rakhta hai.
- **Apna database.** Order apne tables likhta hai. Pay apne tables likhta hai. SQL saajha nahi hota.
- **Timeout.** `RestClient` call ki limit hoti hai. Limit ke baad caller `stop` print karta hai.
- **Ek baar.** Pay down pe loop nahi chalta. `stop` ek line hai.
- **Gateway.** Spring Cloud Gateway ek front door hai. Client har host yaad nahi rakhta.

Agla chapter Low Level Design course hai.

## Practice

1. `PlaceAndPay` kya print karta hai, aur place charge se pehle kyun hai?

:::answer
Pehle `placed`, phir `paid`. Order card record karta hai, phir pay up hone pe charge `paid` deta hai. Pehle charge karo to paisa us card ka kat sakta hai jo record nahi hua. Dono lines do apps ke jawab hain. Koi server start nahi hota.
:::

2. Pay down ho to `PayDown` kya print karta hai, aur doosri call kyun nahi hai?

:::answer
Print `stop` hai. `charge(false)` ek baar woh shabd return karta hai. Loop nahi hai, isliye doosri line nahi aati. Timeout ke baad caller rukta hai. `paid` tab hota jab pay up ho. Yeh print socket ka packet nahi hai.
:::

## Interview Q&A

:::qa
Microservice aur monolith mein farak kya hai?
---
Monolith ek app hai jo place aur pay dono rakhta hai, aksar ek database ke saath. Microservice ek app hai jo ek kaam aur uska data rakhti hai, aur doosri app se network pe baat karti hai. Pay ka bug monolith mein place ko bhi rok sakta hai. Alag app mein order apna table likhta hai aur pay apna. Saajha database woh alagpan khatam kar deta hai.
:::

:::qa
Apna database kyun hai?
---
Order sirf apne tables likhta hai. Pay sirf apne tables likhta hai. Koi doosre pe SQL nahi chalata. Saajha database pe pay ka column badle to order ki query toot sakti hai. Tab do processes hain aur data ka ek owner hai. Network call hi saajhi boundary hai. RestClient us call ko bhejta hai.
:::

:::qa
Timeout ke baad stop kyun, loop kyun nahi?
---
SimpleClientHttpRequestFactory connect timeout aur read timeout rakhta hai. Limit poori ho aur pay ne bytes na bheje, to call khatam hoti hai. Caller stop print karta hai aur dobara call nahi karta. Loop outage ko chhupa deta hai aur threads ko wait pe latka deta. PayDown mein koi loop nahi hai. stop ek baar aata hai.
:::

:::qa
API gateway kya karta hai?
---
Spring Cloud Gateway ek front door hai. Client ek host call karta hai. Ek route /orders ko order app pe bhejta hai, aur doosra /payments ko pay app pe. Client har host ki list nahi rakhta. Yeh programs gateway start nahi karte. Woh placed, paid, aur stop print karte hain, jo apps ke jawab hain.
:::
