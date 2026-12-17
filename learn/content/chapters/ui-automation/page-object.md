---
title: "Page Object"
slug: page-object
section: ui-automation
description: "Page object ek class hai jisme locators fields hain aur signIn findElement, sendKeys, aur click chalata hai. Test sirf page.signIn call karta hai."
tags: ["page-object", "locator", "selenium"]
code: none
template: concept
---

## Why it matters

Locator agar test method ke andar pada ho to button ka id badalte hi har test edit maangta hai. Do screens ek hi class mein hon to login ka change cart ke total ko bhi chhed deta hai. Interviewer poochta hai ki test `By` kyun nahi dekhta. Asli job mein `LoginPage` locators rakhti hai, aur test sirf `page.signIn("Meera")` call karta hai. Id ek file mein badalti hai, expected doosri file mein rehta hai.

## Definition

Page object woh class hai jo ek screen ke locators aur us screen ke actions ek jagah rakhti hai. English mein ise page object kehte hain. Constructor `WebDriver` leta hai, kyunki session pehle se bana hota hai. Locators fields hain. Actions methods hain.

Chhota example `LoginPage` hai. `nameField` `By.id("name")` hai aur `loginButton` `By.id("login-button")` hai. `signIn` un fields par `findElement`, `sendKeys`, aur `click` chalata hai. Test method ke andar sirf `page.signIn("Meera")` hota hai.

## How it works

### Fields locators hain, methods kaam hain

Locator ek `By` field hai, method ke andar likhi hui nayi string nahi. Field isliye hai taaki do methods same button ko do tarah se na likhen. `nameField` aur `loginButton` `final` hain, kyunki is screen par woh pata badalta nahi. Badlega to ek assignment badlegi. `signIn` pehle name field dhoondhta hai, `sendKeys` se naam bharta hai, phir login button dhoondhta hai aur `click` karta hai. Order wahi hai jo user karta hai: naam, phir button. Method ka naam `signIn` hai, `clickByIdLoginButton` nahi. Test ko HTML ka naam nahi chahiye. Test ko kaam chahiye.

`findElement` page class ke andar rehta hai. Test use call nahi karta. Is split ki wajah yeh hai ki id ek product ka faisla hai aur expected ek check ka faisla hai. Dono ek method mein mil jaayen to fail ki line yeh nahi kehti ki button gaya ya naam galat tha. Page class button ka pata jaanti hai. Test jaanta hai ki Meera sign in karti hai.

### Constructor driver leta hai, banata nahi

`public LoginPage(WebDriver driver)` session ko field mein rakh leta hai. Page khud `new ChromeDriver` nahi karti. Session setup chapter ka kaam tha. Page us session ko use karti hai. Agar constructor apna driver banaye to har `new LoginPage` naya browser khol degi, aur test ka `quit` galat process par pad sakta hai. Ek test ek driver banata hai, phir jitni pages chahiye unhe wahi driver deta hai. Do pages ek session share karti hain, kyunki user bhi ek hi window mein login se cart tak jaata hai.

Field `private` hai. Test `driver` ko page ke bahar se chhed nahi sakta. Locator fields bhi `private` hain. Test `nameField` ko directly `findElement` nahi kara sakta. Agar field public ho to test purani aadat se `By` pakad lega, aur page object ka faayda khatam ho jaayega. Action method hi bahar ka darwaza hai.

### Test sirf signIn call karta hai

```java
void meeraSignsIn(WebDriver driver) {
    LoginPage page = new LoginPage(driver);
    page.signIn("Meera");
}
```

Is method mein `By` nahi hai. `sendKeys` nahi hai. `click` nahi hai. Sirf `page.signIn("Meera")` hai. `new LoginPage(driver)` page ko session deta hai, woh action nahi hai. Id `login-button` se badal kar `sign-in` ho jaaye to edit `LoginPage` ki field mein hota hai. `meeraSignsIn` waisa hi rehta hai, kyunki Meera ka naam nahi badla. Yahi sasta change hai. Ulta split mehnga hai: har test apni copy of `By.id("login-button")` rakhe to ek id das files tod deti hai.

Doosri screen doosri class hai. Cart ka total `LoginPage` par mat rakho. Cart ka locator cart ki class mein rehta hai, aur login ka locator login ki class mein. Ek class do screens jaanne lage to naam `signIn` aur `total` ek list ban jaate hain, aur naya insaan dhoondhta reh jaata hai. Class ka naam screen ka naam ho.

### Expected page class mein nahi jaata

`signIn` naam bhejta hai aur button dabata hai. Woh yeh decide nahi karta ki Meera sahi expected hai. Expected test ka hai, ya flow chapter ka assert hai. Page ko expected de doge to har naya naam page class badlega. Page ko action do. Result ki tulna test kare. Is chapter ka test method assert bhi nahi karta, taaki split saaf dikhe: test page se kaam maangta hai, page driver se element maangta hai.

Khaali naam bhi page ka faisla ho sakta hai, jaise `sendKeys` se pehle blank ko rok dena. Woh rule screen ka hai, test ka copy nahi. Phir bhi blank ko chhupane ke liye test ko skip mat banana. Woh baat data wali chapter ki hai. Yahan itna hai ki rule ek jagah rahe.

| | Page class | Test method |
| --- | --- | --- |
| Kya hai | Ek screen ke locators aur actions | Kaam ki call |
| Syntax | `driver.findElement(nameField).sendKeys(who)` | `page.signIn("Meera")` |
| Kab use karo | Id ya button badle | Expected naam badle |
| Speed ya memory | Ek edit, baaki tests bach jaate hain | Locator ki copy har file mein ho to har file badalti hai |
| Common pitfall | Expected text page mein daal dena | `By.id` seedha test mein likh dena |

