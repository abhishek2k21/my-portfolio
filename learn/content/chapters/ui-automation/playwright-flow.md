---
title: "A Playwright Flow"
slug: playwright-flow
section: ui-automation
description: "Playwright element dhoondhta hai aur check karta hai, aur action se pehle khud wait karta hai. Jar yahan nahi hai."
tags: ["playwright", "auto-wait", "locator"]
code: java
template: concept
---

## Why it matters

Selenium mein wait aksar alag line hoti hai, aur woh line bhool jao to click jaldi ho jaata hai. Playwright action se pehle khud wait karta hai, aur missing text par phir bhi fail hota hai. Interviewer poochta hai ki auto-wait default kyun hai aur Selenium ko explicit wait zyada kyun chahiye. Asli job mein login button late aa sakta hai, aur click uske visible hone se pehle nahi hona chahiye. Is chapter mein koi browser start nahi hota, aur Playwright ka jar yahan hai hi nahi.

## Definition

Playwright Java mein bhi element dhoondhta hai aur use check karta hai, aur action se pehle default wait karta hai. English mein isi default ko auto-wait kehte hain. Selenium ko explicit wait zyada baar chahiye, kyunki uska click itni der khud nahi rukta.

Chhota example teen lines hain: `auto-wait`, phir `visible`, phir `pass`. Doosra program `fail` print karta hai jab expected text missing ho. Asli call `page.locator("#login").click()` text fence mein hai. Woh compile nahi hoti.

## How it works

### Wait action ke andar hai

Playwright click se pehle element ke visible hone ka intezar karta hai. Aap alag sleep nahi likhte. Pehla program teen lines isliye print karta hai. `auto-wait` pehli hai kyunki rukaav action se pehle hoti hai. `visible` doosri hai kyunki condition sach ho gayi. `pass` teesri hai kyunki actual text `Login` expected `Login` se milta hai. Order yahi batata hai ki wait gayab nahi hui. Woh click ke naam mein chhup gayi.

Selenium mein wahi rukaav aap aksar khud likhte ho. Waits wale chapter ka loop explicit wait tha. Use bhool jao to click us button par chala jaata hai jo abhi chhupa hai. Playwright mein bhoolne ki jagah kam hai, kyunki wait action ke saath hai. Phir bhi timeout hota hai. Yeh hamesha ki rukaav nahi hai. Element kabhi na dikhe to action fail hota hai. Is lesson ka doosra program wahi fail hai, text ke through. Is chapter mein koi browser start nahi hota. Koi command output nahi hai. Lines program ka fixed print hain.

### Asli call fence mein hai

Asli call locator aur click ko ek line mein jodti hai. `#login` woh string hai jo element dhoondhti hai. `click` action hai. Auto-wait is click ke andar chhupi hai, alag method ke naam mein nahi. Neeche ki fence shape hai. Yeh `.java` file nahi hai aur is build ne use compile nahi kiya. Classpath par Playwright ka jar nahi hai, isliye koi file `com.microsoft.playwright` import nahi karti. Aap yeh line apni machine par chalate ho. Is build mein nahi.

```text
page.locator("#login").click();
```

Fence command output nahi hai. Agar aap apni machine par chalao to terminal jo dikhaye, woh is chapter ka output nahi hai. Yahan programs `auto-wait`, `visible`, `pass`, ya `fail` print karte hain. Woh teen words us ek line ka lesson model hain. Model jar ke bina chalta hai. Asli line jar ke saath aapke project mein chalegi.

### Missing text pass nahi hai

Doosra program actual ko khaali string rakhta hai aur expected `Login` rakhta hai. `equals` jhooth hai, isliye print `fail` hai. Auto-wait ho chuki ho aur letters phir bhi na milen to pass nahi milta. Wait ne element ka intezar kiya. Assert ne text manga. Dono alag sawal hain. Pehla program dono ko pass tak le jaata hai, kyunki text maujood hai. Doosra sirf fail dikhata hai taaki missing text ka result saaf rahe. Khaali string is lesson ka model hai. Koi screen padi nahi gayi.

