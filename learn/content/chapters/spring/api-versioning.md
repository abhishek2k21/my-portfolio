---
title: "API versioning"
slug: api-versioning
section: spring
description: "v1 sirf fee deta hai. v2 fee aur tax deta hai. Jis version par method mapped nahi hai, uska sample status 404 hai."
tags: ["versioning", "v1", "v2"]
code: none
template: concept
---

## Why it matters

Purana mobile app tab bana tha jab card sirf `fee` dikhata tha, jabki naya app `tax` bhi padhta hai. Agar aap usi response body mein `tax` jod doge, toh purana app crash ho sakta hai ya `fee` ko hi poora total maan sakta hai. API versioning purani shape ko zinda rakhti hai jab tak koi purana client use call kar raha ho. Interviewer aksar path, header, aur query versioning ke baare mein poochta hai. Asli job mein: `/v1/cards/{id}` sirf `fee` deta hai, `/v2/cards/{id}` `fee` aur `tax` dono deta hai, aur `/v9/cards/{id}` par koi method mapped nahi hota.

## Definition

API versioning ko ek hi power strip par purane 2-pin socket aur naye 3-pin socket dono rakhne ki tarah samjho: purane appliances bina kisi risk ke 2-pin outlet mein lagte rehte hain jabki naye appliances extra earth pin wala 3-pin outlet use karte hain.

API version ek label hai jo response ki shape ko lock karta hai taaki purana client purani structure padhta rahe aur naya client naye fields le sake. Yahan `v1` woh shape hai jisme sirf `fee` hai, aur `v2` woh shape hai jisme `fee` aur `tax` dono hain. Dono mappings ek saath reh sakti hain kyunki unke URL paths alag hain.

Chhota example: `v1` `{"fee":40}` lautata hai, jabki `v2` `{"fee":40,"tax":4}` lautata hai.

## How it works

### Purani shape aur naya field

`v1` ki body mein sirf `fee` hai aur `tax` ka naam us JSON mein kahin nahi hai, isliye purana client wahi number padh kar fee `40` dikhata hai. `v2` ki body mein `fee` aur `tax` dono hain, jisse naya client tax `4` padh kar poora total bana sakta hai. Dono endpoints ek hi card ki baat karte hain—bas naya field purane contract mein zabardasti nahi daala gaya hai.

`tax` ko `v1` mein daalna isliye risky hai kyunki aapko nahi pata hota ki purana app unknown field ko ignore karega ya reject. Agar ignore kare toh woh bina tax ka total dikha sakta hai, aur agar reject kare toh screen hi fail ho jaayegi. Versioning yeh andaaza hata deti hai: purana client `/v1/cards/{id}` call karta hai aur naya client `/v2/cards/{id}`, jisse dono ko wahi JSON milta hai jiske liye woh bane the.

`@GetMapping("/v1/cards/{id}")` ek `FeeOnly` record return karta hai jisme sirf `fee` hai, jabki `@GetMapping("/v2/cards/{id}")` ek `FeeTax` record return karta hai jisme `fee` aur `tax` dono hain. Path ka `{id}` dono endpoints mein card ki pehchan batata hai aur body mein nahi aata, isliye `v1` sach mein sirf fee return karta hai. Jackson record ke fields ko JSON keys mein badalta hai, toh jab tak record mein koi extra field na likha ho, woh JSON mein nahi aata.

### Jo version mapped nahi, uska status 404 hai

`/v9/cards/c1` ke liye koi `@GetMapping` nahi hai, isliye Spring us path ke liye koi method nahi chunta aur status `404` milta hai. Yeh `404` kisi `v9` method ka return value nahi hai—mapping ka na hona hi jawab hai, jo client ko batata hai ki yeh version is API par maujood nahi hai.

Jab koi client `v1` ko call karna band kar de tab aap use hata sakte hain, par tab tak dono methods saath rehte hain. Jab bhi naya field ya bada badlav chahiye ho, purani mapping todne ke bajay ek nayi mapping jodo. Purane code ko chhode rakhne se `v1` ka `FeeOnly` kabhi galti se `v2` ke `tax` se nahi badalta.

### Path, header, aur query

Path versioning mein version seedha URL mein likha hota hai, jaise `/v1/cards/{id}`, jo logs, bookmarks, aur `@GetMapping` annotations mein saaf dikhta hai. Koi bhi fresher ise aasani se padh sakta hai, aur `v9` jaisa galat version mapped na hone ke kaaran bina kisi chhupe default ke `404` deta hai.

