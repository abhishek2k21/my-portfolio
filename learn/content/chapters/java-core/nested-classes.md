---
title: Nested classes
slug: nested-classes
section: java-core
description: Class ke andar class static nested class, non-static inner class, method ke andar local class, ya anonymous class ho sakti hai.
tags: [nested, inner, anonymous]
template: concept
---

## Why it matters

Maan lo aapke paas ek `Desk` class hai aur do chhote helpers hain: ek `Counter` jise `Desk` ka `private int cups` padhna hai, aur ek `Slip` jo bina `Desk` object ke sirf `Desk` ke naam ke neeche rehna chahta hai. In chhoti classes ko package mein alag-alag files mein failane se codebase clutter hota hai, aur `Counter` ko bahar rakhne par woh `Desk` ke `private` fields nahi padh payega.

Nesting tightly coupled helpers ko unki owning class ke andar rakhti hai—bas sahi nested form chunna zaroori hai taaki outer objects galti se memory mein na atke rahein.

## Definition

**Nested class** woh class hoti hai jo kisi doosri class ke andar declare ki jaati hai.

Outer scope se kitna tight rishta hai, iske hisab se Java **char (4)** forms deta hai: non-static **inner class** outer instance ka ek hidden reference rakhti hai aur uske `private` fields padh sakti hai; **`static` nested class** mein koi outer reference nahi hota aur woh `new Outer.Nested(...)` se banti hai; **local class** kisi method ya block ke andar declare hui named class hoti hai; aur **anonymous class** `new` expression par inline bani ek unnamed one-off implementation hoti hai.

## How it works

### Inner class `private` fields kaise padhti hai (aur memory leak kyun kar sakti hai)

Jab aap `Desk` ke andar non-static `class Counter` likhte ho, to `javac` chupchaap har `Counter` object ke andar outer `Desk` ka ek hidden reference daal deta hai. Kyunki dono classes ek hi `Desk` scope mein hain, `Counter` `Desk` ka `private int cups` seedhe padh sakta hai, aur ise banane ke liye ek `Desk` instance chahiye (`desk.counter()` ya `desk.new Counter()`).

Ab yahan ek catch hai: woh hidden outer reference `desk` ko tab tak zinda rakhta hai jab tak `Counter` zinda hai. Agar aapne inner class objects ko kisi long-lived cache, listener list, ya background thread mein rakh diya, to outer `Desk` objects garbage-collect nahi ho paate—aur yahi classic memory leak ban jaata hai.

### `static` nested classes safer default kyun hain

`static` lagate hi (`static class Slip`) woh hidden link toot jaata hai. `Desk.Slip` bilkul ek normal top-level class ki tarah behave karti hai jo bas `Desk` ke naam ke neeche grouped hai: aap bina kisi `Desk` object ke `new Desk.Slip("Meera")` bana sakte ho, aur iske paas koi implicit outer `this` nahi hota, isliye yeh khud se `Desk` ke instance fields nahi padh sakti. Lekin explicit reference ke through yeh `Desk` ke `private` members (private instance fields bhi) access *kar sakti hai*, jaise pass kiye gaye `Desk` par `desk.cups`, kyunki yeh `Desk` ke declaration scope ke andar hai.

Isliye builders (`Order.Builder`) aur helper data carriers lagbhag hamesha `static` nested classes hote hain—woh outer class ke andar saaf grouped rehte hain bina outer `this` ko memory mein roke.

### Anonymous classes, local classes, aur effectively final rule

**Local class** kisi method ya block ke andar declare ki gayi named helper class hoti hai—jab woh logic sirf usi ek method mein chahiye ho. **Anonymous class** naam bhi hata kar seedha `new Greeting() { public String hello(String name) { ... } }` expression banati hai. Dono ke liye compiler synthetic class file (jaise `AnonGreet$1.class`) banata hai. Lambdas ki tarah (ye ch40 me detail me hai, abhi sirf naam yaad rakho) local aur anonymous classes surrounding method ke sirf wahi local variables padh sakti hain jo **effectively final** hon (kabhi reassign na huye hon).

```java LocalClassDemo.java run
public class LocalClassDemo {
    public static void main(String[] args) {
        // local class captures effectively-final variable prefix
        String prefix = "ID-";
        class Formatter {
            String format(int num) {
                return prefix + num;
            }
        }
        Formatter fmt = new Formatter();
        System.out.println(fmt.format(42));
    }
}
```

**Expected output**

```output
ID-42
```

