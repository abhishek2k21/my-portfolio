---
title: "Waits"
slug: waits
section: ui-automation
description: "WebDriverWait tab tak rukta hai jab tak fee dikhe. Thread.sleep fixed gap rokta hai, isliye woh galat tool hai."
tags: ["wait", "timeout", "selenium"]
code: none
template: concept
---

## Why it matters

Fee ka number click ke turant baad DOM mein nahi hota, isliye seedha `findElement` aksar `NoSuchElementException` de deta hai. `Thread.sleep` ek fixed gap rokta hai: element jaldi aa jaaye to test bekaar sota hai, aur element der se aaye to test pehle hi padh leta hai. Interviewer poochta hai ki sleep result ko product ke bagair kyun hilaata hai. Asli job mein fee wali row `WebDriverWait` se dikhti hai, aur timeout ka message `By.id("fee")` ka naam likh kar aata hai. Sahi rukna wahi hai jo condition true hote hi aage badhe.

## Definition

Explicit wait woh rukna hai jo ek condition ko baar baar check karta hai, aur true hote hi aage badh jaata hai. English mein ise explicit wait kehte hain. `WebDriverWait` woh class hai. Time khatam ho jaaye aur condition false rahe to `TimeoutException` aata hai.

Chhota example fee hai. `new WebDriverWait(driver, Duration.ofSeconds(5))` paanch second ka limit rakhta hai. `until` ke andar `ExpectedConditions.visibilityOfElementLocated(By.id("fee"))` tab return karta hai jab fee dikhe. `Thread.sleep` yeh condition dekhta hi nahi.

## How it works

### Sleep fixed gap hai, condition nahi

`Thread.sleep(2000)` thread ko do second ke liye rok deta hai. Woh page ko nahi dekhta. Fee 200 millisecond mein aa jaaye to bhi test baaki 1800 millisecond sota rehta hai. Suite lambi ho jaati hai, aur lambai koi jankari nahi deti. Ulti taraf fee 2000 millisecond ke baad aaye to `findElement` pehle chal chuka hota hai. Element missing hota hai, aur exception yeh nahi kehta ki aap fee ka wait kar rahe the. Woh sirf kehta hai ki us pal par node nahi mila. Product dono runs mein wahi ho sakta hai. Ek run mein network tez thi, doosri mein tez nahi thi. Sleep ka result badal jaata hai. Isliye sleep is kaam ka galat tool hai. Woh clock hai, condition nahi.

Sleep ka doosra nuksaan yeh hai ki number guess hota hai. Aaj 2000 kaafi hai, kal page par ek animation aur add ho jaaye to wahi number chhota pad jaata hai. Aap number badha kar 5000 kar doge to har pass wali run bhi paanch second kho degi. Koi aisa number nahi jo jaldi wale din ko sasta rakhe aur der wale din ko safe rakhe. Condition wala wait yahi farak mitaata hai.

### WebDriverWait poll karta hai

`WebDriverWait wait = new WebDriverWait(driver, Duration.ofSeconds(5))` driver ko yaad rakhta hai aur limit paanch second rakhta hai. `Duration` `java.time` se aata hai. Purana constructor jo `long` second maangta tha, Selenium 4 mein pehli choice nahi raha. `until` ek `ExpectedCondition` leta hai. Selenium 4 ki `WebDriverWait` default mein har 500 millisecond par condition dobara chalati hai. Condition true hote hi `until` element return kar deta hai, chahe paanch second mein se sirf aadha second bita ho. Aap jaldi wale din ka time nahi khote.

Jab tak fee DOM mein nahi, finder `NotFoundException` phenk sakta hai. `WebDriverWait` us exception ko poll ke dauran ignore karta hai, taaki pehli miss par wait toot na jaaye. Sleep ke baad wali `findElement` yeh ignore nahi karti. Woh turant fail ho jaati hai. Yahi wajah hai ki wait missing element ko limit tak dhoondhta rehta hai, aur seedha find ek pal ki miss par ruk jaata hai.

### Visible, sirf present nahi

