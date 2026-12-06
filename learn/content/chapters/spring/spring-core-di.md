---
title: "IoC aur Dependency Injection"
slug: spring-core-di
section: spring
description: "IoC aur DI ko order 12 aur amount 100 se samjho, kyunki container helper deta hai aur class khud new nahi karti."
tags: [ioc, dependency-injection, container]
---

## Introduction

IoC aur Dependency Injection woh rule hai jo backend interview mein zor se bolna chahiye. Inversion of Control, short mein IoC, ka matlab hai ki aapki class helper ko new nahi karti. Dependency Injection, short mein DI, ka matlab hai ki woh helper bahar se pass hota hai. Ek tasveer jo madad karti hai: restaurant order 12 khud plate karta hai, rider ko platform deta hai, restaurant rider ko hire nahi karta. Padhte waqt order 12 aur amount 100 kagaz pe rakho, kyunki chhote number rule ko dikha dete hain. Aakhir mein yeh do number bina guess ke trace hone chahiye.

Is chapter mein char stops hain: Container new ka malik hai, Pass karne ke do tarike, Interface aur fake, Startup pe fail. Har stop order 12 aur amount 100 use karta hai, isliye kahani concrete rehti hai. Jo edge notes mein rehni chahiye woh yeh hai: agar helper ka naam missing hai to app start hote hi fail honi chahiye, amount 100 ke beech mein nahi. Sahi jawab happy path aur us edge dono ko naam deta hai. Edge chhodo ge to jawab yaad kiya hua lagega, samjha hua nahi.

## 1. Container new ka malik hai

:::company
name: Swiggy
url: https://www.swiggy.com/
hi: Swiggy ke ek seekhne wale scene mein a system like Swiggy could pass a tax helper into billing from outside. Yeh Swiggy ka private number nahi hai, kyunki andar ka design humein pata nahi, aur IoC aur Dependency Injection sirf padhai ka example hai.
en: In a public learning example, a system like Swiggy could pass a tax helper into billing from outside. This is not a private number and not an internal design from Swiggy.
:::

:::steps
title: Container new ka malik hai
subtitle: Jaise Swiggy order 12 ke helper container banaye dikhaye
nodes: Class | Container | Object
captions: your code | calls new | ready object
pill: ok | focus
step: 1. Class | Order 12 aur amount 100 is node Class pe rakho. IoC ka matlab hai ki framework, woh library jo app ko start karti hai, new call karti hai, aur aapki class ko taiyar object milta hai. | focus: 0
step: 2. Container | Ab Container pe jao aur sample chalao. Order 12 se pehle container billing object aur tax helper bana chuka hota hai, isliye amount 100 request ke andar new nahi hota. | focus: 1
step: 3. Object | Akhiri node Object pe boundary check karo. Agar aapka code helper pe new karta rehta hai, to container control mein nahi hai aur test helper ko badal nahi sakta. | focus: 2
:::

Rule ko ek baar chala kar seekho. IoC woh shift hai jisme new keyword aapki method se nikal kar container ke paas chala jata hai, aur DI woh tarika hai jis se bana hua helper andar aata hai. Execution chhoti hai: order 12, amount 100. Order 12 ke liye container pehle billing object banata hai, phir tax helper, aur tab amount 100 use hota hai. Uske baad Container new ka malik hai woh cheez hai jo aapne ki, sirf yaad ki hui heading nahi.

Failure mode feature ka hissa hai. Agar business method ke andar phir bhi new likha hai, to test us helper ko fake se badal nahi sakta. Agar sirf green case bolo ge to reviewer poochega ki missing, empty, zero, late, ya repeat pe Container new ka malik hai kya karta hai. Wahi break bolo jo abhi padha, vague promise nahi.

### 1.1 Inversion of Control

:::steps
title: Inversion of Control
subtitle: Jaise Swiggy aur Inversion of Control
nodes: Class | Container | Object
captions: your code | calls new | ready object
pill: ok | focus
step: 1. Class | Order 12 aur amount 100 is node Class pe rakho. IoC ka matlab hai ki framework, woh library jo app ko start karti hai, new call karti hai, aur aapki class ko taiyar object milta hai. | focus: 0
step: 2. Container | Ab Container pe jao aur sample chalao. Order 12 se pehle container billing object aur tax helper bana chuka hota hai, isliye amount 100 request ke andar new nahi hota. | focus: 1
step: 3. Object | Akhiri node Object pe boundary check karo. Agar aapka code helper pe new karta rehta hai, to container control mein nahi hai aur test helper ko badal nahi sakta. | focus: 2
:::

