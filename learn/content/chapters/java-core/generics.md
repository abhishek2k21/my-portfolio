---
title: Generics
slug: generics
section: java-core
description: Generics <T> aur bounds (<T extends Comparable<T>>) ke saath compile-time type safety dete hain, jabki type erasure runtime par <T> hata deta hai.
tags: [generics, erasure, bounds]
template: concept
---

## Why it matters

Java 5 se pehle `List` ya `Box` sirf `Object` rakhta tha. Iska matlab tha ki agar aapke paas naamo ki list hai aur usmein galti se `86` ghus gaya, to compiler ek shabd nahi bolta tha—code compile hota, chal jaata, aur phir runtime par jab aap `String` mein cast karte to `ClassCastException` se crash ho jaata.

Generics is error ko runtime se utha kar compile time par le aate hain. Jab aap `Box<String>` likhte ho, to compiler andar jaane aur bahar aane wali har value check karta hai aur `86` ko code chalne se pehle hi rok deta hai.

## Definition

**Generics** aapko angle brackets (`<T>`) ki madad se classes, interfaces, aur methods ko type-parameterize karne dete hain.

Alag-alag `StringBox`, `IntegerBox`, aur `OrderBox` likhne ke bajay aap ek baar `Box<T>` likhte ho aur use karte waqt asli type bata dete ho. Compiler compile time par types check karta hai, `get()` par casts khud laga deta hai, aur phir **type erasure** ke zariye runtime bytecode se `<T>` hata deta hai. Aap `<T extends Comparable<T>>` jaise bounds laga kar `T` ko restrict bhi kar sakte ho taaki generic methods `compareTo()` call kar sakein.

## How it works

### Raw types khatarnak kyun hain aur `<T>` kya theek karta hai

Maan lo aapne `class Box<T>` banayi jisme `private final T value;` hai. Jab koi `Box<String> box = new Box<String>("Meera");` banata hai, to compiler us variable ke liye `T` ko `String` par lock kar deta hai. Ab `box.get()` seedha `String` deta hai—koi manual `(String)` cast nahi lagana padta.

Ab iski tulna bina `<>` wale raw `Box` (ya raw `ArrayList`) se karo. Java raw types ko sirf isliye allow karta hai taaki Java 5 se pehle ka purana code toot na jaaye, par isse compile-time type checking poori tarah band ho jaati hai. Har cheez wapas `Object` ban jaati hai aur wahi `ClassCastException` wala khatra laut aata hai.

### Type erasure ko step by step trace karna

Yahan ek aisi baat hai jo aksar logon ko surprise karti hai: generics sirf **compile-time** ka check hai. Dekho `javac` peeche karta kya hai jab woh `Box<String>` aur `Box<Integer>` compile karta hai:

1. **Type check:** `javac` check karta hai ki `new Box<String>("Meera")` ko `String` hi mile aur `new Box<String>(86)` ko reject kar deta hai.
2. **Casts lagana:** Jahan bhi aap `box.get()` call karte ho, `javac` chupchaap bytecode mein `(String)` cast daal deta hai.
3. **`<T>` mitana:** `javac` `<T>` ko hata deta hai. Compiled `.class` file mein `Box<String>` aur `Box<Integer>` dono runtime par ek hi `Box` class share karte hain, jahan `T` `Object` (ya apne upper bound) mein badal jaata hai.

Kyunki runtime par `<T>` bachta hi nahi, teen cheezein compile nahi hoti:
- Aap `Box<T>` ke andar `new T()` nahi likh sakte—JVM ko pata hi nahi hoga kaun si class ka constructor chalana hai. Object bahar se constructor mein pass karo.
- Aap `box instanceof Box<String>` nahi likh sakte—runtime par woh sirf `Box` hai.
- Aap ek hi class mein `process(Box<String>)` aur `process(Box<Integer>)` overload nahi kar sakte—erase hone ke baad dono ki signature `process(Box)` ban jaati hai.

### Bounds (`<T extends Comparable<T>>`) aur `Object` kaafi kyun nahi

Agar aap `static <T> T smaller(T a, T b)` likhte ho, to method ke andar `javac` `T` ko `Object` maanta hai. Isliye aap `a.compareTo(b)` call nahi kar sakte kyunki `Object` mein `compareTo` hota hi nahi.

Upper bound `<T extends Comparable<T>>` lagane se compiler ko guarantee milti hai ki sirf wahi types aayenge jo `Comparable<T>` implement karte hain. Ab ek hi `smaller(T a, T b)` method `Integer` aur `String` dono par chalega, aur non-comparable class compile time par hi pakdi jayegi. (Aage wildcards wale collections mein yahi bound soch PECS ban jaati hai: padhne ke liye **P**roducer `extends`, likhne ke liye **C**onsumer `super`.)

| | Generic (`Box<String>`) | Raw (`Box`) |
| --- | --- | --- |
| Type check | Compile time | Band (har jagah `Object`) |
| `get()` par cast | Compiler khud lagata hai | Manual cast (`ClassCastException` ka risk) |
| Runtime bytecode | `Box` mein erased | `Box` |
| Common pitfall | `new T()` ya `instanceof Box<String>` try karna | Incompatible types silently mix karna |

