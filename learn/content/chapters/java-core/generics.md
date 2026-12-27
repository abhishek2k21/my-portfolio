---
title: Generics
slug: generics
section: java-core
description: Generics <T> aur bounds (<T extends Comparable<T>>) ke saath compile-time type safety dete hain, jabki compile-time type erasure <T> hata deta hai (Signature metadata bytecode mein bachta hai).
tags: [generics, erasure, bounds]
template: concept
---

## Why it matters

Java 5 se pehle `List` ya `Box` sirf `Object` rakhta tha. Iska matlab tha ki agar aapke paas naamo ki list hai aur usmein galti se `86` ghus gaya, to compiler ek shabd nahi bolta tha—code compile hota, chal jaata, aur phir runtime par jab aap `String` mein cast karte to `ClassCastException` se crash ho jaata.

Generics is error ko runtime se utha kar compile time par le aate hain. Jab aap `Box<String>` likhte ho, to compiler andar jaane aur bahar aane wali har value check karta hai aur `86` ko code chalne se pehle hi rok deta hai.

## Definition

**Generics** aapko angle brackets (`<T>`) ki madad se classes, interfaces, aur methods ko type-parameterize karne dete hain.

Alag-alag `StringBox`, `IntegerBox`, aur `OrderBox` likhne ke bajay aap ek baar `Box<T>` likhte ho aur use karte waqt asli type bata dete ho. Compiler compile time par types check karta hai, `get()` par casts khud laga deta hai, aur phir **type erasure** ke zariye compile time par `<T>` hata deta hai (halanki class/method declarations mein `Signature` metadata bytecode mein bacha rehta hai). Aap `<T extends Comparable<T>>` jaise bounds laga kar `T` ko restrict bhi kar sakte ho taaki generic methods `compareTo()` call kar sakein.

## How it works

### Raw types khatarnak kyun hain aur `<T>` kya theek karta hai

Maan lo aapne `class Box<T>` banayi jisme `private final T value;` hai. Jab koi `Box<String> box = new Box<String>("Meera");` banata hai, to compiler us variable ke liye `T` ko `String` par lock kar deta hai. Ab `box.get()` seedha `String` deta hai—koi manual `(String)` cast nahi lagana padta.

Ab iski tulna bina `<>` wale raw `Box` (ya raw `ArrayList`) se karo. Java raw types ko sirf isliye allow karta hai taaki Java 5 se pehle ka purana code toot na jaaye, par isse generic type-argument checking bypass ho jaati hai aur compiler unchecked warnings deta hai (normal Java types aur casts phir bhi check hote hain). Har cheez wapas `Object` ban jaati hai aur wahi `ClassCastException` wala khatra laut aata hai.

### Type erasure ko step by step trace karna

Yahan ek aisi baat hai jo aksar logon ko surprise karti hai: generics sirf **compile-time** ka check hai. Dekho `javac` peeche karta kya hai jab woh `Box<String>` aur `Box<Integer>` compile karta hai:

1. **Type check:** `javac` check karta hai ki `new Box<String>("Meera")` ko `String` hi mile aur `new Box<String>(86)` ko reject kar deta hai.
2. **Casts lagana:** Jahan bhi aap `box.get()` call karte ho, `javac` chupchaap bytecode mein `(String)` cast daal deta hai.
3. **`<T>` mitana:** `javac` `<T>` ko hata deta hai. Compiled `.class` file mein `Box<String>` aur `Box<Integer>` dono runtime par ek hi `Box` class share karte hain, jahan `T` `Object` (ya apne upper bound) mein badal jaata hai. (Halaanki `.class` file ke class/method headers mein **`Signature` attribute** ke roop mein generic metadata bacha rehta hai, jise compiler aur reflection dekh sakte hain—par runtime object instances ko apna `T` pata nahi hota.)

Kyunki runtime par `<T>` bachta hi nahi, teen cheezein compile nahi hoti:
- Aap `Box<T>` ke andar `new T()` nahi likh sakte—JVM ko pata hi nahi hoga kaun si class ka constructor chalana hai. Object bahar se constructor mein pass karo.
- Aap `box instanceof Box<String>` nahi likh sakte—runtime par woh sirf `Box` hai.
- Aap ek hi class mein `process(Box<String>)` aur `process(Box<Integer>)` overload nahi kar sakte—erase hone ke baad dono ki signature `process(Box)` ban jaati hai.