Inversion of Control ka matlab yeh hai. IoC ka matlab hai ki framework, woh library jo app ko start karti hai, new call karti hai, aur aapki class ko taiyar object milta hai. Numbers chhote rakho, kyunki bade number dimagh mein ghum jaate hain. Order id 12 hai aur amount 100 hai. Order 12 se pehle container billing object aur tax helper bana chuka hota hai, isliye amount 100 request ke andar new nahi hota. Is dry run ko ek baar likhna chahiye, phir definition dobara bolni chahiye.

Boundary alag se bolo, kyunki happy path aadha jawab hota hai. Agar aapka code helper pe new karta rehta hai, to container control mein nahi hai aur test helper ko badal nahi sakta. Order 12 amount 100 wala success case aur yeh fail case ek hi saans mein chahiye. Sirf green path se Inversion of Control poora nahi hota.

### 1.2 Dependency injection

:::steps
title: Dependency injection
subtitle: Jaise Swiggy aur Dependency injection
nodes: Billing | Helper | Total
captions: needs tax | passed in | 105
pill: ok | focus
step: 1. Billing | Order 12 aur amount 100 is node Billing pe rakho. DI ka matlab hai ki zaroori object parameter ki tarah aata hai, isliye class apni zaroorat likhti hai, use khud nahi banati. | focus: 0
step: 2. Helper | Ab Helper pe jao aur sample chalao. Order 12 ki billing ko tax percent 5 milta hai, amount 100 ka tax 5 banta hai, aur total 105 return hota hai. | focus: 1
step: 3. Total | Akhiri node Total pe boundary check karo. Null helper amount 100 ke pehle use pe crash karega, jo startup failure se late hai. | focus: 2
:::

Pehle sample chalao, phir naam yaad karo. Order 12 hai aur amount 100 hai. Order 12 ki billing ko tax percent 5 milta hai, amount 100 ka tax 5 banta hai, aur total 105 return hota hai. Is walk ka naam Dependency injection hai. DI ka matlab hai ki zaroori object parameter ki tarah aata hai, isliye class apni zaroorat likhti hai, use khud nahi banati. Dono line interview mein seedha bolni chahiye, kyunki slogan akela kaafi nahi hota.

Ab sample ko jaan boojh kar todo. Null helper amount 100 ke pehle use pe crash karega, jo startup failure se late hai. Notes mein order 12 aur amount 100 success row reh sakti hai, lekin boundary batati hai code ko kya rokna hai ya kya dobara karna hai. Dependency injection ko edge ke bina chhodna nahi chahiye.

Yeh program Dependency injection ko JDK se dikhata hai. Yeh concept-model hai, kyunki framework ka jar classpath pe nahi hai. Print ek fixed line hai, isliye order 12 aur amount 100 ko haath se match kar sakte ho.

```java DiOrderTotal.java run
public class DiOrderTotal {
    public static void main(String[] args) {
        // concept-model of a container that injects a tax percent into billing
        int amount = 100;
        int taxPercent = 5;
        int tax = amount * taxPercent / 100;
        int total = amount + tax;
        System.out.println("order 12 total " + total);
    }
}
```

**Expected output**

```output
order 12 total 105
```

## 2. Pass karne ke do tarike

:::company
name: Swiggy
url: https://www.swiggy.com/
hi: Swiggy ke ek seekhne wale scene mein a system like Swiggy could pass a tax helper into billing from outside. Yeh Swiggy ka private number nahi hai, kyunki andar ka design humein pata nahi, aur IoC aur Dependency Injection sirf padhai ka example hai.
en: In a public learning example, a system like Swiggy could pass a tax helper into billing from outside. This is not a private number and not an internal design from Swiggy.
:::

:::steps
title: Pass karne ke do tarike
subtitle: Jaise Swiggy order 12 ka helper constructor se aaye dikhaye
nodes: Args | Final | Ready
captions: required | cannot change | safe to call
pill: ok | focus
step: 1. Args | Order 12 aur amount 100 is node Args pe rakho. Constructor injection helper ko constructor argument banati hai, isliye field final reh sakti hai aur object kabhi aadha nahi hota. | focus: 0
step: 2. Final | Ab Final pe jao aur sample chalao. Order 12 ke liye new Billing(tax) helper store karta hai, phir amount 100 pe 5 percent tax laga kar total 105 deta hai. | focus: 1
step: 3. Ready | Akhiri node Ready pe boundary check karo. Argument bhoolna compile error hai, jo pehli order pe null pointer se zyada clear aur pehle aata hai. | focus: 2
:::

Ek hi order ki kahani rakho. Constructor injection helper ko zaroori banati hai, setter injection ek khidki chhodti hai jisme object helper ke bina zinda rehta hai. Hisaab ya status check zor se bolo. Order 12 tabhi amount 100 accept karta hai jab tax helper pehle se set ho, nahi to total galat niklega. Amount 100 wala yeh concrete line hi Pass karne ke do tarike padhne ka matlab hai.

