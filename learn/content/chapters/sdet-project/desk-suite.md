---
title: "The Desk Suite"
slug: desk-suite
section: sdet-project
description: "Desk suite ek chhoti suite hai: ek UI check aur ek API check ek main mein, phir gate dono words padhta hai. Browser aur server start nahi hote."
tags: ["sdet", "suite", "gate"]
code: java
template: concept
---

## Why it matters

Alag-alag pages pe aapne stage, workflow, report, aur gate padhe, aur dikhaane ke liye ek chhoti jagah chahiye jahan woh ideas ek main mein milen. Bina is suite ke aap har idea ko alag file ki tarah bolte ho, aur interviewer poochta hai ki check aur gate kaise judte hain. Asli job mein aap ek chhoti suite dikhate ho: ek UI check, ek API check, aur ek gate jo dono words padhe. Aap company ki pipeline invent nahi karte. Is build mein browser aur server start nahi hote.

## Definition

Yeh project ek chhoti suite hai jo aap dikha sakte ho. Ek UI check aur ek API check ek main mein chalte hain, phir gate dono words padhta hai. Browser nahi khulta aur server start nahi hota. Wahi main hai jise ek CI stage bulayegi. English mein is suite ko Desk suite kehte hain.

Chhota example: LoginPage ka action signed-in name `Meera` deta hai, isliye line `ui pass` hai. ApiCheck status 200 aur name `Meera` dekhta hai, isliye line `api pass` hai. Dono words `pass` hon to gate `gate pass` kehta hai. API word `fail` ho to `gate block`.

## How it works

### Folder pages

Folder `pages` screen ka action rakhta hai. Class `LoginPage` ka method `open` signed-in name lautata hai. Is build mein woh name `Meera` hai, fixed string. Koi window nahi khulti. Action ka kaam yahi hai: UI check ko ek naam dena, taaki test page ke buttons na jaane. Aap baad mein real driver lagaoge to yahi method window khol sakta hai. Is page pe woh driver hai hi nahi. Driver woh library hai jo browser kholti hai. Abhi method sirf string `Meera` deta hai. Naam Meera isliye hai taaki UI check aur API check ek hi insaan ki baat karen. Do alag naam hon to aap yeh nahi jaante ki dono checks ek login ki baat kar rahe hain.

### Folder tests

Folder `tests` woh main rakhta hai jo dono checks chalata hai. `UiAndApi` pehle `LoginPage` se naam leta hai. Naam `Meera` ho to woh `ui pass` print karta hai. Phir `ApiCheck` status aur name dekhta hai. Status 200 hai aur name `Meera` hai, dono fixed. Dono milen to line `api pass` hai. Koi HTTP call nahi hai. Server start nahi hota. Status ek int hai jo aapne likha, network se aaya number nahi. Yeh stand-in isliye hai kyunki build ko sirf JDK chahiye. Asli API check baad mein request bhej sakta hai. Yahan aap shape dikhate ho: UI word aur API word, ek main se.

### Folder ci, aur pichhle course ki files

Folder `ci` woh text rakhta hai jo suite ko bulata hai. Pichhle course mein Jenkins ka example text tha: `stage('test')` ke andar `sh 'java DeskSuite'`. Actions ki YAML ka naam `tests` tha, aur step wahi suite tha. Dono example text the. Jenkins nahi chal raha tha, aur koi runner start nahi hua tha. Desk suite mein wahi idea hai. Stage ya job isi main ko bulayegi jo aap machine pe khud chala sakte ho. Is page pe woh call do programs mein bati hai taaki checks aur gate alag dikhen. `UiAndApi` checks hain. `DeskGate` gate hai. Yeh kisi company ki pipeline nahi hai. Aap un files ko apni repo ka example kehte ho, kisi team ke live server ka log nahi.

### Gate dono words padhta hai

`DeskGate` fixed strings padhta hai. UI word `pass` ho aur API word `pass` ho to line `gate pass` hai. API word `fail` ho to line `gate block` hai, chahe UI pass ho. Wajah wahi quality gate wali hai: ek hissa pass ho aur doosra fail, to suite pass nahi. Not-run yahan print nahi hota, kyunki dono programs ke words likhe hue hain. Network nahi khulti. Gate server se status nahi maangta. Woh wahi words padhta hai jo checks ne diye.

Agar aap baad mein real driver jodoge, to aap ek browser window khulte dekho ge, phir band. Is build mein woh window nahi hai. Dono programs milakar sirf chaar lines print karte hain: `ui pass`, `api pass`, `gate pass`, aur `gate block`.

| | UI check | API check |
| --- | --- | --- |
| Kya hai | LoginPage ka action | Status aur name |
| Syntax | `ui pass` | `api pass` |
| Kab use karo | Signed-in name Meera ho | Status 200 aur name Meera ho |
| Speed ya memory | Is build mein koi window nahi | Is build mein koi network nahi |
| Common pitfall | Driver ke bina window ka claim | 200 ko live server ka status kehna |

Dono checks ek main mein rakho, kyunki gate ko dono words ek saath chahiye. Ek ke bina suite adhoori hai.

Yeh kisi company ki pipeline nahi hai. Jenkins aur Actions yahan start nahi hote. Numbers aur names lesson values hain.

## Example

Pehla program UI aur API dono check karta hai. Do lines kya hongi?

