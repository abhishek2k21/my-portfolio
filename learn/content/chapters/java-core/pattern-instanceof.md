---
title: "Pattern instanceof"
slug: pattern-instanceof
section: java-core
description: "instanceof String name ek hi step mein type test aur variable bind karta hai, jisse unsafe manual casts khatam hote hain."
tags: ["instanceof", "pattern", "java-16"]
code: java
template: concept
---

## Why it matters

Purane `instanceof` mein aapko ek line par type check aur agli line par manual cast likhni padti hai. Agar check aur cast alag ho jayein, to code compile ho kar runtime par `ClassCastException` de deta hai.

Asli job mein yeh yahan dikhega: alag-alag event payloads handle karna, deserialized `Object` fields padhna, ya `equals()` likhte waqt type naam repeat karne se bachna.

## Definition

**Pattern matching for `instanceof`** ek hi step mein object ka type check karta hai aur local variable bind karta hai.
- Yeh **Java 16** (March 2021) mein final hua aur **Java 17 LTS** mein shaamil hai.
- Agar `value instanceof String name` pass ho, to `name` matching branch ke andar seedha `String` type ka hota hai.
- Agar check fail ho (ya `value` `null` ho), to `name` bind nahi hota aur `if` block skip ho jaata hai.

## How it works

### 1. Ek Step Mein Check aur Bind

Purana code type ko do baar likhta hai: `if (value instanceof String)` aur phir `(String) value`. Pattern matching doosri cast hata deta hai:

```text
Object payload = "Meera";
if (payload instanceof String name) {
    System.out.println(name.toUpperCase()); // name pehle se String hai
}
```

Aap `&&` ke saath extra condition bhi jod sakte ho:

```text
if (payload instanceof String name && !name.isBlank()) {
    System.out.println(name);
}
```

### 2. Scoping aur `null` Handling

- **Flow scoping:** `name` sirf wahin scope mein rehta hai jahan compiler prove kar sake ki pattern match hua hai. `else` block mein `name` likhne par compile error aata hai.
- **Early-return scoping:** Agar aap check negate karo (`if (!(obj instanceof String s)) return;`), to `s` poore baaki method mein scope mein rehta hai.
- **`null` par safe:** `null instanceof String name` bina `NullPointerException` diye `false` deta hai aur kuch bind nahi karta.
- **Same runtime cost:** Andar se yeh bilkul wahi type check chalaata hai jo purana `instanceof` karta hai—fayda safety ka hai, speed ka nahi.

| | Pattern `instanceof` | `instanceof` + manual cast |
| --- | --- | --- |
| Kya hai | Ek step mein type test aur binding | Ek line test, agli line cast |
| Syntax | `instanceof String name` | `instanceof String` phir `(String) value` |
| Scope | `name` sirf safal check ke andar | Cast variable galat jagah ya galat type mein ja sakta hai |
| Runtime cost | Wahi type test, zero extra cast | Wahi type test, redundant cast |
| Common pitfall | `else` mein `name` use karna | `Integer` check karke `String` cast karna |

Kaun sa chunein? Java 16+ codebases mein hamesha pattern `instanceof` use karein taaki compiler check aur variable type ka match enforce kare.

## Example

Pehle dekhein ki ek `Object` reference se ek hi step mein `String` kaise bind hota hai.

```java NameBind.java run
public class NameBind {
    public static void main(String[] args) {
        // instanceof binds the name when the value is a String
        Object value = "Meera";
        if (value instanceof String name) {
            System.out.println(name);
        }
    }
}
```

**Expected output**

```output
Meera
```

- Kyunki `value` ek `String` hai, `name` bind hota hai aur bina manual `(String)` cast ke print ho jaata hai.

Ab dekhein jab `value` mein `Integer` ho to kya hota hai.

```java OtherBind.java run
public class OtherBind {
    public static void main(String[] args) {
        // an Integer is not a String, so the else prints other
        Object value = Integer.valueOf(4);
        if (value instanceof String name) {
            System.out.println(name);
        } else {
            System.out.println("other");
        }
    }
}
```

