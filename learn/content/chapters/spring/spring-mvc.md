---
title: "Spring MVC"
slug: spring-mvc
section: spring
description: "Spring MVC ek request leta hai, ek method chunta hai, aur view ka naam ya body return karta hai."
tags: ["mvc", "dispatcher", "controller"]
code: java
template: concept
---

## Why it matters

Ek request kabhi page maangti hai aur kabhi seedha text, aur dono ka jawab alag shape mein jaata hai. View name ko body samajh lo to caller ko page ka naam milta hai, card ka text nahi. Body ko view name samajh lo to server Meera naam ki file dhoondhta hai aur page miss ho jaati hai. Interviewer DispatcherServlet, `@Controller`, aur `@RestController` ka farak sunna chahta hai. Asli job mein path home view home deta hai, aur path missing 404 deta hai, bina naye server ke.

## Definition

Spring MVC ek HTTP request ko ek method tak le jaata hai. Method ya to view ka naam return karti hai, ya body. English mein is flow ko Spring MVC kehte hain. Jo object har request pehle leta hai, uska naam DispatcherServlet hai.

View ka naam woh string hai jisse page dhoondha jaata hai. Body woh text hai jo caller seedha padhta hai. `@Controller` view ka naam deta hai. `@ResponseBody` aur `@RestController` return value ko body mein likhte hain. String khud yeh farak nahi batati. Annotation batati hai.

Chhota example: path home view home return karta hai. Path missing 404 return karta hai.

## How it works

### Ek servlet saari requests leta hai

Embedded server socket sunta hai. Woh har request method ko seedha nahi deta. Woh request DispatcherServlet ko deta hai. Yeh ek hi servlet object hai. Uska kaam method chunna hai. Card ka niyam uske andar nahi likha hota.

Chunav teen kadam mein hota hai. Pehle servlet path aur HTTP method padhta hai, jaise GET aur `/home`. Phir RequestMappingHandlerMapping un methods ko dekhta hai jinpe mapping likhi hai. Jo method path aur HTTP method dono se mile, wahi chuna jaata hai. HandlerAdapter us method ko call karta hai. Aap method ko naya servlet nahi banate. Servlet ek rehta hai.

Har path alag HttpServlet ho to har nayi screen pe naya class aur naya `doGet` likhna padta. DispatcherServlet ki registration ek baar hoti hai. Naya path naya method hai. Container ko us method ka pata nahi. Mapping ko pata hai. Koi method na mile to call hoti hi nahi. Controller ke andar ka catch us 404 ko nahi pakadta, kyunki catch tab chalta hai jab method shuru ho chuki ho. Program 1 woh shabd print karta hai. Server start nahi hota.

### View name aur body alag kaam hain

Method `String` return karti hai. `String` yeh nahi kehti ki woh page ka naam hai ya caller ka text. Annotation kehti hai.

`@Controller` class pe ho to `String` logical view name hai. `home` HTML nahi hai. ViewResolver us naam se page dhoondhta hai. InternalResourceViewResolver prefix aur suffix jod kar file ka rasta banata hai. ModelAndView wahi idea ek object mein hai: view ka naam, aur woh values jo page baad mein print kare. Program sirf naam print karta hai.

`@ResponseBody` method pe ho to return value body hai. ViewResolver call nahi hota. StringHttpMessageConverter us `String` ko response ke bytes mein likhta hai. `@RestController` class pe `@Controller` aur `@ResponseBody` dono laga deta hai, isliye har method body likhti hai. Course pehle se `@RestController` tab use karta hai jab caller ko text chahiye. Yeh chapter us sample ko dobara nahi chalata.

Fork isliye hai kyunki page ko template chahiye aur API caller value chahta hai. `@Controller` ke saath `Meera` return karo to resolver Meera naam ki view dhoondhta hai. Page na ho to caller ko woh string body ki tarah nahi milti. `@RestController` ke saath `home` return karo to caller ko letters home milte hain, page nahi. Return type dono baar `String` hai. Faisla annotation se hota hai.

