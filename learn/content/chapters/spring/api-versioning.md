---
title: "API versioning"
slug: api-versioning
section: spring
description: "Version purane client ko purani shape deta hai, aur naye client ko naya field. v9 404 hai."
tags: ["versioning", "v1", "v2"]
code: java
template: concept
---

## Why it matters

Purana phone app tab bana tha jab card sirf fee dikhata tha. Naya app tax bhi padhta hai. Ek hi body mein tax jod do to purana app toot sakta hai, ya galat total dikha sakta hai. Version purani shape ko zinda rakhta hai jab tak koi client use call kare. Interviewer teen jagah version likhna, aur v1 kab hatana hai, yeh dono sunna chahta hai. Asli job mein v1 `fee:40` deta hai, v2 `fee:40 tax:4` deta hai, aur v9 404 deta hai.

## Definition

Version ek naam hai jo response ki shape lock karta hai. Purana client purani shape padhta rehta hai. Naya client naya field padhta hai. English mein is naam ko API version kehte hain.

v1 woh shape hai jisme sirf fee hai. v2 woh shape hai jisme fee aur tax dono hain. Dono clients ek saath chal sakte hain, kyunki unke path alag hain.

Chhota example: v1 `fee:40` print karta hai. v2 `fee:40 tax:4` print karta hai.

## How it works

### Purani shape, naya field

v1 ki line `fee:40` hai. Us line mein tax ka shabd nahi hai. Purana client wahi line padhta hai aur fee 40 dikhata hai. v2 ki line `fee:40 tax:4` hai. Naya client tax 4 padh kar total bana sakta hai. Dono lines ek hi card ki hain. Farq yeh hai ki naya field purani line mein nahi ghusta.

Tax ko v1 mein daalna isliye galat hai kyunki aap nahi jaante purana app unknown field ignore karta hai ya use reject karta hai. Ignore kare to woh tax ke bina total dikha sakta hai. Reject kare to screen fail ho jaati hai. Version andaaza hata deta hai. Purana client v1 call karta hai. Naya client v2 call karta hai. Dono ko wohi text milta hai jiske liye woh bane the.

### Teen jagah version likhte hain

Pehli jagah path prefix hai. `/v1/cards` aur `/v2/cards` alag paths hain. Class pe `@RequestMapping("/v1/cards")` purani method hai. `@RequestMapping("/v2/cards")` nayi method hai. RequestMappingHandlerMapping path se method chunta hai. Log mein `/v1` ya `/v2` dikhta hai. Gateway bhi isi path se route kar sakti hai. Pitfall yeh hai ki v2 ke andar ka link ab bhi `/v1` pe jaaye, ya client bina prefix ke `/cards` call kare aur 404 paaye. Prefix har URL pe hona chahiye.

Doosri jagah Accept header hai. Path ek rehta hai, `/cards`. Client `Accept: application/vnd.cards.v1+json` ya `application/vnd.cards.v2+json` bhejta hai. Method pe `@GetMapping(path = "/cards", produces = "application/vnd.cards.v2+json")` likha hota hai. ContentNegotiationManager us method ko chunta hai jiska produces header se mile. Pitfall yeh hai ki client `Accept: */*` bhej de, ya header bhool jaaye. Default aap jaan kar chuno. Warna jawab 406 ho sakta hai. Yeh programs 406 print nahi karte. Woh version string pe branch karte hain, path wale tareeke ki tarah.

Teesri jagah query parameter hai. `/cards?version=1` path ko ek rakhta hai aur version sawal ke nishaan ke baad rakhta hai. `@RequestParam("version")` woh key padhta hai. Pitfall yeh hai ki client parameter chhod de. Chup default yeh chhupa deta hai ki kaun si shape gayi. Jo cache sirf path ko key banaye, woh har version ke liye ek hi body rakh sakta hai. Query aazmaane mein aasan hai aur bhoolne mein bhi aasan hai.

### v9 aur v1 hatana

v9 kabhi publish nahi hua. Uski koi method nahi hai. Jawab 404 hai. v9 ko v2 mat bana dena. Galat client ke haath mein naya field toote hue client se bura hai. 404 saaf kehta hai ki yeh version hai hi nahi. Program 2 sirf `v9` bhejta hai aur `404` print karta hai. Server start nahi hota.

v2 ship karna v1 ko delete nahi karta. Aap `/v1/cards` ki calls ginte ho. Log, counter, ya changelog, teeno mein se ek likha hua record chahiye. Jab koi client v1 call na kare, tab aap date likhte ho, jo count dekha woh zero, aur kisne check kiya. Us likhi hui line ke baad v1 ki method hat-ti hai. Jab tak woh line na ho, v1 rehta hai aur `fee:40` deta hai, tax ke bina. Hatne ke baad v1 bhi 404 hai, v9 jaisa. Zubaan ka faisla agle insaan tak nahi pahunchta. Likha hua note hi rok hai.

| | path prefix /v1 | Accept header | query parameter |
| --- | --- | --- | --- |
| Kya hai | Version URL ka hissa hai | Version header mein hai, path ek hai | Version `?` ke baad hai |
| Syntax | `@RequestMapping("/v1/cards")` | `produces` aur `Accept` | `@RequestParam("version")` |
| Kab use karo | Log aur gateway mein version dikhe | Ek URL, kai shapes | Jaldi aazmana ho |
| Speed ya memory | Har version ka apna URL | Header miss ho to 406 | Cache path pe ek body rakh sakta hai |
| Common pitfall | Link prefix bhool jaaye | `Accept: */*` galat shape | Parameter gir jaaye |

