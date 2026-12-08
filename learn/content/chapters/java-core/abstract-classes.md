---
title: Abstract classes
slug: abstract-classes
section: java-core
description: Abstract class aadha parent hai. Uspe new nahi hota, aur har child abstract method bharti hai.
tags: [abstract, class, fare]
template: concept
---

## Why it matters

Abstraction wale chapter ne kaha tha ki caller ko action dikhe, steps nahi. Yeh chapter us idea ka pehla Java tool hai, idea ki doosri definition nahi. Ticket jo bina fare ke ban sake, bus pass aur metro pass dono `0` print karte hain, aur counter kuch nahi leti. Shared line, naam plus fare, asli hai. Fare khud ek number nahi. Abstract method har child ko woh number dene pe majboor karti hai, aur parent pe `new` mana hai taaki aadha ticket constructor se bahar na nikle. Interviewer woh baant chahta hai: parent pe shared code, aur ek chhed jo child bhare. Asli job mein har ticket ki ek receipt line hoti hai, aur fare sirf bus ya metro jaanta hai.

## Definition

Abstract class woh parent hai jise aap construct nahi karte. Woh fields, constructor, aur ordinary methods rakh sakti hai. Abstract method signature hai bina body. Har concrete child ko woh body likhni padti hai.

Ticket form socho jispe naam chhapa hai aur fare ka khaana khali hai. Clerk woh form nahi dega. Bus ticket aur metro ticket har ek khaana bharti hai, phir shared line padhi ja sakti hai.

Chhota example: `Ticket bus = new BusTicket("Meera")` phir `bus.line()` `Meera 25` print karta hai. `new Ticket("Meera")` compile nahi hota.

## How it works

### Abstract type pe new nahi

`abstract class Ticket` `new` ka nishana nahi ban sakti. Variable phir bhi `Ticket` ho sakta hai. Polymorphism wale chapter ne parent variable ko child pe point karte dikhaya. Woh ab bhi chalta hai: `Ticket bus = new BusTicket("Meera")`. Jo nahi chalta woh `new Ticket(...)` hai. Jo object maujood hai woh child hai. Variable ka type parent hai, isliye loop `line()` call kar sakti hai bina bus aur metro ko alag jaane.

Class abstract ho sakti hai jab har method ki body ho. `abstract class Gate` ke paas sirf `label()` hai, aur `new Gate("north")` phir bhi compile nahi hota. Use abstract tab mark karo jab type category ho, woh cheez nahi jo aap haath mein pakadoge. `new NorthGate("north")` object hai. Abstract ko sajaawat mat banao us class pe jise aap construct karte ho.

### Chhed jo child bhare

`abstract int fare();` ke baad semicolon hai aur braces nahi. `line()` concrete hai. Woh `name + " " + fare()` return karti hai. Jab `line` `BusTicket` pe chale, `fare()` child ki method hai, polymorphism wale chapter wala hi dispatch, aur number `25` hai. `MetroTicket` pe `40` hai. Parent ek imaan daar return nahi likh sakta tha, kyunki dono fare alag hain. `fare` ko concrete chhod kar `0` return karna compile ho jata aur kuch charge nahi karta. Abstract us galti ko compile error bana deta hai us child pe jo method bhool jaaye.

Jo child `fare` na likhe, use khud abstract hona padta hai. Concrete class, jise aap `new` kar sako, ko har abstract method ki body likhni padti hai jo inherit ho. `Ticket` ka constructor is maayne mein ab bhi chahiye ki children `super(name)` call karte hain. Abstract classes ke constructors ho sakte hain. Aap unpe `new` nahi karte. `super` se naam store hota hai. `name` yahan private nahi, taaki examples chhote rahein. Encapsulation ka niyam tab bhi lagta hai jab baad ki class field chhupaye. Is chapter ka point abstract method hai, `private` pe doosri baar nahi.

| | abstract class | concrete class |
| --- | --- | --- |
| Kya hai | Parent jisme shared code ho aur body missing ho sake | Class jise aap construct kar sako |
| Syntax | `abstract class Ticket` aur `abstract int fare();` | `class BusTicket extends Ticket` jisme `fare` ki body ho |
| Kab use karo | Har ticket ki line ho, aur fare sirf child jaane | Woh cheez jise aap sach mein `new` karo |
| Speed ya memory | Abstract type ka khud koi object nahi | Har `new` pe ek object |
| Common pitfall | `new Ticket(...)`, jo compile nahi hota | Concrete `fare` jo `0` de, taaki chhed bhara dikhe |

