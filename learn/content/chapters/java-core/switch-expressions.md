---
title: Switch expressions
slug: switch-expressions
section: java-core
description: Switch expressions bina classic fall-through bugs ke ek single value return karne ke liye arrow syntax (->) aur yield use karte hain.
tags: [switch, yield, enum]
template: concept
---

## Why it matters

Classic colon `switch` mein ek bhi `break` chhootne par execution chupchaap agli case mein gir jaati hai aur result kharab kar deti hai. Arrow switch expressions (`->`) ek arm evaluate karte hain, kabhi fall through nahi karte, aur seedha value return karte hain—saath hi compiler `enum`s par exhaustiveness enforce karta hai.

Asli job mein yeh yahan dikhega: HTTP status categories, fee tiers, ya `enum` state transitions ko saaf tareeke se ek value mein map karna.

## Definition

Ek **switch expression** `case X -> ...` arms use karke ek single value evaluate karta hai.
- **No fall-through:** Har `->` arm chalkar turant `switch` se bahar aa jaata hai (`break` ki zaroorat nahi).
- **`yield`:** Multi-statement `{ ... }` block arm se value return karta hai (wahan `return` kabhi use na karein).
- **Exhaustive:** Har value cover karni hoti hai—ya to `default` se (`int`/`String` ke liye) ya har `enum` constant list karke.

## How it works

### 1. Arrow Syntax, Multiple Labels aur `yield`

Aap commas se labels combine kar sakte hain (`case 10, 9 -> "A"`) aur `switch` ka result seedha variable mein assign kar sakte hain. Jab kisi arm ko `{ ... }` block chahiye ho, to use `yield` se end karein:

```text
String grade = switch (marks / 10) {
    case 10, 9 -> "A";
    case 8 -> "B";
    default -> { yield "C"; } // yield switch ki value deta hai, return nahi
};
```

Ek hi `switch` mein `:` aur `->` kabhi mix na karein, aur yaad rakhein ki integer division (`86 / 10`) `8` par truncate hota hai.

### 2. Exhaustiveness: `int` vs. `enum`

| | Arrow switch (`->`) | Classic switch (`:`) | `yield` block |
| --- | --- | --- | --- |
| Kya hai | Single-arm value expression | Fall-through wala statement | Multi-line expression arm |
| Syntax | `case 8 -> "B"` | `case 8: ... break;` | `default -> { yield "C"; }` |
| Fall-through | Kabhi nahi | Haan, agar `break` missing ho | Kabhi nahi |
| Common pitfall | `int` par `default` chhodna | `break` bhoolna | `yield` ke bajaye `return` likhna |

`enum` switches mein jab saare constants list hon to `default` chhodna best practice hai: baad mein naya enum constant jodne par har switch mein compile error aayega jab tak use handle na karein.

## Example

Pehle arrow switch expression aur `yield` use karke `marks` ko letter grade mein map karein.

```java GradeSwitch.java run
public class GradeSwitch {
    public static void main(String[] args) {
        // the arrow form returns one value
        int marks = 86;
        String grade = switch (marks / 10) {
            case 10, 9 -> "A";
            case 8 -> "B";
            default -> {
                yield "C";
            }
        };
        System.out.println(grade);
    }
}
```

**Expected output**

```output
B
```

Agla, bina `default` branch ke `enum Day` ke sabhi constants par exhaustively switch karein.

```java DaySwitch.java run
public class DaySwitch {
    public static void main(String[] args) {
        // every constant is named, so there is no default
        Day day = Day.TUE;
        String meal = switch (day) {
            case MON -> "rice";
            case TUE -> "dal";
        };
        System.out.println(meal);
    }
}

enum Day { MON, TUE }
```

**Expected output**

```output
dal
```

### Khud try karo

`marks` `86` hai. `marks / 10` kya select karega, aur kya print hoga?

:::answer
Yeh `8` select karega (integer division `86 / 10` ko `8` par truncate karta hai) aur `B` print karega, bina `default` mein fall through kiye.
:::

## Common mistakes

- **Classic `:` switches mein `break` bhoolna:** Isse agli case mein accidental fall-through ho jaata hai.
- **`:` aur `->` mix karna:** Java ek hi `switch` mein colon aur arrow labels mix karne se mana karta hai.
- **`yield` ke bajaye `return` use karna:** `return` enclosing method se exit karta hai, `switch` expression se nahi.
- **`int`/`String` switches par `default` chhodna:** Switch expressions ka exhaustive hona zaroori hai; sirf `enum`s (ya `sealed` types) sabhi cases list hone par `default` chhod sakte hain.

## Summary

- Arrow switch expressions (`case 8 -> "B"`) seedha value return karte hain aur kabhi fall through nahi karte.
- Comma-separated labels (`case 10, 9 -> "A"`) ek arm mein multiple constants match karte hain.
- Multi-statement `{ ... }` block arm se value return karne ke liye `yield` use karein.
- Exhaustive `enum` switches `default` chhod sakte hain taaki naye constants compile time par pakde jaayein.
- Integer division (`86 / 10`) `8` par truncate hota hai, jo `case 9` ke bajaye `case 8` se match hota hai.

Aage `Text blocks` aapko bina `\n` escapes ke saaf multi-line JSON, SQL, aur HTML literals likhne deta hai.

## Practice

1. `marks` `86` hai aur switch `marks / 10` ko `case 8 -> "B"` ke saath test karta hai. Kya print hoga, aur kya `default` chalega?

:::answer
`B`. `default` nahi chalega kyunki arrow arms kabhi fall through nahi kartin.
:::

2. `Day.TUE` bina `default` branch ke `MON` par `"rice"` aur `TUE` par `"dal"` deta hai. Kya print hoga, aur `default` optional kyun hai?

:::answer
`dal`. Har `Day` constant list kiya gaya hai, isliye compiler `default` ke bina exhaustiveness verify karta hai.
:::

## Interview Q&A

:::qa
Arrow form ko break ki zaroorat kyun nahi hoti?
---
Har `->` arm sirf apna expression ya block execute karti hai aur turant `switch` se exit ho jaati hai, jisse classic fall-through bugs khatam ho jaate hain.
:::

:::qa
yield kis liye use hota hai?
---
`yield` switch expression arm ke andar multi-statement `{ ... }` block se value return karta hai. `return` enclosing method se bahar nikalta hai, jabki `yield` `switch` ka result deta hai.
:::

:::qa
Switch expression mein default kab chhod sakte hain?
---
Jab selector type ki har possible value cover ho jaaye—jaise kisi `enum` ke sabhi constants ya kisi `sealed` type ke sabhi permitted subtypes list karna.
:::

:::qa
86 ke liye grade A ke bajaye B kyun aata hai?
---
`86 / 10` integer division karta hai, jo remainder ko `8` par truncate karke `case 8 -> "B"` se match karta hai.
:::