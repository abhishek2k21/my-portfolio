---
title: "A Playwright Flow"
slug: playwright-flow
section: ui-automation
description: "Playwright flow locator par click karta hai aur assertThat se text Meera maangta hai. Click khud wait karta hai."
tags: ["playwright", "locator", "auto-wait"]
code: none
template: concept
---

## Why it matters

Selenium mein fee ke liye `WebDriverWait` aap khud likhte ho. Playwright mein click us wait ko andar rakh leta hai, isliye alag `until` bhoolna mushkil ho jaata hai. Bina us wait ke button der se aaye to click galat pal par padta hai. Interviewer poochta hai ki auto-wait explicit wait se alag kaise hai. Asli job mein login ka Java flow `page.locator("#login-button").click()` aur `assertThat(...).hasText("Meera")` se likha hota hai. Text der se aaye to `hasText` retry karta hai, ek instant ka `getText` nahi.

## Definition

Playwright flow woh try block hai jo browser kholta hai, page banata hai, URL kholta hai, locator se click karta hai, aur text check karta hai. English mein isi rukne ko auto-wait kehte hain. Action tab tak aage nahi badhta jab tak locator click ke layak na ho.

Chhota example login hai. `Playwright.create()` session kholta hai. `chromium().launch()` browser deta hai. `page.navigate` login URL kholta hai. `page.locator("#login-button").click()` button dabata hai. `assertThat(page.locator("#name")).hasText("Meera")` naam maangta hai.

## How it works

### try block session kholta hai aur band karta hai

`Playwright.create()` library ka session banata hai. Woh `AutoCloseable` hai, isliye `try (Playwright playwright = Playwright.create())` ke end par `close` khud chalta hai. Close browsers ko bhi band karta hai. Selenium ka `finally` aur `driver.quit` yahan alag line nahi hai, kyunki close us kaam ko cover karta hai. `try` ke bahar `create` chhod doge aur `close` bhool jaoge to browser process khada reh jaata hai. Wahi wajah hai jo Selenium mein `quit` ki thi. Yahan syntax try-with-resources hai.

`playwright.chromium().launch()` Chromium kholta hai. Is example mein options nahi hain, isliye launch default rehti hai. CI par window na chahiye ho to `new BrowserType.LaunchOptions().setHeadless(true)` us call ko diya jaata hai. Pehli machine par browsers download hote hain, Playwright CLI ke `install` se. Uske baad yahi class chalti hai. `browser.newPage()` ek khaali page deta hai. `navigate` us page par URL load karta hai. Load ke baad hi locator kaam ka hai.

### locator click se pehle wait karta hai

`page.locator("#login-button")` abhi element nahi dhoondhta. Woh ek description rakhta hai. `click` us description ko chalata hai. Click se pehle library dekhti hai ki element dikhta hai, hilna band kar chuka hai, aur enabled hai. Yeh teen baatein actionability ke naam se jaani jaati hain. Koi true na ho to click retry karta hai, default timeout 30 second tak. True hote hi click padta hai. Selenium ka `findElement` aisa wait nahi karta. Woh usi pal par node maangta hai, aur na mile to `NoSuchElementException` de deta hai. Selenium mein woh wait aap `WebDriverWait` se likhte ho, jaise fee par `Duration.ofSeconds(5)`.

Auto-wait isliye default hai taaki har click se pehle `until` copy na karni pade. Timeout 30 second isliye lamba hai taaki dheema page ek chhoti limit par na toote. Fee wali paanch second ki limit chahiye ho to `page.setDefaultTimeout(5000)` alag line hai. Use bina soche har page par mat chhodna, aur use bhool kar slow page ko product ka fail mat kehna. Message yeh batata hai ki locator timeout tak actionable nahi bana.

### hasText bhi retry karta hai

