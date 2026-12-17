---
title: "Status and Body"
slug: status-and-body
section: api-testing
description: "Status aur body ek response ke do checks hain. Status 200 ho aur state draft ho, to paid wala assert phir bhi fail hota hai."
tags: ["status", "body"]
code: none
template: concept
---

## Why it matters

Status 200 akela green dikhta hai, aur body ka state draft reh sakta hai. Server ne request accept kar li, par card abhi paid nahi hua. Sirf number assert karoge to galat state pass ban jaati hai. Name Meera aur fee 40 bhi usi response ke facts hain. Asli job mein 200 ke peeche galat state chhup jaati hai, isliye ticket pehle number likhta hai aur phir field. Interviewer poochta hai ki 200 poora pass kyun nahi hai.

## Definition

Status check aur body check ek response ke do sawal hain. English mein inhe status check aur body check kehte hain. Status number hai. Body fields hain. Har field ka expected alag hota hai.

Chhota example card 1 pe status 200 maangta hai, name Meera maangta hai, aur fee 40 maangta hai. Teeno ek hi `then()` pe likhe jaate hain. Doosri chain state `paid` maangti hai. Sample body mein state `draft` hai, isliye woh assert fail hota hai. 200 ne galat state ko nahi bachaya. Number pehla sawal hai. Field doosra sawal hai.

## How it works

### Do sawal, ek response

Ek response pe do sawal hain. Pehla sawal yeh hai ki server ne request accept ki ya nahi. Uska jawab status hai. Doosra sawal yeh hai ki andar ka field wahi hai jo client maanta hai. Uska jawab body hai. 200 pehle sawal ka haan hai. Woh doosre sawal ka haan nahi hai. Paid card pe status 200 ho sakta hai, name Meera ho sakta hai, aur fee 40 ho sakta hai. Draft card pe status phir bhi 200 ho sakta hai, kyunki server ne request padh li aur use reject nahi kiya. State `draft` hai aur expected `paid` hai. Case fail hai.

Agar aap sirf `statusCode(200)` likho, draft pass ban jaata hai. Wahi bug hai jo doosri chain dikhati hai. Pehli chain teen facts maangti hai: number 200, name Meera, aur fee 40. Fee JSON number hai, text nahi. `equalTo(40)` number 40 maangta hai. String `"40"` us matcher se pass nahi hoti, kyunki type alag hai. Is chapter ka type agle schema chapter ka topic hai. Yahan itna kaafi hai ki fee ka matcher number se milta hai.

### Har path apna matcher rakhta hai

`body("name", equalTo("Meera"))` sirf path `name` dekhta hai. `body("fee", equalTo(40))` sirf path `fee` dekhta hai. Alag calls isliye hain kyunki fail ka message us path ka naam likhta hai. Poori body ko ek lambi string se `equalTo` karoge to field ka order badalne pe test fail ho jaata hai, chahe facts same hon. Server ek naya field jod de to poori string phir tut jaati hai. Path ka naam stable rehta hai. Index stable nahi rehta. Isliye aap `body("[0]")` se naam nahi padhte jab object ke keys ka naam pata ho.

Do `body` calls ek hi `then()` pe chain hoti hain. Pehli fail ho to doosri bhi report mein aa sakti hai, kyunki REST Assured baaki expectations bhi collect karti hai. Aap sirf pehli line mat padho. Fee galat ho aur naam sahi ho to message fee dikhata hai. Naam galat ho to message name dikhata hai. Ek shabd invalid dono ko chhupa deta hai, isliye path ko report mein copy karo.

Status ko body ke saath ek string mein mat jodo. 200 field nahi hai. Use `statusCode` se check karo. Body ke fields ko `body` se check karo. Ek line mein number aur JSON mila doge to aap 200 ko naam padh loge. Report mein pehli line status rakho. Agli lines fields rakho. Reader ko pata chalta hai kaun sa check kis hisse ka hai.

### Draft, paid ke assert ko fail karta hai