| | Inner class | `static` nested class | Local class | Anonymous class |
| --- | --- | --- | --- | --- |
| Kya hai | Ek outer instance se judi | Outer class name ke neeche grouped | Method/block ke andar named class | Bina naam ka inline one-off object |
| Syntax | `class Counter` | `static class Slip` | Method ke andar `class Formatter { ... }` | `new Greeting() { ... }` |
| Outer instance chahiye | Haan | Nahi (`new Desk.Slip(...)`) | Sirf agar non-static method mein declare ho | Sirf agar non-static method mein ho |
| Outer `private` members dikhte hain | Haan, seedhe | Haan, par instance wale sirf explicit outer reference se (implicit outer `this` nahi) | Haan (instance wale non-static context mein) | Haan (instance wale non-static context mein) |
| Common pitfall | Outer `this` hold karke memory leak | Bina reference ke outer instance fields padhne ki ummeed | Captured local variable reassign karna | Named class ki jagah lambi body likhna |

Jab tak helper ko sach mein outer instance na chahiye ho, `static` nested prefer karo, aur lambi anonymous class ke bajay named class (ya single-method interface par lambda) use karo.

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

`Counter` `desk` ka hidden reference rakhta hai, isliye `value()` bina getter ke `private` `cups` padh leta hai.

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

`new Desk.Slip("Meera")` ko koi `Desk` object nahi chahiye aur yeh bina outer `Desk` reference ke `Desk` ke instance fields access nahi kar sakti.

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

`{ ... }` block `Greeting` ki ek unnamed implementation define karke wahi ek single instance bana deta hai.

### Khud try karo

Ek `Desk` `3` cups ke saath banaya gaya hai, aur `desk.counter().value()` print hota hai. Kya output aayega, aur `cups` kiska field hai?

:::answer
`3` print hoga. `cups` `Desk` par ek `private` instance field hai, jise `Counter` isliye padh sakta hai kyunki `Counter` us `Desk` instance se judi non-static inner class hai.
:::

## Common mistakes

- Non-static inner class ke liye `new Desk.Counter()` likhna—bina outer `Desk` instance ke yeh compile nahi hota.
- `static` nested class se outer instance fields padhne ki ummeed rakhna, jabki uske paas outer `this` reference hota hi nahi.
- Aadat se har nested class ko non-static banana, jisse inner object ke outer object se zyada der zinda rehne par outer object memory mein atka rehta hai.
- Anonymous class ke dwara capture kiye gaye local variable ko reassign karna—captured locals ka effectively final hona zaroori hai.

## Summary

- Non-static inner class outer instance ka hidden reference rakhti hai aur uske `private` fields seedhe padh sakti hai.
- `static` nested class mein koi outer reference nahi hota, `new Outer.Nested()` se banti hai, aur bina outer reference ke outer instance fields nahi padh sakti.
- Builders jaise helpers ke liye `static` nested classes prefer karo jab tak outer instance sach mein zaroori na ho, taaki memory leak na ho.
- Java mein char nested forms hain: `static` nested, inner, local (method ya block ke andar named class), aur anonymous (`new Interface() { ... }`).
- Local aur anonymous classes sirf effectively final locals capture kar sakti hain; single-method interface ke liye aksar lambda anonymous class ki jagah le sakta hai.

## Practice

1. `new Desk(3).counter().value()` non-static inner class `Counter` use karta hai. Kya print hoga, aur `value()` `cups` ko kyun access kar sakta hai?

:::answer
`3`. `Counter` `Desk` ki non-static inner class hai, isliye uske paas us `Desk` instance ka hidden reference hota hai aur woh uske `private` members padh sakti hai.
:::

2. `new Desk.Slip("Meera")` ek `static` nested class use karta hai. `slip.name()` kya return karega, aur kya `Slip` `Desk` ka instance field padh sakta hai?

:::answer
`Meera`. Kyunki `Slip` `static` hai, uske paas koi implicit `Desk` reference nahi hota, isliye woh khud se `Desk` ke instance fields nahi padh sakta. Agar `Desk` object pass kiya jaye, to us reference se woh `private` fields bhi padh sakta hai.
:::

## Interview Q&A

:::qa
Inner class aur `static` nested class mein kya farak hai?
---
Non-static inner class outer object ka implicit reference rakhti hai, uske `private` instance fields padh sakti hai, aur use banane ke liye outer instance chahiye hota hai. `static` nested class mein koi outer reference nahi hota, woh independently instantiate hoti hai (`new Outer.Nested()`), aur outer instance fields (private bhi) sirf explicit outer object reference ke through access kar sakti hai.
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

:::qa
Nested classes ke char types kaun se hain, aur local class kya hoti hai?
---
Char types hain: `static` nested, inner (non-static), local, aur anonymous. Local class method ya block ke andar declare hui named class hoti hai (jaise `main` ke andar `class Formatter`); yeh sirf usi block mein dikhti hai aur sirf effectively final local variables capture kar sakti hai.
:::

### Interview me ye bolo:

- "Java mein char nested forms hote hain: `static` nested class, non-static inner class, method ke andar local class, aur anonymous class."
- "Jab outer object ke fields nahi chahiye hon tab hamesha `static` nested class banao, kyunki inner class outer instance ka hidden reference pakad kar rakhti hai."
- "Local aur anonymous classes bahar ke local variables ko tabhi padh sakti hain jab woh `final` ya effectively final hon."
