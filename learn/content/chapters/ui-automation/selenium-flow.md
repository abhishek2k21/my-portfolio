---
title: "A Selenium Flow"
slug: selenium-flow
section: ui-automation
description: "Ek class session kholti hai, URL laati hai, button click karti hai, getText se naam check karti hai, aur quit karti hai."
tags: ["selenium", "flow", "assert"]
code: none
template: concept
---

## Why it matters

Alag alag snippets se yeh nahi dikhta ki session, click, aur assert ek hi driver par chalte hain. Assert ke baad hi `quit` likhoge to fail par process reh jaayega. Interviewer poochta hai ki `getText` kya padhta hai aur `assertEquals` Register par kya karta hai. Asli job mein login ka flow ek class mein `get` se lekar `quit` tak likha hota hai, aur pass wali line dikhta hua naam hoti hai. Register aaye to assert ruk jaata hai, print nahi hota.

## Definition

Selenium flow woh ek class hai jo session banati hai, URL kholti hai, element dhoondhti hai, click karti hai, dikhta hua text check karti hai, aur session band karti hai. English mein ise end to end flow kehte hain. Beech ke steps ek hi `driver` par chalte hain.

Chhota example `LoginFlow` hai. Woh `--headless=new` ke saath `ChromeDriver` banati hai, `driver.get` se login URL kholti hai, `By.id("login-button")` par click karti hai, `getText` se naam padhti hai, aur `assertEquals("Meera", shown)` se check karti hai. `finally` mein `driver.quit` hota hai.

## How it works

### Order isliye fixed hai

Session ke bina `get` ke paas browser nahi hota. `get` ke bina page par button nahi hota. Button ke bina click bekaar hai. Click ke bina naam wala text aata hi nahi, is lesson ki page par. `getText` ke bina aap sirf click kar chuke hote ho, aur yeh nahi jaante ki screen par Meera hai ya Register. `quit` ke bina process reh jaata hai. Isliye `LoginFlow` yeh order ek method mein likhti hai: options, driver, `get`, `findElement` aur `click`, `getText`, `assertEquals`, `quit`.

Page object ne yeh steps chhupa kar `signIn` bana diye the. Flow chapter unhe khol kar dikhata hai, taaki aap dekh sako ki click ke baad ka padhna alag step hai. Baad ki suite `signIn` call karegi. Yahan ek class poora raasta dikhati hai, kyunki pehli dafa order galat ho to baad ka split bhi galat padhta hai. `sendKeys` is flow mein nahi hai. Lesson ki page click ke baad naam text ki tarah dikhati hai.

### getText wahi padhta hai jo dikhta hai

`driver.findElement(By.id("name")).getText()` element ka visible text lautaata hai. Input ke andar type ki hui value yahan nahi padi. Woh value `getAttribute("value")` se aati hai, aur yeh flow woh read nahi hai. Yahan click ke baad page naam ko text bana kar dikhati hai, isliye `getText` sahi read hai. Meera dikhe to string `Meera` hai. Register dikhe to string `Register` hai. Dono product ke text hain. Test andaaza nahi lagati.

`assertEquals("Meera", shown)` pehla argument expected hai aur doosra actual hai. Order ulta karoge to message bhi ulta padhega. JUnit 5 fail par `org.opentest4j.AssertionFailedError` throw karta hai. Message `expected: <Meera> but was: <Register>` jaisa hota hai jab actual Register ho. Pass par exception nahi hoti, aur agli line `System.out.println(shown)` `Meera` print karti hai. Fail par println chalta hi nahi, kyunki exception usse pehle method se bahar nikal jaati hai.

### finally quit ko fail se bachata hai

`assertEquals` throw kare to `try` ka baaki hissa skip ho jaata hai. `finally` phir bhi chalta hai, isliye `driver.quit()` fail par bhi session band karta hai. `quit` ko println ke baad likhoge, `try` ke bahar nahi, to Register wali run process chhod degi. Agli class purani window padh sakti hai. Flow ka ant tabhi saaf hai jab pass aur fail dono `quit` tak pahunchen.

Ek hi `driver` poori class mein hai. Beech mein naya `ChromeDriver` mat banao. Naya driver nayi window hai, aur pehli window ka click doosri window ke text se match nahi karega. `getCurrentUrl` is flow ka assert nahi hai. URL sahi ho aur text Register ho to bhi check fail honi chahiye, kyunki user naam padhta hai, URL nahi.

### Pass ek line hai, fail ek exception hai

Pass ka sample `Meera` hai, kyunki println wahi string deta hai jo assert ne accept ki. Fail ka sample exception ki pehli line hai. Dono ko ek hi shabd `pass` ya `fail` mat bana dena. Shabd chhupa deta hai ki actual kya tha. Exception actual likhta hai. Kal koi log padhega to use Meera aur Register dono dikhenge, bina aapke phone ke.

| | quit in finally | quit after println |
| --- | --- | --- |
| Kya hai | Session ka ant jo fail par bhi chalta hai | Ant jo sirf pass par chalta hai |
| Syntax | `finally { driver.quit(); }` | `println` ke baad `driver.quit()` |
| Kab use karo | Har flow ka ant | Kabhi nahi, jab assert throw kar sake |
| Speed ya memory | Fail par bhi process nahi rehta | Fail par process khada rehta hai |
| Common pitfall | Quit ke baad usi driver par get | Register wali run window chhod deti hai |

`quit` ko `finally` mein chuno, kyunki `assertEquals` Register par throw karta hai aur println ke baad wala `quit` us run mein chalta hi nahi.

