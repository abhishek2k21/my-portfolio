---
title: Variables aur Types
slug: variables
section: java-core
description: Variable ek named memory slot hai jiska declared type decide karta hai ki usmein kaun si value store hogi.
tags: [variables, types, int, string]
template: concept
---

## Why it matters

Socho ek order ID counter `int` mein store hai. Mahinon tak sab mast chalta hai, phir ek din counter `2,147,483,647` pe pahunchta hai. Agla order `1` add karta hai, aur crash hone ke bajaye Java bina kisi error ke silently counter ko `-2,147,483,648` par palat deti hai! Ya koi fee `double` mein rakhta hai aur paise ke rounding bugs se pareshan hota hai.

Real backend code mein database IDs ke liye `long`, paise ke liye whole integers (`int`/`long`), aur memory mein types kaise behave karte hain yeh jaanna silent data bugs se bachata hai.

## Definition

**Variable** ek named memory slot hai jo ek declared type ki ek value store karta hai. Aap pehle type aur naam declare karte ho (`int roll = 17;`) ya padhne se pehle value assign karte ho, aur `=` usi slot mein nayi value daalta hai jabki `javac` galat type ko turant rok deta hai.

## How it works

### Memory step by step: primitives, ranges, aur overflow

Chalo trace karte hain ki memory mein kya hota hai. Jab aap `int roll = 17;` likhte ho, to Java 32 bits ki jagah reserve karti hai, us slot ko `roll` naam deti hai, aur `17` seedha usi slot mein rakh deti hai.

Ab ek sawaal: 32-bit `int` `2,147,483,647` par hi kyun ruk jaata hai? Kyunki signed integers **two's complement** use karte hain—ek bit sign ke liye jaata hai, isliye `n` bits ki range `-2^(n-1)` se `2^(n-1) - 1` hoti hai. `0` ek non-negative pattern le leta hai, isliye ek negative number zyada hota hai. Max cross karke `1` add karne par bits bina warning ke negative side wrap ho jaati hain.

| Type | Bits | Range / Notes |
| --- | --- | --- |
| `byte` | 8 | `-128` se `127` |
| `short` | 16 | `-32,768` se `32,767` |
| `int` | 32 | `-2,147,483,648` se `2,147,483,647` |
| `long` | 64 | `-2^63` se `2^63 - 1` (bade literals pe `L` lagao) |
| `char` | 16 | `0` se `65,535` (unsigned UTF-16 character, single quotes `'B'`) |
| `float` | 32 | ~`±3.4×10^38` (`f` suffix zaroori, jaise `18.5f`) |
| `double` | 64 | ~`±1.8×10^308` (decimal literals ka default) |
| `boolean` | JVM-dependent | `true` ya `false` (size spec mein fixed nahi) |

Yahan teen baatein hain jahan 90% log shuruat mein atak jaate hain. Pehla, whole numbers default mein `int` hote hain aur decimals `double`, isliye `3000000000L` pe `L` aur `18.5f` pe `f` lagana padta hai. Doosra, widening (`int` se `double`) automatic hoti hai aur isme kuch loss nahi hota (lekin `long` se `float`/`double` bhi automatic hai aur bade values pe precision loss ho sakta hai), lekin narrowing (`(int) 86.9`) zero ki taraf `.9` kaat kar `86` banati hai aur explicit cast maangti hai. Teesra, `final int PASS_MARK = 40;` lagane se slot lock ho jaata hai aur `javac` dubara assignment allow nahi karti.

### Primitive vs Reference (`String`)

| | Primitive (`int`, `double`, `boolean`) | Reference (`String`, objects) |
| --- | --- | --- |
| Kya store karta hai | Slot mein seedha value | Heap object ka reference |
| Syntax | `int roll = 17;` | `String name = "Meera";` |
| Nullability | Kabhi `null` nahi | `null` ho sakta hai |
| Common pitfall | Overflow silently wrap hona | `.equals()` ki jagah `==` lagana |

Roz ke code mein normal counts ke liye `int`, 2 billion se badi IDs ke liye `long`, non-money decimals ke liye `double`, paise ke liye whole integers (`int`/`long`), aur text ke liye `String` (double quotes) use karo.

:::diagram
title: One named slot
caption: The slot is called roll, its type is int, and the value inside is 17. The type is the shape of the box, not a second value.
lane: roll | int | 17
:::

## Example

Pehle alag-alag types ke variables (`long` with `L`, `boolean`, `char`) declare aur print karo.

```java TypeDemo.java run
public class TypeDemo {
    public static void main(String[] args) {
        // L is optional here (value fits in int); char uses single quotes
        long population = 1400000000L;
        boolean paid = true;
        char section = 'B';
        System.out.println(population);
        System.out.println(paid);
        System.out.println(section);
    }
}
```

**Expected output**

```output
1400000000
true
B
```

