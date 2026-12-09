---
title: Spring kya hai
slug: what-spring-is
section: spring
description: Spring ek container hai jo aapke objects banata hai aur har ek ko woh helper deta hai jo use chahiye. Spring Boot us container ko pehle se chune server ke saath start karta hai.
tags: [spring, spring-boot, ioc]
template: concept
code: java
---

## Why it matters

Jo gate class andar `new Fee()` call karti hai, woh mess ki asli keemat ko ignore karti hai. Har naya rule us class ko phir kholne ko kehta hai. Asli fee ki jagah test fee rakhne ke liye aapko gate edit karni padti hai. Interviewer woh problem chahta hai jise Spring hal karne ke liye bana: aapka code helper maangta hai, aur aapki class ke bahar koi use banata hai. Asli job mein: ek library desk jo mess mein 40 rupaye leti hai aur gate pe 0, bina desk class ki doosri copy ke.

## Definition

Spring ek container hai. Aap un objects ka naam dete ho jo program ko chahiye. Container unhe banata hai aur har object ko woh helpers deta hai jo usne declare kiye. Spring Boot woh starter hai jo us container ko pehle se samajhdar choices ke saath chalaata hai, aur jab aap maango to ek web server bhi.

Mess counter socho. Aap chawal nahi ugate, pakaate, aur paise bhi nahi lete. Kitchen aapko plate deti hai. Aap sirf paros te ho. Apni class ke andar `new` ka matlab hai aap khud paka bhi rahe ho aur paros bhi rahe ho. Constructor parameter woh plate hai jo bahar se aati hai.

Chhota example: `new Gate(new Fee(40))` 40 print karta hai. Gate ne 40 nahi chuna. Caller ne chuna.

## How it works

### `new` jo ganth baandhta hai

Java Core ne aapko `new` se objects banana aur constructor se helpers dena sikhaya. Woh pehle se dependency injection hai. Naam Spring se purana hai. Injection ka matlab helper bahar se aata hai. Gate yeh decide nahi karti ki kaun si fee maujood hai.

Ganth tab banti hai jab class khud helper banati hai. `int charge() { return new Fee().price(); }` `Fee` ko raaz bana deta hai. Test 40 ki fee pass nahi kar sakta. Doosri desk ek fee share nahi kar sakti. Keemat badalne ka matlab `Fee` edit karna hai, aur har gate jo `new Fee()` call karti hai woh change utha leti hai, chahe use chahiye ya nahi. Program `HiddenNew` 50 print karta hai kyunki gate aisi fee banati hai jo 50 hardcoded rakhti hai. Mess ki keemat bolne ka mauka hi nahi paati.

`HandWire` wahi desk hai, ganth kati hui. `main` ek `Fee(40)` banata hai aur use `Gate` ko deta hai. `charge()` us fee se poochta hai. Print 40 hai. Mess ki keemat 45 ho to aap `main` ki call badalte ho, gate nahi. Do gates ek fee object share kar sakti hain. Yahi wajah hai container ki: ek jagah decide karti hai kitni fees hain, aur baaki sab unhe paate hain.

### Container kya jodta hai

Haath se yeh tab tak chalta hai jab graph kuch classes ka ho. Library app mein desk, fee, store, clock, aur web adapter hota hai. `main` `new` ki lambi chain ban jata hai. Order maayne rakhta hai, kyunki fee se pehle desk nahi ban sakti. Container constructors padhta hai, pehle fee banata hai, phir desk, aur objects rok kar rakhta hai taaki agli request unhe dobara use kare. Woh ulta — container aapko call karta hai, aap apne collaborators ke liye `new` nahi karte — inversion of control hai. Aap classes phir bhi likhte ho. Aap wiring likhna band karte ho.

Spring woh container hai. Spring Boot alag language nahi hai. Woh Spring aur ek launcher hai. Boot application ke paas ek main method hoti hai jo container start karti hai, ek file jo starters ki list hai, aur aapki classes aur settings ke folders. Starters jars ke bundles hain. Web starter server laata hai. Aap Tomcat khud download nahi karte aur server socket nahi likhte. Boot ki rai default hai. Jab mess ki keemat default na ho, aap default ko override karte ho.

