---
title: Date aur time
slug: date-time
section: java-core
description: java.time immutable LocalDate, LocalTime, aur Period types deta hai. Deterministic values ke liye of(...) use karo aur tests mein now() mat chalao.
tags: [localdate, localtime, period]
template: concept
---

## Why it matters

Purani `java.util.Date` aur `Calendar` classes dates aur time zones ko mix karti thin, 0-based months (`11` = December) use karti thin, aur mutable thin—jisse off-by-one aur thread-safety bugs aate the. `java.time` calendar dates, wall-clock times, aur durations ko clean, immutable types mein alag karta hai.

Asli job mein yeh yahan dikhega: billing cycles (`Period`), SLA deadlines, audit timestamps (`Instant`/`ZonedDateTime`), aur fixed dates (`of(...)`) ya injected `Clock` ke saath deterministic unit tests.

## Definition

**`java.time`** immutable, type-safe classes se date aur time model karta hai:
- **`LocalDate`:** Year, month (`1`–`12`), aur day (`LocalDate.of(2026, 12, 9)` -> `2026-12-09`) bina time ya time zone ke.
- **`LocalTime`:** Hour aur minute/second (`LocalTime.of(9, 30)` -> `09:30`) bina date ya time zone ke.
- **`Period`:** Years, months, aur days mein calendar span (`Period.between(start, end)`).

## How it works

### 1. Fixed Values, 1-Based Months, aur Immutability

- **1-based months:** December `12` hai (`0` pass karne par `DateTimeException` aata hai), jisse `Calendar` ka `0`–`11` off-by-one bug khatam ho jaata hai.
- **Immutability:** `term.plusDays(1)` ek **naya** `LocalDate` (`2026-12-10`) return karta hai; `term` `2026-12-09` hi rehta hai.
- **Deterministic tests:** Tests ya deterministic code mein kabhi seedhe `LocalDate.now()` mat call karo—`LocalDate.of(...)` use karo ya `LocalDate.now(clock)` se `java.time.Clock` inject karo.

### 2. `Period` vs `Duration` (aur `toTotalMonths()`)

`Period.between(start, end)` years, months, aur days alag store karta hai. `2025-01-01` se `2026-03-01` (1 year, 2 months) tak `getMonths()` `2` deta hai, `14` nahi—saal shamil karne ke liye `toTotalMonths()` call karo.

### 3. `LocalDate` vs `LocalTime` vs `Period`

| | `LocalDate` | `LocalTime` | `Period` |
| --- | --- | --- | --- |
| Kya hai | Calendar date (bina zone) | Din ka waqt (bina date) | Calendar gap (Y/M/D) |
| Syntax | `LocalDate.of(2026, 12, 9)` | `LocalTime.of(9, 30)` | `Period.between(start, end)` |
| Kab use karo | Birthdays, billing dates, terms | Store hours, daily cutoffs | Dates ke beech months/years |
| Common pitfall | 0-based months use karna | Tests mein `now()` call karna | Years ke paar `getMonths()` lagana |

Kaun sa chunein? Dates ke liye `LocalDate`, clock times ke liye `LocalTime`, time-zoned timestamps ke liye `ZonedDateTime`/`Instant`, calendar spans ke liye `Period`, aur exact seconds/nanoseconds ke liye `Duration` use karo.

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

- **Tests mein `now()` call karna:** System clock aur time zone par depend karta hai; `of(...)` use karo ya fixed `Clock` inject karo.
- **0-based month confusion:** January ke liye `0` pass karne par `DateTimeException` aata hai; `java.time` `1`–`12` use karta hai.
- **Years ke paar `Period.getMonths()`:** Sirf months component (`0`–`11`) deta hai; years shamil karne ke liye `toTotalMonths()` use karo.
- **`Period` aur `Duration` mix karna:** `Period` calendar-based (days/months/years) hai; `Duration` exact time (seconds/nanos) hai.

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
`java.util.Date` aur `Calendar` ke bajay `java.time` kyun prefer karte hain?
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
