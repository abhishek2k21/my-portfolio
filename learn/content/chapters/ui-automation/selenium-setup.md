---
title: "Selenium Setup"
slug: selenium-setup
section: ui-automation
description: "WebDriver setup ek browser ka session banata hai, URL kholta hai, aur session band karta hai. Yeh page Chrome nahi kholta."
tags: ["selenium", "webdriver", "chrome"]
code: java
template: concept
---

## Why it matters

Bina session ke check ke paas koi page hota hi nahi, isliye pehla kaam session banana hai. Window khuli chhod doge to agla check purana page dekh leta hai aur apna result bigad deta hai. Interviewer ChromeDriver aur ChromeOptions poochta hai, aur yeh bhi ki quit fail ke baad bhi kyun chalta hai. Asli job mein ek session ek browser hota hai, ek URL kholta hai, aur uske baad close hota hai. Is chapter mein koi browser start nahi hota, aur yeh page koi driver download nahi karti.

## Definition

WebDriver setup ka matlab hai ek browser ke liye session banana, us session mein ek URL kholna, aur session ko band karna. English mein isi kaam ko WebDriver setup kehte hain. Asli types `ChromeDriver` aur `ChromeOptions` hain. Options choices rakhte hain. Driver un choices se session banata hai.

Chhota example do fixed lines hain. Pehli line `browser chrome` hai. Doosri line `headless true` hai. Yeh paper par options hain. Yeh page driver download nahi karti aur Chrome nahi kholti. Koi window yahan nahi khulti.

## How it works

### Session, URL, aur close

Session check aur ek browser ke beech ki baat hai. Open us baat mein ek URL laata hai. Quit baat khatam karta hai. Quit ke bina process khada reh sakta hai. Agla check purane page par aa jaata hai, aur naya result purani screen se mil jaata hai. Isliye close setup ka hissa hai, extra line nahi. Lesson in naam ko print karta hai. Chrome kholta nahi. Is chapter mein koi browser start nahi hota. Yahan koi command output nahi hai, kyunki driver chala hi nahi.

Setup ko teen kaam samjho, chahe print mein naam chaar hon. Pehla kaam session hai. Doosra kaam URL kholna hai. Teesra kaam band karna hai. Beech ka find us session ka agla istemaal hai. Find bina session ke ho hi nahi sakta, kyunki dhoondhne wali jagah abhi bani hi nahi. URL ke bina find khaali session par dhoondhega. Isliye order session, phir open, phir find hai. Quit aakhri hai taaki fail ho ya pass, session na reh jaaye.

### ChromeDriver aur ChromeOptions

`ChromeOptions` choices ka bag hai. Is lesson mein bag fixed hai. Browser ka naam chrome hai. Headless true hai. Headless ka matlab yeh hai ki browser window draw na kare. Yeh un machines par maayne rakhta hai jahan screen nahi hoti. Yahan yeh flag sirf print hota hai. Koi window skip nahi ho rahi, kyunki window shuru hi nahi ho rahi. `ChromeDriver` woh type hai jo in options ko lekar session banata. Asli lines neeche text fence mein hain. Aap unhe apni machine par chalate ho. Is build mein yeh call nahi chalti. Classpath par woh jar hai hi nahi, isliye koi `.java` file `org.openqa.selenium` import nahi karti. Fence shape hai. Yeh compiled program nahi hai. Yeh command output bhi nahi hai. Agar aap apni machine par chalao to terminal jo dikhaye, woh is chapter ka output nahi hai.

```text
WebDriver driver = new ChromeDriver(options);
driver.get(url);
driver.quit();
```

Pehli line session banati hai. `options` wahi bag hai jisme browser aur headless likhe hain. Doosri line URL kholti hai. Teesri line session band karti hai. `get` ke baad hi page par kaam hota hai. `quit` ke baad us driver par dobara `get` karna nayi galti hai, kyunki session ja chuka hota hai. Is page ne in teen lines ko compile nahi kiya. Aap jab apna project banao, tab in types ko apni machine par lao. Yahan sirf naam aur order yaad rehte hain.

