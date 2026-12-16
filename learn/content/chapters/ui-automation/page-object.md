---
title: "Page Object"
slug: page-object
section: ui-automation
description: "Page object ek page ke locators aur actions ek class mein rakhta hai. Test action call karta hai, locator nahi."
tags: ["page-object", "locator", "action"]
code: java
template: concept
---

## Why it matters

Locator string har test mein copy ho to button ka id badalte hi das jagah edit hoti hai. Test ko user ka kaam dikhna chahiye, html ka pata nahi. Interviewer poochta hai ki locator kahan rehta hai aur test method us string ko kyun nahi pakadta. Asli job mein login screen ka sign in ek method hai, aur cart ka total doosri class mein rehta hai. Is chapter mein koi browser start nahi hota, aur sign in Chrome nahi kholta.

## Definition

Page object woh class hai jo ek page ke locators aur us page ke actions ek jagah rakhti hai. English mein isi class ko page object kehte hain. Test action ko call karta hai. Test locator string nahi pakadta.

Chhota example login hai. `LoginPage.signIn("Meera")` `signed-in Meera` print karta hai. Doosri class `CartPage` hai. `total` `40` deta hai. Test ko `css #cart-total` pata nahi hota. Dono classes ek file mein hain, aur public class ka naam file se milta hai.

## How it works

### Ek page, ek class

Ek screen ke fields aur buttons usi class mein rehte hain. Login page naam, password, aur button rakhti hai. Is lesson mein sirf `signIn` dikhta hai, taaki idea ek method mein samajh aaye. Method ka naam user ki bhasha mein hai. `signIn` theek hai. `clickCssName` kharab hai, kyunki woh html bolta hai. Test padhte waqt aapko kaam dikhna chahiye, DOM nahi. Agar naam html hai to page object apna kaam haar gaya.

Class ke andar locator ek local string hai. `signIn` use karke dekhta hai ki string `css ` se shuru hoti hai aur naam khaali nahi hai. Phir woh `signed-in` aur naam jod kar lautata hai. Test method yeh string dekhta hi nahi. Woh sirf `LoginPage.signIn("Meera")` likhta hai. Id kal badle to aap ek class badalte ho. Das tests jinme string paste thi, das jagah badalte. Wahi bachat hai. Is chapter mein koi browser start nahi hota. `signIn` window nahi kholta. Yeh command output nahi hai. Print lesson ka fixed result hai.

### Test locator nahi pakadta

Public class ka naam file se milta hai. `LoginSign.java` mein public class `LoginSign` hai. `LoginPage` public nahi hai, isliye woh usi file mein reh sakti hai. Java ek file mein ek hi public type maanti hai. Page class ko public bana doge to doosri public class us file mein compile nahi hogi. Is lesson mein dono ek saath hain taaki aap padh sako ki string kahan hai aur test kahan hai. Test class ke `main` mein `css` shabd hai hi nahi.

Yeh split isliye hai ki change ka type alag ho. Button ka id badla to page class badli. Expected naam badla to test badla. Agar dono ek method mein hon to har chhota design change test ko bhi chhed deta hai. Reviewer ko farak dikhna chahiye. Locator ki line page class mein hai. Naam ki line test mein hai. Koi browser in lines se start nahi hota.

### Doosri page, doosri class

Cart login nahi hai. Uska total login ke method mein mat daalo. `CartPage` doosri class hai. `total` locator `css #cart-total` ko class ke andar rakhta hai aur lesson value `40` lautata hai. Test `CartPage.total()` print karta hai. Use yeh nahi pata ki field ka pata kya tha. Agar total galat ho to aap page class kholte ho. Test ko locator dhoondhne ki zaroorat nahi. `40` do prices ka hisaab nahi hai jo test kare. Page class woh number jaanti hai. Test sirf number maangta hai.

Ek class mein poora app daal doge to woh class har screen ki malik ban jaati hai. Login ka button badle to cart wale methods bhi usi file mein hilte hain. Do classes isliye hain ki do screens ka change alag rahe. Is file mein public class `CartTotal` hai. `CartPage` usi file mein hai, public nahi. Wahi rule jo login file mein tha.

### Action ke andar chhupa kaam

Asli driver par `signIn` ke andar locator, wait, aur click honge. Wait pichhla chapter hai. Yahan if kaafi hai, kyunki koi browser start nahi hota. Idea yahi hai ki woh teen cheezein test ke bahar rehain. Test `signed-in Meera` padhta hai. Woh yeh nahi padhta ki kaun sa div tha. Khali naam par method `stay` lauta sakta hai. Is program mein naam `Meera` hai, isliye woh raasta nahi chalta. Aap dekh sakte ho ki action result deta hai, locator nahi.

Page class ko chhota rakho. Ek method ek kaam kare. `signIn` sign in kare. Total alag method hai, alag page par. Agar ek method locator bhi print kare aur total bhi nikale to test phir se html dekhne lagta hai. Method ka return user ki bhasha mein ho. `signed-in Meera` padh kar pata chalta hai kaun andar aaya. `css #name` padh kar pata nahi chalta.

| | Page class | Locator test mein |
| --- | --- | --- |
| Kya hai | Ek page ke locators aur actions | Har test mein paste ki hui string |
| Syntax | `LoginPage.signIn("Meera")` | Test ke andar `css #name` |
| Kab use karo | Jab ek se zyada test us page ko chhuen | Is lesson mein mat rakho |
| Speed ya memory | String ek jagah, ek edit | Wahi string har test mein, har edit mein |
| Common pitfall | Poora app ek class mein daal dena | Id badalte hi das tests tod dena |