`assertThat` `com.microsoft.playwright.assertions.PlaywrightAssertions` se aata hai. AssertJ ka `assertThat` yahan kaam nahi karega, kyunki uske paas locator ka `hasText` nahi hai. Galat static import compile par alag method dikhata hai. `hasText("Meera")` ek baar padh kar haar nahi maanta. Woh text match hone tak retry karta hai, usi default timeout ke andar. Selenium ka `getText` ek instant padhta hai. Der se aaya hua Meera us instant par Register ya khaali ho sakta hai, isliye Selenium flow mein wait alag se likha jaata tha. Playwright ka assert khud rukta hai.

Match ho jaaye to `hasText` chup rehta hai. Match na ho to assertion error expected `Meera` aur jo text mila woh dono dikhata hai. Uske baad `textContent` print karna bekaar hai, kyunki exception try se bahar nikal jaati hai aur `close` phir bhi chalta hai. Pass par `textContent` wahi `Meera` deta hai jo assert ne maan liya.

### Ek flow mein do tools mat milaao

Is class mein Selenium ka `WebDriverWait` nahi hai. Dono ko ek method mein jodoge to do timeouts ek doosre ko dhak lenge, aur fail ki line yeh nahi kehti ki kaun sa wait khatam hua. Naya Java UI check jo wait khud chahta ho, Playwright locator leta hai. Purani suite jo pehle se Selenium par hai, `WebDriverWait` rakhti hai, kyunki condition ka naam, jaise fee ki visibility, wahan likha hua hai. Ek flow ek hi tarah ka wait rakhe.

| | Playwright locator | Selenium explicit wait |
| --- | --- | --- |
| Kya hai | Click aur assert ke andar ka wait | `WebDriverWait` jo aap likhte ho |
| Syntax | `page.locator("#login-button").click()` | `new WebDriverWait(driver, Duration.ofSeconds(5))` |
| Kab use karo | Jab action khud rukna chahiye | Jab condition ka naam, jaise fee ki visibility, likhna ho |
| Speed ya memory | True hote hi aage, default timeout 30s | Aapka timeout, fee par 5s, poll 500ms |
| Common pitfall | Slow page ko 30s se pehle fail samajhna | `findElement` bina wait ke, late element par exception |

Is login flow ke liye Playwright locator chuno, kyunki `click` aur `hasText` dono tab tak rukte hain jab tak button taiyaar na ho aur text Meera na ho. Selenium ka explicit wait tab rakho jab suite pehle se Selenium par ho aur condition ko naam se likhna ho.

## Example

Dependency `playwright` 1.49.0 hai. `assertThat` Playwright assertions se aata hai.

```xml
<dependency>
  <groupId>com.microsoft.playwright</groupId>
  <artifactId>playwright</artifactId>
  <version>1.49.0</version>
</dependency>
```

```java
import com.microsoft.playwright.Browser;
import com.microsoft.playwright.Page;
import com.microsoft.playwright.Playwright;
import static com.microsoft.playwright.assertions.PlaywrightAssertions.assertThat;

public class LoginPlay {
    public static void main(String[] args) {
        // click waits, then the name must be Meera
        try (Playwright playwright = Playwright.create()) {
            Browser browser = playwright.chromium().launch();
            Page page = browser.newPage();
            page.navigate("https://example.com/login");
            page.locator("#login-button").click();
            assertThat(page.locator("#name")).hasText("Meera");
            System.out.println(page.locator("#name").textContent());
        }
    }
}
```

Pass par print kya hogi? Pehle guess karo. Neeche ka text sample hai.

```output
Meera
```

`create` session banata hai. `launch` Chromium kholta hai. `newPage` aur `navigate` login URL kholte hain. `locator("#login-button").click()` button ke taiyaar hone tak rukta hai, phir click karta hai. `hasText("Meera")` text aane tak retry karta hai. Pass par `textContent` `Meera` likhta hai. `try` khatam hote hi Playwright `close` karta hai, isliye alag `quit` nahi hai. Text Meera na bane to `hasText` assertion error throw karta hai aur println nahi chalta.

Khud try karo. AssertJ wala `assertThat` import kar do. `hasText` kyun nahi milega?

