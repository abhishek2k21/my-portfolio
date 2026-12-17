---
title: "Selenium setup"
slug: selenium-setup
section: ui-automation
description: "Setup ChromeOptions se session banati hai, driver.get se URL kholti hai, aur driver.quit se session band karti hai."
tags: ["selenium", "chrome", "session"]
code: none
template: concept
---

## Why it matters

Session ke bina check ke paas page nahi hota, isliye `get` chalti hi nahi aur button milta hi nahi. Session khol kar `quit` bhool jaoge to process khada reh jaata hai, aur agla check purani window padh leta hai. Interviewer `ChromeOptions`, `ChromeDriver`, `get`, aur `quit` ka order poochta hai. Asli job mein Selenium 4.27 matching driver Selenium Manager se laata hai, aur headless run `options.addArguments("--headless=new")` leti hai. `quit` `finally` mein isliye rehta hai taaki beech ka step fail ho to bhi process band ho.

## Definition

Selenium setup woh class hai jo Chrome ka session banati hai, ek URL kholti hai, aur session band karti hai. English mein isi shuruat ko driver setup kehte hain. `ChromeOptions` choices ka bag hai. `ChromeDriver` us bag se session banata hai.

Chhota example `LoginSession` hai. Woh `--headless=new` options mein lagati hai, `WebDriver driver = new ChromeDriver(options)` se session banati hai, `driver.get` se login URL kholti hai, aur `driver.quit` se session band karti hai. Bag khud page nahi kholta. Driver bag lekar session banata hai.

## How it works

### Options pehle, driver baad mein

`ChromeOptions` session se pehle banta hai, kyunki driver ko choices session ke start par chahiye. Baad mein argument jodoge to woh is session par nahi lagega. `addArguments` ek String leta hai jo Chrome khud padhta hai. `--headless=new` ek aisa argument hai. Options object sirf yaad rakhta hai. Woh browser process start nahi karta. `new ChromeDriver(options)` us yaad ko lekar process start karta hai aur `WebDriver` reference lautaata hai. Reference ke bina aage ki koi call likhi nahi ja sakti, kyunki `get` aur `quit` usi object par chalte hain.

`WebDriver` type isliye hai taaki baaki code Chrome ke class par atka na rahe. Variable ka type interface hai, aur object `ChromeDriver` hai. Agla chapter wait isi `driver` par likhega. Is chapter ka kaam session ko kholna aur band karna hai. Locator pehle chapter mein aa chuka hai. Yahan `By` dobara nahi sikhaya jaata.

### Selenium Manager path kyun nahi maangta

Selenium 4.6 ke baad se driver binary ka path haath se set karna normal case nahi raha. Selenium 4.27 ke andar Selenium Manager hai. `new ChromeDriver(options)` chalte waqt woh installed Chrome ka version dekhta hai aur matching driver laata hai. Purana `System.setProperty("webdriver.chrome.driver", "...")` tab likhte the jab Manager nahi tha. Aaj woh line aksar galat binary par point karti hai, kyunki Chrome update ho jaata hai aur purana file reh jaata hai. Manager isliye default hai. Locked machine par network band ho to team driver ko cache karti hai. Woh alag setup hai. Pehli class options aur constructor tak rehti hai.

Version `4.27.0` pom mein isliye likha hai taaki class wahi API use kare. `ChromeDriver(ChromeOptions)` is version par hai. Purana constructor jo sirf path maangta tha, ab pehli line nahi hai. Interview mein bolo: options banao, argument lagao, `new ChromeDriver(options)` karo. Path ki property tab bolo jab koi pooche ki Manager fail ho to kya karoge.

### --headless=new aaj ka headless hai

