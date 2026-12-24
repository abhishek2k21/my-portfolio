---
title: Enums
slug: enums
section: java-core
description: Enum ek band list hai, har naam ka ek object hota hai, aur us object pe aap field rakh sakte ho.
tags: [enum, constants]
template: concept
---

## Why it matters

Agar meal ko string `"lunch"` mein rakhein, toh koi galti se `"Lunch"` ya `"lnch"` likh de tab bhi code compile ho jata hai. `int` code jaise `1` ya `2` use karne par log mein naam nahi dikhta, sirf numbers dikhte hain. Enum ek band list hoti hai, jisme sirf aapke diye gaye `LUNCH` aur `DINNER` hi compile hote hain. Interview mein `valueOf`, `ordinal`, aur constant par field rakhne ke baare mein poocha jata hai. Asli job mein card par meal ki value wahi hoti hai jo aapne enum mein list ki ho.

## Definition

Enum ek aisi class hoti hai jiske objects ki list program chalne se pehle hi fix hoti hai. Aap bas naam likhte hain, Java har naam ka ek object bana deti hai, aur aap `new` se koi naya object nahi jod sakte. English mein is type ko enum kehte hain.

Chhota example: `Day.TUE` `TUE` print karta hai, aur iska `ordinal` `1` hai kyunki `MON` `0` par hota hai.

## How it works

### Naam hi objects hain

`enum Day { MON, TUE }` likhne se do fixed objects bante hain. `Day today = Day.TUE` unme se ek object ko point karta hai, aur `println` uska naam print karta hai kyunki enum ka `toString` wahi naam deta hai. `ordinal()` list mein 0 se shuru hone wali position batata hai, aur `valueOf("MON")` exact matching string ko wapas constant mein badal deta hai—jabki `"mon"` dene par `IllegalArgumentException` aata hai (woh galat call yahan nahi chalayi gayi hai). `ordinal` ko kabhi saved ID mat banaiye, kyunki agar aapne aage naya constant joda toh baaki sabke ordinals badal jayenge aur purane numbers ka matlab galat ho jayega. Hamesha naam store karein, ya apna koi alag field rakhein.

Enums par `==` lagana bilkul safe hai kyunki poori memory mein `TUE` ka sirf ek hi object hota hai. `equals` bhi kaam karta hai, lekin yahan `==` zyada behtar hai—strings ya custom cards ke liye `equals` zaroori hota hai kyunki wahan aap baar-baar `new` call karte hain.

### Har naam pe field

`enum Meal { LUNCH(40), DINNER(50); ... }` har constant ke saath constructor ko ek number deta hai. Yeh constructor `main` ke liye nahi hota—aap `new Meal` nahi likh sakte. `price` field `final` hoti hai, isliye `Meal.LUNCH.price()` seedha `40` return karta hai aur har constant apna data khud rakhta hai, bina kisi alag array ke jo baad mein out-of-sync ho sakta hai.

Enum par aap conditionals chapter wala classic `switch` laga sakte hain, jisme `break` lagana zaroori hota hai. Value return karne wala arrow `switch` aage ke chapter mein aayega, isliye abhi use mat karein. Neeche diye gaye programs mein `switch` nahi hai, woh sirf constant aur uski keemat print karte hain.

Enums interfaces ko implement kar sakte hain, lekin kisi doosri class ko extend nahi kar sakte kyunki woh pehle se `Enum` class ko extend karte hain. Isi parent ki wajah se `name()` aur `ordinal()` milte hain, halanki aap khud `extends Enum` nahi likhte. `name()` wahi text deta hai jo print mein dikhta hai, isliye log ya database mein position ki jagah naam ya apni fixed ID rakhein.

