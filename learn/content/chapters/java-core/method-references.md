---
title: Method references
slug: method-references
section: java-core
description: Method reference (::) ek aise lambda ka shorthand hai jo sirf ek maujood method ko call karta hai.
tags: [method-reference, lambda]
template: concept
---

## Why it matters

`text -> text.length()` likhne mein aap ek parameter sirf isliye declare karte hain taaki use seedha ek existing method mein forward kar sakein. `String::length` bilkul wahi kaam kam shor aur poori clarity ke saath karta hai.

Asli job mein yeh yahan dikhega: stream `map(...)` calls mein `String::length` ya `User::getEmail`, `reduce(...)` mein `Integer::sum`, ya `forEach(...)` mein `System.out::println` pass karna.

## Definition

**Method reference** (`Owner::method`) ek aise lambda ka shorthand hai jo sirf ek maujood method ko call karta hai aur kuch nahi karta.
- Target functional interface ke against **compile time** par verify hota hai (koi runtime reflection nahi).
- Chaar forms: **static** (`Integer::sum`), **bound instance** (`System.out::println`), **unbound instance** (`String::length`), aur **constructor** (`Card::new`).

## How it works

### 1. Chaar Forms

```text
Integer::sum          // static:        (a, b) -> Integer.sum(a, b)
System.out::println   // bound:         x -> System.out.println(x)  (receiver fixed)
String::length        // unbound:       s -> s.length()             (first arg is receiver)
ArrayList::new        // constructor:   () -> new ArrayList<>()
```

Referenced method ki parameter list aur return type target functional interface ke single abstract method se match karni chahiye. `System.out::println` `Consumer<String>` (`void`) mein fit hota hai, jabki `String::length` `Function<String, Integer>` (`int`) mein.

### 2. Method Reference vs. Lambda

| | Method reference | Lambda |
| --- | --- | --- |
| Kya hai | Ek existing method ki taraf pointer | Inline function body |
| Syntax | `String::length` | `text -> text.length()` |
| Kab use karo | Single direct method call | Null checks, math, ya multiple steps |
| Common pitfall | Extra logic hone par bhi `::` lagana | `x -> System.out.println(x)` likhna |

Kaun sa chunein? Jab lambda sirf arguments ko ek method mein forward kare tab `::` use karein. Jab bhi null check, extra arithmetic, ya doosra step jodna ho (jaise `s -> s == null ? 0 : s.length()`) tab lambda likhein.

## Example

Pehle `String::length` (unbound instance) aur `System.out::println` (bound instance) use karein.

```java RefUse.java run
import java.util.ArrayList;
import java.util.function.Function;

public class RefUse {
    public static void main(String[] args) {
        // String::length is the method, not a new class
        Function<String, Integer> len = String::length;
        System.out.println(len.apply("Meera"));
        ArrayList<String> names = new ArrayList<String>();
        names.add("Aman");
        names.add("Meera");
        names.forEach(System.out::println);
    }
}
```

**Expected output**

```output
5
Aman
Meera
```

- `names` ek `ArrayList` hai, isliye `forEach(System.out::println)` insertion order mein pehle `"Aman"` aur phir `"Meera"` visit karta hai.

Agla, dono arguments ko ek static method reference (`Integer::sum`) mein pass karein.

```java SumRef.java run
public class SumRef {
    public static void main(String[] args) {
        // static method, both numbers arrive as arguments
        Add add = Integer::sum;
        System.out.println(add.apply(40, 10));
    }
}

interface Add {
    int apply(int left, int right);
}
```

**Expected output**

```output
50
```

### Khud try karo

`String::length` ko `"Aman"` par apply kiya gaya hai. `apply("Aman")` kaunsa integer return karega?

:::answer
`4`. `"Aman"` ko receiver ke roop mein `"Aman".length()` mein pass kiya jata hai.
:::

## Common mistakes

- **Extra logic hone par `::` force karna:** Null checks ya `+ 1` offsets ke liye method reference nahi, lambda chahiye.
- **Signature mismatch:** Jahan `Consumer` (`void`) chahiye wahan `String::length` (`int` return) pass karne par compile error aata hai.
- **`forEach` se sorting ki ummeed:** `forEach(System.out::println)` collection ke order ko follow karta hai (`ArrayList` insertion order rakhta hai; `HashSet` nahi).
- **`::` ko reflection samajhna:** Method references lambdas ki tarah compile time par type-check hote hain.

## Summary

- Method reference (`::`) ek aise lambda ka shorthand hai jo sirf ek maujood method invoke karta hai.
- Iske chaar forms hain: static (`Integer::sum`), bound instance (`System.out::println`), unbound instance (`String::length`), aur constructor (`Card::new`).
- Compiler method ki maujoodgi aur signature match compile time par check karta hai.
- Jab bhi null checks, transformations, ya multiple statements chahiye hon tab lambda use karein.
- `forEach(System.out::println)` underlying collection ka iteration order preserve karta hai.

Aage `Streams` declarative data pipelines ke andar `String::length` aur `Integer::sum` jaise method references use karta hai.

## Practice

1. `Function<String, Integer> len = String::length;` ke saath `len.apply("Meera")` kya print karega?

:::answer
`5`.
:::

2. Ek `ArrayList` mein `"Aman"` aur phir `"Meera"` add hota hai, aur `forEach(System.out::println)` call hota hai. Dono output lines kya hongi?

:::answer
`Aman` aur uske baad `Meera`.
:::

## Interview Q&A

:::qa
Method reference kya hai?
---
Yeh ek aise lambda ka compact syntax (`Owner::method`) hai jo sirf ek maujood method call karta hai—jaise `s -> s.length()` ke bajaye `String::length`.
:::

:::qa
Method references ki chaar forms kaun si hain?
---
Static (`Integer::sum`), bound instance (`System.out::println`—receiver pehle se fixed), unbound instance (`String::length`—pehla argument receiver banta hai), aur constructor (`Card::new`).
:::

:::qa
Lambda method reference se behtar kab hota hai?
---
Jab bhi aapko ek single direct call se zyada kaam karna ho—jaise null checks (`s -> s == null ? 0 : s.length()`), extra math, ya return karne se pehle logging.
:::

:::qa
Kya method reference runtime reflection use karta hai?
---
Nahi. Compiler compile time par target method ko resolve aur type-check karta hai, aur lambda jaisi hi functional interface implementation generate karta hai.
:::