Page band karne se pehle break bina dekhe bolo. Private field ko reflection se set karna dependency ko constructor signature se chhupa deta hai. Phir success sample dobara bolo: order 12, amount 100, naam Pass karne ke do tarike. Agar koi ek line gayab hai to revision adhoori hai, kyunki interview mein dono chahiye.

### 2.1 Constructor injection

:::steps
title: Constructor injection
subtitle: Jaise Swiggy aur Constructor injection
nodes: Args | Final | Ready
captions: required | cannot change | safe to call
pill: ok | focus
step: 1. Args | Order 12 aur amount 100 is node Args pe rakho. Constructor injection helper ko constructor argument banati hai, isliye field final reh sakti hai aur object kabhi aadha nahi hota. | focus: 0
step: 2. Final | Ab Final pe jao aur sample chalao. Order 12 ke liye new Billing(tax) helper store karta hai, phir amount 100 pe 5 percent tax laga kar total 105 deta hai. | focus: 1
step: 3. Ready | Akhiri node Ready pe boundary check karo. Argument bhoolna compile error hai, jo pehli order pe null pointer se zyada clear aur pehle aata hai. | focus: 2
:::

Is rule ko ek bug ki tarah padho jo aap rokna chahte ho. Constructor injection helper ko constructor argument banati hai, isliye field final reh sakti hai aur object kabhi aadha nahi hota. Safe walk mein order 12 aur amount 100 hai. Order 12 ke liye new Billing(tax) helper store karta hai, phir amount 100 pe 5 percent tax laga kar total 105 deta hai. Yahi Constructor injection hai, numbers ke saath, kyunki definition akeli adhoori rehti hai.

Interview definition pe nahi, edge pe atakta hai. Argument bhoolna compile error hai, jo pehli order pe null pointer se zyada clear aur pehle aata hai. Amount 100 ko Constructor injection ka good input rakho, phir woh input dikhao jo same branch pe nahi jaana chahiye. Yahi pair asli jawab hai.

### 2.2 Setter injection

:::steps
title: Setter injection
subtitle: Jaise Swiggy aur Setter injection
nodes: Empty | Set | Use
captions: object exists | helper arrives | then bill
pill: ok | focus
step: 1. Empty | Order 12 aur amount 100 is node Empty pe rakho. Setter injection pehle object banati hai aur helper baad mein set karti hai, yeh tabhi theek hai jab helper sach mein optional ho. | focus: 0
step: 2. Set | Ab Set pe jao aur sample chalao. Pehle khaali billing banti hai, phir setTax chalta hai, aur tab order 12 amount 100 leta hai. | focus: 1
step: 3. Use | Akhiri node Use pe boundary check karo. Agar request construction aur setter ke beech aa jaye, to amount 100 null helper ke saath chala jata hai. | focus: 2
:::

Whiteboard pe left side order 12 aur amount 100 likho. Pehle khaali billing banti hai, phir setTax chalta hai, aur tab order 12 amount 100 leta hai. Right side pe naam Setter injection likho. Setter injection pehle object banati hai aur helper baad mein set karti hai, yeh tabhi theek hai jab helper sach mein optional ho. Dono side saath mein chahiye, nahi to jawab sirf ek heading hai.

Jo service sirf success path rehearse karti hai, woh bug ship karti hai. Agar request construction aur setter ke beech aa jaye, to amount 100 null helper ke saath chala jata hai. Good input ke neeche bad input likho. Good input order 12 aur amount 100 hi hai jab aap Setter injection samjha rahe ho.

## 3. Interface aur fake

:::company
name: Swiggy
url: https://www.swiggy.com/
hi: Swiggy ke ek seekhne wale scene mein a system like Swiggy could pass a tax helper into billing from outside. Yeh Swiggy ka private number nahi hai, kyunki andar ka design humein pata nahi, aur IoC aur Dependency Injection sirf padhai ka example hai.
en: In a public learning example, a system like Swiggy could pass a tax helper into billing from outside. This is not a private number and not an internal design from Swiggy.
:::

:::steps
title: Interface aur fake
subtitle: Jaise Swiggy order 12 ka tax interface ke peeche ho dikhaye
nodes: Interface | Impl | Billing
captions: method list | real body | stores the list
pill: ok | focus
step: 1. Interface | Order 12 aur amount 100 is node Interface pe rakho. Interface methods ki list hai bina body ke, aur billing ko interface type rakhna chahiye, ek concrete class nahi. | focus: 0
step: 2. Impl | Ab Impl pe jao aur sample chalao. Order 12 pe TaxCalculator.tax(100) 5 return karta hai, chahe peeche real client ho ya fake. | focus: 1
step: 3. Billing | Akhiri node Billing pe boundary check karo. Agar billing seedha HTTP class import kare, to unit test network ke bina nahi chalega. | focus: 2
:::

