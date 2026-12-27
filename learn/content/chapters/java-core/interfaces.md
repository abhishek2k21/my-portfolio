---
title: Interfaces
slug: interfaces
section: java-core
description: Interface ek method contract hai jise classes implement karti hain. Ek class kai interfaces implement kar sakti hai aur default methods inherit kar sakti hai.
tags: [interface, implements, default]
template: concept
---

## Why it matters

Ek bus ticket mein `fare()` bhi hota hai kyunki uska paisa lagta hai, aur `label()` bhi hota hai kyunki use screen par print karna hota hai. Ab socho ek gift card ya invoice bhi `Payable` ho sakta hai bina ticket ke fields share kiye, aur ek gate ya user profile `Named` ho sakta hai bina kisi fare ke. Kyunki Java ek class ko sirf **ek** parent class `extends` karne deta hai, aap ek saath `Payable` abstract class aur `Named` abstract class dono ko extend nahi kar sakte.

**Interface** is problem ko solve karta hai—yeh *class kya kar sakti hai* ko *uska parent kaun hai* se alag kar deta hai. Ek class jitne chahe utne interfaces implement kar sakti hai, aur callers concrete class jaane bina `Payable` ya `Named` par kaam kar sakte hain.

## Definition

**`interface`** method signatures ka ek pure contract hai jise koi class `implements` keyword ke saath poora karne ka vaada karti hai.

Classes ke opposite, ek class ek parent class ko `extends` aur ek saath kai interfaces ko `implements` kar sakti hai. Interface ke abstract, `default`, aur `static` methods by default `public` hote hain (sirf Java 9+ ke `private` helper methods `public` nahi hote), uske andar likha har field implicitly `public static final` constant hota hai (per-object state nahi), aur `default` methods interface ko ek concrete body dene dete hain jise implementing classes apne aap inherit kar leti hain.

## How it works

### `implements` aur `public` kyun zaroori hai

Jab `BusTicket implements Payable, Named` likhte ho, to woh `fare()` aur `label()` dono ki body dene ka vaada karta hai. Notice karo ki interface ke andar aap sirf `int fare();` likhte ho, `public` nahi—kyunki abstract interface methods by default `public` hote hain.

Lekin jab aap `BusTicket` ke andar woh method likhte ho aur `public` lagana bhool jaate ho, to uski visibility package-private ho jaati hai. Java kabhi bhi overriding ya implementing method ko visibility kam karne ki permission nahi deta, isliye `javac` tab tak compile nahi karega jab tak aap `public int fare()` na likho:

```java
class BusTicket implements Payable, Named {
    public int fare() { return 25; }     // public hona zaroori hai
    public String label() { return "bus"; }
}
```

Parent classes ki tarah `Payable card = new BusTicket();` mein bhi polymorphism chalta hai. Variable type `Payable` tay karta hai kya compile hoga, isliye `card` `fare()` aur `slip()` call kar sakta hai, par `label()` nahi—kyunki `label()` `Named` ka hai, `Payable` ka nahi.

### `default`, `static`, `private` methods, aur diamond problem

Shuruat mein interfaces mein sirf abstract method signatures hote the. Modern Java ne teen cheezein jodi hain:
- **`default` methods** (Java 8) taaki interface purani classes ko tode bina reusable behavior de sake.
- **`static` methods** (Java 8) helper utilities ke liye jo `InterfaceName.helper()` se call hoti hain.
- **`private` methods** (Java 9) taaki ek hi interface ke kai `default` methods common helper logic share kar sakein.

Agar ek class **do interfaces** implement kare jinmein same `default` method ho (**diamond problem**), to `javac` guess nahi karta—class ko method override karke `InterfaceName.super.method()` se explicitly batana padta hai:

```java DiamondFix.java run
public class DiamondFix {
    public static void main(String[] args) {
        // explicit override resolves conflicting default methods
        Receipt r = new Receipt();
        System.out.println(r.tag());
        System.out.println(Printable.kind());
    }
}

interface Printable {
    default String tag() { return "print"; }
    static String kind() { return "doc"; }
}

interface Exportable {
    default String tag() { return "export"; }
}

class Receipt implements Printable, Exportable {
    @Override
    public String tag() {
        return Printable.super.tag() + "+" + Exportable.super.tag();
    }
}
```