`--headless=new` Chrome ka naya headless mode hai. Window desktop par nahi khulti, aur render ka raasta current Chrome ke kareeb rehta hai. Purana argument `--headless` purana headless mode hai. Naye Chrome par woh mode alag bugs dikha sakta hai, jaise font ya focus ka farak. Selenium 4.27 ke saath naya argument likho. Dono modes window chhupate hain. Farq yeh hai ki naya mode wahi engine use karta hai jo headed Chrome use karta hai. Isliye local par jo dikha, headless par bhi kareeb rehta hai.

Headed session tab chahiye jab aap khud screen dekhna chahte ho. Us din argument mat lagao. `new ChromeDriver(options)` phir window kholta hai. CI par window mahngi padti hai, kyunki machine par display nahi hota. Wahan `--headless=new` sahi choice hai. Argument ko system property mat samajhna. Woh `ChromeOptions` par jaata hai, driver banne se pehle.

### quit finally mein rehta hai

`driver.get("https://example.com/login")` session ke andar woh URL kholta hai. `get` tab tak return nahi karta jab tak browser load complete na maane. Uske baad hi koi element dhoondhna theek hai. `quit` session ko band karta hai aur driver process ko bhi band karta hai. `close` sirf ek window band karta hai. Ek window bachi ho to `close` ke baad process khada reh sakta hai. Session ka ant `quit` hai.

`try` ke andar `get` rakho aur `finally` ke andar `quit` rakho. Beech mein exception aaye to `finally` phir bhi chalta hai. `quit` ko sirf happy path par likhoge to fail ke baad process reh jaayega. Agla test purani window padh sakta hai, ya machine par Chrome processes jam ho jaate hain. `quit` ke baad usi `driver` par dobara `get` mat chalao. Session khatam ho chuka hota hai, aur call fail hoti hai. Naya URL chahiye to naya `ChromeDriver` banao.

| | --headless=new | --headless |
| --- | --- | --- |
| Kya hai | Chrome ka naya headless mode | Purana headless mode |
| Syntax | `options.addArguments("--headless=new")` | `options.addArguments("--headless")` |
| Kab use karo | Selenium 4.27 aur aaj ka Chrome | Purani Chrome line jahan naya mode na ho |
| Speed ya memory | Window nahi banti, process halki rehti hai | Window nahi, par render path purana hai |
| Common pitfall | Argument ko system property samajh lena | Naye Chrome par purana mode alag farak dikhata hai |

Selenium 4.27 par `--headless=new` chuno, kyunki current Chrome wahi headless mode maanta hai. Purana `--headless` tab rakho jab Chrome ki line naya mode na jaanti ho.

## Example

`LoginSession` poori chhoti class hai. Dependency `selenium-java` 4.27.0 hai.

```xml
<dependency>
  <groupId>org.seleniumhq.selenium</groupId>
  <artifactId>selenium-java</artifactId>
  <version>4.27.0</version>
</dependency>
```

```java
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.chrome.ChromeDriver;
import org.openqa.selenium.chrome.ChromeOptions;

public class LoginSession {
    public static void main(String[] args) {
        // open one headless session and close it
        ChromeOptions options = new ChromeOptions();
        options.addArguments("--headless=new");
        WebDriver driver = new ChromeDriver(options);
        try {
            driver.get("https://example.com/login");
            System.out.println(driver.getCurrentUrl());
        } finally {
            driver.quit();
        }
    }
}
```

`get` ke baad current URL kya hogi, pehle guess karo. Neeche ka text sample hai.

```output
https://example.com/login
```

`ChromeOptions` pehle banti hai, phir `--headless=new` usi object par lagta hai. `new ChromeDriver(options)` session banata hai. `driver.get` login URL kholta hai, aur `getCurrentUrl` wahi string lautaata hai jo sample mein hai. `finally` `driver.quit()` chalata hai, chahe `get` ke baad koi exception aaye. Print ke baad process band ho jaata hai. `quit` ke baad usi driver par doosri `get` nahi chalegi.

Khud try karo. `finally` hata do aur `get` ke baad exception aa jaaye. Process ka kya hoga?

