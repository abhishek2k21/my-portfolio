---
title: "Locators"
slug: locators
section: ui-automation
description: "Locator woh By hai jo ek element dhoondhta hai. Pehle By.id, phir data-test wala cssSelector. Absolute XPath reject hota hai."
tags: ["locator", "css", "xpath"]
code: none
template: concept
---

## Why it matters

Bina locator ke `findElement` ko pata nahi hota ki kaun sa button chahiye, isliye script login tak pahunchti hi nahi. Browser tool se copy kiya hua absolute path agle din toot jaata hai, kyunki beech mein ek div aa jaaye to har index khisak jaata hai. Interviewer yeh order poochta hai: pehle stable id, phir data-test, phir chhota CSS, phir text. Asli job mein team login button ka id khud rakhti hai, aur check `By.id` se usi button ko pakadti hai. Galat By do buttons se match kar jaata hai, aur click galat jagah pad jaata hai.

## Definition

Locator woh `By` hai jo page par ek element ko dhoondhta hai. English mein isi object ko locator kehte hain. Yeh click nahi hai, aur yeh button par dikhta hua text bhi nahi hai. Yeh woh pata hai jise `findElement` ek element tak le jaata hai.

Chhota example login button hai. Id stable ho to call `By.id("login-button")` hoti hai. Id missing ho to call `By.cssSelector("[data-test=login]")` hoti hai. `By.xpath("/html/body/div[1]/div[2]/button")` woh absolute path hai jise yeh chapter reject karta hai, kyunki ek inserted div us path ko purane slot par bhej deta hai.

## How it works

### findElement pehla match lautaata hai

`driver.findElement` `By` ko page par lagata hai aur pehla match lautaata hai. Agla kaam, jaise `click` ya `sendKeys`, usi `WebElement` par hota hai. Agar `By` do buttons se mil jaaye to pehla element aa sakta hai, aur click galat button daba sakta hai. Isliye `By` itna tight hona chahiye ki ek hi element bache. HTML ka rule yeh hai ki ek page par ek id ek hi baar aaye. `login-button` doosre button par copy nahi hota. Class style ke liye hoti hai, aur kai elements par same class reh sakti hai. Id ka contract alag hai: ek page, ek naam. Test us contract par tabhi tik sakti hai jab naam kal bhi wahi rahe.

Locator ko user ke kaam se jodo. Page ke accident se mat jodo. Login karna kaam hai. Upar wala teesra div accident hai. Accident kal badal jaata hai, aur kaam wahi rehta hai. Jo `By` accident par tika ho, woh agle layout par galat element pakad leta hai. Jo `By` kaam par tika ho, woh wrapper div se bach jaata hai.

### By.id pehli choice kyun hai

`By.id("login-button")` element ki apni pehchaan maangta hai. Is call mein parent ka naam nahi hai. Designer upar ek wrapper div daal de to bhi id wahi rehti hai, aur button wahi element rehta hai. Call nahi tootti. Random id, jaise `button-9f3a`, agle build mein badal jaati hai. Sirf id wali call us naam ko stable nahi banaati. Id tab pehli choice hai jab team ne naam jaan boojh kar rakha ho, aur build har load par naya id na banaye. Jab product id ko generate kare, tab test ko us id par zor nahi dena chahiye. Tab agla `By` aata hai.

Id isliye pehli hai kyunki woh element ki property hai, layout ki list nahi. `findElement` us id ko seedha dhoondhta hai. Woh root se har div ko gin kar neeche nahi utarta. Ek naya banner upar aa jaaye to id wahi rehti hai. Index wala raasta us banner par khisak jaata hai. Yahi farak interview mein bolna hai.

### data-test aur chhota CSS

Jab id missing ho, ya id random ho, agla call `By.cssSelector("[data-test=login]")` hai. Kai teams `data-testid` likhti hain. Dono attribute hain. Yeh style ki class nahi hain. Designer class ka naam badal sakta hai, aur test phir bhi attribute se button dhoondh leti hai. Attribute ki value `login` isliye hai taaki woh user ke kaam ko bole, `div3` jaise slot ko nahi. CSS isliye hai kyunki id aur attribute dono ek hi chhoti call mein aa jaate hain. `By.id` id ke liye seedha method hai. `By.cssSelector` attribute ke liye seedha method hai. Dono ko padh kar element ka naam samajh aa jaata hai.

