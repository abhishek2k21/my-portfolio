---
title: "A Selenium Flow"
slug: selenium-flow
section: ui-automation
description: "Ek Selenium check session, open, find, act, assert, aur quit hai. Text Login ho to pass, Register ho to fail."
tags: ["selenium", "flow", "assert"]
code: java
template: concept
---

## Why it matters

Sirf click kar dena yeh nahi batata ki button Login tha ya Register. Assert ke bina galat screen bhi pass dikh sakti hai. Interviewer chhe steps poochta hai aur yeh bhi ki quit fail par bhi kyun aata hai. Asli job mein login button ka text Login hona chahiye, aur Register us check ko fail karta hai. Is chapter mein koi browser start nahi hota, aur text source mein likha hota hai.

## Definition

Ek Selenium check chhe steps ka silyara hai: session, open, find, act, assert, aur quit. English mein isi order ko Selenium flow kehte hain. Session baat banata hai. Open URL laata hai. Find element dhoondhta hai. Act click ya type karta hai. Assert result padhta hai. Quit session band karta hai.

Chhota example login button hai. Text `Login` ho to steps ke baad print `pass` hai. Text `Register` ho to print `fail` hai. Dono programs wahi chhe naam pehle likhte hain. Koi browser start nahi hota.

## How it works

### Chhe steps ek order mein

Session pehle hai kyunki find ko ek jagah chahiye. Open uske baad hai kyunki bina URL ke page hai hi nahi. Find locator lagata hai. Locator pehle chapter ki string hai. Act us element par kaam karta hai, jaise click. Assert padhta hai ki jo dikha woh expected tha ya nahi. Quit aakhri step hai taaki process reh na jaaye. Is chapter mein koi browser start nahi hota. Steps ke naam print hote hain. Chrome khulta nahi. Koi command output nahi hai. Text ek fixed string hai, screen se pada hua shabd nahi.

Order ulat doge to kaam chalta hi nahi. Assert se pehle act nahi hua to padhne ko naya result nahi milta. Find se pehle open nahi hua to element kahan se aayega. Quit ko beech mein rakh doge to baaki steps band session par chalenge. Isliye dono programs hamesha wahi chhe lines pehle likhte hain. Saatvi line result hai. Woh step ka naam nahi hai. Woh pass ya fail hai.

### Assert click se alag hai

Act sirf yeh kehta hai ki click hua. Click Register button par bhi ho sakta hai. Check ka sawal yeh hai ki button ka text `Login` hai ya nahi. Assert wahi sawal hai. Pehle program mein text `Login` hai, isliye `equals` sach hai aur print `pass` hai. Doosre program mein text `Register` hai. `equals` jhooth hai aur print `fail` hai. Click dono mein ho chuka maan lo. Farq assert ka hai. Bina assert ke dono programs pass dikhte, kyunki dono ne act kar liya. Wahi galat green hai.

Text compare `equals` se hota hai. Letters milne chahiye. `login` chhota aur `Login` bada alag hain. Is lesson mein expected word `Login` hai, capital L ke saath. Register usse match nahi karta, isliye fail seedha hai. Yahan koi browser text nahi padhta. Aap string source mein dete ho taaki output har run par same rahe.

### Quit fail par bhi

Fail ka matlab session ki zaroorat khatam ho gayi, yeh nahi ki process band ho gaya. Quit dono results ke baad aana chahiye. Is print mein quit chhe steps ke andar hai, aur pass ya fail uske baad ki line hai. Padhte waqt aap pehle poora flow dekhte ho, phir result. Asli run mein quit assert ke baad aata hai, aur fail par bhi aata hai. Lesson wahi baat dikhati hai. Quit ko sirf pass wali line par mat rakho. Register wale program mein bhi quit print hota hai, phir fail.

Session setup wale chapter ka hi session hai. Yahan nayi driver line nahi hai. Flow un steps ko ek check mein jodta hai. Page object pichhla chapter hai. Wahan `signIn` in steps ko andar chhupa sakta hai. Test phir bhi assert ka result padhega. Is file mein steps khule hain taaki order dikhe.

### Pass aur fail alag bugs hain

`pass` ka matlab text `Login` tha. `fail` ka matlab text `Register` tha. Dono ko ek hi ticket mat banao. Register wala fail product ka galat button ho sakta hai, ya galat expected word. Pehle actual text dekho. Yahan actual source mein likha hai, isliye wajah saaf hai. Asli screen par actual woh hota hai jo element par likha hai. Is lesson mein woh string `Register` hai. Locator galat ho to find hi fail hota. Yahan find step print hota hai, par alag error nahi, kyunki text mil gaya. Assert ne use Login se match nahi kiya.

Agar aap fail par quit chhod do to agla check Register wali screen dekh sakta hai aur apna pass chura sakta hai. Isliye flow ka aakhri step hamesha quit hai, result se pehle band karna. Print mein result aakhri line hai taaki aap use turant dekho. Band karne ka naam usse upar hai.

| | Poora flow | Sirf click |
| --- | --- | --- |
| Kya hai | Session se quit tak, beech mein assert | Act, bina result ke |
| Syntax | Chhe naam, phir pass ya fail | Ek click line |
| Kab use karo | Jab button ka text check ho | Is lesson mein kaafi nahi |
| Speed ya memory | Quit process chhodta hai | Session khula reh sakta hai |
| Common pitfall | Quit sirf pass par rakhna | Register par bhi green dikh jaana |