:::answer
`quit` nahi chalega, isliye driver process khada reh jaayega. Agla check purani window padh sakta hai. `quit` ko `finally` mein rakho taaki fail par bhi session band ho. `close` is kaam ke liye kaafi nahi, kyunki woh sirf ek window band karta hai.
:::

## Common mistakes

- `quit` ko sirf pass wali line par rakhna, taaki fail par process reh jaaye.
- `quit` ke baad usi `driver` par dobara `driver.get` chalana.
- Selenium 4.27 par haath se `webdriver.chrome.driver` set karna, jab Manager matching binary laa sakta ho.
- `--headless=new` ko `ChromeOptions` par nahi, kisi system property par laga dena.
- `close` ko session ka ant samajh lena, jabki driver process ab bhi khada ho sakta hai.

## Summary

- **Options.** `ChromeOptions` choices rakhta hai, aur `addArguments("--headless=new")` headless mode lagata hai.
- **Driver.** `WebDriver driver = new ChromeDriver(options)` us bag se session banata hai.
- **Get.** `driver.get` login URL kholta hai, aur tab tak return nahi karta jab tak load complete na ho.
- **Quit.** `driver.quit` `finally` mein session aur process dono band karta hai.
- **Manager.** Selenium 4.27 matching driver khud laata hai, isliye pehli class path set nahi karti.

Agle chapter mein Waits aayega, jahan element ke liye `WebDriverWait` likha jaata hai.

## Practice

1. `LoginSession` mein options, driver, get, aur quit ka order kya hai?

:::answer
Pehle `ChromeOptions` banta hai, phir `addArguments("--headless=new")`, phir `new ChromeDriver(options)`, phir `driver.get`, aur `finally` mein `driver.quit`. Options session se pehle isliye hain kyunki driver unhe start par padhta hai. Quit aakhir mein isliye hai taaki process reh na jaaye.
:::

2. `quit` aur `close` mein farak kya hai?

:::answer
`quit` poora session aur driver process band karta hai. `close` sirf ek window band karta hai. Ek window bachi ho to `close` ke baad process khada reh sakta hai. Session ka ant `quit` hai, aur woh `finally` mein rehta hai taaki beech ki call fail ho to bhi band ho.
:::

## Interview Q&A

:::qa
Selenium setup ki teen calls kaun si hain?
---
Pehle `ChromeOptions` par `--headless=new` lagta hai, phir `WebDriver driver = new ChromeDriver(options)` session banata hai, phir `driver.get` URL kholta hai. Ant mein `driver.quit` session band karta hai. Bina session ke check ke paas page nahi hota. Bina quit ke process khada reh sakta hai aur agla check purana page dekh leta hai.
:::

:::qa
ChromeOptions aur ChromeDriver alag kaise hain?
---
`ChromeOptions` choices ka bag hai, jaise headless argument. `ChromeDriver` us bag se session banata hai aur `WebDriver` lautaata hai. Options khud URL nahi kholte. `get` driver par chalti hai, options par nahi. Variable ka type `WebDriver` rakho taaki aage ka code Chrome class par atka na rahe.
:::

:::qa
Selenium 4.27 driver ka path kyun nahi maangta?
---
Is version ke andar Selenium Manager hai. `new ChromeDriver(options)` installed Chrome ka version dekhta hai aur matching driver laata hai. Purani `webdriver.chrome.driver` property aksar purani file par point karti hai, kyunki Chrome update ho jaata hai. Normal case mein path mat likho. Locked network alag setup hai.
:::

:::qa
quit finally mein kyun rehta hai?
---
`finally` tab bhi chalta hai jab `get` ya baad ki call exception de. `quit` sirf happy path par ho to fail ke baad process reh jaata hai. Agla test purani window padh sakta hai. `close` is jagah kaafi nahi, kyunki woh ek window band karta hai aur process chhod sakta hai. Session ka ant `quit` hai.
:::
