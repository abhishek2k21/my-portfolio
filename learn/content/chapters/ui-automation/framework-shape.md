---
title: "Framework Shape"
slug: framework-shape
section: ui-automation
description: "Chhota framework char folders hai: pages, tests, data, aur config. Test page object call karta hai. Token git mein nahi jaata."
tags: ["framework", "folders", "config"]
code: none
template: concept
---

## Why it matters

Locator test method mein pada ho to button ka ek id har test ko tod deta hai. Token git mein chala jaaye to history us line ko commit ke baad bhi rakhti hai. Interviewer chaar folders poochta hai: pages, tests, data, aur config. Asli job mein secret config mein rehta hai, repo ke test class mein nahi, aur `LoginTest` sirf `page.signIn("Meera")` call karta hai. Ek change ek folder chhue, do nahi.

## Definition

Framework shape woh chaar folders hain jinme har folder ka ek kaam hai: pages, tests, data, aur config. English mein ise framework shape kehte hain. Pages locators aur actions rakhte hain. Tests call aur expected rakhte hain. Data rows rakhta hai. Config url rakhta hai.

Chhota example `pages/LoginPage.java` aur `tests/LoginTest.java` hai. Test `new LoginPage(driver)` banata hai, `signIn("Meera")` call karta hai, aur `page.shownName()` ko `Meera` se milata hai. Token git mein nahi jaata.

## How it works

### Har folder ek sawal ka jawab hai

Folder isliye alag hai kyunki change ka type alag hota hai. Button ka id badle to pages badle. Expected word badle to tests badlen. Nayi row aaye to data badle. Host badle to config badle. Agar ek change do folders chhue to split galat hai. Pehla sawal yeh hai: yeh file kis wajah se badlegi. Jawab ek folder hona chahiye. Chaar se shuru karo. Paanchva folder tab banao jab uska alag sawal ho, khaali isliye nahi ki tree lambi dikhe. Naya insaan isi split se url aur locator alag dhoondhta hai.

Naam yeh hain.

```text
src/test/java/pages/LoginPage.java
src/test/java/tests/LoginTest.java
src/test/resources/data/names.csv
src/test/resources/config/local.properties
```

`pages` aur `tests` Java hain, isliye `src/test/java` ke andar hain. `data` aur `config` text hain, isliye `src/test/resources` ke andar hain. Test classpath resources ko padh sakti hai. Java folder resources ko compile nahi karta. Dono ko ek directory mein daal doge to csv bhi class ki tarah treat hone lagegi, aur url properties compile ke beech kho jaayegi.

### Locator pages mein rehta hai

`LoginPage` fields mein `By.id("name")` aur `By.id("login-button")` rakhti hai. `signIn` un par `sendKeys` aur `click` chalata hai. `shownName` `getText` lautaata hai. Test yeh teeno `By` nahi dekhta. `LoginTest` page banata hai, `signIn("Meera")` call karta hai, aur `assertEquals("Meera", page.shownName())` chalata hai. Id badle to `LoginPage` ki ek field badalti hai. `LoginTest` tab tak nahi badalta jab tak expected naam na badle.

`shownName` page par isliye hai taaki test `By.id("name")` dobara na likhe. Agar assert ke andar locator aa jaaye to pages ka folder adhoora reh jaata hai. Review mein `tests` ke andar `By.id` dikhe to ruk jao. Woh line galat folder mein hai.

### Data aur config alag sawal hain

`names.csv` rows rakhta hai, jaise Meera aur Asha. Locator jo name field dhoondhe woh pages mein hai, row data mein hai. Dono ek constant mein mat milao. Row roz badal sakti hai. Locator tab badalta hai jab screen badle. Test dono ko use karta hai. Woh dono ko store nahi karta. Nayi insaan Asha data mein aati hai, `LoginPage` mein nahi.

`local.properties` host rakhti hai, jaise `base.url=https://example.com/login`. Host staging aur local par alag hota hai, isliye url test class ki string nahi hai. Timeout bhi config mein reh sakta hai, kyunki woh number machine par badal sakta hai bina expected text ko chhede. Token git mein nahi jaata.

Config ki file commit ho sakti hai jab usme sirf url ho. Jis line mein token, password, ya key ho, woh commit mat karo. Git history purani line rakhti hai, chahe agla commit use hata de. Test token ko code mein literal na banaye. Woh value machine par rehti hai, repo ke bahar. Review mein token dikhe to commit mat hone dena. Key ka naam file mein likh sakte ho. Value nahi likhte. Test us naam se machine ka env maangta hai.

### Ek kaam, ek edit

Suite tab padhi jaati hai jab naya insaan jaanta ho ki url kahan hai aur locator kahan hai. Sab kuch `LoginTest` mein ho to kal koi dhoondhta nahi. Split us dhoondhne ko sasta rakhta hai. Expected text tests mein hai. Locator pages mein hai. Row data mein hai. Host config mein hai. Charon ka ek file mein milna char sawaal ko ek diff bana deta hai, aur review yeh nahi keh paati ki id badla ya secret badla.

| | pages | tests |
| --- | --- | --- |
| Kya hai | Ek screen ke locators aur actions | Call aur expected |
| Syntax | `page.signIn("Meera")` method ke andar findElement | Test sirf page ke methods call karta hai |
| Kab use karo | Id ya button badle | Expected naam badle |
| Speed ya memory | Ek edit, baaki tests bach jaate hain | Har test mein By ho to har file badalti hai |
| Common pitfall | Expected text page class mein daal dena | `By.id` test method mein likh dena |

