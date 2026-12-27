---
title: Abstract classes
slug: abstract-classes
section: java-core
description: Abstract class par seedha new nahi hota. Ismein shared state aur logic hota hai aur concrete subclasses ko abstract methods implement karne padte hain.
tags: [abstract, class, fare]
template: concept
---

## Why it matters

Maan lo aap ek base `Ticket` class banate ho jismein `fare()` method hai. Kyunki har ticket ka kiraya alag hota hai, aap `line()` ko compile karane ke liye `Ticket` mein dummy `int fare() { return 0; }` likh dete ho. Ab socho kal koi `class FerryTicket extends Ticket` banata hai aur `fare()` override karna bhool jaata hai—Java bina ek warning ke code compile kar dega, aur har ferry passenger muft mein safar karega.

`Ticket` aur `fare()` ko `abstract` banane se yeh chhupi hui galti seedha compile-time error ban jaati hai, aur saath hi `name` aur `line()` sabhi subclasses ko inherit bhi hote hain (constructors kabhi inherit nahi hote—subclass ka constructor `super(...)` se unhein chain karta hai).

## Definition

**`abstract` class** ek adhoori base class hai jise aap `new` ke saath seedha instantiate nahi kar sakte.

Ek `abstract` class ke andar aap shared fields, constructors (jinhein subclasses `super(...)` se call karti hain), aur concrete methods ke saath-saath bina body wale `abstract` methods (`abstract int fare();`) bhi rakh sakte ho. Har concrete subclass ko saare inherited `abstract` methods implement karne padte hain, warna use khud bhi `abstract` mark karna padta hai.

## How it works

### Bina direct `new` ke parent variables

Aap `new Ticket("Meera")` nahi likh sakte kyunki `Ticket` `abstract` hai—uske paas `fare()` ki poori body nahi hai. Lekin aap `Ticket` type ka variable bana kar usmein concrete subclass ka object zaroor rakh sakte ho: `Ticket bus = new BusTicket("Meera");`. Callers `Ticket` reference use karte hain aur unhein yeh jaanne ki zaroorat nahi hoti ki peeche kaun si concrete class hai.

Dilchasp baat yeh hai ki **zero abstract methods** wali class (jaise `abstract class Gate`) ko bhi `abstract` mark kiya ja sakta hai. Yeh tab kaam aata hai jab aap chahte ho ki koi generic `new Gate("north")` na banaye, balki sirf `NorthGate` jaisi specific subclasses hi use kare.

### Constructors aur template methods ka trace

Bhale hi aap seedha `new Ticket(...)` nahi chala sakte, phir bhi `abstract` class mein constructor ho sakta hai. Dhyaan rahe, **constructors kabhi inherit nahi hote**—jab `new BusTicket("Meera")` chalta hai, to `BusTicket` ka apna constructor `super("Meera")` se chain hokar heap par bane object ke `Ticket` wale hisse mein `name` field set karta hai.

Isse bhi badhiya baat: parent ka ek concrete method apne hi `abstract` method ko call kar sakta hai—isi pattern ko **template method** kehte hain:

```java
abstract class Ticket {
    String name;
    Ticket(String name) { this.name = name; }
    abstract int fare();
    String line() { return name + " " + fare(); } // fare() child par dispatch hota hai
}
```

Jab `bus.line()` chalta hai, to execution `Ticket.line()` ke andar jaata hai, `this.name` padhta hai, aur phir `fare()` par pahunchta hai. Kyunki memory mein `this` ek `BusTicket` object hai, dynamic dispatch `BusTicket` ke vtable se `fare()` utha kar `25` return karta hai.

| | `abstract` class | Concrete class |
| --- | --- | --- |
| Kya hai | Shared code + optional abstract holes wali base class | Complete class jise instantiate kar sakte hain |
| Direct `new` | Compile error | Allowed |
| Syntax | `abstract class Ticket`, `abstract int fare();` | `class BusTicket extends Ticket` |
| Common pitfall | `abstract` ki jagah dummy `return 0;` likhna | Inherited `abstract` method implement karna bhoolna |

(Access modifiers `private`/`protected`/`public` ch26 me detail me hai, abhi sirf naam yaad rakho.)

Shared fields, constructors, aur common skeleton (`line()`) ko `abstract` parent mein rakho, aur sirf badalne wale step (`fare()`) ko `abstract` mark karo.

## Example

Pehle dekho `Ticket` kaise `name` aur `line()` share karta hai, jabki `BusTicket` aur `MetroTicket` apna `fare()` dete hain.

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

- `bus.line()` `Ticket.line()` chalata hai, jo `"Meera"` padh kar `fare()` ko `BusTicket` (`25`) par dispatch karta hai; `metro.line()` wahi kaam `MetroTicket` (`40`) ke liye karta hai.

Agle example mein ek aisi `abstract` class (`Gate`) dekho jismein ek bhi abstract method nahi hai, phir bhi woh `new Gate(...)` ko block karti hai.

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

- `Gate` ke har method ki body likhi hai, phir bhi `new Gate("north")` compile nahi hota kyunki `Gate` `abstract` hai. Aapko `NorthGate` instantiate karna hi padega.

