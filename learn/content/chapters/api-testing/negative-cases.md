---
title: "Negative API Cases"
slug: negative-cases
section: api-testing
description: "Negative case jaan kar kharab body bhejta hai aur 400 expect karta hai. Negative amount pe 200 aaye to assertion fail hoti hai."
tags: ["negative", "validation"]
code: none
template: concept
---

## Why it matters

Happy path amount 40 pe 200 dikhata hai. Kharab amount pe bhi 200 aa jaaye to aap use pass keh dete ho, kyunki number green hai. Negative case ulta expect karta hai. Missing amount 400 hai, empty amount 400 hai, aur negative amount bhi 400 hai. Asli job mein galat input ka 200 galat fee bana deta hai, isliye expected 4xx hota hai, success nahi hota. Interviewer poochta hai ki 200 negative row pe fail kyun hai.

## Definition

Negative case woh request hai jo jaan kar kharab bheji jaati hai. English mein ise negative case kehte hain. Expected status 4xx hai, 200 nahi hota. Server ko reject karna chahiye. Missing field, empty field, aur negative number alag rows hain. Teeno pe status 400 ho sakta hai, aur wajah alag hoti hai.

Chhota example teen POST hain. Body mein amount key na ho to `statusCode(400)` hai. Amount `""` ho to phir 400 hai. Amount `-1` ho to phir 400 hai. Agar negative amount pe server 200 de, to teesra test fail hota hai. Woh fail sahi hai, kyunki test ne galat accept pakda.

## How it works

### Jaan kar kharab, expected bhi reject

Happy case sahi input bhejta hai aur 200 maangta hai. Negative case galat input bhejta hai aur 400 maangta hai. Galat input pe 200 aana success nahi hai. Woh bug hai. Server ne woh amount accept kar liya jise use reject karna chahiye tha. Isliye teesri chain `statusCode(400)` likhti hai. Actual 200 ho to message kehta hai expected 400 tha aur actual 200 hai. Aap us fail ko test ki galti mat kaho. Test ne product ko pakda.

400 validation ka code hai. Client ne kharab body bheji, aur server ne use samajh kar mana kar diya. 404 missing id hai. 401 header hai. 500 server ka crash hai. Negative case ko 500 mat banao. Crash expected nahi hai. Saaf 400 expected hai. `contentType("application/json")` isliye lagta hai kyunki body JSON hai. Bina content type ke server 415 de sakta hai, aur aap samajh baithoge ki amount ka rule fail hua. 415 alag ticket hai. Use 400 wali row mein mat jodo.

### Missing, empty, aur negative alag rows hain

Missing ka matlab JSON mein `amount` key hai hi nahi. Body `{"name":"Meera"}` hai. Empty ka matlab key hai aur value `""` hai. Body `{"name":"Meera","amount":""}` hai. Negative ka matlab key hai aur number zero se chhota hai. Body `{"name":"Meera","amount":-1}` hai. Teeno chains `post("/cards")` karti hain aur `statusCode(400)` maangti hain. Number same ho sakta hai. Body alag hai, isliye row alag hai.

Sirf 400 assert karoge aur body ka farak report mein nahi likhoge to developer galat jagah dekhega. Missing pe form field jodna hai. Empty pe khaali string reject karni hai, key ke maujood hone ke baad. Negative pe range rokni hai, taaki zero se chhota number fee na bane. Teen fixes hain. Ek status unhe ek bug bana deta hai jab aap row ka naam chhod dete ho.

Har test apni body string khud likhta hai. Ek shared string ko beech mein mat badlo. Pehla test string se amount hata de aur doosra test wahi string padhe, to empty wali row missing ban jaayegi. Aap samajhoge server ne khaali value reject ki, jab asal mein key gayab thi. Apni body is jhoot ko rokti hai.

### 200 negative amount ko pass nahi banata

Amount `-1` zero se chhota hai. Fee negative nahi honi chahiye. Server 400 de to negative case pass hai. Server 200 de to `statusCode(400)` fail hota hai. Sample result wahi failed assertion hai. Expected status code 400 tha. Actual 200 tha. Green number is test ko pass nahi karta, kyunki expected green nahi tha. Ulta sawal hai. Happy path 200 maangta hai. Yeh path 400 maangta hai. Ek hi assert dono ko nahi de sakta.

Agar aap negative row ko happy method se chalaoge, 400 aate hi woh fail keh dega, kyunki usne 200 maanga tha. Yahan 400 expected hai. 200 unexpected hai. Dono ko ek folder mein milaoge to reader expected ulta padh lega. Test ka naam row ka naam hona chahiye, jaise missing, empty, ya negative. Naam `post card` teenon ko ek happy call bana deta hai.

| | Missing amount | Empty amount | Negative amount |
| --- | --- | --- | --- |
| Kya hai | Key `amount` hai hi nahi | Key hai aur value khaali string hai | Number zero se chhota hai |
| Syntax | `{"name":"Meera"}` aur 400 | `amount` `""` aur 400 | `amount` `-1` aur 400 |
| Kab use karo | Jab client field chhod de | Jab client khaali string bheje | Jab client minus number bheje |
| Speed ya memory | Ek POST, chhoti body | Ek POST, khaali value | Ek POST, galat range |
| Common pitfall | Empty ko missing keh dena | 415 ko 400 samajh lena | 200 ko is row ka pass kehna |

Teen rows alag rakho, kyunki status 400 same ho sakta hai aur fix alag hai. Negative amount pe 200 aaye to fail chuno, kyunki expected 400 tha.

## Example

