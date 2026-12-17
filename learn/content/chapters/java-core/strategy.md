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

Discount agar ek hi method ke andar likha ho, to naya rule aate hi poora method kholna padta hai. Caller us rule ko swap nahi kar sakta, kyunki rule aur price ek hi jagah atke hote hain. Strategy rule ko alag object mein rakhta hai, isliye call `apply` rehti hai aur sirf reference badalta hai. Interview mein do log isi shape pe point karte hain, bina kisi library ke. Asli job mein checkout ek price call rakhta hai aur discount object badalta hai.

## Definition

Strategy ek aisa shape hai jisme rule apni class mein rehta hai aur caller sirf interface pe method call karta hai. English mein is idea ko Strategy pattern kehte hain. Yeh library nahi hai, aur yeh koi naya keyword bhi nahi hai. Class, interface, aur method aap pehle se jaante ho. Pattern sirf yeh batata hai ki woh pieces kis tarah baithe hain, taaki do log ek hi naam se ek hi shape pe point kar saken.

Chhota example: price `100` hai. `FlatDiscount` usme se `15` ghataata hai aur `85` deta hai. `NoDiscount` wahi `100` wapas karta hai. Caller `Discount` pakadta hai aur `apply` call karta hai. Reference badal do. Method ko mat badlo.

## How it works

### Rule aur call ek jagah atke rehte hain

Price method ke andar `if` ki chain ho, to har naya discount usi method ko badalta hai. Flat rule ho to `15` ghatao. Koi rule na ho to price wapas do. Teesra rule aaya to teesra `if` usi body mein jaata hai. Caller ko poori body padhni padti hai, kyunki rule aur call ek jagah likhe hote hain. Swap ka matlab purani line kaatna aur nayi line chipkana hai. Kal jo insaan caller padhega, use har rule ki history usi method mein milegi. Strategy rule ko alag object mein rakhta hai, taaki woh kaatna band ho. Naya rule nayi class hai. Purani class apni jagah rehti hai.

`Discount` interface `apply` kehta hai. `apply` ek `int` leta hai aur `int` deta hai. `FlatDiscount` price mein se `15` ghataata hai. `NoDiscount` wahi price lautata hai. `main` ke paas `Discount` ka reference hota hai. Concrete class sirf `new` wali line pe dikhti hai. Uske baad har call `apply` rehti hai. Reference badal do. Method ko mat badlo. Dono programs ek hi price `100` bhejte hain, taaki farak number ka na ho aur object ka dikhe.

### Compiler slot dekhta hai, object body chunta hai

Interface isliye hai kyunki `main` agar `FlatDiscount` ke type pe atka rahe, to `NoDiscount` pass karte hi compile ruk jaaye. Compiler variable ke type se yeh jaanta hai ki `apply` call karna jaayaz hai. Woh body nahi chunta. Body object ke class se aati hai, jab program chalta hai. Object `FlatDiscount` ho to `100 - 15` chalta hai. Object `NoDiscount` ho to price wapas aata hai. Yeh ordinary method call hai. `if` chain bhi chhoti ho sakti hai aur seedhi padh sakti hai. Is call ko `if` chain se tez mat kaho. Is call ko `if` chain se sasta bhi mat kaho. Wajah speed nahi hai. Wajah yeh hai ki naya rule caller ki line nahi kholta.

Har rule ek chhota object hai. Do rules ka matlab do objects hai. Woh extra object swap ki keemat hai, inaam nahi. Aap Strategy tab likhte ho jab rule badalne wala ho. Ek hi fixed hisaab ho to seedha `if` kaafi hota hai, kyunki nayi class sirf ek naam chipka deti hai aur swap ka koi kaam nahi bachta.

### Minus caller ke bahar rehta hai

`main` ke andar minus nahi hai. Minus `FlatDiscount.apply` ke andar hai. Isliye aap caller ko padh sakte ho bina har rule ki body khole. Pehla object `85` deta hai. Doosra object `100` deta hai. Price wahi `100` hai. Rule alag hai. Agar ek hi class ke andar phir se `if` ki chain aa jaaye, to naam Strategy reh jaata hai aur kaam wahi purana ho jaata hai. Rule ki class mein ek hi rule hona chahiye. Caller concrete naam tabhi likhta hai jab woh `new` karta hai. Baaki code interface pe rehta hai, isliye doosra object usi variable mein baith jaata hai.

Doosra program wahi variable do baar use karta hai. Pehle usme `FlatDiscount` hai. `apply` `85` deta hai. Phir usi variable mein `NoDiscount` aa jaata hai. `apply` ki line wahi rehti hai aur `100` deti hai. Method edit nahi hua. Reference badla. Yahi poora shape hai.

| | Strategy | `if` chain method ke andar |
| --- | --- | --- |
| Kya hai | Rule alag object hai, call `apply` rehti hai | Har rule usi method ki body mein ek branch hai |
| Syntax | `Discount` aur `apply` | `if` aur `else` usi price method mein |
| Kab use karo | Rule badle aur caller ki line na badle | Rule ek ho aur swap ka koi kaam na ho |
| Speed ya memory | Ek chhota object har rule pe. Call ordinary hai, chain se tez ya sasti nahi | Koi extra object nahi. Faisla speed se nahi hota |
| Common pitfall | Variable ko concrete class pe atka dena | Naya rule aate hi wahi method kholna |

Kaun sa chunoon? Rule badalta ho to Strategy chuno, kyunki reference swap hota hai aur `apply` rehti hai. Ek fixed rule ho to `if` chuno, kyunki alag class sirf naam badhati hai.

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