Aakhir mein **multi-level abstract hierarchy** dekho: beech wali abstract class ek step poora karti hai aur bacha hua step concrete child ke liye chhod deti hai.

```java MultiLevelAbstract.java run
public class MultiLevelAbstract {
    public static void main(String[] args) {
        // concrete child finishes the remaining abstract step
        ExpressPass pass = new ExpressPass("Aman");
        System.out.println(pass.summary());
    }
}

abstract class BasePass {
    String owner;
    BasePass(String owner) { this.owner = owner; }
    abstract String tier();
    abstract int fee();
    String summary() { return owner + " | " + tier() + " | " + fee(); }
}

abstract class FastPass extends BasePass {
    FastPass(String owner) { super(owner); }
    String tier() { return "fast"; }
}

class ExpressPass extends FastPass {
    ExpressPass(String owner) { super(owner); }
    int fee() { return 60; }
}
```

**Expected output**

```output
Aman | fast | 60
```

### Khud try karo

Agar aap `class WalkTicket extends Ticket` bina `fare()` implement kiye add karo, to compiler kya kahega, aur agar walk ticket ka fare jaan-boojh kar `0` hai to sabse chhota fix kya hoga?

:::answer
Compiler `WalkTicket` ko reject karega kyunki concrete subclass ko har inherited `abstract` method implement karna padta hai. `super(name)` call karne wala constructor aur `int fare() { return 0; }` add karo (ya agar instantiate nahi karna to `WalkTicket` ko `abstract` mark karo).
:::

## Common mistakes

- `abstract` class par seedha `new` call karna—compiler isse mana karta hai, isliye kisi concrete subclass ko instantiate karo.
- `abstract int fare();` ke bajay parent mein dummy `return 0;` likhna, jo compile ho jaata hai par override bhoolne par silently `0` charge karta hai.
- Jab `abstract` parent mein zero-argument constructor na ho, tab subclass ke constructor mein `super(name)` likhna bhool jaana.
- Concrete subclass mein kisi inherited `abstract` method ko bina implement kiye chhod dena aur subclass ko `abstract` bhi na mark karna.

## Summary

- `abstract` class ko `new` se instantiate nahi kar sakte, par variables ka type abstract ho sakta hai.
- `abstract` methods bina body (`;`) ke ek contract dete hain jise har concrete subclass ko implement karna padta hai.
- Concrete parent methods (`line()`) `abstract` methods (`fare()`) ko call kar sakte hain, jo runtime par child par dispatch hote hain.
- `abstract` classes mein constructors ho sakte hain jinhein subclasses `super(...)` se call karke shared fields set karti hain.
- Zero `abstract` methods wali class ko bhi sirf direct instantiation rokne ke liye `abstract` mark kiya ja sakta hai.

## Practice

1. `Ticket bus = new BusTicket("Meera");` aur `Ticket metro = new MetroTicket("Rahul");` ke liye dono `line()` kya print karenge, aur `fare` `line()` mein hardcode kyun nahi hai?

:::answer
`Meera 25` aur `Rahul 40`. `line()` `fare()` call karta hai jo har subclass ke pricing rule par dispatch hota hai; `fare()` ko `abstract` rakhne se har concrete ticket ko apna fare dena padta hai.
:::

2. `Gate` `abstract` hai jismein constructor aur concrete `label()` hai, aur koi `abstract` method nahi hai. `new NorthGate("north").label()` kya print karega, aur `new Gate("north")` invalid kyun hai?

:::answer
`north`. `new Gate("north")` compile nahi hota kyunki `abstract` class kabhi seedhe instantiate nahi ho sakti, bhale hi uske saare methods ki body likhi ho.
:::

## Interview Q&A

:::qa
Concrete parent method mein `0` return karne ke bajay `fare()` ko `abstract` kyun rakhein?
---
Concrete `return 0;` tab silently `0` charge karta rahega jab koi subclass override karna bhool jaaye. `fare()` ko `abstract` karne se bhoola hua override compile-time error ban jaata hai.
:::

:::qa
Agar `abstract` class par `new` nahi kar sakte to usmein constructor kyun hota hai?
---
Subclasses `super(...)` ke zariye us constructor ko call karti hain taaki abstract parent par declared shared fields initialize ho sakein.
:::

:::qa
Kya koi class bina kisi `abstract` method ke bhi `abstract` ho sakti hai?
---
Haan. Sirf concrete methods wali class ko `abstract` mark karne se callers general base class ko seedhe instantiate nahi kar paate aur unhein concrete subclasses use karni padti hain.
:::

:::qa
Agar subclass saare inherited `abstract` methods implement na kare to kya hota hai?
---
Us subclass ko khud bhi `abstract` declare karna padta hai (aur uspe `new` nahi chal sakta), warna compiler error dega.
:::

### Interview me ye bolo:

- "Abstract class ka `new` se direct object nahi ban sakta; yeh common state share karti hai aur `abstract` methods child classes se implement karwati hai."
- "Abstract class ka constructor inherit nahi hota, par child class bante waqt `super(...)` se call hokar parent fields set karta hai."
- "Jab related classes mein shared fields ya common template logic rakhna ho tab abstract class sahi choice hai."
