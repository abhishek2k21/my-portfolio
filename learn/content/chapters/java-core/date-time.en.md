---
title: Date and Time
slug: date-time
section: java-core
description: java.time provides immutable LocalDate, LocalTime, and Period types. Use of(...) for deterministic values and never rely on now() in tests.
tags: [localdate, localtime, period]
template: concept
---

## Why it matters

If you ever worked with Java's old `java.util.Date` and `Calendar`, you already know why developers dreaded date bugs: months were 0-indexed so `11` meant December, dates silently carried hidden time-zone offsets, and calling a setter mutated the object in place—so two threads sharing one `Date` could corrupt each other's timestamps.

`java.time` (introduced in Java 8) fixes all three problems from first principles: every type is **immutable**, months start at `1`, and calendar dates, wall-clock times, and time-zoned instants each get their own dedicated class.

## Definition

**`java.time`** models dates, times, and calendar spans with immutable, thread-safe classes:
- `LocalDate` holds a year, 1-based month (`1`–`12`), and day (`LocalDate.of(2026, 12, 9)` prints `2026-12-09`) with no time or time zone.
- `LocalTime` holds an hour, minute, and optional second/nanosecond (`LocalTime.of(9, 30)` prints `09:30`) with no date or time zone.
- `Period` models a calendar span in years, months, and days (`Period.between(start, end)`).

## How it works

### Tracing immutability, 1-based months, and deterministic clocks

Because every `java.time` object is immutable, methods like `plusDays(1)` never modify the original variable. If `term` is `2026-12-09` and you call `term.plusDays(1)`, Java allocates and returns a **brand-new** `LocalDate` (`2026-12-10`), while `term` itself stays `2026-12-09`. And because months are 1-based (`1` for January through `12` for December), passing `0` fails fast with `DateTimeException` instead of silently shifting into the previous year.

When you need to test date-sensitive logic—like checking whether a billing cycle expired—never call `LocalDate.now()` directly inside your test or service logic. `now()` reads the live system clock and default time zone, which makes tests pass today and fail tomorrow. Instead, pass fixed values with `LocalDate.of(...)` or inject a `java.time.Clock` (`LocalDate.now(clock)`) so tests can supply `Clock.fixed(...)`.

### Tracing `Period` across year boundaries

Watch how `Period.between(start, end)` stores its result: it splits the calendar gap into separate `years`, `months`, and `days` fields. Between `2025-01-01` and `2026-03-01`, the gap is 1 year and 2 months—so `getMonths()` returns `2`, **not** `14`. Whenever you want the total number of months including years, call `toTotalMonths()`.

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

- `LocalDate.toString()` outputs ISO-8601 (`YYYY-MM-DD`), and `getDayOfWeek()` returns `java.time.DayOfWeek.WEDNESDAY`.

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

### Try it yourself

For `Period.between(LocalDate.of(2026, 1, 1), LocalDate.of(2026, 3, 1))`, what does `getMonths()` return?

:::answer
`2`. Jan 1 to Mar 1 is 2 calendar months and 0 days, so `getMonths()` returns `2`.
:::

## Common mistakes

- Calling `LocalDate.now()` directly inside unit tests; it depends on the system clock and time zone, so use `of(...)` or inject a fixed `Clock`.
- Passing `0` for January out of old `Calendar` habit—`java.time` uses `1`–`12`, so `0` throws `DateTimeException`.
- Calling `Period.getMonths()` across a multi-year span and expecting total months; `getMonths()` only returns the `0`–`11` months component, so call `toTotalMonths()` when years count.
- Mixing up `Period` and `Duration`—`Period` measures calendar units (years, months, days), while `Duration` measures exact elapsed time (seconds and nanoseconds).

## Summary

- `LocalDate.of(2026, 12, 9)` uses 1-based months (`12` = December) and formats as `2026-12-09`.
- `LocalTime.of(9, 30)` represents `09:30` with no date or time zone.
- All `java.time` classes are immutable (`plusDays(1)` returns a new `LocalDate` without altering the original).
- `Period.between(start, end)` measures calendar years, months, and days (use `toTotalMonths()` across years).
- Use `of(...)` or an injected `Clock` in tests instead of calling `now()` directly.

Next, `Generics` introduces type parameters (`<T>`) so classes and methods enforce element types at compile time.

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
`java.time` classes are immutable, thread-safe, use 1-based months (`1`–`12`), and clearly separate calendar dates (`LocalDate`), clock times (`LocalTime`), instants (`Instant`), and zoned times (`ZonedDateTime`).
:::

:::qa
What is the gotcha with `Period.getMonths()`?
---
`Period` stores years, months, and days separately, so `getMonths()` only returns the months field (`0`–`11`). Across a 1-year-2-month span, `getMonths()` returns `2`; use `toTotalMonths()` to get `14`.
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
