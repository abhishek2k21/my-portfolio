---
title: "Strategy"
slug: strategy
section: java-core
description: "Strategy pattern interchangeable rules ko ek interface ke peeche rakhta hai taaki callers if-else chains edit kiye bina reference badal kar behavior swap karein."
tags: ["strategy", "interface", "discount"]
code: java
template: concept
---

## Why it matters

Pricing ya routing rules ko badhti hui `if-else` chain mein bharne se har naye promotion ya rule par aapko wahi core method edit karna padta hai. Strategy har rule ko ek interface ke peeche alag class mein rakhti hai taaki caller kabhi na badle.

Asli job mein yeh yahan dikhega: checkout code ko chhede bina Spring dependency injection se discount engines, tax calculators, retry backoff policies, ya sorting strategies swap karna.

## Definition

**Strategy** pattern har interchangeable algorithm ya rule ko ek shared interface implement karne wali apni class mein rakhta hai.
- Caller ek interface reference (`Discount`) rakhta hai aur `apply(price)` call karta hai.
- Behavior swap karne ka matlab `Discount` reference badalna hai—caller ki `apply` call ko edit karna nahi.
- Yeh saaf code organization pattern hai, koi framework ya performance optimization nahi.

## How it works

### 1. Callers ko Rules se Decouple Karna

```text
Discount rule = new FlatDiscount();
int total = rule.apply(100); // 85

rule = new NoDiscount();
total = rule.apply(100);     // 100 — wahi call, swapped reference
```

- **Interface typing:** Variable ko hamesha `Discount` type dein (`FlatDiscount` nahi) taaki koi bhi implementation usi slot mein aa sake.
- **Ek rule per class:** `price - 15` ko `FlatDiscount.apply` ke andar rakhein, `main` mein math leak na karein aur ek hi rule class mein `if-else` chain na bharein.

### 2. Strategy vs `if-else` Chain

| | Strategy | Method mein `if-else` chain |
| --- | --- | --- |
| Kya hai | Interface ke peeche ek class per rule | Ek hi method mein branches |
| Syntax | `Discount rule` + `rule.apply(100)` | `if (type.equals("FLAT")) ...` |
| Naya rule jodna | Nayi class jodein; caller untouched | Pricing method khol kar edit karein |
| Common pitfall | Variable ko `FlatDiscount` type dena | Ek fixed rule ko over-engineer karna |

Kaun sa chunein? Jab rules badalte ya badhte rahein tab **Strategy** use karein; jab sirf ek simple, fixed rule ho tab plain **`if`** kaafi hai.

## Example

Pehle `100` par do alag `Discount` implementations (`FlatDiscount` aur `NoDiscount`) lagayein.

```java PriceRule.java run
public class PriceRule {
    public static void main(String[] args) {
        // price 100, flat subtracts 15, none returns 100
        Discount flat = new FlatDiscount();
        Discount none = new NoDiscount();
        System.out.println(flat.apply(100));
        System.out.println(none.apply(100));
    }
}

interface Discount {
    int apply(int price);
}

class FlatDiscount implements Discount {
    public int apply(int price) {
        return price - 15;
    }
}

class NoDiscount implements Discount {
    public int apply(int price) {
        return price;
    }
}
```

**Expected output**

```output
85
100
```

- `FlatDiscount` `15` ghataata hai (`85`), aur `NoDiscount` `100` return karta hai.

Ab `rule.apply(100)` ko ek jaisa rakhte hue usi variable par `Discount` reference swap karein.

```java SwapRule.java run
public class SwapRule {
    public static void main(String[] args) {
        // the same apply call; only the reference changes
        Discount rule = new FlatDiscount();
        System.out.println(rule.apply(100));
        rule = new NoDiscount();
        System.out.println(rule.apply(100));
    }
}

interface Discount {
    int apply(int price);
}

class FlatDiscount implements Discount {
    public int apply(int price) {
        return price - 15;
    }
}

class NoDiscount implements Discount {
    public int apply(int price) {
        return price;
    }
}
```

**Expected output**

```output
85
100
```

- `rule` ko `FlatDiscount` se `NoDiscount` badalne par `rule.apply(100)` badle bina output `85` se `100` ho jaata hai.

### Khud try karo

Agar aap pehle `NoDiscount` aur phir `FlatDiscount` assign karein, to dono printed lines kya hongi?

:::answer
Pehle `100` phir `85`. `rule.apply(100)` call wahi rehti hai; sirf `Discount` reference badalta hai.
:::

## Common mistakes

- **Variable ko `FlatDiscount` type dena:** Usi variable mein `NoDiscount` reassign karne se rokta hai.
- **Ek strategy class mein `if-else` chain daalna:** Pattern ka maqsad khatam hota hai; ek rule per class rakhein.
- **Strategy ko zyada tez batana:** Dynamic dispatch normal method call hai; fayda extensibility ka hai, speed ka nahi.
- **Ek fixed rule par Strategy lagana:** Agar rules kabhi nahi badalte to ek `if` zyada simple hai.

## Summary

- Strategy har interchangeable rule ko shared interface (`Discount`) ke peeche apni class mein rakhta hai.
- `Discount` reference reassign karne se `rule.apply(100)` edit kiye bina behavior (`100` par `85` phir `100`) swap hota hai.
- Variables ko `FlatDiscount` ke bajay `Discount` type dene se koi bhi implementation usi slot mein fit hoti hai.
- Har rule apna logic encapsulate karta hai (`price - 15` `FlatDiscount` ke andar rehta hai).
- Strategy runtime speed ke bajay clean extensibility ke liye per rule ek chhota object trade karta hai.

Aage `Builder` dikhayega ki fluent named setters objects banate waqt positional argument bugs ko kaise rokte hain.

## Practice

1. `100` price par pehle `FlatDiscount` aur phir `NoDiscount` chalta hai. Kya print hoga, aur subtraction kahan likha hai?

:::answer
`85` phir `100`. Subtraction (`price - 15`) `main` mein nahi, `FlatDiscount.apply` ke andar likha hai.
:::

2. Agar `main` `FlatDiscount rule = new FlatDiscount();` aur phir `rule = new NoDiscount();` likhe, to kya hoga?

:::answer
Yeh compile nahi hoga kyunki `FlatDiscount` variable `NoDiscount` hold nahi kar sakta. `rule` ko `Discount` type dene se yeh fix ho jaata hai.
:::

## Interview Q&A

:::qa
Strategy ek library hai ya code organization pattern?
---
Strategy standard Java interfaces aur classes se bana ek design pattern hai—koi external library nahi. Yeh team ko ek interface ke peeche interchangeable algorithms swap karne ka shared structure deta hai.
:::

:::qa
Strategy mein kya badalta hai, aur caller ek jaisa kyun rehta hai?
---
Sirf object reference (`Discount rule`) badalta hai; caller `rule.apply(100)` hi call karta rehta hai. `Discount` interface par type karne se caller concrete rules se decoupled rehta hai.
:::

:::qa
Kya Strategy if-else chain se tez hai?
---
Nahi. Dynamic method dispatch ki normal call cost hoti hai aur yeh ek chhota rule object allocate karta hai. Aap Strategy maintainability aur open/closed extensibility ke liye use karte hain, performance ke liye nahi.
:::

:::qa
Agar ek strategy class mein kai if branches aa jayein to kya hota hai?
---
Yeh pattern ko tod deta hai aur monolithic `if-else` problem wapas laata hai. Har rule strategy interface implement karne wali apni alag class mein hona chahiye.
:::