`ExpectedConditions.visibilityOfElementLocated(By.id("fee"))` tab true hota hai jab element mile aur dikhe. DOM mein hona kaafi nahi. `presenceOfElementLocated` node milte hi true ho jaata hai, chahe woh `hidden` ho. Chhupi hui fee ka `getText` khaali ho sakta hai, ya purana number ho sakta hai. User ko fee dikhni chahiye, isliye condition visibility hai. Id wahi `By.id("fee")` hai jo locator chapter mein seekha. Wait naya `By` nahi banata. Woh purane `By` ko time deta hai.

Paanch second tak fee visible na ho to `until` `TimeoutException` throw karta hai. Message mein condition ka naam hota hai aur `By` ka naam hota hai. Aap log mein dekh lete ho ki wait `fee` ki visibility ka tha, kisi aur button ka nahi. Sleep ka fail aisa message nahi likhta. Isliye timeout padhna sasta hai, aur sleep ka `NoSuchElementException` andaaza chhod jaata hai.

### Timeout ko lamba mat banao

Paanch second is lesson ki limit hai, kyunki fee ek chhoti row hai. Limit ko bees second kar doge to har sach mein missing fee bees second suite ko rokegi. Timeout ka matlab yeh nahi ki product theek hai. Timeout ka matlab yeh hai ki condition itni der mein true nahi hui. Product ne fee hatayi ho to timeout sahi fail hai. Us fail ko sleep se chhupana bug ko chhupata hai. Wait tabhi kaam ka hai jab element aana product ka wada ho. Wada toota ho to exception rehna chahiye.

`until` jo `WebElement` lautaata hai, usi par `getText` chalao. Doosri `findElement` turant baad phir se race khol deti hai. Wait ne jo element diya, wahi padho.

| | WebDriverWait | Thread.sleep |
| --- | --- | --- |
| Kya hai | Condition ka poll, true hote hi aage | Fixed gap, page ko nahi dekhta |
| Syntax | `new WebDriverWait(driver, Duration.ofSeconds(5))` | `Thread.sleep(2000)` |
| Kab use karo | Jab element der se dikhe | Is chapter mein use mat karo |
| Speed ya memory | Jaldi true ho to bacha hua time nahi sota | Har run poora gap soti hai |
| Common pitfall | Limit itni lambi ki missing fee suite rok de | Kabhi jaldi, kabhi der, result hil jaaye |

Fee ke liye `WebDriverWait` chuno, kyunki woh visibility true hote hi aage badhta hai aur timeout par `By` ka naam likhta hai. `Thread.sleep` page ko dekhta hi nahi.

## Example

`FeeWait` wahi do lines use karti hai. `driver` pichhli class ke session se aata hai.

```java
import java.time.Duration;
import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.support.ui.ExpectedConditions;
import org.openqa.selenium.support.ui.WebDriverWait;

public class FeeWait {
    public WebElement fee(WebDriver driver) {
        // poll until the fee is visible, or time out at 5 seconds
        WebDriverWait wait = new WebDriverWait(driver, Duration.ofSeconds(5));
        return wait.until(ExpectedConditions.visibilityOfElementLocated(By.id("fee")));
    }
}
```

Sleep wali line yahi kaam galat tool se karti hai. Use check mein mat chhodna.

```java
Thread.sleep(2000);
driver.findElement(By.id("fee")).getText();
```

Fee paanch second tak chhupi rahe to kaun sa exception aayega? Pehle guess karo. Neeche ki line sample hai.

```output
org.openqa.selenium.TimeoutException: Expected condition failed: waiting for visibility of element located by By.id: fee (tried for 5 second(s) with 500 milliseconds interval)
```

`until` ne har 500 millisecond par visibility dekhi. Paanch second mein fee dikhi nahi, isliye `TimeoutException` aaya. Message `By.id: fee` likhta hai, taaki log yeh na kahe ki koi bhi element missing tha. Fee do second mein dikh jaati to `until` turant `WebElement` de deta, aur bacha hua time nahi sota. `Thread.sleep(2000)` dono cases mein do second rokta, aur der wali run par `NoSuchElementException` de sakta hai bina wait ka naam likhe.

Khud try karo. Fee DOM mein hai par `hidden` hai. `presenceOfElementLocated` true ho jaayega ya `visibilityOfElementLocated`?