**Expected output**

```output
print+export
doc
```

Interfaces mein constructors nahi hote aur woh per-object instance fields nahi rakh sakte. Agar aap `interface Fare` ke andar `int BUS = 25;` likhte ho, to Java use `public static final int BUS = 25;` maanta hai—ek shared constant jise `Fare.BUS` se padhte hain, aur `Fare.BUS = 30;` likhne par compile error aata hai.

| | `abstract class` | `interface` |
| --- | --- | --- |
| Kya hai | Fields, constructors, aur methods wali base class | Pure capability contract (bina instance fields ke) |
| Multiple inheritance | Sirf 1 `extends` allowed | Kai `implements` allowed |
| Fields | Instance fields allowed | Sirf `public static final` constants |
| Common pitfall | Do classes `extends` karne ki koshish | Implemented methods par `public` bhoolna |

Jab subclasses ko common instance fields aur constructor setup (`super(...)`) share karna ho, tab `abstract class` lo; aur jab alag-alag classes mein koi shared capability dikhani ho, tab `interface` use karo.

## Example

Pehle dekho `BusTicket` do interfaces (`Payable` aur `Named`) implement karta hai aur `Payable` ka `default` `slip()` method inherit karta hai.

```java PaySlip.java run
public class PaySlip {
    public static void main(String[] args) {
        // one class, two interfaces, and a default slip
        BusTicket bus = new BusTicket();
        System.out.println(bus.fare());
        System.out.println(bus.label());
        System.out.println(bus.slip());
    }
}

interface Payable {
    int fare();

    default String slip() {
        return "fare " + fare();
    }
}

interface Named {
    String label();
}

class BusTicket implements Payable, Named {
    public int fare() {
        return 25;
    }

    public String label() {
        return "bus";
    }
}
```

**Expected output**

```output
25
bus
fare 25
```

- `BusTicket` ne `slip()` kahin nahi likha. Woh `Payable` ka `default` `slip()` inherit karta hai, jo runtime par `BusTicket` par `fare()` call karke `25` laata hai.

Agle example mein dekho `Payable` variable `fare()` aur `slip()` ko polymorphically kaise expose karta hai.

```java PayRef.java run
public class PayRef {
    public static void main(String[] args) {
        // the variable is the interface; fare and slip are on it
        Payable card = new BusTicket();
        System.out.println(card.fare());
        System.out.println(card.slip());
    }
}

interface Payable {
    int fare();

    default String slip() {
        return "fare " + fare();
    }
}

class BusTicket implements Payable {
    public int fare() {
        return 25;
    }
}
```

**Expected output**

```output
25
fare 25
```

- `card` ka type `Payable` hai, isliye `javac` `fare()` aur `slip()` allow karta hai. Runtime par JVM `fare()` ko `BusTicket` par dispatch karta hai.

Aakhiri example mein dekho `Fare.BUS` kaise ek implicit `public static final` constant ki tarah kaam karta hai, aur Java 9+ ka `private` interface method `default` methods ke beech common logic kaise share karta hai.

```java FareBoard.java run
public class FareBoard {
    public static void main(String[] args) {
        // BUS is a public static final constant; private helpers serve default methods
        System.out.println(Fare.BUS);
        BusTicket bus = new BusTicket();
        System.out.println(bus.fare());
        System.out.println(bus.summary());
        System.out.println(bus.receipt());
    }
}

interface Fare {
    int BUS = 25;

    int fare();

    default String summary() {
        return format("Fare", fare());
    }

    default String receipt() {
        return format("Paid", fare());
    }

    private String format(String prefix, int amount) {
        return prefix + ": " + amount;
    }
}

class BusTicket implements Fare {
    public int fare() {
        return BUS;
    }
}
```

**Expected output**

```output
25
25
Fare: 25
Paid: 25
```

- `Fare.BUS` seedha `Fare` interface par rehta hai, har `BusTicket` object ke andar nahi. Har object ki apni state implementing classes mein hi rakhi jaati hai.

### Khud try karo

`Payable card = new BusTicket();` diya hai (jahan `BusTicket` `Named` implement nahi karta). Kya `card.slip()` compile hoga, aur kya `card.label()` compile hoga?

