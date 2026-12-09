---
title: Spring kya hai
slug: what-spring-is
section: spring
description: "Spring ek framework hai jo aapke objects banata hai aur har class ko woh helper de deta hai jo use chahiye."
tags: [spring, spring-boot, ioc]
template: concept
code: java
---

## Why it matters

`Gate` ke andar `new Fee()` likha ho to asli price us class tak pahunchti nahi. Test ke liye doosri price chahiye ho to aapko `Gate` kholni padti hai. Har naya rule phir usi file mein jaata hai. Interviewer yahi problem sunna chahta hai, kyunki Spring isi ko bahar nikalne ke liye bana. Asli job mein ek desk class 40 bhi le sakti hai aur 0 bhi, kyunki price us class ke bahar se aati hai.

## Definition

Spring ek framework hai. Framework ka matlab ek library hai jo aapke program ka ek fixed kaam khud karti hai. Yahan woh kaam objects banana hai. Aap class likhte ho. Spring us class ka object banata hai. Phir woh object ko woh doosra object de deta hai jo use chahiye. Is de dene ka naam dependency injection hai. Class woh object paati hai. Woh use khud `new` se nahi banati.

Spring Boot us framework ko start karne wala launcher hai. Boot kuch choices pehle se le kar aata hai. Web maango to server bhi saath start hota hai. Server woh program hai jo request ka intezaar karta hai aur jawab bhejta hai.

Chhota example: `new Gate(new Fee(40))` 40 print karta hai. Gate ne 40 nahi chuna. `main` ne `Fee` banayi aur gate ko de di.

## How it works

### `new` jo ganth baandhta hai

Java Core mein aap `new` se object bana chuke ho. Constructor mein doosra object dena bhi aap kar chuke ho. Yahi dependency injection hai. Naam Spring se purana hai. Injection ka matlab helper bahar se aata hai. `Gate` yeh decide nahi karti ki kaun si `Fee` maujood hai.

Problem tab hoti hai jab class helper khud bana le. `int charge() { return new Fee().price(); }` `Fee` ko class ke andar chhupa deta hai. Test 40 pass nahi kar sakta. Doosri desk wahi fee share nahi kar sakti. Price badalne ka matlab `Fee` edit karna hai. Jo bhi gate `new Fee()` karti hai, woh nayi price utha leti hai, chahe use chahiye ya nahi.

`HiddenNew` 50 print karta hai. Gate khud `Fee` banati hai, aur us `Fee` ki `price` method 50 return karti hai. `main` ke paas 40 dene ka koi rasta nahi hai. Program compile hota hai. Print phir bhi galat hai, kyunki asli price method tak aayi hi nahi.

`HandWire` wahi desk hai, helper bahar se. `main` ek `Fee(40)` banati hai. Phir `new Gate(fee)` us object ko gate ke constructor mein deta hai. `charge()` usi fee se `price()` poochta hai. Print 40 hai. Price 45 karni ho to aap `main` ki call badalte ho. Gate ki file wahi rehti hai. Do gates ek hi `Fee` object rakh sakti hain. Sharing ka yahi matlab hai. Ek jagah decide karti hai kitni fees hain. Baaki sab unhe paate hain.

### Container kya jodta hai

Haath se yeh tab tak theek hai jab classes kam hon. Library program mein desk, fee, store, clock, aur web adapter hota hai. `main` `new` ki lambi line ban jaati hai. Order maayne rakhta hai. Desk se pehle fee banani padti hai, kyunki desk ke constructor ko fee chahiye. Container constructors padhta hai. Pehle fee banata hai. Phir desk banata hai. Objects ko rok kar rakhta hai, taaki agli call unhe dobara use kare.

Is ulat pher ka naam inversion of control hai. Aap objects khud construct nahi karte. Framework unhe banata hai aur aapko de deta hai. Aap classes phir bhi likhte ho. Wiring, matlab kaun kise deta hai, aap har `main` mein haath se nahi likhte.

Spring wahi container hai. Spring Boot alag language nahi hai. Boot Spring hai, aur saath mein ek launcher. Boot application ki ek `main` method container start karti hai. Ek file starters ki list rakhti hai. Aapki classes aur settings alag folders mein rehti hain. Starter jars ka bundle hai. Web starter server laata hai. Aap server ka socket khud nahi likhte. Boot ki choice default hoti hai. Jab default aapki price na ho, aap us choice ko badal dete ho.

