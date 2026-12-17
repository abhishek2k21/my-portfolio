---
title: "Data-Driven UI"
slug: data-driven-ui
section: ui-automation
description: "Ek @ParameterizedTest kai @CsvSource rows chalata hai. Meera aur Asha pass hain. Khaali naam fail hai, skip nahi."
tags: ["data-driven", "junit", "csv"]
code: none
template: concept
---

## Why it matters

Har naam ke liye naya test copy karoge to sign-in ka flow teen jagah hoga, aur ek jagah purana rule reh jaayega. Khaali required field ko skip bana doge to woh row chalti hi nahi, aur bug chhup jaata hai. Interviewer poochta hai ki `@ParameterizedTest` ek method ko kai rows kyun deta hai. Asli job mein Meera aur Asha ek hi `signIn` se jaati hain, aur khaali naam apni row par `fail` dikhata hai. Row ka result usi row ka hota hai.

## Definition

Data-driven UI ka matlab hai ek UI flow ko kai rows par chalana. English mein ise data-driven test kehte hain. Flow wahi rehta hai. Row badalti hai. JUnit mein `@ParameterizedTest` method ko har row par ek baar chalata hai, aur `@CsvSource` woh rows deta hai.

Chhota example teen rows hain: `Meera, pass`, `Asha, pass`, aur khaali naam ke saath `fail`. `''` khaali string hai. Test `page.signIn(name)` call karta hai aur result ke text ko us row ke expected se milata hai. Khaali row skip nahi hoti.

## How it works

### Ek method, kai rows

`eachRowKeepsItsResult` ek hi faisla har row par lagata hai. Woh `page.signIn(name)` call karta hai, phir `page.resultText()` padhta hai, phir `assertEquals(expected, actual)` chalata hai. Meera aur Asha dono isi method se jaate hain. Aap `meeraSignsIn` aur `ashaSignsIn` copy nahi karte. Copy mein teen jagah `signIn` hota hai. Ek jagah khaali naam ka rule purana reh jaata hai, doosri jagah naya. Ek method ek rule rakhta hai.

`@ParameterizedTest` JUnit ko batata hai ki yeh method ek baar nahi, har row par chalega. `@CsvSource` annotation `org.junit.jupiter.params.provider` mein hai, aur test annotation `org.junit.jupiter.params` mein hai. Dono `junit-jupiter-params` jar se aate hain. Sirf `junit-jupiter-api` ho to yeh annotations compile par milte hi nahi. Har row method ke arguments banti hai: pehla `String name`, doosra `String expected`.

### CsvSource khaali naam ko row banati hai

`@CsvSource` ki har string ek row hai. Comma do values ko alag karta hai. Pehli value name hai, doosri expected hai. `"Meera, pass"` name Meera aur expected pass hai. `"'', fail"` mein `''` quoted khaali value hai, isliye name khaali string hai aur expected `fail` hai. Bina quotes ke khaali column kabhi gayab ho jaata hai aur kabhi null ban jaata hai. Quotes isliye hain taaki khaali naam ek sachchi row rahe.

Order source ka order hai. Meera pehle hai, Asha baad mein, khaali naam aakhir mein. Sort mat karo, warna report ki line hil jaayegi. Order tabhi badlo jab aap use jaan boojh kar badlo aur expected bhi usi order mein padho. Row ka number report mein dikhta hai, jaise pehli call Meera hai aur teesri call khaali naam hai.

### Khaali field fail hai, skip nahi

Required naam khaali hai to product result par `fail` likhta hai. Check ko wahi `fail` maangna chahiye. `assertEquals("fail", actual)` tab pass hota hai jab product ne rok dikhayi. Yeh suite ko poora nahi giraata. Meera aur Asha apni rows par `pass` rehti hain. Teesri row chalti hai aur apna expected `fail` milati hai. Skip ka matlab yeh hota ki row chali hi nahi aur result gayab raha. `Assumptions.assumeFalse` ya `@Disabled` row ko hata dete hain. Log green dekh kar samajhta hai ki khaali naam theek hai. Woh theek nahi hai. Is chapter mein assume aur disabled hain hi nahi.