:::answer
AssertJ ka `assertThat` string aur collection jaanta hai, Playwright ka `Locator` nahi. `hasText` `PlaywrightAssertions.assertThat` par hai. Galat static import se woh method compile par dikhta hi nahi. Import `com.microsoft.playwright.assertions.PlaywrightAssertions` se lo.
:::

## Common mistakes

- `locator` ko `click` se pehle hi element maan lena. Description tabhi chalti hai jab action aaye.
- AssertJ ka `assertThat` import kar lena, phir `hasText` dhoondhte rehna.
- Selenium ka `WebDriverWait` isi method mein jod dena, taaki do timeouts ulajh jaayen.
- `try` ke bahar `Playwright.create()` chhod kar `close` bhool jaana.
- Default 30 second ko hata kar har check ko 1 second de dena, aur slow page ko bug keh dena.

## Summary

- **Session.** `try (Playwright.create())` browser kholta hai aur end par `close` kar deta hai.
- **Page.** `chromium().launch()`, `newPage`, aur `navigate` login URL tak le jaate hain.
- **Click.** `page.locator("#login-button").click()` button ke taiyaar hone tak rukta hai.
- **Text.** `assertThat(...).hasText("Meera")` match tak retry karta hai.
- **Ek wait.** Is flow mein Selenium ka `WebDriverWait` nahi jodte.

Agle chapter mein Framework Shape aayega, jahan pages, tests, data, aur config alag folders hain.

## Practice

1. `click` element ko usi pal kyun nahi maangta?

:::answer
`page.locator("#login-button")` description hai. `click` use tab chalata hai jab element dikhe, hilna band ho, aur enabled ho. Koi baat missing ho to click 30 second tak retry karta hai. Selenium ka `findElement` aisa nahi karta. Woh usi pal par node maangta hai. Playwright ka wait action ke andar hai.
:::

2. `hasText` aur Selenium ka `getText` farak kya rakhte hain?

:::answer
`getText` ek instant ka visible text deta hai. Der se aaya hua Meera us instant par nahi milta. `hasText("Meera")` timeout tak retry karta hai aur match par chup rehta hai. Match na ho to assertion error expected aur actual dono dikhata hai. Dono ko ek flow mein mat jodna.
:::

## Interview Q&A

:::qa
Playwright ka auto-wait kya karta hai?
---
`page.locator("#login-button").click()` click se pehle dekhta hai ki element dikhta hai, stable hai, aur enabled hai. Condition true hote hi click padta hai. True na ho to default timeout 30 second tak retry hota hai. Aap alag `WebDriverWait` nahi likhte. Locator action tak description rehta hai, turant ka element nahi.
:::

:::qa
assertThat yahan kaun sa hai?
---
`assertThat` `com.microsoft.playwright.assertions.PlaywrightAssertions` se aata hai. `hasText("Meera")` locator par chalta hai aur text match hone tak retry karta hai. AssertJ ka `assertThat` yeh method nahi jaanta. Galat import se compile `hasText` dikhata hi nahi. Pass par method chup rehta hai. Fail par expected aur actual dono aate hain.
:::

:::qa
try-with-resources quit ki jagah kyun hai?
---
`Playwright.create()` `AutoCloseable` hai. `try` block khatam hote hi `close` chalta hai, aur close browsers ko band karta hai. Selenium mein wahi kaam `finally` ka `driver.quit` karta hai. `create` ko try ke bahar chhodoge aur close bhool jaoge to process khada reh jaata hai. Is example mein alag quit line nahi hai.
:::

:::qa
Selenium ke explicit wait ko is flow mein kab nahi jodte?
---
`WebDriverWait` tab kaam ka hai jab aap condition ko naam se likhna chahte ho, jaise fee ki visibility paanch second tak. Playwright locator click aur `hasText` ke andar khud rukta hai. Dono waits ek method mein hon to do timeouts ulajh jaate hain aur fail ki line yeh nahi kehti ki kaun sa wait khatam hua. Ek flow ek tarah ka wait rakhe.
:::