Hamesha type argument do (`Box<String>`, `List<Order>`) aur raw types se door raho.

## Example

Pehle, `Box<String>` bina cast ke safely `String` store aur return karta hai.

```java NameBox.java run
public class NameBox {
    public static void main(String[] args) {
        // the box holds a String and only a String
        Box<String> box = new Box<String>("Meera");
        System.out.println(box.get());
    }
}

class Box<T> {
    private final T value;

    Box(T value) {
        this.value = value;
    }

    T get() {
        return value;
    }
}
```

**Expected output**

```output
Meera
```

Dekho agar koi `new Box<String>(86)` likhne ki koshish kare, to `javac` use runtime par crash hone dene ke bajay compile time par hi rok dega.

Agle example mein bounded generic method `<T extends Comparable<T>>` do `Integer`s ya do `String`s mein se chhoti value nikalta hai.

```java SmallerMark.java run
public class SmallerMark {
    public static void main(String[] args) {
        // one method, two types that already compare
        System.out.println(smaller(80, 55));
        System.out.println(smaller("Meera", "Aman"));
    }

    static <T extends Comparable<T>> T smaller(T a, T b) {
        if (a.compareTo(b) <= 0) {
            return a;
        }
        return b;
    }
}
```

**Expected output**

```output
55
Aman
```

`Integer` aur `String` dono `Comparable` implement karte hain, isliye ek hi `smaller` method dono ke liye kaam karta hai, jabki non-comparable class compile time par reject ho jaati hai.

### Khud try karo

Isi method se `smaller(10, 10)` kya return karega?

:::answer
Yeh `10` return karega (`Integer` ke roop mein, bina cast ke) kyunki `10.compareTo(10)` `0` hai aur `<= 0` `a` return karta hai.
:::

## Common mistakes

- Raw types (`Box`, `List`) use karne se compile-time checks band ho jaate hain aur `ClassCastException` runtime tak chhupa rehta hai.
- Generic class ke andar `new T()` likhna compile nahi hota kyunki type erasure runtime par `T` hata deta hai.
- `instanceof Box<String>` likhna compile nahi hota kyunki runtime bytecode mein `<String>` exist nahi karta.
- Ek hi class mein `foo(Box<String>)` aur `foo(Box<Integer>)` overload karna fail hota hai kyunki dono erase hokar `foo(Box)` ban jaate hain.

## Summary

- Generics (`<T>`) type mismatches compile time par pakadte hain aur casts compiler par chhod dete hain.
- Raw types (`Box`, `ArrayList`) kabhi use mat karo—hamesha type argument do.
- Type erasure compiled bytecode se `<T>` hata deta hai, isliye `new T()` aur `instanceof Box<String>` illegal hain.
- Bounded type parameters (`<T extends Comparable<T>>`) guarantee karte hain ki `T` `compareTo` support karta hai.
- `Comparable<Card>` khud generic hai taaki `compareTo(Card)` `Object` se casting avoid kare.

Aage aap generic collections aur `Comparable` ko mila kar ek order book cleanly sort aur build kar sakte hain.

## Practice

1. `"Meera"` se `Box<String>` banaya gaya hai. `box.get()` kya print karega, aur `new Box<String>(86)` illegal kyun hai?

:::answer
`Meera`. `new Box<String>(86)` compile nahi hota kyunki `T` `String` se bound hai aur `86` (`Integer`) `String` nahi hai.
:::

2. `smaller(80, 55)` aur `smaller("Meera", "Aman")` kya return karenge?

:::answer
`55` aur `Aman`. `Integer` aur `String` dono `<T extends Comparable<T>>` satisfy karte hain, isliye `compareTo` ek hi shared method mein unhein compare karta hai.
:::

## Interview Q&A

:::qa
Generics kis problem ko solve karte hain?
---
Generics type errors ko runtime (`ClassCastException`) se compile time par laate hain aur `Box<T>` ya `List<T>` se padhte waqt manual casts ki zaroorat khatam karte hain.
:::

:::qa
Java mein type erasure kya hai?
---
Compile-time type checking ke baad compiler bytecode se generic type arguments (`<T>`) hata deta hai taaki runtime par `Box<String>` aur `Box<Integer>` ek hi `Box` class share karein. Isi wajah se `new T()` aur `instanceof Box<String>` compile nahi hote.
:::

:::qa
Raw types se kyun bachna chahiye?
---
Raw types compile-time type checking band karte hain aur `Object` return karte hain, jisse galat types collection mein aa sakte hain aur baad mein `ClassCastException` se crash karte hain.
:::

:::qa
Generic method par `<T extends Comparable<T>>` ka kya matlab hai?
---
Yeh `T` par upper bound lagata hai ki har type argument `Comparable<T>` implement kare, taaki method safely `a.compareTo(b)` call kar sake.
:::
