---
title: "Test Types"
slug: test-types
section: testing-basics
description: "Test type woh sawal hai jo aap poochte ho. Functional rule poochta hai, smoke jaan, sanity ek fix, regression purane rules."
tags: ["functional", "smoke", "sanity", "regression"]
code: java
template: concept
---

## Why it matters

Chaudai yeh batati hai kitna hissa check ho raha hai. Type yeh batati hai aap kaun sa sawal pooch rahe ho. Login page khulna, ek fix tikna, aur purana fee rule tikna teen alag sawal hain. Ek hi case mein teen sawal ghol doge to fail yeh nahi batayega ki build mari hai ya purana rule toota hai. Interviewer smoke, sanity, aur regression ko alag define karwata hai. Asli job mein suite ka naam isi se banta hai ki aap jaan check kar rahe ho, ek fix, ya purane rules.

## Definition

Test type woh sawal hai jo aap poochte ho, yeh nahi ki check kitna chauda hai. English mein ise test type kehte hain. Functional poochta hai ki rule tikta hai ya nahi. Smoke poochta hai ki build zinda hai ya nahi. Sanity poochta hai ki ek fix tikta hai ya nahi. Regression poochta hai ki purane rules ab bhi tikte hain ya nahi.

Chhota example: login page khulta hai, yeh smoke hai. Purana fee rule ab bhi `110` deta hai, yeh regression hai. Ek bug fix ke baad wahi tootne wala case, yeh sanity hai. Width pichhle chapter ki baat thi. Yahan sawal badalta hai.

## How it works

### Sawal, chaudai nahi

Type isliye alag shabd hai kyunki do checks ek hi width pe alag sawal pooch sakte hain. Dono system ho sakte hain. Ek poochta hai login page khula ya nahi. Doosra poochta hai purana fee rule ab bhi wahi hai ya nahi. Pehla smoke hai. Doosra regression hai. Dono ko ek suite ka naam doge to log time nahi samajhenge. Smoke chhota hota hai aur jaldi rukta hai. Regression purane rules ki list hai aur lambi chal sakti hai. Naam se pata chalta hai aaj kaun sa sawal hai.

Functional in teeno se alag base sawal hai. Woh poochta hai ki likha hua rule hold karta hai ya nahi. Fee `1` se `100` ke beech honi chahiye, yeh functional sawal hai. Speed, rang, ya load us case mein mat milao. Ek case ek sawal rakhta hai taaki red color ka matlab seedha ho. Functional kisi bhi width pe baith sakta hai. Unit pe fee method ka rule functional ho sakta hai. System pe checkout ka wahi rule bhi functional ho sakta hai. Width badli, sawal ki tarah nahi badli. Is chapter ka table functional ko teesra column nahi banata. Table un teen types ka hai jinhe fresher ek doosre mein ghol deta hai.

### Smoke, sanity, regression

Smoke poochta hai ki build test karne layak hai ya nahi. Lesson mein login page khulta hai. Itna kaafi hai. Aap yahan har fee rule nahi chalate. Login na khule to aage badhna bekaar hai, kyunki gehre cases usi darwaze ke peeche hain. Smoke fail ka matlab poora product har rule pe toota hai, yeh nahi. Matlab main path ka darwaza band hai. Aage ke cases rok do aur bolo kaun sa step nahi khula. `smoke:login-opens` wahi chhota sawal hai.

Sanity tab chalti hai jab ek fix aaya ho aur poori purani list ka wait lamba ho. Aap wahi case dubara chalate ho jo toota tha. Ek fix, ek sawal. Green sanity yeh claim nahi karti ki poora product safe hai. Claim itna hai ki yeh fix is build pe tikta hai. Random naya data mat le aao. Naya data doosra rule chhu sakta hai aur fix wala case chhoot sakta hai. Smoke ke baad sanity rakho. Login band ho to aap fix ko judge nahi kar sakte.

Regression poochta hai ki jo pehle theek tha woh is change ke baad bhi theek hai. Lesson ka purana fee rule wahi sawal hai. Aap naya feature prove nahi kar rahe. Aap purane result ki hifazat kar rahe ho. Expected result tab badalta hai jab change note naya result likhe. Sirf isliye nahi badalta kyunki case red ho gaya aur aap green chahte ho. Note na ho to fail ko fail rehne do. Dono builds ka naam report mein rakho, taaki pata chale yeh pehle pass hota tha.

| | Smoke | Sanity | Regression |
| --- | --- | --- | --- |
| Kya hai | Build zinda hai ya nahi | Ek fix tikta hai ya nahi | Purane rules ab bhi tikte hain ya nahi |
| Syntax | `smoke:login-opens` | `sanity:one-fix` | `regression:old-fee-rule` |
| Kab use karo | Nayi build pe, gehre cases se pehle | Ek chhote fix ke turant baad | Jab change purane behaviour ko chhu sake |
| Speed ya memory | Chhota set, jaldi rukta hai | Ek case, gehra, chhota | Purani list, lambi chal sakti hai |
| Common pitfall | Ise poora functional suite samajhna | Green ko poore product ki suraksha bolna | Red hatane ke liye expected badal dena |

Jaan ka sawal ho to smoke chuno. Ek fix ka sawal ho to sanity chuno. Purane rule ka sawal ho to regression chuno. Teeno ek case mein mat gholo, kyunki fail ka matlab alag hai.

Neeche ke programs lesson model hain. Yeh test tool nahi hain. Yeh sawal ka label print karte hain. Koi login page yahan khud nahi khulta.

## Example

Pehla model do sawal print karta hai: login page khula, aur purana fee rule ab bhi tikta hai. Dono labels guess karo.

```java SmokeRegress.java run
public class SmokeRegress {
    public static void main(String[] args) {
        // lesson model: smoke asks if login opens, regression asks if the old fee rule holds
        boolean loginOpens = true;
        boolean oldFeeHolds = true;
        if (loginOpens) {
            System.out.println("smoke:login-opens");
        }
        if (oldFeeHolds) {
            System.out.println("regression:old-fee-rule");
        }
    }
}
```

Pehli line smoke hai ya regression? Guess karke output padho.

```output
smoke:login-opens
regression:old-fee-rule
```

Pehli line `smoke:login-opens` hai, kyunki sawal yeh hai ki login page khula. Doosri line `regression:old-fee-rule` hai, kyunki sawal yeh hai ki purana fee rule ab bhi tikta hai. Dono true hain, isliye dono lines aati hain. Yeh ek hi case nahi hai. Login band ho to pehli line nahi aati, aur purana fee rule alag sawal rehta hai.

Doosra model ek fix ka sawal print karta hai. Label guess karo.

```java SanityFix.java run
public class SanityFix {
    public static void main(String[] args) {
        // lesson model: sanity asks if one bug fix holds
        boolean oneFixHolds = true;
        if (oneFixHolds) {
            System.out.println("sanity:one-fix");
        }
    }
}
```

Ek fix tikta hai. Kaun sa type print hoga?

```output
sanity:one-fix
```

`sanity:one-fix` isliye hai kyunki sawal ek bug fix ka hai, poori purani list ka nahi. `oneFixHolds` false ho to yeh line print nahi hoti. Model yeh nahi kehta ki baaki rules safe hain. Woh sirf is ek fix ko naam deta hai.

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
- **Model.** Yeh programs labels print karte hain. Yeh test tool nahi hain.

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
