---
title: Interfaces
slug: interfaces
section: java-core
description: Interface ek method contract hai jise classes implement karti hain. Ek class kai interfaces implement kar sakti hai aur default methods inherit kar sakti hai.
tags: [interface, implements, default]
template: concept
---

## Why it matters

Ek bus ticket mein `fare()` bhi hota hai aur `label()` bhi. Kyunki Java mein ek class sirf **ek** parent class ko `extends` kar sakti hai, dono ko abstract class banane se multiple-inheritance ki problem aati hai.

**Interfaces** ke saath ek hi class `Payable` aur `Named` dono implement kar sakti hai—jisse payment service kisi bhi `Payable` (bus ticket, gift card, invoice) ko bina base class se couple hue process kar sakti hai.

Asli job mein yeh yahan dikhega: service contracts (`PaymentGateway`, `NotificationSender`, `Repository`) jo business logic ko concrete implementations se decouple karte hain.

## Definition

**`interface`** method signatures ka ek contract hai jise classes `implements` se fulfill karti hain.
- **Multiple implementation:** Ek class ek class ko `extends` aur kai interfaces ko `implements` kar sakti hai.
- **Implicitly `public`:** Interface ke saare methods by default `public` hote hain, isliye implementing methods par `public` likhna zaroori hai.
- **`default` methods:** Concrete body rakh sakte hain taaki implementing classes bina dubara likhe inherit kar sakein.
- **Sirf constants:** Interface ke andar likha har field implicitly `public static final` hota hai (kabhi per-object state nahi).

## How it works

### 1. `implements` aur Zaroori `public`

Interface ka har method implicitly `public` hota hai. Implementing class mein `public` chhodne se visibility package-private ho jaati hai aur code compile nahi hota:

```text
class BusTicket implements Payable, Named {
    public int fare() { return 25; }     // public hona zaroori hai
    public String label() { return "bus"; }
}
```

Parent classes ki tarah `Payable card = new BusTicket();` mein polymorphism chalta hai—`card` `fare()` aur `slip()` call kar sakta hai, par `label()` nahi (jo `Named` par hai).

### 2. `default` Methods aur Interface Constants

- **`default` methods:** `default String slip() { return "fare " + fare(); }` implementing classes ko reusable body deta hai jise woh inherit ya override kar sakti hain.
- **Constants (`public static final`):** Interface mein `int BUS = 25;` likhne se ek shared constant (`Fare.BUS`) banta hai, instance field nahi. `Fare.BUS = 30;` compile nahi hoga.

### 3. `abstract class` vs `interface`

| | `abstract class` | `interface` |
| --- | --- | --- |
| Kya hai | Fields, constructors, aur methods wali base class | Pure capability contract (bina instance fields ke) |
| Multiple inheritance | Sirf 1 `extends` allowed | Kai `implements` allowed |
| Fields | Instance fields allowed | Sirf `public static final` constants |
| Common pitfall | Do classes `extends` karne ki koshish | Implemented methods par `public` bhoolna |

Kaun sa chunein? Shared state aur constructors (`super(...)`) ke liye `abstract class` lo; alag-alag classes mein capability share karne ke liye `interface` lo.

## Example

Pehle, `BusTicket` do interfaces (`Payable` aur `Named`) implement karta hai aur `Payable` ka `default` `slip()` method inherit karta hai.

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

- `slip()` `Payable` se inherit hota hai aur `BusTicket` par dynamically `fare()` call karta hai.

Agle example mein `Payable` variable `fare()` aur `slip()` ko polymorphically expose karta hai.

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

- `card` ka type `Payable` hai, isliye woh sirf `Payable` par declared methods hi call kar sakta hai.

Aakhiri example mein `Fare.BUS` implicitly `public static final` hai.

```java FareBoard.java run
public class FareBoard {
    public static void main(String[] args) {
        // BUS is a public static final constant on the interface
        System.out.println(Fare.BUS);
        BusTicket bus = new BusTicket();
        System.out.println(bus.fare());
    }
}

interface Fare {
    int BUS = 25;

    int fare();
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
```

- `Fare.BUS` interface par ek shared constant hai; har object ki apni values implementing classes mein rehti hain.

### Khud try karo

`Payable card = new BusTicket();` diya hai (jahan `BusTicket` `Named` implement nahi karta). Kya `card.slip()` compile hoga, aur kya `card.label()` compile hoga?

:::answer
`card.slip()` compile hoga aur `fare 25` print karega kyunki `slip()` `Payable` par `default` method hai. `card.label()` compile nahi hoga kyunki `label()` `Payable` par declared nahi hai.
:::

## Common mistakes

- **Implemented methods par `public` chhodna:** Interface methods implicitly `public` hote hain, isliye package-private implementation compile nahi hoti.
- **`new Payable()` call karna:** Interfaces seedhe instantiate nahi ho sakte; implementing class ka object banao.
- **Interface fields ko instance state samajhna:** `int BUS = 25;` `public static final` hota hai, per-object field nahi.
- **Doosre interface ka method call karna:** `Payable` reference `Named.label()` call nahi kar sakta.

## Summary

- `interface` method contract define karta hai; classes `implements` aur `public` methods ke saath use fulfill karti hain.
- Ek class sirf ek class ko `extends` par kai interfaces ko `implements` kar sakti hai.
- Reference type (`Payable`) tay karta hai kya compile hoga; runtime object tay karta hai kaun si body chalegi.
- `default` methods interfaces ko reusable concrete behavior dene dete hain bina purani implementations tode.
- Interface ke andar har field implicitly `public static final` (shared constant) hota hai.

Aage `Packages and Access` batayega ki packages aur visibility modifiers (`public`, `protected`, package-private, `private`) folders ke beech access kaise control karte hain.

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
Interface methods implicitly `public` hote hain. Implementing class mein `public` chhodne se package-private visibility milti hai, jo access kam karti hai aur compile error deti hai.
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