**Expected output**

```output
other
```

- `Integer.valueOf(4)` `String` check fail karta hai, isliye execution `else` mein jaata hai aur `other` print karta hai (`name` wahan scope ke bahar hai).

### Khud try karo

Agar `value` `null` ho, to kya `value instanceof String name` `NullPointerException` dega, aur `else` branch mein `name` kyun nahi use kar sakte?

:::answer
Yeh bina `NullPointerException` diye `false` return karta hai aur kuch bind nahi hota. `else` ke andar `name` scope ke bahar hota hai kyunki compiler wahan `value` ke `String` hone ki guarantee nahi de sakta.
:::

## Common mistakes

- **Ise Java 17 ka feature samajhna:** Yeh Java 16 mein final hua tha aur Java 17 LTS mein carry forward hua.
- **`else` mein `name` use karna:** Pattern fail hone par binding scope mein nahi rehti.
- **Manual cast likhe rehne dena:** `instanceof String name` ke baad `(String) value` likhna pattern ka fayda khatam kar deta hai.
- **`null` par `NullPointerException` ki ummeed:** `null instanceof String name` safely `false` return karta hai.
- **Ise zyada tez maanna:** Runtime speed purane `instanceof` jaisi hi hai; asli fayda safety aur clean code hai.

## Summary

- `instanceof String name` ek hi step mein type check karta hai aur `name` bind kar deta hai.
- Jab `value` `"Meera"` ho, to `if` branch mein `name` seedha `String` ki tarah bind hota hai.
- Jab `value` `Integer` ya `null` ho, to pattern `false` deta hai aur `else` chalta hai.
- Flow scoping `name` ko `else` se bahar rakhta hai, jisse unsafe access rukta hai.
- Java 16 (March 2021) mein final hua aur Java 17+ backend codebases mein standard hai.

Aage `Virtual threads` chapter mein dekhenge ki `Thread.startVirtualThread` aur `join` high-concurrency I/O ko kaise aasaan banate hain.

## Practice

1. `NameBind` kya print karta hai, aur isme alag cast kyun nahi hai?

:::answer
Yeh `Meera` print karta hai. Pattern `value instanceof String name` ek hi step mein type check aur `name` binding kar deta hai, isliye alag `(String)` cast ki zaroorat nahi padti.
:::

2. `OtherBind` `other` kyun print karta hai, aur `else` mein `name` compile kyun nahi hoga?

:::answer
`Integer.valueOf(4)` `String` nahi hai, isliye pattern fail hota hai aur `else` block `other` print karta hai. `else` mein `name` scope ke bahar hai kyunki check ne `value` ka `String` hona prove nahi kiya.
:::

## Interview Q&A

:::qa
Pattern instanceof purani cast approach se kya alag karta hai?
---
Yeh type check aur variable binding ko ek step (`instanceof String name`) mein jod deta hai. Type naam repeat nahi karna padta, mismatched cast se aane wali `ClassCastException` khatam hoti hai, aur `name` sirf safal scope tak limited rehta hai.
:::

:::qa
name else branch mein kyun nahi milta?
---
Java pattern variables ke liye flow scoping use karta hai: `name` sirf wahin scope mein hota hai jahan compiler prove kar sake ki pattern match hua hai. `else` mein match fail hua hai, isliye `name` undefined rehta hai.
:::

:::qa
Kya pattern matching for instanceof Java 16 ka feature hai ya Java 17 ka?
---
Yeh Java 16 (March 2021) mein final hua tha aur Java 17 LTS (September 2021) mein shaamil hai. Java 17 teams iski ummeed rakhti hain, par interview mein saaf batayein ki yeh Java 16 mein aaya tha.
:::

:::qa
Pattern instanceof null ko kaise handle karta hai, aur kya yeh classic instanceof se tez hai?
---
`null instanceof String name` bina `NullPointerException` diye `false` deta hai aur kuch bind nahi karta. Runtime speed classic `instanceof` ke bilkul barabar hai; iska fayda compile-time safety aur saaf code hai.
:::