Page class chuno. Test action call karta hai aur locator string nahi pakadta. Id ek jagah badalti hai.

## Example

Pehla program Meera ko sign in karta hai. Print se pehle guess karo.

```java LoginSign.java run
class LoginPage {
    static String signIn(String name) {
        String locator = "css #name";
        if (locator.startsWith("css ") && name.length() > 0) {
            return "signed-in " + name;
        }
        return "stay";
    }
}

public class LoginSign {
    public static void main(String[] args) {
        // the test calls signIn and does not hold the locator
        System.out.println(LoginPage.signIn("Meera"));
    }
}
```

**Expected output**

```output
signed-in Meera
```

`LoginPage` locator rakhti hai. Naam `Meera` khaali nahi hai, aur string `css ` se shuru hoti hai, isliye return `signed-in Meera` hai. `LoginSign` sirf call karti hai. Uske `main` mein locator shabd nahi hai. Koi browser start nahi hua. Yeh command output nahi hai.

Doosra program cart ka total maangta hai. Number se pehle guess karo. Test locator jaanta hai ya nahi, yeh bhi dekho.

```java CartTotal.java run
class CartPage {
    static int total() {
        String locator = "css #cart-total";
        int price = 40;
        if (locator.equals("css #cart-total")) {
            return price;
        }
        return 0;
    }
}

public class CartTotal {
    public static void main(String[] args) {
        // the test prints the total and does not know the locator
        System.out.println(CartPage.total());
    }
}
```

**Expected output**

```output
40
```

`CartPage.total` locator se match karke `40` lautata hai. `CartTotal` woh number print karta hai. Public class ke `main` mein `css` nahi hai. Doosri screen doosri class hai. Login page is file mein hai hi nahi. Koi browser start nahi hota. `40` lesson ka total hai, kisi live cart ka bill nahi.

Khud try karo. `signIn("")` kya lautayega, aur locator kahan rahega?

:::answer
`stay`. Naam ki length 0 hai, isliye `signed-in` wala return nahi chalta. Locator phir bhi `LoginPage` ke andar rehta hai. Test use tab bhi nahi pakadta. Khaali naam page class ka faisla hai, test ka nahi.
:::

## Common mistakes

- Test method ke andar `css #name` likh dena, page class ke bajaye.
- Method ka naam `clickCssName` rakhna, taaki test html padhe.
- Cart ka total `LoginPage` par rakh dena. Do screens ek class mein ulajh jaati hain.
- Dono classes ko public bana dena. Ek file mein ek hi public type chalti hai.
- `signIn` ko browser ka start samajh lena. Yeh chapter koi window nahi kholta.

## Summary

- **Ek class.** Page object ek page ke locators aur actions ek class mein rakhta hai.
- **Test ka kaam.** Test `signIn` call karta hai. Woh locator string nahi pakadta.
- **Meera.** `LoginPage.signIn("Meera")` `signed-in Meera` print karta hai.
- **Doosri page.** `CartPage.total` `40` deta hai, aur test `css #cart-total` nahi jaanta.
- **Ek public.** Public class ka naam file se milta hai. Page class usi file mein public nahi hoti.

Agla chapter A Selenium Flow hai. Wahan ek check session se lekar quit tak chalti hai.

## Practice

1. `css #name` kis class mein hai, `LoginSign` mein ya `LoginPage` mein? Test kya print karta hai?

:::answer
Locator `LoginPage` mein hai. `LoginSign` sirf `signIn("Meera")` call karti hai aur `signed-in Meera` print karti hai. Public class ke main mein woh string hai hi nahi. Id badle to edit page class mein hota hai.
:::

2. Cart ka test `40` kyun print karta hai bina locator jaane?

:::answer
`CartPage.total` locator ko class ke andar rakhta hai aur lesson value `40` lautata hai. `CartTotal` sirf woh number print karta hai. Test ko `css #cart-total` pata nahi. Total galat ho to aap page class kholte ho, test nahi.
:::

## Interview Q&A

:::qa
Page object kya hai?
---
Page object ek class hai jo ek page ke locators aur us page ke actions rakhti hai. Test action ko call karta hai, jaise signIn. Test locator string nahi pakadta. Id badle to ek class badalti hai, har test nahi. Method ka naam user ke kaam jaisa hota hai, html jaisa nahi.
:::

:::qa
Test locator kyun nahi pakadta?
---
Locator page class ke andar rehta hai taaki design ka change ek jagah ho. Test expected result rakhta hai, jaise signed-in Meera ya total 40. Agar string test mein ho to id badalte hi har copy todni padti hai. Reviewer ko bhi dikhna chahiye ki locator ki line aur result ki line alag hain.
:::

:::qa
Login aur cart alag classes kyun hain?
---
Woh do screens hain. Cart ka total login ke method mein daal doge to ek class poore app ki malik ban jaati hai. Login ka button badle to cart ke methods bhi usi file mein hilte hain. Alag class ka matlab alag change hai. Is lesson mein har page class apni file ki public test class ke saath hai.
:::

:::qa
Public class ka naam file se kyun milta hai?
---
Java ek source file mein ek hi public type rakhti hai, aur uska naam file ke naam jaisa hona chahiye. Page class public nahi hai, isliye woh usi file mein reh sakti hai. Dono ko public bana doge to file compile nahi hogi. Is chapter mein koi browser start nahi hota. Classes sirf lesson ka result deti hain.
:::