Pehle sample chalao, phir naam yaad karo. Order 12 hai aur amount 100 hai. Order 12 amount 100 pe TaxCalculator.tax 5 return kare, chahe peeche wala object asli ho ya fake. Is walk ka naam Interface aur fake hai. Interface pe depend karne se wahi billing class asli tax client se bhi baat karti hai aur test ke fake se bhi. Dono line interview mein seedha bolni chahiye, kyunki slogan akela kaafi nahi hota.

Ab sample ko jaan boojh kar todo. Concrete HTTP class pe depend karoge to unit test ko network chahiye padega. Notes mein order 12 aur amount 100 success row reh sakti hai, lekin boundary batati hai code ko kya rokna hai ya kya dobara karna hai. Interface aur fake ko edge ke bina chhodna nahi chahiye.

### 3.1 Interface pe likho

:::steps
title: Interface pe likho
subtitle: Jaise Swiggy aur Interface pe likho
nodes: Interface | Impl | Billing
captions: method list | real body | stores the list
pill: ok | focus
step: 1. Interface | Order 12 aur amount 100 is node Interface pe rakho. Interface methods ki list hai bina body ke, aur billing ko interface type rakhna chahiye, ek concrete class nahi. | focus: 0
step: 2. Impl | Ab Impl pe jao aur sample chalao. Order 12 pe TaxCalculator.tax(100) 5 return karta hai, chahe peeche real client ho ya fake. | focus: 1
step: 3. Billing | Akhiri node Billing pe boundary check karo. Agar billing seedha HTTP class import kare, to unit test network ke bina nahi chalega. | focus: 2
:::

Reviewer poochta hai ki Interface pe likho ek request pe kya badalta hai. Interface methods ki list hai bina body ke, aur billing ko interface type rakhna chahiye, ek concrete class nahi. Jawab sample se do, arrow wale diagram se nahi. Order 12 pe TaxCalculator.tax(100) 5 return karta hai, chahe peeche real client ho ya fake. Jab tak result saaf na ho, order 12 aur amount 100 page pe rehne chahiye.

Rule ko do baar check karo. Pehle amount 100 order 12 pe, yeh Interface pe likho ka happy path hai. Phir yeh break lagao: Agar billing seedha HTTP class import kare, to unit test network ke bina nahi chalega. Dono check boli hui answer mein hone chahiye. Naam Interface pe likho ko order 12 aur amount 100 se baandh kar rakho, kyunki revision concrete honi chahiye.

### 3.2 Test mein fake

:::steps
title: Test mein fake
subtitle: Jaise Swiggy aur Test mein fake
nodes: Fake | Test | Assert
captions: fixed 5 | no network | total 105
pill: ok | focus
step: 1. Fake | Order 12 aur amount 100 is node Fake pe rakho. Fake ek test object hai jo fixed jawab deta hai, aur injection hi test ko woh fake pass karne deta hai. | focus: 0
step: 2. Test | Ab Test pe jao aur sample chalao. Fake amount 100 pe 5 deta hai, isliye order 12 ka test total 105 expect karta hai aur asli service call nahi karta. | focus: 1
step: 3. Assert | Akhiri node Assert pe boundary check karo. Agar fake hamesha 0 de aur production tax 5 ho, to test bug chhupa dega, isliye test ka naam stubbed rate bolna chahiye. | focus: 2
:::

Rule ko ek baar chala kar seekho. Fake ek test object hai jo fixed jawab deta hai, aur injection hi test ko woh fake pass karne deta hai. Execution chhoti hai: order 12, amount 100. Fake amount 100 pe 5 deta hai, isliye order 12 ka test total 105 expect karta hai aur asli service call nahi karta. Uske baad Test mein fake woh cheez hai jo aapne ki, sirf yaad ki hui heading nahi.

Failure mode feature ka hissa hai. Agar fake hamesha 0 de aur production tax 5 ho, to test bug chhupa dega, isliye test ka naam stubbed rate bolna chahiye. Agar sirf green case bolo ge to reviewer poochega ki missing, empty, zero, late, ya repeat pe Test mein fake kya karta hai. Wahi break bolo jo abhi padha, vague promise nahi.

## 4. Startup pe fail

:::company
name: Swiggy
url: https://www.swiggy.com/
hi: Swiggy ke ek seekhne wale scene mein a system like Swiggy could pass a tax helper into billing from outside. Yeh Swiggy ka private number nahi hai, kyunki andar ka design humein pata nahi, aur IoC aur Dependency Injection sirf padhai ka example hai.
en: In a public learning example, a system like Swiggy could pass a tax helper into billing from outside. This is not a private number and not an internal design from Swiggy.
:::

