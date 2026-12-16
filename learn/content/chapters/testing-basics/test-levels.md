---
title: "Test Levels"
slug: test-levels
section: testing-basics
description: "Test level check ki chaudai hai. Unit ek method hai, integration do parts hain, system poora product hai, acceptance user ka kaam hai."
tags: ["unit", "integration", "system", "acceptance"]
code: java
template: concept
---

## Why it matters

Ek galat fee kai jagah dikh sakti hai, aur har jagah ka check alag hota hai. Method ka rule, do parts ka contract, poori screen, aur user ka promised kaam ek hi sawal nahi hain. Width galat ho to fail ka ghar chhup jaata hai. Interviewer char levels ka naam aur unka size poochta hai. Asli job mein aap pehle woh level chalate ho jo rule ko dekh sake, poori screen baad mein.

## Definition

Test level yeh batata hai ki check kitna chauda hai. English mein ise test level kehte hain. Unit ek method hai. Integration do parts ko saath dekhta hai. System poora product hai. Acceptance user ka kaam hai, woh job jispe user ne haan maangi thi.

Chhota example: fee method ka rule unit hai. Wahi method jab tax method ko call kare, to width integration ho jaati hai. Checkout screen system hai. User jo fee pay karke promised total dekhe, woh acceptance hai. Char naam char chaudai hain, char tools nahi.

## How it works

### Chaudai ka matlab

Width isliye matter karti hai kyunki fail ka ghar usi se pata chalta hai. Unit pe fail ka matlab ek method ne galat number diya. Integration pe fail ka matlab do parts ka contract toota, chahe har method akela theek dikhe. System pe fail ka matlab user ko screen pe galat cheez dikhi. Acceptance pe fail ka matlab woh kaam nahi dikha jispe baat hui thi. Ek hi case mein char sawal thons doge to expected result dhundla ho jayega. Fail yeh nahi batayega ki method toota, contract toota, screen tooti, ya promise toota.

Sasti baat yeh nahi hai ki hamesha sabse chhota level jeetega. Baat yeh hai ki rule jahan rehta hai, check wahan shuru hota hai. Fee ka multiply ek method mein hai to unit usse dekh sakta hai. Aap pehle checkout screen chalaoge to dheeme run ke baad pata chalega ki multiply hi galat tha. Ulta order time khaata hai aur bug report mein galat layer likh deta hai. Evidence jahan khatam ho, claim wahi khatam hota hai. Screen dekhi hai to method ko galat mat kaho jab tak method chala na ho.

### Unit aur integration

Unit ek method ko akela rakhta hai taaki bahar ki duniya result na hilaye. Fee method ko amount do, total lo. Use network, aaj ki date, ya checkout screen nahi chahiye. Isliye yeh check tez hota hai. Class ka size level nahi hai. Ek class jo database padhe, woh unit nahi rahi. Sawal yeh hai ki fail mein kitne parts shamil hain. Ek calculation hai to unit. Do methods ek doosre ko call karte hain to integration.

Integration ka hero contract hai. Lesson mein fee method tax method ko call karti hai. Amount `100` pe tax `10` hai, total `110`. Unit fee ko akela check kar sakta hai aur tax ki jagah ek fixed `10` rakh sakta hai. Woh unit pass reh sakta hai jab asli tax method `10` ki jagah kuch aur de. Integration woh miss pakadta hai, kyunki call sach mein hoti hai. Isliye doosra model tab `integration` print karta hai jab `fee(100)` ka total `110` ho. Browser yahan nahi aata. Teesra part, jaise payment screen, is check mein nahi aata. Teesra part jodoge to fail ka ghar phir chhup jayega.

### System aur acceptance

System poora product hai, user ki aankh se. Lesson mein woh checkout screen hai. Aap yeh nahi prove kar rahe ki tax method ne `10` diya. Aap yeh dekh rahe ho ki judi hui screen wahi total dikhati hai. Isliye system dheema hota hai. Har naya rule yahan likhoge to suite lambi ho jayegi aur ek fail kai parts pe shaq daalega. Ek screen pe ek goal rakho. Fee ka total aur login ka door alag checks hain.

Acceptance user ka kaam hai. Rule yeh hai ki user woh total dekhe jispe usse baat hui thi. Screen pe `110` dikhna system ka sawal ho sakta hai. Acceptance ka sawal yeh hai ki `110` wahi number hai jo promise hua tha. System pass hone ke baad bhi acceptance alag reh sakti hai, kyunki screen apne aap se match kar sakti hai aur promise se nahi. Acceptance ka output haan ya naa hai, method ka code nahi. Naa ko layer ka guess mat banao jab tak neeche ka level chala na ho.

| | Unit | Integration | System | Acceptance |
| --- | --- | --- | --- | --- |
| Kya hai | Ek method ki chaudai | Do parts saath | Poora product | User ka promised kaam |
| Syntax | `unit:fee-method` | `integration` jab fee tax ko call kare | `system:checkout-screen` | User job pe haan ya naa |
| Kab use karo | Rule ek method mein ho | Do parts ka contract ho | Poori screen dikhe | Promise screen pe dikhe |
| Speed ya memory | Ek method, tez run | Do parts, beech ka time | Poora product, dheema | Ek faisla, bahut kam baar |
| Common pitfall | Poori class ko unit bol dena | Browser jod dena | Method ka bug yahin dhundhna | System pass ko user ki haan samajhna |

Rule ek method mein ho to unit chuno, kyunki fail ek jagah rukta hai. Contract do parts ka ho to integration chuno. Poori screen ho to system. User ke promise pe haan chahiye to acceptance.

Neeche ke programs lesson model hain. Yeh test tool nahi hain. Yeh width ka label print karte hain. Koi screen yahan khud nahi chalti.

## Example

Pehla model ek method aur ek screen ko alag width deta hai. Dono lines guess karo.

```java FeeWidth.java run
public class FeeWidth {
    public static void main(String[] args) {
        // lesson model: unit is one fee method, system is the whole checkout screen
        System.out.println("unit:fee-method");
        System.out.println("system:checkout-screen");
    }
}
```

Fee method unit hai ya system? Guess karke output padho.

```output
unit:fee-method
system:checkout-screen
```

Pehli line `unit:fee-method` hai, kyunki check ek method jitna chauda hai. Doosri line `system:checkout-screen` hai, kyunki checkout screen poora product dikhati hai. Dono ek hi case nahi hain. Method ka total galat ho to pehli width pehle chalti hai. Screen ka total galat ho, aur method theek ho, to doosri width ka kaam hai.

Doosra model tab integration print karta hai jab fee method tax method ko call kare. Total guess karo, phir label.

```java FeeCallsTax.java run
public class FeeCallsTax {
    static int tax(int amount) {
        return amount / 10;
    }

    static int fee(int amount) {
        return amount + tax(amount);
    }

    public static void main(String[] args) {
        // lesson model: integration is the fee method calling the tax method
        int total = fee(100);
        if (total == 110) {
            System.out.println("integration");
        }
    }
}
```

`fee(100)` tax ko call karti hai. Kaun sa shabd print hoga?

```output
integration
```

`tax(100)` `10` deta hai. `fee` usse `100` mein jodti hai, total `110` hai. Tabhi model `integration` print karta hai. Yeh do parts ka contract hai. Agar tax method `10` na de, yeh line print nahi hogi. Unit wala model yeh call karta hi nahi, isliye woh miss uske paas se nikal jaati hai.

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
- **Model.** Yeh programs labels print karte hain. Yeh test tool nahi hain.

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
