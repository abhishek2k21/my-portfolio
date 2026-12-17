---
title: "Flaky Tests"
slug: flaky-tests
section: ui-automation
description: "Flaky test bina product change ke pass aur fail hoti hai. Thread.sleep woh hilaata hai. WebDriverWait use condition se baandhta hai."
tags: ["flaky", "sleep", "wait"]
code: none
template: concept
---

## Why it matters

Ek hi build kabhi pass ho aur kabhi fail ho to product nahi badla, check hil gayi. `Thread.sleep(2000)` kabhi fee se pehle khatam ho jaata hai aur kabhi bekaar lamba rukta hai. Interviewer poochta hai ki green rerun product ko theek kyun nahi sabit karta. Asli job mein pehle fail ki line padhi jaati hai, phir sleep ki jagah `WebDriverWait` aata hai. Rerun se pehle wajah likho, warna agla din wahi hilna wapas aata hai.

## Definition

Flaky test woh check hai jo bina product change ke kabhi pass hoti hai aur kabhi fail. English mein isi hilne ko flaky kehte hain. Product wahi rehta hai. Jo cheez check ke bahar hilti hai, wahi result badalti hai.

Chhota example fee hai. `Thread.sleep(2000)` ke baad `findElement(By.id("fee"))` kabhi `80` padh leta hai aur kabhi `NoSuchElementException` de deta hai. `WebDriverWait` `visibilityOfElementLocated(By.id("fee"))` tak poll karta hai, isliye result condition se judta hai, clock ke guess se nahi.

## How it works

### Product nahi badla, result badla

Flaky ka pehla test yeh hai: build same hai, code same hai, result alag hai. Product badla hota to dono runs mein wahi naya bug dikhta, ya fix ke baad hamesha pass. Yahan ek run fail hai aur doosra pass, bina commit ke. Check ne kisi cheez par bharosa kiya jo product nahi thi. Teen aisi cheezein aam hain. Fixed sleep kabhi kaafi hota hai aur kabhi nahi. Animation mein element dikhta hai par abhi hil raha hota hai, isliye click purani jagah padta hai. Shared row mein do checks ek hi coupon use karti hain, aur doosri check purani value maang kar fail ho jaati hai. Is chapter ka code pehli wajah dikhata hai, sleep, kyunki use aap line par gin sakte ho.

Green rerun product ko theek sabit nahi karta. Usne yeh dikhaya ki is run mein fee do second ke andar aa gayi. Pichhli fail ab bhi sach thi. Usne kaha ki do second kam pad gaye. Rerun us sentence ko mitaata nahi. Isliye pehle fail padho. Print mita kar dubara chalaoge to `2` second wali miss gayab ho jaati hai, aur ticket band ho jaata hai. Agle din wahi sleep wapas aata hai.

### Sleep galat tool kyun hai

`SleepFee` button `show-fee` dabata hai, do second sota hai, phir `By.id("fee")` ka text `80` maangta hai. Fee 200 millisecond mein aa jaaye to test phir bhi do second sota hai. Fee 2000 millisecond ke baad aaye to `findElement` pehle chal chuka hota hai. Exception yeh nahi kehti ki aap fee ka wait kar rahe the. Woh kehti hai ki us pal node nahi mila. Dono runs mein product wahi `80` dikhane wala tha. Farq sirf time ka tha. Yahi flake hai.

Number badha kar `5000` karna ilaaj nahi hai. Har pass wali run paanch second kho deti hai, aur kal ek aur animation us number ko phir chhota bana deti hai. Koi aisa fixed gap nahi jo jaldi wale din ko sasta rakhe aur der wale din ko safe rakhe. Sleep clock hai. Fee ki visibility condition hai. Clock condition ki jagah nahi le sakta.

### WebDriverWait flake ko condition se baandhta hai

`WaitFee` wahi click karta hai, phir `new WebDriverWait(driver, Duration.ofSeconds(5))` banata hai. `until(ExpectedConditions.visibilityOfElementLocated(By.id("fee")))` tab return karta hai jab fee dikhe. Jaldi dikhe to bacha hua time nahi sota. Der se dikhe to poll, lagbhag 500 millisecond, miss ko ignore karta rehta hai jab tak limit na ho. `assertEquals("80", fee.getText())` usi element par chalta hai jo wait ne diya. Doosri `findElement` race ko wapas khol deti hai.