Locator ke liye `pages` chuno, kyunki ek id ka change ek field mein samaana chahiye. Test `page.signIn` aur `page.shownName` rakhe.

## Example

`LoginPage` pages folder ki class hai.

```java
package pages;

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
        driver.findElement(nameField).sendKeys(who);
        driver.findElement(loginButton).click();
    }

    public String shownName() {
        return driver.findElement(nameField).getText();
    }
}
```

`LoginTest` tests folder ki class hai. Woh page object use karti hai.

```java
package tests;

import org.junit.jupiter.api.Test;
import org.openqa.selenium.WebDriver;
import pages.LoginPage;
import static org.junit.jupiter.api.Assertions.assertEquals;

public class LoginTest {
    private WebDriver driver;

    @Test
    void meeraCanSignIn() {
        LoginPage page = new LoginPage(driver);
        page.signIn("Meera");
        assertEquals("Meera", page.shownName());
    }
}
```

Config ki line sirf url hai. Token git mein nahi jaata.

```text
base.url=https://example.com/login
```

`meeraCanSignIn` pass ho to kaun sa naam assert maanega? Pehle guess karo. Neeche ka text sample hai.

```output
meeraCanSignIn PASSED
shownName Meera
```

Test ne `By` nahi likha. Usne `LoginPage` ko driver diya, `signIn("Meera")` call kiya, aur `shownName()` ko `Meera` se milaya. Id `login-button` badle to edit `pages/LoginPage.java` mein hogi. Expected `Meera` badle to edit `tests/LoginTest.java` mein hogi. `names.csv` is assert ki line nahi hai. `local.properties` mein url hai, token nahi.

Khud try karo. `By.id("login-button")` test method mein mil jaaye. Kaun sa folder galat hai?

:::answer
`tests` galat hai. Locator `pages` ki field hai. Test `page.signIn` call kare. Id badalne par ek field badalti hai, har test nahi. Token bhi is method mein nahi likha jaata. Woh git mein nahi jaata.
:::

## Common mistakes

- `LoginTest` ke andar `By.id("login-button")` likh dena.
- Meera aur Asha ko page class ke constants bana dena, data folder ke bajaye.
- Url ko test method ki string bana dena, `local.properties` ke bajaye.
- Token ya password ko `LoginTest` mein literal rakh dena. Token git mein nahi jaata.
- Paanchva folder bana dena jiska koi alag sawal hi na ho.

## Summary

- **Chaar folders.** pages, tests, data, aur config, har ek ka ek sawal hai.
- **Page.** `LoginPage` locators rakhti hai aur `signIn` aur `shownName` deti hai.
- **Test.** `LoginTest` `page.signIn("Meera")` call karti hai aur expected milati hai.
- **Config.** Url properties mein hai. Token git mein nahi jaata.
- **Ek edit.** Id badle to sirf pages badalta hai, jab tak expected na badle.

Agle chapter mein Cucumber aayega, jahan feature ki line step method se milti hai.

## Practice

1. `login-button` ka id badle to kaun si file edit hoti hai, aur test kya call karta rehta hai?

:::answer
`src/test/java/pages/LoginPage.java` ki `loginButton` field edit hoti hai. `LoginTest` `page.signIn("Meera")` aur `page.shownName()` call karta rehta hai. Test ke andar naya `By` nahi likha jaata. Expected naam tabhi badalta hai jab Meera ka check badle.
:::

2. Token `local.properties` mein kyun nahi likhte, jab url usi file mein hai?

:::answer
Url commit ho sakta hai, kyunki woh host ka pata hai, secret nahi. Token history mein chala jaaye to agla commit use mita nahi paata. Token git mein nahi jaata. Woh machine par rehta hai, repo ke bahar. Test use code ki literal string nahi banata.
:::

## Interview Q&A

:::qa
Framework ke chaar folders kaun se hain, aur har ek kya rakhta hai?
---
pages locators aur actions rakhta hai, jaise `LoginPage.signIn`. tests call aur expected rakhta hai, jaise `assertEquals("Meera", page.shownName())`. data rows rakhta hai, jaise names.csv. config url rakhta hai, jaise base.url. Ek change ek folder chhue. Do folders ek saath badlen to split galat hai.
:::

:::qa
Test page object ko kaise use karta hai?
---
`LoginTest` `new LoginPage(driver)` banata hai, `page.signIn("Meera")` call karta hai, aur `page.shownName()` ko Meera se milata hai. `By.id` test mein nahi hai. Id badle to page ki field badalti hai. Test tab tak nahi badalta jab tak expected naam na badle. `shownName` isliye page par hai taaki locator tests mein wapas na aa jaaye.
:::

:::qa
Token git mein kyun nahi jaata?
---
Token git mein nahi jaata, kyunki history purani line rakhti hai, chahe agla commit use hata de. Url `local.properties` mein reh sakta hai. Token, password, ya key us commit mein nahi. Test unhe code ki literal nahi banata. Woh value machine par rehti hai, repo ke bahar.
:::

:::qa
Data aur pages alag kyun hain?
---
Meera ek row hai. `By.id("name")` ek locator hai. Row roz badal sakti hai, locator tab badalta hai jab screen badle. Dono ek constant mein hon to har naya naam page class ko chhedta hai. Asha `names.csv` mein aati hai. `LoginPage` us naam ko store nahi karti. Test row use karta hai aur page ko call karta hai.
:::
