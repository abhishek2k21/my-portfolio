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

Do ticket types ek `line()` method share karti hain, jabki har ek apna `fare()` khud deta hai. Dhyaan dein ki `new Ticket(...)` kabhi call nahi hota. Dono output lines guess karo.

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

`bus` aur `metro` dono ka variable type `Ticket` hai. Jab `Ticket` par `line()` chalta hai, toh woh `name` (`super(name)` se set) padhta hai aur `fare()` call karta hai, jo `BusTicket.fare()` (`25`) ya `MetroTicket.fare()` (`40`) ko run karta hai. Koi bhi concrete child class jo `fare()` likhna bhool jaye, woh compile nahi hogi—aur seedhe `new Ticket("Meera")` call karne par bhi compiler error dega.

Ek `abstract` class bina kisi abstract method ke bhi ho sakti hai. `NorthOnly` ka output guess karo.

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

Bhale hi `Gate` mein `label()` poori tarah likha hua hai, class ko `abstract` mark karne se `new Gate("north")` compile nahi hota, isliye aapko `NorthGate` jaisi concrete subclass ka object banana padta hai. Jab har child ko ek missing step dena ho (jaise `fare()`), tab `abstract` method use karo; aur jab parent sirf ek general category ho jiska seedha object nahi banna chahiye, tab sirf class ko `abstract` rakho.

Khud try karo. Maan lo aap `class WalkTicket extends Ticket` jodte ho aur `fare()` nahi likhte. Compiler kya kahega, aur agar walk ticket ka fare jaan-boojh kar `0` hai toh `new WalkTicket("Aman")` ko valid banane ke liye sabse chhota change kya hoga?

:::answer
Compiler `WalkTicket` ko reject kar dega kyunki har concrete subclass ko inherited `abstract` methods implement karne padte hain. Sabse chhota fix yeh hai ki `super(name)` call karne wala constructor likho aur `int fare() { return 0; }` implement karo (yeh tabhi sahi hai jab walk ticket sach mein free ho; warna `WalkTicket` ko bhi `abstract` mark karo aur uspe `new` mat chalao).
:::

## Common mistakes

- `abstract` class par seedhe `new` call karna—variable abstract type ka ho sakta hai, par object kisi concrete subclass ka hi hona chahiye.
- Code compile karwane ke liye parent mein `fare()` ko dummy `return 0;` body de dena, jisse child ke override na karne par silently `0` charge ho jaye.
- Concrete subclass mein inherited `abstract` method ko implement karna bhool jana.
- Jab abstract parent mein zero-argument constructor na ho, tab subclass constructor mein `super(name)` likhna bhool jana.
- Class ko `abstract` mark karke tests mein `NorthGate` ki jagah `new Gate(...)` chalane ki koshish karna.
- `fare` ko `Ticket` ke field mein rakh kar `0` default chhod dena, jabki har subclass ko apna `fare()` method dena chahiye.

## Summary

- **Seedha `new` nahi:** `abstract` class ka object seedhe nahi banaya ja sakta; hamesha kisi concrete subclass ko instantiate karo.
- **Abstract methods contract tay karte hain:** `abstract int fare();` har concrete child ko uski body likhne par majboor karta hai.
- **Parent par shared code:** `line()` jaise concrete methods `fare()` jaise abstract methods ko call kar sakte hain, taaki child ki value shared logic mein aa sake.
- **Constructors ab bhi chalte hain:** Subclasses abstract parent ke fields initialize karne ke liye `super(...)` call karti hain.
- **Bina abstract method ke bhi abstract:** Sirf kisi general category ka seedha instance banne se rokne ke liye bhi class ko `abstract` rakha ja sakta hai.

Agle chapter mein aap `interface` ke zariye method contract ko fields aur inheritance se bilkul alag karna seekhoge—aur ek class ek se zyada interfaces implement kar sakti hai.

## Practice

1. `Ticket bus = new BusTicket("Meera");` aur `Ticket metro = new MetroTicket("Rahul");` ke liye dono `line()` calls kya print karengi, aur fare ko `line()` ke andar hardcode kyun nahi kiya gaya?

:::answer
Yeh `Meera 25` aur `Rahul 40` print karengi. `line()` `Ticket` par ek baar likha hai aur `fare()` call karta hai, jo `BusTicket.fare()` (`25`) ya `MetroTicket.fare()` (`40`) ko chala deta hai. Fare ko `line()` mein hardcode isliye nahi kiya gaya kyunki har ticket ka pricing rule alag hai, aur `fare()` ko `abstract` rakhne se har concrete ticket ko apna fare dena hi padta hai.
:::

2. `Gate` `abstract` hai, jismein ek constructor aur concrete `label()` method hai, aur koi abstract method nahi hai. `new NorthGate("north").label()` kya print karega, aur `new Gate("north")` galat kyun hai?

:::answer
`label()` `north` print karega kyunki `NorthGate` `super("north")` call karta hai aur `label()` inherit karta hai. `new Gate("north")` compile nahi hoga kyunki `Gate` `abstract` hai—bhale hi uske saare methods ki body likhi ho, `abstract` class ko seedhe instantiate nahi kiya ja sakta.
:::

## Interview Q&A

:::qa
Concrete parent method mein `0` return karne ke bajay `fare()` ko `abstract` kyun rakhein?
---
Concrete `fare()` mein `return 0;` likhne par code compile ho jata hai aur agar koi subclass use override karna bhool jaye toh silently `0` charge hota rehta hai. `fare()` ko `abstract` banane se woh galti compile-time error ban jati hai, aur `Ticket.line()` ab bhi polymorphism ke zariye `BusTicket` aur `MetroTicket` ka asli `fare()` call kar sakta hai.
:::

:::qa
Kya aap `abstract` class par `new` call kar sakte ho?
---
Nahi—`new Ticket("Meera")` compile nahi hoga. Lekin aap `Ticket` type ka variable banakar usmein concrete subclass ka object rakh sakte ho (`Ticket bus = new BusTicket("Meera");`). `abstract` class mein constructor ho sakta hai, jise subclasses `super(...)` se call karti hain.
:::

:::qa
Kya koi class bina kisi `abstract` method ke bhi `abstract` ho sakti hai?
---
Haan. `Gate` mein sirf ek constructor aur concrete `label()` method hai, phir bhi `new Gate("north")` compile nahi hota. Aisa tab karte hain jab parent ek adhoori category ho jise sirf `NorthGate` jaisi concrete subclasses ke zariye hi banaya jana chahiye.
:::

:::qa
Ek concrete subclass ko kya karna zaroori hota hai?
---
Use parent se inherit hue har `abstract` method ki body likhni padti hai aur `super(...)` ke zariye parent constructor call karna padta hai. Agar subclass kisi `abstract` method ko bina implement kiye chhod de, toh us subclass ko bhi `abstract` declare karna padta hai.
:::

:::qa
Parent ka `line()` child ka `fare()` kaise jaanta hai?
---
`line()` `fare()` ko call karta hai, aur Java runtime par asli object ki class (`BusTicket` ya `MetroTicket`) dekh kar uska `fare()` chalata hai. Teesra ticket type jodne par sirf ek nayi subclass likhni hogi jo `fare()` implement kare—`Ticket.line()` ya caller loops ko badalne ki zaroorat nahi padegi.
:::
