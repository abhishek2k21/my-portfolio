---
title: Nested classes
slug: nested-classes
section: java-core
description: Class doosri class ke andar reh sakti hai: inner outer fields dekhti hai, static nested nahi dekhti, aur anonymous class bina naam ka ek object hai.
tags: [nested, inner, anonymous]
template: concept
---

## Why it matters

Ek counter tabhi matlab rakhta hai jab woh kisi desk se juda ho, isliye use alag file ki zaroorat nahi hoti. Agar aap use same package mein ek alag class bana dein, toh koi bhi bina desk ke counter bana lega aur cup count ka rishta toot jayega. Inner class ek outer object se judi rehti hai, jabki anonymous class aapko ek-baar ka behaviour turant likhne deti hai—yahi roop agle chapter mein lambda banega. Interview mein inner aur static nested class ka farak aksar poocha jata hai, aur yeh bhi ki anonymous class phir bhi ek asli class kyun banati hai. Asli job mein ek chhota helper desk ke `private` cups padh leta hai, aur baaki code ko us helper type ka naam lene ki zaroorat nahi padti.

## Definition

Nested class woh class hoti hai jo kisi doosri class ke andar declare ki jaaye. Iska non-static roop inner class kehlata hai, aur uske paas apne outer object ka ek chhupa hua reference hota hai. Static nested class mein woh reference nahi hota. Anonymous class bina naam ki ek inner class hoti hai jise seedha `new` ke saath likha jata hai. English mein in teeno ko nested classes kehte hain.

Chhota example: 3 cups ke saath bana ek `Desk` jab `counter().value()` chalata hai, toh `3` print hota hai.

## How it works

### Inner

`Desk` ke andar `class Counter` agar `static` na ho, toh woh ek inner class hai. `value` method `cups` return karta hai, aur halanki `cups` `Desk` par `private` hai, inner class use padh sakti hai—yahi iska main fayda hai. Inner object ko bahar se `desk.new Counter()` likh kar banaya jata hai, ya phir desk ke kisi method jaise `counter()` se return karaya jata hai. Bina `Desk` ke `Counter` nahi ban sakta: compiler khud outer reference jod deta hai, jiski wajah se inner object method khatam hone ke baad bhi desk ko dekh sakta hai. Lekin iska matlab yeh bhi hai ki jab tak counter memory mein zinda rahega, desk bhi garbage collect nahi hoga.

Inner class tabhi banayein jab helper akela koi matlab na rakhta ho. Aisi class ko inner mat banayein jise doosre packages khud create karne wale hon.

### Static nested

`Desk` ke andar `static class Slip` ke paas koi outer reference nahi hota. `new Desk.Slip("Meera")` bina kisi `Desk` instance ke chal jata hai, aur yeh `cups` ko tab tak nahi padh sakta jab tak aap `Desk` ko alag se pass na karein. Ise tab use karein jab nested type ko sirf naam ke liye `Desk` ke neeche group karna ho aur woh kisi ek desk object ka hissa na ho. Lambe naam ke alawa, iske baaki saare rules ek normal class jaise hi hote hain.

### Anonymous

`new Greeting() { public String hello(String name) { ... } }` likhne se ek object banta hai aur saath mein ek bina naam ki class bhi generate hoti hai. Braces ke andar likhe methods hi uski body hote hain, aur aap bina code copy-paste kiye usi anonymous class ka doosra object nahi bana sakte. Variable ka type `Greeting` interface hota hai, aur agle chapter mein lambda isi syntax ko chhota karega. Anonymous class kisi local variable ko tabhi use kar sakti hai jab us variable ki value dubara change na ki jaaye—jise lambda chapter mein effectively final kaha jata hai—halanki is example mein koi local variable capture nahi ho raha hai.

Anonymous class ek tool hai, koi default aadat nahi. Named class ko test karna zyada aasaan hota hai, isliye anonymous class sirf tab use karein jab ek jagah par ek chhota behaviour likhna ho.