Poora flow chuno. Assert text `Login` maangta hai, aur quit fail par bhi chalta hai. Sirf click galat button ko bhi pass bana deta hai.

## Example

Pehla program button ka text Login rakhta hai. Aakhri line se pehle guess karo.

```java LoginPass.java run
public class LoginPass {
    public static void main(String[] args) {
        // button text is Login, so the check passes after the six steps
        String[] steps = {"session", "open", "find", "act", "assert", "quit"};
        for (String step : steps) {
            System.out.println(step);
        }
        String text = "Login";
        if (text.equals("Login")) {
            System.out.println("pass");
        } else {
            System.out.println("fail");
        }
    }
}
```

**Expected output**

```output
session
open
find
act
assert
quit
pass
```

Loop chhe naam usi order mein likhta hai. Text `Login` expected se milta hai, isliye aakhri line `pass` hai. Koi browser start nahi hua. Text source ki string hai. Yeh command output nahi hai.

Doosra program wahi steps chalata hai, par text Register hai. Aakhri line se pehle guess karo.

```java RegisterFail.java run
public class RegisterFail {
    public static void main(String[] args) {
        // button text is Register, so the login check fails
        String[] steps = {"session", "open", "find", "act", "assert", "quit"};
        for (String step : steps) {
            System.out.println(step);
        }
        String text = "Register";
        if (text.equals("Login")) {
            System.out.println("pass");
        } else {
            System.out.println("fail");
        }
    }
}
```

**Expected output**

```output
session
open
find
act
assert
quit
fail
```

Steps pehle program jaise hi hain, quit samet. `Register` `Login` se match nahi karta, isliye `fail` hai. Act ho chuka hai. Assert ne use rok diya. Koi browser start nahi hota. Dono files ka farak sirf text ki string hai.

Khud try karo. Text `login` ho, chhote L se. Aakhri line kya hogi?

:::answer
`fail`. `equals` letters aur case dono dekhta hai. `login` aur `Login` alag hain. Steps phir bhi chhe honge, quit samet. Case ka farak bhi assert ka fail hai, click ka pass nahi.
:::

## Common mistakes

- Click ko hi pass maan lena, bina text `Login` se milaye.
- Quit ko sirf pass wali line par rakhna, Register wale run mein chhod dena.
- Steps ka order badal dena, jaise find se pehle act.
- `login` aur `Login` ko same maan lena.
- Sochna ki is chapter ne Chrome khola. Text source mein hai, screen par nahi.

## Summary

- **Chhe steps.** Ek check session, open, find, act, assert, aur quit hai.
- **Assert.** Woh text padhta hai. Sirf click Register ko bhi pass bana sakta hai.
- **Login.** Text `Login` ho to chhe lines ke baad `pass` aata hai.
- **Register.** Text `Register` ho to wahi steps chalte hain aur aakhri line `fail` hoti hai.
- **Quit.** Band karna fail par bhi hota hai, taaki agla check purani screen na dekhe.

Agla chapter A Playwright Flow hai. Wahan action se pehle wait khud lagti hai.

## Practice

1. Button ka text `Login` hai. Print ki aakhri do lines kya hain, aur unse pehle kaun sa step aata hai?

:::answer
Aakhri do lines `quit` aur `pass` hain. Quit se pehle assert aata hai. Pass isliye hai kyunki text `Login` se milta hai. Quit result se pehle ka step hai, taaki session band dikhe.
:::

2. Text `Register` ho aur koi assert na ho. Flow kyun fail maangta hai?

:::answer
Act Register par bhi ho jaata hai, isliye sirf click green dikhayega. Assert `Login` maangta hai aur `Register` match nahi karta, isliye line `fail` hai. Quit phir bhi print hota hai. Galat button ko pass mat kehna.
:::

## Interview Q&A

:::qa
Ek Selenium check ke steps kya hain?
---
Steps session, open, find, act, assert, aur quit hain. Session baat banata hai, open URL laata hai, find element dhoondhta hai, act kaam karta hai, assert result padhta hai, aur quit session band karta hai. Order ulat ho to baad ka step ke paas page ya element nahi hota. Is chapter mein yeh naam print hote hain. Koi browser start nahi hota.
:::

:::qa
Assert click se alag kyun hai?
---
Click sirf yeh kehta hai ki action hua. Woh Register button par bhi ho sakta hai. Assert poochta hai ki text Login hai ya nahi. Login par pass aata hai aur Register par fail. Bina assert ke dono click pass dikhte. Wahi galat green hai.
:::

:::qa
Quit fail par bhi kyun chalta hai?
---
Fail session ko band nahi karta. Process khada reh sakta hai aur agla check Register wali screen padh sakta hai. Isliye quit dono results ka hissa hai. Is print mein quit chhe naam mein hai aur pass ya fail uske baad aata hai. Asli run mein band karna assert ke baad hota hai, fail par bhi.
:::

:::qa
Yeh flow browser kyun nahi kholta?
---
Button ka text source mein likha hai, taaki output har run par same rahe. Classpath par Selenium ka jar nahi hai, isliye koi driver import nahi hota. Program steps aur pass ya fail print karta hai. Yeh command output nahi hai. Aap apni machine par asli session chalaoge. Yeh build nahi.
:::
