---
title: "Test Levels"
slug: test-levels
section: testing-basics
description: "Test level check ki chaudai hai. Unit ek method hai, integration do parts hain, system poora product hai, acceptance user ka kaam hai."
tags: ["unit", "integration", "system", "acceptance"]
code: none
template: concept
---

## Why it matters

Ek galat fee kai jagah dikh sakti hai, aur har layer pe check karne ka tareeka alag hota hai. Ek method ka formula, do modules ka contract, poori checkout screen, aur user se kiya gaya wada—yeh chaar alag sawal hain, aur galat scope chunne se asli bug ki jagah chhup jaati hai. Interviews mein chaaron levels aur unka scope poochha jaata hai, kyunki asli job mein aap pehle sabse chhota level chalate ho jo rule pakad sake, aur poori screen baad mein.

## Definition

Test level batata hai ki aapka check kitna bada scope cover kar raha hai: **Unit** ek akela method check karta hai, **Integration** do ya zyada parts ka milkar kaam karna dekhta hai, **System** poore product ko end-to-end check karta hai, aur **Acceptance** user ke promised kaam ko verify karta hai.

Chhota example: `fee()` method ke andar ka formula unit level hai, `fee()` ka `tax()` ko call karna integration hai, checkout screen system hai, aur user ko promised total dikhna acceptance hai. Yeh chaar naam chaar scopes hain, chaar alag tools nahi.

## How it works

### Chaudai ka matlab

Scope isliye zaroori hai kyunki fail hote hi yeh batata hai ki bug kahan baitha hai. Unit fail ka matlab ek method ne galat number diya; integration fail ka matlab do parts ka contract toota chahe dono akele sahi lag rahe hon; system fail ka matlab judi hui screen pe galat output aaya; aur acceptance fail ka matlab user ka promised kaam poora nahi hua. Agar aap chaaron sawal ek hi test case mein daal doge, to fail hone par pata hi nahi chalega ki method toota, contract toota, screen tooti, ya promise toota.

Hamesha us chhote level se shuru karo jahan rule rehta hai. Agar fee ka calculation ek method mein galat hai to unit test use turant pakad lega, jabki seedhe checkout screen chalane mein zyada time lagega aur aakhir mein wahi math bug niklega. Bas dhyan rakho ki jahan tak aapka check gaya wahi tak claim karo—agar sirf screen pe fail dekha hai to bina method run kiye method ko galat mat bolo.

### Unit aur integration

Unit testing ek method ko bilkul alag rakh kar check karti hai taaki bahar ki koi cheez result na hilaye. `fee()` method ko amount do aur total lo—ise network, aaj ki date, ya checkout screen nahi chahiye, isliye yeh bahut tez chalti hai. Level class ke size se nahi, balki is baat se tay hota hai ki failure mein kitne parts shamil ho sakte hain—jo class database padhe woh unit nahi rahi.

Integration ka focus do parts ke beech ke contract pe hota hai. Yahan `fee()` `tax()` ko call karti hai: `100` amount pe tax `10` aur total `110` aata hai. Unit test `tax()` ko fixed `10` maan kar pass ho sakta hai chahe asli `tax()` method toot chuka ho, par integration asli call chala kar contract ki galti pakad leta hai—aur isme browser ya payment screen jaisa teesra part nahi laate taaki fail ki jagah saaf rahe.

### System aur acceptance

System testing poore product ko waise dekhti hai jaise ek user dekhta hai—jaise poori checkout screen. Yahan aap yeh nahi prove kar rahe ki `tax()` ne `10` diya, balki yeh dekh rahe ho ki poori judi hui screen sahi total dikha rahi hai. Kyunki system tests poore stack pe chalte hain, yeh dheeme hote hain, isliye har screen check ko ek goal tak rakho (fee total aur login alag-alag).

Acceptance testing poochti hai ki kya product ne user ka promised kaam poora kiya. Screen pe `110` dikhna system check pass kar sakta hai, par agar user ko `100` ka promise tha to acceptance fail hogi. Isliye system pass hone ke baad bhi acceptance alag se check hoti hai, aur bina neeche ka level chalaye sirf acceptance fail se code layer ka andaza nahi lagana chahiye.

| | Unit | Integration | System | Acceptance |
| --- | --- | --- | --- | --- |
| Kya hai | Ek method ki chaudai | Do parts saath | Poora product | User ka promised kaam |
| Syntax | `unit:fee-method` | `integration` jab fee tax ko call kare | `system:checkout-screen` | User job pe haan ya naa |
| Kab use karo | Rule ek method mein ho | Do parts ka contract ho | Poori screen dikhe | Promise screen pe dikhe |
| Speed ya memory | Ek method, tez run | Do parts, beech ka time | Poora product, dheema | Ek faisla, bahut kam baar |
| Common pitfall | Poori class ko unit bol dena | Browser jod dena | Method ka bug yahin dhundhna | System pass ko user ki haan samajhna |

Rule ek method mein ho to unit chuno, kyunki fail ek jagah rukta hai. Contract do parts ka ho to integration chuno. Poori screen ho to system. User ke promise pe haan chahiye to acceptance.

