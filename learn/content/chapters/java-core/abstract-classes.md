---
title: Abstract classes
slug: abstract-classes
section: java-core
description: Abstract class aadha parent hai. Uspe new nahi hota. Har concrete child abstract method bharta hai.
tags: [abstract, class, fare]
template: concept
---

## Why it matters

Pichhle chapter mein humne dekha ki caller ko sirf action dikhna chahiye, andar ke steps nahi—**abstract class** Java mein us rule ko enforce karne ka pehla tool hai.

Socho agar ek base `Ticket` class bina fare ke ban sake, to bus aur metro pass dono galti se `0` print kar sakte hain aur counter kuch charge nahi karega. Har ticket ki receipt line (`name + fare`) common hai, par asli fare sirf child (`BusTicket` ya `MetroTicket`) ko pata hai. `Ticket` aur `fare()` ko `abstract` banane se koi `new Ticket(...)` nahi kar paata, aur har concrete child ko apna `fare()` likhna hi padta hai.

Interview mein yahi split poocha jaata hai: parent pe shared state aur logic, aur ek abstract contract jise child fill kare.

Asli job mein yeh yahan dikhega: sabhi ticket types ke liye ek shared receipt formatter, jahan har concrete class apna pricing rule deti hai.

## Definition

**Abstract class** ek aisi parent class hai jiska object aap seedha `new` se nahi bana sakte. Ismein fields, constructors, aur normal concrete methods ho sakte hain, aur saath hi **abstract methods**—bina body wali signatures jinhein har concrete child class ko implement karna zaroori hota hai.

Chhota example: `Ticket bus = new BusTicket("Meera");` ke baad `bus.line()` `Meera 25` print karta hai, jabki `new Ticket("Meera")` compile hi nahi hota.

## How it works

### Abstract type pe new nahi

Aap `abstract class Ticket` pe `new` nahi chala sakte, lekin `Ticket` type ka variable banakar use child object pe point kar sakte ho: `Ticket bus = new BusTicket("Meera");`. Polymorphism ki tarah aapka loop `Ticket` references pe `line()` call kar sakta hai bina yeh jaane ki woh bus hai ya metro.

Ek class tab bhi `abstract` ho sakti hai jab uske har method ki body likhi ho (jaise `abstract class Gate` jismein concrete `label()` hai)—jab parent sirf ek category dikhaye aur uska direct object banana galat ho.

### Chhed jo child bhare

`abstract int fare();` ke end mein semicolon hota hai, `{}` body nahi. Wahin `line()` concrete hai aur `name + " " + fare()` return karta hai. Jab `bus.line()` chalta hai, tab dynamic dispatch `BusTicket` ka `fare()` (`25`) call karta hai, aur `metro.line()` pe `MetroTicket` ka (`40`). Agar `fare()` ko parent pe concrete chhod kar `0` return kar diya jaata, to koi child bhool jaane par bhi code compile hokar `0` charge karta—`abstract` us galti ko compile error bana deta hai.

Jo child saare inherited abstract methods implement na kare, use khud `abstract` mark karna padta hai. Aur haan—abstract class mein **constructor ho sakta hai** (`Ticket(String name)`), jise child classes `super(name)` se call karke shared fields set karti hain, bhale hi aap `new Ticket(...)` seedha na kar sakein. (Yahan example chhota rakhne ke liye `name` package-private hai; real code mein fields `private` rakho.)

| | abstract class | concrete class |
| --- | --- | --- |
| Kya hai | Parent jismein shared code aur optional abstract methods hon | Complete class jiska object `new` se ban sake |
| Syntax | `abstract class Ticket` aur `abstract int fare();` | `class BusTicket extends Ticket` jo `fare()` likhe |
| Kab use karo | Shared state/logic jahan ek step sirf child ko pata ho | Jiska object aap sach mein `new` se banate ho |
| Speed ya memory | Abstract type ka khud koi direct instance nahi banta | Har `new` pe ek object allocate hota hai |
| Common pitfall | `new Ticket(...)` likhna (compile nahi hota) | `abstract` ki jagah dummy `return 0;` likh dena |

Kaun sa chunoon? Shared fields, constructors, aur common logic `abstract` parent pe rakho, aur sirf child-specific behaviour ko `abstract` mark karo. (Agle chapter mein **interfaces** aayenge, jo bina constructors ya instance fields ke pure contracts hote hain.)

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

Dono variables `Ticket` hain. `line()` parent ki method hai. Woh `name` padhti hai, phir `fare()` call karti hai. Bus object pe woh call `25` return karti hai. Metro object pe `40`. `super(name)` ne naam store kiya, `new` ke return se pehle. Yeh constructor wala niyam hai. Jo child `fare()` chhod de, woh compile nahi hoga jab tak woh bhi abstract na ho. Fix woh method hai jo har child pe dikhti hai. `new Ticket("Meera")` file mein nahi hai, kyunki woh compile nahi hota.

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

