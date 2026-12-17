---
title: "Cross-Browser Checks"
slug: cross-browser
section: ui-automation
description: "Cross-browser check wahi case Chrome aur Firefox par alag options se chalata hai. Result ke saath naam likha jaata hai. Matrix ek lesson list hai."
tags: ["browser", "firefox", "chrome"]
code: none
template: concept
---

## Why it matters

Ek browser par pass ho jaaye to doosre engine ka result andaaza reh jaata hai, aur andaaza layout nahi hai. Naam ke bina fail yeh nahi batati ki Firefox tha ya WebKit. Interviewer poochta hai ki `ChromeOptions` aur `FirefoxOptions` alag kyun hain, aur clipped text fail kyun hai. Asli job mein wahi login case har naam ki apni line maangta hai. Yeh matrix ek lesson list hai. Har row naam aur result dono rakhti hai.

## Definition

Cross-browser check woh case hai jo ek se zyada browser par chalta hai aur har browser ka naam result ke saath likhta hai. English mein ise cross-browser check kehte hain. Layout gap woh farak hai jo aap dekh sakte ho, jaise button par aakhri letters ka kat jaana.

Chhota example do option classes hain. `ChromeOptions` par `setBrowserName("chrome")` hai aur `--headless=new` hai. `FirefoxOptions` par `setBrowserName("firefox")` hai aur `-headless` hai. Lesson list mein chrome pass hai, firefox pass hai, aur webkit fail hai kyunki Login ka text kata hua hai.

## How it works

### Naam result ke saath rehta hai

Sirf `pass` likh doge to baad mein yeh nahi pata chalega ki Firefox tha ya WebKit. Bug ki jagah naam ke bina guess ban jaati hai. Chrome par button poora dikhe aur WebKit par aakhri letters kate hon to row mein `webkit` likha jaata hai. Bina naam ke aap sirf yeh keh sakte ho ki kabhi kata hai. Woh baat dobara nahi milti. Row mein naam aur result dono hain, isliye agli baar wahi engine khola ja sakta hai.

Order list ka order hai: pehle chrome, phir firefox, phir webkit. Random order report ko hila hua dikha dega, jabki case wahi hai. Yeh matrix ek lesson list hai. Is list ki teen lines source mein likhi hain taaki naam aur result ek saath padhe jaayen.

### ChromeOptions aur FirefoxOptions alag classes hain

`ChromeOptions chrome = new ChromeOptions()` Chrome ka bag banata hai. `chrome.setBrowserName("chrome")` naam ko capability par likhta hai, taaki report aur grid dono wahi naam dekhen. `chrome.addArguments("--headless=new")` Chrome ka naya headless mode hai. `new ChromeDriver(chrome)` us bag se session banata hai.

`FirefoxOptions firefox = new FirefoxOptions()` Firefox ka bag hai. `firefox.setBrowserName("firefox")` naam likhta hai. `firefox.addArguments("-headless")` Firefox ka headless argument hai. Chrome wala `--headless=new` Firefox par copy mat karo. Engine use nahi padhta, aur session galat mode mein khul sakta hai. `new FirefoxDriver(firefox)` alag process hai. Ek driver dono browsers nahi chalata.

`setBrowserName` isliye call hai taaki naam code mein dikhe, sirf class ke naam mein chhupa na rahe. `ChromeOptions` constructor aksar naam pehle se chrome rakh deta hai. Phir bhi explicit call review ko batati hai ki yeh row chrome ki hai. Galat string, jaise `setBrowserName("edge")` Chrome options par, session ko confuse karti hai. Class aur naam ek hi engine bolen.

### Layout gap dikhta hai

Layout gap woh farak hai jo aankh se dikhe. Is lesson list mein webkit ki row fail hai, kyunki button ka text clipped hai. Aakhri letters kat gaye hain. Chrome aur firefox pass hain, kyunki un rows par `Login` poora dikhta hai. Yeh andaaza nahi hai ki WebKit hamesha alag hota hai. Yeh ek row hai jisme kata hua text likha hai. Aapne text nahi dekha to fail mat likho. Guess ko gap mat kaho.

Clipped ka matlab box chhota hai aur words bahar kat rahe hain. Click phir bhi ho sakta hai. Check yahan text ke dikhne ki hai. User poora word `Login` na padh sake to layout fail hai, chahe id sahi ho. Locator theek ho aur phir bhi gap ho sakta hai. Dono alag bugs hain. Is list mein locator nahi badla. Sirf webkit ki row badli.

### Ek browser par pehle case stable karo

Teen engines ek saath tab chalao jab ek par flow hilna band ho chuka ho. Warna flake ko browser ka naam mil jaata hai, aur aap layout samajh baithte ho. Pichhla chapter sleep ki flake thi. Yahan naam layout ke liye hai. Pehle `LoginFlow` chrome par pass ho, phir wahi case `FirefoxOptions` par likho. WebKit ki row tab fail hai jab aapne kate hue letters dekhe hon.

Safari ya WebKit ka session is snippet mein `FirefoxDriver` nahi hai. List par naam isliye hai taaki clipped text ki jagah likhi ja sake. Selenium ka yeh code Chrome aur Firefox ke options dikhata hai. Teesra naam list ki row hai.

| | ChromeOptions | FirefoxOptions |
| --- | --- | --- |
| Kya hai | Chrome session ka bag | Firefox session ka bag |
| Syntax | `setBrowserName("chrome")` aur `--headless=new` | `setBrowserName("firefox")` aur `-headless` |
| Kab use karo | Jab row ka naam chrome ho | Jab row ka naam firefox ho |
| Speed ya memory | Apna process, apni window | Alag process, Chrome wala argument yahan nahi |
| Common pitfall | Naam edge likh dena Chrome bag par | `--headless=new` Firefox par copy kar dena |