Doosri chain status 200 ke saath `body("state", equalTo("paid"))` likhti hai. Sample body mein `name` Meera hai, `fee` 40 hai, aur `state` draft hai. Status wala assert pass ho sakta hai. Name is chain mein hai hi nahi. State wala assert fail hota hai, kyunki draft paid nahi hai. Sample result failed assertion hai. Yeh test ka bug nahi hai. Yeh test ne product ka bug pakda hai. Expected paid tha. Actual draft hai. Green status is row ko pass nahi banata.

State aur name alag fields hain. Meera sahi ho to bhi draft galat reh sakta hai. Fee 40 sahi ho to bhi state apna sawal hai. Isliye pehli chain ke teen pass doosri chain ko pass nahi banate. Doosri chain alag expected rakhti hai. Aap dono chains ko ek test mein tab jodo jab ek hi response pe state bhi required ho. Is lesson mein woh alag isliye hain taaki 200 plus sahi naam, aur 200 plus galat state, dono results saaf dikhen.

Missing key alag fail hai. Agar body mein `state` ho hi nahi, to path ka matcher value paid nahi paata aur fail hota hai. Draft ka matlab key hai aur value galat hai. Missing ka matlab key gayab hai. Dono tickets alag hain. Is page ka sample draft dikhata hai, missing nahi, taaki 200 ke saath galat value saaf rahe. Developer ko pata chalna chahiye ki value badalni hai, key jodni nahi.

| | Status check | Body check |
| --- | --- | --- |
| Kya hai | Response ke number ka compare | Ek JSON path ki value ka compare |
| Syntax | `statusCode(200)` | `body("name", equalTo("Meera"))` aur `body("fee", equalTo(40))` |
| Kab use karo | Jab yeh poochna ho ki request accept hui | Jab yeh poochna ho ki field sahi hai |
| Speed ya memory | Ek integer compare | Har path ek matcher, poori string nahi |
| Common pitfall | 200 ko poora pass maan lena | Poori body ko ek string se equal karna |

Dono checks chuno. Sirf status isliye nahi, kyunki 200 ke saath state draft ho to paid wala assert fail hota hai. Sirf body isliye nahi, kyunki 500 purana naam le kar aa sakta hai.

## Example

Pehli chain teen facts maangti hai. Status 200 hai, name Meera hai, aur fee 40 hai. Guess karo ki teeno milne pe chain pass hoti hai ya nahi.

```java
import static io.restassured.RestAssured.given;
import static org.hamcrest.Matchers.equalTo;

import org.junit.jupiter.api.Test;

class PaidCardTest {
    @Test
    void nameAndFee() {
        given().baseUri("https://example.com")
            .when().get("/cards/1")
            .then().statusCode(200)
                .body("name", equalTo("Meera"))
                .body("fee", equalTo(40));
    }
}
```

Neeche ka result sample hai, aur yeh page kisi server ko call nahi karti.

```output
status 200
name Meera
fee 40
```

`statusCode(200)` number dekhta hai. Pehla `body` path `name` ko Meera se milata hai. Doosra `body` path `fee` ko number 40 se milata hai. Teeno pass hon to method pass hoti hai. State is chain mein nahi hai, isliye draft is method ko nahi todta.

Doosri chain state paid maangti hai. Sample body mein state draft hai. Pass hoga ya fail, yeh guess karo.

```json
{
  "name": "Meera",
  "fee": 40,
  "state": "draft"
}
```

```java
import static io.restassured.RestAssured.given;
import static org.hamcrest.Matchers.equalTo;

import org.junit.jupiter.api.Test;

class DraftStateTest {
    @Test
    void stateShouldBePaid() {
        given().baseUri("https://example.com")
            .when().get("/cards/1")
            .then().statusCode(200)
                .body("state", equalTo("paid"));
    }
}
```

```output
1 expectation failed.
JSON path state doesn't match.
Expected: paid
  Actual: draft
```

Status 200 sample body ke saath aa sakta hai. `equalTo("paid")` draft ko accept nahi karta, isliye assertion fail hoti hai. Name Meera aur fee 40 is fail ko nahi rokte, kyunki yeh chain un paths ko nahi dekhti. Fail ka path `state` hai. Expected paid hai. Actual draft hai.