Teen POST apni body ke saath 400 maangte hain. Pehli body mein amount hota hi nahi.

```java
import static io.restassured.RestAssured.given;

import org.junit.jupiter.api.Test;

class MissingAmountTest {
    @Test
    void missingAmountIs400() {
        given().baseUri("https://example.com")
            .contentType("application/json")
            .body("{\"name\":\"Meera\"}")
            .when().post("/cards")
            .then().statusCode(400);
    }
}
```

Doosri body amount ko khaali string rakhti hai.

```java
import static io.restassured.RestAssured.given;

import org.junit.jupiter.api.Test;

class EmptyAmountTest {
    @Test
    void emptyAmountIs400() {
        given().baseUri("https://example.com")
            .contentType("application/json")
            .body("{\"name\":\"Meera\",\"amount\":\"\"}")
            .when().post("/cards")
            .then().statusCode(400);
    }
}
```

Teesri body amount `-1` bhejti hai aur 400 maangti hai. Server 200 de to yeh test fail hota hai.

```java
import static io.restassured.RestAssured.given;

import org.junit.jupiter.api.Test;

class NegativeAmountTest {
    @Test
    void negativeAmountIs400() {
        given().baseUri("https://example.com")
            .contentType("application/json")
            .body("{\"name\":\"Meera\",\"amount\":-1}")
            .when().post("/cards")
            .then().statusCode(400);
    }
}
```

Neeche ka result sample hai, aur yeh page kisi server ko call nahi karti. Negative amount pe actual status 200 aa gaya.

```output
1 expectation failed.
Expected status code <400> but was <200>.
```

`statusCode(400)` ne 200 ko accept nahi kiya. Yeh fail test ki kami nahi hai. Server ne minus amount accept kar liya, isliye assertion tooti. Missing aur empty rows apna 400 tab pass hoti hain jab server reject kare. Unhe is fail se mat jodo. Unki body alag hai.

Khud try karo. Amount `-1` hai aur server 200 deta hai. Test pass hota hai ya fail, aur expected number kya tha?

:::answer
Test fail hota hai. Expected status 400 tha. Actual 200 tha. Message yahi dono numbers likhta hai. 200 is row ka pass nahi hai, kyunki negative case reject maangta hai.
:::

## Common mistakes

- Negative case se 200 expect karna, kyunki happy tests 200 maangte hain.
- Missing amount aur empty amount ko ek body mein jod dena.
- `contentType` chhod dena, phir 415 ko amount ka 400 samajh lena.
- Negative amount ke 200 ko pass kehna.
- 400 ko 500 kehna. Validation server crash nahi hai.

## Summary

- **Negative.** Jaan kar kharab POST 400 expect karta hai, 200 nahi maangta.
- **Missing.** Amount key gayab ho to `statusCode(400)` likha jaata hai.
- **Empty.** Amount khaali string ho to alag test phir 400 maangta hai.
- **Minus.** Amount `-1` bhi 400 maangta hai. Actual 200 assertion ko fail karta hai.
- **Apni body.** Har test apni JSON string rakhta hai, taaki row ka naam sach rahe.

Agla chapter Test Data hai. Wahan har row apna card laati hai, previous test ka id nahi padhti.

## Practice

1. Missing amount aur empty amount ki body alag kaise hai, aur status kya expect hota hai?

:::answer
Missing body `{"name":"Meera"}` hai, ismein amount key nahi hai. Empty body `{"name":"Meera","amount":""}` hai, ismein key hai aur value khaali hai. Dono tests `statusCode(400)` likhte hain. Fix alag hai, isliye row alag hai.
:::

2. Amount `-1` pe server 200 de to test kya karta hai?

:::answer
`statusCode(400)` fail hota hai. Message expected 400 aur actual 200 likhta hai. Yeh fail sahi hai, kyunki server ne kharab amount accept kar liya. Green status is row ko pass nahi banata.
:::

## Interview Q&A

:::qa
Negative case expected kya rakhta hai?
---
Negative case jaan kar kharab request bhejta hai aur 400 expect karta hai, 200 nahi maangta. Galat input pe 200 bug hai, kyunki server ne woh amount accept kar liya jise use reject karna chahiye tha. Happy path 200 maangta hai. Negative path reject maangta hai. Dono ko ek expected mat do. Content type JSON hona chahiye, warna 415 alag ticket ban jaata hai.
:::

:::qa
Missing amount aur empty amount alag kyun hain jab dono 400 hain?
---
Missing ka matlab key amount body mein hai hi nahi. Empty ka matlab key hai aur value khaali string hai. Number same ho sakta hai, fix alag hai. Chhoda hua field form pe add hota hai. Khaali string key ke baad reject hoti hai. Sirf 400 likhoge to developer galat jagah dekhega. Har test apni body khud likhta hai.
:::

:::qa
Negative amount pe 200 fail kyun hai?
---
Amount zero se chhota hai, isliye chain `statusCode(400)` likhti hai. Actual 200 ho to assertion fail hoti hai. Message expected 400 aur actual 200 dikhata hai. Green status is row ko pass nahi banata. Fail test ki galti nahi hai. Server ne minus amount accept kar liya, aur test ne use pakda.
:::

:::qa
400 ko 500 kyun nahi kehte?
---
400 ka matlab server ne body padh li aur validation pe mana kar diya. 500 ka matlab server khud toot gaya. Negative amount client ki galti hai, crash nahi hota. Use 500 likhoge to developer form ki jagah crash log dekhega. Saaf 400 expected hai. Content type bhoolne se 415 aata hai, aur woh bhi 500 nahi hai.
:::