:::steps
title: Startup pe fail
subtitle: Jaise Swiggy order 12 se pehle missing naam ruk jaye dikhaye
nodes: Name | Lookup | Fail
captions: taxPercent | map miss | stop
pill: ok | focus
step: 1. Name | Order 12 aur amount 100 is node Name pe rakho. Bean woh object hai jise container manage karta hai, aur missing bean ka matlab hai ki jo naam maanga gaya woh register hi nahi tha. | focus: 0
step: 2. Lookup | Ab Lookup pe jao aur sample chalao. Billing taxPercent maangti hai, map mein naam nahi hai, aur order 12 amount 100 ke saath chalta hi nahi. | focus: 1
step: 3. Fail | Akhiri node Fail pe boundary check karo. Naam ki spelling galat ho aur aap default 0 laga do, to yeh baad mein logic bug jaisa dikhega, startup pe nahi. | focus: 2
:::

Whiteboard pe left side order 12 aur amount 100 likho. Order 12 amount 100 tab tak nahi chalta jab tak taxPercent naam register na ho. Right side pe naam Startup pe fail likho. Achhi failure woh hai jo container start hote waqt aaye, jab app abhi traffic lene se inkaar kar sakti hai. Dono side saath mein chahiye, nahi to jawab sirf ek heading hai.

Jo service sirf success path rehearse karti hai, woh bug ship karti hai. Circular dependency ka matlab hai do class ek doosre ko constructor mein maangti hain, isliye koi pehle ban nahi sakti. Good input ke neeche bad input likho. Good input order 12 aur amount 100 hi hai jab aap Startup pe fail samjha rahe ho.

### 4.1 Missing bean

:::steps
title: Missing bean
subtitle: Jaise Swiggy aur Missing bean
nodes: Name | Lookup | Fail
captions: taxPercent | map miss | stop
pill: ok | focus
step: 1. Name | Order 12 aur amount 100 is node Name pe rakho. Bean woh object hai jise container manage karta hai, aur missing bean ka matlab hai ki jo naam maanga gaya woh register hi nahi tha. | focus: 0
step: 2. Lookup | Ab Lookup pe jao aur sample chalao. Billing taxPercent maangti hai, map mein naam nahi hai, aur order 12 amount 100 ke saath chalta hi nahi. | focus: 1
step: 3. Fail | Akhiri node Fail pe boundary check karo. Naam ki spelling galat ho aur aap default 0 laga do, to yeh baad mein logic bug jaisa dikhega, startup pe nahi. | focus: 2
:::

Shabd aur asar alag karo. Shabd Missing bean hai. Bean woh object hai jise container manage karta hai, aur missing bean ka matlab hai ki jo naam maanga gaya woh register hi nahi tha. Billing taxPercent maangti hai, map mein naam nahi hai, aur order 12 amount 100 ke saath chalta hi nahi. Jo insaan sirf shabd bolta hai aur order 12 amount 100 nahi dikha pata, woh interview ke liye taiyaar nahi hota.

Result ke bagal mein boundary rakho. Naam ki spelling galat ho aur aap default 0 laga do, to yeh baad mein logic bug jaisa dikhega, startup pe nahi. Company ka private number mat ghado. Jo numbers chahiye woh order 12 aur amount 100 hain, aur woh break jo Missing bean ko handle karna hai.

Yeh program Missing bean ko JDK se dikhata hai. Yeh concept-model hai, kyunki framework ka jar classpath pe nahi hai. Print ek fixed line hai, isliye order 12 aur amount 100 ko haath se match kar sakte ho.

```java DiMissingBean.java run
public class DiMissingBean {
    public static void main(String[] args) {
        // concept-model shows a missing helper failing before order 12 runs
        java.util.Map<String, Integer> beans = new java.util.HashMap<>();
        String name = "taxPercent";
        if (!beans.containsKey(name)) {
            System.out.println("missing taxPercent for order 12");
            return;
        }
        System.out.println("ran amount 100");
    }
}
```

**Expected output**

```output
missing taxPercent for order 12
```

### 4.2 Circular dependency

:::steps
title: Circular dependency
subtitle: Jaise Swiggy aur Circular dependency
nodes: Billing | Tax | Stop
captions: needs tax | needs billing | startup stops
pill: ok | focus
step: 1. Billing | Order 12 aur amount 100 is node Billing pe rakho. Circular dependency ka matlab hai class A constructor mein B maange aur B constructor mein A, isliye container dono ko khatam nahi kar pata. | focus: 0
step: 2. Tax | Ab Tax pe jao aur sample chalao. Order 12 ki billing tax maangti hai aur tax ka constructor billing maangta hai, isliye startup amount 100 se pehle ruk jata hai. | focus: 1
step: 3. Stop | Akhiri node Stop pe boundary check karo. Setter se cycle kabhi ban jati hai, lekin chhup jati hai. Required helper ke liye constructor cycle ka fail-fast behtar hai. | focus: 2
:::