Paanch second tak fee na dikhe to `TimeoutException` aata hai, aur message `By.id: fee` likhta hai. Woh fail flake nahi hai jab product ne fee hatayi ho. Woh sahi fail hai, kyunki condition true nahi hui. Flake tab hai jab wahi condition kabhi true time par mil jaaye aur kabhi sleep ke baad miss ho jaaye. Wait dono runs ko ek rule par lata hai: dikho, ya timeout bolo.

### Rerun se pehle line padho

Fail ki pehli line `NoSuchElementException` ho aur code mein `Thread.sleep(2000)` ho to wajah sleep hai. Us line ko mita kar green dekhna wajah nahi hai. `WaitFee` ke baad bhi ek baar fail aaye to message padho. Timeout ho to fee gayab thi. Text `80` na ho to product ka number badla. Dono sawal alag hain. Sleep unhe ek hi exception mein mila deta tha.

| | Thread.sleep | WebDriverWait |
| --- | --- | --- |
| Kya hai | Fixed gap, page ko nahi dekhta | Visibility ka poll |
| Syntax | `Thread.sleep(2000)` | `new WebDriverWait(driver, Duration.ofSeconds(5))` |
| Kab use karo | Is chapter mein use mat karo | Jab fee der se dikhe |
| Speed ya memory | Har run poora gap soti hai, phir bhi miss ho sakti hai | Jaldi true ho to bacha hua time nahi sota |
| Common pitfall | Green rerun ko product ka proof maan lena | Limit itni lambi ki missing fee suite rok de |

Fee ke flake par `WebDriverWait` chuno, kyunki result visibility se judta hai. `Thread.sleep` wahi product par kabhi pass karta hai aur kabhi `NoSuchElementException` deta hai.

## Example

`SleepFee` woh test hai jo hilaati hai.

```java
import org.junit.jupiter.api.Test;
import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import static org.junit.jupiter.api.Assertions.assertEquals;

public class SleepFee {
    private WebDriver driver;

    @Test
    void feeShowsUp() throws Exception {
        driver.findElement(By.id("show-fee")).click();
        Thread.sleep(2000);
        assertEquals("80", driver.findElement(By.id("fee")).getText());
    }
}
```

`WaitFee` wahi check condition se karti hai.

```java
import java.time.Duration;
import org.junit.jupiter.api.Test;
import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.support.ui.ExpectedConditions;
import org.openqa.selenium.support.ui.WebDriverWait;
import static org.junit.jupiter.api.Assertions.assertEquals;

public class WaitFee {
    private WebDriver driver;

    @Test
    void feeShowsUp() {
        driver.findElement(By.id("show-fee")).click();
        WebDriverWait wait = new WebDriverWait(driver, Duration.ofSeconds(5));
        WebElement fee = wait.until(ExpectedConditions.visibilityOfElementLocated(By.id("fee")));
        assertEquals("80", fee.getText());
    }
}
```

Fee do second ke baad aaye to sleep kya degi, aur wait kya karegi? Pehle guess karo. Dono lines sample hain.

```output
org.openqa.selenium.NoSuchElementException: no such element: By.id: fee
WaitFee.feeShowsUp PASSED
```

Pehli line `SleepFee` ki hai. `Thread.sleep(2000)` khatam hua, fee abhi nahi thi, aur `findElement` ne node nahi paya. Product ne `80` nahi badla. Doosri line `WaitFee` ki hai. `until` ne visibility tak poll kiya, `getText` ne `80` diya, aur assert chup raha. Agli run mein fee jaldi aa jaaye to `SleepFee` bhi pass ho sakti hai. Woh green product ko theek sabit nahi karti. Wait dono speeds par ek rule rakhta hai.

Khud try karo. Fee paanch second tak dikhe hi nahi. `WaitFee` flake hai ya sahi fail?