Kaun sa chunoon? Shared fields aur asli body wali method abstract parent pe rakho. Jiska ek jawab na ho, fare, woh abstract hai. Bus aur metro concrete hain. Interface, jiska constructor aur instance fields nahi hote, agla chapter hai. Wahan seekhoge. Yeh chapter `interface` nahi likhta.

## Example

Do tickets, ek `line`. Dono lines guess karo. `new Ticket` nahi hai.

```java BusFare.java run
public class BusFare {
    public static void main(String[] args) {
        // line is shared; fare is filled in by each child
        Ticket bus = new BusTicket("Meera");
        Ticket metro = new MetroTicket("Rahul");
        System.out.println(bus.line());
        System.out.println(metro.line());
    }
}

abstract class Ticket {
    String name;

    Ticket(String name) {
        this.name = name;
    }

    abstract int fare();

    String line() {
        return name + " " + fare();
    }
}

class BusTicket extends Ticket {
    BusTicket(String name) {
        super(name);
    }

    int fare() {
        return 25;
    }
}

class MetroTicket extends Ticket {
    MetroTicket(String name) {
        super(name);
    }

    int fare() {
        return 40;
    }
}
```

**Expected output**

```output
Meera 25
Rahul 40
```

Dono variables `Ticket` hain. `line()` parent ki method hai. Woh `name` padhti hai, phir `fare()` call karti hai. Bus object pe woh call `25` return karti hai. Metro object pe `40`. `super(name)` ne naam store kiya `new` ke return se pehle, constructor wala rule. Jo child `fare()` chhod de, woh compile nahi hoga jab tak woh bhi abstract na ho. Fix woh method hai jo har child pe dikhti hai. `new Ticket("Meera")` file mein nahi hai kyunki woh compile nahi hota.

Gate jisme koi abstract method nahi, phir bhi abstract ho sakti hai. Line guess karo.

```java NorthOnly.java run
public class NorthOnly {
    public static void main(String[] args) {
        // the abstract class has no abstract method and still cannot be new
        NorthGate gate = new NorthGate("north");
        System.out.println(gate.label());
    }
}

abstract class Gate {
    String name;

    Gate(String name) {
        this.name = name;
    }

    String label() {
        return name;
    }
}

class NorthGate extends Gate {
    NorthGate(String name) {
        super(name);
    }
}
```

**Expected output**

```output
north
```

`Gate` ke paas poori `label` hai aur woh abstract hai, isliye `new Gate("north")` compile nahi hota. `NorthGate` woh cheez hai jise aap construct karte ho. `super(name)` parent constructor chalata hai. `label()` inherit hai, abstract nahi. Yahan abstract ka matlab "khali gate mat banao". Iska matlab "koi method gayab hai" nahi. Gayab method tab use karo jab child ko faisla karna ho, jaise `fare`. Sirf abstract tab use karo jab category object nahi honi chahiye.

Khud try karo. Aap `class WalkTicket extends Ticket` jodte ho aur `fare` nahi likhte. Compiler kya kehta hai, aur sabse chhoti body kya hai jo `new WalkTicket("Aman")` legal kare agar fare jaan boojh kar `0` ho?

:::answer
WalkTicket compile nahi hota jab tak woh concrete class hai, kyunki fare ki body nahi. Sabse chhota fix int fare() { return 0; } hai aur constructor jo super(name) call kare. 0 return karna tab imaan daar hai jab walk ticket sach mein muft ho. Agar fare abhi pata nahi, WalkTicket ko bhi abstract mark karo aur uspe new mat karo.
:::

## Common mistakes

- Abstract class pe `new` call karna. Variable us type ka ho sakta hai. Object nahi.
- `fare` ko aisi body dena jo `0` return kare taaki class compile ho, phir har rider se kuch nahi lena.
- Concrete child pe `fare` bhoolna. Child abstract ho ya method likhe.
- Child mein `super(name)` bhoolna. Parent constructor ko phir bhi chalna hai.
- Class ko abstract mark karke tests mein `new Gate(...)` ki ummeed. Test `NorthGate` construct karta hai.
- Fare ko `Ticket` ke field mein rakhna aur har child ko `0` inherit karne dena. Method woh hai jo child badalta hai.

## Summary