`1400000000L` mein `L` optional hai kyunki 1,400,000,000 `int` (max 2,147,483,647) mein fit ho jaata hai; `L` sirf `int` range se bade literals pe zaroori hai, jaise `3000000000L`. `'B'` ek `char` hai, jabki `"B"` ek `String` hai.

Ab `Integer.MAX_VALUE` mein `1` add karne par silent two's-complement overflow dekho.

```java OverflowDemo.java run
public class OverflowDemo {
    public static void main(String[] args) {
        // Two's complement wraps past the top bit
        int top = Integer.MAX_VALUE;
        System.out.println(top);
        System.out.println(top + 1);
        byte low = (byte) 128;
        System.out.println(low);
    }
}
```

**Expected output**

```output
2147483647
-2147483648
-128
```

`Integer.MAX_VALUE + 1` bina kisi runtime error ke `-2147483648` par wrap ho jaata hai.

Aakhir mein automatic widening (`int` se `double`) aur explicit narrowing (`double` se `int`) dekho.

```java CastDemo.java run
public class CastDemo {
    public static void main(String[] args) {
        // Widening keeps the value; narrowing drops the fraction
        int rupees = 100;
        double widened = rupees;
        int narrowed = (int) 86.9;
        System.out.println(widened);
        System.out.println(narrowed);
    }
}
```

**Expected output**

```output
100.0
86
```

`(int) 86.9` round karke `87` nahi banta, balki zero ki taraf truncate hokar `86` ho jaata hai.

### Khud try karo

Aap likhte ho `int marks = 86.5;`. `javac` kya karega, aur ise kaise fix karoge?

:::answer
`javac` compile error dega kyunki `86.5` ek `double` hai aur Java silently `.5` nahi girati. Decimal rakhne ke liye `double marks = 86.5;` likho, ya whole number ke liye `int marks = 86;`.
:::

## Common mistakes

- `=` (value assign karna) aur `==` (do values compare karna) ko aapas mein mix kar dena.
- `long id = 3000000000;` bina `L` ke likhna—`javac` ise out-of-range `int` maan kar fail ho jaata hai.
- Text ke liye `'Meera'` jaise single quotes lagana—`String` ke liye double quotes `"Meera"` aur sirf ek `char` ke liye `'M'` use karo.
- Bina initialize kiye local variable padhna—Java mein local variables ki koi default value nahi hoti.

## Summary

- Variable ek named slot hai jiska declared type decide karta hai ki usmein kya store ho sakta hai.
- Normal counts ke liye `int` (32-bit) aur ~2.14 billion se badi IDs/totals ke liye `long` (64-bit, `L` suffix) use karo.
- Integer overflow two's complement mein bina exception diye silently wrap ho jaata hai.
- Narrowing casts jaise `(int) 86.9` zero ki taraf truncate karte hain; `final` reassignment rokta hai.
- Primitives seedha value store karte hain aur `null` nahi ho sakte; `String` ek object reference type hai.

## Practice

1. Kisi ne `long id = 3000000000;` bina `L` ke likha. Yeh compile kyun nahi hota, aur fix kya hai?

:::answer
Bina `L` ke Java `3000000000` ko `int` literal maanti hai, jo `Integer.MAX_VALUE` (`2,147,483,647`) se bada hai. `3000000000L` likhne se compiler ise `long` maan leta hai.
:::

## Interview Q&A

:::qa
int ki range -2,147,483,648 se 2,147,483,647 tak kyun hoti hai?
---
32-bit signed `int` two's complement (`-2^31` se `2^31 - 1`) use karta hai. Kyunki `0` ek non-negative pattern le leta hai, isliye ek negative value zyada hoti hai.
:::

:::qa
Jab int overflow hota hai to kya hota hai?
---
Woh bina exception throw kiye silently minimum negative value (`Integer.MAX_VALUE + 1` -> `Integer.MIN_VALUE`) par wrap ho jaata hai. Overflow pakadne ke liye `long` ya `Math.addExact` use karo.
:::

:::qa
String primitive types se kaise alag hai?
---
Primitives (`int`, `double`, `boolean`, `char`) seedha value store karte hain aur `null` nahi ho sakte. `String` ek reference type hai jo memory mein object ko point karta hai aur `null` ho sakta hai.
:::

:::qa
Widening aur narrowing casts mein kya farak hai?
---
Widening (jaise `int` se `double`) automatic hoti hai; `int` se `double` mein kuch loss nahi hota, par `long` se `float` ya `double` mein bahut bade values pe precision chupchaap loss ho sakta hai. Narrowing (jaise `(int) 86.9`) ke liye explicit cast chahiye aur yeh fractional part ko zero ki taraf truncate kar deti hai.
:::

### Interview me ye bolo:

- "Java mein 8 primitive types seedha value store karte hain, jabki reference variables heap par bane objects ko point karte hain."
- "Chhote type se bade type mein widening automatic hoti hai, par `long` se `float` ya `double` mein (limited mantissa ki wajah se) precision loss ho sakta hai."
- "Local variables ko default value nahi milti; bina initialize kiye padhne par compiler error deta hai."