| | enum | int code | String |
| --- | --- | --- | --- |
| Kya hai | Objects ka fixed set | Number jiski range ki ummeed hai | Khula text |
| Syntax | `Day.TUE` | `int day = 2` | `"tue"` |
| Kab use karo | Band list | Wire format jo aap document karo | Khula text, jaise naam |
| Speed ya memory | Har constant ek object | Primitive | String jo galat likhi ja sake |
| Common pitfall | `ordinal` ko id rakhna | Log mein naam nahi | `"Lunch"` `"lunch"` nahi hai |

Band list ke liye hamesha enum chunein. Kisi insaan ka naam string mein hi rakhein, aur agar bahar se koi `int` code aaye toh use boundary par hi enum mein convert kar lein, poore program mein numbers mat ghumayein.

## Example

Constant ka naam, uski position, aur exact naam se constant dhoondhna. Teeno lines guess karo.

```java DayNote.java run
public class DayNote {
    public static void main(String[] args) {
        // the name is the constant; ordinal is the position
        Day today = Day.TUE;
        System.out.println(today);
        System.out.println(today.ordinal());
        System.out.println(Day.valueOf("MON"));
    }
}

enum Day {
    MON, TUE
}
```

**Expected output**

```output
TUE
1
MON
```

`today` mein `Day.TUE` hai, isliye use print karne par `toString()` chalta hai aur `TUE` print hota hai (naam, na ki number). Kyunki `MON` position `0` par hai aur `TUE` doosre number par, `today.ordinal()` `1` return karta hai. `Day.valueOf("MON")` exact uppercase spelling se constant dhoondh kar `MON` return karta hai. Agar aap baad mein `Day` ke shuru mein `SUN` jod dein, toh `TUE` ka ordinal `1` se badal kar `2` ho jayega—isliye ordinal ke bajay naam store karna chahiye.

Agle example mein har `Meal` constant apna `price` field rakhta hai. Dono output lines guess karo.

```java MessFee.java run
public class MessFee {
    public static void main(String[] args) {
        // the enum carries the number
        System.out.println(Meal.LUNCH.price());
        System.out.println(Meal.DINNER.price());
    }
}

enum Meal {
    LUNCH(40),
    DINNER(50);

    private final int price;

    Meal(int price) {
        this.price = price;
    }

    int price() {
        return price;
    }
}
```

**Expected output**

```output
40
50
```

Jab Java `Meal` class ko load karta hai, toh private constructor har constant ke liye ek baar chalta hai—`LUNCH` par `40` aur `DINNER` par `50` store karte hue. Koi bhi method jo `Meal` parameter leta hai, woh compile time par hi galat strings ko rok deta hai, aur `price` ko har constant par rakhne se alag lookup array out-of-sync hone ka khatra nahi rehta.

Khud try karo. `Day.valueOf("TUE").ordinal()` call karne par kya number return hoga?

:::answer
Yeh `1` return karega. `Day.valueOf("TUE")` `TUE` constant deta hai, aur kyunki `MON` index `0` par hai, `TUE` ka ordinal `1` hai. Yaad rakhein ki `ordinal()` sirf declaration ki position hai, koi fixed ID nahi.
:::

## Common mistakes

- Jahan `Day` enum parameter chahiye wahan `"TUE"` string pass karna.
- `ordinal()` ko file ya database mein save karna—constants ka order badalne ya naya constant jodne par woh numbers badal jate hain.
- `valueOf()` ko galat case (jaise `"MON"` ki jagah `"mon"`) ke saath call karna, jisse `IllegalArgumentException` aata hai.
- `main` se `new Meal(10)` call karne ki koshish karna; enum constructors private hote hain aur sirf enum load hote waqt chalte hain.
- Enum constant ko string se compare karna, jabki constants ko seedhe `==` se compare karna chahiye.
- Jab enum mein fields ya methods hon, toh constant list ke baad semicolon (`;`) lagana bhool jana.

## Summary