- **Seedha new nahi.** Abstract class parent type hai. Object concrete child hai.
- **Chhed.** Abstract method ki body nahi hoti. Concrete child ko ek likhni padti hai.
- **Shared code.** `line()` parent pe rehti hai aur `fare()` call karti hai, isliye child ka number parent ke vakya mein aata hai.
- **Constructor ab bhi hai.** Children `super` call karte hain. Us constructor tak pahunchne ke liye abstract class pe `new` nahi karte.
- **Category.** Class bina abstract methods ke bhi abstract ho sakti hai, jab khali instance jhoot ho.

Aage aap fare ke vaade ko fields se alag karoge. Woh interface hai. Class ek se zyada implement kar sakegi.

## Practice

1. `Ticket bus = new BusTicket("Meera")` aur `Ticket metro = new MetroTicket("Rahul")`. Har `line()` kya print karti hai, aur number `line` ke andar kyun nahi likha?

:::answer
Meera 25 aur Rahul 40. line Ticket pe hai aur fare() call karti hai. BusTicket.fare 25 return karti hai aur MetroTicket.fare 40, wahi dispatch jo overridden method ka hai. Number line mein nahi kyunki dono tickets ek fare share nahi karti. new Ticket("Meera") compile nahi hota, isliye koi object nahi jiska fare khali chhuta ho.
:::

2. `Gate` abstract hai, uska constructor aur `label()` hai, aur koi abstract method nahi. `new NorthGate("north")` `label()` se kya print karta hai, aur `new Gate("north")` mein kya galat hai?

:::answer
label() north print karta hai. super(name) ne naam store kiya aur child ne label inherit kiya. new Gate("north") compile nahi hota kyunki class abstract hai, chahe har method ki body ho. Yahan abstract ka matlab category object nahi hai. Object NorthGate hai.
:::

## Interview Q&A

:::qa
Class ko abstract kyun mark karein, fare ko 0 return karwane ki jagah?
---
Concrete fare jo 0 return kare compile ho jati hai aur phir kuch charge nahi karti, jo asli ticket jaisa dikhta hai. abstract int fare() ki body nahi, isliye concrete child jo use bhool jaaye compile nahi hota. Parent pe line() phir bhi vakya bana sakti hai, kyunki woh fare() call karti hai aur object number deta hai. BusTicket 25 return karti hai. MetroTicket 40. Parent yeh jhoot nahi bolta ki woh ek hain.
:::

:::qa
Kya abstract class pe new call kar sakte ho?
---
Nahi. new Ticket("Meera") compile nahi hota. Ticket bus = new BusTicket("Meera") hota hai, kyunki variable parent type hai aur object child hai. Polymorphism ka rule nahi badla. Jo badla hai woh yeh ki aadha parent ab legal object nahi. Abstract class ka constructor ho sakta hai. Child use super se call karti hai. Abstract type pe new kuch nahi karta.
:::

:::qa
Kya class bina abstract methods ke abstract ho sakti hai?
---
Haan. Gate ke paas sirf label aur constructor hai, aur new Gate("north") phir bhi compile nahi hota. NorthGate use extend karti hai, super(name) call karti hai, aur label north print karta hai. Aisa tab karo jab type category ho jise aap kabhi akela na pakdo. Abstract method tab jodo jab har child ko chhed bharnna ho, jo fare hai, tab nahi jab aap sirf new rokna chahte ho.
:::

:::qa
Concrete child ko kya karna padta hai?
---
Use har abstract method ki body likhni padti hai jo inherit ho, aur parent ka woh constructor call karna padta hai jo parent ke paas hai. BusTicket fare likhti hai aur super(name) call karti hai. Agar fare chhoot jaaye, woh compile nahi hoti jab tak aap BusTicket ko bhi abstract na mark karo, aur phir uspe bhi new nahi. Concrete class woh hai jise aap construct kar sako. Abstract ka matlab aap nahi kar sakte.
:::

:::qa
Parent ki line child ka fare kaise dekhti hai?
---
line fare() call karti hai. Variable Ticket hai aur object BusTicket ya MetroTicket, isliye call child ki body use karti hai, jo polymorphism wale chapter ka rule hai. Parent method mein class ke naam ka switch nahi. Teesra ticket ka matlab naya child apne fare ke saath, aur jo loop line call karti hai woh nahi badalti. Interface waisa hi vaada bina fields ke rakh sakta hai, aur woh agla chapter hai.
:::