### Bounds (`<T extends Comparable<T>>`) aur `Object` kaafi kyun nahi

Agar aap `static <T> T smaller(T a, T b)` likhte ho, to method ke andar `javac` `T` ko `Object` maanta hai. Isliye aap `a.compareTo(b)` call nahi kar sakte kyunki `Object` mein `compareTo` hota hi nahi.

Upper bound `<T extends Comparable<T>>` lagane se compiler ko guarantee milti hai ki sirf wahi types aayenge jo `Comparable<T>` implement karte hain. Ab ek hi `smaller(T a, T b)` method `Integer` aur `String` dono par chalega, aur non-comparable class compile time par hi pakdi jayegi.

### Invariance, wildcards (`? extends`, `? super`), aur PECS

Aksar beginners sochte hain ki kyunki `Integer` `Number` ka child hai, to `List<Integer>` bhi `List<Number>` ka subtype hoga. Java mein aisa **nahi** hai—generics **invariant** hote hain. Java ke arrays covariant hote hain, aur dekho usse runtime par kya galti hoti thi jise generics compile time par hi rok dete hain:

```java
Object[] arr = new String[2];
arr[0] = 86; // compile ho jaata hai, par runtime par ArrayStoreException!

// List<Number> nums = new ArrayList<Integer>(); // compile error: invariant!
```

Agar `List<Integer>` ko `List<Number>` maan liya jaata, to koi bhi `nums.add(3.14)` karke `Integer` list mein `Double` ghusa deta. Generic invariance is bug ko program chalne se pehle hi rok deta hai.

Jab kisi method ko flexible generic lists leni hon, tab **wildcards** aur **PECS** rule (**P**roducer **E**xtends, **C**onsumer **S**uper) lagao:
- **Upper-bounded wildcard (`List<? extends Number>`):** Ismein `List<Integer>`, `List<Double>`, ya `List<Number>` bhej sakte ho. Andar ka har item kam se kam `Number` zaroor hai, isliye aap safely `Number` **padh** sakte ho (list data *produce* karti hai). Ismein naya item `add` nahi kar sakte (`null` ke alawa), kyunki runtime par woh `List<Double>` bhi ho sakti hai.
- **Lower-bounded wildcard (`List<? super Integer>`):** Ismein `List<Integer>`, `List<Number>`, ya `List<Object>` bhej sakte ho. Yeh teeno lists `Integer` rakh sakti hain, isliye aap ismein safely `Integer` **daal** sakte ho (list data *consume* karti hai). Isse padhne par sirf `Object` ki guarantee milti hai.

| | Generic (`Box<String>`) | Raw (`Box`) |
| --- | --- | --- |
| Type check | Compile time | Generic type-arg check bypass (unchecked warning; normal Java types check hote hain) |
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

Aakhiri example mein PECS dekho: `? extends Number` se `List<Integer>` padhna aur `? super Integer` se `List<Number>` mein likhna.

```java PecsDemo.java run
import java.util.ArrayList;
import java.util.List;

public class PecsDemo {
    public static void main(String[] args) {
        // Producer extends: read Numbers from a List<Integer>
        List<Integer> marks = new ArrayList<>();
        marks.add(40);
        marks.add(35);
        marks.add(25);
        System.out.println(sumNumbers(marks));

        // Consumer super: write Integers into a List<Number>
        List<Number> bucket = new ArrayList<>();
        bucket.add(10.5);
        addBonusMarks(bucket);
        System.out.println(bucket);
    }

    static double sumNumbers(List<? extends Number> source) {
        double sum = 0;
        for (Number n : source) {
            sum += n.doubleValue();
        }
        return sum;
    }

    static void addBonusMarks(List<? super Integer> target) {
        target.add(80);
        target.add(90);
    }
}
```

**Expected output**

```output
100.0
[10.5, 80, 90]
```