| | inner | static nested | anonymous |
| --- | --- | --- | --- |
| Kya hai | Class jo ek outer object se judi ho | Class jo sirf naam se group ho | Ek object, type ka naam nahi |
| Syntax | `Desk` ke andar `class Counter` | `static class Slip` | `new Greeting() { ... }` |
| Kab use karo | Helper outer fields padhe | Helper akela khada ho | Ek call pe ek behaviour |
| Speed ya memory | Outer object ka chhupa reference | Chhupa reference nahi | Class jo compiler phir bhi banaye |
| Common pitfall | Bina desk ke banana | Ummeed ki woh `cups` dekhe | Lamba body jo named class hona chahiye |

Agar helper ko desk ki zaroorat hai, toh inner class chunein. Agar sirf `Desk` ke neeche naam group karna hai, toh static nested lein. Agar ek jagah par ek hi chhota method chahiye, toh anonymous class use karein—jise agla chapter lambda bana dega.

## Example

Inner class `Counter` `Desk` ke private `cups` field ko seedhe padh sakta hai. Output guess karo.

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

`new Desk(3)` `cups` ko `3` set karta hai, aur `desk.counter()` ek `Counter` return karta hai jo us specific `Desk` object se juda hota hai. Bhale hi `cups` `Desk` par `private` hai, `Counter.value()` use seedhe padh sakta hai kyunki `Counter` `Desk` ki inner class hai. Agar aap ek doosra `Desk` alag count ke saath banayein toh uska asar is `Counter` par nahi padega, kyunki har inner object apne outer object ka ek chhupa reference rakhta hai.

Agle example mein ek `static` nested class (`Slip`) ko kisi `Desk` object ki zaroorat nahi hai. Output guess karo.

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

`new Desk.Slip("Meera")` bina koi `Desk` banaye ek `Slip` banata hai, aur `slip.name()` `Meera` print karta hai. `Counter` ke ulta, `Slip` `Desk` ke `cups` jaise instance fields ko nahi padh sakta kyunki uske paas koi chhupa outer reference nahi hota.

Teesre example mein ek anonymous class bina kisi class naam ke seedhe `Greeting` interface implement karti hai. Output guess karo.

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

`new Greeting()` ke baad likha `{ ... }` block ek bina naam ki class ki body banata hai jo `hello` implement karti hai, aur uska ek object `greet` mein store hota hai. Kyunki is class ka koi naam nahi hai, aap ise kahin aur naam lekar dubara instantiate nahi kar sakte. Jab interface mein `Greeting` ki tarah sirf ek hi method ho, toh ek lambda expression is poore anonymous class block ko chhota kar sakta hai.

Khud try karo. Ek `Desk` `3` cups ke saath banaya gaya hai, aur `desk.counter().value()` print kiya jata hai. Output kya aayega, aur `cups` kiska field hai?

:::answer
Output `3` aayega. `cups` us `Desk` object ka `private` instance field hai, aur `Counter.value()` use isliye padh sakta hai kyunki `Counter` ek non-static inner class hai jo us `Desk` instance se judi hui hai. Ek `static` nested class bina `Desk` reference pass kiye `cups` ko nahi padh sakti.
:::

## Common mistakes

- Non-static inner class ko bina outer `Desk` object ke seedhe (`new Desk.Counter()`) banane ki koshish karna.
- Yeh ummeed rakhna ki `static` nested class bina outer object pass kiye outer class ke instance fields padh legi.
- Itni lambi aur kai methods wali anonymous class likhna jahan ek named class zyada saaf aur test karne mein aasaan hoti.
- Yeh maan lena ki anonymous class ko uske naam se code mein kahin aur bhi reuse kiya ja sakta hai.
- Anonymous class ke andar capture kiye gaye local variable ko dubara assign karna (captured locals effectively final hone chahiye).
- Har helper ko aadat se inner class bana dena; agar use outer object ki state nahi chahiye toh use `static` nested rakhein.

## Summary

