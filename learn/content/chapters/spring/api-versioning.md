---
title: "API versioning"
slug: api-versioning
section: spring
description: "v1 sirf fee deta hai. v2 fee aur tax deta hai. Dono {id} se card dhoondhte hain; anjaan id aur bina-mapped version, dono ka sample status 404 hai."
tags: ["versioning", "v1", "v2"]
code: none
template: concept
---

## Why it matters

Ek hi textbook ke do editions socho. Purane edition wale students purane pages padhte rehte hain; naye students naya edition kharidte hain. Purani kitab ke pages koi phaadta nahi.

Purana mobile app tab bana tha jab card sirf `fee` dikhata tha, jabki naya app `tax` bhi padhta hai. Agar aap usi response body mein `tax` jod doge, toh purana app crash ho sakta hai ya `fee` ko hi poora total maan sakta hai. API versioning purani shape ko zinda rakhti hai jab tak koi purana client use call kar raha ho. Interviewer aksar URI (path), header, aur media-type versioning ke baare mein poochta hai. Asli job mein: `/v1/cards/{id}` sirf `fee` deta hai, `/v2/cards/{id}` `fee` aur `tax` dono deta hai, anjaan id par 404 milta hai, aur `/v9/cards/{id}` par koi method mapped nahi hota.

## Definition

API version ek label hai jo response ki shape ko lock karta hai taaki purana client purani structure padhta rahe aur naya client naye fields le sake. Yahan `v1` woh shape hai jisme sirf `fee` hai, aur `v2` woh shape hai jisme `fee` aur `tax` dono hain. Dono mappings ek saath reh sakti hain kyunki unke URL paths alag hain.

Chhota example: card `c1` ke liye `v1` `{"fee":40}` lautata hai, jabki `v2` `{"fee":40,"tax":4}` lautata hai.

## How it works

### Purani shape aur naya field

`v1` ki body mein sirf `fee` hai aur `tax` ka naam us JSON mein kahin nahi hai, isliye purana client wahi number padh kar fee `40` dikhata hai. `v2` ki body mein `fee` aur `tax` dono hain, jisse naya client tax `4` padh kar poora total bana sakta hai. Dono endpoints ek hi card ki baat karte hain—bas naya field purane contract mein zabardasti nahi daala gaya hai.

`tax` ko `v1` mein daalna isliye risky hai kyunki aapko nahi pata hota ki purana app unknown field ko ignore karega ya reject. Agar ignore kare toh woh bina tax ka total dikha sakta hai, aur agar reject kare toh screen hi fail ho jaayegi. Versioning yeh andaaza hata deti hai: purana client `/v1/cards/{id}` call karta hai aur naya client `/v2/cards/{id}`, jisse dono ko wahi JSON milta hai jiske liye woh bane the.

`@GetMapping("/v1/cards/{id}")` ek `FeeOnly` record return karta hai jisme sirf `fee` hai, jabki `@GetMapping("/v2/cards/{id}")` ek `FeeTax` record return karta hai jisme `fee` aur `tax` dono hain. Path ka `{id}` sajawat nahi hai: dono methods `Cards.lookup(id)` se ek chhote map mein card dhoondhti hain (`c1` ki fee 40, tax 4; `c2` ki fee 70, tax 7), isliye `/v1/cards/c2` `{"fee":70}` deta hai, har id par wahi 40 nahi. Id body mein nahi aati, isliye `v1` sach mein sirf fee return karta hai. Jackson record ke fields ko JSON keys mein badalta hai, toh jab tak record mein koi extra field na likha ho, woh JSON mein nahi aata.

Anjaan id, jaise `/v1/cards/c9`, par map mein kuch nahi milta, isliye `lookup` `ResponseStatusException` ke saath 404 deta hai. Yeh 404 neeche wale bina-mapped version ke 404 se alag hai: yahan method mapped hai, bas card maujood nahi hai.

### Jo version mapped nahi, uska status 404 hai

`/v9/cards/c1` ke liye koi `@GetMapping` nahi hai, isliye Spring us path ke liye koi method nahi chunta aur status `404` milta hai. Yeh `404` kisi `v9` method ka return value nahi hai—mapping ka na hona hi jawab hai, jo client ko batata hai ki yeh version is API par maujood nahi hai.