`sumNumbers` ne `? extends Number` ke zariye `List<Integer>` se numbers padhe, aur `addBonusMarks` ne `? super Integer` ke zariye `List<Number>` mein `Integer` marks jode.

### Khud try karo

Isi method se `smaller(10, 10)` kya return karega?

:::answer
Yeh `10` return karega (`Integer` ke roop mein, bina cast ke) kyunki `10.compareTo(10)` `0` hai aur `<= 0` `a` return karta hai.
:::

## Common mistakes

- Raw types (`Box`, `List`) use karne se generic type-argument checks bypass ho jaate hain (unchecked warnings ke saath) aur `ClassCastException` runtime tak chhupa rehta hai.
- Generic class ke andar `new T()` likhna compile nahi hota kyunki type erasure runtime par `T` hata deta hai.
- `instanceof Box<String>` likhna compile nahi hota kyunki runtime bytecode mein `<String>` exist nahi karta.
- Ek hi class mein `foo(Box<String>)` aur `foo(Box<Integer>)` overload karna fail hota hai kyunki dono erase hokar `foo(Box)` ban jaate hain.
- Jahan `List<Number>` chahiye wahan `List<Integer>` bhejna, ya `List<? extends Number>` mein `add(...)` call karna—generics invariant hain, isliye padhne ke liye `? extends` aur likhne ke liye `? super` lagao.

## Summary

- Generics (`<T>`) type mismatches compile time par pakadte hain aur casts compiler par chhod dete hain.
- Raw types (`Box`, `ArrayList`) kabhi use mat karo—hamesha type argument do.
- Type erasure compile time par `<T>` hata deta hai (sirf `Signature` metadata class/method headers mein bachta hai), isliye runtime par instances apna `T` nahi jaante aur `new T()` / `instanceof Box<String>` illegal hain.
- Bounded type parameters (`<T extends Comparable<T>>`) guarantee karte hain ki `T` `compareTo` support karta hai.
- Generics invariant hain (`List<String>` `List<Object>` nahi hai); PECS wildcards lagao—producer se padhne ke liye `? extends T` aur consumer mein likhne ke liye `? super T`.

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
Compile-time type checking ke baad compiler bytecode se generic type arguments (`<T>`) erase kar deta hai (class/method declarations mein `Signature` metadata bachta hai, par runtime instances apna `T` nahi jaante) taaki runtime par `Box<String>` aur `Box<Integer>` ek hi `Box` class share karein. Isi wajah se `new T()` aur `instanceof Box<String>` compile nahi hote.
:::

:::qa
Raw types se kyun bachna chahiye?
---
Raw types generic type-argument checking bypass karte hain (unchecked warnings dete hue, halanki normal Java types aur casts phir bhi check hote hain) aur `Object` return karte hain, jisse galat types collection mein aa sakte hain aur baad mein `ClassCastException` se crash karte hain.
:::

:::qa
Generic method par `<T extends Comparable<T>>` ka kya matlab hai?
---
Yeh `T` par upper bound lagata hai ki har type argument `Comparable<T>` implement kare, taaki method safely `a.compareTo(b)` call kar sake.
:::

:::qa
`List<String>` `List<Object>` ka subtype kyun nahi hai, aur PECS ka kya matlab hai?
---
Generics invariant hote hain: agar `List<String>` ko `List<Object>` maan lete, to koi usmein `Integer` daal deta. Subtypes aur supertypes ko safely handle karne ke liye PECS (*Producer Extends, Consumer Super*) lagate hain: collection se `T` padhne ke liye `? extends T`, aur collection mein `T` likhne ke liye `? super T`.
:::

### Interview me ye bolo:

- "Generics invariant hote hain—`List<String>` ko `List<Object>` mein pass nahi kar sakte—aur compile time check ke baad runtime par type erasure hota hai."
- "Wildcards mein PECS yaad rakho: data read karne wale producer ke liye `? extends T` aur write lene wale consumer ke liye `? super T`."
- "Type erasure ki wajah se `new T()` ya primitive `List<int>` allowed nahi hai (class metadata mein sirf `Signature` attribute bachta hai)."