Yeh chapter `@Component` ya `@SpringBootApplication` nahi dikhata. Woh agle chapters hain, project layout ke baad. Yahan ke programs plain Java hain, wahi Java jo aapne Java Core mein khatam ki. Woh isliye hain taaki baad ki annotations ka matlab ho: woh us wiring ko bayaan karti hain jo aap haath se pehle se kar sakte ho.

| | class ke andar `new` | constructor injection | container, baad mein |
| --- | --- | --- | --- |
| Kya hai | Class khud helper banati hai | Caller helper deta hai | Ek jagah graph banati hai |
| Syntax | `return new Fee().price()` | `new Gate(new Fee(40))` | Yeh aap chapter 4 mein seekhoge |
| Kab use karo | Collaborator ke liye lagbhag kabhi nahi | Default jo aap pehle se jaante ho | Jab kai classes helpers share karein |
| Speed ya memory | Har call pe naya helper | Ek helper, wahi object pass karo to reuse | Ek shared helper jab tak aap zyada na maango |
| Common pitfall | Hardcoded keemat jo caller badal nahi sakta | Helper pass karna bhoolna, compile nahi hota | Classes ka naam diye bina container ki ummeed |

Kaun sa chunoon? Helpers pass karo. Jo class use karti hai uske andar unhe mat banao. Jab graph badhe, container us `main` wiring ko sambhale. Container jaadu nahi hai. Woh `main` method hai jise aap haath se likhna band karne wale ho.

Spring ki history wohi ganth hai. Purane Java web apps servlets ke andar objects banate the, aur tests ko server chahiye tha. Spring (2004) ne wiring bahar nikali. Boot (2014) ne pehli request se pehle har jar aur har server setting likhwana band kiya. Annotation se pehle idea chahiye. Idea ke bina annotation usi ganth pe sticker hai.

## Example

Ek gate jo `new` chhupati hai, phir wahi gate jise fee di jaati hai. Lines guess karo.

```java HiddenNew.java run
public class HiddenNew {
    public static void main(String[] args) {
        // the gate builds its own fee, so the mess price never arrives
        Gate gate = new Gate();
        System.out.println(gate.charge());
    }
}

class Gate {
    int charge() {
        return new Fee().price();
    }
}

class Fee {
    int price() {
        return 50;
    }
}
```

**Expected output**

```output
50
```

```java HandWire.java run
public class HandWire {
    public static void main(String[] args) {
        // main builds the fee and hands it to the gate
        Fee fee = new Fee(40);
        Gate gate = new Gate(fee);
        System.out.println(gate.charge());
    }
}

class Fee {
    private final int price;

    Fee(int price) {
        this.price = price;
    }

    int price() {
        return price;
    }
}

class Gate {
    private final Fee fee;

    Gate(Fee fee) {
        this.fee = fee;
    }

    int charge() {
        return fee.price();
    }
}
```

**Expected output**

```output
40
```

`HiddenNew` compile hota hai aur chalta hai. Yahi jaal hai. Gate us fee se poochti hai jo usne banayi, aur woh fee 50 kehti hai. `main` mein kuch bhi 40 pass nahi kar sakta. `HandWire` tab compile nahi hota jab aap fee bhool jao, aur yahi maqsad hai: gayab helper chup ke galat keemat nahi, compile error hai. `charge` sirf woh fee padhta hai jo use mili. 40 mess ki keemat hai kyunki `main` ne use chuna.

Khud try karo. `HandWire` mein fee 40 se banti hai. `charge()` kya print karta hai, aur 40 kisne chuna?

:::answer
40. main ne new Fee(40) se chuna aur woh object gate ko diya. Gate new call nahi karti. HiddenNew 50 print karta hai kyunki uski fee gate ke andar banti hai aur 50 hardcoded hai. Fix constructor hai, har method mein chhidka hua change nahi.
:::

## Common mistakes

- Spring ko language maan lena. Woh library hai, aur Boot us library ka launcher hai.
- Fee chahiye us class ke andar `new Fee()` rakhna, phir yeh sochna ki tests keemat kyun nahi badal sakte.
- Compile hone wale program ko sahi maan lena. `HiddenNew` compile hota hai aur galat keemat print karta hai.
- Helper pass karne se pehle annotation ka intezaar. Constructor injection Java Core mein pehle se hai.
- Ek fee share karne ke liye number ko do classes mein copy karna. Wahi object pass karo.
- Boot ka saal yaad karna aur wiring ki problem chhod dena jiske baare mein interview sach mein hai.

## Summary

