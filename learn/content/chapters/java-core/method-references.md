---
title: Method references
slug: method-references
section: java-core
description: Method reference (::) ek aise lambda ka shorthand hai jo sirf ek maujood method ko call karta hai.
tags: [method-reference, lambda]
template: concept
---

## Why it matters

`text -> text.length()` ko dhyaan se dekho. Tumne ek parameter `text` sirf isliye banaya taaki us par `.length()` call kar sako aur kuch nahi. Yeh faltu parameter code mein noise badhata hai jabki koi naya logic hai hi nahi.

Jab koi lambda sirf ek maujood method ko seedha call kar raha ho—jaise `s.length()` (`String::length`), `Integer.sum(...)`, ya `System.out.println(...)`—to Java kehta hai itna lamba mat likho, `::` lagao aur seedha us method ki taraf ishara kar do (`String::length`).

## Definition

**Method reference** (`Owner::method`) ek aise lambda ka shorthand hai jiska poora kaam sirf ek maujood method ko call karna hota hai.

Ismein koi runtime reflection nahi chalti: compiler **compile time** par hi check kar leta hai ki target method exist karta hai ya nahi aur uski parameter list tatha return type functional interface ke single abstract method ke compatible hai ya nahi (`Consumer<String>` jaise `void` target par `String::length` bhi compile ho jaata hai aur return value discard ho jaati hai). Iske chaar forms hote hain: **static** (`Integer::sum`), **bound instance** (`System.out::println`), **unbound instance** (`String::length`), aur **constructor** (`Card::new`).

## How it works

### `::` ke chaaron forms ko trace karna

Jab bhi `Owner::method` padho, to dekho `::` ke left side mein kya likha hai—wahi batata hai ki receiver object kahan se aayega:

```java
Integer::sum          // static:        (a, b) -> Integer.sum(a, b)
System.out::println   // bound:         x -> System.out.println(x)  (receiver fixed)
String::length        // unbound:       s -> s.length()             (first arg is receiver)
ArrayList::new        // constructor:   () -> new ArrayList<>()
```

Yahan **bound** aur **unbound** instance reference ka farak samajhna zaroori hai, kyunki aksar log yahin confuse hote hain. `System.out::println` mein `System.out` pehle se ek object maujood hai, isliye lambda ka argument `x` seedha `println(x)` ke andar jaata hai. Lekin `String::length` mein `String` ek class ka naam hai, koi object nahi—isliye functional interface mein jo pehla argument aayega (`"Meera"`), wahi receiver banega aur usi par `.length()` chalega.

### Method reference banaam lambda

| | Method reference | Lambda |
| --- | --- | --- |
| Kya hai | Ek existing method ki taraf pointer | Inline function body |
| Syntax | `String::length` | `text -> text.length()` |
| Kab use karo | Single direct method call | Null checks, math, ya multiple steps |
| Common pitfall | Extra logic hone par bhi `::` lagana | `x -> System.out.println(x)` likhna |

Jab lambda apne arguments ko bina chhed-chhad kiye seedha ek method ko pass kar de, tab `::` use karo. Jaise hi null check, `+ 1` jaisa math, ya doosra step aaye (`s -> s == null ? 0 : s.length()`), turant normal lambda likho.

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

- Null check ya `+ 1` jaisa extra logic hone par bhi zabardasti `::` lagane ki koshish karna; aise mein seedha lambda likhna zyada saaf hota hai.
- `Consumer<String>` (`void`) wali jagah `String::length` (`int` return) pass karne par compile error ki umeed karna—yeh actually **compile ho jaata hai**, aur Java return value ko discard kar deta hai.
- Yeh maan lena ki `forEach(System.out::println)` elements ko sort karta hai ya har jagah order guarantee karta hai; `Collection.forEach` collection ke apne iteration order mein chalta hai (`ArrayList` insertion order rakhta hai, `HashSet` nahi), jabki `Stream.forEach` mein encounter-order guarantee nahi hoti (stream par order chahiye ho to `forEachOrdered` use karein).
- `::` ko runtime reflection samajhna; compiler compile time par hi method reference ko resolve aur type-check kar deta hai.

## Summary

- Method reference (`::`) ek aise lambda ka shorthand hai jo sirf ek maujood method invoke karta hai.
- Iske chaar forms hain: static (`Integer::sum`), bound instance (`System.out::println`), unbound instance (`String::length`), aur constructor (`Card::new`).
- Compiler method ki maujoodgi aur compatible signature compile time par check karta hai (`void` target jaise `Consumer<String>` par return value discard karna bhi valid hai).
- Jab bhi null checks, transformations, ya multiple statements chahiye hon tab lambda use karein.
- `Collection.forEach` underlying collection ka iteration order follow karta hai (`ArrayList` insertion order rakhta hai), jabki `Stream.forEach` encounter order guarantee nahi karta (order chahiye to `forEachOrdered` use karein).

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

### Interview me ye bolo:

- "Method reference ke char roop hote hain: static (`Integer::sum`), bound object (`obj::method`), unbound type (`String::length`), aur constructor (`ArrayList::new`)."
- "Jab lambda bina kuch badle seedha ek existing method ko call kar raha ho, tabhi `::` lagana code ko saaf banata hai."
- "`Consumer<String>` jahan `void` maangta hai wahan `String::length` bhi compile ho jaata hai—uska return value bas discard kar diya jaata hai."
