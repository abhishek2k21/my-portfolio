---
title: "Strategy"
slug: strategy
section: java-core
description: "Strategy rule ko alag object mein rakhta hai. Caller apply pe rehta hai aur reference badalta hai."
tags: ["strategy", "interface", "discount"]
code: java
template: concept
---

## Why it matters

Agar discount ka logic ek hi method ke andar likha ho, to har naya rule aane par aapko poora method khol kar edit karna padta hai. Caller rule ko alag se swap nahi kar sakta kyunki calculation aur dispatch ek hi jagah uljhe hote hain. Strategy har rule ko ek interface ke peeche alag object mein rakhti hai, isliye caller sirf `apply` call karta rehta hai aur sirf reference badalta hai. Asli job mein checkout service ek hi price call rakhti hai aur usme pass hone wala discount object badalta rehta hai.

## Definition

Strategy ek aisa design pattern hai jisme har badalne wala rule apni alag class mein rehta hai aur caller ek shared interface ke through use call karta hai. English mein ise Strategy pattern kehte hain—yeh koi library ya naya keyword nahi hai, balki classes, interfaces, aur methods ko organize karne ka ek tarika hai taaki team ke log is structure ko ek naam se pehchaan sakein.

Chhota example: `100` price par `FlatDiscount` `15` ghata kar `85` deta hai, jabki `NoDiscount` `100` wapas karta hai. Caller `Discount` reference pakadta hai aur `apply` call karta hai—aap reference badal dete ho, method ko nahi chhedte.

## How it works

### Rule aur call ek jagah atke rehte hain

Agar price method ke andar `if-else` ki chain ho, to har naya discount usi method ko badalne par majboor karta hai—ek branch flat discount ke liye, ek no-discount ke liye, aur har naye offer ke liye ek aur `if`. Waqt ke saath caller purane rules ki history ban jaata hai. Strategy har rule ko apni alag class mein rakhti hai taaki naya rule aane par bas ek nayi class bane aur purana code bilkul na chhedna pade.

Yahan `Discount` interface mein `apply(int price)` method hai. `FlatDiscount` `price - 15` deta hai aur `NoDiscount` wahi `price` lautata hai. `main` mein concrete class ka naam sirf `new` wali line par aata hai, aur uske baad har jagah `Discount` reference par `apply` call hota hai. Dono programs `100` bhejte hain taaki output ka farak sirf object badalne se dikhe.

### Compiler slot dekhta hai, object body chunta hai

Agar `main` mein variable ka type `FlatDiscount` rakha jaye, to usme `NoDiscount` assign karne par code compile hi nahi hoga. Variable ka type `Discount` interface rakhne se compiler ko pata chalta hai ki `apply` call karna valid hai, aur runtime par JVM actual object ke hisaab se sahi `apply` implementation chalata hai.

Yeh ek normal method call hai—`if` chain se tez ya sasta nahi hota. Har rule ke liye ek chhota object banana flexibility ki cost hai, koi speed optimization nahi. Strategy tab use karein jab rules badalne wale hon; agar ek hi fixed calculation ho, to seedha `if` zyada simple rehta hai.

### Minus caller ke bahar rehta hai

`main` mein kahin `price - 15` nahi likha hai—woh ghatane ka kaam `FlatDiscount.apply` ke andar rehta hai, isliye aap caller ko bina har rule ki detail padhe samajh sakte ho. Har rule class mein ek hi rule hona chahiye; agar aap ek hi class mein phir se `if` chain bhar doge, to purani problem wapas aa jayegi.

Doosre program mein ek hi `Discount rule` variable pehle `FlatDiscount` rakhta hai (`85` print hota hai) aur phir usi mein `NoDiscount` assign kar diya jaata hai (`100` print hota hai). `apply(100)` wali line bilkul nahi badalti—sirf reference badalta hai.

| | Strategy | `if` chain method ke andar |
| --- | --- | --- |
| Kya hai | Rule alag object hai, call `apply` rehti hai | Har rule usi method ki body mein ek branch hai |
| Syntax | `Discount` aur `apply` | `if` aur `else` usi price method mein |
| Kab use karo | Rule badle aur caller ki line na badle | Rule ek ho aur swap ka koi kaam na ho |
| Speed ya memory | Ek chhota object har rule pe. Call ordinary hai, chain se tez ya sasti nahi | Koi extra object nahi. Faisla speed se nahi hota |
| Common pitfall | Variable ko concrete class pe atka dena | Naya rule aate hi wahi method kholna |

Kaun sa use karein? Jab rules badalne wale hon to Strategy chuno, kyunki isme reference swap hota hai aur `apply` call wahi rehti hai. Jab ek hi fixed rule ho to seedha `if` chuno, kyunki alag class sirf extra code badhati hai.

## Example

`100` price par guess karein ki pehli line par `FlatDiscount` kya return karega aur doosri line par `NoDiscount` kya return karega.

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

`flat.apply(100)` `100 - 15` karke `85` print karta hai, jabki `none.apply(100)` bina badle `100` return karta hai. Dono calls mein wahi price pass hoti hai, aur ghatane ka logic `main` ke bajay `FlatDiscount` ke andar rehta hai.

Doosre program mein ek hi `Discount` variable ko reassign kiya gaya hai. Guess karein ki `apply(100)` call wahi rehne par doosri line `100` print hogi ya `85`.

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

