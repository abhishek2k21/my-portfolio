---
title: Enums
slug: enums
section: java-core
description: Enum named constants ka ek fixed set define karta hai, jahan har constant ek singleton instance hota hai jo fields aur methods rakh sakta hai.
tags: [enum, constants]
template: concept
---

## Why it matters

Agar aap day ya meal type ko `String` mein rakhte ho, to `"Lunch"` ya `"lnch"` jaisi typo bina kisi warning ke compile ho jaati hai aur baad mein production mein check miss kar deti hai. `int` codes (`1`, `2`) typos to rok dete hain, par logs mein bina matlab ke numbers chhodte hain aur koi bhi galti se `99` pass kar sakta hai.

`enum` dono problems ek saath khatam karta hai—yeh valid values ko compile time par lock kar deta hai, aur Java mein har constant ek asli object hota hai jo apna data aur methods rakh sakta hai.

## Definition

**`enum`** Java ki ek khaas class hai jo named singleton instances ka ek fixed, compile-time set define karti hai.

Har constant enum class initialize hote waqt sirf ek baar banta hai, isliye bahar se koi `new` karke naye values nahi bana sakta. Har constant ko `name()`/`toString()` (declared naam ke liye), `ordinal()` (zero-based position ke liye), aur `valueOf("MON")` (exact naam se lookup ke liye) built-in milte hain. Constants `private` constructor ko arguments pass karke `final` fields bhi rakh sakte hain, jaise `LUNCH(40)`.

## How it works

### `==` safe kyun hai aur `ordinal()` ek trap kyun hai

Jab `enum Day { MON, TUE }` class initialize hoti hai (class initialization par, sirf class loading par nahi), to us classloader ke andar `Day.MON` ka sirf ek object aur `Day.TUE` ka sirf ek object banta hai (yaani har classloader par ek instance; normal app mein ek hi classloader hota hai). Hand-written singleton class ke ulat, Java `enum` reflection (`Constructor.newInstance` `IllegalArgumentException` throw karta hai) aur serialization (deserialize karne par wahi existing constant milta hai) se duplicate instances banne se bhi bachata hai. Is singleton guarantee se aapko do bade fayde milte hain:

- **`==` se compare karo:** `today == Day.TUE` fast, saaf, aur `null`-safe hai—agar `today` `null` hua to `today == Day.TUE` `false` dega, jabki `today.equals(Day.TUE)` `NullPointerException` se crash ho jayega.
- **Exact `valueOf()`:** `Day.valueOf("MON")` `Day.MON` deta hai, jabki `Day.valueOf("mon")` case mismatch ki wajah se `IllegalArgumentException` throw karta hai.

Ab us trap ki baat jo lagbhag har developer ko ek baar pakadta hai: **`ordinal()`**. `MON.ordinal()` `0` deta hai aur `TUE.ordinal()` `1`, sirf declaration order ke hisab se. Agar aapne database mein `ordinal()` save kar diya aur chhe mahine baad kisi ne `MON` se pehle `SUN` jod diya, to saare purane numbers ek step shift ho jayenge aur data silently corrupt ho jayega. Hamesha `name()` ya ek explicit immutable ID field store karo.

### Fields, private constructors, aur inheritance ke rules

`enum` sirf naamo ki list nahi hai—`LUNCH(40)` enum class initialize hote waqt `LUNCH` ke liye ek baar `Meal(int price)` chalata hai. Enum constructors implicitly `private` hote hain (bahar se `new Meal(10)` nahi chalega), aur jab constants ke baad fields ya methods aayein, to constant list ke aakhir mein semicolon `;` lagana zaroori hai.

Inheritance ka ek rule yaad rakho: har `enum` implicitly `java.lang.Enum` ko extend karta hai, aur Java mein sirf single class inheritance chalti hai, isliye `enum` kisi aur class ko `extends` nahi kar sakta. Haan, yeh ek ya kai interfaces implement zaroor kar sakta hai.

### `values()` se loop aur `switch` ke saath branching

Har enum ko compiler apne-aap ek static **`values()`** method deta hai jo saare constants ka array unke exact declaration order mein lautaata hai (`for (Status s : Status.values())`). Har call par `values()` ek naya array copy deta hai taaki enum ki internal list safe rahe.

Enums **`switch`** ke saath bhi kamaal ki jodi banate hain. Kyunki compiler ko saare valid constants pehle se pata hote hain, enum `switch` expression (`case OPEN -> ...`; ye ch53 me detail me hai, abhi sirf naam yaad rakho) compile time par **exhaustiveness** check karta hai: agar aap bina `default` lagaye saare constants likhte ho aur baad mein koi naya constant judta hai, to `javac` turant bata deta hai ki kaun-kaun sa `switch` update karna baaki hai.

| | `enum` | `int` code | `String` |
| --- | --- | --- | --- |
| Kya hai | Singleton objects ka fixed set | Raw number | Khula text |
| Type safety | Compile-time checked | Koi bhi `int` compile hota hai | Koi bhi typo compile hoti hai |
| Logs | Readable constant name | Opaque number | Readable, par typo-prone |
| Common pitfall | `ordinal()` ko DB ID rakhna | Code mein magic numbers | Case ya spelling mismatches |

Kisi bhi closed domain list ke liye `enum` use karo, aur bahar se aane wale `int` ya `String` inputs ko API boundary par hi `enum` mein badal lo.

## Example

Pehle, `DayNote` enum constant ka naam, `ordinal()`, aur `valueOf()` lookup print karta hai.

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

`MON` position `0` par aur `TUE` `1` par hai, jabki `Day.valueOf("MON")` exact constant name match karta hai.

