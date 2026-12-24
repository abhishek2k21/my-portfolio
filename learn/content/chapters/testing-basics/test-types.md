---
title: "Test Types"
slug: test-types
section: testing-basics
description: "Test type woh sawal hai jo aap poochte ho. Functional rule poochta hai, smoke jaan, sanity ek fix, regression purane rules."
tags: ["functional", "smoke", "sanity", "regression"]
code: none
template: concept
---

## Why it matters

Jahan test level yeh batata hai ki check kitna bada hissa cover kar raha hai, wahin test type yeh batata hai ki aap kaun sa sawal pooch rahe ho. Login page khul raha hai ya nahi, ek bug fix tika ya nahi, aur purana fee rule abhi bhi sahi hai ya nahi—yeh teen bilkul alag sawal hain, aur inhe ek case mein milane par fail hone pe pata nahi chalta ki build tooti hai ya purana rule. Interviews mein smoke, sanity, aur regression ka farq poochha jaata hai, kyunki asli job mein suite ka naam hi batata hai ki aap build ki jaan check kar rahe ho, ek fix, ya purane rules.

## Definition

Test type woh sawal hai jo aapka test poochta hai, chahe uska scope kuch bhi ho. **Functional** testing poochti hai ki likha hua rule sahi kaam kar raha hai ya nahi, **smoke** testing poochti hai ki build zinda aur test karne layak hai ya nahi, **sanity** testing poochti hai ki ek specific fix kaam kar raha hai ya nahi, aur **regression** testing poochti hai ki change ke baad purane rules ab bhi tikte hain ya nahi.

Chhota example: login page load hona smoke hai, purana fee rule ab bhi `110` dena regression hai, aur ek bug fix ke baad usi toote hue case ko dubara chalana sanity hai.

## How it works

### Sawal, chaudai nahi

Test type isliye alag concept hai kyunki ek hi scope ke do checks bilkul alag sawal pooch sakte hain. Dono system level pe ho sakte hain, par ek poochta hai ki login page khula ya nahi (`smoke`) aur doosra poochta hai ki purana fee rule ab bhi sahi hai ya nahi (`regression`). Dono ko ek hi suite naam doge to kisi ko yeh nahi pata chalega ki run chhota hai ya lamba.

**Functional** in sab ke neeche base sawal hai: kya likha hua rule hold karta hai? Fee `1` se `100` ke beech honi chahiye, yeh ek functional sawal hai aur yeh unit se lekar system tak kisi bhi level pe ho sakta hai—bas usme speed, colour, ya load jaise sawal mat milao taaki fail hone pe wajah seedhi rahe.

### Smoke, sanity, regression

**Smoke** testing check karti hai ki nayi build aage testing ke layak hai ya nahi—jaise login page khulna (`smoke:login-opens`). Yahan aap har fee rule nahi chalate; agar login ka darwaza hi nahi khul raha to aage ke cases chalane ka koi fayda nahi. Smoke fail hone ka matlab yeh nahi ki poora product har rule pe toota hai, balki yeh ki main entry band hai isliye aage ka run roko.

**Sanity** testing tab chalti hai jab ek chhota fix aaya ho aur poori regression list ka wait karna lamba ho (`sanity:one-fix`). Aap wahi purana toota hua case usi data ke saath dubara chalate ho—naye random inputs mat laao warna doosra rule chhu jayega—aur dhyan rakho ki green sanity sirf us ek fix ki tasalli deti hai, poore product ki nahi. Sanity hamesha smoke ke baad rakho, kyunki login band ho to fix verify hi nahi ho sakta.

**Regression** testing change ke baad purane behaviour ki hifazat karti hai (`regression:old-fee-rule`). Aap naya feature nahi, balki yeh check kar rahe ho ki purane fee totals ab bhi sahi aa rahe hain. Agar regression test red ho jaaye to sirf green karne ke liye expected result mat badlo—expected tabhi badalta hai jab requirement change note mein naya result likha ho.

| | Smoke | Sanity | Regression |
| --- | --- | --- | --- |
| Kya hai | Build zinda hai ya nahi | Ek fix tikta hai ya nahi | Purane rules ab bhi tikte hain ya nahi |
| Syntax | `smoke:login-opens` | `sanity:one-fix` | `regression:old-fee-rule` |
| Kab use karo | Nayi build pe, gehre cases se pehle | Ek chhote fix ke turant baad | Jab change purane behaviour ko chhu sake |
| Speed ya memory | Chhota set, jaldi rukta hai | Ek case, gehra, chhota | Purani list, lambi chal sakti hai |
| Common pitfall | Ise poora functional suite samajhna | Green ko poore product ki suraksha bolna | Red hatane ke liye expected badal dena |

Jaan ka sawal ho to smoke chuno. Ek fix ka sawal ho to sanity chuno. Purane rule ka sawal ho to regression chuno. Teeno ek case mein mat gholo, kyunki fail ka matlab alag hai.

## Example

Pehla table smoke aur regression ko alag karta hai: pehla puchta hai ki login page khula ya nahi, aur doosra puchta hai ki purana fee rule ab bhi tikta hai ya nahi.

