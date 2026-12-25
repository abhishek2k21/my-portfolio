---
title: Generics
slug: generics
section: java-core
description: Generics <T> aur bounds (<T extends Comparable<T>>) ke saath compile-time type safety dete hain, jabki type erasure runtime par <T> hata deta hai.
tags: [generics, erasure, bounds]
template: concept
---

## Why it matters

Generics ke bina `List` ya `Box` `Object` store karta hai, jisse naamo ki list mein galti se `Integer` aa sakta hai aur runtime par cast karte waqt `ClassCastException` crash hota hai. Generics yeh mismatch compile time par hi pakad lete hain taaki `Box<String>` `86` ko code chalne se pehle hi rok de.

Asli job mein yeh yahan dikhega: type-safe collections (`List<Order>`, `Map<String, User>`), generic API response wrappers (`ApiResponse<T>`), aur reusable repository ya comparator utilities.

## Definition

**Generics** angle brackets (`<T>`) ke saath classes, interfaces, aur methods ko type-parameterize karte hain.
- **Compile-time safety:** `Box<String>` `value` ko `String` tak restrict karta hai aur `get()` par manual casts hatata hai.
- **Type erasure:** Compile-time checks ke baad Java bytecode se `<T>` hata deta hai—runtime par `Box<String>` aur `Box<Integer>` dono plain `Box` hote hain.
- **Type bounds:** `<T extends Comparable<T>>` `T` ko constrain karta hai taaki method safely `compareTo()` call kar sake.

## How it works

### 1. Type Parameters aur Raw Types Se Bachna

`class Box<T>` declare karne se `Box<String>` bina cast ke `get()` se `String` return karta hai. Bina `<>` ke raw `Box` (ya raw `ArrayList`) kabhi use mat karo—yeh compile-time type checking band kar deta hai aur `Object` par wapas chala jaata hai.

### 2. Type Erasure aur Bounds

Kyunki type erasure runtime par `T` hata deta hai:
- Aap `new T()` ya `box instanceof Box<String>` **nahi** likh sakte (values bahar se constructor mein pass karo).
- Sirf generic parameter mein alag do methods (`process(Box<String>)` vs `process(Box<Integer>)`) overload ke roop mein compile nahi hote kyunki erase hone par unki signatures same ho jaati hain.
- **Bounds (`<T extends Comparable<T>>`):** `T` ko un types tak restrict karta hai jo `Comparable<T>` implement karti hain, jisse ek generic `smaller(T a, T b)` method `Integer` aur `String` dono ke liye kaam karta hai.

### 3. Generic vs Raw Type

| | Generic (`Box<String>`) | Raw (`Box`) |
| --- | --- | --- |
| Type check | Compile time | Disabled (har jagah `Object`) |
| `get()` par cast | Zaroori nahi | Manual cast (`ClassCastException` ka risk) |
| Runtime bytecode | `Box` mein erased | `Box` |
| Common pitfall | `new T()` ya `instanceof Box<String>` try karna | Incompatible types silently mix karna |

Kaun sa chunein? Hamesha type argument specify karo (`Box<String>`, `List<Order>`); kabhi raw types mat likho.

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

- `new Box<String>(86)` runtime par crash hone ke bajay compile time par hi fail ho jaata hai.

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

- `Integer` aur `String` dono `Comparable` implement karte hain, jabki non-comparable class compile time par reject ho jaati hai.

### Khud try karo

Isi method se `smaller(10, 10)` kya return karega?

:::answer
Yeh `10` return karega (`Integer` ke roop mein, bina cast ke) kyunki `10.compareTo(10)` `0` hai aur `<= 0` `a` return karta hai.
:::

## Common mistakes

- **Raw types use karna (`Box`, `List`):** Compile-time checks band karta hai aur runtime par `ClassCastException` ka risk lata hai.
- **`new T()` likhna:** Compile nahi hota kyunki type erasure runtime par `T` hata deta hai.
- **`instanceof Box<String>` likhna:** Compile nahi hota kyunki `<String>` runtime par exist nahi karta.
- **Erased generics par overload:** `foo(Box<String>)` aur `foo(Box<Integer>)` ki erased signature same hoti hai aur compile nahi hoti.

## Summary

- Generics (`<T>`) type mismatches compile time par pakadte hain aur manual casts hatate hain.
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
