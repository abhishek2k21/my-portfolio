---
title: Nested classes
slug: nested-classes
section: java-core
description: Class doosri class ke andar reh sakti hai: inner outer fields dekhti hai, static nested nahi dekhti, aur anonymous class bina naam ka ek object hai.
tags: [nested, inner, anonymous]
template: concept
---

## Why it matters

Counter sirf ek desk pe maayne rakhta hai. Use alag file nahi chahiye. Agar woh same package ki alag class ho, to bina desk ke ban sakti hai. Cup count usse judta nahi. Inner class ek outer object se judi hoti hai. Anonymous class woh ek-baar ka behaviour hai jo aap agle chapter mein lambda se likhoge. Interviewer inner aur static nested ka farak poochta hai. Woh yeh bhi poochta hai ki anonymous form phir bhi class banati hai. Asli job mein helper desk ke private cups padhta hai, aur baaki code us type ka naam nahi leta.

## Definition

Nested class woh class hai jo doosri class ke andar declare ho. Inner class non-static form hai. Woh ek outer object ka chhupa reference rakhti hai. Static nested class woh reference nahi rakhti. Anonymous class bina naam ki inner class hai, `new` ke saath likhi. English mein in teeno ko nested classes kehte hain. Chhota example: desk 3 cups se banta hai, aur `counter().value()` 3 print karta hai.

## How it works

### Inner

`Desk` ke andar `class Counter` inner class hai jab woh `static` na ho. `value` `cups` return karta hai. `cups` `Desk` pe private hai. Inner class use padh sakti hai. Yahi point hai. Inner object lambi form mein `desk.new` se banta hai. Ya desk ki method se banta hai. `counter()` yahi karti hai. `Desk` ke bina `Counter` nahi banta. Compiler outer reference daalta hai. Isliye inner object method ke baad bhi desk dekh sakta hai. Woh desk ko collect hone se rokta hai. Memory mein desk tab tak rehta hai jab tak counter rehta hai.

Inner class tab lo jab helper akela bekaar ho. Use mat lo jis type ko doosre packages khud banayein.

### Static nested

`Desk` ke andar `static class Slip` ka outer reference nahi hota. `new Desk.Slip("Meera")` bina `Desk` instance ke chalta hai. Woh `cups` nahi padh sakta jab tak aap desk na do. Use tab karo jab nested type sirf naam ho. Naam `Desk` ke neeche group hai. Woh ek desk ka nahi hai. Static nested class lambi naam wali class hai. Baaki rules ordinary class jaise hain.

### Anonymous

`new Greeting() { public String hello(String name) { ... } }` ek object banata hai. Saath mein ek bina naam ki class bhi banata hai. Jo methods aap likhte ho, wahi body hai. Wahi body ka doosra `Greeting` nahi banta, jab tak aap paste na karo. Variable ka type `Greeting` hai. Woh interface hai. Lambda isi shape ko chhota karega. Anonymous class local variable tab use kar sakti hai jab woh variable dubara assign na ho. Lambda chapter us rule ko effectively final kehta hai. Yahan sample local capture nahi karta.

Anonymous class ek tool hai. Default nahi. Named class test karna aasaan hai. Anonymous tab lo jab behaviour ek call pe ek expression ho.

| | inner | static nested | anonymous |
| --- | --- | --- | --- |
| Kya hai | Class jo ek outer object se judi ho | Class jo sirf naam se group ho | Ek object, type ka naam nahi |
| Syntax | `Desk` ke andar `class Counter` | `static class Slip` | `new Greeting() { ... }` |
| Kab use karo | Helper outer fields padhe | Helper akela khada ho | Ek call pe ek behaviour |
| Speed ya memory | Outer object ka chhupa reference | Chhupa reference nahi | Class jo compiler phir bhi banaye |
| Common pitfall | Bina desk ke banana | Ummeed ki woh `cups` dekhe | Lamba body jo named class hona chahiye |

Desk chahiye to inner lo. Sirf desk ke neeche naam hai to static nested lo. Ek jagah ek method hai to anonymous lo. Agla chapter use lambda banayega.

## Example

Counter cups dekhta hai. Line guess karo.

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

`new Desk(3)` `cups` ko 3 set karta hai. `counter()` usi desk pe chalti hai. Jo `Counter` milta hai, woh us desk se juda hai. `value` `cups` padhta hai. Field private hai, phir bhi dikhti hai. Kyunki `Counter` `Desk` ke andar hai. Ek cup wala doosra desk is counter ko nahi badalta. Chhupa reference hi link hai.

Slip ko desk nahi chahiye. Line guess karo.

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

`Desk.Slip` poora naam hai. `new Desk.Slip` `Desk` nahi banata. `name()` `"Meera"` return karta hai. `Slip` `cups` ka zikr nahi kar sakta. Outer object hai hi nahi. Yahi `Counter` se farak hai. `Counter` ko desk chahiye. `Slip` ko nahi.

Ek greeting, class ka naam nahi. Line guess karo.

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