Header versioning URL ko `/cards/{id}` par same rakhta hai aur client har request mein `Api-Version: 1` jaisa header bhejta hai. Agar caller header bhejna bhool jaaye toh server ko ek chhupa default version rakhna padta hai, aur cache bhi agar apni key mein header shamil karna bhool jaaye toh naye client ko purana response bhej sakta hai. Jab URL badalna mana ho tab yeh kaam aata hai, par fresher API ke liye yeh pehli pasand nahi hai.

Query versioning mein path ke aage `?version=1` lagta hai. Link share karte waqt query parameter aasani se chhoot sakta hai ya cache use hata sakta hai, aur missing query par phir se ek chhupa default lagana padta hai. Test mein query saaf dikhti hai, par production links mein aksar log use gawa dete hain.

| | Path | Header | Query |
| --- | --- | --- | --- |
| Kya hai | Version URL ke path mein | Version header mein | Version query mein |
| Syntax | `/v1/cards/{id}` | `Api-Version: 1` | `/cards/{id}?version=1` |
| Kab use karo | Fresher API, URL se saaf | Jab path same rakhna ho | Jab purana path na badle |
| Speed ya memory | Seedha mapping | Har call par header padhna | Query string parse hoti hai |
| Common pitfall | Purana path jaldi hata dena | Header bhool kar chhupa default | Query kat jaaye aur shape badal jaaye |

Fresher API ke liye path versioning chuno, kyunki version URL mein saaf dikhta hai aur `@GetMapping` seedha us path par rehta hai.

`pom.xml` mein Boot 4.2.0 `spring-boot-starter-webmvc` use karta hai (Boot 3 `spring-boot-starter-web` use karta hai). Path versioning (`/v1/...`, `/v2/...`) Boot 3 aur Boot 4.2.0 dono mein ek hi tarah kaam karti hai (Boot 4 `@RequestMapping` par native `version` attribute bhi deta hai, par `/v1/` aur `/v2/` paths sabse saaf starter pattern hain):

```xml
<!-- Spring Boot 4.2.0 (Boot 3 mein spring-boot-starter-web) -->
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-webmvc</artifactId>
</dependency>
```

Yeh page server start nahi karta.

## Example

`/v1/cards/c1` ki body mein tax hoga ya sirf fee, yeh pehle guess karo.

```java
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RestController;

record FeeOnly(int fee) {}

record FeeTax(int fee, int tax) {}

@RestController
class CardVersions {
    @GetMapping("/v1/cards/{id}")
    FeeOnly v1(@PathVariable String id) {
        return new FeeOnly(40);
    }

    @GetMapping("/v2/cards/{id}")
    FeeTax v2(@PathVariable String id) {
        return new FeeTax(40, 4);
    }
}
```

Neeche ka JSON sample hai, dono mapped methods ki body ka.

```output
{"fee":40}
{"fee":40,"tax":4}
```

Pehli line v1 hai. `FeeOnly` mein sirf `fee` hai, isliye tax JSON mein nahi aaya. Doosri line v2 hai. `FeeTax` fee `40` aur tax `4` rakhta hai. `{id}` dono path par card ko kehta hai. Id body mein nahi hai. Purana client pehli line padh sakta hai. Naya client doosri line se tax nikaal sakta hai.

Ab path `/v9/cards/c1` hai. Koi method is path par mapped hai ya status `404` hai, yeh pehle guess karo.

```output
404
```

`v9` ke liye `@GetMapping` likha hi nahi gaya. Koi method is request ko nahi leta. Status `404` us kami ka sample hai. Yeh kisi `return 404` ka result nahi hai. v1 aur v2 mapped hain, isliye unka status is sample mein `404` nahi hai.

Khud try karo. Tax ko v1 ke `FeeOnly` mein jod doge to purana client kya risk uthata hai?

:::answer
Purana client unknown field ko ignore kar sakta hai aur tax ke bina total dikha sakta hai, ya field ko reject karke screen fail kar sakta hai. Aap us app ka code nahi jaante. v1 ko `FeeOnly` par chhod do. Tax v2 ke `FeeTax` mein rehta hai. Naya client `/v2/cards/{id}` call karta hai.
:::

