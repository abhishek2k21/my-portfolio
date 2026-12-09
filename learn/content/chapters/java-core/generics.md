---
title: Generics
slug: generics
section: java-core
description: Generic type parameter compiler ko element ka type check karne deta hai, aur run time par woh argument nahi rehta.
tags: [generics, erasure, bounds]
template: concept
---

## Why it matters

`ArrayList<String>` galat `add` pehle se mana kar chuka hai. Woh check generics hai. Bina uske naam ki list integer chhupa sakti hai jab tak cast desk par na phate. `Box<String>` 86 nahi rakh sakta. Interviewer compiler check chahta hai. Woh erasure chahta hai. Erasure ka matlab compile ke baad type argument hatt jata hai. Woh simple bound chahta hai, jaise `T extends Comparable<T>`. Bound ka matlab type par ek shart. Asli job mein ek method do marks ya do naam ka chhota return kare, har type ki alag copy ke bina.

## Definition

Generic type ka ek type parameter hota hai. `Box<T>` ka matlab box ek `T` rakhta hai. `Box<String>` sirf strings ka box hai. Compiler us line ko mana karta hai jo value ko galat type maane.

Chhota example: `new Box<String>("Meera")` banane ke baad `get` `Meera` print karta hai.

## How it works

### Parameter

`class Box<T>` `T` lata hai. Field `T value` hai. `get` `T` return karta hai. `Box<String> box = new Box<String>("Meera")` is variable ke liye `T` ko `String` fix karta hai. `box.get()` `String` hai. Cast nahi. `ArrayList<String>` aur `HashMap<String, Integer>` wahi mechanism hai jo aap use kar chuke ho. Yeh chapter uska naam hai.

Bina argument wala raw `Box` check band kar deta hai. `get` `Object` ban kar aata hai. Galat value cast tak intezaar karti hai. Raw type mat likho. Lists wale chapter ne bina brackets wali `ArrayList` ke liye yahi kaha tha. Fix argument hai.

Pichhle chapter ka `Comparable<Card>` yahi idea hai. `compareTo` `Card` leta hai, `Object` nahi jise cast karna pade. Interface generic hai taaki method specific ho.

### Erasure

Run time par `T` nahi rehta. `Box<String>` aur `Box<Integer>` bytecode mein dono `Box` hain. Bytecode woh form hai jo compiler file se banata hai aur JVM chalata hai. Check tab hua jab file compile hui. Yahi erasure hai. `box instanceof Box<String>` nahi likh sakte. Runtime argument nahi rakhta. `new T()` nahi likh sakte. Construct karne ko `T` class nahi hai. Value constructor se andar do, jo `NameBox` karta hai.

Erasure yeh bhi hai ki do methods jo sirf type argument se alag hon, asli overload nahi. Erasure ke baad woh ek method hain. Ek `get` rakho. Compiler galat call source mein rokta hai, program chalne se pehle.

### Bound

`static <T extends Comparable<T>> T smaller(T a, T b)` ka matlab is method ka apna `T` hai. Us `T` ke paas `compareTo` hona chahiye. `Integer` aur `String` dono ke paas hai. `smaller(80, 55)` 55 hai. `smaller("Meera", "Aman")` `Aman` hai, kyunki `A` `M` se pehle aata hai. Jis class ka `compareTo` nahi, woh argument nahi ban sakti. Bound sirf is method ki shart hai. Yeh poore program ka parent nahi.

Wildcards baad ke liye chhodo. `?` generics ka doosra padhna hai. Yeh chapter naam wala `T` aur ek bound use karta hai.

| | generic | raw |
| --- | --- | --- |
| Kya hai | Type argument jo compiler check kare | Wahi class, check band |
| Syntax | `Box<String>` | `Box` |
| Kab use karo | Har nayi collection aur box | Kabhi nahi |
| Speed ya memory | Check compile time pe. Run time pe ek Box | Cast, aur galat guess pe crash |
| Common pitfall | `new T()`, jo erasure nahi kar sakta | Naam ki list mein chhupa Integer |

Kaun sa chunoon? Type argument likho. Raw box purani galti hai, chhota style nahi.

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