`Gate` ke paas poori `label` hai aur woh abstract hai, isliye `new Gate("north")` compile nahi hota. `NorthGate` woh cheez hai jise aap construct karte ho. `super(name)` parent constructor chalata hai. `label()` inherit hai, abstract nahi. Yahan abstract ka matlab "khali gate mat banao" hai. Iska matlab "koi method gayab hai" nahi. Gayab method tab use karo jab child ko faisla karna ho, jaise `fare`. Sirf abstract tab use karo jab category object nahi honi chahiye.

Khud try karo. Aap `class WalkTicket extends Ticket` jodte ho aur `fare` nahi likhte. Compiler kya kehta hai? Sabse chhoti body kya hai jo `new WalkTicket("Aman")` legal kare, agar fare jaan boojh kar `0` ho?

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

1. `Ticket bus = new BusTicket("Meera")` aur `Ticket metro = new MetroTicket("Rahul")`. Har `line()` kya print karti hai? Number `line` ke andar kyun nahi likha?

:::answer
Meera 25 aur Rahul 40. line Ticket pe hai aur fare() call karti hai. BusTicket.fare 25 return karti hai aur MetroTicket.fare 40, wahi dispatch jo overridden method ka hai. Number line mein nahi kyunki dono tickets ek fare share nahi karti. new Ticket("Meera") compile nahi hota, isliye koi object nahi jiska fare khali chhuta ho.
:::

2. `Gate` abstract hai. Uska constructor aur `label()` hai. Koi abstract method nahi. `new NorthGate("north")` `label()` se kya print karta hai? `new Gate("north")` mein kya galat hai?

:::answer
label() north print karta hai. super(name) ne naam store kiya aur child ne label inherit kiya. new Gate("north") compile nahi hota kyunki class abstract hai, chahe har method ki body ho. Yahan abstract ka matlab category object nahi hai. Object NorthGate hai.
:::

## Interview Q&A

:::qa
Class ko abstract kyun mark karein, fare ko 0 return karwane ki jagah?
---
Concrete fare jo 0 return kare compile ho jati hai aur phir kuch charge nahi karti. Woh asli ticket jaisa dikhta hai. abstract int fare() ki body nahi, isliye concrete child jo use bhool jaaye compile nahi hota. Parent pe line() phir bhi vakya bana sakti hai, kyunki woh fare() call karti hai aur object number deta hai. BusTicket 25 return karti hai. MetroTicket 40. Parent yeh jhoot nahi bolta ki woh ek hain.
:::

:::qa
Kya abstract class pe new call kar sakte ho?
---
Nahi. new Ticket("Meera") compile nahi hota. Ticket bus = new BusTicket("Meera") hota hai, kyunki variable parent type hai aur object child hai. Polymorphism ka niyam nahi badla. Jo badla hai woh yeh ki aadha parent ab legal object nahi. Abstract class ka constructor ho sakta hai. Child use super se call karti hai. Abstract type pe new kuch nahi karta.
:::

:::qa
Kya class bina abstract methods ke abstract ho sakti hai?
---
Haan. Gate ke paas sirf label aur constructor hai, aur new Gate("north") phir bhi compile nahi hota. NorthGate use extend karti hai, super(name) call karti hai, aur label north print karta hai. Aisa tab karo jab type category ho jise aap kabhi akela na pakdo. Abstract method tab jodo jab har child ko chhed bharnna ho, jo fare hai. Tab nahi jab aap sirf new rokna chahte ho.
:::

:::qa
Concrete child ko kya karna padta hai?
---
Use har abstract method ki body likhni padti hai jo inherit ho. Use parent ka woh constructor call karna padta hai jo parent ke paas hai. BusTicket fare likhti hai aur super(name) call karti hai. Agar fare chhoot jaaye, woh compile nahi hoti jab tak aap BusTicket ko bhi abstract na mark karo. Phir uspe bhi new nahi. Concrete class woh hai jise aap construct kar sako. Abstract ka matlab aap nahi kar sakte.
:::

:::qa
Parent ki line child ka fare kaise dekhti hai?
---
line fare() call karti hai. Variable Ticket hai aur object BusTicket ya MetroTicket, isliye call child ki body use karti hai. Yeh polymorphism wale chapter ka niyam hai. Parent method mein class ke naam ka switch nahi. Teesra ticket ka matlab naya child apne fare ke saath. Jo loop line call karti hai woh nahi badalti. Interface waisa hi vaada bina fields ke rakh sakta hai. Woh agla chapter hai.
:::
