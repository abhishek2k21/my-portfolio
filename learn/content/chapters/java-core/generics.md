---
title: Generics
slug: generics
section: java-core
description: Generic type parameter compiler ko element ka type check karne deta hai, aur run time par woh argument nahi rehta.
tags: [generics, erasure, bounds]
template: concept
---

## Why it matters

`ArrayList<String>` pehle se hi galat `add` ko compile time par rok deta hai, aur yeh check generics ki wajah se hota hai. Bina generics ke, naamo ki list mein chupke se koi integer aa sakta hai jo baad mein cast karte waqt program crash kar dega, jabki `Box<String>` mein `86` rakhna compile hi nahi hota. Interview mein aapse compiler check, type erasure (jisme compile hone ke baad type argument hata diya jata hai), aur `T extends Comparable<T>` jaise simple bound ke baare mein poocha jata hai. Asli job mein aap ek hi method likhenge jo do marks ya do naamo mein se chhoti value return karega, har type ke liye alag copy banaye bina.

## Definition

Generic type mein ek type parameter hota hai jo angle brackets mein likha jata hai. `Box<T>` ka matlab hai ki box ek `T` type ki value rakhta hai, isliye `Box<String>` sirf strings rakhta hai aur compiler kisi galat type ke use ko turant mana kar deta hai.

Chhota example: `new Box<String>("Meera")` banane ke baad `get()` `Meera` print karta hai.

## How it works

### Parameter

`class Box<T>` likhne se `T` type parameter define hota hai, jise `T value` field aur `get()` ke return type mein use kiya jata hai. Jab aap `Box<String> box = new Box<String>("Meera")` likhte hain, toh is variable ke liye `T` `String` par fix ho jata hai aur `box.get()` bina kisi cast ke seedha `String` deta hai. `ArrayList<String>` aur `HashMap<String, Integer>` mein aap yahi cheez pehle se use kar rahe the; is chapter mein aap iska naam aur apni generic class banana seekh rahe hain.

Bina argument ke raw `Box` likhne se yeh check band ho jata hai, aur `get()` `Object` return karne lagta hai jahan galat value cast karne par crash hoti hai. Raw type kabhi mat likhiye—lists chapter mein bina brackets wali `ArrayList` ke liye bhi yahi baat kahi gayi thi, aur iska sahi fix hamesha type argument likhna hai.

Pichhle chapter ka `Comparable<Card>` bhi yahi idea hai: `compareTo` seedha `Card` leta hai, na ki `Object` jise cast karna pade, kyunki woh interface khud generic hai.

### Erasure

Run time par `T` gayab ho jata hai: compiled bytecode (woh instructions jo compiler banata hai aur JVM chalati hai) mein `Box<String>` aur `Box<Integer>` dono ek hi `Box` hote hain. Type check compile time par hi ho chuka hota hai, isliye baad mein type argument hata diya jata hai—isi ko erasure kehte hain. Isi wajah se aap `box instanceof Box<String>` nahi likh sakte kyunki runtime par `<String>` bachta hi nahi, aur `new T()` bhi nahi likh sakte kyunki runtime par `T` naam ki koi class nahi hoti. Isliye value bahar se constructor ke zariye pass ki jaati hai, jaise `NameBox` karta hai.

Erasure ka ek matlab yeh bhi hai ki do methods jo sirf generic type argument mein alag hon, asli overload nahi ban sakte kyunki erasure ke baad dono ek hi signature ban jaate hain. Ek hi `get()` rakhein, aur compiler khud program chalne se pehle galat call ko rok dega.

### Bound

`static <T extends Comparable<T>> T smaller(T a, T b)` ka matlab hai ki is method ka apna `T` hai, aur us par ek shart (bound) lagi hai ki `T` ke paas `compareTo` hona chahiye. `Integer` aur `String` dono is shart ko poora karte hain, isliye `smaller(80, 55)` `55` deta hai aur `smaller("Meera", "Aman")` `Aman` deta hai (kyunki `A` `M` se pehle aata hai), jabki bina `compareTo` wali class pass karne par code compile hi nahi hoga.

Wildcards jaise `?` ko aage ke liye chhod dein; is chapter mein hum sirf naam wale `T` aur ek bound par focus kar rahe hain.

| | generic | raw |
| --- | --- | --- |
| Kya hai | Type argument jo compiler check kare | Wahi class, check band |
| Syntax | `Box<String>` | `Box` |
| Kab use karo | Har nayi collection aur box | Kabhi nahi |
| Speed ya memory | Check compile time pe. Run time pe ek Box | Cast, aur galat guess pe crash |
| Common pitfall | `new T()`, jo erasure nahi kar sakta | Naam ki list mein chhupa Integer |

Aapko kaun sa chunna chahiye? Hamesha type argument likhein—raw box ek purani galti hai, koi chhota style nahi.

## Example

Ek generic `Box<T>` bina kisi cast ke ek `String` ko safely store karta hai. Output guess karo.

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

Is variable ke liye `T` `String` hai, isliye `box.get()` bina kisi cast ke seedha `String` return karta hai. `new Box<String>(86)` likhne par code compile hi nahi hoga kyunki compiler program chalne se pehle hi type argument check kar leta hai.

Agle example mein ek hi generic method type bound ki madad se `Integer` marks aur `String` names dono ko compare karta hai. Dono output lines guess karo.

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