Program 1 path `home` pe view name `home` deta hai. Path `missing` pe koi method nahi, isliye `404` hai. Program 2 `writeBody` se `Meera` rakhta hai, bina suffix ke. `viewFile` `card.html` banata hai. Suffix ek hi jagah jodo. Method mein bhi `.html` ho aur resolver mein bhi, to file `card.html.html` dhoondhi jaati hai.

### HttpServlet bytes khud likhta hai

`jakarta.servlet.http.HttpServlet` raw type hai. Aap `doGet` override karte ho, `response.getWriter` se text likhte ho, aur status khud set karte ho. View name us flow mein nahi hota. Ek servlet, ek pattern. DispatcherServlet usi family ka front object hai. Controller methods servlets nahi hain. Raw HttpServlet tab chuno jab Spring MVC us request pe ho hi nahi. Course ka text `@RestController` pe rehta hai. Page `@Controller` pe rehta hai.

| | @Controller | @RestController | HttpServlet |
| --- | --- | --- | --- |
| Kya hai | Method view ka naam deti hai | Method return value body mein likhi jaati hai | Aap response khud likhte ho |
| Syntax | `@Controller`, return `"home"` | `@RestController` ya `@ResponseBody` | `extends HttpServlet`, `doGet` |
| Kab use karo | Template se HTML page | Caller jo text padhe | Jab Spring MVC us request pe na ho |
| Speed ya memory | View lookup, template padhta hai | Lookup skip, bytes seedha | Lookup nahi, routing aap likhte ho |
| Common pitfall | String ko body samajhna | Page expect karna | Har path ke liye naya servlet |

Kaun sa chunoon? API ke liye `@RestController` chuno kyunki caller body padhta hai, page ke liye `@Controller` chuno kyunki use template chahiye, aur HttpServlet tab chuno jab Spring MVC us request pe ho hi nahi.

## Example

Path home aur path missing. Dono lines guess karo, output se pehle.

```java ViewDispatch.java run
public class ViewDispatch {
    public static void main(String[] args) {
        // path home returns the view name; a missing path is 404
        System.out.println(dispatch("home"));
        System.out.println(dispatch("missing"));
    }

    static String dispatch(String path) {
        if ("home".equals(path)) {
            return "home";
        }
        return "404";
    }
}
```

**Expected output**

```output
home
404
```

Pehli line view name `home` hai. Method chuni gayi, aur return value page ka logical naam hai, HTML nahi. Doosri line `404` hai. `missing` pe koi branch nahi hai, isliye method jaisa koi handler nahi milta. DispatcherServlet bhi aise path pe method call nahi karta. Yahan koi port nahi khulta. Dono shabd `main` ke print hain, taaki chunav dikhe.

Ab body aur page file. Pehli line body hai. Doosri view file hai. Guess karo.

```java BodyVersusView.java run
public class BodyVersusView {
    public static void main(String[] args) {
        // a body keeps the value; a view name becomes the page file
        System.out.println(writeBody("Meera"));
        System.out.println(viewFile("card"));
    }

    static String writeBody(String value) {
        return value;
    }

    static String viewFile(String name) {
        return name + ".html";
    }
}
```

**Expected output**

```output
Meera
card.html
```

`writeBody("Meera")` `Meera` deta hai. Letters waise ke waise rehte hain, kyunki body writer suffix nahi jodta. `@ResponseBody` yahi karta hai. `viewFile("card")` `card.html` deta hai. Woh page file ka naam hai, caller ko bheja hua text nahi. Agar yeh return `@RestController` ke neeche hota, to client `card.html` letters padhta, file nahi khulti. Annotation hi batati hai ki kaun si line body hai aur kaun si page.

Khud try karo. `writeBody("home")` kya dega, aur `viewFile("home")` kya dega?