Ek hi order ki kahani rakho. Circular dependency ka matlab hai class A constructor mein B maange aur B constructor mein A, isliye container dono ko khatam nahi kar pata. Hisaab ya status check zor se bolo. Order 12 ki billing tax maangti hai aur tax ka constructor billing maangta hai, isliye startup amount 100 se pehle ruk jata hai. Amount 100 wala yeh concrete line hi Circular dependency padhne ka matlab hai.

Page band karne se pehle break bina dekhe bolo. Setter se cycle kabhi ban jati hai, lekin chhup jati hai. Required helper ke liye constructor cycle ka fail-fast behtar hai. Phir success sample dobara bolo: order 12, amount 100, naam Circular dependency. Agar koi ek line gayab hai to revision adhoori hai, kyunki interview mein dono chahiye.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: IoC means the framework, the library that starts the app, calls new,. | IoC ka matlab hai ki framework, woh library jo app ko start karti hai, new call karti hai, aur aapki class ko taiyar object milta hai.
line: DI means a required object arrives as a parameter, so the class. | DI ka matlab hai ki zaroori object parameter ki tarah aata hai, isliye class apni zaroorat likhti hai, use khud nahi banati.
line: Constructor injection passes the helper as a constructor argument, so the field. | Constructor injection helper ko constructor argument banati hai, isliye field final reh sakti hai aur object kabhi aadha nahi hota.
line: Setter injection builds the object first and sets the helper later, which. | Setter injection pehle object banati hai aur helper baad mein set karti hai, yeh tabhi theek hai jab helper sach mein optional ho.
line: An interface is a list of methods without bodies, and billing should. | Interface methods ki list hai bina body ke, aur billing ko interface type rakhna chahiye, ek concrete class nahi.
line: A fake is a test object that returns a fixed answer, and. | Fake ek test object hai jo fixed jawab deta hai, aur injection hi test ko woh fake pass karne deta hai.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Container new ka malik hai.** Inversion of Control ka matlab yeh hai. IoC ka matlab hai ki framework, woh library jo app ko start karti hai, new call karti hai, aur aapki class ko taiyar object milta hai. Numbers chhote rakho, kyunki bade number dimagh mein ghum jaate hain. Order id 12 hai aur amount 100 hai. Order 12 se pehle container billing object aur tax helper bana chuka hota hai, isliye amount 100 request ke andar new nahi hota. Is dry run ko ek baar likhna chahiye, phir definition dobara bolni chahiye.
- **2. Pass karne ke do tarike.** Is rule ko ek bug ki tarah padho jo aap rokna chahte ho. Constructor injection helper ko constructor argument banati hai, isliye field final reh sakti hai aur object kabhi aadha nahi hota. Safe walk mein order 12 aur amount 100 hai. Order 12 ke liye new Billing(tax) helper store karta hai, phir amount 100 pe 5 percent tax laga kar total 105 deta hai. Yahi Constructor injection hai, numbers ke saath, kyunki definition akeli adhoori rehti hai.
- **3. Interface aur fake.** Reviewer poochta hai ki Interface pe likho ek request pe kya badalta hai. Interface methods ki list hai bina body ke, aur billing ko interface type rakhna chahiye, ek concrete class nahi. Jawab sample se do, arrow wale diagram se nahi. Order 12 pe TaxCalculator.tax(100) 5 return karta hai, chahe peeche real client ho ya fake. Jab tak result saaf na ho, order 12 aur amount 100 page pe rehne chahiye.
- **4. Startup pe fail.** Shabd aur asar alag karo. Shabd Missing bean hai. Bean woh object hai jise container manage karta hai, aur missing bean ka matlab hai ki jo naam maanga gaya woh register hi nahi tha. Billing taxPercent maangti hai, map mein naam nahi hai, aur order 12 amount 100 ke saath chalta hi nahi. Jo insaan sirf shabd bolta hai aur order 12 amount 100 nahi dikha pata, woh interview ke liye taiyaar nahi hota.

## Practice Questions

1. Inversion of Control ko order 12 aur amount 100 se samjhao. Seedha result kya hai, aur boundary pe kya toot ta hai?

:::answer
**Jawab:** Seedha jawab: IoC ka matlab hai ki framework, woh library jo app ko start karti hai, new call karti hai, aur aapki class ko taiyar object milta hai. Sample: Order 12 se pehle container billing object aur tax helper bana chuka hota hai, isliye amount 100 request ke andar new nahi hota.