`Integer` (`80`, `55`) aur `String` (`"Meera"`, `"Aman"`) dono `Comparable` implement karte hain, isliye dono `<T extends Comparable<T>>` shart ko poora karte hain. Jab `a.compareTo(b) <= 0` hota hai toh `smaller` `a` return karta hai, warna `b`—jisse ek hi method se `55` aur `"Aman"` milte hain, aur bina `compareTo` wali koi bhi class compile time par hi reject ho jati hai.

Khud try karo. Isi method se `smaller(10, 10)` call karne par kya result aayega?

:::answer
Yeh `10` return karega. Kyunki `10.compareTo(10)` `0` deta hai aur condition `<= 0` check karti hai, `smaller` bina kisi cast ke pehla argument `a` (`10`) ek `Integer` ke roop mein return karta hai.
:::

## Common mistakes

- Bina angle brackets ke raw `Box` ya `ArrayList` use karna, jisse compile-time type checking band ho jati hai.
- Raw type ki wajah se `get()` par manual casts lagana, jisse runtime par `ClassCastException` ka khatra rehta hai.
- `Box<T>` ke andar `new T()` likhna, jo compile nahi hota kyunki type erasure runtime par `T` ko hata deta hai.
- `instanceof Box<String>` likhna, jo compile nahi hota kyunki runtime par `<String>` maujood nahi rehta.
- Do aise methods banana jo sirf generic type parameter (jaise `Box<String>` vs `Box<Integer>`) mein alag hon—erasure ke baad dono ki signature ek ho jati hai.
- `Box<T>` jaisi class par bina zaroorat `T extends Comparable<T>` jaisa bound lagana jab use elements compare hi nahi karne.

## Summary

- **Type-safe parameters:** `Box<String>` compile time par hi ensure karta hai ki box mein sirf `String` values hi aayein.
- **Raw types se bachein:** Bina angle brackets ka `Box` compiler check band karke `Object` par wapas chala jata hai.
- **Type erasure:** Generic type arguments compile time par check hone ke baad runtime bytecode se hata diye jate hain.
- **`new T()` nahi chalta:** Kyunki runtime par `T` nahi hota, values bahar banakar constructor mein pass karein.
- **Bounded type parameters:** `<T extends Comparable<T>>` ek hi generic method ko `Integer` aur `String` jaise comparable types par kaam karne deta hai.

Aage aap generic collections aur `Comparable` ko mila kar ek order book ko sort aur process kar sakte hain.

## Practice

1. `"Meera"` se ek `Box<String>` banaya gaya hai. `box.get()` kya print karega, aur `new Box<String>(86)` illegal kyun hai?

:::answer
`box.get()` bina kisi cast ke `Meera` print karega. `new Box<String>(86)` compile nahi hoga kyunki `T` `String` par fix hai aur `86` ek `int` (autoboxed `Integer`) hai, `String` nahi—jisse yeh galti runtime par crash hone ke bajay compile time par hi pakdi jati hai.
:::

2. `smaller(80, 55)` aur `smaller("Meera", "Aman")` kya return karenge?

:::answer
Yeh `55` aur `Aman` return karenge. `Integer` aur `String` dono `Comparable` implement karte hain aur `<T extends Comparable<T>>` bound ko poora karte hain, isliye ek hi generic method `compareTo` se dono ko compare kar leta hai (`55 < 80`, aur `"Aman"` alphabetical order mein `"Meera"` se pehle aata hai).
:::

## Interview Q&A

:::qa
Generics kis samasya ko hal karte hain?
---
Generics type ki galtiyon ko runtime se uthakar compile time par le aate hain. Bina generics ke raw `Box` ya `ArrayList` koi bhi `Object` le leta hai aur manual casts ki zaroorat padti hai jo runtime par `ClassCastException` de sakte hain. `Box<String>` ya `ArrayList<String>` use karne par compiler program chalne se pehle hi `86` jaisi galat values ko rok deta hai.
:::

:::qa
Type erasure kya hota hai?
---
Type erasure ka matlab hai ki Java compile time par generic type arguments ko check karta hai aur phir compiled bytecode se unhe hata deta hai, isliye runtime par `Box<String>` aur `Box<Integer>` dono ek hi `Box` hote hain. Kyunki runtime par `T` naam ki koi class nahi hoti, `new T()` aur `instanceof Box<String>` jaise expressions illegal hote hain.
:::

:::qa
Raw types se kyun bachna chahiye?
---
`Box` ya `ArrayList` jaisa raw type compile-time type checking ko band kar deta hai aur `get()` se `Object` return karta hai, jisse unsafe casts karne padte hain jo runtime par fail ho sakte hain. Angle brackets hatane ke bajay hamesha type argument (`Box<String>` ya `List<Order>`) likhein.
:::

:::qa
`<T extends Comparable<T>>` jaisa type bound kya karta hai?
---
Bound `T` ko unhi types tak seemit karta hai jo `Comparable<T>` implement karti hain, jisse method ke andar `compareTo` call karne ki guarantee milti hai. Isi wajah se `smaller(T a, T b)` ek hi code se `Integer` aur `String` dono ko compare kar leta hai aur non-comparable types ko compile time par mana kar deta hai.
:::

:::qa
`Comparable<Card>` generic kaise hai?
---
`Comparable<T>` ek generic interface hai, isliye `Comparable<Card>` implement karne se `compareTo(Card other)` seedhe `Card` leta hai, na ki `Object`—jisse `compareTo` ke andar cast karne ki zaroorat khatam ho jati hai, bilkul waise hi jaise `Box<String>` `get()` par cast hatata hai.
:::
