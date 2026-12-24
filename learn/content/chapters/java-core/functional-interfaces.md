---
title: Functional interfaces
slug: functional-interfaces
section: java-core
description: Predicate, Function, Consumer, aur Supplier library ke one-method interfaces hain, aur lambda unme se ek ko target karta hai.
tags: [predicate, function, consumer, supplier]
template: concept
---

## Why it matters

Ab tak har lambda ke liye aapko file mein ek alag interface likhna padta tha, jabki Java library ke paas woh chaar common shapes pehle se maujood hain: ek test, ek conversion, ek action, aur ek value dene wala supplier. In standard interfaces ki wajah se koi method seedha `Predicate<Integer>` maang sakta hai, aur caller `marks -> marks >= 40` pass kar sakta hai. Interview mein in chaaron ke naam aur single-abstract-method rule ke baare mein poocha jata hai. Asli job mein aap jo filter aaj predicate ke roop mein likhte ho, wahi aage streams mein pass hota hai.

## Definition

Functional interface woh interface hai jisme sirf ek abstract method hoti hai. `Predicate<T>` ek value test karke `boolean` deta hai, `Function<T, R>` `T` ko `R` mein badalta hai, `Consumer<T>` ek value lekar kuch return nahi karta, aur `Supplier<T>` bina kuch liye ek value return karta hai. Chhota example: `marks -> marks >= 40` ko `86` par test karne par `true` aur `30` par `false` milta hai.

## How it works

### Chaar interfaces

`Predicate<Integer> pass = marks -> marks >= 40` `boolean test(T)` se match karta hai, jahan `pass.test(86)` `true` aur `pass.test(30)` `false` deta hai. Isme sirf ek type argument input ka hota hai, kyunki output hamesha `boolean` hota hai.

`Function<String, Integer> len = text -> text.length()` `R apply(T)` se match karta hai, jisme pehla type argument input aur doosra result hota hai—isliye `len.apply("Meera")` `5` deta hai. Agar koi function wahi type return kare jo usne liya tha, tab bhi woh `Function` hi kehlata hai.

`Consumer<String> say = text -> System.out.println(text)` `void accept(T)` se match karta hai aur ek action chalata hai. Sample mein yeh sirf guest ka naam print karta hai; agar yeh koi fee bhi return karta, to woh `Consumer` nahi balki `Function` hota.

`Supplier<String> guest = () -> "guest"` `T get()` se match karta hai aur koi input nahi leta. `Optional` chapter mein `orElseGet` ek `Supplier` lega taaki value maujood hone par fallback na bane; yahan `guest.get()` seedha `"guest"` return karta hai.

Yeh chaaron `java.util.function` package mein rehte hain, isliye aapko sirf lambdas likhne hote hain, interfaces nahi. Interface par maujood `default` methods (jaise `Predicate.and`) ko compiler doosra abstract method nahi maanta, isliye `test` akela abstract method rehta hai aur lambda bilkul legal rehta hai.

Agar aapko koi aisa shape chahiye jo in chaaron mein fit na ho—jaise do numbers lekar teesra number return karna—to apna interface khud banao, use zabardasti `Function` ke neeche mat chhupao.

### Ek baar ke liye paanchva mat banao

Jab bhi kaam test, convert, accept, ya supply ka ho, inhi chaaron ko use karo. Lekin jab domain ka naam zaroori ho, to lambda chapter ka `Greeting` ab bhi behtar hai—logon ko greet karte waqt `hello` call karna `Function<String, String>` se zyada saaf lagta hai. Library types behaviour pass karne ke liye hain, jabki aapke apne types program ke nouns dikhate hain.

| | Predicate | Function | Consumer | Supplier |
| --- | --- | --- | --- | --- |
| Kya hai | Test | Conversion | Action | Source |
| Syntax | `marks -> marks >= 40` | `text -> text.length()` | `text -> System.out.println(text)` | `() -> "guest"` |
| Kab use karo | Value rakhna ya hatana | Ek type ko doosri banana | Print ya save, result nahi | Value jab poocha jaaye |
| Speed ya memory | `test` ki ek call | `apply` ki ek call | `accept` ki ek call | `get` ki ek call |
| Common pitfall | Number return karna boolean ki jagah | Jab result na chahiye tab use karna | Jab result chahiye tab use karna | Mehngi value pehle bana dena |

Shape se milao. Boolean predicate hai. Badli hui value function hai. Side effect consumer hai. Der se mili value supplier hai.

## Example

Yahan chaaron standard functional interfaces ek hi program mein hain. Chaar output lines guess karein.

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

`40` ke pass threshold par `pass.test(86)` `true` aur `pass.test(30)` `false` return karta hai. Aage `len.apply("Meera")` string ki length `5` deta hai. Aakhir mein `guest.get()` maange jaane par `"guest"` banata hai, aur `say.accept(...)` bina kuch return kiye use print kar deta hai (isliye `say.accept` ko `System.out.println` mein nahi rakha gaya).