## Common mistakes

- Tax ko v1 ki body mein jod dena. Purana client toot sakta hai ya galat total dikha sakta hai.
- `v9` ke liye ek method likh kar `404` return karna. Unknown version mapped hi nahi hota.
- Header ya query ka default chhupa kar purani shape naye client ko de dena.
- v1 ko tab hata dena jab koi client ab bhi use call karta ho.
- Path version ko header version se is liye badal dena ki URL same dikhe, jab fresher ko path seedha dikhta hai.

## Summary

- **v1.** `/v1/cards/{id}` `FeeOnly` lautata hai, aur JSON mein sirf fee `40` hota hai.
- **v2.** `/v2/cards/{id}` `FeeTax` lautata hai, fee `40` aur tax `4` ke saath.
- **404.** `/v9/cards/{id}` par koi method mapped nahi hai, isliye sample status `404` hai.
- **Path.** Fresher API version URL mein rakhti hai, taaki mapping seedha dikhe.
- **Purana client.** v1 tab tak rehta hai jab tak koi client us shape ko call karta hai.

Agla chapter Spring Data JPA hai, jahan repository method naam se row dhoondhti hai.

## Practice

1. `/v1/cards/c7` aur `/v2/cards/c7` ki body mein kaun se fields hain?

:::answer
`v1` mein sirf `fee` hai, value `40`. `FeeOnly` `tax` rakhta hi nahi, isliye JSON mein `tax` nahi aata. `v2` mein `fee` `40` aur `tax` `4` hain. Dono path ka `{id}` (`c7`) card ko kehta hai aur body ka field nahi hai. Purana client `v1` padhta hai; naya client `v2` padhta hai.
:::

2. `/v3/cards/c7` ka status `404` kyun hai, jab koi method yeh number return nahi karta?

:::answer
`/v3/cards/{id}` path par `@GetMapping` hai hi nahi. Request kisi controller method tak pahunchti hi nahi, isliye `404` missing mapping ka status hai—kisi `v3` method ka return nahi. `v1` aur `v2` mapped hain, isliye woh apni JSON body dete hain. Unknown version ko jhootha method mat do.
:::

## Interview Q&A

:::qa
v1 aur v2 alag kyun hain?
---
v1 sirf fee lock karta hai, taaki purana client wahi shape padhta rahe. v2 fee aur tax lock karta hai, taaki naya client tax `4` padh sake. Tax ko v1 mein daaloge to purana app unknown field ko ignore ya reject kar sakta hai. Alag `@GetMapping` alag record return karta hai. Dono tab tak saath rehte hain jab tak purana client call karta hai.
:::

:::qa
Unknown version 404 kyun hai?
---
`/v9/cards/{id}` par koi method mapped nahi hai. Framework us path ke liye method nahi chunta. Sample status `404` hai. Yeh kisi method ka `return` nahi hai. v9 ko ek method de kar `404` return karoge to version mapped lagta hai. Sahi signal yeh hai ki woh path hai hi nahi.
:::

:::qa
Fresher API ke liye path, header, ya query mein se kya chuno?
---
Path chuno. `/v1/cards/{id}` URL, log, aur `@GetMapping` mein dikhta hai. Header `Api-Version` har call par chahiye, aur bhool jaaye to chhupa default ban jaata hai. Query `?version=1` link se gir sakti hai. Fresher ko path seedha dikhta hai. Header tab lo jab path badalna mana ho.
:::

:::qa
v1 kab hatate hain?
---
Jab koi client `/v1/cards/{id}` call na kare. Usse pehle purani mapping rehti hai, kyunki tax wala v2 purane app ka contract nahi hai. Naya field nayi mapping par aata hai. Purane `FeeOnly` mein tax mat jodo. Log se dekh lo ki v1 ki call ab bhi aa rahi hai ya nahi.
:::

### Interview me ye bolo:
- "Jab bhi response shape badalne se purane clients toot sakte hon tab API version karo—`v2` laate waqt `v1` ko intact rakho."
- "Debugging, logs, aur caching ke liye path versioning (`/v1/cards/{id}`) sabse clear hoti hai; unmapped versions apne aap `404` dete hain."
- "Yeh pattern Spring Boot 3 (`spring-boot-starter-web`) aur Boot 4.2.0 (`spring-boot-starter-webmvc`) dono mein bilkul same chalta hai."