:::answer
`card.slip()` compile hoga aur `fare 25` print karega kyunki `slip()` `Payable` par `default` method hai. `card.label()` compile nahi hoga kyunki `label()` `Payable` par declared nahi hai.
:::

## Common mistakes

- Implemented interface methods par `public` lagana bhool jaana—abstract interface methods implicitly `public` hote hain, isliye `public` chhodne par visibility package-private ho jaati hai aur code compile nahi hota.
- Seedha `new Payable()` call karne ki koshish karna; interfaces par `new` nahi chalta, kisi implementing class ka object banana padta hai.
- Interface ke andar `int BUS = 25;` ko har object ka alag field samajhna, jabki woh `public static final` constant hota hai.
- `Payable` reference par kisi doosre interface (`Named.label()`) ka method call karna; compiler ko sirf `Payable` par declared methods dikhte hain.
- Do interfaces mein same `default` method hone par (diamond problem) bina override aur `InterfaceName.super.method()` ke compile karne ki koshish karna.
- Interface ke `static` method ko `InterfaceName.method()` ki jagah implementing class ya object par call karna, ya interface ke `private` helper ko bahar se call karne ki koshish karna.

## Summary

- `interface` method contract define karta hai; classes `implements` aur `public` methods ke saath use fulfill karti hain.
- Ek class sirf ek class ko `extends` par kai interfaces ko `implements` kar sakti hai.
- Reference type (`Payable`) tay karta hai kya compile hoga; runtime object tay karta hai kaun si body chalegi.
- Interfaces mein `default` methods (Java 9+ mein `private` helpers ke saath internal logic share karne ke liye) aur `static` utility methods ho sakte hain; do interfaces mein same `default` method aane par (diamond problem) override karke `InterfaceName.super.method()` se resolve karo.
- Interface ke andar har field implicitly `public static final` (shared constant) hota hai.

## Practice

1. `BusTicket` `Payable` aur `Named` implement karta hai, jahan `fare()` `25`, `label()` `"bus"`, aur `slip()` `Payable` se inherited hai. `bus.fare()`, `bus.label()`, aur `bus.slip()` kya print karenge?

:::answer
`25`, `bus`, aur `fare 25`. `fare()` aur `label()` `BusTicket` ke `public` methods chalate hain; `slip()` `Payable` ka `default` method chalata hai jo `fare()` call karta hai.
:::

2. `interface Fare` `int BUS = 25;` declare karta hai. `Fare.BUS` kya print karega, aur `Fare.BUS = 30;` chalane par kya hoga?

:::answer
`Fare.BUS` `25` print karega, aur `Fare.BUS = 30;` compile nahi hoga kyunki interface fields implicitly `public static final` hote hain.
:::

## Interview Q&A

:::qa
`abstract class` ke bajay `interface` kab use karein?
---
Alag-alag classes mein shared capability define karne ke liye `interface` use karo (khaas kar jab classes ko multiple capabilities chahiye hon). `abstract class` tab lo jab subclasses ko common instance fields, state, aur constructors (`super(...)`) share karne hon.
:::

:::qa
Implemented interface methods ko `public` mark karna zaroori kyun hai?
---
Abstract interface methods implicitly `public` hote hain (sirf Java 9+ ke `private` helper methods nahi). Implementing class mein `public` chhodne se package-private visibility milti hai, jo access kam karti hai aur compile error deti hai.
:::

:::qa
Interface mein `default` method kya hota hai?
---
`default` method interface ke andar concrete body deta hai taaki implementing classes use automatically inherit kar sakein (aur chahein to override karein), jisse interface safely evolve ho sakta hai.
:::

:::qa
Interface ke andar declare kiye gaye field par kaun se modifiers hote hain?
---
Interface ka har field implicitly `public static final` hota hai—ek shared constant, kabhi per-object instance field nahi.
:::

### Interview me ye bolo:

- "Interface ek capability contract deta hai; ek class sirf ek class `extends` kar sakti hai par multiple interfaces `implements` kar sakti hai."
- "Java 8+ mein `default` aur `static` methods aur Java 9+ mein `private` interface helper methods likhe ja sakte hain."
- "Agar do interfaces mein same `default` method ho, to implementing class ko override karke `InterfaceName.super.method()` se conflict Todna padta hai."
