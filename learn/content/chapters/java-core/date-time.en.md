---
title: Date and Time
slug: date-time
section: java-core
description: java.time provides immutable value types such as LocalDate, LocalTime, and Period. Use of(...) for deterministic values and never rely on now() in tests.
tags: [localdate, localtime, period]
template: concept
---

## Why it matters

If you ever worked with Java's old `java.util.Date` and `Calendar`, you already know why developers dreaded date bugs: months were 0-indexed so `11` meant December, dates silently carried hidden time-zone offsets, and calling a setter mutated the object in place—so two threads sharing one `Date` could corrupt each other's timestamps.

`java.time` (introduced in Java 8) fixes all three problems from first principles: its value types (`LocalDate`, `LocalTime`, `Instant`, `Period`, ...) are **immutable**, months start at `1`, and calendar dates, wall-clock times, and time-zoned instants each get their own dedicated class.

## Definition

**`java.time`** models dates, times, and calendar spans with immutable, thread-safe value classes (helper builders such as `DateTimeFormatterBuilder` are the mutable exception):
- `LocalDate` holds a year, 1-based month (`1`–`12`), and day (`LocalDate.of(2026, 12, 9)` prints `2026-12-09`) with no time or time zone.
- `LocalTime` holds an hour, minute, and optional second/nanosecond (`LocalTime.of(9, 30)` prints `09:30`) with no date or time zone.
- `Period` models a calendar span in years, months, and days (`Period.between(start, end)`).

## How it works

### Tracing immutability, 1-based months, and deterministic clocks

Because `java.time` value objects like `LocalDate` are immutable, methods like `plusDays(1)` never modify the original variable. If `term` is `2026-12-09` and you call `term.plusDays(1)`, Java allocates and returns a **brand-new** `LocalDate` (`2026-12-10`), while `term` itself stays `2026-12-09`. And because months are 1-based (`1` for January through `12` for December), passing `0` fails fast with `DateTimeException` instead of silently shifting into the previous year.

When you need to test date-sensitive logic—like checking whether a billing cycle expired—never call `LocalDate.now()` directly inside your test or service logic. `now()` reads the live system clock and default time zone, which makes tests pass today and fail tomorrow. Instead, pass fixed values with `LocalDate.of(...)` or inject a `java.time.Clock` (`LocalDate.now(clock)`) so tests can supply `Clock.fixed(...)`.

### Tracing `Period` across year boundaries

Watch how a `Period` stores its value: it keeps separate `years`, `months`, and `days` fields, and `getMonths()` returns only the months field—never a total. `Period.between(start, end)` rolls every 12 months into the years field, so between `2025-01-01` and `2026-03-01` the result is 1 year and 2 months, and `getMonths()` returns `2`, **not** `14`. (A `Period` you build yourself is not normalized: `Period.ofMonths(14).getMonths()` is `14` until you call `normalized()`.) Whenever you want the total number of months including years, call `toTotalMonths()`.

### Formatting, parsing, and the `yyyy` vs. `YYYY` year trap

To convert between custom strings (like `"30-12-2024"`) and `LocalDate`, use **`DateTimeFormatter.ofPattern(...)`** with `date.format(fmt)` and `LocalDate.parse(text, fmt)`. Unlike legacy `SimpleDateFormat`, `DateTimeFormatter` is immutable and thread-safe, so you can safely share it in a `static final` constant.

Watch out for one notorious pattern bug when writing format strings:
- **`yyyy` (lowercase)** means the normal **calendar year** (`2024`).
- **`YYYY` (uppercase)** means the **week-based year**! Under ISO week rules (such as `Locale.UK`), the week containing Thursday January 2, 2025 belongs to week 1 of `2025`—which starts on Monday, December 30, 2024. Formatting `LocalDate.of(2024, 12, 30)` with `"YYYY-MM-dd"` silently prints **`2025-12-30`**, a full year off! Always use lowercase `yyyy` for calendar dates.

### Choosing the right `java.time` type

| | `LocalDate` | `LocalTime` | `Period` |
| --- | --- | --- | --- |
| What it is | Calendar date (no zone) | Time of day (no date) | Calendar gap (Y/M/D) |
| Syntax | `LocalDate.of(2026, 12, 9)` | `LocalTime.of(9, 30)` | `Period.between(start, end)` |
| When to use | Birthdays, billing dates, terms | Store hours, daily cutoffs | Months/years between dates |
| Common pitfall | Using 0-based months | Calling `now()` in tests | Using `getMonths()` across years |

When time zones matter (such as scheduling a meeting across continents or logging server events), pair these with `ZonedDateTime` (wall-clock time plus a `ZoneId` like `Asia/Kolkata`) or `Instant` (an exact UTC timestamp on the machine timeline), and reach for `Duration` instead of `Period` when you need exact seconds or nanoseconds.

## Example

First, `TermDay` creates a fixed `LocalDate`, checks `getDayOfWeek()`, formats a `LocalTime`, and measures a `Period`.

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

- `LocalDate.toString()` outputs ISO-8601 (`yyyy-MM-dd`), and `getDayOfWeek()` returns `java.time.DayOfWeek.WEDNESDAY`.

