---
title: Date aur time
slug: date-time
section: java-core
description: java.time LocalDate, LocalTime, aur Period jaise immutable value types deta hai. Deterministic values ke liye of(...) use karo aur tests mein now() mat chalao.
tags: [localdate, localtime, period]
template: concept
---

## Why it matters

Agar aapne kabhi Java ki purani `java.util.Date` aur `Calendar` classes par kaam kiya hai, to aapko pata hoga ki date bugs kitne irritating hote the: months `0` se shuru hote the (`11` ka matlab December hota tha), dates ke saath chupchap time-zone chipka rehta tha, aur object mutable hone ki wajah se do threads ek hi `Date` ko kharab kar sakte the.

`java.time` (Java 8 se) in teeno problems ko jad se khatam karta hai: iske value types (`LocalDate`, `LocalTime`, `Instant`, `Period`, ...) **immutable** hain, months `1` se shuru hote hain, aur calendar date, ghadi ka time, tatha time-zoned timestamp sabke liye alag-alag clean classes hain.

## Definition

**`java.time`** dates, times, aur calendar spans ko immutable, thread-safe value classes mein model karta hai (`DateTimeFormatterBuilder` jaise helper builders mutable exception hain):
- `LocalDate` sirf year, 1-based month (`1`–`12`), aur day rakhta hai (`LocalDate.of(2026, 12, 9)` `2026-12-09` print hota hai)—bina kisi time ya time zone ke.
- `LocalTime` sirf hour, minute, aur optional second/nanosecond rakhta hai (`LocalTime.of(9, 30)` `09:30` print hota hai)—bina kisi date ya time zone ke.
- `Period` years, months, aur days mein calendar span naapta hai (`Period.between(start, end)`).

## How it works

### Immutability, 1-based months, aur deterministic clocks ko trace karna

Kyunki `LocalDate` jaise `java.time` value objects immutable hote hain, `plusDays(1)` jaise methods kabhi purane variable ko nahi badalte. Agar `term` `2026-12-09` hai aur tum `term.plusDays(1)` call karte ho, to Java ek **naya** `LocalDate` (`2026-12-10`) banakar return karta hai, jabki `term` khud `2026-12-09` hi bana rehta hai. Aur kyunki months `1` se `12` tak hote hain, `0` pass karne par turant `DateTimeException` aata hai—purane `Calendar` ki tarah chupchap pichhle saal mein nahi khisakta.

Jab bhi aapko date-dependent logic test karna ho—jaise billing cycle expire hua ya nahi—tests ya service code mein kabhi seedhe `LocalDate.now()` mat likho. `now()` live system clock aur default time zone padhta hai, jisse test aaj pass hoga aur kal fail ho jayega. Iske bajaye `LocalDate.of(...)` se fixed date do ya `java.time.Clock` inject karo (`LocalDate.now(clock)`) taaki tests mein `Clock.fixed(...)` pass kiya ja sake.

### Saalon ke paar `Period` ko trace karna

`Period` apni value teen alag fields mein rakhta hai: `years`, `months`, aur `days`, aur `getMonths()` sirf months field deta hai—total kabhi nahi. `Period.between(start, end)` har 12 months ko years field mein daal deta hai, isliye `2025-01-01` se `2026-03-01` ka result 1 year aur 2 months hai, aur `getMonths()` `2` return karega, `14` **nahi**. (Khud banaya `Period` normalize nahi hota: `Period.ofMonths(14).getMonths()` `14` hi rahega jab tak `normalized()` call na karo.) Jab bhi aapko saal milakar total months chahiye hon, to `toTotalMonths()` call karo.

### Formatting, parsing, aur `yyyy` banaam `YYYY` ka year trap

`"30-12-2024"` jaise custom text aur `LocalDate` ko aapas mein badalne ke liye **`DateTimeFormatter.ofPattern(...)`** ke saath `date.format(fmt)` aur `LocalDate.parse(text, fmt)` use karo. Purane `SimpleDateFormat` ke ulat, `DateTimeFormatter` immutable aur thread-safe hai, isliye ise `static final` constant mein share karna poori tarah safe hai.

Format pattern likhte waqt ek mashhoor production bug se bacho:
- **`yyyy` (chhota)** asli **calendar year** (`2024`) hota hai.
- **`YYYY` (bada)** **week-based year** hota hai! ISO week rules (jaise `Locale.UK`) mein Monday, 30 December 2024 wala hafta `2025` ke week 1 mein gina jaata hai (kyunki us hafte ka Thursday 2 January 2025 mein padta hai). Is wajah se `LocalDate.of(2024, 12, 30)` par `"YYYY-MM-dd"` lagane se **`2025-12-30`** print ho jaata hai—poora ek saal aage! Calendar dates ke liye hamesha chhota `yyyy` likho.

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

- `LocalDate.toString()` ISO-8601 (`yyyy-MM-dd`) deta hai, aur `getDayOfWeek()` `java.time.DayOfWeek.WEDNESDAY` return karta hai.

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

Aakhiri example mein `DateTimeFormatter` se custom date parse karein aur 30 December 2024 par `yyyy` (calendar year) banaam `YYYY` (week-based year) ka trap dekhein.