Chhota CSS woh hota hai jo element ka apna naam leta hai. Lamba CSS har div ko gin kar neeche utarta hai, aur absolute path jitna hi kamzor hota hai. `div:nth-child(3)` tab badal jaata hai jab upar ek banner aa jaaye. Login button ka index nahi hona chahiye. List ka order alag sawal hai. Woh tab theek hai jab check order hi dekh rahi ho. Login ek fixed button hai, list ka teesra item nahi.

Text aakhri choice hai. `By.linkText("Login")` tab lo jab product ka wada hi woh words hon. Button par likha `Login` badal kar `Sign in` ho sakta hai. Do buttons par same word ho sakta hai, jaise do jagah `Submit`. Copy badalti hai, isliye text order mein aakhri hai. Pehle id aur data-test try karo. Text se shuru mat karo.

### Absolute XPath ek inserted div par tootta hai

`By.xpath("/html/body/div[1]/div[2]/button")` root se har child ka index likhta hai. Har step ek slot hai. Beech mein ek div insert ho to uske baad ka har index ek slot khisak jaata hai. Button product mein wahi kaam karta rehta hai. XPath purane slot par pahunchta hai. Woh slot ab banner ho sakta hai, ya khaali wrapper. Path toot jaata hai. Button nahi toota. Browser ka tool aksar yahi lamba path de deta hai. Copy karna aasaan hai, aur agle din ka fail bhi aasaan hai.

Relative form `//` se shuru ho sakti hai. Woh root se har parent nahi likhti. Phir bhi is chapter mein id aur data-test ke liye `By.id` aur `By.cssSelector` chhote aur seedhe hain. Absolute path ko check mein mat bhejo. Review mein `/html` dikhe to ruk jao aur id ya `data-test` maango. Index wala CSS bhi usi wajah se rukna chahiye. Dono parent ke slot par tikte hain, element ke naam par nahi.

| | By.id | Absolute XPath |
| --- | --- | --- |
| Kya hai | Element ki apni pehchaan | Root se har child ka index |
| Syntax | `By.id("login-button")` | `By.xpath("/html/body/div[1]/div[2]/button")` |
| Kab use karo | Id kal bhi wahi ho | Is chapter mein use mat karo |
| Speed ya memory | Ek attribute ka check | Root se har step, lambi string |
| Common pitfall | Random generated id | Beech mein div aate hi tootna |

Stable id ho to `By.id` chuno, kyunki ek inserted div us call ko nahi todta. Absolute XPath usi div par toot jaata hai.

## Example

`By` class `selenium-java` 4.27.0 ke andar aati hai. Neeche ki dependency us jar ko project mein laati hai.

```xml
<dependency>
  <groupId>org.seleniumhq.selenium</groupId>
  <artifactId>selenium-java</artifactId>
  <version>4.27.0</version>
</dependency>
```

`LoginLocators` do calls dikhati hai. Pehli call stable id leti hai. Doosri call tab aati hai jab id missing ho. Teesri line woh absolute path hai jise check commit nahi karti. `driver` pehle se session ke paas hai. Session ka class agle chapter mein aayega.

```java
import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;

public class LoginLocators {
    public WebElement loginButton(WebDriver driver) {
        // stable id, one element on the page
        return driver.findElement(By.id("login-button"));
    }

    public WebElement loginWhenIdIsMissing(WebDriver driver) {
        return driver.findElement(By.cssSelector("[data-test=login]"));
    }

    public By rejectedAbsolutePath() {
        return By.xpath("/html/body/div[1]/div[2]/button");
    }
}
```

Id wale element ka attribute print karna ho to `getAttribute` usi `WebElement` par chalta hai.

```java
WebElement button = driver.findElement(By.id("login-button"));
System.out.println(button.getAttribute("id"));
```

Print se pehle guess karo: kaun sa naam aayega? Neeche ka text sample hai.

```output
login-button
```

`findElement` ne `By.id("login-button")` se button pakda, aur `getAttribute("id")` ne wahi naam diya. `By.cssSelector("[data-test=login]")` tab chalti hai jab yeh id page par ho hi nahi. `rejectedAbsolutePath` `/html` se shuru hota hai, isliye test us method ko call nahi karti. Ek naya div us path ke beech aa jaaye to xpath purane slot par chala jaata hai, aur id wali call wahi button pakadti rehti hai.

