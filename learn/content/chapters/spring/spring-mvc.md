---
title: "Spring MVC"
slug: spring-mvc
section: spring
description: "Controller view name home return karta hai aur Model par Meera rakhta hai. RestController card object ko body banata hai."
tags: ["mvc", "controller", "restcontroller"]
code: none
template: concept
---

## Why it matters

Socho ek bade daftar ka reception desk: har visitor pehle wahi jaata hai, reception sahi kamre ki taraf bhejta hai. Yahan reception ek front object hai aur kamre tumhari methods hain.

Ek request kabhi HTML page maangti hai aur kabhi card object. Agar aap view name ko body samajh lein to caller ko page ki jagah plain text `home` milta hai, aur agar card object ko view name samajh lein to Spring us object ko page ka naam nahi bana sakta. Interview mein view name aur response body ka farak poocha jaata hai. Asli job mein `/home` view name `home` return karta hai aur `Model` par `Meera` rakhta hai, jabki `/cards/{id}` card object ko seedhe body mein likhta hai.

## Definition

Spring MVC har request ko sahi handler method tak le jaata hai. Jo front object har request sabse pehle lekar matching method chunta hai, uska naam `DispatcherServlet` hai. Controller annotation ke hisaab se method ya to view name (woh string jisse page template dhoondha jaata hai) return karti hai, ya body (woh object ya text jise caller seedhe padhta hai): `@Controller` view name deta hai, aur `@RestController` = `@Controller` + `@ResponseBody` hai, isliye woh return value ko body mein likhta hai.

Chhota example: `/home` string `home` return karta hai aur `Model` par `name` `"Meera"` rakhta hai, jabki `/cards/c1` card object return karta hai.

## How it works

### View name page ka naam hai

`@Controller` class un requests ko handle karti hai jinhe HTML page chahiye. `@GetMapping("/home")` GET `/home` ko `home` method se jodta hai, jo `Model` lekar `model.addAttribute("name", "Meera")` ke zariye page ke data mein `name` rakhti hai. `"home"` return karne ka matlab view name dena hai, body ka text nahi—page render hote waqt woh template dhoondha jaata hai aur us par `Meera` dikhaya jaata hai, isliye caller ko HTML milta hai, shabd `home` nahi.

Agar aap return value ko seedhe response mein likh dein, to caller ko page ki jagah bas `home` text milega—yahi farak annotation batati hai. String khud nahi batati ki woh naam hai ya text; `@Controller` use template ka naam maanta hai, isliye method `String` return karti hai aur phir bhi body `home` nahi hoti.

`Model` method ki return value nahi hai, balki woh bag hai jisme page ka data rakha jaata hai. `Meera` ko return string mein joda nahi jaata, balki woh `name` attribute par rehti hai jise page template padhta hai. Poora template likhna is chapter ka kaam nahi hai; yahan bas itna samajhna hai ki view name `home` hai aur data `Meera` hai.

### Body card object hai

`@RestController` matlab `@Controller` + `@ResponseBody`: `@ResponseBody` wala hissa return value ko seedhe response body mein likhta hai, view name nahi dhoondhta. Wahi kaam `@Controller` class par method par `@ResponseBody` lagakar bhi hota hai. `@GetMapping("/cards/{id}")` GET ko us path se jodta hai, aur method path se `id`, holder `Meera`, aur fee `40` ke saath ek `Card` return karti hai. Woh object seedhe body ban jaata hai, isliye caller ko JSON `{"id":"c1","holder":"Meera","fee":40}` milta hai aur koi view name nahi dhoondha jaata.

Agar yahi method `@Controller` par hoti aur `Card` return karti, to Spring ek object ko view name nahi bana sakta kyunki page lookup ek string maangta hai. Isliye card API `@RestController` use karti hai aur page requests `@Controller`—dono kaam ek hi annotation par mat milao.

`@RestController` ke neeche ek plain string bhi body ban jaati hai: agar method `"home"` return kare to caller ko page ki jagah text `home` milta hai. Return value ka matlab class ka naam nahi, balki annotation tay karti hai.

### Ek front object method chunta hai

Flow aisa hai: request pehle `DispatcherServlet` (front controller) par aati hai, woh handler mapping se path aur HTTP method (jaise GET `/home` ya GET `/cards/c1`) ke hisaab se matching method chunta hai, method chalti hai, aur phir ya to view render hota hai (`@Controller`) ya return value body mein likhi jaati hai (`@RestController` = `@Controller` + `@ResponseBody`). Aapko har path ke liye alag servlet nahi banana padta; ek hi front object dispatch karta hai, jabki business rule chuni hui method ke andar rehta hai.

`/home` par `home` method chalti hai (view name `home` aur `Model` par `Meera` ke saath), aur `/cards/c1` par `card` method chalti hai (card object body ke saath). `/missing` par koi mapping nahi hai (woh alag topic hai); yahan view name aur body ka farak hi kaafi hai.