:::answer
`presenceOfElementLocated` true ho jaayega, kyunki node maujood hai. `visibilityOfElementLocated` true nahi hoga, kyunki element dikhta nahi. User ko fee dikhni chahiye, isliye `FeeWait` visibility maangta hai. Chhupe node par `getText` jaldi padhna galat number de sakta hai.
:::

## Common mistakes

- `Thread.sleep` ko har click ke baad laga dena, aur number ko guess par badhate rehna.
- `presenceOfElementLocated` se kaam chala lena jab fee `hidden` ho aur user use dekh hi na sake.
- Wait se mila hua element chhod kar turant doosri `findElement` kar dena.
- Timeout ko bees second kar dena, taaki missing fee har run ko rok de.
- Sleep ke `NoSuchElementException` ko product ka bug maan lena, bina yeh dekhe ki read jaldi ho gayi.

## Summary

- **Sleep.** `Thread.sleep` fixed gap rokta hai aur page ki condition nahi dekhta.
- **Wait.** `new WebDriverWait(driver, Duration.ofSeconds(5))` paanch second tak poll karta hai.
- **Visible.** `visibilityOfElementLocated(By.id("fee"))` tab true hota hai jab fee dikhe.
- **Timeout.** Time khatam ho to `TimeoutException` message mein wahi `By` likhta hai.
- **Element.** `until` jo element de, usi par aage ka `getText` chalao.

Agle chapter mein Page Object aayega, jahan locators test se nikal kar page class mein jaate hain.

## Practice

1. Fee do second mein dikh jaaye aur sleep `2000` ho. Wait aur sleep mein time ka farak kya hai?

:::answer
`WebDriverWait` condition true hote hi return kar deta hai, isliye lagbhag do second par ruk jaata hai aur bacha hua limit nahi sota. `Thread.sleep(2000)` hamesha do second rokta hai, chahe fee pehle aa chuki ho. Der wali run par sleep se pehle ka `findElement` miss kar sakta hai. Wait us miss ko poll ke dauran ignore karta hai.
:::

2. `TimeoutException` ki line mein `By.id: fee` kyun likha hota hai?

:::answer
`until` wahi condition fail karti hai jo aapne di thi, `visibilityOfElementLocated(By.id("fee"))`. Message us `By` ko likhta hai taaki log bataye ki fee ki visibility nahi aayi. `Thread.sleep` ke baad ka `NoSuchElementException` yeh naam wait ki tarah nahi likhta. Isliye timeout padh kar aap jaante ho kaun si condition khatam hui.
:::

## Interview Q&A

:::qa
Thread.sleep explicit wait kyun nahi hai?
---
`Thread.sleep` ek fixed gap rokta hai aur page ko nahi dekhta. Element jaldi aaye to test bekaar sota hai. Element der se aaye to `findElement` pehle chal jaata hai aur `NoSuchElementException` aa jaata hai. Product wahi reh sakta hai, phir bhi result badal jaata hai. `WebDriverWait` condition ko poll karta hai aur true hote hi aage badhta hai.
:::

:::qa
WebDriverWait ka constructor Selenium 4 mein kya leta hai?
---
`new WebDriverWait(driver, Duration.ofSeconds(5))` driver aur `java.time.Duration` leta hai. Paanch second limit hai. Default poll lagbhag 500 millisecond ka hai. Purana `long` wala constructor pehli choice nahi raha. `until` tab return karta hai jab condition true ho, aur limit ke baad `TimeoutException` throw karta hai.
:::

:::qa
visibilityOfElementLocated aur presence mein farak kya hai?
---
`visibilityOfElementLocated(By.id("fee"))` tab true hota hai jab element mile aur dikhe. `presenceOfElementLocated` node milte hi true ho jaata hai, chahe woh hidden ho. Chhupi fee ka text khaali ya purana ho sakta hai. User ko number dikhna chahiye, isliye fee par visibility wali condition likho.
:::

:::qa
TimeoutException sleep ke fail se kaise alag hai?
---
Timeout ka message kehta hai ki visibility ki condition `By.id: fee` par paanch second tak true nahi hui, aur poll 500 millisecond tha. Sleep ke baad ka `NoSuchElementException` sirf itna kehta hai ki us pal node nahi mila. Pehla message batata hai ki aap kis `By` ka wait kar rahe the. Doosra message yeh nahi batata.
:::
