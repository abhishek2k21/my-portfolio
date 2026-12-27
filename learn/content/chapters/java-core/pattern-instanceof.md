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

Purane Java mein jab bhi aap `instanceof` likhte the, ek ajeeb si repetition karni padti thi: pehli line par poochho `if (value instanceof String)` aur agli hi line par likho `String name = (String) value;`. Do line ke code mein yeh chhoti baat lagti hai, par jab koi refactor karte waqt `if` ki condition badal de aur neeche cast update karna bhool jaaye, to code bina kisi error ke compile ho jaata hai aur seedha runtime par `ClassCastException` de kar phat jaata hai.

Pattern matching for `instanceof` is double-work ko language level par khatam karta hai taaki compiler khud guarantee kare ki check aur variable ka type kabhi alag na hon.

## Definition

**Pattern matching for `instanceof`** (jo **Java 16** mein final hua aur **Java 17 LTS** mein shaamil hai) ek hi expression mein object ka type check karta hai aur naya local variable bind kar deta hai.

Jab aap `if (value instanceof String name)` likhte ho, to do kaam ek saath hote hain: Java check karta hai ki `value` sach mein `String` hai ya nahi (aur `null` to nahi), aur agar check pass ho gaya, to matching branch ke andar `name` seedha `String` type ka mil jaata hai. Agar check fail ho, to `name` bind nahi hota aur `if` block skip ho jaata hai.

## How it works

### Ek hi step mein check aur binding

`instanceof String name` ko aise samjho ki aap compiler se keh rahe ho: "Agar `value` `String` nikle, to mujhe seedha `name` naam se de do." Ab kahin bhi `(String) value` likhne ki zaroorat nahi:

```java
Object payload = "Meera";
if (payload instanceof String name) {
    System.out.println(name.toUpperCase()); // name pehle se String hai
}
```

Aur kyunki `name` `&&` ke right side pahunchne se pehle hi bind ho chuka hota hai, aap usi `if` line par ek aur condition bhi jod sakte ho:

```java
if (payload instanceof String name && !name.isBlank()) {
    System.out.println(name);
}
```

Dhyan do yahan `&&` kyun chalta hai: right side tabhi chalta hai jab `payload instanceof String name` `true` ho, yani `name` pakka bound hai. `||` ka rule iska ulta hai: uska right side tabhi chalta hai jab left side `false` ho. Isliye `payload instanceof String name || name.isBlank()` compile nahi hota (`cannot find symbol`), kyunki left `false` matlab match fail hua. Lekin `!(payload instanceof String name) || name.isBlank()` bilkul legal hai, kyunki yahan left `false` matlab match pass hua. Binding wahin scope mein hai jahan compiler prove kar sake ki pattern match hua—`||` banned nahi hai, bas use negated form chahiye.

### Flow scoping aur `else` mein `name` kyun nahi milta

Ab ek tricky baat jo shuruat mein sabko confuse karti hai: `name` normal block scoping follow nahi karta, yeh **flow scoping** follow karta hai. Matlab `name` sirf unhi jagahon par scope mein rehta hai jahan compiler *prove* kar sake ki pattern match hua hai.

`if` block ke andar match pass hua, isliye `name` zinda hai. `else` block ke andar match fail hua, isliye wahan `name` print karne par compile error aayega. Isi logic ko ulta karke dekho—agar aap early return likho `if (!(obj instanceof String s)) return;`, to uske baad poore method mein `s` scope mein rahega, kyunki neeche wali lines tak execution tabhi pahunchega jab `obj` `String` raha ho!

Aur `null` par kya hoga? Purane `instanceof` ki tarah `null instanceof String name` bina `NullPointerException` diye safely `false` return karta hai aur kuch bind nahi karta. Andar se JVM bilkul wahi type check chalaati hai, isliye speed badhne ki ummeed mat rakho—asli fayda compile-time safety aur saaf `equals()` ya event-handling code ka hai.

| | Pattern `instanceof` | `instanceof` + manual cast |
| --- | --- | --- |
| Kya hai | Ek step mein type test aur binding | Ek line test, agli line cast |
| Syntax | `instanceof String name` | `instanceof String` phir `(String) value` |
| Scope | `name` sirf safal check ke andar | Cast variable galat jagah ya galat type mein ja sakta hai |
| Runtime cost | Wahi type test, koi explicit source cast nahi (compiler/JVM ab bhi check aur bind karta hai) | Wahi type test, redundant cast |
| Common pitfall | `else` mein `name` use karna | `Integer` check karke `String` cast karna |

Java 16+ ke kisi bhi project mein hamesha pattern `instanceof` hi use karo taaki compiler check aur variable type ka match khud enforce kare.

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

Kyunki `value` mein `"Meera"` hai, pattern match hota hai, `name` `String` ki tarah bind hota hai, aur bina manual `(String)` cast ke print ho jaata hai.

Ab trace karein ki jab `value` mein `Integer` ho to kya hota hai.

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

`Integer.valueOf(4)` `String` check fail karta hai, isliye Java `if` block skip karke `else` mein jaata hai aur `other` print karta hai (`name` wahan exist hi nahi karta).

### Khud try karo

Agar `value` `null` ho, to kya `value instanceof String name` `NullPointerException` dega, aur `else` branch mein `name` kyun nahi use kar sakte?

:::answer
Yeh bina `NullPointerException` diye `false` return karta hai aur kuch bind nahi hota. `else` ke andar `name` scope ke bahar hota hai kyunki compiler wahan `value` ke `String` hone ki guarantee nahi de sakta.
:::

## Common mistakes

- Interview mein ise Java 17 ka feature bol dena—yeh **Java 16** (March 2021) mein final hua tha aur Java 17 LTS mein carry forward hua.
- `else` block ke andar `name` use karne ki koshish karna, jahan flow scoping ke kaaran woh scope ke bahar hota hai.
- `instanceof String name` likhne ke baad bhi andar redundant `(String) value` cast chhod dena.
- `null instanceof String name` par `NullPointerException` aane ki ummeed karna—yeh safely `false` return karta hai.
- Yeh maan lena ki pattern `instanceof` purane `instanceof` se tez chalta hai; runtime speed bilkul same hai, fayda safety ka hai.

## Summary

- `instanceof String name` ek hi step mein type check karta hai aur `name` bind kar deta hai.
- Jab `value` `"Meera"` ho, to `if` branch mein `name` seedha `String` ki tarah bind hota hai.
- Jab `value` `Integer` ya `null` ho, to pattern `false` deta hai aur `else` chalta hai.
- Flow scoping `name` ko `else` se bahar rakhta hai, jisse unsafe access rukta hai.
- Java 16 (March 2021) mein final hua aur Java 17+ backend codebases mein standard hai.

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

### Interview me ye bolo:

- "`if (obj instanceof String s)` ek hi line mein type check, safe cast, aur variable bind kar deta hai—alag `(String)` cast ki zaroorat nahi padti."
- "Flow-sensitive scoping ki wajah se `obj instanceof String s && !s.isBlank()` bilkul safe compile aur short-circuit hota hai."
- "Agar `obj` `null` ho to `instanceof` bina crash hue seedha `false` deta hai."