## Example

Pehla table ek method aur ek screen ko alag width deta hai taaki unit aur system ka farq saaf dikhe.

| Case ID | Level | Scope / Width | Target | Expected Result |
| :--- | :--- | :--- | :--- | :--- |
| TL-U1 | `Unit` | Ek akela method | `fee` calculation logic | `100` input pe base fee rule match kare |
| TL-S1 | `System` | Poora product flow | Checkout screen UI + backend | Screen pe final total sahi dikhe |

Pehli row `Unit` hai, kyunki check ek method jitna chauda hai. Doosri row `System` hai, kyunki checkout screen poora product dikhati hai. Dono ek hi case nahi hain. Method ka total galat ho to pehli width pehle chalti hai. Screen ka total galat ho, aur method theek ho, to doosri width ka kaam hai.

Doosra table `Integration` level dikhata hai, jahan fee calculation tax rule ko call karke `100 + 10 = 110` banata hai.

| Case ID | Level | Parts Connected | Input | Expected Contract Result |
| :--- | :--- | :--- | :--- | :--- |
| TL-I1 | `Integration` | `fee` logic + `tax` logic (`10%`) | `amount = 100` | `tax = 10`, total `110` pass ho |

`tax(100)` `10` deta hai. `fee` usse `100` mein jodti hai, total `110` hai. Yeh do parts ka contract hai. Agar tax rule `10` na de, yeh integration case fail ho jayega. Unit wala check yeh call karta hi nahi, isliye woh miss uske paas se nikal jaati hai.

Khud try karo. Checkout screen `110` dikhati hai, par user se `100` ki baat hui thi. Kaun sa level yeh promise pakadta hai, aur unit kyun nahi?

:::answer
Acceptance yeh pakadti hai, kyunki user ka promised kaam `100` tha aur screen `110` dikha rahi hai. Unit fee method ko akela dekhti hai. Woh promise ka record nahi rakhti. System yeh dekh sakti hai ki screen `110` dikhati hai. Promise se match acceptance ka sawal hai.
:::

## Common mistakes

- Har class ko unit keh dena, chahe woh doosre part ko call karti ho.
- Integration check mein browser aur login jod dena.
- System pass ko acceptance ki haan samajh lena.
- Fee ka rule method mein ho aur pehle poori checkout screen chalana.
- Ek case mein unit aur system dono ke expected result ghol dena.

## Summary

- **Width.** Test level batata hai ki check kitna chauda hai.
- **Unit.** Ek method, jaise fee method, bahar ki duniya ke bina.
- **Integration.** Do parts saath, jaise fee method tax method ko call kare.
- **System aur acceptance.** System poora product hai. Acceptance user ka promised kaam hai.
- **Level choice.** Pehle chhoti width (`Unit`) chalao, phir jode hue parts (`Integration`) aur poori screen (`System`).

Agla chapter Test Types hai. Wahan sawal yeh hoga ki aap kya pooch rahe ho, chaudai nahi.

## Practice

1. Fee ka multiply ek method mein hai aur total galat hai. Pehle kaun sa level chalaoge, aur kyun?

:::answer
Pehle unit, kyunki rule ek method mein rehta hai. Fail ka ghar usi method tak rehta hai. Checkout screen tab chalegi jab unit pass ho aur user phir bhi galat total dekhe. Pehle screen chalane se pata late chalta hai ki multiply hi galat tha.
:::

2. Fee method akela theek hai, par tax method ko call karte hi total bigadta hai. Yeh kaun si width hai?

:::answer
Yeh integration hai. Do parts ka contract toota hai. Unit tax ko call karta hi nahi, isliye woh miss uske paas se nikal jaati hai. System poori screen hai, aur yahan teesri screen ki zaroorat nahi. Call hi woh width hai.
:::

## Interview Q&A

:::qa
Test level kya hota hai?
---
Test level check ki chaudai hai. Unit ek method hai. Integration do parts ko saath dekhta hai. System poora product hai. Acceptance user ka woh kaam hai jispe promise hua tha. Char naam char tools nahi hain. Ek case mein ek width rakho, taaki fail ka ghar dikhe.
:::

:::qa
Unit aur integration mein farq kya hai?
---
Unit ek method ko akela check karta hai. Fee method ko amount do aur total lo. Integration tab hai jab fee method tax method ko call kare. Unit pass reh sakta hai jab tax ki jagah fixed number rakha ho. Integration asli call pe contract tod ko pakadta hai.
:::

:::qa
System aur acceptance alag kyun hain?
---
System poori checkout screen dekhta hai. Acceptance poochta hai ki user ko woh total dikha jispe baat hui thi. Screen apne aap se match kar sakti hai aur promise se nahi. Isliye system pass hone ke baad bhi acceptance ka haan alag sawal hai.
:::

:::qa
Width galat chunne se kya hota hai?
---
Fail ka ghar chhup jaata hai. Method ka bug poori screen pe dhundhoge to run dheema hoga aur report galat layer likhegi. Do parts ke bug ko unit bol doge to call hui hi nahi. Evidence jahan rukta hai, claim wahi rukta hai.
:::