`page.signIn("")` khaali string bhejta hai. `resultText` `By.id("result")` ka `getText` hai, aur woh page class mein rehta hai, test ki copy mein nahi. Expected `fail` row ka hai. Locator page ka hai. Yeh wahi split hai jo framework shape ne rakha tha. Naya naam csv mein aata hai, `LoginPage` mein nahi.

### Har row apna pass ya fail rakhti hai

Ek row ka assert doosri row ko nahi rokta, jab tak aap runner ko fail-fast na bolo. Meera pass ho sakti hai aur khaali row apna `fail` dikha sakti hai. Agar aap teeno ko ek hi `assertEquals` mein jod do, ek string bana kar, to yeh pata nahi chalega kaun si row tooti. Alag invocation alag line hai. Report `eachRowKeepsItsResult(Meera, pass)` aur `eachRowKeepsItsResult(, fail)` alag dikhati hai. Khaali argument report mein khaali dikhta hai, kyunki name khaali string thi.

| | @CsvSource rows | Copy kiya hua method |
| --- | --- | --- |
| Kya hai | Ek flow, har row ek invocation | Har naam ki apni method |
| Syntax | `@CsvSource({"Meera, pass", "Asha, pass", "'', fail"})` | `meeraSignsIn` aur `ashaSignsIn` |
| Kab use karo | Jab flow same ho aur row badle | Jab flow khud alag ho |
| Speed ya memory | Ek method, teen calls | Teen copies, ek purani reh sakti hai |
| Common pitfall | Khaali row ko skip bana dena | Blank wala rule ek copy mein chhoot jaana |

Same sign-in flow ke liye `@CsvSource` chuno, kyunki khaali naam ka `fail` usi method mein rehta hai jisme Meera ka `pass` hai. Alag flow ho to alag method rakho, row mat banao.

## Example

`SignInRows` real annotations use karti hai. `resultText` page par hai.

```java
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.CsvSource;
import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import static org.junit.jupiter.api.Assertions.assertEquals;

public class SignInRows {
    private WebDriver driver;
    private LoginPage page;

    @ParameterizedTest
    @CsvSource({
        "Meera, pass",
        "Asha, pass",
        "'', fail"
    })
    void eachRowKeepsItsResult(String name, String expected) {
        page.signIn(name);
        String actual = page.resultText();
        assertEquals(expected, actual);
    }
}

class LoginPage {
    private final WebDriver driver;
    private final By result = By.id("result");

    LoginPage(WebDriver driver) {
        this.driver = driver;
    }

    void signIn(String who) {
        driver.findElement(By.id("name")).sendKeys(who);
        driver.findElement(By.id("login-button")).click();
    }

    String resultText() {
        return driver.findElement(result).getText();
    }
}
```

Teen rows par report kya dikhayegi? Pehle guess karo. Neeche ka text sample hai.

```output
SignInRows.eachRowKeepsItsResult(Meera, pass) PASSED
SignInRows.eachRowKeepsItsResult(Asha, pass) PASSED
SignInRows.eachRowKeepsItsResult(, fail) PASSED
```

Pehli row ne `signIn("Meera")` kiya aur result `pass` mila, jo expected tha. Doosri row Asha par wahi method chali. Teesri row ka name khaali string hai, kyunki `''` quoted empty hai. Product ne `fail` likha, assert ne `fail` maanga, isliye row pass hai. Yeh skip nahi hai. Row chali, aur uska result `fail` tha. Agar expected `skip` hota aur product `fail` dikhata, to teesri line `AssertionFailedError` hoti, expected skip but was fail.

Khud try karo. Khaali row par `Assumptions.assumeFalse(name.isBlank())` laga do. Report mein teesri row ka kya hoga?