Locator ke liye page class chuno, kyunki ek id ka change ek field mein samaana chahiye. Test `page.signIn("Meera")` rakhe, `By` nahi.

## Example

`LoginPage` constructor, fields, aur `signIn` ek saath dikhati hai.

```java
import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;

public class LoginPage {
    private final WebDriver driver;
    private final By nameField = By.id("name");
    private final By loginButton = By.id("login-button");

    public LoginPage(WebDriver driver) {
        this.driver = driver;
    }

    public void signIn(String who) {
        // type the name, then press the login button
        driver.findElement(nameField).sendKeys(who);
        driver.findElement(loginButton).click();
    }
}
```

Test alag class mein hai. Uske method mein page se ek hi kaam manga jaata hai.

```java
import org.openqa.selenium.WebDriver;

public class LoginCheck {
    void meeraSignsIn(WebDriver driver) {
        LoginPage page = new LoginPage(driver);
        page.signIn("Meera");
    }
}
```

`signIn("Meera")` andar kaun se do calls karegi? Pehle guess karo. Neeche ki lines un calls ka sample hain.

```output
sendKeys Meera
click login-button
```

`meeraSignsIn` ne `By` nahi likha. Usne `LoginPage` ko wahi `driver` diya jo session ka hai, phir `signIn("Meera")` call kiya. `signIn` ne `nameField` par `findElement` kiya aur `sendKeys("Meera")` kiya, phir `loginButton` par `findElement` kiya aur `click` kiya. Id badlegi to `loginButton` ki field badlegi. Test method ki line wahi rahegi.

Khud try karo. `login-button` badal kar `sign-in` ho jaaye. Kaun si file edit hogi, `LoginPage` ya `LoginCheck`?

:::answer
`LoginPage` ki field `loginButton` edit hogi, `By.id("sign-in")` ke saath. `LoginCheck` edit nahi hogi, kyunki usme sirf `page.signIn("Meera")` hai. Us method ko id ka pata hi nahi. Cart ki screen is edit mein aati hi nahi, kyunki uska locator doosri class mein hai.
:::

## Common mistakes

- Test method ke andar `By.id("login-button")` likh dena, page ki field ke bajaye.
- Method ka naam `clickByIdLoginButton` rakhna, taaki test HTML padhe.
- Constructor mein `new ChromeDriver` kar dena, taaki har page naya session khol de.
- Locator field ko public chhod dena, taaki test seedha `findElement` kar le.
- Cart ka total `LoginPage` par rakh dena. Do screens ek class mein ulajh jaati hain.

## Summary

- **Ek screen.** Page object us screen ke locators aur actions ek class mein rakhta hai.
- **Fields.** `nameField` aur `loginButton` `By.id` fields hain, method ke andar nayi string nahi.
- **signIn.** `signIn` `findElement`, `sendKeys`, aur `click` isi order mein chalata hai.
- **Test.** `meeraSignsIn` sirf `page.signIn("Meera")` call karta hai.
- **Driver.** Constructor session leta hai. Woh khud `ChromeDriver` nahi banata.

Agle chapter mein A Selenium Flow aayega, jahan ek class session se lekar `getText` tak chalti hai.

## Practice

1. `By.id("name")` kis class mein hai, aur test kya call karta hai?

:::answer
`By.id("name")` `LoginPage` ki field `nameField` hai. Test `page.signIn("Meera")` call karta hai. `LoginCheck` ke method mein `findElement` nahi hai. Id badle to edit field mein hota hai, test ki line mein nahi.
:::

2. Page ka constructor `WebDriver` kyun leta hai, `ChromeDriver` khud kyun nahi banata?

:::answer
Session pehle se bana hota hai, aur ek test ek driver rakhta hai. Page usi driver ko use karti hai taaki login aur agla page ek window share karen. Constructor `new ChromeDriver` kare to har page naya process khol degi, aur `quit` galat session par pad sakta hai. Driver test ka hai. Page uska istemal karti hai.
:::

## Interview Q&A

:::qa
Page object kya rakhta hai, aur test kya rakhta hai?
---
Page object ek screen ke `By` fields aur action methods rakhta hai. `LoginPage.signIn` `findElement`, `sendKeys`, aur `click` chalata hai. Test sirf `page.signIn("Meera")` call karta hai. Id badle to page ki ek field badalti hai. Test tab tak nahi badalta jab tak Meera ka kaam na badle.
:::

:::qa
Locators fields kyun hain, method ke andar string kyun nahi?
---
Do methods same button ko do strings se likh den to ek id badalne par dono jagah edit chhoot sakti hai. Field ek assignment hai. `nameField` aur `loginButton` `final` hain, kyunki pata screen ka hissa hai. `signIn` un fields ko use karta hai. Test fields ko dekhta hi nahi, isliye woh private hain.
:::

:::qa
Constructor driver kyun leta hai?
---
`new LoginPage(driver)` maujood session ko page ke paas rakh deta hai. Page `new ChromeDriver` nahi karti, kyunki naya driver naya process hai. Ek test ek session kholta hai aur jitni pages chahiye unhe wahi driver deta hai. User bhi ek window mein ek screen se doosri screen par jaata hai. Do driver do window hain.
:::

:::qa
Do screens ek class mein kyun nahi rakhte?
---
Login ka locator aur cart ka total alag screens hain. Ek class dono ko jaanne lage to `signIn` aur `total` ek list ban jaate hain. Login ka id badle to cart ki file bhi review mein aa jaati hai. `LoginPage` login rakhe. Cart ki class cart rakhe. Test dono ko call kare, dono ko store na kare.
:::
