---
title: Methods
slug: methods
section: java-core
description: Method parameters aur optional return value ke saath ek named reusable block hai, aur Java strictly pass-by-value hai.
tags: [methods, overloading, pass-by-value]
template: concept
---

## Why it matters

Fee ya discount formula ko teen jagah copy-paste karne par drift pakka hai—ek jagah update hoga aur baaki do galat bill banayenge. Logic ko ek **method** mein rakhne se aap ek baar fix karke har jagah reuse kar sakte ho.

Asli job mein yeh yahan dikhega: pricing/validation helpers, clean overloaded APIs, aur interviews mein Java ka **pass-by-value** behavior samjhana.

## Definition

**Method** ek named, reusable code block hai jo **parameters** leta hai aur `return` se optional result wapas bhejta hai.
- `void` method ek action karta hai aur kuch return nahi karta.
- Method ka **signature** uska naam aur order mein parameter types hote hain (return type included nahi).

## How it works

### 1. Signature aur Method Overloading

Same naam aur **alag parameter lists** wale do methods (jaise `fee(int)` aur `fee(int, int)`) **overloaded** hote hain—compiler compile time par sahi method chunta hai. Sirf return type badalne par code compile nahi hota kyunki call site ek jaisi dikhti hai.

| | Overloading | Overriding |
| --- | --- | --- |
| Kya hai | Same naam, alag parameter lists | Subclass parent ke same signature ko replace karta hai |
| Kab resolve hota | Compile time | Runtime (object type se) |
| Common pitfall | Sirf return type badalne par compile error | Parameter types badalne par override ke bajaye overload banna |

### 2. Pass-by-Value (Primitives vs References)

Java **hamesha pass-by-value** hai—woh hamesha ek copy bhejta hai:

| | Primitive (`int`) parameter | Reference (`int[]`, `StringBuilder`) parameter |
| --- | --- | --- |
| Kya copy hota hai | Primitive value khud | Object reference ki ek copy |
| Method ke andar mutate | Caller ka variable unchanged rehta hai | Shared object mutate hota hai (`scores[0] += 5`) |
| Parameter reassign | Caller ka variable unchanged rehta hai | Sirf local parameter repoint hota hai (`name = new ...`) |

Kaun sa chunein? Jab caller ko updated number ya `String` chahiye ho tab naya value return karo; array ya `StringBuilder` ko tabhi mutate karo jab shared object badalna intentional ho.

## Example

Pehle value-returning methods (`share`, `leftOver`) aur `void` printer (`announce`) se bill split karo.

```java ShareBill.java run
public class ShareBill {
    public static void main(String[] args) {
        // share returns the int; announce only prints
        int each = share(200, 3);
        announce(each);
        announce(leftOver(200, 3));
    }

    static int share(int rupees, int people) {
        return rupees / people;
    }

    static int leftOver(int rupees, int people) {
        return rupees % people;
    }

    static void announce(int value) {
        System.out.println(value);
    }
}
```

**Expected output**

```output
66
2
```

- `share` `66` return karta hai, `leftOver` `2` return karta hai, aur `announce` bina kuch return kiye print karta hai.

Ab tuition-only aur tuition-plus-bus ke liye `fee` overload karo.

```java FeeDesk.java run
public class FeeDesk {
    public static void main(String[] args) {
        // the argument count picks the method
        System.out.println(fee(40000));
        System.out.println(fee(40000, 2000));
    }

    static int fee(int tuition) {
        return tuition;
    }

    static int fee(int tuition, int bus) {
        return tuition + bus;
    }
}
```

**Expected output**

```output
40000
42000
```

- Argument count compile time par `fee(int)` ya `fee(int, int)` select karta hai.

Aakhir mein `int`, array, aur `StringBuilder` par pass-by-value dekho.

```java PassCopy.java run
public class PassCopy {
    public static void main(String[] args) {
        // int is a copy; the array slot and the builder are shared objects
        int marks = 40;
        bump(marks);
        System.out.println(marks);
        int[] scores = {40, 50};
        bumpSlot(scores);
        System.out.println(scores[0]);
        StringBuilder name = new StringBuilder("Mee");
        grow(name);
        System.out.println(name.toString());
        retitle(name);
        System.out.println(name.toString());
    }

    static void bump(int marks) {
        marks = marks + 5;
    }

    static void bumpSlot(int[] scores) {
        scores[0] = scores[0] + 5;
    }

    static void grow(StringBuilder name) {
        name.append("ra");
    }

    static void retitle(StringBuilder name) {
        name = new StringBuilder("Rahul");
    }
}
```

**Expected output**

```output
40
45
Meera
Meera
```

- `bump` ne sirf apni local `marks` copy badli; `bumpSlot` aur `grow` ne shared objects mutate kiye; `retitle` ne sirf apna local reference badla.

### Khud try karo

`share(100, 4)` aur `leftOver(100, 4)` kya return karte hain?

:::answer
`share(100, 4)` `25` aur `leftOver(100, 4)` `0` return karta hai. Dono khud print nahi karte—caller decide karta hai ki returned value ke saath kya karna hai.
:::

## Common mistakes

- **Sirf return type alag rakhna:** Compile nahi hota kyunki method signature same hai.
- **`void` call assign karna:** `int x = announce(66);` compile nahi hota.
- **Primitive mutation caller mein dikhne ki ummeed:** Method ke andar `marks = marks + 5` caller ka `int` nahi badalta.
- **Parameter reassignment caller mein dikhne ki ummeed:** `name = new StringBuilder(...)` caller ka reference nahi badalta.

## Summary

- Method reusable logic ko naam, parameters, aur return type (ya `void`) ke saath package karta hai.
- Method signature uska naam aur parameter types hote hain—return type excluded hota hai.
- **Overloading** same naam aur alag parameter lists wale methods banata hai, jo compile time par resolve hote hain.
- Java strictly **pass-by-value** hai: primitives value copy karte hain, aur objects reference copy karte hain.
- Passed object (`arr[0]`, `sb.append`) mutate karne par caller ko badlav dikhta hai, jabki parameter reassign karne par nahi.

Aage aap **Classes and Objects** seekhoge taaki fields aur instance methods ko reusable blueprints mein bundle kar sako.

## Practice

1. `int marks = 40;` aur `bump(marks)` apne parameter mein `5` add karta hai. `main` `marks` ke liye kya print karega, aur updated value wapas kaise loge?

:::answer
`main` `40` print karega, kyunki `bump` ne sirf apni local copy badli. `bump` se `marks + 5` return karo aur `main` mein assign karo: `marks = bump(marks);`.
:::

## Interview Q&A

:::qa
Java mein method signature kis cheez se banta hai?
---
Method ka naam aur order mein uske parameter types. Return type signature ka hissa nahi hota, isliye sirf return type badal kar overload nahi kar sakte.
:::

:::qa
Java pass-by-value hai ya pass-by-reference?
---
Strictly **pass-by-value**. Primitives mein value copy hoti hai; objects mein **reference** copy hota hai—isliye object ke fields/elements mutate karne par caller ko dikhta hai, par parameter reassign karne par nahi.
:::

:::qa
Overloading aur overriding mein kya farak hai?
---
Overloading ek hi class mein same naam aur alag parameter lists use karta hai (compile time par resolve). Overriding subclass mein parent ke exact same signature ko redefine karta hai (runtime par resolve).
:::

:::qa
Method ko kab value return karni chahiye aur kab void hona chahiye?
---
Jab caller ko result store, test, ya combine karna ho tab value return karo. `void` tab use karo jab method sirf koi side effect (print ya object mutate) kare.
:::