```java DateFormatTrap.java run
import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.Locale;

public class DateFormatTrap {
    public static void main(String[] args) {
        // parse and format with calendar year yyyy vs week-based year YYYY
        DateTimeFormatter ukFmt = DateTimeFormatter.ofPattern("dd-MM-yyyy", Locale.UK);
        LocalDate parsed = LocalDate.parse("30-12-2024", ukFmt);
        System.out.println(parsed);

        DateTimeFormatter safeYear = DateTimeFormatter.ofPattern("yyyy-MM-dd", Locale.UK);
        DateTimeFormatter weekYearTrap = DateTimeFormatter.ofPattern("YYYY-MM-dd", Locale.UK);
        System.out.println(parsed.format(safeYear));
        System.out.println(parsed.format(weekYearTrap));
    }
}
```

**Expected output**

```output
2024-12-30
2024-12-30
2025-12-30
```

- Monday `2024-12-30` ISO week 1 of `2025` mein aata hai, isliye bada `YYYY` galat `2025-12-30` print karta hai jabki chhota `yyyy` sahi calendar year `2024-12-30` rakhta hai.

### Khud try karo

`Period.between(LocalDate.of(2026, 1, 1), LocalDate.of(2026, 3, 1))` ke liye `getMonths()` kya return karega?

:::answer
`2`. Jan 1 se Mar 1 tak 2 calendar months aur 0 days hain, isliye `getMonths()` `2` return karta hai.
:::

## Common mistakes

- Unit tests mein seedhe `LocalDate.now()` call kar dena; yeh system clock aur time zone par depend karta hai, isliye `of(...)` use karein ya fixed `Clock` inject karein.
- Purane `Calendar` ki aadat se January ke liye `0` pass kar dena—`java.time` `1`–`12` use karta hai, isliye `0` par `DateTimeException` aata hai.
- Multi-year span par `Period.getMonths()` call karke total months expect karna; yeh sirf alag months field deta hai (`Period.between` mein poore saalon ke baad bache months), isliye saal jodne ke liye `toTotalMonths()` call karein.
- `Period` aur `Duration` ko aapas mein mix kar dena—`Period` calendar units (years, months, days) naapta hai, jabki `Duration` exact elapsed time (seconds aur nanoseconds) naapta hai.
- `DateTimeFormatter.ofPattern(...)` mein chhote `yyyy` ki jagah bada `YYYY` likh dena, jo week-based year lagakar December ke aakhiri dinon (jaise `2024-12-30`) ko `2025` bana deta hai.

## Summary

- `LocalDate.of(2026, 12, 9)` 1-based months (`12` = December) use karta hai aur `2026-12-09` print hota hai.
- `LocalTime.of(9, 30)` bina date ya time zone ke `09:30` represent karta hai.
- `java.time` value types (`LocalDate`, `Instant`, ...) aur `DateTimeFormatter` immutable wa thread-safe hain (`plusDays(1)` naya `LocalDate` deta hai); sirf `DateTimeFormatterBuilder` jaise builders mutable hain.
- Text formatting aur parsing ke liye `DateTimeFormatter` (`format` aur `LocalDate.parse`) mein hamesha calendar year `yyyy` likho, week-based `YYYY` nahi.
- Calendar gap ke liye `Period.between(start, end)` (`toTotalMonths()` saalon ke paar) aur tests mein `now()` ke bajay `of(...)` ya injected `Clock` use karo.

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
`java.time` value types immutable aur thread-safe hain, 1-based months (`1`–`12`) use karti hain, aur calendar dates (`LocalDate`), clock times (`LocalTime`), instants (`Instant`), aur zoned times (`ZonedDateTime`) ko cleanly alag rakhti hain.
:::

:::qa
`Period.getMonths()` mein kya gotcha hai?
---
`Period` years, months, aur days alag store karta hai, isliye `getMonths()` sirf months field deta hai, total months nahi. `Period.between` poore saal years field mein daal deta hai, isliye 1-year-2-month span par `getMonths()` `2` dega; `14` paane ke liye `toTotalMonths()` use karo.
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

:::qa
December ke aakhir mein `DateTimeFormatter` ke saath `YYYY-MM-dd` galat saal kyun print kar deta hai?
---
Bada `YYYY` week-based year dikhata hai, calendar year (`yyyy`) nahi. Jab December ke aakhiri din (jaise ISO rules mein Monday `2024-12-30`) agle saal ke week 1 mein padte hain, tab `YYYY-MM-dd` saal ko `2025` print kar deta hai. Calendar dates ke liye hamesha chhota `yyyy` use karein.
:::

### Interview me ye bolo:

- "`java.time` ke value types (`LocalDate`, `Instant`, `ZonedDateTime`) immutable aur thread-safe hain—`plusDays` naya object return karta hai; `DateTimeFormatterBuilder` jaise builders mutable hote hain."
- "`DateTimeFormatter` mein hamesha chhota `yyyy` (calendar year) likho; bada `YYYY` week-year hota hai jo December end mein agla saal dikha deta hai."
- "Backend aur database mein timestamps `Instant` (UTC) mein save karo aur user ke timezone mein sirf display ke waqt badlo."