### Chaar naam, phir closed

Doosra program chaar step names print karta hai, phir `closed`. `session` baat banata hai. `open` URL laata hai. `find` us session ka agla istemaal hai, woh pal jab locator lagta. Locator pichhle chapter ki string hai. Wait agla chapter hai. Yahan find sirf ek naam hai. Koi element dhoonda nahi jaata, kyunki koi page khula hi nahi. `quit` session band karta hai. `closed` uske baad ki state hai, taaki aap dekh sako ki session khula nahi reh gaya. Paanchvi line isliye alag hai. Woh step ka naam nahi hai. Woh natija hai ki quit ho chuka.

Order isliye pakka hai kyunki ulat pulat kaam chalta hi nahi. Find se pehle open nahi kiya to dhoondhne ko page nahi milta. Open se pehle session nahi banaya to URL jaane ki jagah nahi milti. Quit ko beech mein rakh doge to baaki steps ek band session par chalenge. Isliye print hamesha session, open, find, quit, phir closed hai. Fixed order output ko har run par same rakhta hai.

### Options fixed kyun hain

Program environment nahi padhta aur yeh nahi poochta ki aapne kaun sa browser install kiya hai. Fixed options print ko har run par same rakhte hain. Headless true is lesson ki choice hai taaki flag dikhe. Headed session `headless false` print karta. Yeh chapter ek hi jodi rakhta hai. Apni machine par flag badalna aapka run hai. Yeh build nahi. Driver ka version bhi yahan download nahi hota. Version ka jhagda tab aata hai jab aap sachcha Chrome kholte ho. Us jhagde ko is page par mat dhundo. Yahan bag ke do fields hain, aur dono fields source mein likhi hain.

| | WebDriver session | Haath se khuli window |
| --- | --- | --- |
| Kya hai | Check ka ek browser | Aapki khuli window |
| Syntax | `new ChromeDriver(options)` phir `quit` | Address bar, check se koi quit nahi |
| Kab use karo | Har check ka start aur end | Jab aap khud page dekh rahe ho |
| Speed ya memory | Ek process jo quit par band hota hai | Process reh jaata hai aur memory pakde rehta hai |
| Common pitfall | Quit bhoolna | Samajhna ki yahi session hai |

Session chuno. Quit use band karta hai. Jo window aapne haath se kholi, woh woh session nahi hai jise agla line dhoondh sake.

## Example

Pehla program fixed options print karta hai. Do lines se pehle guess karo.

```java FixedOptions.java run
public class FixedOptions {
    public static void main(String[] args) {
        // fixed chrome options; no browser starts
        String browser = "chrome";
        boolean headless = true;
        System.out.println("browser " + browser);
        System.out.println("headless " + headless);
    }
}
```

**Expected output**

```output
browser chrome
headless true
```

`browser` chrome hai, isliye pehli line `browser chrome` hai. `headless` true hai, isliye doosri line `headless true` hai. Boolean ka print `true` hota hai, `True` nahi. Koi Chrome process nahi bana. Yeh command output nahi hai. Yeh program ka fixed print hai.

Doosra program chaar step names aur phir closed print karta hai. Aakhri line se pehle guess karo.

```java SessionSteps.java run
public class SessionSteps {
    public static void main(String[] args) {
        // four step names, then the session is closed
        String[] steps = {"session", "open", "find", "quit"};
        for (String step : steps) {
            System.out.println(step);
        }
        System.out.println("closed");
    }
}
```

**Expected output**

```output
session
open
find
quit
closed
```

Array ka order hi print ka order hai. Loop chaar naam likhta hai. Loop ke baad `closed` aata hai, kyunki quit ho chuka hai. Find yahan sirf shabd hai. Koi locator nahi chalti. Koi browser start nahi hota. Dono programs mil kar options aur steps dikhate hain. Driver ki asli teen lines upar text fence mein hain, aur woh is build mein nahi chalti.