Jab koi client `v1` ko call karna band kar de tab aap use hata sakte hain, par tab tak dono methods saath rehte hain. Jab bhi naya field ya bada badlav chahiye ho, purani mapping todne ke bajay ek nayi mapping jodo. Purane code ko chhode rakhne se `v1` ka `FeeOnly` kabhi galti se `v2` ke `tax` se nahi badalta.

Deprecation imaandaar aur elaan ke saath honi chahiye, chup chaap nahi. v1 ko OpenAPI document (chapter 17) mein deprecated mark karo, `Deprecation` aur `Sunset` response headers mein hatane ki date likho, aur logs dekho ki kaun ab bhi v1 call karta hai. Sunset date tak v1 bilkul purani shape deta rahe. Hatane ke baad `/v1/cards/{id}` par 404 milega kyunki kuch mapped nahi hai, ya jaan boojh kar 410 Gone agar tum ek tombstone method rakho jo kahe version retired hai. Jo kabhi mat karo: v1 URL rakho aur chup chaap uski shape badal do.

### URI, header, aur media type

Path versioning mein version seedha URL mein likha hota hai, jaise `/v1/cards/{id}`, jo logs, bookmarks, aur `@GetMapping` annotations mein saaf dikhta hai. Koi bhi fresher ise aasani se padh sakta hai, aur `v9` jaisa galat version mapped na hone ke kaaran bina kisi chhupe default ke `404` deta hai.

Header versioning URL ko `/cards/{id}` par same rakhta hai aur client har request mein `Api-Version: 1` jaisa header bhejta hai. Agar caller header bhejna bhool jaaye toh server ko ek chhupa default version rakhna padta hai, aur cache bhi agar apni key mein header shamil karna bhool jaaye toh naye client ko purana response bhej sakta hai. Jab URL badalna mana ho tab yeh kaam aata hai, par fresher API ke liye yeh pehli pasand nahi hai.

Media-type versioning URL ko `/cards/{id}` par rakhta hai aur version `Accept` header mein rakhta hai: `Accept: application/vnd.library.v2+json`. Spring mein yeh `@GetMapping` ka `produces` attribute hai. Yeh sabse REST-pure option hai, par browser mein URL type karke test karna mushkil hai, aur jo `Accept` kisi method se match na kare woh 406 Not Acceptable deta hai, chhupa default nahi. Query versioning (`?version=1`) bhi hota hai; query values shared links se aasani se gir jaati hain, isliye woh pehli pasand kam hi hoti hai.

Ek API ke liye ek strategy chuno. Neeche ka code header aur media-type classes ko alternatives ki tarah dikhata hai. Path, header, aur media-type mappings ek hi path par thopne se startup **fail nahi hota**: unki conditions alag hain, isliye woh identical mappings nahi hain. Jab ek request kai methods se match kare, Spring sabse specific match chunta hai — header ya `produces` condition se tang ki gayi mapping plain path mapping ko hara deti hai. Woh winner specificity rules se tay hota hai jo client ko dikhte nahi, isliye client ko kaunsi shape milegi, yeh predict karna mushkil hai. Asli ambiguous case do methods ki identical mappings hain (same path, method, aur conditions): wahi startup par fail hoti hai.

| | URI (path) | Header | Media type |
| --- | --- | --- | --- |
| Kya hai | Version URL ke path mein | Version custom header mein | Version `Accept` media type mein |
| Syntax | `/v1/cards/{id}` | `Api-Version: 1` | `Accept: application/vnd.library.v1+json` |
| Kab use karo | Fresher API, URL se saaf | Jab path same rakhna ho | Jab ek URL kai shapes de |
| Speed ya memory | Seedha mapping | Har call par header padhna | Content negotiation method chunta hai |
| Common pitfall | Purana path jaldi hata dena | Header bhool kar chhupa default | Match na ho to 406; browser test mushkil |

Fresher API ke liye path versioning chuno, kyunki version URL mein saaf dikhta hai aur `@GetMapping` seedha us path par rehta hai.

Yeh page server start nahi karta.

## Example

`/v1/cards/c1` ki body mein tax hoga ya sirf fee, yeh pehle guess karo.

