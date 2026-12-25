---
title: Nested classes
slug: nested-classes
section: java-core
description: Class ke andar class inner class (outer instance se judi), static nested class (standalone), ya anonymous class (inline one-off) ho sakti hai.
tags: [nested, inner, anonymous]
template: concept
---

## Why it matters

`Counter` jaisa helper sirf `Desk` ke context mein matlab rakhta hai, jabki `Slip` bina `Desk` instance ke sirf `Desk` ke namespace mein reh sakta hai. Nesting tightly coupled helpers ko owning class ke andar rakhti hai taaki package clutter na ho.

Asli job mein yeh yahan dikhega: builder classes (`Order.Builder` as a `static` nested class), custom iterators (inner classes), aur one-off callbacks ya comparators (lambdas se pehle anonymous classes).

## Definition

**Nested class** kisi doosri class ke andar declare ki gayi class hoti hai.
- **Inner class (non-static):** Outer object ka ek hidden reference rakhti hai, isliye outer object ke `private` fields padh sakti hai.
- **`static` nested class:** Ismein koi outer reference nahi hota; bina outer instance ke `new Outer.Nested(...)` se banti hai.
- **Anonymous class:** `new` expression par inline bani bina naam ki class (`new Greeting() { ... }`).

## How it works

### 1. Inner vs `static` Nested Classes

- **Inner (`class Counter`):** Ek `Desk` instance se judi hoti hai (`desk.counter()` ya `desk.new Counter()`). Yeh `Desk` ka `private int cups` seedhe padh sakti hai, **lekin** `Counter` ko zinda rakhne se outer `Desk` bhi memory mein rehta hai.
- **`static` nested (`static class Slip`):** `Desk` ke neeche grouped ek normal top-level class ki tarah behave karti hai. Bina `Desk` object ke `new Desk.Slip("Meera")` call karo—aur yeh `Desk` ke instance fields bina `Desk` pass kiye nahi padh sakti.

### 2. Anonymous Classes

`new Greeting() { public String hello(String name) { ... } }` ek unnamed class define karke inline ek object banati hai. Lambdas ki tarah anonymous classes bhi sirf **effectively final** local variables hi capture kar sakti hain.

### 3. Sahi Nested Form Chunna

| | Inner class | `static` nested class | Anonymous class |
| --- | --- | --- | --- |
| Kya hai | Ek outer instance se judi | Outer class name ke neeche grouped | Bina naam ka inline one-off object |
| Syntax | `class Counter` | `static class Slip` | `new Greeting() { ... }` |
| Outer instance chahiye | Haan | Nahi (`new Desk.Slip(...)`) | Sirf agar non-static method mein ho |
| Outer `private` fields dikhte hain | Haan | Nahi (sirf `static` outer members) | Haan (non-static context mein) |
| Common pitfall | Outer `this` hold karke memory leak | Outer instance fields padhne ki ummeed | Named class ki jagah lambi body likhna |

Kaun sa chunein? Jab tak helper ko sach mein outer instance na chahiye ho, `static` nested prefer karo; lambi anonymous class ke bajay named class use karo.

## Example

Pehle, inner class `Counter` `Desk` ka `private int cups` seedhe padhta hai.

```java OuterRead.java run
public class OuterRead {
    public static void main(String[] args) {
        // the inner object sees the outer field
        Desk desk = new Desk(3);
        System.out.println(desk.counter().value());
    }
}

class Desk {
    private int cups;

    Desk(int cups) {
        this.cups = cups;
    }

    Counter counter() {
        return new Counter();
    }

    class Counter {
        int value() {
            return cups;
        }
    }
}
```

**Expected output**

```output
3
```

- `Counter` `desk` ka hidden reference rakhta hai, jisse `value()` ko `private` `cups` ka direct access milta hai.

Agle example mein `static` nested class `Slip` bina kisi `Desk` instance ke banti hai.

```java StaticNest.java run
public class StaticNest {
    public static void main(String[] args) {
        // a static nested class does not need an outer object
        Desk.Slip slip = new Desk.Slip("Meera");
        System.out.println(slip.name());
    }
}

class Desk {
    static class Slip {
        private final String name;

        Slip(String name) {
            this.name = name;
        }

        String name() {
            return name;
        }
    }
}
```

**Expected output**

```output
Meera
```

