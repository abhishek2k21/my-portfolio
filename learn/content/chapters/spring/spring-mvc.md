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

Ek request kabhi HTML page maangti hai aur kabhi card object. Agar aap view name ko body samajh lein to caller ko page ki jagah plain text `home` milta hai, aur agar card object ko view name samajh lein to Spring us object ko page ka naam nahi bana sakta. Interview mein view name aur response body ka farak poocha jaata hai. Asli job mein `/home` view name `home` return karta hai aur `Model` par `Meera` rakhta hai, jabki `/cards/{id}` card object ko seedhe body mein likhta hai.

## Definition

Spring MVC har request ko sahi handler method tak le jaata hai. Jo front object har request sabse pehle lekar matching method chunta hai, uska naam `DispatcherServlet` hai. Controller annotation ke hisaab se method ya to view name (woh string jisse page template dhoondha jaata hai) return karti hai, ya body (woh object ya text jise caller seedhe padhta hai): `@Controller` view name deta hai, aur `@RestController` return value ko body mein likhta hai.

Chhota example: `/home` string `home` return karta hai aur `Model` par `name` `"Meera"` rakhta hai, jabki `/cards/c1` card object return karta hai.

## How it works

### View name page ka naam hai

`@Controller` class un requests ko handle karti hai jinhe HTML page chahiye. `@GetMapping("/home")` GET `/home` ko `home` method se jodta hai, jo `Model` lekar `model.addAttribute("name", "Meera")` ke zariye page ke data mein `name` rakhti hai. `"home"` return karne ka matlab view name dena hai, body ka text nahi—page render hote waqt woh template dhoondha jaata hai aur us par `Meera` dikhaya jaata hai, isliye caller ko HTML milta hai, shabd `home` nahi.

Agar aap return value ko seedhe response mein likh dein, to caller ko page ki jagah bas `home` text milega—yahi farak annotation batati hai. String khud nahi batati ki woh naam hai ya text; `@Controller` use template ka naam maanta hai, isliye method `String` return karti hai aur phir bhi body `home` nahi hoti.

`Model` method ki return value nahi hai, balki woh bag hai jisme page ka data rakha jaata hai. `Meera` ko return string mein joda nahi jaata, balki woh `name` attribute par rehti hai jise page template padhta hai. Poora template likhna is chapter ka kaam nahi hai; yahan bas itna samajhna hai ki view name `home` hai aur data `Meera` hai.

### Body card object hai

`@RestController` class apni return value ko seedhe response body mein likhti hai. `@GetMapping("/cards/{id}")` GET ko us path se jodta hai, aur method path se `id`, holder `Meera`, aur fee `40` ke saath ek `Card` return karti hai. Woh object seedhe body ban jaata hai, isliye caller ko JSON `{"id":"c1","holder":"Meera","fee":40}` milta hai aur koi view name nahi dhoondha jaata.

Agar yahi method `@Controller` par hoti aur `Card` return karti, to Spring ek object ko view name nahi bana sakta kyunki page lookup ek string maangta hai. Isliye card API `@RestController` use karti hai aur page requests `@Controller`—dono kaam ek hi annotation par mat milao.

`@RestController` ke neeche ek plain string bhi body ban jaati hai: agar method `"home"` return kare to caller ko page ki jagah text `home` milta hai. Return value ka matlab class ka naam nahi, balki annotation tay karti hai.

### Ek front object method chunta hai

Har request `DispatcherServlet` se guzarti hai, jo path aur HTTP method (jaise GET `/home` ya GET `/cards/c1`) padhkar matching mapping wali method chunta hai. Aapko har path ke liye alag servlet nahi banana padta; ek hi front object dispatch karta hai, jabki business rule chuni hui method ke andar rehta hai.

`/home` par `home` method chalti hai (view name `home` aur `Model` par `Meera` ke saath), aur `/cards/c1` par `card` method chalti hai (card object body ke saath). `/missing` par koi mapping nahi hai (woh alag topic hai); yahan view name aur body ka farak hi kaafi hai.

| | @Controller | @RestController |
| --- | --- | --- |
| Kya hai | View name return karta hai | Object ya text body banta hai |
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
- View name aur body ko ek hi annotation par mila dena. Page aur card alag class maangte hain.

## Summary

- **View name.** `@Controller` `/home` par string `home` return karta hai, aur woh page ka naam hai.
- **Model.** `addAttribute` name `Meera` rakhta hai, return string ke andar nahi.
- **Body.** `@RestController` `Card` ko JSON body banata hai, id `c1`, holder `Meera`, fee `40`.
- **Annotation.** Wahi string `@Controller` par naam hai aur `@RestController` par text body hai.
- **Chunav.** Ek front object path aur HTTP method se method chunta hai.

Agla chapter Path aur request params hai, jahan URL ka tukda aur query alag alag aate hain.

## Practice

1. `HomeController.home` kya return karti hai, aur `Meera` kahan rehti hai?

:::answer
Method string `home` return karti hai. `@Controller` use view name maanta hai, body ka text nahi. `Meera` `model.addAttribute("name", "Meera")` se Model par rehti hai. Woh return value mein nahi judi. Page us naam se banti hai aur attribute `name` padhti hai.
:::

2. `CardController` `@RestController` par `Card` return kare to caller kya padhta hai?

:::answer
Caller JSON body padhta hai, `{"id":"c1","holder":"Meera","fee":40}`. Object view name nahi banta. Path se id aati hai. Holder aur fee method ke andar set hote hain. `@Controller` par yahi object page ka naam nahi ban sakta, isliye card wali class `@RestController` hai.
:::

## Interview Q&A

:::qa
@Controller aur @RestController mein farak kya hai?
---
`@Controller` view name return karta hai. `/home` string `home` deta hai aur Model par `Meera` rakhta hai. `@RestController` return value ko body mein likhta hai. `Card` JSON ban kar caller tak jaata hai. Wahi string `home` Rest par text body hai aur Controller par page ka naam hai. Annotation matlab batati hai, string nahi.
:::

:::qa
Meera return value mein kyun nahi hai?
---
`home` view ka naam hai. `Meera` page ka data hai. `model.addAttribute("name", "Meera")` use Model par rakhta hai. Return string mein naam aur data ko jod doge to page ka naam `home Meera` ban jaayega, jo koi template nahi hai. Naam alag rehta hai. Data attribute par rehta hai.
:::

:::qa
Card object view name kyun nahi ban sakta?
---
View name ek string hoti hai, jaise `home`. `Card` ek object hai, id, holder, aur fee ke saath. `@Controller` us object ko page ke naam ki tarah nahi dhoondh sakta. `@RestController` use body bana deta hai. Isliye page wali class aur card wali class alag annotations rakhti hain. Dono kaam ek return type se nahi ho jaate.
:::

:::qa
Request method tak kaise pahunchti hai?
---
Ek front object har request leta hai. Woh path aur HTTP method padhta hai, jaise GET `/home` ya GET `/cards/c1`. Phir woh mapping wali method chunta hai. `/home` view name deta hai. `/cards/c1` card body deta hai. Aap har path ka alag servlet nahi banate. Rule method ke andar likha hota hai.
:::