Pehle `rule` mein `FlatDiscount` hota hai aur `85` print hota hai; `rule` ko `NoDiscount` par reassign karne ke baad wahi `rule.apply(100)` call `100` print karti hai. Kyunki `rule` ka type `Discount` interface hai, implementation swap karne par caller code ko edit nahi karna padta—jabki `FlatDiscount` type rakhne par `NoDiscount` assign karne se code compile nahi hota.

Khud try karo: agar aap pehle `NoDiscount` assign karein aur baad mein `FlatDiscount`, to dono printed lines kya hongi?

:::answer
Pehli line `100` hogi (`NoDiscount` se) aur doosri line `85` hogi (`FlatDiscount` se). `rule.apply(100)` call bilkul wahi rehti hai, sirf reference badalta hai, aur ghatane ka kaam `FlatDiscount` ke andar hi rehta hai.
:::

## Common mistakes

- Strategy pattern ko koi external library ya jar samajh lena; yeh sirf normal classes, interfaces, aur method dispatch se banta hai.
- Jab rules baar-baar badalte hon tab bhi pricing method ke andar `if-else` ki chain badhate jaana.
- Caller ke variable ka type `Discount` ke bajay `FlatDiscount` rakhna, jisse `NoDiscount` assign karna compile error de.
- Strategy ko `if` chain se zyada tez ya sasta batana; ise speed ke liye nahi, flexibility ke liye chunte hain.
- Ghatane ka logic wapas `main` mein likh dena, jisse strategy object ke paas koi asli kaam na bache.

## Summary

- **Alag rule classes.** Strategy har discount rule ko apni alag class mein rakhti hai, jabki caller `Discount` interface par `apply` call karta hai.
- **Reference swap.** `Discount` reference badalne se caller method edit kiye bina behaviour badal jaata hai (`100` price par `85` phir `100`).
- **Interface typing.** Variable ko concrete class ke bajay `Discount` type dene se koi bhi implementation usi slot mein aa sakti hai.
- **Speed nahi, flexibility.** Method dispatch normal rehta hai aur har rule ke liye ek chhota object banta hai, jisse code saaf aur extensible rehta hai.
- **Ek class, ek rule.** Ek hi rule class mein `if` chain daalne se purani problem wapas aa jaati hai; har naya rule apni nayi class mein hona chahiye.

Agla chapter Builder hai, jahan size aur cheese alag methods mein bharte hain aur `build` unhe jodta hai.

## Practice

1. `100` price par pehle `FlatDiscount` aur phir `NoDiscount` chalta hai. Dono printed lines kya hongi, aur ghatane ka logic kahan likha hai?

:::answer
Pehli line `85` (`FlatDiscount` `15` ghataata hai) aur doosri line `100` (`NoDiscount` `price` bina badle wapas karta hai) print hoti hai. Ghatane ka logic `main` mein nahi balki `FlatDiscount.apply` ke andar likha hai, kyunki `main` sirf `Discount` interface par `apply` call karta hai.
:::

2. Agar `main` mein variable ka type `FlatDiscount` ho aur aap `new NoDiscount()` assign karne ki koshish karein, to compile time par kya hoga aur `Discount` ise kaise theek karta hai?

:::answer
Code compile nahi hoga kyunki `FlatDiscount` type ka variable `NoDiscount` object ko hold nahi kar sakta. Variable ko `Discount` interface type dene se dono classes ek hi slot mein fit ho jaati hain aur call `apply` hi rehti hai.
:::

## Interview Q&A

:::qa
Strategy koi library hai ya normal classes ko organize karne ka tarika?
---
Strategy ek design pattern hai—yeh kisi jar ya keyword ke bajay normal classes, interfaces, aur methods ko organize karne ka ek naam hai. Is pattern ko naam dene se team ke log ek shared vocabulary mein baat kar paate hain jab caller alag-alag rule objects par `apply` call karta hai.
:::

:::qa
Strategy mein kya badalta hai, aur pricing call wahi kyun rehti hai?
---
`Discount` reference badalta hai (`FlatDiscount` `15` ghataata hai, `NoDiscount` price wapas karta hai), jabki `main` hamesha `rule.apply(100)` hi call karta rehta hai. Variable ka type `Discount` interface rakhne se caller ko edit kiye bina implementations swap ho jaati hain, jabki `FlatDiscount` type rakhne par `NoDiscount` assign nahi ho paata.
:::

:::qa
Yeh method call if-else chain se zyada tez ya sasti kyun nahi hai?
---
`rule.apply(100)` ek normal dynamic dispatch call hai aur har rule ke liye ek chhota object banta hai, isliye yeh chhoti `if` chain se tez nahi hoti. Strategy ko performance ke liye nahi, balki isliye chunte hain taaki naya rule jodne par caller method ko khol kar edit na karna pade.
:::

:::qa
Agar FlatDiscount ke andar hi kai if branches aa jayein, to kya Strategy pattern bacha rehta hai?
---
Bhale hi class ka naam wahi rahe, par ek hi class mein `if` chain bhar dene se is pattern ka maqsad khatam ho jaata hai. Har rule class mein ek hi rule hona chahiye taaki naya rule nayi class ke roop mein jodein aur caller mein creation ke alawa concrete class ka naam na aaye.
:::