Khud try karo. `headless` ko false kar do. Doosri line kya hogi, aur kya Chrome khulega?

:::answer
Doosri line `headless false` hogi. Pehli line phir bhi `browser chrome` rahegi. Chrome phir bhi nahi khulega. Yeh page driver download nahi karti aur session start nahi karti. False sirf flag ka print badalta hai.
:::

## Common mistakes

- Quit bhool jaana, taaki agla check purani window par result padh le.
- Haath se khuli Chrome window ko hi session maan lena.
- Is chapter ke andar driver download karna aur sochna ki page ne Chrome khol diya.
- `quit` ke baad usi driver par dobara URL kholna.
- `org.openqa.selenium` ko is build ki `.java` file mein import karna. Jar yahan hai hi nahi.

## Summary

- **Session.** Setup ek browser ki baat banata hai, ek URL kholta hai, aur phir use band karta hai.
- **Do types.** Asli types `ChromeDriver` aur `ChromeOptions` hain. Options mein browser aur headless rehte hain.
- **Fixed bag.** Is lesson mein browser chrome hai aur headless true hai. Dono source mein likhe hain.
- **Chaar naam.** Print session, open, find, quit karta hai, phir closed, taaki session khula na dikhe.
- **Apni machine.** Asli teen lines aap apni machine par chalate ho. Yeh build unhe compile nahi karti.

Agla chapter Waits hai. Wahan aap dekhenge ki element ke liye rukna fixed sleep se alag kyun hai.

## Practice

1. Setup ke teen kaam kya hain, aur find unke beech mein kya karta hai?

:::answer
Teen kaam session banana, URL kholna, aur session band karna hain. Find beech ka istemaal hai, woh pal jab locator lagti. Bina session aur bina URL ke find ke paas page nahi hota. Quit fail ke baad bhi aata hai, taaki process reh na jaaye.
:::

2. Yeh page `new ChromeDriver(options)` kyun nahi chalti?

:::answer
Classpath par Selenium ka jar nahi hai, isliye import yahan compile nahi hoga. Yeh page driver download nahi karti aur Chrome nahi kholti. Woh teen lines text fence mein shape hain. Aap unhe apni machine par chalate ho, is build mein nahi.
:::

## Interview Q&A

:::qa
WebDriver setup kya hai?
---
WebDriver setup ek browser ke liye session banata hai, us session mein ek URL kholta hai, aur session ko quit se band karta hai. Bina session ke check ke paas page nahi hota. Bina quit ke process khada reh sakta hai aur agla check purana page dekh leta hai. Setup ka matlab sirf browser ka naam likhna nahi hai.
:::

:::qa
ChromeDriver aur ChromeOptions alag kaise hain?
---
ChromeOptions choices ka bag hai, jaise browser ka naam aur headless. ChromeDriver us bag se session banata hai. Options khud page nahi kholte. Driver unhe lekar session banata hai, phir get URL laata hai. Is chapter mein dono sirf naam hain, kyunki koi browser start nahi hota.
:::

:::qa
Quit fail ke baad bhi kyun chalta hai?
---
Fail ka matlab session ki zaroorat khatam nahi hoti. Process tab bhi memory pakde reh sakta hai, aur agla check purani screen padh sakta hai. Isliye quit pass aur fail dono ke baad aata hai. Is lesson ki print mein quit ke baad closed aata hai, taaki band state dikhe.
:::

:::qa
Yeh chapter Chrome kyun nahi kholta?
---
Is build ke classpath par driver ka jar nahi hai, aur page download bhi nahi karti. Asli lines text fence mein hain. Aap unhe apni machine par chalate ho. Yahan program sirf fixed options aur step names print karta hai. Koi command output nahi hai, kyunki koi browser start nahi hota.
:::
