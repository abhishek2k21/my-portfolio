---
title: Functional interfaces
slug: functional-interfaces
section: java-core
description: Predicate, Function, Consumer, aur Supplier java.util.function mein Java ke standard single-abstract-method interfaces hain.
tags: [predicate, function, consumer, supplier]
template: concept
---

## Why it matters

Har lambda ke liye custom interface banana codebase ko clutter karta hai jab lagbhag har callback in chaar shapes mein se ek mein fit hota hai: condition test karna, value transform karna, action chalana, ya value supply karna. `java.util.function` woh standard interfaces deta hai jo streams, `Optional`, aur collection APIs pehle se expect karte hain.

Asli job mein yeh yahan dikhega: query builders ko `Predicate` filters pass karna, DTO converters ko `Function` mappers dena, ya caches aur `Optional.orElseGet` ko `Supplier` lazy fallbacks dena.

## Definition

Ek **functional interface** mein exactly **ek abstract method** hoti hai (`default` ya `static` methods kitne bhi ho sakte hain).
- **`Predicate<T>`** — `boolean test(T t)` (condition check karta hai).
- **`Function<T, R>`** — `R apply(T t)` (`T` ko `R` mein badalta hai).
- **`Consumer<T>`** — `void accept(T t)` (side effect chalata hai, kuch return nahi karta).
- **`Supplier<T>`** — `T get()` (bina input liye lazily `T` produce karta hai).

## How it works

### 1. `java.util.function` ke Chaaron Interfaces

Kyunki har interface mein ek hi abstract method hoti hai, lambda seedha usse bind ho jata hai. Agar interface mein `Predicate.and(...)` ya `Function.andThen(...)` jaise `default` helpers hon, tab bhi woh valid functional interface rehta hai.

```text
Predicate<Integer> pass = marks -> marks >= 40;
boolean ok = pass.and(m -> m < 100).test(86); // true
```

### 2. Sahi Shape Kaise Chunein

| | Predicate | Function | Consumer | Supplier |
| --- | --- | --- | --- | --- |
| Signature | `boolean test(T)` | `R apply(T)` | `void accept(T)` | `T get()` |
| Syntax | `m -> m >= 40` | `s -> s.length()` | `s -> log(s)` | `() -> "guest"` |
| Kab use karo | Filtering / validation | Mapping / conversion | Logging / saving | Lazy defaults / factories |
| Common pitfall | `test` ke bajaye `apply` call | `void` return karna | Return value expect karna | Fallback pehle hi compute karna |

Kaun sa chunein? Data flow match karein: boolean check -> `Predicate`, input-to-output -> `Function`, sirf side effect -> `Consumer`, deferred creation -> `Supplier`. Custom domain interfaces (jaise `Greeting`) tabhi rakhein jab domain method ka naam call sites ko saaf banaye.

## Example

Pehle chaaron standard functional interfaces ko ek hi program mein saath use karein.

```java PredUse.java run
import java.util.function.Consumer;
import java.util.function.Function;
import java.util.function.Predicate;
import java.util.function.Supplier;

public class PredUse {
    public static void main(String[] args) {
        // four shapes, four library interfaces
        Predicate<Integer> pass = marks -> marks >= 40;
        Function<String, Integer> len = text -> text.length();
        Consumer<String> say = text -> System.out.println(text);
        Supplier<String> guest = () -> "guest";
        System.out.println(pass.test(86));
        System.out.println(pass.test(30));
        System.out.println(len.apply("Meera"));
        say.accept(guest.get());
    }
}
```

**Expected output**

```output
true
false
5
guest
```

Agla, `default` method `and` use karke do `Predicate`s ko compose karein.

```java PassAnd.java run
import java.util.function.Predicate;

public class PassAnd {
    public static void main(String[] args) {
        // and is default; test is still the one abstract method
        Predicate<Integer> pass = marks -> marks >= 40;
        Predicate<Integer> room = marks -> marks < 100;
        System.out.println(pass.and(room).test(86));
        System.out.println(pass.and(room).test(30));
    }
}
```

**Expected output**

```output
true
false
```

### Khud try karo

`pass.test(40)` `marks -> marks >= 40` chalata hai. Yeh kaun sa boolean return karega?

:::answer
`true`. `40 >= 40` `true` hota hai, aur `Predicate` `test(...)` invoke karta hai.
:::

## Common mistakes

- **Method names mix karna:** `Predicate` `test`, `Function` `apply`, `Consumer` `accept`, aur `Supplier` `get` use karta hai.
- **`Supplier` ko parameter dena:** `get()` zero arguments leta hai, isliye iska lambda `()` se shuru hona chahiye.
- **Result chahiye ho tab `Consumer` lena:** `accept` `void` return karta hai; transformed value ke liye `Function` use karein.
- **Doosri abstract method jodna:** Isse lambda compatibility toot jaati hai (`@FunctionalInterface` compile time par isse pakad leta hai).

## Summary

- Functional interface mein exactly ek abstract method hoti hai (`default` aur `static` methods isse break nahi karte).
- `Predicate<T>.test(T)` filtering aur validation ke liye `boolean` return karta hai.
- `Function<T, R>.apply(T)` input `T` ko output `R` mein convert karta hai.
- `Consumer<T>.accept(T)` side effect chalata hai aur `void` return karta hai.
- `Supplier<T>.get()` bina arguments liye maange jaane par lazily value produce karta hai.

Aage `Method References` dikhayega ki `text -> text.length()` jaise lambdas ko `String::length` mein kaise chhota karein.

## Practice

1. `Predicate<Integer> pass = marks -> marks >= 40;` ke saath `pass.test(86)` aur `pass.test(30)` kya print karenge?

:::answer
`true` aur `false`.
:::

2. `Function<String, Integer> len = text -> text.length();` ke saath `len.apply("Meera")` kya return karega?

:::answer
`5`.
:::

## Interview Q&A

:::qa
Interface ko functional interface kya banata hai?
---
Usmein exactly ek abstract method honi chahiye. Kitne bhi `default` ya `static` methods allowed hain (jaise `Predicate.and`), aur `@FunctionalInterface` annotation compiler ko yeh rule enforce karne ke liye kehta hai.
:::

:::qa
Function ke bajaye Predicate kab chunein?
---
Jab aapko sirf `boolean` decision chahiye ho (`test`) tab `Predicate<T>` use karein, aur jab aap input ko kisi doosri value mein transform kar rahe hon (`apply`) tab `Function<T, R>` use karein.
:::

:::qa
Fallback values ke liye Supplier kyun zaroori hai?
---
`Supplier<T>` computation ko tab tak rokta hai jab tak `get()` call na ho. `Optional.orElseGet(supplier)` jaise APIs primary value maujood hone par mehnge fallback objects banane se bachte hain.
:::

:::qa
java.util.function mein chaar abstract method names kaun se hain?
---
Chaar core abstract methods hain: `Predicate.test(T)` (`boolean` deta hai), `Function.apply(T)` (`R` deta hai), `Consumer.accept(T)` (`void` deta hai), aur `Supplier.get()` (`T` deta hai).
:::