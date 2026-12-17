---
title: "Assertions"
slug: assertions
section: test-frameworks
description: "assertEquals expected aur actual ko compare karta hai. assertThrows IllegalArgumentException ka type maangta hai jab price zero cards pe throw kare."
tags: ["assert", "junit", "expected"]
code: none
template: concept
---

## Why it matters

Aankh se `40` padh loge to ek galat `20` bhi theek lag sakta hai, kyunki koi line expected aur actual ko saath nahi rakhti. Exception ka type galat ho aur aap phir bhi pass bol do, to galat error production tak chala jaata hai. Interviewer poochta hai ki `assertEquals` ke arguments kis order mein hain aur `assertThrows` kya pakadta hai. Asli job mein fee ka check expected 40 maangta hai aur blank input ka check exception ka type maangta hai, aur yeh page in tests ko start nahi karta.

## Definition

Assertion woh call hai jo expected aur actual ko compare karti hai aur barabar na hon to test fail kar deti hai. English mein ise assertion kehte hain. `assertEquals` do numbers maangta hai. `assertThrows` ek exception class aur ek lambda maangta hai. Chhota example: `assertEquals(40, price(2))` fee check karta hai, aur `assertThrows(IllegalArgumentException.class, () -> price(0))` zero cards ko reject karta hai. Dono alag `@Test` methods hain. Fail ka message expected aur actual dono dikhata hai, sirf ek word `fail` nahi.

## How it works

### assertEquals expected pehle rakhta hai

`assertEquals(40, price(2))` mein 40 expected hai aur `price(2)` actual hai. Order isliye fixed hai kyunki failure ka message in dono ko naam dekar dikhata hai. Expected pehli jagah ho to message kehta hai ki aapne 40 manga aur code ne kuch aur diya. Actual pehle likh doge to message ulta padhta hai aur aap sahi number ko galat samajh baithte ho. `price` do cards pe 20 guna karta hai, isliye `price(2)` 40 hota hai. Barabar hon to method pass hota hai. `price(2)` agar 20 lautaaye, to assertion fail hoti hai aur method rukta hai. Agla assertion usi method mein ho to woh chalta hi nahi. Isliye fee ka check aur reject ka check do methods hain.

Message mein expected aur actual dono aate hain. Aap console pe sirf `fail` nahi dekhte. Aap dekhte ho kaun sa number manga tha aur kaun sa aaya. Yahi wajah hai ki assertion `if` se print karne se alag hai. `if` aapko khud word likhwaata hai. Assertion library word aur numbers khud banati hai. Aap unhe har test mein dubara nahi likhte.

### assertThrows type pakadta hai

`assertThrows(IllegalArgumentException.class, () -> price(0))` do cheezein maangta hai. Pehli exception ka class object hai. Doosri woh lambda hai jo code chalati hai. Lambda isliye hai kyunki assertion ko call khud chalani hai. Aap pehle `price(0)` chala doge to exception test ke bahar nikal jaayegi aur `assertThrows` use pakad hi nahi paayega. Lambda ke andar call tab chalti hai jab assertion taiyaar ho.

`price` zero se kam ya zero cards pe `IllegalArgumentException` throw karti hai, kyunki zero cards ki fee 0 hoti hai aur 0 ek asli order nahi hai. Message `"cards"` batata hai ki kaun sa argument kharab hai. `assertThrows` type match kare to test pass hota hai. Type `RuntimeException` ki jagah `IllegalArgumentException` isliye likha hai kyunki bahut si galatiyan `RuntimeException` hain. Bahut chauda type galat bug ko bhi pass kar deta hai. Lambda kuch throw hi na kare to assertion fail hoti hai. Chup chaap 0 lautaana pass nahi hai. Exception ka message alag se check ho sakta hai. Is chapter ka fact type hai. Message ki poori line baad ka tight check hai.

### Dono checks alag methods hain

`twoCardsCostForty` sirf fee ka number dekhta hai. `zeroCardsIsRejected` sirf exception ka type dekhta hai. Ek method mein dono hon to pehla fail doosre ko chhupa deta hai. `price` ek hi jagah rule rakhti hai, taaki test copy karke alag hisaab na lagaaye. Test production code ko call karta hai. Test khud `if` se `pass` print nahi karta. `@Test` runner ko method dikhata hai, jaise pichhle chapter mein tha. Yahan naya hissa assertion ka shape hai.

`price` ka `if` production rule hai. Woh test ka result print nahi karta. Woh galat input pe exception phenkta hai aur sahi input pe number lautata hai. Test un dono raaston ko alag methods se pakadta hai.

| | assertEquals | assertThrows |
| --- | --- | --- |
| Kya hai | Do values ka compare | Exception ke type ka check |
| Syntax | `assertEquals(40, price(2))` | `assertThrows(IllegalArgumentException.class, () -> price(0))` |
| Kab use karo | Number ya text expected ho | Galat input throw kare |
| Speed ya memory | Ek compare | Lambda ke andar ek call |
| Common pitfall | Actual ko pehle likh dena | Exception ko lambda se bahar chala dena |

Number ke liye `assertEquals` chuno, kyunki message expected aur actual dikhata hai. Throw ke liye `assertThrows` chuno, kyunki type bina uske test ke bahar nikal jaata hai.

