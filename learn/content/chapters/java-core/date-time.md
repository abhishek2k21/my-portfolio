---
title: Date aur time
slug: date-time
section: java-core
description: java.time immutable LocalDate, LocalTime, aur Period types deta hai. Deterministic values ke liye of(...) use karo aur tests mein now() mat chalao.
tags: [localdate, localtime, period]
template: concept
---

## Why it matters

Agar aapne kabhi Java ki purani `java.util.Date` aur `Calendar` classes par kaam kiya hai, to aapko pata hoga ki date bugs kitne irritating hote the: months `0` se shuru hote the (`11` ka matlab December hota tha), dates ke saath chupchap time-zone chipka rehta tha, aur object mutable hone ki wajah se do threads ek hi `Date` ko kharab kar sakte the.

`java.time` (Java 8 se) in teeno problems ko jad se khatam karta hai: har type **immutable** hai, months `1` se shuru hote hain, aur calendar date, ghadi ka time, tatha time-zoned timestamp sabke liye alag-alag clean classes hain.

## Definition

**`java.time`** dates, times, aur calendar spans ko immutable, thread-safe classes mein model karta hai:
- `LocalDate` sirf year, 1-based month (`1`–`12`), aur day rakhta hai (`LocalDate.of(2026, 12, 9)` `2026-12-09` print hota hai)—bina kisi time ya time zone ke.
- `LocalTime` sirf hour, minute, aur optional second/nanosecond rakhta hai (`LocalTime.of(9, 30)` `09:30` print hota hai)—bina kisi date ya time zone ke.
- `Period` years, months, aur days mein calendar span naapta hai (`Period.between(start, end)`).

## How it works

### Immutability, 1-based months, aur deterministic clocks ko trace karna

Kyunki har `java.time` object immutable hota hai, `plusDays(1)` jaise methods kabhi purane variable ko nahi badalte. Agar `term` `2026-12-09` hai aur tum `term.plusDays(1)` call karte ho, to Java ek **naya** `LocalDate` (`2026-12-10`) banakar return karta hai, jabki `term` khud `2026-12-09` hi bana rehta hai. Aur kyunki months `1` se `12` tak hote hain, `0` pass karne par turant `DateTimeException` aata hai—purane `Calendar` ki tarah chupchap pichhle saal mein nahi khisakta.

Jab bhi aapko date-dependent logic test karna ho—jaise billing cycle expire hua ya nahi—tests ya service code mein kabhi seedhe `LocalDate.now()` mat likho. `now()` live system clock aur default time zone padhta hai, jisse test aaj pass hoga aur kal fail ho jayega. Iske bajaye `LocalDate.of(...)` se fixed date do ya `java.time.Clock` inject karo (`LocalDate.now(clock)`) taaki tests mein `Clock.fixed(...)` pass kiya ja sake.

### Saalon ke paar `Period` ko trace karna

`Period.between(start, end)` apna result teen alag hisson mein rakhta hai: `years`, `months`, aur `days`. `2025-01-01` se `2026-03-01` ke beech ka gap 1 year aur 2 months hai—isliye `getMonths()` `2` return karega, `14` **nahi**. Jab bhi aapko saal milakar total months chahiye hon, to `toTotalMonths()` call karo.

### Sahi `java.time` type kaise chunein

| | `LocalDate` | `LocalTime` | `Period` |
| --- | --- | --- | --- |
| Kya hai | Calendar date (bina zone) | Din ka waqt (bina date) | Calendar gap (Y/M/D) |
| Syntax | `LocalDate.of(2026, 12, 9)` | `LocalTime.of(9, 30)` | `Period.between(start, end)` |
| Kab use karo | Birthdays, billing dates, terms | Store hours, daily cutoffs | Dates ke beech months/years |
| Common pitfall | 0-based months use karna | Tests mein `now()` call karna | Years ke paar `getMonths()` lagana |

Jab time zone zaroori ho (jaise alag-alag deshon ke beech meeting schedule karna ya server audit logs), tab `ZonedDateTime` (wall-clock time + `ZoneId` jaise `Asia/Kolkata`) ya `Instant` (exact UTC timestamp) use karo, aur exact seconds ya nanoseconds ke liye `Period` ke bajaye `Duration` lo.

## Example

Pehle, `TermDay` ek fixed `LocalDate` banata hai, `getDayOfWeek()` check karta hai, `LocalTime` format karta hai, aur `Period` naapta hai.

```java TermDay.java run
import java.time.LocalDate;
import java.time.LocalTime;
import java.time.Period;

public class TermDay {
    public static void main(String[] args) {
        // a fixed date, never now()
        LocalDate term = LocalDate.of(2026, 12, 9);
        System.out.println(term);
        System.out.println(term.getDayOfWeek());
        System.out.println(LocalTime.of(9, 30));
        Period gap = Period.between(LocalDate.of(2026, 1, 1), LocalDate.of(2026, 3, 1));
        System.out.println(gap.getMonths());
    }
}
```