Missing ko timeout se poora mat mila do. Timeout ka matlab der tak na dikhna. Missing text ka matlab element aa gaya ya aa gaya maan liya, par words woh nahi hain. Login ki jagah khaali line bhi fail hai. Register bhi fail hota, jaise pichhle chapter mein hua. Yahan expected `Login` hai aur actual khaali hai. Wajah report mein likho. Sirf fail likhna baad mein kam padta hai, par yeh program result ko chhota rakhta hai taaki farak dikhe.

### Selenium ko line zyada chahiye

Selenium ka click utni der khud nahi rukta jitni Playwright ka click. Isliye Selenium par explicit wait zyada baar likhi jaati hai. Playwright par woh alag line kam hoti hai, kyunki default action mein hai. Dono tools element dhoondhte hain aur check karte hain. Farq wait ki jagah ka hai, kaam ka nahi. Interview mein yahi bolo. Tool ka naam wait ko gayab nahi karta. Report mein likho ki pehle auto-wait hui, phir visible hua, phir pass. Sirf click likhna adhoora hai jab fail timing ka ho.

Timeout dono tools par hota hai. Playwright ka default number aapke project ka number hai. Use yahan invent mat karo. Lesson ticks nahi ginti. Woh pichhle chapter mein ho chuka. Yahan faisla teen shabdon mein hai, ya ek fail mein. Fixed print isliye hai kyunki koi clock nahi chalti aur koi browser start nahi hota.

| | Playwright auto-wait | Selenium explicit wait |
| --- | --- | --- |
| Kya hai | Action se pehle ki default rukaav | Aapki likhi hui condition |
| Syntax | `page.locator("#login").click()` | Alag wait, phir click |
| Kab use karo | Jab tool Playwright ho | Jab tool Selenium ho |
| Speed ya memory | Jaldi visible ho to action jaldi laut-ti hai | Wait ki line bhool jao to click jaldi ho jaata hai |
| Common pitfall | Sochna ki timeout hai hi nahi | Wait gayab, phir galat waqt par click |

Playwright par auto-wait chuno, kyunki action pehle se wait karta hai. Selenium par explicit wait zyada baar khud likho. Dono mein missing text fail hi rehta hai.

## Example

Pehla program wait, visible, aur pass print karta hai. Teesri line se pehle guess karo.

```java AutoWaitPass.java run
public class AutoWaitPass {
    public static void main(String[] args) {
        // the action waits first, then the login text matches
        System.out.println("auto-wait");
        System.out.println("visible");
        String actual = "Login";
        String expected = "Login";
        if (actual.equals(expected)) {
            System.out.println("pass");
        } else {
            System.out.println("fail");
        }
    }
}
```

**Expected output**

```output
auto-wait
visible
pass
```

Pehli do lines hamesha isi order mein aati hain. Text `Login` expected se milta hai, isliye teesri line `pass` hai. Koi browser start nahi hua. Yeh command output nahi hai. Asli click upar fence mein hai aur yahan compile nahi hui.

Doosra program expected text ko missing rakhta hai. Print se pehle guess karo.

```java MissingText.java run
public class MissingText {
    public static void main(String[] args) {
        // the expected text is missing, so the check fails
        String actual = "";
        String expected = "Login";
        if (actual.equals(expected)) {
            System.out.println("pass");
        } else {
            System.out.println("fail");
        }
    }
}
```

**Expected output**

```output
fail
```

Actual khaali hai. Expected `Login` hai. `equals` jhooth hai, isliye sirf `fail` print hota hai. Wait ho chuki ho tab bhi letters na hon to pass nahi milta. Koi browser start nahi hota. Dono programs ka farak text ka hona ya na hona hai.

