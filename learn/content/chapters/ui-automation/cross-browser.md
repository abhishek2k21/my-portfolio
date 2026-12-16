---
title: "Cross-Browser Checks"
slug: cross-browser
section: ui-automation
description: "Cross-browser check wahi case ek se zyada browser par chalata hai aur naam likhta hai. Layout gap woh farak hai jo dikhe."
tags: ["browser", "webkit", "layout"]
code: java
template: concept
---

## Why it matters

Ek browser par pass ho jaaye to baaki engines ka result andaza reh jaata hai, aur andaza layout nahi hai. Interviewer poochta hai ki naam kyun likha jaata hai aur webkit fail ko aankh se kaise pehchane. Asli job mein wahi login case chrome, firefox, aur webkit par alag line maangta hai. Is chapter mein koi browser start nahi hota. Yeh lesson rows hain, lab run nahi, aur koi command output nahi hai.

## Definition

Cross-browser check woh case hai jo ek se zyada browser par chalta hai aur har browser ka naam likh kar rakhta hai. English mein isi check ko cross-browser check kehte hain. Layout gap woh farak hai jo aap dekh sakte ho. Yeh andaza nahi hai.

Chhota example teen lesson rows hain: `chrome pass`, `firefox pass`, `webkit pass`. Doosri matrix mein webkit `webkit fail` hai, kyunki button ka text kata hua hai. Koi browser start nahi hota.

## How it works

### Naam record hota hai

Ek hi case teen naam par chalana isliye hai taaki fail ka pata engine se jude. Sirf `pass` likh doge to baad mein yeh nahi pata chalega ki firefox tha ya webkit. Pehla program fixed order mein teen lines deta hai. `chrome pass`, phir `firefox pass`, phir `webkit pass`. Order source ke array ka order hai. Random order report ko flaky jaisa dikha dega, jabki case wahi hai. Is chapter mein koi browser start nahi hota. Yeh lesson rows hain, lab run nahi. Koi engine launch nahi hua. Koi command output nahi hai. Print program ka fixed result hai.

Naam isliye zaroori hai kyunki bug ki jagah naam ke bina guess ban jaati hai. Chrome par button poora dikhe aur webkit par aakhri letters kate hon to aap webkit likhte ho. Bina naam ke aap sirf yeh keh sakte ho ki kabhi kata hai. Woh baat reproduce nahi hoti. Row mein naam aur result dono hain.

### Layout gap dikhta hai

Layout gap woh farak hai jo aankh se dikhe. Is lesson mein webkit par button ka text clipped hai. Aakhri letters kat gaye hain. Doosra program isliye `webkit fail` print karta hai. Chrome aur firefox `pass` rehte hain, kyunki un rows par text poora hai. Yeh andaza nahi hai ki webkit hamesha alag hota hai. Yeh ek lesson row hai jisme kata hua text likha hai. Agar aapne text nahi dekha to fail mat likho. Guess ko gap mat kaho.

Clipped ka matlab box chhota hai aur words bahar kat rahe hain. Product ka click phir bhi ho sakta hai. Check yahan text ke dikhne ki hai, click ki nahi. User poora word `Login` na padh sake to layout fail hai, chahe id sahi ho. Locator theek ho aur phir bhi gap ho sakta hai. Dono alag bugs hain. Is matrix mein locator nahi badla. Sirf webkit ki row badli.

### Yeh lab run nahi hai

Teen naam dekh kar yeh mat samajhna ki is machine par chrome, firefox, aur webkit khule. Koi process start nahi hui. Rows source mein likhi hain taaki output har run par same rahe. Asli lab mein har naam ka session alag hota. Setup wala chapter session batata hai. Yahan session nahi banta. Aap seekhte ho ki result ke saath naam likhna hai, aur gap tabhi fail hai jab woh dikhe.

Ek browser par pehle case stable karo. Phir wahi case doosre naam par likho. Teen engines ek saath tab chalao jab ek par flow hilna band ho chuka ho. Warna flake ko browser ka naam mil jaata hai. Pichhla chapter flake tha. Yahan naam layout ke liye hai, timing ke liye nahi. Fixed matrix isliye hai taaki print na hile.

### Andaza aur dekha hua farak

Andaza yeh hai: webkit alag hai, isliye shayad fail hoga. Dekha hua farak yeh hai: button ke aakhri letters kate hain, isliye yeh row fail hai. Pehla program andaza nahi karta. Woh teen pass likhta hai kyunki lesson ki pehli matrix mein koi kata text nahi hai. Doosra program sirf us row ko fail karta hai jahan clip likha hai. Baaki do pass rehte hain. Ek gap poori matrix ko fail nahi banata.

Report mein naam, result, aur gap ka chhota shabd likho. `webkit fail` naam aur result hai. Prose mein clip hai. Program clip ka pixel nahi naapta, kyunki koi browser start nahi hota. Lesson row itna kehti hai ki text kata hai. Pixel baad ka kaam hai, jab aap sachchi screen dekho.

| | Naam ke saath row | Ek browser aur andaza |
| --- | --- | --- |
| Kya hai | Har engine ka naam aur pass ya fail | Ek result, baaki ke liye guess |
| Syntax | `chrome pass` jaisi line | Sirf `pass` |
| Kab use karo | Jab wahi case kai browsers par ho | Jab abhi ek hi engine stable ho |
| Speed ya memory | Teen lesson rows, koi process nahi | Ek row sasti hai aur baaki ko prove nahi karti |
| Common pitfall | Naam ke bina fail ko engine se jodna | Webkit ko bina dekhe fail bol dena |