Yeh chapter `@Component` aur `@SpringBootApplication` nahi dikhata. Woh agle chapters hain, project ke folders ke baad. Yahan ke programs plain Java hain, wahi Java jo aapne Java Core mein khatam ki. Annotations baad mein isi wiring ka naam hongi. Wiring aap abhi haath se kar sakte ho. Isliye annotation ka matlab pehle se clear hona chahiye.

| | class ke andar `new` | constructor injection | container, baad mein |
| --- | --- | --- | --- |
| Kya hai | Class khud helper banati hai | Caller helper deta hai | Ek jagah graph banati hai |
| Syntax | `return new Fee().price()` | `new Gate(new Fee(40))` | Yeh aap chapter 4 mein seekhoge |
| Kab use karo | Collaborator ke liye lagbhag kabhi nahi | Default jo aap pehle se jaante ho | Jab kai classes helpers share karein |
| Speed ya memory | Har call pe naya helper | Ek helper, wahi object pass karo to reuse | Ek shared helper jab tak aap zyada na maango |
| Common pitfall | Hardcoded keemat jo caller badal nahi sakta | Helper pass karna bhoolna, compile nahi hota | Classes ka naam diye bina container ki ummeed |

Kaun sa chunoon? Helper us class ko do jo use karti hai. Jo class use karti hai, uske method ke andar helper mat banao. Jab classes badhen, container us `main` ki wiring sambhal lega. Container wahi faisla hai jo aap aaj `main` mein likh rahe ho, ek jagah rakha hua.

Spring ki history isi problem ki hai. Purane Java web apps objects servlet ke andar banate the. Servlet woh class hai jo request aane pe chalti hai. Test ke liye server chahiye hota tha. Spring 2004 mein aaya aur wiring ko class ke bahar le aaya. Boot 2014 mein aaya. Boot pehli request se pehle har jar aur har server setting likhwana band karta hai. Annotation se pehle yeh idea chahiye. Idea ke bina annotation usi chhipe hue `new` par ek label hai.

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

`HiddenNew` compile hota hai aur chalta hai. Yahi dhoka hai. Gate us `Fee` se poochti hai jo usne khud banayi. Woh `Fee` 50 kehti hai. `main` mein koi line 40 pass nahi kar sakti, kyunki `Gate` ka constructor koi argument nahi leta. `HandWire` tab compile nahi hota jab aap fee bhool jao. Yahi maqsad hai. Gayab helper chup ke galat number nahi deta. Compiler file rok deta hai. `charge` sirf woh fee padhta hai jo use mili. 40 isliye print hota hai kyunki `main` ne `new Fee(40)` chuna.

Khud try karo. `HandWire` mein fee 40 se banti hai. `charge()` kya print karta hai, aur 40 kisne chuna?

:::answer
40. main ne new Fee(40) se chuna aur woh object gate ko diya. Gate new call nahi karti. HiddenNew 50 print karta hai kyunki uski fee gate ke andar banti hai aur 50 hardcoded hai. Fix constructor hai. Har method mein alag number daalna fix nahi hai.
:::

## Common mistakes

- Spring ko language maan lena. Woh library hai, aur Boot us library ko start karta hai.
- Fee chahiye us class ke andar `new Fee()` rakhna, phir yeh dekhna ki test price kyun nahi badal sakta.
- Compile hone wale program ko sahi maan lena. `HiddenNew` compile hota hai aur 50 print karta hai.
- Annotation ka intezaar karna jab constructor mein helper dena Java Core mein pehle se hai.
- Ek fee share karne ke liye number 40 ko do classes mein copy karna. Wahi object pass karo.
- Boot ka saal yaad karke wiring ki problem chhod dena. Interview wiring ke baare mein hai.

## Summary