:::answer
Row skip ho jaayegi aur `fail` wala assert chalega hi nahi. Log mein khaali naam gayab rahega, aur suite green dikhegi. Required field khaali ho to product `fail` dikhata hai, isliye row ko chalna chahiye aur expected `fail` hona chahiye. Assume is chapter mein nahi hai.
:::

## Common mistakes

- Meera aur Asha ke liye do methods copy kar dena, aur blank wala rule ek mein chhod dena.
- `''` ki jagah row ko hata dena, taaki khaali naam chale hi nahi.
- `Assumptions.assumeFalse` se blank row skip kar dena.
- Result ka `By.id` test method mein likh dena, page ke `resultText` ke bajaye.
- Teen rows ko ek string mein jod kar ek assert kar dena, taaki tooti hui row ka naam gayab ho.

## Summary

- **Ek method.** `@ParameterizedTest` `eachRowKeepsItsResult` ko har row par chalata hai.
- **Rows.** `@CsvSource` Meera pass, Asha pass, aur khaali naam fail deta hai.
- **Khaali.** `''` khaali string hai, aur woh row skip nahi hoti.
- **Assert.** `assertEquals(expected, page.resultText())` usi row ka result milata hai.
- **Page.** `signIn` aur `resultText` page par hain, test ki copy mein nahi.

Agle course mein API Testing with Postman aur REST Assured aayega.

## Practice

1. `@CsvSource` ki teesri row `"'', fail"` name aur expected kya banati hai?

:::answer
Name khaali string hai, kyunki `''` quoted empty value hai. Expected `fail` hai. Method `page.signIn("")` call karta hai aur `resultText` ko `fail` se milata hai. Yeh skip nahi hai. Row chalti hai. Product ko khaali required field par `fail` dikhana chahiye.
:::

2. Meera aur Asha ke liye do alag methods kyun nahi likhte?

:::answer
Do methods sign-in ko do jagah rakhte hain. Ek mein khaali naam ka rule purana reh jaata hai. `@ParameterizedTest` ek method ko har row par chalata hai, isliye `pass` aur `fail` ka faisla ek hi jagah rehta hai. Naya naam nayi csv value hai, naya method nahi. Flow alag ho tab alag method likho.
:::

## Interview Q&A

:::qa
Data-driven UI kya hai?
---
Ek UI flow ko kai rows par chalana data-driven UI hai. `@ParameterizedTest` method `eachRowKeepsItsResult` ko har `@CsvSource` row par ek baar chalata hai. Meera aur Asha `pass` hain. Khaali naam `fail` hai. Flow same rehta hai, row badalti hai. Har invocation apna assert rakhti hai, taaki tooti hui row ka naam report mein dikhe.
:::

:::qa
Khaali required field skip kyun nahi hai?
---
Skip ka matlab hai row chali hi nahi. Product khaali naam ko rokta hai aur result par `fail` likhta hai, isliye check ko wahi `fail` maangna chahiye. `''` csv mein khaali string hai. `Assumptions.assumeFalse` row ko hata deta hai aur bug chhup jaata hai. Teesri row chalti hai aur `assertEquals("fail", actual)` us rok ko dikhati hai.
:::

:::qa
@CsvSource aur copy kiye hue methods mein farak kya hai?
---
`@CsvSource({"Meera, pass", "Asha, pass", "'', fail"})` ek method ko teen arguments deta hai. Copy se `meeraSignsIn` aur `ashaSignsIn` ban jaate hain, aur blank wala rule ek copy mein chhoot sakta hai. Same flow ho to rows chuno. Flow khud alag ho, jaise login aur cart, to alag method rakho. Row un do flows ko ek csv mein mat jodna.
:::

:::qa
Result ka locator test mein kyun nahi hai?
---
`resultText` `By.id("result")` page class mein padhta hai. Test `page.signIn(name)` aur `page.resultText()` call karta hai. Naya naam csv ki row hai, page ki field nahi. Id badle to page badalti hai, rows nahi. Yeh wahi split hai jo pages aur data folders ka tha. Assert expected ko actual se milata hai, locator ko nahi.
:::
