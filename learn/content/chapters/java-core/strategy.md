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

Socho aap ek checkout method likh rahe ho jahan aaj sirf ek rule hai: flat 15 off. Kal marketing wale festival discount maangenge, phir student discount, phir loyalty tier. Agar aap ek hi method mein `if (type.equals("FLAT")) ... else if (type.equals("FESTIVAL")) ...` bharte jaoge, to har naye offer par aapko wahi chalta hua production code dubara kholna aur edit karna padega.

Iska simple solution yeh hai: checkout ko yeh jaanne ki zaroorat hi kyun hai ki discount *kaise* calculate hota hai? Use bas itna poochna hai, "Bhai, final price bata de." Ek baar aapne *kya* karna hai ko *kaun sa rule* karega se alag kar diya, to dasva discount jodne par bhi caller ko haath nahi lagana padta.

## Definition

**Strategy** pattern har interchangeable algorithm ya rule ko apni alag class mein rakhta hai, aur sabko ek shared interface implement karwata hai.

Ek hi method mein type strings par `if-else` lagane ke bajay, caller bas ek interface reference (`Discount rule`) rakhta hai aur `rule.apply(price)` call karta hai. Behavior badalna ho? Bas `rule` mein naya object daal do—`rule.apply(price)` wali line bilkul nahi badalti. Yeh plain Java interfaces se bana code-organization pattern hai, koi library ya speed trick nahi.

## How it works

### Caller ko rule se alag rakhna

`Discount` ko wall ke plug socket ki tarah samjho, aur `FlatDiscount` ya `NoDiscount` ko alag-alag chargers. Socket ko farak nahi padta kaun sa charger laga hai, bas interface fit hona chahiye:

```java
Discount rule = new FlatDiscount();
int total = rule.apply(100); // 85

rule = new NoDiscount();
total = rule.apply(100);     // 100 — wahi call, swapped reference
```

Yahan do baatein pakki yaad rakho. Pehli, variable ka type hamesha interface (`Discount rule`) rakho, concrete class (`FlatDiscount rule`) nahi—warna baad mein `rule = new NoDiscount()` likhte hi compiler error dega. Doosri, math (`price - 15`) ko `FlatDiscount.apply` ke andar hi rakho; `main` mein leak mat karo aur na hi ek rule class ke andar phir se `if-else` bhar do.

### Kab Strategy aur kab plain `if-else`

| | Strategy | Method mein `if-else` chain |
| --- | --- | --- |
| Kya hai | Interface ke peeche ek class per rule | Ek hi method mein branches |
| Syntax | `Discount rule` + `rule.apply(100)` | `if (type.equals("FLAT")) ...` |
| Naya rule jodna | Nayi class jodein; caller untouched | Pricing method khol kar edit karein |
| Common pitfall | Variable ko `FlatDiscount` type dena ya ek fixed rule ko over-engineer karna | Har naye rule par wahi method edit karna |

Jab rules waqt ke saath badalte ya badhte rahein—jaise payment gateways, tax rules, ya retry policies—tab **Strategy** lagao. Agar sirf ek chhota fixed rule hai jo kabhi nahi badlega, to seedha `if` likho; bina wajah 4 classes mat banao.

## Example

Pehle `100` par do alag `Discount` implementations (`FlatDiscount` aur `NoDiscount`) lagao.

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

Yahan `FlatDiscount` `15` ghata kar `85` deta hai, aur `NoDiscount` `100` wapas karta hai.

Ab dekho, hum wahi `rule` variable reuse karke sirf uska object reference swap karte hain—`rule.apply(100)` bilkul same rehta hai.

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

`rule` ko `FlatDiscount` se `NoDiscount` badalne par `rule.apply(100)` ko chhede bina output `85` se `100` ho jaata hai.

### Khud try karo

Agar aap pehle `NoDiscount` aur phir `FlatDiscount` assign karo, to dono printed lines kya hongi?

:::answer
Pehle `100` phir `85`. `rule.apply(100)` call wahi rehti hai; sirf `Discount` reference badalta hai.
:::

## Common mistakes

- `FlatDiscount rule = new FlatDiscount();` likhna—jaise hi aap `rule = new NoDiscount();` karte ho, code compile hi nahi hota kyunki `NoDiscount` `FlatDiscount` nahi hai. Hamesha `Discount` interface par type karo.
- Ek hi strategy class ke andar `if-else` chain daalna, jisse pattern ka poora fayda khatam ho jaata hai.
- Yeh maan lena ki Strategy code ko zyada tez banata hai; dynamic dispatch normal method call hai aur har rule ke liye ek chhota object banta hai. Asli fayda clean extensibility hai, speed nahi.
- Jab rule ek hi ho aur kabhi na badle tab bhi Strategy lagana, jabki wahan plain `if` zyada simple hai.

## Summary

- Strategy har interchangeable rule ko shared interface (`Discount`) ke peeche apni class mein rakhta hai.
- `Discount` reference reassign karne se `rule.apply(100)` edit kiye bina behavior (`100` par `85` phir `100`) swap hota hai.
- Variables ko `FlatDiscount` ke bajay `Discount` type dene se koi bhi implementation usi slot mein fit hoti hai.
- Har rule apna logic encapsulate karta hai (`price - 15` `FlatDiscount` ke andar rehta hai).
- Strategy runtime speed ke bajay clean extensibility ke liye per rule ek chhota object trade karta hai.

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

### Interview me ye bolo:

- "Strategy pattern badalne wale rules ya algorithms ko ek interface ke peeche alag objects mein rakhta hai taaki lambi `if/else` chains hat jaayein."
- "Agar Strategy interface mein ek hi method ho, to bina extra class banaye seedha lambda bhi pass kar sakte hain."
- "Naya discount ya tax rule jodne ke liye purane service code ko chhede bina bas ek nayi Strategy implementation add karni hoti hai."