Import `static org.junit.jupiter.api.Assertions.assertEquals` aur `assertThrows` isliye hain taaki method ka naam seedha dikhe. Poora class naam har line pe likhoge to fact chhup jaata hai. Dono static imports ek hi class se aate hain.

## Example

Class neeche hai. `price` rule rakhti hai. Do tests us rule ko do raaston se check karte hain.

```java
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;

class FeeCheck {
    static int price(int cards) {
        if (cards < 1) {
            throw new IllegalArgumentException("cards");
        }
        return cards * 20;
    }

    @Test
    void twoCardsCostForty() {
        assertEquals(40, price(2));
    }

    @Test
    void zeroCardsIsRejected() {
        assertThrows(IllegalArgumentException.class, () -> price(0));
    }
}
```

`price(2)` `40` lautata hai, isliye pehla assert pass hota hai. `price(0)` `IllegalArgumentException` throw karti hai, isliye doosra assert pass hota hai. Lambda `() -> price(0)` call ko assertion ke andar rakhti hai.

Neeche wali line ek lesson sample hai. Fail pe message kya kehta hai, yeh guess karo, agar `price(2)` galti se 20 de.

```output
expected: <40> but was: <20>
```

Expected 40 hai, kyunki assert ki pehli jagah 40 hai. Actual 20 hai, kyunki `price(2)` ne 20 diya. Message dono dikhata hai. Yeh kisi company ka bug report nahi hai. Sahi `price` pe `twoCardsCostForty` pass hota hai aur yeh line banti hi nahi.

Khud try karo. `assertThrows` ki jagah pehle `price(0)` chala do aur exception ko test method ke bahar aane do. `assertThrows` use kyun nahi pakadta?

:::answer
Call assertThrows se pehle chalegi to exception test method se bahar nikal jaayegi. assertThrows ki lambda chalegi hi nahi. Assertion tab pakadti hai jab call uske andar ho. Isliye shape () -> price(0) hai, price(0) akela nahi.
:::

## Common mistakes

- `assertEquals` mein actual pehle aur expected baad mein likh dena.
- Exception ko lambda se bahar chala dena, taaki `assertThrows` use na pakde.
- `Exception.class` jaisa bahut chauda type likh dena.
- Fee aur reject ko ek hi method mein daalna.
- Fail ko sirf word `fail` se padhna aur expected number na dekhna.

## Summary

- **assertEquals.** Pehle expected, phir actual. `assertEquals(40, price(2))` fee check karta hai.
- **Message.** Fail pe line expected aur actual dono dikhati hai, sirf ek word nahi.
- **assertThrows.** Type aur lambda maangta hai. `IllegalArgumentException` zero cards pe aani chahiye.
- **Lambda.** `() -> price(0)` call ko assertion ke andar rakhta hai.
- **Do methods.** Fee ka number aur exception ka type alag `@Test` hain.

Agla chapter Data-Driven Tests hai. Wahan ek method teen rows chalata hai, `2,2,4` aur `0,5,5` aur `3,3,6`.

## Practice

1. `assertEquals(40, price(2))` fail ho aur actual 20 ho. Message mein kaun sa number expected hai?

:::answer
Expected 40 hai, kyunki woh pehla argument hai. Actual 20 hai, jo price ne diya. Message expected: <40> but was: <20> jaisa hota hai. Arguments ulta likhoge to 20 expected ban jaayega aur 40 actual. Padhne wala galat number ko sahi maan lega.
:::

2. `price(0)` lambda ke bahar kyun nahi chalate?

:::answer
Bahar chalogay to IllegalArgumentException test method se nikal jaati hai aur assertThrows call hota hi nahi. Lambda assertion ko mauka deti hai ki woh call khud chalaye aur type pakde. Kuch throw na ho to assertion fail hoti hai. Chup chaap 0 lautana pass nahi hai.
:::

## Interview Q&A

:::qa
assertEquals ke dono arguments kis order mein hote hain?
---
Pehla expected hota hai aur doosra actual. assertEquals(40, price(2)) mein 40 woh fee hai jo aap maangte ho, aur price(2) woh number hai jo method nikalta hai. Fail ka message in dono ko alag dikhata hai. Order ulta ho to message sahi aur galat ko aapas mein badal deta hai. Isliye expected hamesha pehli jagah rehta hai.
:::

:::qa
assertThrows lambda kyun maangta hai?
---
Assertion ko call khud chalani hoti hai, tabhi woh exception pakad sakti hai. Aap price(0) pehle chala doge to exception test ke bahar nikal jaati hai. () -> price(0) call ko andar rakhta hai. Pehla argument IllegalArgumentException.class hai, taaki type match ho. Bahut chauda type galat bug ko bhi pass kar sakta hai.
:::

:::qa
price(0) pass kab hota hai?
---
Tab hota hai jab price IllegalArgumentException throw kare. assertThrows type match kare to zeroCardsIsRejected pass hota hai. Method 0 lautaye aur throw na kare to assertion fail hoti hai. Message cards yeh batata hai ki argument kharab hai. Type ka check is chapter ka fact hai.
:::

:::qa
Do asserts ek method mein kyun nahi rakhte?
---
Pehli failure method ko rok deti hai aur doosra assert chalta hi nahi. Fee ka number aur exception ka type do facts hain. twoCardsCostForty sirf 40 dekhta hai. zeroCardsIsRejected sirf type dekhta hai. Alag @Test alag naam deta hai, isliye report yeh kehti hai ki kaun sa fact toota.
:::