Row ke naam ke hisaab se options chuno, kyunki Chrome ka argument Firefox par wahi kaam nahi karta. Dono results list mein apne naam ke saath likho.

## Example

Do bags, do drivers.

```java
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.chrome.ChromeDriver;
import org.openqa.selenium.chrome.ChromeOptions;
import org.openqa.selenium.firefox.FirefoxDriver;
import org.openqa.selenium.firefox.FirefoxOptions;

public class BrowserChoice {
    public WebDriver chrome() {
        ChromeOptions chrome = new ChromeOptions();
        chrome.setBrowserName("chrome");
        chrome.addArguments("--headless=new");
        return new ChromeDriver(chrome);
    }

    public WebDriver firefox() {
        FirefoxOptions firefox = new FirefoxOptions();
        firefox.setBrowserName("firefox");
        firefox.addArguments("-headless");
        return new FirefoxDriver(firefox);
    }
}
```

Login button ka text teen naam par kya likha jaayega? Pehle guess karo. Yeh matrix ek lesson list hai.

```text
chrome pass
firefox pass
webkit fail
```

`chrome()` `setBrowserName("chrome")` aur `--headless=new` lagata hai. `firefox()` `setBrowserName("firefox")` aur `-headless` lagata hai. List ki pehli do rows pass hain, kyunki `Login` poora dikhta hai. `webkit fail` isliye hai kyunki us row par text clipped hai. Locator teeno rows par wahi `By.id("login-button")` hai. Fail layout ki hai, id ki nahi. Guess se teesri row mat likhna. Kate hue letters dikhen tab fail likho.

Khud try karo. Firefox options par `--headless=new` laga do. Kaun si class galat hui?

:::answer
`FirefoxOptions` galat hui. Firefox ka headless argument `-headless` hai. `--headless=new` Chrome ka naya mode hai. `setBrowserName("firefox")` naam theek rakhta hai, par argument doosre engine ka hai. Chrome row par wahi `--headless=new` sahi hai, `chrome.setBrowserName("chrome")` ke saath.
:::

## Common mistakes

- Result likhna aur browser ka naam chhod dena.
- `--headless=new` ko `FirefoxOptions` par copy kar dena.
- `setBrowserName("edge")` Chrome options par laga dena, jab driver `ChromeDriver` ho.
- Clipped text dekhe bina webkit ko fail likh dena.
- Ek browser par flake abhi ho aur use teeno naam par layout keh dena.

## Summary

- **Naam.** Har result ke saath browser ka naam likha jaata hai, warna fail dobara nahi milti.
- **Chrome.** `ChromeOptions` par `setBrowserName("chrome")` aur `--headless=new` hain.
- **Firefox.** `FirefoxOptions` par `setBrowserName("firefox")` aur `-headless` hain.
- **List.** Yeh matrix ek lesson list hai: chrome pass, firefox pass, webkit fail.
- **Gap.** WebKit ki fail tab hai jab `Login` ke letters kate dikhen, guess se nahi.

Agle chapter mein Test Reporting aayega, jahan fail ki line test ka naam aur message rakhti hai.

## Practice

1. `BrowserChoice` mein Chrome aur Firefox ka headless argument alag kyun hai?

:::answer
Chrome ka naya headless `--headless=new` hai, `chrome.addArguments` par. Firefox ka argument `-headless` hai, `firefox.addArguments` par. Ek string doosre engine par copy mat karo. `setBrowserName` naam alag rakhta hai, `chrome` ya `firefox`, taaki row usi engine se jude.
:::

2. Lesson list mein webkit fail kab likhte ho?

:::answer
Jab button par `Login` ke aakhri letters kate dikhen. Woh layout gap hai, kyunki user poora word nahi padh sakta. Text poora ho to fail mat likho. Chrome aur firefox is list mein pass hain, kyunki un rows par text poora hai. Naam row par rehna chahiye, warna fail WebKit se judti nahi.
:::

## Interview Q&A

:::qa
Cross-browser check mein naam kyun likhte hain?
---
Sirf pass yeh nahi batata ki Firefox tha ya WebKit. Clipped text ek engine par ho to row mein us engine ka naam hota hai, jaise `webkit fail`. Bina naam ke aap yeh nahi keh sakte ki bug dobara kaise khole. Chrome aur Firefox alag options se chalte hain, aur list har naam ka result rakhti hai.
:::

:::qa
ChromeOptions aur FirefoxOptions ka farak kya hai?
---
`ChromeOptions` par `setBrowserName("chrome")` aur `addArguments("--headless=new")` hain, phir `new ChromeDriver`. `FirefoxOptions` par `setBrowserName("firefox")` aur `addArguments("-headless")` hain, phir `new FirefoxDriver`. Chrome wala headless argument Firefox par copy nahi hota. Ek driver dono browsers nahi chalata. Naam class aur `setBrowserName` dono mein ek hi engine hona chahiye.
:::

:::qa
Layout gap kya hai?
---
Layout gap woh farak hai jo aankh se dikhe. Is lesson list mein webkit par `Login` ka text clipped hai, isliye row fail hai. Click ho sakta hai aur id sahi ho sakti hai. User poora word na padh sake to yeh layout ki fail hai, locator ki nahi. Guess ko gap mat kaho. Letters kate dikhen tab fail likho.
:::

:::qa
Teen browsers ek saath kab chalate hain?
---
Jab ek browser par flow hilna band ho chuka ho. Pehle chrome par case pass ho, phir wahi case Firefox options par jaaye. Flake abhi ho to use browser ka naam mil jaata hai aur aap use layout samajh lete ho. Yeh matrix ek lesson list hai. WebKit ki row tab hai jab clipped text dikha ho.
:::