`new Greeting()` ke baad braces class ki body hain. `hello` akeli method hai. Variable `Greeting` hai. Us anonymous class ka `new` naam se dubara nahi likh sakte. Naam hai hi nahi. `hello("Meera")` string `"Hello, Meera"` return karta hai. Lambda is block ki jagah lega jab interface ki ek method ho. Woh agla chapter hai.

Khud try karo. `Desk` 3 se banta hai, aur `counter().value()` print hota hai. Line kya hai, aur `cups` kiska field hai?

:::answer
3. cups us desk pe private hai. Counter inner class hai, isliye value use padh sakta hai. Counter us desk se bana, isliye yeh azaad counter nahi. Static nested class cups aise nahi padh sakti.
:::

## Common mistakes

- Non-static inner class ko top-level ki tarah banana, bina outer object ke.
- Static nested class jo outer instance field padhne ki koshish kare.
- Itna lamba anonymous class ki named class saaf hoti.
- Anonymous class ka naam expect karna jise dubara use karo.
- Local pakad kar use dubara assign karna. Agle chapter ka rule yahan bhi lagta hai.
- Har helper ko inner banana. Jo slip akeli khadi ho, static nested honi chahiye.

## Summary

- **Inner.** Non-static. Ek outer object. Woh outer private fields padh sakti hai.
- **Link.** Compiler chhupa reference rakhta hai. Desk nahi, to counter nahi.
- **Static nested.** Lamba naam, outer instance nahi. `new Desk.Slip` kaafi hai.
- **Anonymous.** `new Greeting() { ... }` ek object aur ek bina naam ki class hai.
- **Agli shape.** Us object ki ek method wahi hai jo lambda kam jagah mein likhega.

Aage greeting `name -> "Hello, " + name` banegi. Interface rehta hai. Class ki body jaati hai.

## Practice

1. `new Desk(3).counter().value()` inner `Counter` use karta hai. Kya print hota hai, aur `value` `cups` kyun dekh sakta hai?

:::answer
3. cups us desk ka private field hai. Inner class us desk se judi hai jisne use banaya, isliye value woh field padhta hai. Bina Desk ka Counter is shape mein compile nahi hota. Number constructor ka argument hai, static default nahi.
:::

2. `new Desk.Slip("Meera")` static nested class use karta hai. `name()` kya return karta hai, aur kya `Slip` `Desk` ka instance field padh sakta hai?

:::answer
Meera. Static nested class outer Desk nahi rakhti, isliye new Desk.Slip ko pehle desk nahi chahiye. Woh cups nahi padh sakta jab tak aap desk na do. Isliye Slip static hai aur Counter nahi.
:::

## Interview Q&A

:::qa
Inner class aur static nested class mein farak kya hai?
---
Inner class static nahi hoti. Har instance ka ek outer object se chhupa reference hota hai. Woh us object ke fields padh sakta hai, private bhi. Counter.value us Desk ke cups return karta hai jisne use banaya. Static nested class ka aisa reference nahi hota. Desk.Slip new Desk.Slip se banta hai. Woh cups nahi dekh sakta. Inner tab lo jab helper ek outer object ka ho. Static nested tab lo jab sirf naam outer type ke neeche group karna ho.
:::

:::qa
Inner class private field kyun padh sakti hai?
---
Nested class outer class ka implementation hai. private doosri top-level types ko rokta hai. Outer class ke apne nested types ko nahi rokta. cups program ke baaki hisse ke liye private rehta hai. Counter use padh sakta hai kyunki woh Desk ke andar hai. Isse cups public nahi hota. Doosri file ki class cups nahi chhu sakti.
:::

:::qa
Anonymous class compile hoke kya banta hai?
---
Compiler phir bhi class banata hai. Source use naam nahi deta. new Greeting() { ... } us class ka ek instance hai. Aap class ka naam le kar doosri copy nahi bana sakte. Variable ka type woh interface ya parent hai jo aapne new ke baad likha. Lamba anonymous body named class se test karna mushkil hai. Use chhota rakho. Jab ek method ho, lambda anonymous class ki jagah leta hai.
:::

:::qa
Chhupa outer reference problem kab hai?
---
Inner object outer object ko zinda rakhta hai. Lambi list mein rakha Counter apna Desk bhi rakhta hai. Agar yeh nahi chahiye, static nested class lo aur values pass karo. Reference yeh bhi hai ki bina outer instance ke inner class nahi banti. Compiler error yaad dilata hai. Har helper ko aadat se inner mat banao.
:::

:::qa
Yeh lambda se kaise judta hai?
---
AnonGreet ka Greeting ki ek method hai, hello. Anonymous class sirf woh method dene ke liye hai. Lambda woh method hai, class ke lambi boilerplate ke bina. Interface rehta hai. Captured locals ka effectively-final rule wahi idea hai. Agla chapter greeting ko name -> "Hello, " + name likhta hai. Named ya anonymous class tab rakho jab fields chahiye, ya ek se zyada methods.
:::