Khud try karo. Status 200 hai, name Meera hai, fee 40 hai, aur state draft hai. Pehli chain kya karti hai, aur doosri chain kya karti hai?

:::answer
Pehli chain pass hoti hai, kyunki woh status, name, aur fee dekhti hai, state nahi. Doosri chain fail hoti hai, kyunki `body("state", equalTo("paid"))` draft se nahi milta. 200 dono mein same ho sakta hai. Body ka sawal alag rehta hai.
:::

## Common mistakes

- Sirf `statusCode(200)` ko pass kehna jab state draft ho.
- Poori JSON ko ek string se `equalTo` karna, taaki field ka order test tod de.
- Fee ko string `"40"` se milana jab body mein number 40 ho.
- Status aur body ko ek line mein jod dena, phir 200 ko field padh lena.
- Failed assertion ko test ki galti samajhna jab expected paid tha aur actual draft tha.

## Summary

- **Do checks.** Status number hai aur body JSON paths hain. Dono ka expected alag hota hai.
- **Teen facts.** Pehli chain status 200, name Meera, aur fee 40 ek saath maangti hai.
- **Draft.** Doosri chain state paid maangti hai, sample body draft rakhti hai, aur assertion fail hoti hai.
- **Path.** Har `body` call ek path ka naam rakhti hai, poori string ka order nahi.
- **200 kaafi nahi.** Green status galat state ko pass nahi banata.

Agla chapter JSON Schema hai. Wahan required fields aur unke types ek schema file se check hote hain.

## Practice

1. Pehli chain kaun se teen facts maangti hai?

:::answer
Status 200, name Meera, aur fee 40. `statusCode(200)` number dekhta hai. `body("name", equalTo("Meera"))` naam dekhta hai. `body("fee", equalTo(40))` number fee dekhta hai. State is chain mein nahi hai.
:::

2. Sample body mein state draft hai aur chain `equalTo("paid")` maangti hai. Result kya hai?

:::answer
Assertion fail hoti hai. Message path `state` likhta hai, expected paid dikhata hai, aur actual draft dikhata hai. Status 200 is fail ko nahi rokta. Name Meera aur fee 40 bhi nahi rokte, kyunki yeh assert unhe nahi dekhta.
:::

## Interview Q&A

:::qa
Status aur body alag checks kyun hain?
---
Status yeh kehta hai ki server ne request accept ki ya nahi. Body yeh kehti hai ki JSON path ki value expected se milti hai ya nahi. 200 pehle sawal ka haan ho sakta hai aur doosra sawal phir bhi na ho. Draft state ke saath 200 fail hai jab expected paid ho. Ek assert dono sawal chhupa nahi sakta.
:::

:::qa
State draft pe assertion fail kyun hoti hai?
---
Doosri chain `body("state", equalTo("paid"))` likhti hai. Sample body state draft rakhti hai. Paid aur draft alag values hain, isliye matcher fail hota hai. Status 200 us body ke saath aa sakta hai. Green number galat field ko pass nahi banata. Fail product ka bug dikhata hai.
:::

:::qa
Poori body ko ek string se equal kyun nahi karte?
---
Server fields ka order badal sakta hai aur ek naya field jod sakta hai, jabki naam aur fee same rehte hain. Poori string ka `equalTo` us order pe fail ho jaata hai. `body("name", ...)` aur `body("fee", ...)` path se padhte hain. Fail ka message us path ka naam likhta hai. Index se padhna kamzor hai, kyunki index badal sakta hai.
:::

:::qa
Fee 40 string kyun nahi hai?
---
Sample body mein fee JSON number 40 hai. `equalTo(40)` wahi number maangta hai. String `"40"` type alag hai, isliye number wala matcher use pass nahi karta. Status 200 type ko theek nahi karta. Path `fee` ka message batata hai ki value mili kis type ki. Report mein actual number likho, quotes mein text nahi.
:::
