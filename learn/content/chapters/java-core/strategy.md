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

Price `100` hai. Output se pehle guess karo: pehli line `FlatDiscount` kya degi, aur doosri line `NoDiscount` kya degi?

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

`flat` `FlatDiscount` hai. `apply(100)` `100 - 15` karta hai, isliye pehli line `85` hai. `none` doosra object hai. `NoDiscount` price wapas karta hai, isliye doosri line `100` hai. `main` ke andar minus nahi hai. Minus `FlatDiscount` ke andar hai. Dono calls ek hi price pe hain, taaki farak sirf object ka dikhe.

Doosra program ek hi variable ko badalta hai. Output se pehle guess karo: `apply` ki line wahi rehne pe doosri line `100` hogi ya `85`?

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

Pehli line `85` hai, kyunki pehla object flat rule hai. Assignment ke baad wahi variable `NoDiscount` pakadta hai. Doosri `apply` wahi method hai aur `100` deti hai. Caller ki method edit nahi hui. Reference badal gaya. Interface ke bina yeh assignment compile nahi hoti, kyunki `FlatDiscount` wale variable mein `NoDiscount` nahi baithta.

Khud try karo. Pehle reference `NoDiscount` ho aur baad mein `FlatDiscount`. Dono lines kya hongi?

:::answer
Pehli line `100` hogi, kyunki `NoDiscount` price wapas karta hai. Doosri line `85` hogi, kyunki `FlatDiscount` `15` ghataata hai. `apply` ki line wahi rehti hai. Sirf reference badalta hai. Minus ab bhi `main` mein nahi aata. Woh `FlatDiscount` ke andar rehta hai.
:::

## Common mistakes

- Pattern ko library samajhna aur koi jar dhoondhna. Shape ordinary classes se banta hai.
- Rule badalta ho aur phir bhi price method mein `if` ki chain badhate jaana.
- Caller ko `FlatDiscount` ke type pe atka dena, isliye `NoDiscount` pass karte hi compile ruk jaaye.
- Is method call ko `if` chain se tez ya sasta kehna. Wajah swap hai, speed nahi.
- Minus ko wapas `main` mein likh dena, taaki rule object ke paas kaam hi na bache.

## Summary

- **Alag rule.** Strategy rule ko apni class mein rakhta hai, aur caller sirf `apply` call karta hai.
- **Swap.** Reference badal do. Method ko mat badlo. Price `100` pe flat `85` deta hai aur none `100`.
- **Slot.** Variable ka type `Discount` hai, isliye doosra rule bina caller ki line badle usi variable mein baithta hai.
- **Speed nahi.** Yeh ordinary method call hai, aur `if` chain se tez ya sasta hone ka wada nahi karta.
- **Ek rule.** Class ke andar nayi `if` chain wahi purana problem wapas le aati hai, isliye naya rule nayi class maangta hai.

Agla chapter Builder hai, jahan size aur cheese alag methods mein bharte hain aur `build` unhe jodta hai.

## Practice

1. Price `100` hai. Pehle `FlatDiscount` chalta hai, phir `NoDiscount`. Dono lines kya print hoti hain, aur minus kahan likha hai?

:::answer
Pehli line `85` hai, kyunki `FlatDiscount` `15` ghataata hai. Doosri line `100` hai, kyunki `NoDiscount` price wapas karta hai. Minus `main` mein nahi hai. Woh `FlatDiscount.apply` ke andar hai. `main` sirf interface pe `apply` call karta hai, isliye doosra object swap ho sakta hai.
:::

2. `main` ka variable `FlatDiscount` type ka ho aur aap `NoDiscount` pass karo. Compile kya karega, aur `Discount` usse kaise bachata hai?

:::answer
Compile ruk jaata hai, kyunki `FlatDiscount` wala variable `NoDiscount` nahi pakad sakta. `Discount` woh slot hai jisme dono classes baithti hain, kyunki dono `apply` deti hain. Variable ka type `Discount` ho to assignment chal jaati hai aur call `apply` rehti hai. Concrete type pe atakna swap ko band kar deta hai.
:::

## Interview Q&A

:::qa
Strategy library hai ya ordinary classes ka shape?
---
Strategy ordinary classes ke shape ka naam hai. Yeh jar nahi hai aur koi naya keyword nahi hai. Class, interface, aur method pehle se hain. Naam isliye hai taaki do log interview mein ek hi shape pe point kar saken. Rule object hai, aur caller apply call karta hai.
:::

:::qa
Strategy mein kya swap hota hai, aur price wala method kyun nahi badalta?
---
Swap Discount ka reference hota hai. FlatDiscount apply pe 15 ghataata hai, aur NoDiscount price wapas karta hai. main dono ko Discount samajhta hai, isliye apply ki line wahi rehti hai. Agar main concrete class pe atka ho, to doosra rule pass karte hi compile ruk jaaye. Interface woh slot hai jisme naya rule baithta hai.
:::

:::qa
Yeh method call if chain se tez ya sasti kyun nahi hai?
---
Yeh ordinary method call hai. Object ka class body chunta hai, aur compiler sirf itna dekhta hai ki variable pe apply maujood hai. If chain bhi chhoti ho sakti hai. Extra object har rule ki keemat hai, inaam nahi. Aap Strategy isliye chunte ho kyunki naya rule caller ki line nahi kholta. Speed is faisle ki wajah nahi hai.
:::

:::qa
Agar FlatDiscount ke andar hi kai if ho jayein to shape bacha rehta hai?
---
Naam Strategy reh sakta hai, par kaam wapas ek chain ban jaata hai. Rule ki class mein ek hi rule hona chahiye, taaki naya rule nayi class ho. Caller concrete naam sirf new pe likhta hai. Baaki code interface pe rehta hai. Minus main mein wapas aa gaya to object ke paas kaam nahi bachta.
:::