Kaun sa chunoon? Path prefix chuno kyunki version URL mein dikhta hai, v9 kisi method se nahi milta, aur program us anjaan string pe 404 print kar sakta hai.

## Example

Pehle v1, phir v2. Dono lines guess karo. Pehli line mein tax nahi hona chahiye.

```java CardVersions.java run
public class CardVersions {
    public static void main(String[] args) {
        // v1 keeps fee only; v2 adds the extra field for a new client
        System.out.println(body("v1"));
        System.out.println(body("v2"));
    }

    static String body(String version) {
        if ("v1".equals(version)) {
            return "fee:40";
        }
        if ("v2".equals(version)) {
            return "fee:40 tax:4";
        }
        return "404";
    }
}
```

**Expected output**

```output
fee:40
fee:40 tax:4
```

Pehli line v1 hai. `fee:40` mein tax ka shabd nahi hai. Purana client yahi padhta hai. Doosri line v2 hai. `tax:4` naya field hai. `v1` wali branch jaldi return karti hai, isliye naya field usme judta nahi. Koi server in strings ko HTTP pe nahi bhejta.

Ab version v9. Ek line guess karo.

```java UnknownVersion.java run
public class UnknownVersion {
    public static void main(String[] args) {
        // v9 was never published, so the answer is 404
        System.out.println(answer("v9"));
    }

    static String answer(String version) {
        if ("v1".equals(version) || "v2".equals(version)) {
            return "200";
        }
        return "404";
    }
}
```

**Expected output**

```output
404
```

`v9` na v1 hai na v2, isliye `404` hai. Method v2 ki shape guess nahi karti. Anjaan version ko tax wali line dena galat client ko naya field de deta. 404 kehta hai version hai hi nahi.

Khud try karo. v2 ship ho chuka hai aur log mein `/v1/cards` ab bhi dikhta hai. Kya v1 hata sakte ho?

:::answer
Nahi. v1 tab hataate ho jab koi client use call na kare. Log ab bhi `/v1/cards` dikha raha hai, isliye purani shape `fee:40` rehti hai, tax ke bina. Date, zero count, aur checker ka naam likhe bina method mat hatao. v9 alag hai, kyunki woh kabhi publish hua hi nahi.
:::

## Common mistakes

- v2 ke tax ko v1 ki line mein jod dena. Purana client woh shabd expect nahi karta.
- v9 ko v2 maan lena. Anjaan version 404 hai, naya field nahi.
- v2 ship hote hi v1 hata dena, jabki log mein purani calls ab bhi hain.
- v1 hatane ka faisla sirf zabaan pe rakhna. Date aur zero count likhe bina agla insaan galat delete kar deta hai.
- Query ya `Accept: */*` pe chup default rakhna. Kaun si shape gayi, yeh chhup jaata hai.

## Summary

- **Do shapes.** v1 sirf `fee:40` hai. v2 `fee:40 tax:4` hai. Purani line mein tax nahi hai.
- **Path.** `/v1` aur `/v2` alag mappings hain, aur log mein version dikhta hai.
- **Header aur query.** Accept ek URL rakhta hai. Query `version` bhoolne par chup default chhodta hai.
- **v9.** Jo version publish hi nahi hua woh 404 hai, v2 ki shape nahi.
- **Retire.** v1 tab hatao jab koi client call na kare, aur date aur zero count likh do.

Agla chapter Spring Data JPA hai.

## Practice

1. `CardVersions` ki pehli line kya hai, aur usme tax kyun nahi hai?

:::answer
Pehli line `fee:40` hai. `v1` wali branch wahi return karti hai aur naya field jodti nahi. Tax sirf doosri line pe hai, jo `v2` hai. Purana client pehli line padh sakta hai. Dono lines ek program mein hain, lekin shapes alag hain.
:::

2. `UnknownVersion` `v9` pe kya print karta hai, aur v2 kyun nahi?

:::answer
Print `404` hai. `v9` na v1 hai na v2, isliye koi published shape nahi milti. v2 ki tax wali line dena anjaan client ko naya field de deta. 404 saaf kehta hai ki yeh version hai hi nahi. Server start nahi hota.
:::

## Interview Q&A

:::qa
Version kyun rakhte hain jab naya field chahiye?
---
Purana client fee:40 ke liye bana tha. Naya client tax bhi padhta hai. Tax ko akeli body mein jodna purane app ko tod sakta hai, ya galat total dikha sakta hai. v1 purani line rakhta hai, bina tax ke. v2 nayi line rakhta hai. Dono clients apni shape call karte hain.
:::

:::qa
Path prefix, Accept header, aur query mein farak kya hai?
---
Path prefix /v1/cards version ko URL mein rakhta hai, isliye log aur gateway use dekhte hain. Accept header path ek rakhta hai aur produces se method chunta hai. Header miss ho to 406 ho sakta hai. Query version ko ? ke baad rakhti hai aur client use chhod sakta hai. Is chapter ka program path wale branch pe chalta hai.
:::

:::qa
v9 404 kyun hai, v2 kyun nahi?
---
v9 kabhi publish nahi hua, isliye uski koi method nahi hai. Use v2 maan lena anjaan client ko tax wala field de deta hai. 404 kehta hai version hai hi nahi. UnknownVersion wahi shabd print karta hai. Koi server us call ko socket pe nahi sunta.
:::

:::qa
v1 kab hatate ho?
---
v2 ship hote hi nahi. Aap /v1/cards ki calls ginte ho. Jab koi client call na kare, tab date, zero count, aur checker ka naam likhte ho. Us note ke baad method hat-ti hai. Note se pehle v1 fee:40 deta rehta hai, tax ke bina. Zubaan ka faisla agle insaan tak nahi pahunchta.
:::