- **Fixed objects:** Aap constant ke naam list karte hain, aur Java har naam ka ek object banata hai.
- **Saaf printing:** `toString()` constant ka naam deta hai, isliye `Day.TUE` `TUE` print karta hai.
- **`ordinal()` zero-based position hai:** Ise ID ki tarah save mat karein kyunki constants ka order badalne par yeh shift ho jata hai.
- **`valueOf()` exact naam match karta hai:** Yeh exact string ko wapas enum constant mein badalta hai, aur galat spelling ya case par exception throw karta hai.
- **Fields ke saath data rakhein:** `LUNCH(40)` jaise constants private constructor ko values dekar `final` fields mein store kar sakte hain.

Agle chapter mein aap Wrapper Classes padhenge—kaise Java `int` jaise primitive types ko `Integer` jaise objects mein badalta hai jab collections ya generics ko reference type ki zaroorat hoti hai.

## Practice

1. `Day` mein `MON, TUE` declare hai. `Day.TUE` aur `Day.TUE.ordinal()` kya print karenge?

:::answer
Yeh `TUE` aur `1` print karenge. `Day.TUE` print karne par constant ka naam aata hai, aur `ordinal()` `1` deta hai kyunki `MON` position `0` par hai. `Day.valueOf("TUE")` wahi `TUE` constant deta hai, jabki `Day.valueOf("tue")` `IllegalArgumentException` throw karta hai.
:::

2. `Meal.LUNCH` ko `LUNCH(40)` declare kiya gaya hai. `Meal.LUNCH.price()` kya return karega, aur kya `main` `new Meal(10)` call kar sakta hai?

:::answer
`Meal.LUNCH.price()` `40` return karega, jo `Meal` enum load hote waqt uske `final` field mein store hua tha. `main` `new Meal(10)` call nahi kar sakta kyunki enum constructors private hote hain aur constants ki list compile time par fixed hoti hai.
:::

## Interview Q&A

:::qa
`String` ya `int` code ki jagah `enum` kyun use karein?
---
`String` `"Lunch"` ya `"lnch"` jaisi kisi bhi spelling ko compile hone deta hai, aur `int` code logs mein sirf bina naam ke numbers dikhata hai. `enum` compile time par hi values ko aapke declare kiye gaye constants tak seemit karta hai, saaf naam print karta hai, aur fields/methods ke saath achhe se kaam karta hai. Agar bahar se `int` code aaye, toh boundary par hi use `enum` mein convert kar lein.
:::

:::qa
Kya `enum` constants ko compare karne ke liye `==` safe hai?
---
Haan. Java har enum constant ka sirf ek hi object banata hai, isliye `today == Day.TUE` bilkul sahi reference check karta hai aur null-safe bhi hai (bhale hi `today` `null` ho). Enums ke liye `==` use karein, aur strings ya custom value objects ke liye `equals()`.
:::

:::qa
`ordinal()` ko database ya file mein store kyun nahi karna chahiye?
---
`ordinal()` sirf enum declaration mein uski zero-based position hoti hai. Shuru mein ek naya constant jodne ya order badalne par baaki sabhi ordinals badal jate hain, jisse purane saved numbers ka matlab galat ho jata hai. Uski jagah `name()` ya apni explicit ID field store karein.
:::

:::qa
`enum` par fields aur constructors kaise kaam karte hain?
---
Har constant private constructor ko arguments pass kar sakta hai—jaise `LUNCH(40)` aur `DINNER(50)`—jo enum load hote waqt ek `final` field mein store ho jate hain. Jab constants ke baad fields ya methods aayein, toh constant list ke baad semicolon (`;`) lagana zaroori hota hai.
:::

:::qa
Kya `enum` kisi doosri class ko extend ya interfaces implement kar sakta hai?
---
Har `enum` apne aap `java.lang.Enum` ko extend karta hai (jisse `name()` aur `ordinal()` milte hain), isliye woh kisi doosri class ko extend nahi kar sakta. Lekin ek `enum` ek ya usse zyada interfaces ko implement kar sakta hai.
:::