Khud try karo. Actual `Login` ho aur expected bhi `Login` ho, par pehli do lines hata do. Kya reh jaata hai, aur auto-wait gayab kyun nahi honi chahiye?

:::answer
Sirf `pass` reh jaata hai. Woh result sahi hai, par report se yeh gayab ho jaata hai ki wait pehle hui aur element visible hua. Timing wale fail mein woh do lines batati hain ki rukaav hui thi. Isliye pehla program teen lines rakhta hai.
:::

## Common mistakes

- Playwright par bhi fixed sleep likh dena, jab action pehle se wait karta hai.
- Sochna ki auto-wait ka timeout hai hi nahi.
- Missing text ko pass maan lena kyunki click ki line likh di.
- `com.microsoft.playwright` ko is build ki `.java` file mein import karna. Jar yahan nahi hai.
- Sirf `click` report karna aur auto-wait ko chhupa dena jab fail timing ka ho.

## Summary

- **Auto-wait.** Playwright action se pehle khud wait karta hai. Pehli line wahi naam hai.
- **Visible aur pass.** Text `Login` mil jaaye to `visible` ke baad `pass` aata hai.
- **Missing text.** Expected word na ho to print `fail` hai, chahe wait ho chuki ho.
- **Selenium.** Use explicit wait zyada baar chahiye, kyunki click utni der khud nahi rukta.
- **Fence.** `page.locator("#login").click()` asli shape hai. Yeh build use compile nahi karti.

Agla chapter Framework Shape hai. Wahan pages, tests, data, aur config alag kaam karte hain.

## Practice

1. Pehla program teen lines kyun print karta hai, sirf `pass` kyun nahi?

:::answer
`auto-wait` batata hai ki rukaav action se pehle hui. `visible` batata hai ki condition sach hui. `pass` batata hai ki text `Login` mila. Sirf pass timing ko chhupa deta hai. Report mein teeno chahiye jab sawal wait ka ho.
:::

2. Actual khaali ho aur expected `Login` ho. Result kya hai?

:::answer
`fail`. `equals` khaali string ko `Login` se nahi milata. Auto-wait is result ko pass nahi banaati. Wait aur text alag sawal hain. Koi browser start nahi hota. Yeh program sirf fail print karta hai.
:::

## Interview Q&A

:::qa
Playwright ki auto-wait kya hai?
---
Auto-wait woh default rukaav hai jo action se pehle chalti hai. Click element ke visible hone ka intezar karta hai, phir kaam karta hai. Aap alag sleep nahi likhte. Timeout phir bhi hota hai. Element kabhi na dikhe to action fail hota hai. Is chapter mein yeh teen shabdon mein dikhta hai: auto-wait, visible, pass.
:::

:::qa
Selenium ko explicit wait zyada kyun chahiye?
---
Selenium ka click utni der khud nahi rukta jitni Playwright ka click. Isliye aap condition aksar khud likhte ho. Woh line bhool jao to click chhupe button par chala jaata hai. Playwright mein woh rukaav action ke andar hai, isliye alag line kam hoti hai. Dono tools check karte hain. Farq wait ki jagah ka hai.
:::

:::qa
Missing text par wait ke baad bhi fail kyun hai?
---
Wait yeh poochti hai ki element dikha ya nahi. Assert yeh poochta hai ki words expected se milte hain ya nahi. Khaali actual `Login` se match nahi karta, isliye print fail hai. Auto-wait pass ki jagah nahi le sakti. Dono sawal report mein alag rehne chahiye.
:::

:::qa
Yeh chapter click ki asli line kyun compile nahi karta?
---
Classpath par Playwright ka jar nahi hai, isliye import yahan chalega nahi. Asli shape text fence mein hai: page.locator("#login").click(). Aap use apni machine par chalate ho, is build mein nahi. Yahan koi browser start nahi hota. Program sirf auto-wait, visible, pass, ya fail print karta hai. Yeh command output nahi hai.
:::