:::answer
`writeBody("home")` `home` deta hai. Woh body ka text hai. `viewFile("home")` `home.html` deta hai. Woh page file hai. Dono mein letters home hain, kaam alag hai. `@ResponseBody` pehli line jaisa rakhta hai. `@Controller` doosri line jaisa page dhoondhta hai.
:::

## Common mistakes

- `@Controller` ki `String` ko body samajhna. Resolver page dhoondhta hai, caller ko raw text nahi milta.
- `@RestController` se HTML page expect karna. Caller ko return value ka text milta hai, template nahi.
- Jis path pe method na ho uspe bhi 200 expect karna. Woh `404` hai, aur method ke andar ka catch nahi chalta.
- Har controller ko alag HttpServlet bana dena. Ek DispatcherServlet saari mappings sambhalta hai.
- Suffix method mein bhi jodna aur resolver mein bhi. Page `card.html.html` dhoondhi jaati hai.

## Summary

- **Front servlet.** DispatcherServlet har request leta hai aur mapping se ek method chunta hai.
- **View name.** `@Controller` ki `String` page ka logical naam hai, body ka text nahi.
- **Body.** `@ResponseBody` aur `@RestController` return value ko response mein likhte hain.
- **Missing path.** Jis path pe method na ho woh `404` hai, kyunki method call hoti hi nahi.
- **Raw servlet.** HttpServlet bytes khud likhta hai, jab Spring MVC us request pe ho hi nahi.

Agla chapter Path aur request params hai.

## Practice

1. `ViewDispatch` path `missing` pe kya print karta hai, aur method kyun nahi chalti?

:::answer
Print `404` hai. `home` ke alawa koi branch nahi hai, isliye koi handler nahi milta. DispatcherServlet bhi aise path pe method call nahi karta. Controller ke andar ka catch isliye nahi chalta kyunki method shuru hi nahi hoti. Program server start kiye bina woh shabd print karta hai.
:::

2. Class `@Controller` hai aur method `Meera` return karti hai. Caller ko kya milta hai?

:::answer
Caller ko body `Meera` nahi milti. Return value view ka naam hai, isliye resolver Meera naam ki page dhoondhta hai. Page na ho to raw string phir bhi body nahi banti. Body tab banti hai jab `@ResponseBody` ya `@RestController` laga ho. Course ka text wala API wahi annotation use karta hai.
:::

## Interview Q&A

:::qa
DispatcherServlet kya karta hai?
---
Woh front servlet hai. Har HTTP request pehle usi pe aati hai. RequestMappingHandlerMapping path aur HTTP method se method chunta hai, aur HandlerAdapter us method ko call karta hai. Koi method na mile to 404 hota hai aur aapka method chalta hi nahi. Yeh chapter woh chunav print karta hai, server start nahi karta.
:::

:::qa
@Controller aur @RestController mein farak kya hai?
---
@Controller ki String logical view name hai. ViewResolver us naam se page dhoondhta hai. @RestController us class pe @ResponseBody bhi laga deta hai, isliye return value body mein likhi jaati hai aur view lookup nahi hota. Dono String return kar sakte hain. Annotation batati hai ki woh naam hai ya text. Course ka text API @RestController use karta hai.
:::

:::qa
Path missing ho to 404 kyun hai, 200 kyun nahi?
---
200 tab hota hai jab koi method aam taur pe return kare. missing pe koi mapping nahi hai, isliye HandlerAdapter kisi method ko call hi nahi karta. Controller ke andar likha hua catch nahi chalta. ViewDispatch doosri line 404 print karta hai. Woh shabd status ka naam hai, kisi socket ka packet nahi.
:::

:::qa
Raw HttpServlet kab likhoge, aur DispatcherServlet se uska kya rishta hai?
---
HttpServlet tab likhte ho jab Spring MVC us request pe ho hi nahi aur aap response.getWriter se bytes khud likhna chahte ho. Wahan view name nahi hota aur har path ka servlet alag hota hai. DispatcherServlet khud ek servlet hai, front wala. Aapke controller methods servlets nahi hain. Is course ka text @RestController pe rehta hai.
:::
