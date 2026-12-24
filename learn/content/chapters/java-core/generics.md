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

Box mein ek string. Line guess karo.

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

Is variable par `T` `String` hai. `get` ko cast nahi chahiye. 86 wala constructor compile nahi hota. Woh line yahan nahi hai. Do alag values ko do box chahiye, ya ek type jo sach mein ek cheez ho.

Ek method, marks aur naam. Dono lines guess karo.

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

`80` aur `55` integers hain, aur 55 chhota hai. `"Meera"` aur `"Aman"` strings hain, aur `Aman` pehle aata hai. Method ek baar likhi hai. Bound isliye hai ki bina `compareTo` wali type pass na ho. `compareTo` `<= 0` ho to `a` chunta hai. Warna `b`.

Khud try karo. `smaller(10, 10)` wahi method use karta hai. Result kya hai?

:::answer
10. compareTo 0 deta hai, aur test <= 0 hai, isliye method a return karti hai, jo bhi 10 hai. Barabar par pehla argument milta hai. Types phir bhi Integer hain. Call par cast nahi hai.
:::

## Common mistakes

- Raw `Box` ya `ArrayList` taaki compiler element na dekhe.
- `get` ka result cast karna kyunki raw list ne majboor kiya.
- `Box` ke andar `new T()`. Erasure ke paas class nahi.
- `instanceof Box<String>`. Argument run time par nahi rehta.
- Do methods jo sirf `T` aur `String` se alag hon. Erasure ke baad woh takraate hain.
- Bound jiski zaroorat na ho. `T extends Comparable<T>` `smaller` par hai, har box par nahi.

## Summary

- **Argument.** `Box<String>` string rakhta hai. Compiler mismatch mana karta hai.
- **Raw nahi.** Nanga `Box` check band karta hai. Mat likho.
- **Erasure.** Run time par argument nahi rehta. Check ho chuka hai.
- **new T nahi.** Value bahar banao aur andar do.
- **Bound.** `<T extends Comparable<T>>` se ek method marks aur naam dono karta hai.

Aage order book hai. Orders ki list, id se sort, aur total. Woh generic list aur `Comparable` use karti hai jo aapke paas hain.

## Practice

1. `Box<String>` `"Meera"` se banta hai. `get` kya print karta hai, aur `new Box<String>(86)` illegal kyun hai?

:::answer
get Meera print karta hai. T String hai, isliye get bina cast String deta hai. 86 int hai, String nahi, isliye constructor compile nahi hota. Failure compile time par hai, yahi type argument ka point hai. Raw Box int le leta aur baad mein fail hota.
:::

2. `smaller(80, 55)` aur `smaller("Meera", "Aman")`. Do results kya hain?

:::answer
55 aur Aman. Integer aur String dono Comparable implement karte hain, isliye bound poora hota hai. 55, 80 se chhota hai. Aman string order mein Meera se pehle aata hai. Ek method body dono calls karti hai. Bina compareTo wali class argument nahi banegi.
:::

## Interview Q&A

:::qa
Generics kis problem ko suljhate hain?
---
Woh type ki galti ko run time se compile time par le jaate hain. ArrayList<String> int mana karta hai. Box<String> 86 mana karta hai. Bina argument get Object deta hai aur cast user ke saamne ClassCastException throw kar sakti hai. Jo lists aap likh chuke ho woh generic thin. Yeh chapter us check ka naam hai, aur aapki apni class aur method.
:::

:::qa
Erasure kya hai?
---
Type argument compile hote waqt check hota hai aur phir hatt jata hai. Box<String> aur Box<Integer> program chalte waqt dono Box hain. Isliye instanceof Box<String> illegal hai aur new T() illegal hai. Run time par T class nahi hai. Asli value constructor mein do. Safety woh compiler error hai jo program shuru hone se pehle milta hai, box ke andar doosri cheez nahi.
:::

:::qa
Raw types kyun mana hain?
---
Raw Box ya ArrayList koi bhi element le leta hai aur Object return karta hai. Agla cast andaza hai. Andaza galat ho to program throw karta hai. Generics isliye hain ki andaza na chahiye. Warning ko brackets hata kar chup mat karao. Box<String> ya List<Order> likho. Fix argument hai, cast nahi.
:::

:::qa
Bound kya karta hai?
---
T extends Comparable<T> ka matlab method compareTo call kar sakti hai. smaller use karta hai taaki compareTo <= 0 ho to pehla argument, warna doosra. Integer aur String dono qualify karte hain, isliye ek method 80 versus 55 aur Meera versus Aman dono karta hai. Jo type Comparable nahi, woh call par compile nahi hoti. Bound method ka hai. Box ka bound nahi, kyunki box sort nahi karta.
:::

:::qa
Comparable<Card> generic kaise hai?
---
Comparable type parameter wala interface hai. Comparable<Card> ka matlab compareTo Card leta hai. Aap argument cast nahi karte. Yahi mechanism Box<String> ka hai. Pichhle chapter ne use isliye kiya taaki sort cards ko id se order kar sake. Yeh chapter batata hai brackets wahan kyun the. Raw Comparable phir Object leta aur cast wapas aa jati.
:::
