---
title: Switch expressions
slug: switch-expressions
section: java-core
description: Switch expressions bina classic fall-through bugs ke ek single value return karne ke liye arrow syntax (->) aur yield use karte hain.
tags: [switch, yield, enum]
template: concept
---

## Why it matters

Purane colon `switch` mein agar ek bhi `break` bhool gaye, to koi compile error nahi aata—execution chupchaap agli case mein gir jaati hai aur aapke variable ki value kharab kar deti hai. Upar se, har branch mein assign karne ke liye `switch` ke bahar ek alag temporary variable banana padta tha. Java 14 ke switch expressions dono problems khatam karte hain: arrow arms (`->`) sirf apni branch chalakar bahar nikalte hain, aur poora `switch` seedha ek value return karta hai.

## Definition

**Switch expression** selector ko check karke `case X -> ...` arms ke zariye ek single value return karta hai.

Purane colon `switch` statement ke ulta, har `->` arm sirf apna right-hand side chalata hai aur turant bahar aa jaata hai—**koi fall-through nahi** hota aur `break` likhne ki zaroorat nahi padti. Agar kisi branch mein `{ ... }` ke andar ek se zyada statements likhni hon, to switch expression ki value dene ke liye `yield` lagate hain (jabki poore method se early exit karna ho to `return` bhi legal hai). Kyunki switch expression ko har haal mein ek value deni hoti hai, compiler **exhaustiveness** check karta hai: har possible input handle hona chahiye—ya to `default` dekar (`int`/`String` ke liye), `enum` ke saare constants list karke, ya `boolean`, `sealed` hierarchy, ya total pattern ke saare cases cover karke.

## How it works

### Arrow arms, `yield`, aur compiler completeness kaise check karta hai

Chalo dekhte hain compiler arrow switch ko kaise handle karta hai. Pehle to aap commas lagakar ek hi line mein kai labels match kar sakte ho (`case 10, 9 -> "A";`). Doosra, poora `switch` `=` ke right-hand side par aata hai, isliye closing brace ke baad semicolon `;` lagana zaroori hai.

```java
String grade = switch (marks / 10) {
    case 10, 9 -> "A";
    case 8 -> "B";
    default -> { yield "C"; } // yield switch ki value deta hai, method se return nahi karta
};
```

Ab ek zaroori sawaal: Java ne `return` reuse karne ke bajaye `yield` kyun banaya? Kyunki switch block arm ke andar `return` likhna legal hai, par woh poore *method* se bahar nikal deta hai, jabki `yield` sirf `switch` block se value nikal kar bahar deta hai taaki method aage chalta rahe. Java 21+ mein aap `case null ->` (ya `case null, default ->`) likhkar `null` selector ko bina `NullPointerException` handle bhi kar sakte ho. Do baatein aur yaad rakhna: ek hi `switch` mein `:` aur `->` kabhi mix mat karna, aur `86 / 10` integer division hai—`javac` iske liye `idiv` chalata hai jo `8.6` ko `8` par kaat deta hai aur seedha `case 8` par jump karta hai.

### Classic `switch` vs. arrow `switch` vs. `yield`

| | Arrow switch (`->`) | Classic switch (`:`) | `yield` block |
| --- | --- | --- | --- |
| Kya hai | Single-arm value expression | Fall-through wala statement | Multi-line expression arm |
| Syntax | `case 8 -> "B"` | `case 8: ... break;` | `default -> { yield "C"; }` |
| Fall-through | Kabhi nahi | Haan, agar `break` missing ho | Kabhi nahi |
| Common pitfall | `int` par `default` chhodna | `break` bhoolna | `yield` ki jagah galti se `return` likhna |

`enum` ke saath ek zabardast trick hai: jab aap `enum` ke saare constants list kar rahe ho, to jaan-boojhkar **`default` mat likho**. Kyun? Kyunki agar cheh mahine baad koi teammate `enum Day` mein `WED` jodta hai, to `javac` har us exhaustive `switch (day)` par (jahan `default` nahi hai) compile error dega jahan `WED` handle nahi hua—bug production mein jaane se pehle hi pakda jayega.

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

- Classic `:` switch mein `break` bhoolna, jisse execution chupchaap agli case mein girkar result kharab kar deti hai.
- Ek hi `switch` mein `:` aur `->` labels mix karna—compiler turant error de deta hai.
- `{ ... }` switch arm ke andar `yield` aur `return` mein confuse hona—switch block arm mein `return` likhna legal hai, par woh poore enclosing method se bahar nikal deta hai, `switch` ki value nahi deta.
- `int` ya `String` par switch expression likhte waqt `default` chhod dena; `default` sirf tabhi chhod sakte hain jab selector ki har possible value cover ho (jaise saare `enum` constants, dono `boolean` values, saare `sealed` subtypes, ya total pattern).

## Summary

- Arrow switch expressions (`case 8 -> "B"`) seedha value return karte hain aur kabhi fall through nahi karte.
- Comma-separated labels (`case 10, 9 -> "A"`) ek arm mein multiple constants match karte hain.
- Multi-statement `{ ... }` block arm se value return karne ke liye `yield` use karein.
- Exhaustive `enum` switches `default` chhod sakte hain taaki naye constants compile time par pakde jaayein.
- Integer division (`86 / 10`) `8` par truncate hota hai, jo `case 9` ke bajaye `case 8` se match hota hai.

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
Jab selector type ki har possible value cover ho jaaye—jaise kisi `enum` ke sabhi constants, `boolean` ke `true`/`false`, total pattern, ya kisi `sealed` type ke sabhi permitted subtypes (sealed types ch55 me detail me hai, abhi sirf naam yaad rakho).
:::

:::qa
86 ke liye grade A ke bajaye B kyun aata hai?
---
`86 / 10` integer division karta hai, jo remainder ko `8` par truncate karke `case 8 -> "B"` se match karta hai.
:::

### Interview me ye bolo:

- "`switch` expression khud ek value return karta hai, arrow `->` cases mein fall-through nahi hota, aur compiler exhaustiveness check karta hai."
- "Block case `{ ... }` se switch ko value dene ke liye `yield` lagta hai, jabki `return` seedha poore method se bahar nikal deta hai."
- "Java 21 mein `switch` ke andar `case null ->` likh kar `null` selector ko bina `NullPointerException` handle kar sakte hain."