## Example

`LoginFlow` session, `get`, find, click, `getText`, assert, aur `quit` ek class mein karti hai.

```java
import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.chrome.ChromeDriver;
import org.openqa.selenium.chrome.ChromeOptions;
import static org.junit.jupiter.api.Assertions.assertEquals;

public class LoginFlow {
    public static void main(String[] args) {
        // one session: open, click, read the visible name, quit
        ChromeOptions options = new ChromeOptions();
        options.addArguments("--headless=new");
        WebDriver driver = new ChromeDriver(options);
        try {
            driver.get("https://example.com/login");
            driver.findElement(By.id("login-button")).click();
            String shown = driver.findElement(By.id("name")).getText();
            assertEquals("Meera", shown);
            System.out.println(shown);
        } finally {
            driver.quit();
        }
    }
}
```

Text Meera ho to kaun si line print hogi, aur text Register ho to kaun sa error aayega? Pehle guess karo. Dono blocks sample hain.

```output
Meera
```

```output
org.opentest4j.AssertionFailedError: expected: <Meera> but was: <Register>
```

Pehla sample tab hai jab `getText` `Meera` de. `assertEquals` chup rehta hai, aur println wahi naam likhta hai. Doosra sample tab hai jab `getText` `Register` de. Assert throw karta hai, println nahi chalta, aur message expected aur actual dono dikhata hai. `finally` dono samples ke peeche `driver.quit()` chalata hai. Driver doosri baar `get` ke liye use nahi hota.

Khud try karo. `assertEquals` ke arguments ulta kar do, actual pehle aur expected baad mein. Register wali message kaun sa shabd pehle dikhayegi?

:::answer
Message expected aur actual ko arguments ke order se leti hai. `assertEquals(shown, "Meera")` Register ko expected dikha degi aur Meera ko actual. Padhne wala ulta samjhega. Expected pehle rakho: `assertEquals("Meera", shown)`. `getText` actual hai, kyunki woh screen se aaya.
:::

## Common mistakes

- `quit` ko println ke baad rakhna, taaki assert ki exception use chhod de.
- `getText` ki jagah input ki `value` attribute padhna, jab lesson ka naam visible text ho.
- `assertEquals` mein actual ko pehle aur expected ko baad mein rakh dena.
- Beech mein doosra `new ChromeDriver` bana dena, taaki click aur text alag windows par hon.
- Fail ko sirf shabd `fail` se chhupa dena, bina Register actual ke.

## Summary

- **Ek class.** `LoginFlow` options se lekar `quit` tak ek hi driver par chalti hai.
- **Click.** `findElement(By.id("login-button")).click()` login dabata hai.
- **Text.** `getText` woh naam padhta hai jo click ke baad dikhta hai.
- **Assert.** `assertEquals("Meera", shown)` Register par `AssertionFailedError` deta hai.
- **Finally.** `driver.quit` pass aur fail dono ke baad session band karta hai.

Agle chapter mein A Playwright Flow aayega, jahan locator khud wait karta hai.

## Practice

1. `LoginFlow` ke steps ka order kya hai, `get` se lekar print tak?

:::answer
`driver.get` login URL kholta hai, phir `By.id("login-button")` par click hota hai, phir `By.id("name")` ka `getText` string `shown` mein aata hai, phir `assertEquals("Meera", shown)` chalta hai, aur pass par println `Meera` likhta hai. `quit` `finally` mein hai, print ke baad ki khuli line par nahi.
:::

2. Text Register ho to println kyun nahi chalta?

:::answer
`assertEquals("Meera", shown)` `AssertionFailedError` throw karta hai, aur message `expected: <Meera> but was: <Register>` hota hai. Exception println se pehle method se bahar nikal jaati hai. `finally` phir bhi `driver.quit()` chalata hai, isliye process nahi rehta. Print tabhi hota hai jab actual Meera ho.
:::

## Interview Q&A

:::qa
Selenium flow ki ek class mein kaun se steps hote hain?
---
`ChromeOptions` par `--headless=new` lagta hai, `new ChromeDriver(options)` session banata hai, `driver.get` URL kholta hai, `findElement` click karta hai, `getText` visible naam padhta hai, aur `assertEquals` use Meera se milata hai. `finally` mein `driver.quit` session band karta hai. Ek hi driver poora raasta chalata hai.
:::

:::qa
getText assert ke liye kyun hai?
---
`getText` element ka visible text lautaata hai, woh text jo user click ke baad padhta hai. Is lesson mein naam text hai, input ki value nahi. Meera aaye to assert chup rehta hai aur println wahi likhta hai. Register aaye to assert actual ko message mein likh kar throw karta hai. URL ka check is naam ki jagah nahi le sakta.
:::

:::qa
assertEquals ke arguments ka order kyun matter karta hai?
---
Pehla argument expected hai aur doosra actual hai. `assertEquals("Meera", shown)` fail par `expected: <Meera> but was: <Register>` likhta hai. Arguments ulta karoge to Register expected dikhega aur Meera actual. Log padhne wala ulta bug likhega. Expected hamesha pehle rakho, `getText` ka result baad mein.
:::

:::qa
Fail par quit kaise chalta hai?
---
`assertEquals` throw kare to `try` ka baaki hissa skip hota hai, println bhi. `finally` uske baad bhi chalta hai, isliye `driver.quit()` Register wali run mein bhi session band karta hai. `quit` ko println ke baad likhoge to woh line chalegi hi nahi. Process reh jaayega aur agli class purani window padh sakti hai.
:::
