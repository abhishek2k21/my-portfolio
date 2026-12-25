---
title: Abstract classes
slug: abstract-classes
section: java-core
description: Abstract class par seedha new nahi hota. Ismein shared state aur logic hota hai aur concrete subclasses ko abstract methods implement karne padte hain.
tags: [abstract, class, fare]
template: concept
---

## Why it matters

Agar base `Ticket` class seedha instantiate ho sake ya dummy `fare()` method `0` return kare, to `BusTicket` mein override bhoolne par silently `0` charge ho jayega. `Ticket` aur `fare()` ko `abstract` banane se yeh galti compile-time error ban jaati hai, jabki `line()` parent par share rehta hai.

Asli job mein yeh yahan dikhega: template-method base classes (shared receipt/audit formatting ya retry loops) jahan har concrete subclass apna domain-specific step deta hai.

## Definition

**`abstract` class** ek aisi parent class hai jise aap `new` se seedha instantiate nahi kar sakte.
- **Shared code:** Ismein fields, constructors (`super(...)` se call hone wale), aur concrete methods ho sakte hain.
- **`abstract` methods:** Bina body ke declare hote hain (`abstract int fare();`), jinhein har concrete subclass ko implement karna padta hai.
- **Partial hierarchy:** Jo subclass kisi `abstract` method ko unimplemented chhod de, use khud bhi `abstract` mark karna padta hai.

## How it works

### 1. Abstract Type Par `new` Nahi, Parent Variable Haan

Aap `new Ticket("Meera")` call nahi kar sakte, lekin `Ticket bus = new BusTicket("Meera");` declare kar sakte ho. Callers `Ticket` references par loop karke `line()` call karte hain bina concrete subtype jaane.

**Zero abstract methods** wali class (jaise `abstract class Gate`) ko bhi `abstract` mark kiya ja sakta hai taaki adhoori category ka direct object na ban sake.

### 2. Constructors + Template Methods (`line()` -> `fare()`)

`abstract` class mein constructors (`Ticket(String name)`) ho sakte hain jinhein subclasses `super(name)` se call karti hain. Concrete parent methods (`line()`) `abstract` methods (`fare()`) ko call kar sakte hain—runtime par dynamic dispatch child ka `fare()` chalata hai:

```text
abstract class Ticket {
    String name;
    Ticket(String name) { this.name = name; }
    abstract int fare();
    String line() { return name + " " + fare(); } // fare() child par dispatch hota hai
}
```

### 3. Abstract Class vs Concrete Class

| | `abstract` class | Concrete class |
| --- | --- | --- |
| Kya hai | Shared code + optional abstract holes wali base class | Complete class jise instantiate kar sakte hain |
| Direct `new` | Compile error | Allowed |
| Syntax | `abstract class Ticket`, `abstract int fare();` | `class BusTicket extends Ticket` |
| Common pitfall | `abstract` ki jagah dummy `return 0;` likhna | Inherited `abstract` method implement karna bhoolna |

Kaun sa chunein? Shared fields, constructors, aur template logic `abstract` parent mein rakho, aur sirf badalne wale step ko `abstract` mark karo.

## Example

Pehle, `Ticket` `name` aur `line()` share karta hai, jabki `BusTicket` aur `MetroTicket` apna `fare()` dete hain.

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

- `bus.line()` `Ticket.line()` chalata hai, jo `fare()` ko `BusTicket` (`25`) ya `MetroTicket` (`40`) par dispatch karta hai.

Agle example mein bina kisi abstract method wali `abstract` class (`Gate`) bhi `new Gate(...)` ko block karti hai.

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

- `Gate` mein sirf concrete methods hain, phir bhi `new Gate("north")` compile nahi hota—aapko `NorthGate` instantiate karna padta hai.

### Khud try karo

Agar aap `class WalkTicket extends Ticket` bina `fare()` implement kiye add karo, to compiler kya kahega, aur agar walk ticket ka fare jaan-boojh kar `0` hai to sabse chhota fix kya hoga?

:::answer
Compiler `WalkTicket` ko reject karega kyunki concrete subclass ko har inherited `abstract` method implement karna padta hai. `super(name)` call karne wala constructor aur `int fare() { return 0; }` add karo (ya agar instantiate nahi karna to `WalkTicket` ko `abstract` mark karo).
:::

## Common mistakes

- **`abstract` class par `new` call karna:** Compile nahi hota; kisi concrete subclass ko instantiate karo.
- **Parent mein dummy `return 0;`:** Compile ho jaata hai, par subclass override bhoolne par silently `0` charge karta hai; `abstract` use karo.
- **`super(...)` bhoolna:** Jab parent mein no-arg constructor na ho, tab subclasses ko `super(...)` call karna zaroori hai.
- **Subclasses mein `abstract` methods chhodna:** Har concrete subclass ko saare inherited `abstract` methods implement karne padte hain.

## Summary

- `abstract` class ko `new` se instantiate nahi kar sakte, par variables ka type abstract ho sakta hai.
- `abstract` methods bina body (`;`) ke ek contract dete hain jise har concrete subclass ko implement karna padta hai.
- Concrete parent methods (`line()`) `abstract` methods (`fare()`) ko call kar sakte hain, jo runtime par child par dispatch hote hain.
- `abstract` classes mein constructors ho sakte hain jinhein subclasses `super(...)` se call karke shared fields set karti hain.
- Zero `abstract` methods wali class ko bhi sirf direct instantiation rokne ke liye `abstract` mark kiya ja sakta hai.

Aage `Interfaces` method contracts ko class inheritance se bilkul alag karta hai—jisse ek class multiple interfaces implement kar sakti hai.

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
