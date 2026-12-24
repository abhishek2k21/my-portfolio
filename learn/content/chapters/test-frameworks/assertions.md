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

Agar aap sirf aankh se output padhoge to galat `20` bhi `40` jaisa lag sakta hai, kyunki koi line expected aur actual ko saath rakh kar compare nahi karti. Isi tarah agar exception ka type galat ho aur test phir bhi pass dikh jaaye, to galat error handling seedha production mein pahunch jaati hai. Interviews mein `assertEquals` ke arguments ka order aur `assertThrows` ka kaam aksar poochha jaata hai, kyunki asli job mein fee check ko exact expected `40` aur invalid input ko exact exception type chahiye hota hai.

## Definition

Assertion ek aisi call hai jo expected aur actual values ko compare karti hai aur match na hone par test ko turant fail kar deti hai. `assertEquals` do values compare karta hai, jabki `assertThrows` ek exception class aur ek lambda lekar verify karta hai ki code sahi exception phenk raha hai ya nahi.

Chhota example: `assertEquals(40, price(2))` fee check karta hai, aur `assertThrows(IllegalArgumentException.class, () -> price(0))` zero cards ko reject karta hai. Dono alag `@Test` methods hote hain, aur fail hone par console sirf `fail` nahi, balki expected aur actual dono dikhata hai.

## How it works

### assertEquals expected pehle rakhta hai

`assertEquals(40, price(2))` mein `40` expected value hai aur `price(2)` actual value. Yeh order fixed hai kyunki JUnit failure message isi hisaab se banata hai—agar aap actual value pehle likh doge to message ulta padhega aur aap sahi number ko galat samajh sakte ho. Kyunki `price` cards ko `20` se multiply karta hai, `price(2)` `40` dekar pass hota hai; agar woh `20` de, to assertion turant fail ho jaata hai aur usi method ki aage ki lines nahi chaltin—isliye fee aur reject check do alag methods mein rakhte hain.

`if` statement se khud `fail` print karne ke bajaye assertion library khud expected aur actual dono values saaf message mein dikha deti hai, taaki har test mein boilerplate code na likhna pade.

### assertThrows type pakadta hai

`assertThrows(IllegalArgumentException.class, () -> price(0))` do cheezein leta hai: pehli expected exception ki class, aur doosri ek lambda jo code ko chalati hai. Lambda isliye zaroori hai kyunki assertion ko call khud apne try/catch ke andar chalani hoti hai—agar aap pehle hi `price(0)` call kar doge to exception test method se bahar nikal jayegi aur `assertThrows` use pakad hi nahi payega.

Yahan `price` zero ya kam cards pe `IllegalArgumentException` phenkta hai kyunki zero cards ka order valid nahi hai, aur `"cards"` batata hai kaun sa argument galat hai. `RuntimeException.class` jaise bade type ke bajaye `IllegalArgumentException.class` likhne se koi aur galat bug galti se pass nahi hota; aur agar lambda bina kuch phenke `0` lauta de, to `assertThrows` test ko fail kar deta hai.

### Dono checks alag methods hain

`twoCardsCostForty` sirf fee ka number check karta hai aur `zeroCardsIsRejected` sirf exception ka type—dono ko ek method mein rakhne se pehla failure doosre ko chhupa dega. `price` ke andar ka `if` production validation hai, test result print karne ke liye nahi; `@Test` runner ko dono methods dikhata hai, aur `Assertions.assertEquals` / `assertThrows` ke static imports har line pe poora class naam likhne se bachate hain.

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