Ab dekhein ki `Predicate.and` ek `default` method hai jo do predicates ko jodta hai aur dono pass hone par hi `true` deta hai.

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

`86` dono checks (`>= 40` aur `< 100`) pass karta hai, jabki `30` pehle hi test mein fail ho jata hai isliye `and` `false` deta hai. Kyunki `and` ek `default` method hai aur doosri abstract method nahi hai, `Predicate` lambdas ke liye valid functional interface bana rehta hai.

Khud try karo: `pass.test(40)` `marks -> marks >= 40` chalata hai. Yeh kaun sa boolean return karega?

:::answer
`true`. `40`, `40` se bada ya barabar hai, isliye boundary score khud pass hota hai (program mein `30` `false` tha). Yaad rakhein ki `Predicate` ka method `test` hai, `apply` nahi.
:::

## Common mistakes

- `Consumer` se fee jaisi return value ki ummeed karna—woh `Function` ka kaam hai.
- `Predicate` se `boolean` ke bajaye number return hone ki ummeed karna.
- `Predicate` par `test` ke bajaye `apply` call karna.
- `Supplier` lambda ko parameter dena—`get()` koi argument nahi leta, isliye lambda `()` se shuru hota hai.
- Apna khud ka `Predicate` interface likhkar `java.util.function.Predicate` ko chhupa dena.
- Functional interface mein doosri abstract method jodkar bhi lambda compile hone ki ummeed karna.

## Summary

- **Single abstract method:** Functional interface mein sirf ek abstract method hoti hai; `default` methods is ginti mein nahi aate.
- **Predicate:** `test(T)` values ko rakhne ya hatane ke liye `boolean` return karta hai.
- **Function:** `apply(T)` input type `T` ko result type `R` mein badalta hai.
- **Consumer:** `accept(T)` ek action chalata hai aur `void` return karta hai.
- **Supplier:** `get()` bina input liye poochne par ek value deta hai.

Aage method references aapko `text -> text.length()` ke bajaye seedha `String::length` likhne dete hain jab lambda sirf ek maujood method call karta ho.

## Practice

1. `Predicate<Integer> pass = marks -> marks >= 40;` ke saath `pass.test(86)` aur `pass.test(30)` kya print karenge?

:::answer
`true` aur `false`. `86` kam se kam `40` hai, jabki `30` `40` se kam hai. `Predicate` hamesha `test` se `boolean` return karta hai, jabki `Function` ek badli hui value deta hai.
:::

2. `Function<String, Integer> len = text -> text.length();` ke saath `len.apply("Meera")` kya return karega?

:::answer
`5`. `apply` `"Meera"` `String` lekar uski `Integer` character length (`5`) return karta hai. Type arguments mein pehle input aur phir result aata hai; `Predicate` is lambda ko nahi rakh sakta kyunki `length()` `boolean` nahi hai.
:::

## Interview Q&A

:::qa
Interface ko functional interface kya banata hai?
---
Ismein exactly ek abstract method honi chahiye—jaise `Predicate.test`, `Function.apply`, `Consumer.accept`, ya `Supplier.get`. `default` methods (jaise `Predicate.and`) aur `static` methods extra abstract method nahi gine jaate, isliye lambda compile hota rehta hai. Doosri abstract method jodne par interface lambda ke liye invalid ho jata hai.
:::

:::qa
Function ke bajaye Predicate kab chunein?
---
Jab result ek `boolean` test ho (jaise students ko filter karne ke liye `marks >= 40`), tab `Predicate` chunein; aur jab aap ek input ko doosri value mein badal rahe hon (jaise naam ko uski `Integer` length mein), tab `Function` chunein. Bina return value wale action ke liye `Consumer` aur bina input ke value dene ke liye `Supplier` use karein.
:::

:::qa
Missing value ke liye Supplier kyun zaroori hai?
---
Kyunki `guest.get()` value banane ka kaam tab tak rokta hai jab tak uski sach mein zaroorat na pade. Agar aap pehle hi `String fallback = expensiveDefault()` bana lein, toh asli value hone par bhi woh cost lagegi. `Optional.orElseGet` jaise methods `Supplier` lete hain taaki fallback sirf tab chale jab `Optional` khali ho.
:::

:::qa
Kya har lambda ko java.util.function interfaces use karne chahiye?
---
Nahi. Jab aap utility methods ya streams mein generic tests ya conversions pass karein, tab `java.util.function` types use karein. Jab domain-specific method naam code ko zyada saaf banaye (jaise `Greeting.hello`), tab apna custom interface rakhein. Dono lambdas ke liye valid functional interfaces hain.
:::

:::qa
Yaad rakhne wale chaar abstract method names kaun se hain?
---
`Predicate.test`, `Function.apply`, `Consumer.accept`, aur `Supplier.get`. Inhe aapas mein badalne par compile error aata hai—jaise `say.accept(...)` `void` return karta hai (isliye aap use `println` mein nahi de sakte), jabki `len.apply(...)`, `pass.test(...)`, aur `guest.get()` values return karte hain.
:::