Naam wali row chuno. Layout gap tab fail hai jab text kata dikhe. Andaza row nahi hai.

## Example

Pehla program teen lesson rows pass karta hai. Order se pehle guess karo.

```java MatrixPass.java run
public class MatrixPass {
    public static void main(String[] args) {
        // lesson rows: the same case passes on three browsers
        String[] names = {"chrome", "firefox", "webkit"};
        for (String name : names) {
            System.out.println(name + " pass");
        }
    }
}
```

**Expected output**

```output
chrome pass
firefox pass
webkit pass
```

Array ka order hi print ka order hai. Teenon `pass` hain kyunki is matrix mein koi clip nahi hai. Koi browser start nahi hua. Yeh lab run nahi hai. Yeh command output nahi hai.

Doosra program webkit par kata hua text rakhta hai. Webkit ki line se pehle guess karo.

```java WebkitClip.java run
public class WebkitClip {
    public static void main(String[] args) {
        // webkit clips the button text, so that lesson row fails
        String[] names = {"chrome", "firefox", "webkit"};
        for (String name : names) {
            if (name.equals("webkit")) {
                System.out.println("webkit fail");
            } else {
                System.out.println(name + " pass");
            }
        }
    }
}
```

**Expected output**

```output
chrome pass
firefox pass
webkit fail
```

Chrome aur firefox pass rehte hain. Webkit `webkit fail` hai kyunki button ka text clipped hai. Yeh dekha hua lesson gap hai, andaza nahi. Koi browser start nahi hota. Yeh lab run nahi hai.

Khud try karo. Clip firefox par ho aur webkit par text poora ho. Doosri aur teesri line kya hongi?

:::answer
Doosri line `firefox fail` hogi aur teesri `webkit pass`. Fail us naam par hai jahan text kata dikhe. Webkit isliye fail nahi hota ki uska naam webkit hai. Gap dekha hua farak hai.
:::

## Common mistakes

- Sirf `pass` likhna aur browser ka naam chhod dena.
- Webkit ko bina dekhe fail bol dena, kyunki suna hai ki woh alag hota hai.
- In lesson rows ko lab run samajh lena. Koi browser start nahi hota.
- Layout gap aur flake ko ek bug bana dena. Clip dikhta hai. Flake timing hai.
- Ek webkit fail se chrome aur firefox ki rows ko bhi fail kar dena.

## Summary

- **Naam.** Cross-browser check wahi case ek se zyada browser par chalata hai aur naam likhta hai.
- **Teen pass.** Pehli matrix `chrome pass`, `firefox pass`, `webkit pass` hai.
- **Clip.** Button ka text webkit par kata ho to line `webkit fail` hai.
- **Andaza nahi.** Layout gap woh farak hai jo dikhe. Suni hui baat gap nahi hai.
- **Lesson rows.** Yeh lab run nahi hai. Koi browser start nahi hota aur koi engine launch nahi hota.

Agla chapter Test Reporting hai. Wahan line check ka naam, pass ya fail, aur dekhne ki jagah likhti hai.

## Practice

1. Teen browsers par case pass hai. Print ki teen lines kya hain, aur yeh lab kyun nahi hai?

:::answer
`chrome pass`, `firefox pass`, aur `webkit pass`. Order fixed hai. Koi browser start nahi hota. Rows source mein likhi hain, isliye yeh lesson matrix hai, lab run nahi. Naam isliye hai taaki result engine se juda rahe.
:::

2. Webkit par button ka text kata hai. Chrome aur firefox par poora hai. Kaun si line fail hai?

:::answer
`webkit fail`. Baaki do `pass` rehti hain. Clip dikhta hai, isliye yeh layout gap hai. Webkit ka naam akela fail ki wajah nahi. Ek gap poori matrix ko fail nahi banata.
:::

## Interview Q&A

:::qa
Cross-browser check kya hai?
---
Cross-browser check wahi case ek se zyada browser par chalata hai aur har result ke saath browser ka naam likhta hai. Is lesson mein naam chrome, firefox, aur webkit hain. Sirf pass likhoge to baad mein engine ka pata nahi chalega. Yeh chapter lesson rows print karta hai. Koi browser start nahi hota.
:::

:::qa
Layout gap kya hai?
---
Layout gap woh farak hai jo aap dekh sakte ho, andaza nahi. Is lesson mein webkit par button ka text clipped hai, aakhri letters kate hain, isliye line webkit fail hai. Chrome aur firefox pass rehte hain. Locator theek ho aur phir bhi text kat sakta hai. Dono alag bugs hain.
:::

:::qa
Yeh rows lab run kyun nahi hain?
---
Koi chrome, firefox, ya webkit process start nahi hoti. Naam aur result source mein likhe hain taaki print har run par same rahe. Asli lab mein har naam ka alag session hota. Yahan aap yeh seekhte ho ki result ke saath naam likhna hai. Yeh command output nahi hai.
:::

:::qa
Webkit ko bina dekhe fail kyun nahi bolte?
---
Naam akela gap nahi hai. Fail tab hai jab button ka text kata dikhe, ya koi aur farak aankh se dikhe. Pehli matrix mein webkit pass hai kyunki wahan clip nahi hai. Andaza report ko galat engine par bhej deta hai. Dekho, phir naam ke saath likho.
:::