| Case ID | Test Type | Question Asked | Check | Expected Result |
| :--- | :--- | :--- | :--- | :--- |
| TT-01 | `Smoke` | Kya build zinda hai? | Login page URL kholo | Login form bina error ke load ho |
| TT-02 | `Regression` | Kya purana fee rule tikta hai? | `100` fee pe purana discount rule chalao | Purana total rule ke mutabiq sahi aaye |

Pehli row `Smoke` hai, kyunki sawal yeh hai ki login page khula. Doosri row `Regression` hai, kyunki sawal yeh hai ki purana fee rule ab bhi tikta hai. Yeh ek hi case nahi hai. Login band ho to smoke fail hoga, aur purana fee rule alag sawal rehta hai.

Doosra table `Sanity` ka ek case dikhata hai, jo sirf ek bug fix ko check karta hai.

| Case ID | Test Type | Target | Check | Expected Result |
| :--- | :--- | :--- | :--- | :--- |
| TT-03 | `Sanity` | Ek fee bug fix | Wahi broken fee case dobara chalao | Fixed total sahi dikhe |

`TT-03` sanity isliye hai kyunki sawal ek bug fix ka hai, poori purani list ka nahi. Yeh case yeh nahi kehta ki baaki saare rules safe hain; woh sirf is ek fix ki tasalli deta hai.

Khud try karo. Login page nahi khulta, aur ek fee fix bhi aaya hai. Pehle smoke chalaoge ya sanity, aur kyun?

:::answer
Pehle smoke. Login page khule bina fix ko judge nahi kar sakte. Sanity uske baad aati hai, sirf us ek fix pe. Regression purane fee rule ke liye alag case hai. Teenon ko ek run mein gholne se fail ka matlab chhup jaata hai.
:::

## Common mistakes

- Smoke aur sanity ko ek shabd samajh lena, jabki ek jaan poochta hai aur doosra ek fix.
- Smoke green ko yeh claim banana ki har fee rule theek hai.
- Sanity green ko poore product ki suraksha bol dena.
- Regression ka expected sirf isliye badal dena kyunki case red hai.
- Functional rule aur time ya load ko ek hi case mein rakh dena.

## Summary

- **Sawal.** Test type yeh hai ki aap kya poochte ho, chaudai nahi.
- **Functional.** Rule tikta hai ya nahi, yeh base sawal hai.
- **Smoke.** Build zinda hai ya nahi, jaise login page khule.
- **Sanity aur regression.** Sanity ek fix hai. Regression purane rules hain.
- **Non-functional.** Speed, load, aur security alag questions hain, par unhe functional rules ke saath mat gholo.

Agla chapter Boundary Value Analysis hai. Wahan aap range ke edge pe `0`, `1`, `100`, aur `101` dekhenge.

## Practice

1. Login page khulta hai, par aapne purana fee rule nahi chalaya. Smoke pass kis baat ko prove karta hai, aur kis baat ko nahi?

:::answer
Smoke yeh prove karta hai ki build ka darwaza khula hai. Woh purana fee rule prove nahi karta. Purana rule regression ka sawal hai. Dono ko ek pass mat samajhna. Suite ka naam alag rakho taaki time aur sawal dono dikhen.
:::

2. Ek fee bug fix hua hai. Poori purani list ka time nahi hai. Kaun sa type chalaoge, aur expected kab badlega?

:::answer
Sanity chalaoge, usi case pe jo toota tha. Expected tab badlega jab change note naya result likhe. Red hatane ke liye expected mat badlo. Green sanity sirf is fix ki baat karti hai, poore product ki nahi.
:::

## Interview Q&A

:::qa
Test type aur test level mein farq kya hai?
---
Level chaudai hai: unit, integration, system, ya acceptance. Type sawal hai: functional, smoke, sanity, ya regression. Ek hi width pe do types baith sakte hain, jaise system smoke aur system regression. Dono shabd ek case pe alag kaam karte hain. Unhe ek naam mat do.
:::

:::qa
Smoke kya prove karta hai?
---
Smoke yeh prove karta hai ki build zinda hai. Is lesson mein login page khulta hai. Yeh har fee rule ka suite nahi hai. Login na khule to aage ke cases rok do. Fail ka matlab darwaza band hai, yeh nahi ki har rule toota hai.
:::

:::qa
Sanity aur regression alag kyun hain?
---
Sanity ek fix ko dubara chalti hai jab poori list ka wait lamba ho. Regression poochta hai ki purane rules is change ke baad bhi tikte hain. Sanity green poore product ko safe nahi kehti. Regression ka expected tab badalta hai jab change note naya result likhe, sirf green ke liye nahi.
:::

:::qa
Functional case mein time kyun nahi milate?
---
Functional poochta hai ki rule tikta hai ya nahi. Time aur load doosra sawal hain. Ek case mein dono hon to red color yeh nahi batata ki rule toota ya der hui. Fee ka range rule functional hai. Use alag case mein rakho.
:::
