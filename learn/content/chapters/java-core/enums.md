---
title: Enums
slug: enums
section: java-core
description: Enum named constants ka ek fixed set define karta hai, jahan har constant ek singleton instance hota hai jo fields aur methods rakh sakta hai.
tags: [enum, constants]
template: concept
---

## Why it matters

Status ya meal ko `String` mein rakhne se `"Lunch"` ya `"lnch"` jaisi typos bhi silently compile ho jaati hain, jabki `int` codes (`1`, `2`) logs mein bina matlab ke numbers chhodte hain. `enum` compile time par valid constants ki ek band list enforce karta hai.

Asli job mein yeh yahan dikhega: order statuses (`PENDING`, `PAID`, `SHIPPED`), HTTP/error codes, user roles, ya pricing/limits ke saath plan tiers.

## Definition

**`enum`** ek khaas class hai jo named singleton instances ka fixed, compile-time set represent karti hai.
- **Type-safe constants:** Sirf declared constants hi exist karte hain; callers `new` se naye objects nahi bana sakte.
- **Built-in helpers:** `toString()`/`name()` constant ka naam deta hai; `ordinal()` zero-based position deta hai; `valueOf("MON")` exact uppercase naam parse karta hai.
- **Fields aur methods:** Constants `private` constructor ko arguments pass karke `final` fields store kar sakte hain (`LUNCH(40)`).

## How it works

### 1. Comparing, Parsing, aur `ordinal()` Trap

- **`==` safely use karo:** Memory mein har constant ka sirf ek instance hota hai, isliye `today == Day.TUE` fast aur `null`-safe dono hai.
- **Exact `valueOf()`:** `Day.valueOf("MON")` `Day.MON` deta hai, jabki `Day.valueOf("mon")` `IllegalArgumentException` throw karta hai.
- **`ordinal()` kabhi persist mat karo:** Constants reorder karne ya naya constant jodne se baad ke saare `ordinal()` shift ho jaate hain aur database IDs corrupt ho jaati hain. `name()` ya explicit ID field store karo.

### 2. Fields, Constructors, aur Inheritance

Enum constructors implicitly `private` hote hain aur enum load hote waqt har constant ke liye ek baar chalte hain. `enum` interfaces implement kar sakta hai, par kisi class ko `extends` nahi kar sakta kyunki woh implicitly `java.lang.Enum` extend karta hai.

### 3. `enum` vs `int` Code vs `String`

| | `enum` | `int` code | `String` |
| --- | --- | --- | --- |
| Kya hai | Singleton objects ka fixed set | Raw number | Khula text |
| Type safety | Compile-time checked | Koi bhi `int` compile hota hai | Koi bhi typo compile hoti hai |
| Logs | Readable constant name | Opaque number | Readable, par typo-prone |
| Common pitfall | `ordinal()` ko DB ID rakhna | Code mein magic numbers | Case/spelling mismatches |

Kaun sa chunein? Kisi bhi closed domain list ke liye `enum` chuno, aur external `int`/`String` codes ko API boundary par `enum` mein convert karo.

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

- `MON` position `0` par aur `TUE` `1` par hai; `Day.valueOf("MON")` exact constant name match karta hai.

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

- Jab fields ya methods aayein, to constant list ke baad semicolon `;` zaroor lagao.

### Khud try karo

`Day.valueOf("TUE").ordinal()` kya return karega?

:::answer
Yeh `1` return karega. `Day.valueOf("TUE")` `Day.TUE` deta hai, jo zero-based index `1` par hai (`MON` `0` par hai).
:::

## Common mistakes

- **`ordinal()` persist karna:** Constants insert ya reorder karne par `ordinal()` shift hota hai aur saved records toot-te hain; `name()` ya explicit code field store karo.
- **`valueOf()` mein galat case:** Constant `MON` hone par `"mon"` `IllegalArgumentException` throw karta hai.
- **Fields se pehle `;` chhodna:** Jab enum mein fields ya methods hon, to constant list ke baad semicolon zaroori hai.
- **`new Meal(10)` try karna:** Enum constructors private hote hain aur bahar se call nahi ho sakte.

## Summary

- `enum` singleton constants ka ek closed, type-safe set define karta hai.
- Enum constants compare karne ke liye `==` safe aur preferred hai.
- `valueOf(String)` exact constant names match karta hai aur mismatch par `IllegalArgumentException` throw karta hai.
- Database mein kabhi `ordinal()` store mat karo; `name()` ya dedicated immutable field store karo.
- Enum constants private constructor se initialized `final` fields rakh sakte hain aur interfaces implement kar sakte hain.

Aage `Wrapper Classes` dikhayega ki Java collections aur generics ke liye primitives (`int`) ko objects (`Integer`) mein kaise box karta hai.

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
`enum` compile-time type safety deta hai (typos ya out-of-range numbers rokta hai), logs readable banata hai, aur har constant ke saath fields wa behavior jodne deta hai.
:::

:::qa
Kya `enum` values compare karne ke liye `==` safe hai?
---
Haan. Har enum constant JVM mein ek hi instance hota hai, isliye `==` accurate aur `null`-safe dono hai (jabki `null` reference par `.equals()` NPE dega).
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