```java
import java.util.Map;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

record FeeOnly(int fee) {}

record FeeTax(int fee, int tax) {}

// One small store, so every version reads the same card by its id.
final class Cards {
    private static final Map<String, FeeTax> BY_ID = Map.of(
            "c1", new FeeTax(40, 4),
            "c2", new FeeTax(70, 7));

    static FeeTax lookup(String id) {
        FeeTax card = BY_ID.get(id);
        if (card == null) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "card not found");
        }
        return card;
    }
}

@RestController
class CardVersions {
    @GetMapping("/v1/cards/{id}")
    FeeOnly v1(@PathVariable String id) {
        return new FeeOnly(Cards.lookup(id).fee());
    }

    @GetMapping("/v2/cards/{id}")
    FeeTax v2(@PathVariable String id) {
        return Cards.lookup(id);
    }
}

// Alternatives below: pick ONE strategy per API. Stacking all three on
// the same path still starts; the most specific match silently wins.
@RestController
class CardHeaderVersions {
    @GetMapping(value = "/cards/{id}", headers = "Api-Version=1")
    FeeOnly v1(@PathVariable String id) {
        return new FeeOnly(Cards.lookup(id).fee());
    }

    @GetMapping(value = "/cards/{id}", headers = "Api-Version=2")
    FeeTax v2(@PathVariable String id) {
        return Cards.lookup(id);
    }
}

@RestController
class CardMediaVersions {
    @GetMapping(value = "/cards/{id}", produces = "application/vnd.library.v1+json")
    FeeOnly v1(@PathVariable String id) {
        return new FeeOnly(Cards.lookup(id).fee());
    }

    @GetMapping(value = "/cards/{id}", produces = "application/vnd.library.v2+json")
    FeeTax v2(@PathVariable String id) {
        return Cards.lookup(id);
    }
}
```

Neeche ka JSON sample hai: `/v1/cards/c1`, phir `/v2/cards/c1`, phir `/v1/cards/c2` ki body, aur aakhir mein `/v1/cards/c9` ka status.

```output
{"fee":40}
{"fee":40,"tax":4}
{"fee":70}
404
```

Pehli line v1 hai. `FeeOnly` mein sirf `fee` hai, isliye tax JSON mein nahi aaya. Doosri line v2 hai. `FeeTax` fee `40` aur tax `4` rakhta hai. Teesri line dikhati hai ki `{id}` sach mein use hota hai: `c2` ki fee `70` hai, `c1` wali `40` nahi. Chauthi line anjaan id `c9` hai: method mapped hai, par map mein card nahi, isliye `lookup` 404 deta hai. Id body mein nahi hai. Purana client pehli line padh sakta hai. Naya client doosri line se tax nikaal sakta hai.

Ab path `/v9/cards/c1` hai. Koi method is path par mapped hai ya status `404` hai, yeh pehle guess karo.

```output
404
```

`v9` ke liye `@GetMapping` likha hi nahi gaya. Koi method is request ko nahi leta. Status `404` us kami ka sample hai. Yeh kisi `return 404` ka result nahi hai. v1 aur v2 mapped hain, isliye unka status is sample mein `404` nahi hai.

Khud try karo. Naya input: `GET /v2/cards/c2` aur `GET /v2/cards/c9`. Dono ka jawab kya hoga?

:::answer
`/v2/cards/c2` `{"fee":70,"tax":7}` dega, kyunki `lookup` map se `c2` ka card nikaalta hai. `/v2/cards/c9` 404 dega, kyunki `c9` map mein hai hi nahi aur `lookup` `ResponseStatusException` throw karta hai. Har id par hardcoded fee nahi milti.
:::

## Common mistakes

- Tax ko v1 ki body mein jod dena. Purana client toot sakta hai ya galat total dikha sakta hai.
- `v9` ke liye ek method likh kar `404` return karna. Unknown version mapped hi nahi hota.
- Header ya query ka default chhupa kar purani shape naye client ko de dena.
- v1 ko tab hata dena jab koi client ab bhi use call karta ho, ya chup chaap deprecate karna bina document note aur bina `Sunset` date ke.
- `{id}` ko ignore karke har card ke liye hardcoded fee return karna. Id se lookup karo; anjaan id par 404 do, nakli card mat banao.
- Path, header, aur media-type versioning ek path par thop dena. Isse startup fail nahi hota — sabse specific match chup chaap jeet jaata hai, isliye client predict nahi kar sakta ki use kaunsi shape milegi. Ek strategy chuno. Sirf identical mappings (same path, method, aur conditions) ambiguous kehkar startup par fail hoti hain.

## Summary