Khud try karo. Page par `login-button` id bhi hai aur `data-test=login` bhi hai. Kaun si call pehle chalegi?

:::answer
`By.id("login-button")` pehle chalegi. Id maujood hai aur stable hai, isliye woh pehli choice rehti hai. `By.cssSelector("[data-test=login]")` tab aati hai jab id missing ho ya har build mein badal jaaye. Dono attributes ek saath hon to bhi id jeetti hai.
:::

## Common mistakes

- Browser tool se `/html/body/...` copy kar lena aur use hi `By.xpath` bana dena.
- Random id par `By.id` tika dena, sirf isliye ki call id wali hai.
- Do `Submit` buttons par text locator laga dena, bina yeh dekhe ki doosra button bhi wahi word dikhata hai.
- `div:nth-child` se login button chunna. Upar banner aate hi index badal jaata hai.
- Ek hi `By` se do elements match hone dena, phir `click` par bharosa kar dena.

## Summary

- **Ek By.** Locator woh object hai jo `findElement` ko ek element tak le jaata hai.
- **Pehli choice.** `By.id("login-button")` stable id maangta hai, aur wrapper div us naam ko nahi todta.
- **Doosri choice.** Id missing ho to `By.cssSelector("[data-test=login]")` attribute se button dhoondhta hai.
- **Aakhri choice.** Text tab aata hai jab words khud check hon, kyunki copy badal sakti hai.
- **Reject.** Absolute `By.xpath` root se index likhta hai aur ek inserted div par khisak jaata hai.

Agle chapter mein Selenium setup aayega, jahan session `ChromeDriver` se banta hai.

## Practice

1. Login button par stable id `login-button` hai, aur koi absolute path bhi copy ho sakta hai. Check kaun si call rakhe?

:::answer
`driver.findElement(By.id("login-button"))`. Id stable hai, isliye woh pehli choice hai. `By.xpath("/html/body/div[1]/div[2]/button")` beech ke div par toot jaata hai. `By.cssSelector("[data-test=login]")` tab chahiye jab yeh id missing ho ya har build mein badal jaaye.
:::

2. Id missing hai. Button par `data-test=login` hai, aur screen par text `Login` bhi dikhta hai. Agli call kya hai?

:::answer
`driver.findElement(By.cssSelector("[data-test=login]"))`. Id gayi, isliye data-test aata hai. Text uske baad aata hai, kyunki copy badal sakti hai aur doosra button bhi `Login` keh sakta hai. Absolute xpath is row mein aata hi nahi.
:::

## Interview Q&A

:::qa
Locator kya hai, aur yeh click se alag kaise hai?
---
Locator woh `By` hai jo ek element ko dhoondhta hai. `findElement` us `By` ko page par lagata hai aur `WebElement` lautaata hai. Click uske baad ka kaam hai. Bina `By` ke driver ko pata nahi hota ki kaun sa button chahiye. Interview mein pehle `By.id` bolo, phir action.
:::

:::qa
Id, data-test, CSS, aur text ka order kyun hai?
---
Stable id element ki apni pehchaan hai aur wrapper se nahi tootti, isliye `By.id("login-button")` pehle aata hai. Id missing ya random ho to `By.cssSelector("[data-test=login]")` aata hai, kyunki team ne woh attribute test ke liye rakha hota hai. Chhota CSS in dono ko seedha likhta hai. Text aakhri hai, kyunki copy badalti hai aur do buttons par same word ho sakta hai.
:::

:::qa
Absolute XPath ek naye div par kyun toot jaata hai?
---
`By.xpath("/html/body/div[1]/div[2]/button")` root se har child ka index likhta hai. Beech mein ek div insert ho to uske baad ka har index ek slot khisak jaata hai. Button wahi rehta hai, lekin xpath purane slot par chala jaata hai. Review mein `/html` dikhe to `By.id` ya data-test wala `cssSelector` maango.
:::

:::qa
Random id par By.id kyun kaafi nahi?
---
`By.id` tab mazboot hai jab naam kal bhi wahi ho. Build jo har load par naya id banaye, woh stable id nahi hai. Test agle run mein purana naam dhoondhti rahegi aur element missing lagega. Us case mein `By.cssSelector("[data-test=login]")` lo, ya koi aur attribute jo team ne jaan boojh kar rakha ho.
:::