- `new Desk.Slip("Meera")` ko koi `Desk` object nahi chahiye aur yeh `Desk` ke instance fields access nahi kar sakti.

Aakhiri example mein anonymous class bina class name ke inline `Greeting` implement karti hai.

```java AnonGreet.java run
public class AnonGreet {
    public static void main(String[] args) {
        // one object, no class name
        Greeting greet = new Greeting() {
            public String hello(String name) {
                return "Hello, " + name;
            }
        };
        System.out.println(greet.hello("Meera"));
    }
}

interface Greeting {
    String hello(String name);
}
```

**Expected output**

```output
Hello, Meera
```

- `{ ... }` block `Greeting` ki ek unnamed implementation define karke ek single instance banata hai.

### Khud try karo

Ek `Desk` `3` cups ke saath banaya gaya hai, aur `desk.counter().value()` print hota hai. Kya output aayega, aur `cups` kiska field hai?

:::answer
`3` print hoga. `cups` `Desk` par ek `private` instance field hai, jise `Counter` isliye padh sakta hai kyunki `Counter` us `Desk` instance se judi non-static inner class hai.
:::

## Common mistakes

- **Bina outer object ke inner class banana:** Non-static inner class ke liye `new Desk.Counter()` compile nahi hota.
- **`static` nested class se outer instance fields padhne ki ummeed:** Uske paas outer `this` reference nahi hota.
- **Har jagah non-static inner class banana:** Har inner instance outer reference hold karta hai, jo outer objects ko memory mein rok sakta hai.
- **Captured local variables mutate karna:** Anonymous classes sirf effectively final local variables hi padh sakti hain.

## Summary

- Non-static **inner class** outer instance ka hidden reference rakhti hai aur uske `private` fields padh sakti hai.
- **`static` nested class** mein koi outer reference nahi hota, `new Outer.Nested()` se banti hai, aur outer instance fields seedhe nahi padh sakti.
- Builders jaise helpers ke liye `static` nested classes default rakho taaki outer object memory mein na atke.
- **Anonymous class** inline ek unnamed one-off implementation banati hai (`new Interface() { ... }`).
- Single-method interfaces ke liye anonymous classes ko lambda expressions mein chhota kiya ja sakta hai.

Aage `Enums` type-safe fixed sets of named constants dikhayega jo apne fields aur methods bhi rakh sakte hain.

## Practice

1. `new Desk(3).counter().value()` non-static inner class `Counter` use karta hai. Kya print hoga, aur `value()` `cups` ko kyun access kar sakta hai?

:::answer
`3`. `Counter` `Desk` ki non-static inner class hai, isliye uske paas us `Desk` instance ka hidden reference hota hai aur woh uske `private` members padh sakti hai.
:::

2. `new Desk.Slip("Meera")` ek `static` nested class use karta hai. `slip.name()` kya return karega, aur kya `Slip` `Desk` ka instance field padh sakta hai?

:::answer
`Meera`. Kyunki `Slip` `static` hai, uske paas koi `Desk` reference nahi hota aur woh `Desk` ke instance fields bina `Desk` object pass kiye nahi padh sakta.
:::

## Interview Q&A

:::qa
Inner class aur `static` nested class mein kya farak hai?
---
Non-static inner class outer object ka implicit reference rakhti hai, uske `private` instance fields padh sakti hai, aur use banane ke liye outer instance chahiye hota hai. `static` nested class mein koi outer reference nahi hota, woh independently instantiate hoti hai (`new Outer.Nested()`), aur outer instance fields seedhe access nahi kar sakti.
:::

:::qa
Inner class outer class ke `private` fields ko kyun access kar sakti hai?
---
Kyunki nested classes outer class ke hi declaration scope ka hissa hoti hain, `private` outer class aur uski nested classes ke beech access nahi rokta.
:::

:::qa
Non-static inner class memory leak kab kar sakti hai?
---
Har inner class instance apne outer instance ka hidden reference hold karta hai, isliye inner objects ko long-lived cache ya collection mein rakhne se outer objects garbage-collect nahi ho paate.
:::

:::qa
Anonymous class compile hokar kya banti hai?
---
Compiler ek real `.class` file generate karta hai synthetic naam ke saath (jaise `AnonGreet$1.class`). Source-level naam na hone ke kaaran aap wahi exact class kahin aur dubara instantiate nahi kar sakte.
:::