Agle example mein har `Meal` constant private constructor ke zariye apna `final int price` field rakhta hai.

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

`DINNER(50)` ke turant baad lage semicolon `;` par dhyan do—isike bina compiler neeche wale `private final int price` field ko reject kar dega.

Aakhiri example mein `values()` se saare constants par loop chalayein aur `switch` expression se har status ka action nikalein.

```java TicketFlow.java run
public class TicketFlow {
    public static void main(String[] args) {
        // values() iterates in declaration order; switch branches on each constant
        for (Status status : Status.values()) {
            String action = switch (status) {
                case OPEN -> "Assign engineer";
                case IN_PROGRESS -> "Work underway";
                case CLOSED -> "Archive ticket";
            };
            System.out.println(status + ": " + action);
        }
    }
}

enum Status {
    OPEN, IN_PROGRESS, CLOSED
}
```

**Expected output**

```output
OPEN: Assign engineer
IN_PROGRESS: Work underway
CLOSED: Archive ticket
```

`Status.values()` ne `OPEN`, `IN_PROGRESS`, aur `CLOSED` ko declaration order mein diya, aur `switch` expression ne bina `default` ke har constant ko handle kiya.

### Khud try karo

`Day.valueOf("TUE").ordinal()` kya return karega?

:::answer
Yeh `1` return karega. `Day.valueOf("TUE")` `Day.TUE` deta hai, jo zero-based index `1` par hai (`MON` `0` par hai).
:::

## Common mistakes

- Database ya file mein `ordinal()` save karna—constants reorder ya insert karne par baad ke ordinals shift hote hain aur purana data silently corrupt hota hai.
- `valueOf("mon")` mein lowercase ya galat spelling dena, jo runtime par `IllegalArgumentException` throw karta hai.
- Jab enum mein fields ya methods hon, tab constant list ke baad `;` lagana bhool jaana.
- Bahar se `new Meal(10)` call karne ki koshish karna, jo fail hota hai kyunki enum constructors private hote hain.
- Enum `switch` expression mein bina zaroorat `default` branch laga dena jab har constant alag handle hona chahiye—isse naya constant judne par compiler ki compile-time warning chhup jaati hai.

## Summary

- `enum` singleton constants ka ek closed, type-safe set define karta hai jise runtime par badhaya nahi ja sakta.
- Enum constants ko `==` se compare karna fast, accurate, aur `null`-safe hai.
- `values()` saare constants declaration order mein deta hai, aur enum `switch` expressions compile time par verify karte hain ki koi constant chhoota nahi.
- `valueOf(String)` exact constant naam match karta hai, jabki `ordinal()` persist karna khatarnak hai—hamesha `name()` ya explicit ID store karo.
- Enum constants private constructor ke zariye `final` fields rakh sakte hain aur interfaces implement kar sakte hain, par kisi class ko extend nahi kar sakte.

## Practice

1. `Day` mein `MON, TUE` declared hai. `Day.TUE` aur `Day.TUE.ordinal()` kya print karenge?

:::answer
`TUE` aur `1`. `toString()` constant name print karta hai, aur `ordinal()` zero-based position deta hai (`MON` `0` hai).
:::

2. `Meal.LUNCH` `LUNCH(40)` ke roop mein declared hai. `Meal.LUNCH.price()` kya return karega, aur kya `main` `new Meal(10)` call kar sakta hai?

:::answer
`40`. `main` `new Meal(10)` call nahi kar sakta kyunki enum constructors private hote hain.
:::

## Interview Q&A

:::qa
`String` ya `int` constants ke bajay `enum` kyun use karein?
---
`enum` compile-time type safety deta hai (typos aur out-of-range numbers rokta hai), logs readable banata hai, aur har constant ke saath fields wa methods jodne deta hai.
:::

:::qa
Kya `enum` values compare karne ke liye `==` safe hai?
---
Haan. Har enum constant ek classloader ke andar sirf ek instance hota hai (normal app mein ek hi classloader), aur Java ki reflection wa serialization bhi is singleton guarantee ko todne nahi deti, isliye `==` exact reference compare karta hai aur `null`-safe hai (jabki `null` variable par `.equals()` crash karega).
:::

:::qa
Database mein `enum.ordinal()` kabhi store kyun nahi karna chahiye?
---
`ordinal()` sirf zero-based declaration order hai. Constants jodne ya reorder karne par baad ke ordinals shift ho jaate hain aur purana persisted data silently corrupt ho jaata hai. `name()` ya explicit ID field store karo.
:::

:::qa
Kya `enum` kisi class ko extend ya interface implement kar sakta hai?
---
`enum` implicitly `java.lang.Enum` extend karta hai, isliye woh kisi aur class ko extend nahi kar sakta. Lekin woh ek ya kai interfaces implement kar sakta hai.
:::

:::qa
`enum` par `values()` kya karta hai, aur enums ko `switch` expression ke saath kyun use karte hain?
---
`EnumType.values()` compiler-generated static method hai jo saare constants ka naya array declaration order mein deta hai. Enum ke saath `switch` expression use karne par bina `default` ke compile-time exhaustiveness check milta hai, jisse naya constant judte hi compiler har adhure `switch` par error dikha deta hai.
:::

### Interview me ye bolo:

- "Java `enum` sirf integer constants nahi balki fixed instances wali poori class hai jismein private constructor, fields, aur methods ho sakte hain."
- "Har enum constant har classloader par sirf ek baar banta hai, isliye enum par `==` lagana null-safe bhi hai aur galat type compile time par hi pakad leta hai."
- "`values()` saare constants declaration order mein deta hai, aur enum `switch` expression mein har case cover karne par `default` nahi likhna padta."