| | @Controller | @RestController |
| --- | --- | --- |
| Kya hai | View name return karta hai | `@Controller` + `@ResponseBody`: object ya text body banta hai |
| Syntax | `return "home"` aur `Model` | `return new Card(...)` |
| Kab use karo | Page, data Model par | Card ka JSON caller ko |
| Speed ya memory | Page banti hai | Object seedha likha jaata hai |
| Common pitfall | Card object ko view name maan lena | String `home` ko page maan lena |

Page chahiye to `@Controller` chuno, aur card ka object seedha chahiye to `@RestController` chuno, kyunki pehla view name deta hai aur doosra body likhta hai.

Yeh page server start nahi karti.

## Example

`/home` caller ko text `home` dega ya view name `home` aur Model par `Meera`, yeh pehle guess karo.

```java
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
class HomeController {
    @GetMapping("/home")
    String home(Model model) {
        model.addAttribute("name", "Meera");
        return "home";
    }
}
```

Neeche ka result sample hai.

```output
view home
name Meera
```

`@Controller` return ko view name maanta hai. String `home` page ka naam hai. `addAttribute` name `Meera` Model par rakhta hai. Caller ko shabd `home` body ki tarah nahi milta. Page us naam se banti hai, aur `Meera` us page ka data hai.

Ab `/cards/c1`. Body card object hogi ya view name, yeh pehle guess karo.

```java
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RestController;

record Card(String id, String holder, int fee) {}

@RestController
class CardController {
    @GetMapping("/cards/{id}")
    Card card(@PathVariable String id) {
        return new Card(id, "Meera", 40);
    }
}
```

```output
{"id":"c1","holder":"Meera","fee":40}
```

`@RestController` `Card` ko body banata hai. Path se id `c1` aati hai. Holder `Meera` hai aur fee `40` hai. Koi view name `Card` nahi dhoondha jaata. Yahi object caller padhta hai. `@Controller` par yahi return page ka naam nahi ban sakta.

Khud try karo. `CardController` ko `@Controller` kar do aur method `"home"` return kare. Caller ko kya milta hai, page ya text?

:::answer
`@Controller` string ko view name maanta hai, isliye `"home"` page ka naam hai aur text body nahi. `@RestController` hota to wahi string body ka text `home` hoti, page nahi. Card object `@RestController` par body hai. Use `@Controller` par view name mat banao.
:::

## Common mistakes

- `@RestController` se `"home"` return karke page ki ummeed rakhna. Caller ko text `home` milta hai.
- `@Controller` se `Card` return karke JSON ki ummeed rakhna. View name ek string hoti hai.
- `Meera` ko return string mein jod dena. Woh Model ke attribute `name` par rehti hai.
- Har path ke liye naya servlet bana dena. Ek front object method chunta hai.
- Yeh bhoolna ki `@RestController` = `@Controller` + `@ResponseBody` hai; ulta rule (Rest = view, Controller = body) galat hai.

## Summary

- **View name.** `@Controller` `/home` par string `home` return karta hai, aur woh page ka naam hai.
- **Model.** `addAttribute` name `Meera` rakhta hai, return string ke andar nahi.
- **Body.** `@RestController` `Card` ko JSON body banata hai, id `c1`, holder `Meera`, fee `40`.
- **Annotation.** `@RestController` = `@Controller` + `@ResponseBody`; wahi string `@Controller` par naam hai aur `@RestController` par text body hai.
- **Chunav.** `DispatcherServlet` path aur HTTP method se method chunta hai, phir view ya body banta hai.

Agla chapter Path aur request params hai, jahan URL ka tukda aur query alag alag aate hain.

## Practice

1. Naya input: `@Controller` class ki method `"profile"` return karti hai aur `Model` par `name` = `"Rahul"` rakhti hai. Caller ko text `profile` milega ya page?

:::answer
Page milega. `@Controller` par `"profile"` view name hai, body ka text nahi, aur `Rahul` Model se page par dikhega.
:::

2. Naya input: `@RestController` class ki method `new Card("c9", "Rahul", 60)` return karti hai. Caller kya padhega?

:::answer
JSON body `{"id":"c9","holder":"Rahul","fee":60}`. `@RestController` = `@Controller` + `@ResponseBody`, isliye object body banta hai, view name nahi.
:::
## Interview Q&A

:::qa
@Controller aur @RestController mein farak kya hai?
---
`@Controller` view name return karta hai aur data `Model` par rakhta hai. `@RestController` = `@Controller` + `@ResponseBody` hai, isliye return value seedha body banti hai.
:::

:::qa
Meera return value mein kyun nahi hai?
---
`home` view ka naam hai aur `Meera` page ka data hai, jo `model.addAttribute("name", "Meera")` se Model par rehta hai. Dono ko jod doge to page ka naam hi bigad jaayega.
:::

:::qa
Card object view name kyun nahi ban sakta?
---
View name ek string hoti hai, jabki `Card` ek object hai. `@ResponseBody` wala `@RestController` use body bana deta hai, isliye card API wahi use karti hai.
:::

:::qa
Request method tak kaise pahunchti hai?
---
Har request pehle `DispatcherServlet` par aati hai, jo path aur HTTP method se matching handler method chunta hai. Method ke baad ya view render hota hai ya return value body mein likhi jaati hai.
:::