- **Ganth.** Gate ke andar `new` fee ko chhupata hai. Print 50 hai, aur mess ki keemat andar nahi aa sakti.
- **Injection.** `main` `Fee(40)` banata hai aur use deta hai. Print 40 hai.
- **Control.** Container baad mein woh graph banata hai taaki `main` bina hadd ke na badhe.
- **Boot.** Boot container ko defaults ke saath start karta hai, web starter maangne pe server bhi.
- **Abhi nahi.** Beans ka naam dene wali annotations project layout ke baad aati hain. Yeh chapter plain Java hai.

Aage Boot project ke folders ka fixed set hota hai aur ek file jo starters ki list rakhti hai. Woh file Maven build hai.

## Practice

1. `HiddenNew` fee ko gate ke andar banata hai. Fee ki `price` method 50 return karti hai. Kya print hota hai, aur `main` 40 kyun pass nahi kar sakta?

:::answer
50 print hota hai. Gate khud new Fee() call karti hai, aur woh Fee 50 hardcoded rakhti hai. main ko alag fee dene ka mauka nahi milta, kyunki Gate ka constructor koi argument nahi leta. Program compile hota hai. Keemat phir bhi us mess ke liye galat hai jo 40 leta hai.
:::

2. `HandWire` `new Fee(40)` banata hai aur use `new Gate(fee)` ko deta hai. `charge()` kya print karta hai, aur fee argument hatao to compile kahan fail hota hai?

:::answer
charge() 40 print karta hai, kyunki gate us fee ko padhti hai jo use di gayi. Fee argument hatao to new Gate(fee) kisi constructor se nahi milta, aur javac file reject karta hai. Woh compile error fix ka kaam karna hai: bina fee ki gate woh program nahi hai jo aap chala sako.
:::

## Interview Q&A

:::qa
Spring kaun si problem hal karta hai?
---
Jo classes khud apne helpers banati hain woh helpers ko chhupa deti hain. HiddenNew 50 print karta hai kyunki gate aisi fee banati hai jo 50 hardcoded rakhti hai, aur main mess ki keemat pass nahi kar sakta. Spring container hai jo objects banata hai aur har ek ko woh helpers deta hai jo usne constructor mein declare kiye. Aapki classes plain Java rehti hain. Wiring ek jagah chali jaati hai. Spring Boot us container ko defaults ke saath start karta hai taaki pehli request se pehle aap server aur jars khud na jodo.
:::

:::qa
Spring aur Spring Boot mein farak kya hai?
---
Spring container hai aur uske ird-gird ka programming model. Spring Boot rai wala launcher hai: ek main method, starters jo jars laate hain, aur defaults jaise embedded server. Boot aapki classes ki jagah nahi leta. Gate phir bhi gate hai. Boot yeh hai ki process kaise start hoti hai aur classpath pe kaun si libraries hain. Yeh chapter abhi Boot start nahi karta. Yeh woh wiring dikhata hai jise Boot sambhalega.
:::

:::qa
Kya dependency injection Spring ki feature hai?
---
Nahi. Constructor mein helper dena Java hai. HandWire yeh bina Spring jar ke karta hai, aur print 40 hai. Spring ka hissa bade graph ke liye woh wiring karna hai, declarations se, lambi main se nahi. Agar aap HandWire samjha nahi sakte, baad ke chapters ki annotations mantra lagenge. Pehle pass-in seekho.
:::

:::qa
Jo program compile ho woh yahan phir bhi galat kyun hai?
---
HiddenNew compile hota hai, chalta hai, aur 50 print karta hai. Bug type error nahi hai. Bug yeh hai ki collaborator galat jagah banta hai, isliye asli keemat di nahi ja sakti. Interviewer yeh isliye poochte hain kyunki is shape ke production bugs compiler se guzar jaate hain. Fix constructor parameter hai. Us change ke baad fee bhoolna compile error hai, aur wahi aap chahte ho.
:::

:::qa
Container woh kya karega jo main aaj karti hai?
---
main decide karti hai ki ek Fee 40 ki hai aur ek Gate hai jise woh milti hai. Container wahi faisla classes se padhta hai, pehle fee banata hai kyunki gate ke constructor ko fee chahiye, aur objects agli caller ke liye rok kar rakhta hai. Woh start aap application context chapter mein dekhenge, jab project ke paas folder layout aur build file ho. Tab tak helpers haath se pass karte raho.
:::
