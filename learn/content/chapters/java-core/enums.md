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

Naam aur position. Teen lines guess karo.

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

`today` `Day.TUE` hai. Pehli line `TUE` print karti hai. Print number nahi hai. `toString` naam hai. `TUE` doosra constant hai. `MON` 0 pe hai. Isliye `ordinal` 1 hai. `valueOf("MON")` exact spelling chahta hai. Result `MON` hai. Baad mein aage `SUN` jodoge to `TUE` ka ordinal badal jaayega. Isliye ordinal store nahi karte. Naam store karo.

Har meal ki keemat hai. Dono lines guess karo.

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

Constructor har constant ke liye ek baar chalta hai. Woh tab chalta hai jab enum class load hoti hai. `main` mein `LUNCH` likhne pe nahi. `LUNCH` 40 rakhta hai. `DINNER` 50 rakhta hai. Teesra meal nahi hai. Jo method `Meal` le, use galti se string nahi de sakte. Compiler rok deta hai. Keemat constant pe hai. Doosri list mein nahi, jo purani pad jaaye.

Khud try karo. `Day.valueOf("TUE").ordinal()` call hota hai. Number kya hai?

:::answer
1. valueOf TUE constant deta hai. TUE doosra naam hai, isliye ordinal 1 hai. MON 0 hai. Number position hai, keemat nahi. Ise din ki identity mat banao.
:::

## Common mistakes

- Parameter `Day` hona chahiye aur aap string `"TUE"` de dete ho.
- File mein `ordinal` rakhna. Constants ka order badalne se number badal jata hai.
- Galat case se `valueOf`. Naam letter-letter milna chahiye.
- `new Meal(10)` se constructor call karna. Enum constructors `main` ke liye nahi hain.
- Enum naam ko haath se string se compare karna. Constants ko `==` se compare karo.
- Field hone pe semicolon bhoolna. Constants khatam, phir field.

## Summary

- **Fixed objects.** Aap naam likhte ho. Java har naam ka ek object banati hai.
- **Print.** `toString` naam hai. `TUE` `TUE` print karta hai.
- **ordinal.** 0 se position. Ise saved id mat banao.
- **valueOf.** Exact naam se constant milta hai. Galat text throw karta hai.
- **Fields.** `LUNCH(40)` us constant pe keemat rakhta hai.

Aage class doosri class ke andar baith sakti hai. Inner class outer fields dekhti hai. Anonymous class lambda se theek pehle ka kadam hai.

## Practice

1. `Day` `MON`, phir `TUE` hai. `Day.TUE` aur `Day.TUE.ordinal()` kya print karte hain?

:::answer
TUE aur 1. Print constant ka naam hai. ordinal position hai, aur MON 0 pe hai. valueOf("TUE") wahi constant hai. valueOf("tue") throw karta hai aur nahi chalta.
:::

2. `Meal.LUNCH` `LUNCH(40)` se declare hua. `price()` kya return karta hai, aur kya `main` `new Meal(10)` call kar sakta hai?

:::answer
price 40 return karta hai. Constructor ne 40 us constant pe rakha jab enum load hua. main new se meal nahi bana sakta. Meals ka set wahi list hai jo aapne likhi. Dinner 50 rehta hai.
:::

## Interview Q&A

:::qa
String ki jagah enum kyun?
---
String koi bhi spelling le leti hai. "Lunch" aur "lunch" alag hain. Dono compile hote hain. Enum parameter sirf woh constants leta hai jo aapne list kiye. Typo compile error hai. println naam dikhata hai, isliye log padha jaata hai. Int code chhota hai aur usme naam nahi hota. Program ke andar band list ke liye enum lo. Wire code ko boundary pe convert karo, agar zaroori ho.
:::

:::qa
Kya enum constants pe == safe hai?
---
Haan. Har naam ek object hai. Java ne use banaya. Day.TUE == Day.TUE true hai. Same id wale do cards == nahi the, kyunki aapne new do baar kiya. Enum ke liye new nahi chalta. equals bhi chalta hai. Enums ke liye == lo. Strings aur apni value types ke liye equals lo.
:::

:::qa
ordinal store kyun nahi?
---
ordinal source mein position hai. Counting 0 se hoti hai. MON ke aage naya constant jodoge to baad wale ordinal badal jaate hain. File jisne 1 ko TUE rakha, ab doosra din ho sakta hai. Naam rakho. Ya woh field rakho jo aapne di, jaise meal ki keemat. valueOf naam wapas padhta hai. Ordinal nahi padhta.
:::

:::qa
Enum pe field kaise kaam karti hai?
---
Constants constructor ko arguments de sakte hain. LUNCH(40) aur DINNER(50) yahi hain. Constructor final field assign karta hai. price() woh field return karta hai. Constructor har constant ke liye ek baar chalta hai, jab class load hoti hai. Jab aap main mein LUNCH likhte ho tab nahi. main se new Meal nahi chalta breakfast jodne ko. Fields aur methods ke pehle constant list ke baad semicolon zaroori hai.
:::

:::qa
Enum kya extend karta hai?
---
Woh Enum extend karta hai. Isliye name aur ordinal hain. Aap woh extends khud nahi likhte. Enum doosri class extend nahi kar sakta. Interfaces implement kar sakta hai. Baad ka switch chapter enum se value return karega, bina fall-through ke. Yeh chapter constant aur price print karta hai. Classic switch, agar use karo, ab bhi break maangta hai.
:::