**Expected output**

```output
2026-12-09
WEDNESDAY
09:30
2
```

- `LocalDate.toString()` ISO-8601 (`YYYY-MM-DD`) deta hai, aur `getDayOfWeek()` `java.time.DayOfWeek.WEDNESDAY` return karta hai.

Agle example mein `plusDays(1)` `term` ko mutate kiye bina ek naya `LocalDate` return karta hai.

```java NextDay.java run
import java.time.LocalDate;

public class NextDay {
    public static void main(String[] args) {
        // plusDays returns a new date
        LocalDate term = LocalDate.of(2026, 12, 9);
        System.out.println(term.plusDays(1));
        System.out.println(term);
    }
}
```

**Expected output**

```output
2026-12-10
2026-12-09
```

- Saare `java.time` value types immutable aur thread-safe hain.

### Khud try karo

`Period.between(LocalDate.of(2026, 1, 1), LocalDate.of(2026, 3, 1))` ke liye `getMonths()` kya return karega?

:::answer
`2`. Jan 1 se Mar 1 tak 2 calendar months aur 0 days hain, isliye `getMonths()` `2` return karta hai.
:::

## Common mistakes

- Unit tests mein seedhe `LocalDate.now()` call kar dena; yeh system clock aur time zone par depend karta hai, isliye `of(...)` use karein ya fixed `Clock` inject karein.
- Purane `Calendar` ki aadat se January ke liye `0` pass kar dena—`java.time` `1`–`12` use karta hai, isliye `0` par `DateTimeException` aata hai.
- Multi-year span par `Period.getMonths()` call karke total months expect karna; yeh sirf `0`–`11` wala months part deta hai, isliye saal jodne ke liye `toTotalMonths()` call karein.
- `Period` aur `Duration` ko aapas mein mix kar dena—`Period` calendar units (years, months, days) naapta hai, jabki `Duration` exact elapsed time (seconds aur nanoseconds) naapta hai.

## Summary

- `LocalDate.of(2026, 12, 9)` 1-based months (`12` = December) use karta hai aur `2026-12-09` print hota hai.
- `LocalTime.of(9, 30)` bina date ya time zone ke `09:30` represent karta hai.
- Saari `java.time` classes immutable hain (`plusDays(1)` original ko badle bina naya `LocalDate` deta hai).
- `Period.between(start, end)` calendar years, months, aur days naapta hai (years ke paar `toTotalMonths()` use karo).
- Tests mein seedhe `now()` ke bajay `of(...)` ya injected `Clock` use karo.

Aage `Generics` type parameters (`<T>`) dikhayega taaki classes aur methods compile time par element types enforce kar sakein.

## Practice

1. `LocalDate.of(2026, 12, 9)` aur `getDayOfWeek()` kya print karenge?

:::answer
`2026-12-09` aur `WEDNESDAY`. `LocalDate.of` 1-based months ke saath `(year, month, day)` leta hai, aur `getDayOfWeek()` `DayOfWeek.WEDNESDAY` deta hai.
:::

2. `Period.between(LocalDate.of(2026, 1, 1), LocalDate.of(2026, 3, 1))` ke liye `getMonths()` kya hai, aur tests ko `now()` kyun nahi call karna chahiye?

:::answer
`2`. Tests ko `now()` nahi call karna chahiye kyunki woh live system clock padhta hai jisse output roz badlega; `of(...)` ya fixed `Clock` use karo.
:::

## Interview Q&A

:::qa
`java.util.Date` aur `Calendar` ke bajaye `java.time` kyun prefer karte hain?
---
`java.time` classes immutable aur thread-safe hain, 1-based months (`1`–`12`) use karti hain, aur calendar dates (`LocalDate`), clock times (`LocalTime`), instants (`Instant`), aur zoned times (`ZonedDateTime`) ko cleanly alag rakhti hain.
:::

:::qa
`Period.getMonths()` mein kya gotcha hai?
---
`Period` years, months, aur days alag store karta hai, isliye `getMonths()` sirf months field (`0`–`11`) deta hai. 1-year-2-month span par `getMonths()` `2` dega; `14` paane ke liye `toTotalMonths()` use karo.
:::

:::qa
`Period` aur `Duration` mein kya farak hai?
---
`Period` calendar-based amounts (years, months, days) model karta hai, jabki `Duration` exact time-based amounts (seconds aur nanoseconds) model karta hai.
:::

:::qa
Current date par depend karne wale code ko kaise test karein?
---
Production mein `java.time.Clock` inject karke `LocalDate.now(clock)` call karo, aur unit tests mein deterministic results ke liye `Clock.fixed(...)` pass karo.
:::