Next, `plusDays(1)` returns a new `LocalDate` without mutating `term`.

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

- All `java.time` value types are immutable and thread-safe.

Finally, parse a custom date with `DateTimeFormatter` and see the `yyyy` (calendar year) vs. `YYYY` (week-based year) trap in action on December 30, 2024.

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

- Because Monday `2024-12-30` sits in ISO week 1 of `2025`, uppercase `YYYY` jumps to `2025-12-30` while lowercase `yyyy` keeps the true calendar date `2024-12-30`.

### Try it yourself

For `Period.between(LocalDate.of(2026, 1, 1), LocalDate.of(2026, 3, 1))`, what does `getMonths()` return?

:::answer
`2`. Jan 1 to Mar 1 is 2 calendar months and 0 days, so `getMonths()` returns `2`.
:::

## Common mistakes

- Calling `LocalDate.now()` directly inside unit tests; it depends on the system clock and time zone, so use `of(...)` or inject a fixed `Clock`.
- Passing `0` for January out of old `Calendar` habit—`java.time` uses `1`–`12`, so `0` throws `DateTimeException`.
- Calling `Period.getMonths()` across a multi-year span and expecting total months; `getMonths()` returns only the separate months field (for `Period.between`, the leftover months after whole years), so call `toTotalMonths()` when years count.
- Mixing up `Period` and `Duration`—`Period` measures calendar units (years, months, days), while `Duration` measures exact elapsed time (seconds and nanoseconds).
- Using uppercase `YYYY` instead of lowercase `yyyy` in `DateTimeFormatter.ofPattern(...)`, which formats the week-based year and shifts late-December dates like `2024-12-30` into `2025`.

## Summary

- `LocalDate.of(2026, 12, 9)` uses 1-based months (`12` = December) and formats as `2026-12-09`.
- `LocalTime.of(9, 30)` represents `09:30` with no date or time zone.
- `java.time` value types (`LocalDate`, `Instant`, ...) and `DateTimeFormatter` are immutable and thread-safe (`plusDays(1)` returns a new `LocalDate`); only builders like `DateTimeFormatterBuilder` are mutable.
- Use `DateTimeFormatter` with `format` and `LocalDate.parse`, and always write lowercase `yyyy` (calendar year) rather than uppercase `YYYY` (week-based year).
- Measure calendar spans with `Period.between(start, end)` (`toTotalMonths()` across years), and use `of(...)` or an injected `Clock` in tests instead of `now()`.

## Practice

1. What do `LocalDate.of(2026, 12, 9)` and `getDayOfWeek()` print?

:::answer
`2026-12-09` and `WEDNESDAY`. `LocalDate.of` takes `(year, month, day)` with 1-based months, and `getDayOfWeek()` returns `DayOfWeek.WEDNESDAY`.
:::

2. For `Period.between(LocalDate.of(2026, 1, 1), LocalDate.of(2026, 3, 1))`, what is `getMonths()`, and why shouldn't tests call `now()`?

:::answer
`2`. Tests shouldn't call `now()` because it reads the live system clock, making test output change daily; use `of(...)` or a fixed `Clock`.
:::

## Interview Q&A

:::qa
Why prefer `java.time` over `java.util.Date` and `Calendar`?
---
`java.time` value types are immutable, thread-safe, use 1-based months (`1`–`12`), and clearly separate calendar dates (`LocalDate`), clock times (`LocalTime`), instants (`Instant`), and zoned times (`ZonedDateTime`).
:::

:::qa
What is the gotcha with `Period.getMonths()`?
---
`Period` stores years, months, and days separately, so `getMonths()` returns only the months field, not total months. `Period.between` rolls whole years into the years field, so across a 1-year-2-month span `getMonths()` returns `2`; use `toTotalMonths()` to get `14`.
:::

:::qa
What is the difference between `Period` and `Duration`?
---
`Period` models calendar-based amounts (years, months, days), while `Duration` models exact time-based amounts (seconds and nanoseconds).
:::

:::qa
How do you test code that depends on the current date?
---
Inject a `java.time.Clock` and call `LocalDate.now(clock)` in production, then pass `Clock.fixed(...)` in unit tests for deterministic results.
:::

:::qa
Why does `DateTimeFormatter` with `YYYY-MM-dd` print the wrong year at the end of December?
---
Uppercase `YYYY` represents the week-based year, not the calendar year (`yyyy`). When late December days (like Monday `2024-12-30` under ISO week rules) belong to week 1 of the next year, `YYYY-MM-dd` formats the year as `2025`, jumping ahead by a full year. Always use lowercase `yyyy` for calendar dates.
:::

### Say this in the interview:

- "`java.time` types (`LocalDate`, `LocalTime`, `Instant`, `ZonedDateTime`) are immutable and thread-safe, so `plusDays(1)` returns a new instance."
- "`DateTimeFormatter` is thread-safe (unlike legacy `SimpleDateFormat`); always use lowercase `yyyy` for calendar year because uppercase `YYYY` is week-based year and can jump by a year around late December."
- "Store server timestamps in UTC as `Instant` and convert to `ZonedDateTime` only at the presentation boundary."