- **v1 aur v2.** Dono `{id}` se map mein card dhoondhte hain (`c1`: fee 40, tax 4; `c2`: fee 70, tax 7). `/v1/cards/c1` `FeeOnly` lautata hai, JSON mein sirf fee `40`; `/v2/cards/c1` `FeeTax` lautata hai, fee `40` aur tax `4` ke saath.
- **Do tarah ke 404.** Anjaan id (`/v1/cards/c9`) par method mapped hai par card nahi, isliye `lookup` 404 deta hai. `/v9/cards/{id}` par koi method mapped hi nahi hai, isliye wahan bhi sample status `404` hai.
- **Path aur purana client.** Fresher API version URL mein rakhti hai, taaki mapping seedha dikhe, aur v1 tab tak rehta hai jab tak koi client us shape ko call karta hai.
- **Strategies.** URI, header, aur media type (`Accept` + `produces`) teeno chalte hain; ek API ke liye ek chuno. Inhe thopne se startup fail nahi hota — sabse specific match jeet-ta hai — par woh winner client ke liye predict karna mushkil hai. Media-type match na ho to 406.
- **Deprecation.** Document mein `Sunset` date ke saath elaan karo, tab tak purani shape rakho, phir hata do (404, ya jaan boojh kar 410).

Agla chapter Spring Data JPA hai, jahan repository method naam se row dhoondhti hai.

## Practice

1. Naya input: `/v1/cards/c2`, `/v2/cards/c2`, `/v1/cards/c9` aur `/v3/cards/c2`. Har ek ka jawab kya hai?

:::answer
`/v1/cards/c2` sirf `{"fee":70}` deta hai, kyunki `FeeOnly` mein tax field hi nahi aur `c2` ki fee map mein 70 hai. `/v2/cards/c2` `{"fee":70,"tax":7}` deta hai. `/v1/cards/c9` 404 deta hai kyunki `c9` map mein nahi hai. `/v3/cards/c2` bhi 404 deta hai, par doosri wajah se: v3 par koi method mapped hi nahi.
:::

2. Tumhari API media-type versioning use karti hai. Client `GET /cards/c2` bhejta hai `Accept: application/vnd.library.v9+json` ke saath. Kaunsa status aayega, aur v1 shape kyun nahi?

:::answer
406 Not Acceptable. Koi method v9 media type produce nahi karta, isliye content negotiation imaandaari se fail hota hai. Chup chaap v1 shape de dena client ko woh contract dega jo usne maanga hi nahi; wahi chhupa default is chapter ki chetaavni hai.
:::

## Interview Q&A

:::qa
v1 aur v2 alag kyun hain?
---
v1 sirf fee lock karta hai, isliye purana client wahi shape padhta rehta hai. v2 naye client ke liye fee aur tax lock karta hai, aur v1 mein tax jodna purane app ko tod ya gumrah kar sakta hai.
:::

:::qa
URI, header, ya media-type versioning: kaunsa chunoge?
---
Pehle URI versioning: `/v1/cards/{id}` URL, logs, aur `@GetMapping` mein dikhta hai. Header (`Api-Version: 1`) aur media type (`Accept: application/vnd.library.v1+json`, `produces` ke saath) ek URL rakhte hain, par bhoola header default maangta hai aur unmatched media type 406 deta hai.
:::

:::qa
Unknown version aur unknown id, dono 404 kyun hain?
---
Wajah alag hai. `/v9/cards/{id}` par koi method mapped nahi, isliye Spring ko handler nahi milta aur woh 404 deta hai; nakli v9 method 404 return karke jhooth bolega ki version hai. Anjaan id, jaise `/v1/cards/c9`, par method mapped hai par lookup mein card nahi milta, isliye code `ResponseStatusException` se 404 deta hai.
:::

:::qa
v1 ko imaandaari se deprecate kaise karoge?
---
Use OpenAPI document mein deprecated mark karo, `Deprecation` aur `Sunset` headers mein hatane ki date bhejo, aur logs mein bache hue callers dekho. Sunset date tak purani shape chalti rakho, phir hata do taaki calls ko 404 mile, ya jaan boojh kar 410 Gone.
:::

:::qa
Kya do versioning strategies saath use kar sakte ho?
---
Ek API ke liye ek chuno. Path, header, aur media-type mappings ek path par thopne se startup fail nahi hota, kyunki unki conditions alag hain; jab request kai methods se match kare, Spring sabse specific match chunta hai, isliye jeetne wali shape client ke liye predict karna mushkil hai. Sirf do identical mappings — same path, method, aur conditions — ambiguous kehkar startup par fail hoti hain.
:::