```java UiAndApi.java run
public class UiAndApi {
    public static void main(String[] args) {
        // UI action and API check use fixed values, no browser and no server
        String signedIn = new LoginPage().open();
        if (signedIn.equals("Meera")) {
            System.out.println("ui pass");
        } else {
            System.out.println("ui fail");
        }
        if (new ApiCheck().ok()) {
            System.out.println("api pass");
        } else {
            System.out.println("api fail");
        }
    }
}

class LoginPage {
    String open() {
        return "Meera";
    }
}

class ApiCheck {
    boolean ok() {
        int status = 200;
        String name = "Meera";
        return status == 200 && name.equals("Meera");
    }
}
```

**Expected output**

```output
ui pass
api pass
```

`open` `Meera` deta hai, isliye pehli line `ui pass` hai. Status 200 hai aur name `Meera` hai, isliye doosri line `api pass` hai. Browser nahi khula. Server start nahi hua. Dono values fixed hain.

Doosra program gate hai. Pehli line kya hogi, aur doosri, jab API word fail ho?

```java DeskGate.java run
public class DeskGate {
    public static void main(String[] args) {
        // both pass opens the gate; a failed api word blocks it
        String uiPass = "pass";
        String apiPass = "pass";
        String apiFail = "fail";
        if (uiPass.equals("pass") && apiPass.equals("pass")) {
            System.out.println("gate pass");
        } else {
            System.out.println("gate block");
        }
        if (uiPass.equals("pass") && apiFail.equals("pass")) {
            System.out.println("gate pass");
        } else {
            System.out.println("gate block");
        }
    }
}
```

**Expected output**

```output
gate pass
gate block
```

Pehli line `gate pass` hai kyunki dono words `pass` hain. Doosri `gate block` hai kyunki API word `fail` hai. UI pass us fail ko chhupa nahi sakta. Koi network nahi khuli. Is build ki chaar lines yahi hain, pichhle program ki do lines ke saath.

Khud try karo. `LoginPage.open` agar `Rahul` de to pehli line kya hogi?

:::answer
`Rahul` `Meera` nahi hai, isliye line `ui fail` hogi. API check ab bhi name Meera aur status 200 dekhta hai, isliye `api pass` reh sakta hai. Gate dono words padhega. UI fail ho to dono pass nahi rehte, isliye gate block hoga. Browser phir bhi nahi khulega.
:::

## Common mistakes

- `ui pass` ko khuli hui browser window keh dena. Is build mein window nahi hai.
- Status 200 ko live server ka jawab keh dena. Woh fixed int hai.
- Sirf UI pass hone pe gate pass likh dena. API fail pe `gate block` hai.
- Jenkins stage ko kisi company ki live pipeline keh dena. Woh pichhle course ka example text hai.
- Chaar lines ke alawa koi output claim karna. Yahi is build ka print hai.

## Summary

- **Suite.** Ek UI check aur ek API check ek main mein chalte hain. Browser aur server start nahi hote.
- **Pages.** `LoginPage` signed-in name Meera deta hai. Real driver baad mein window khol sakta hai, phir band.
- **Tests.** Status 200 aur name Meera pe line `api pass` hai. Koi network nahi hai.
- **CI text.** Pichhla Jenkins stage aur Actions job isi main ko bulaenge. Dono example the, company pipeline nahi.
- **Gate.** Dono words pass hon to `gate pass`. API word fail ho to `gate block`.

Yeh SDET track ka ant hai.

## Practice

1. `UiAndApi` ki do lines kya hain, aur browser kyun nahi khulta?

:::answer
Lines `ui pass` aur `api pass` hain. LoginPage Meera deta hai, aur ApiCheck status 200 aur name Meera dekhta hai. Dono fixed values hain. Browser tab khulega jab aap baad mein real driver jodoge, aur phir window band hogi. Is build mein woh driver hai hi nahi.
:::

2. API word `fail` ho aur UI word `pass` ho to gate kya print karta hai?

:::answer
Line `gate block` hai. Gate tabhi `gate pass` kehta hai jab dono words pass hon. Ek fail poori suite ko rokta hai, quality gate wale rule ki tarah. Strings fixed hain. Koi network nahi khulti, aur yeh kisi company ki pipeline nahi hai.
:::

## Interview Q&A

:::qa
Desk suite kya dikhati hai?
---
Ek chhoti suite: LoginPage signed-in Meera deta hai, ApiCheck status 200 aur name Meera dekhta hai, aur gate dono words padhta hai. Output ui pass aur api pass hai, phir gate pass aur, API fail pe, gate block. Browser aur server start nahi hote. Wahi main hai jise CI stage bulayegi. Yeh kisi company ki pipeline nahi hai.
:::

:::qa
Folders pages, tests, aur ci ka kaam kya hai?
---
pages screen ka action rakhta hai, is build mein bina window ke. tests woh main hai jo UI check aur API check ek saath chalata hai. ci woh stage aur workflow text rakhta hai jo pichhle course mein example the. Jenkins nahi chal raha tha aur runner start nahi hua tha. Teeno folders ek suite dikhane ke liye hain, live server ke liye nahi.
:::

:::qa
Real driver jodne pe aap kya dekhoge?
---
Driver woh library hai jo browser kholti hai. Is build mein woh hai hi nahi, isliye program sirf lines print karta hai. Baad mein driver jodoge to ek browser window khulegi, phir band hogi. Abhi chaar lines hain: ui pass, api pass, gate pass, aur gate block. Usse zyada output is build mein nahi hai.
:::

:::qa
Gate API fail pe block kyun karta hai jab UI pass ho?
---
Quality gate chune hue checks padhta hai. Ek check pass ho aur doosra fail, to suite pass nahi. DeskGate fixed strings se yahi dikhata hai: dono pass hon to gate pass, API word fail ho to gate block. Network nahi khulti. Yeh company pipeline ka log nahi hai. Yeh track yahin khatam hota hai.
:::