1. Inputs likho: order id 12 aur amount 100. Node Class yahi sample hai.
2. Rule lagao: IoC ka matlab hai ki framework, woh library jo app ko start karti hai, new call karti hai, aur aapki class ko taiyar object milta hai.
3. Sample ka result nikaalo: Order 12 se pehle container billing object aur tax helper bana chuka hota hai, isliye amount 100 request ke andar new nahi hota.
4. Uske baad boundary likho: Agar aapka code helper pe new karta rehta hai, to container control mein nahi hai aur test helper ko badal nahi sakta.

**Edges:** Boundary: Agar aapka code helper pe new karta rehta hai, to container control mein nahi hai aur test helper ko badal nahi sakta. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

2. Reviewer Dependency injection ka dry run maangta hai. Order 12 amount 100 se shuru karo. Page pe kya likhoge?

:::answer
**Jawab:** Seedha jawab: DI ka matlab hai ki zaroori object parameter ki tarah aata hai, isliye class apni zaroorat likhti hai, use khud nahi banati. Sample: Order 12 ki billing ko tax percent 5 milta hai, amount 100 ka tax 5 banta hai, aur total 105 return hota hai.

1. Inputs likho: order id 12 aur amount 100. Node Billing yahi sample hai.
2. Rule lagao: DI ka matlab hai ki zaroori object parameter ki tarah aata hai, isliye class apni zaroorat likhti hai, use khud nahi banati.
3. Sample ka result nikaalo: Order 12 ki billing ko tax percent 5 milta hai, amount 100 ka tax 5 banta hai, aur total 105 return hota hai.
4. Uske baad boundary likho: Null helper amount 100 ke pehle use pe crash karega, jo startup failure se late hai.

**Edges:** Boundary: Null helper amount 100 ke pehle use pe crash karega, jo startup failure se late hai. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

3. Constructor injection amount 100 wali order 12 ka result kyun badalta hai, aur kaun sa input alag treat hona chahiye?

:::answer
**Jawab:** Seedha jawab: Constructor injection helper ko constructor argument banati hai, isliye field final reh sakti hai aur object kabhi aadha nahi hota. Sample: Order 12 ke liye new Billing(tax) helper store karta hai, phir amount 100 pe 5 percent tax laga kar total 105 deta hai.

1. Inputs likho: order id 12 aur amount 100. Node Args yahi sample hai.
2. Rule lagao: Constructor injection helper ko constructor argument banati hai, isliye field final reh sakti hai aur object kabhi aadha nahi hota.
3. Sample ka result nikaalo: Order 12 ke liye new Billing(tax) helper store karta hai, phir amount 100 pe 5 percent tax laga kar total 105 deta hai.
4. Uske baad boundary likho: Argument bhoolna compile error hai, jo pehli order pe null pointer se zyada clear aur pehle aata hai.

**Edges:** Boundary: Argument bhoolna compile error hai, jo pehli order pe null pointer se zyada clear aur pehle aata hai. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

4. Setter injection ko haath se chalao. Id 12 hai aur amount 100 hai. Yeh phir bhi kahan fail ho sakta hai?

:::answer
**Jawab:** Seedha jawab: Setter injection pehle object banati hai aur helper baad mein set karti hai, yeh tabhi theek hai jab helper sach mein optional ho. Sample: Pehle khaali billing banti hai, phir setTax chalta hai, aur tab order 12 amount 100 leta hai.

1. Inputs likho: order id 12 aur amount 100. Node Empty yahi sample hai.
2. Rule lagao: Setter injection pehle object banati hai aur helper baad mein set karti hai, yeh tabhi theek hai jab helper sach mein optional ho.
3. Sample ka result nikaalo: Pehle khaali billing banti hai, phir setTax chalta hai, aur tab order 12 amount 100 leta hai.
4. Uske baad boundary likho: Agar request construction aur setter ke beech aa jaye, to amount 100 null helper ke saath chala jata hai.

**Edges:** Boundary: Agar request construction aur setter ke beech aa jaye, to amount 100 null helper ke saath chala jata hai. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

5. Interface pe likho ka code padhte waqt order 12 ka kya hota hai, aur bad input pe kya bolte ho?

:::answer
**Jawab:** Seedha jawab: Interface methods ki list hai bina body ke, aur billing ko interface type rakhna chahiye, ek concrete class nahi. Sample: Order 12 pe TaxCalculator.tax(100) 5 return karta hai, chahe peeche real client ho ya fake.

1. Inputs likho: order id 12 aur amount 100. Node Interface yahi sample hai.
2. Rule lagao: Interface methods ki list hai bina body ke, aur billing ko interface type rakhna chahiye, ek concrete class nahi.
3. Sample ka result nikaalo: Order 12 pe TaxCalculator.tax(100) 5 return karta hai, chahe peeche real client ho ya fake.
4. Uske baad boundary likho: Agar billing seedha HTTP class import kare, to unit test network ke bina nahi chalega.