- **Andar ka new.** Gate ke andar `new` fee ko chhupata hai. Print 50 hai, aur 40 andar aa nahi sakti.
- **Injection.** `main` `Fee(40)` banati hai aur use deti hai. Print 40 hai.
- **Control.** Baad mein container woh graph banata hai, taaki `main` lambi na hoti rahe.
- **Boot.** Boot container ko defaults ke saath start karta hai. Web starter pe server bhi aata hai.
- **Abhi plain Java.** Beans ka naam dene wali annotations folders ke baad aati hain. Yeh chapter haath ki wiring hai.

Aage Boot project ke folders ka fixed set hota hai, aur ek file jo starters ki list rakhti hai. Woh file Maven ki build file hai.

## Practice

1. `HiddenNew` fee ko gate ke andar banata hai. Fee ki `price` method 50 return karti hai. Kya print hota hai, aur `main` 40 kyun pass nahi kar sakta?

:::answer
50 print hota hai. Gate khud new Fee() call karti hai, aur woh Fee 50 return karti hai. main ko alag fee dene ka mauka nahi milta, kyunki Gate ka constructor koi argument nahi leta. Program compile hota hai. Number phir bhi us caller ke liye galat hai jo 40 dena chahta tha.
:::

2. `HandWire` `new Fee(40)` banata hai aur use `new Gate(fee)` ko deta hai. `charge()` kya print karta hai, aur fee argument hatao to compile kahan fail hota hai?

:::answer
charge() 40 print karta hai, kyunki gate us fee ko padhti hai jo use di gayi. Fee argument hatao to new Gate(fee) kisi constructor se nahi milta, aur javac file reject karta hai. Woh compile error hi bataata hai ki fee ke bina gate chal nahi sakti.
:::

## Interview Q&A

:::qa
Spring kaun si problem hal karta hai?
---
Jo class khud apna helper banati hai, woh helper ko chhupa deti hai. HiddenNew 50 print karta hai kyunki gate aisi fee banati hai jo 50 return karti hai, aur main 40 pass nahi kar sakta. Spring woh framework hai jo objects banata hai aur har class ko woh helper deta hai jo usne constructor mein manga. Aapki classes plain Java rehti hain. Wiring ek jagah chali jaati hai. Spring Boot us container ko defaults ke saath start karta hai, isliye pehli request se pehle aap server aur jars khud nahi jodte.
:::

:::qa
Spring aur Spring Boot mein farak kya hai?
---
Spring container hai, aur uske ird-gird ka programming model. Spring Boot launcher hai. Uske paas ek main method hoti hai, starters jo jars laate hain, aur defaults jaise ek server jo process ke andar chalta hai. Boot aapki Gate class ki jagah nahi leta. Gate phir bhi gate hai. Boot yeh hai ki process kaise start hoti hai aur classpath pe kaun si libraries hain. Yeh chapter Boot start nahi karta. Yeh woh wiring dikhata hai jise Boot baad mein sambhalega.
:::

:::qa
Kya dependency injection Spring ki feature hai?
---
Nahi. Constructor mein helper dena Java hai. HandWire yeh bina Spring jar ke karta hai, aur print 40 hai. Spring ka hissa bade graph ke liye woh wiring karna hai, lambi main se nahi, class ki declaration se. Agar aap HandWire samjha nahi sakte, baad ke chapters ki annotations sirf labels lagenge. Pehle yeh seekho ki helper bahar se aata hai.
:::

:::qa
Jo program compile ho woh yahan phir bhi galat kyun hai?
---
HiddenNew compile hota hai, chalta hai, aur 50 print karta hai. Bug type ki galti nahi hai. Bug yeh hai ki helper galat jagah banta hai, isliye asli price di nahi ja sakti. Interviewer yeh isliye poochte hain kyunki production mein aisi galti compiler se guzar jaati hai. Fix constructor parameter hai. Us change ke baad fee bhoolna compile error hai. Wahi error aap chahte ho, chup chaap galat number nahi.
:::

:::qa
Container woh kya karega jo main aaj karti hai?
---
main decide karti hai ki ek Fee 40 ki hai aur ek Gate hai jise woh milti hai. Container wahi faisla classes se padhta hai. Pehle fee banata hai, kyunki gate ke constructor ko fee chahiye. Phir objects agli caller ke liye rok kar rakhta hai. Woh start aap application context wale chapter mein dekhenge, jab project ke paas folder layout aur build file ho. Tab tak helpers haath se pass karte raho.
:::
