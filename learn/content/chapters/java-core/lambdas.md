---
title: Lambdas
slug: lambdas
section: java-core
description: Lambda ek concise anonymous function hai jo single-abstract-method interface ko implement karta hai.
tags: [lambda, effectively-final]
template: concept
---

## Why it matters

Sirf ek-line ka callback—jaise comparator, filter, ya fee rule—pass karne ke liye poori anonymous class likhna noisy boilerplate badhata hai. Lambda aapko wahi behavior inline value ki tarah pass karne deta hai, poori static type safety ke saath.

Asli job mein yeh yahan dikhega: single-use helper classes banaye bina sort comparators, stream filters, event handlers, ya retry callbacks pass karna.

## Definition

**Lambda** ek functional interface (jisme **ek abstract method** ho) ka compact implementation hai.
- Parameters `->` se pehle aate hain, aur expression ya `{}` block `->` ke baad.
- Parameter types aam taur par target interface se infer ho jaate hain.
- Captured local variables ka **effectively final** hona zaroori hai (kabhi reassign na hon).

## How it works

### 1. Syntax aur Single Abstract Method Rule

Lambda tabhi compile hota hai jab uska target type ek aisa interface ho jisme sirf ek abstract method ho. Agar interface mein do abstract methods hon, to normal ya anonymous class use karein.

```text
Greeting greet = name -> "Hello, " + name;   // expression body (bina braces ya return)
Charge charge  = (extra) -> {                // block body (braces + explicit return)
    return fee + extra;
};
```

Lambdas ko chhota rakhein. Agar lambda kuch lines se bada ho jaaye, to ek named method nikaalein aur use call karein.

### 2. Effectively Final Capture

Lambda enclosing scope ke local variables ko tabhi padh sakta hai jab woh variables lambda se pehle ya baad mein kabhi reassign na kiye gaye hon. Kyunki lambda local variable ki ek copy capture karta hai, use mutate karne se ambiguity hogi.

- Instance aur `static` fields par yeh compiler rok nahi hoti, halanki multiple threads mein shared state mutate karna unsafe hai.

### 3. Lambda, Anonymous Class, aur Named Method Mein Se Chunna

| | Lambda | Anonymous class | Named method |
| --- | --- | --- | --- |
| Kya hai | Single-method inline behavior | Full class body instance | Class par reusable method |
| Syntax | `name -> "Hello, " + name` | `new Greeting() { ... }` | `String hello(String name)` |
| Kab use karo | Chhote callbacks, filters, comparators | Multiple methods ya instance state | Core domain logic jo unit-test ho |
| Common pitfall | Captured local ko reassign karna | 1 method ke liye noisy boilerplate | 30-line ke lambdas likhna |

Kaun sa chunein? Chhote inline behavior ke liye lambda, reusable/testable domain logic ke liye named method, aur fields ya multiple methods ke liye hi anonymous class use karein.

## Example

Pehle do single-method interfaces (`Greeting` aur `Charge`) ko lambdas se implement karein, jisme effectively final local variable `fee` capture hota hai.

```java LambdaGreet.java run
public class LambdaGreet {
    public static void main(String[] args) {
        // the lambda is the hello method
        Greeting greet = name -> "Hello, " + name;
        System.out.println(greet.hello("Meera"));
        int fee = 40;
        Charge charge = extra -> fee + extra;
        System.out.println(charge.total(10));
    }
}

interface Greeting {
    String hello(String name);
}

interface Charge {
    int total(int extra);
}
```

**Expected output**

```output
Hello, Meera
50
```

- `fee` `40` hai aur kabhi reassign nahi hua, isliye `extra -> fee + extra` use legally capture karke `50` return karta hai.

Agla, ek boolean predicate interface `Pass` implement karein.

```java LambdaPass.java run
public class LambdaPass {
    public static void main(String[] args) {
        // a second interface, still one method
        Pass pass = marks -> marks >= 40;
        System.out.println(pass.ok(40));
        System.out.println(pass.ok(39));
    }
}

interface Pass {
    boolean ok(int marks);
}
```

**Expected output**

```output
true
false
```

### Khud try karo

`fee` `40` hai, aur lambda `extra -> fee + extra` hai. `total(10)` kya print karega, aur lambda banane se pehle `fee = 0;` likhne par kya hoga?

:::answer
Yeh `50` print karega. `fee = 0;` karne se compile error aayega kyunki captured local variables ka effectively final hona zaroori hai.
:::

## Common mistakes

- **Multi-method interface target karna:** Lambdas sirf ek abstract method wale interfaces par kaam karte hain.
- **Captured locals reassign karna:** Lambda ke andar use hone wale local variable ko badalne par code compile nahi hota.
- **Bade lambdas likhna:** Multi-line business logic ko readability aur testing ke liye named method mein rakhna chahiye.
- **Bina `return` ke `{}` use karna:** Jab method `void` na ho, to block body `{ ... }` mein explicit `return` likhna zaroori hai.

## Summary

- Lambda bina class boilerplate ke functional interface ke single abstract method ko implement karta hai.
- Single expressions ke liye `param -> expr` aur multi-statement blocks ke liye `(params) -> { return ...; }` use karein.
- Captured local variables ka effectively final hona zaroori hai (ek baar assign, kabhi modify nahi).
- Compiler target interface se parameter types apne aap infer kar leta hai.
- Complex domain logic ke liye named methods aur chhote inline behaviors ke liye lambdas chunein.

Aage `Functional Interfaces` Java ke built-in `Predicate`, `Function`, `Consumer`, aur `Supplier` types dikhayega taaki aapko har baar custom interfaces na likhne padein.

## Practice

1. `Greeting greet = name -> "Hello, " + name;` ke saath `greet.hello("Meera")` kya print karega?

:::answer
`Hello, Meera`.
:::

2. `int fee = 40;` aur `extra -> fee + extra` ke saath `total(10)` kya return karega, aur `fee = 0;` compile kyun nahi hoga?

:::answer
`50`. `fee = 0;` likhne se captured local variables ka effectively-final rule toot jata hai.
:::

## Interview Q&A

:::qa
Java mein lambda kya hai?
---
Lambda ek concise anonymous function hai jo functional interface ke single abstract method ko implement karta hai. Compiler target interface se parameter types infer karta hai aur peeche implementation generate karta hai.
:::

:::qa
Effectively final ka kya matlab hai?
---
Lambda ke dwara capture kiya gaya local variable enclosing method mein dubara reassign nahi ho sakta, bhale hi us par `final` keyword na laga ho. Aisa isliye kyunki lambda variable ki value ki copy capture karta hai.
:::

:::qa
Lambda anonymous class se kaise alag hai?
---
Anonymous class fields define kar sakti hai aur multiple abstract methods implement kar sakti hai, jabki lambda minimal syntax ke saath sirf ek abstract method implement karta hai. Dono effectively final local variables capture kar sakte hain.
:::

:::qa
Lambda likhne se kab bachna chahiye?
---
Jab target interface mein ek se zyada abstract methods hon, jab aapko mutable instance state chahiye ho, ya jab logic itni complex ho ki ek named method padhne, debug karne aur unit-test karne mein zyada saaf rahe.
:::