:::answer
Sahi fail hai. `TimeoutException` kehta hai ki `By.id: fee` ki visibility paanch second tak true nahi hui. Product ne fee nahi dikhayi, isliye result hilna nahi hai. Flake tab hoti hai jab wahi code bina product change ke kabhi pass ho aur kabhi fail. Sleep wahi karta hai. Timeout ek hi baat doosri run mein bhi kehta hai.
:::

## Common mistakes

- `Thread.sleep(2000)` ko har click ke baad chhod dena, phir number badha kar flake chhupana.
- Green rerun dekh kar purani `NoSuchElementException` ko mita dena.
- Wait se mila hua element chhod kar turant doosri `findElement` kar dena.
- Timeout ko bees second kar dena, taaki missing fee har run ko rok de.
- Animation ya shared row ko sleep samajh lena. Woh alag bahar ki wajah hain, clock nahi.

## Summary

- **Flaky.** Bina product change ke pass aur fail hone wali check flaky hai.
- **Sleep.** `Thread.sleep(2000)` fixed gap rokta hai aur fee ko dekhta nahi.
- **Miss.** Der wali fee `NoSuchElementException` deti hai, product badle bina.
- **Wait.** `WebDriverWait` visibility tak poll karta hai aur `80` usi element se padhta hai.
- **Rerun.** Green rerun purani fail ko jhoot nahi banata. Pehle line padho.

Agle chapter mein Cross-Browser aayega, jahan result ke saath browser ka naam likha jaata hai.

## Practice

1. Fee kabhi do second se pehle aati hai aur kabhi baad mein. `SleepFee` flaky kyun hai?

:::answer
Product dono runs mein wahi `80` dikhane wala hai. `Thread.sleep(2000)` page ko nahi dekhta. Jaldi wali run pass ho jaati hai. Der wali run `findElement(By.id("fee"))` par `NoSuchElementException` de deti hai. Code aur product same hain, result alag hai. Yahi flake hai.
:::

2. Green rerun `SleepFee` ko theek kyun nahi sabit karta?

:::answer
Green is baar yeh kehta hai ki fee do second ke andar aa gayi. Pichhli fail yeh kehti thi ki do second kam pad gaye. Dono sach ho sakte hain, kyunki sleep condition nahi hai. `WaitFee` visibility tak rukta hai, isliye jaldi aur der dono ek rule par aate hain. Rerun se pehle fail ki line padho.
:::

## Interview Q&A

:::qa
Flaky test kya hai?
---
Flaky test woh check hai jo bina product change ke kabhi pass hoti hai aur kabhi fail. Build same rehti hai aur result badalta hai. `Thread.sleep(2000)` aisi hi wajah hai, kyunki fee kabhi gap ke andar aati hai aur kabhi baad mein. Green rerun product ko theek sabit nahi karta. Usne sirf yeh dikhaya ki is run mein time kaafi tha.
:::

:::qa
Thread.sleep ki jagah kaun sa wait likhte ho?
---
`new WebDriverWait(driver, Duration.ofSeconds(5))` aur `until(ExpectedConditions.visibilityOfElementLocated(By.id("fee")))`. Jaldi fee par wait bacha hua time nahi sota. Der wali fee par woh poll karta hai, turant `NoSuchElementException` nahi deta. `assertEquals("80", fee.getText())` usi element par chalta hai. Limit ke baad `TimeoutException` `By` ka naam likhta hai.
:::

:::qa
TimeoutException flake se alag kaise hai?
---
Timeout tab aata hai jab fee paanch second tak dikhe hi nahi. Woh result doosri run mein bhi wahi rehta hai, jab product ne fee hatayi ho. Flake tab hai jab sleep wali check kabhi pass ho aur kabhi miss ho, bina product change ke. Timeout ek sahi fail hai. Sleep ek hilti hui fail hai. Dono ko ek ticket mein mat mila dena.
:::

:::qa
Fail se pehle rerun kyun nahi karte?
---
Rerun green ho sakta hai jab fee is baar jaldi aa jaaye. Log mein sirf naya pass rehta hai, aur purani `NoSuchElementException` gayab ho jaati hai. Ticket band ho jaata hai. Agle din wahi `Thread.sleep(2000)` wapas aata hai. Pehle fail ki line padho, sleep ko `WebDriverWait` se badlo, phir chalao.
:::
