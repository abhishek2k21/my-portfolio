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

Purana phone app tab bana tha jab card sirf fee dikhata tha. Naya app tax bhi padhta hai. Ek hi body mein tax jod doge to purana app toot sakta hai, ya fee ko hi total maan sakta hai. Version purani shape ko zinda rakhta hai jab tak koi client use call kare. Interviewer path, header, aur query teeno poochta hai. Asli job mein `/v1/cards/{id}` sirf fee deta hai, `/v2/cards/{id}` fee aur tax deta hai, aur `/v9/cards/{id}` par koi method mapped nahi hai.

## Definition

Version ek naam hai jo response ki shape lock karta hai. English mein ise API version kehte hain. Purana client purani shape padhta rehta hai. Naya client naya field padhta hai. v1 woh shape hai jisme sirf fee hai. v2 woh shape hai jisme fee aur tax dono hain. Dono mappings ek saath reh sakti hain, kyunki unke path alag hain.

Chhota example: v1 `{"fee":40}` lautata hai. v2 `{"fee":40,"tax":4}` lautata hai.

## How it works

### Purani shape aur naya field

v1 ki body mein sirf `fee` hai. Tax ka naam us JSON mein hai hi nahi. Purana client wahi number padhta hai aur fee `40` dikhata hai. v2 ki body mein `fee` aur `tax` dono hain. Naya client tax `4` padh kar total bana sakta hai. Dono ek hi card ki baat karte hain. Farq yeh hai ki naya field purani body mein ghusaya nahi gaya.

Tax ko v1 mein daalna isliye risk hai kyunki aap nahi jaante purana app unknown field ignore karta hai ya use reject karta hai. Ignore kare to woh tax ke bina total dikha sakta hai. Reject kare to screen fail ho jaati hai. Version andaaza hata deta hai. Purana client `/v1/cards/{id}` call karta hai. Naya client `/v2/cards/{id}` call karta hai. Dono ko wohi text milta hai jiske liye woh bane the.

`@GetMapping("/v1/cards/{id}")` method `FeeOnly` return karti hai. Record mein sirf `fee` hai. `@GetMapping("/v2/cards/{id}")` method `FeeTax` return karti hai. Record mein `fee` aur `tax` hain. Path ka `{id}` dono mein card ko kehta hai. Id body mein nahi hai, isliye v1 sach mein sirf fee hai. Jackson record ke fields ko JSON ke names banata hai. Extra field method mein likhe bina JSON mein nahi aata.

### Jo version mapped nahi, uska status 404 hai

`/v9/cards/c1` ke liye koi `@GetMapping` nahi hai. Spring us path par method nahi chunta. Sample status `404` hai. Yeh kisi method ka return nahi hai. Koi `v9` method `404` return karke version ko jhootha naam nahi deta. Mapping ki kami hi jawab hai. Client ko pata chal jaata hai ki yeh version is API par hai hi nahi.

v1 tab hatao jab koi client use call na kare. Tab tak dono methods rehte hain. Naya field chahiye ho to purani mapping mat todo. Nayi mapping jodo. Purani mapping ka source band rehta hai, aur naya record naya field rakhta hai. Isliye v1 ka `FeeOnly` v2 ke `tax` se nahi badalta.

### Path, header, aur query

Path version URL mein likhta hai. `/v1/cards/{id}` log, bookmark, aur mapping teeno mein dikhta hai. `@GetMapping` seedha us path par baithta hai. Fresher use padh leta hai. Galat version `v9` mapped nahi hota, isliye `404` milta hai. Koi chhupa default nahi hai.

Header version URL ko same rakhta hai. Client `Api-Version: 1` bhejta hai, aur path `/cards/{id}` rehta hai. Har call par header jaana chahiye. Header bhool jaaye to server ko default chahiye, aur default chhupi version ban jaati hai. Cache bhi header ko key mein bhool sakti hai, isliye purani body naye client ko mil sakti hai. Yeh powerful hai jab URL badalna mana ho. Fresher API ke liye yeh pehli choice nahi hai.

Query version `?version=1` path ke baad lagta hai. Link share karte waqt query gir sakti hai. Cache query ko kaate to phir se galat shape mil sakti hai. Missing query ko bhi default chahiye. Default phir se chhupi version hai. Test mein query dikhti hai, par production link mein log use chhod dete hain.

| | Path | Header | Query |
| --- | --- | --- | --- |
| Kya hai | Version URL ke path mein | Version header mein | Version query mein |
| Syntax | `/v1/cards/{id}` | `Api-Version: 1` | `/cards/{id}?version=1` |
| Kab use karo | Fresher API, URL se saaf | Jab path same rakhna ho | Jab purana path na badle |
| Speed ya memory | Seedha mapping | Har call par header padhna | Query string parse hoti hai |
| Common pitfall | Purana path jaldi hata dena | Header bhool kar chhupa default | Query kat jaaye aur shape badal jaaye |

Fresher API ke liye path chuno, kyunki version URL mein dikhta hai aur `@GetMapping` seedha us path par rehti hai.

Yeh page server start nahi karti.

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

1. `/v1/cards/c1` aur `/v2/cards/c1` ki body mein kaun se fields hain?

:::answer
v1 mein sirf `fee` hai, value `40`. `FeeOnly` tax rakhta hi nahi, isliye JSON mein tax nahi aata. v2 mein `fee` `40` aur `tax` `4` hain. Dono path ka `{id}` card ko kehta hai. Id body ka field nahi hai. Purana client v1 padhta hai. Naya client v2 padhta hai.
:::

2. `/v9/cards/c1` ka status `404` kyun hai, jab koi method yeh number return nahi karta?

:::answer
Is path par `@GetMapping` hai hi nahi. Request kisi method tak pahunchti nahi. `404` us kami ka status hai, kisi `v9` method ka return nahi. v1 aur v2 mapped hain, isliye woh apni body dete hain. Unknown version ko jhootha method mat do.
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