- **Inner class (non-static):** Ek chhupe reference ke zariye ek outer object se judi hoti hai aur uske `private` fields padh sakti hai.
- **Outer instance zaroori:** Bina `Desk` object ke aap `Counter` nahi bana sakte.
- **Static nested class:** Outer class ke naam ke neeche group hoti hai (`new Desk.Slip(...)`), jismein koi outer reference nahi hota aur outer instance fields ka access nahi hota.
- **Anonymous class:** `new Greeting() { ... }` ek bina naam ki class define karke turant uska ek object banati hai.
- **Lambdas ka rasta:** Jab anonymous class sirf ek method wale interface ko implement kare, toh lambda wahi kaam kam code mein kar deta hai.

Aage aap dekhenge ki kaise `Greeting` jaisa single-method interface anonymous class ke boilerplate ke bina seedhe lambda (`name -> "Hello, " + name`) se likha ja sakta hai.

## Practice

1. `new Desk(3).counter().value()` non-static inner class `Counter` use karta hai. Kya print hoga, aur `value()` `cups` ko kyun dekh sakta hai?

:::answer
Yeh `3` print karega. `cups` `Desk` par ek `private` instance field hai, aur kyunki `Counter` us `Desk` se bani ek inner class hai, isliye uske paas uska chhupa reference hota hai aur woh `private` members ko padh sakta hai.
:::

2. `new Desk.Slip("Meera")` ek `static` nested class use karta hai. `slip.name()` kya return karega, aur kya `Slip` `Desk` ka instance field padh sakta hai?

:::answer
`slip.name()` `Meera` return karega. Kyunki `Slip` `static` hai, uske paas kisi `Desk` instance ka reference nahi hota—isliye aap ise seedhe `new Desk.Slip("Meera")` se bana sakte ho, aur jab tak koi `Desk` object pass na kiya jaye yeh `Desk` ke instance fields nahi padh sakta.
:::

## Interview Q&A

:::qa
Inner class aur `static` nested class mein kya farak hai?
---
Non-static inner class ke paas apne outer object ka ek chhupa reference hota hai, isliye woh outer object ke instance fields (`cups` jaise `private` fields samet) padh sakti hai aur use banane ke liye outer instance zaroori hota hai. `static` nested class mein koi outer reference nahi hota—aap ise bina `Desk` ke `new Desk.Slip(...)` se bana sakte ho, aur yeh `Desk` ke instance fields seedhe access nahi kar sakti.
:::

:::qa
Inner class outer class ka `private` field kyun padh sakti hai?
---
Nested classes ko outer class ki apni implementation ka hissa maana jata hai. `private` bahar ki classes ko access karne se rokta hai, usi outer class ke andar likhi nested classes ko nahi.
:::

:::qa
Anonymous class compile hoke kya banti hai?
---
Compiler uske liye bhi ek asli `.class` file generate karta hai (ek compiler-generated naam ke saath), bhale hi source code mein uska koi naam na ho. Kyunki source mein uska naam nahi hota, aap bina block dubara likhe us class ka doosra object kahin aur nahi bana sakte.
:::

:::qa
Inner class ka chhupa outer reference kab problem ban sakta hai?
---
Kyunki har inner class instance apne outer object ka reference hold karke rakhta hai, isliye inner objects ko kisi lambi-chalne wali list mein store karne se unke outer `Desk` objects garbage collect nahi ho paate. Agar helper ko outer instance ki zaroorat nahi hai, toh `static` nested class use karein.
:::

:::qa
Anonymous classes lambda expressions se kaise judi hain?
---
Jab koi anonymous class ek single-abstract-method interface (jaise `Greeting.hello`) implement karti hai, toh lambda expression (`name -> "Hello, " + name`) bina class boilerplate ke wahi behaviour deta hai, aur captured local variables ke effectively final hone ka rule bhi share karta hai. Jab fields ya ek se zyada methods chahiye hon, tab named ya anonymous class use karein.
:::