**Edges:** Boundary: Agar billing seedha HTTP class import kare, to unit test network ke bina nahi chalega. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

6. Ek fresher ko Test mein fake sikhao: ek success order 12 amount 100, aur ek failure. Dono bolo.

:::answer
**Jawab:** Seedha jawab: Fake ek test object hai jo fixed jawab deta hai, aur injection hi test ko woh fake pass karne deta hai. Sample: Fake amount 100 pe 5 deta hai, isliye order 12 ka test total 105 expect karta hai aur asli service call nahi karta.

1. Inputs likho: order id 12 aur amount 100. Node Fake yahi sample hai.
2. Rule lagao: Fake ek test object hai jo fixed jawab deta hai, aur injection hi test ko woh fake pass karne deta hai.
3. Sample ka result nikaalo: Fake amount 100 pe 5 deta hai, isliye order 12 ka test total 105 expect karta hai aur asli service call nahi karta.
4. Uske baad boundary likho: Agar fake hamesha 0 de aur production tax 5 ho, to test bug chhupa dega, isliye test ka naam stubbed rate bolna chahiye.

**Edges:** Boundary: Agar fake hamesha 0 de aur production tax 5 ho, to test bug chhupa dega, isliye test ka naam stubbed rate bolna chahiye. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

## Assignment

IoC aur Dependency Injection pe ek chhota note likho. Order 12 aur amount 100 ka dry run likho, phir ek boundary likho jahan input missing, zero, late, ya repeat ho. Kam se kam char line hon, aur Swiggy ka koi private number mat likhna.

## Q&A

:::qa
Constructor injection kya hai, ek aisi definition mein jo fresher dohra sake?
---
Constructor injection helper ko constructor argument banati hai, isliye field final reh sakti hai aur object kabhi aadha nahi hota. Is sawal ka sample order 12 aur amount 100 hai. Order 12 ke liye new Billing(tax) helper store karta hai, phir amount 100 pe 5 percent tax laga kar total 105 deta hai. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Argument bhoolna compile error hai, jo pehli order pe null pointer se zyada clear aur pehle aata hai. Swiggy ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Swiggy could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Setter injection ko order 12 aur amount 100 pe kaise dry-run karoge?
---
Setter injection pehle object banati hai aur helper baad mein set karti hai, yeh tabhi theek hai jab helper sach mein optional ho. Is sawal ka sample order 12 aur amount 100 hai. Pehle khaali billing banti hai, phir setTax chalta hai, aur tab order 12 amount 100 leta hai. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Agar request construction aur setter ke beech aa jaye, to amount 100 null helper ke saath chala jata hai. Swiggy ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Swiggy could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Agar team Interface pe likho ki boundary ignore kare to kaun sa bug ship hota hai?
---
Interface methods ki list hai bina body ke, aur billing ko interface type rakhna chahiye, ek concrete class nahi. Is sawal ka sample order 12 aur amount 100 hai. Order 12 pe TaxCalculator.tax(100) 5 return karta hai, chahe peeche real client ho ya fake. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Agar billing seedha HTTP class import kare, to unit test network ke bina nahi chalega. Swiggy ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Swiggy could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Test mein fake ke liye sirf happy path interview mein kamzor jawab kyun hai?
---
Fake ek test object hai jo fixed jawab deta hai, aur injection hi test ko woh fake pass karne deta hai. Is sawal ka sample order 12 aur amount 100 hai. Fake amount 100 pe 5 deta hai, isliye order 12 ka test total 105 expect karta hai aur asli service call nahi karta. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Agar fake hamesha 0 de aur production tax 5 ho, to test bug chhupa dega, isliye test ka naam stubbed rate bolna chahiye. Swiggy ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Swiggy could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Inversion of Control samjhate waqt asli company ke baare mein kya gadhna nahi chahiye?
---
IoC ka matlab hai ki framework, woh library jo app ko start karti hai, new call karti hai, aur aapki class ko taiyar object milta hai. Is sawal ka sample order 12 aur amount 100 hai. Order 12 se pehle container billing object aur tax helper bana chuka hota hai, isliye amount 100 request ke andar new nahi hota. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Agar aapka code helper pe new karta rehta hai, to container control mein nahi hai aur test helper ko badal nahi sakta. Swiggy ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Swiggy could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Dependency injection ke liye kaun se chhote number likhte ho, aur wohi kyun?
---
DI ka matlab hai ki zaroori object parameter ki tarah aata hai, isliye class apni zaroorat likhti hai, use khud nahi banati. Is sawal ka sample order 12 aur amount 100 hai. Order 12 ki billing ko tax percent 5 milta hai, amount 100 ka tax 5 banta hai, aur total 105 return hota hai. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Null helper amount 100 ke pehle use pe crash karega, jo startup failure se late hai. Swiggy ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Swiggy could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

