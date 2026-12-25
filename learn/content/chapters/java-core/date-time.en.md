---
title: Date and Time
slug: date-time
section: java-core
description: java.time provides immutable LocalDate, LocalTime, and Period types. Use of(...) for deterministic values and never rely on now() in tests.
tags: [localdate, localtime, period]
template: concept
---

## Why it matters

Legacy `java.util.Date` and `Calendar` mixed dates with time zones, used 0-based months (`11` = December), and were mutable—causing subtle off-by-one and thread-safety bugs. `java.time` separates calendar dates, wall-clock times, and durations into clean, immutable types.

Where you'll see this in a real job: billing cycles (`Period`), SLA deadlines, audit timestamps (`Instant`/`ZonedDateTime`), and deterministic unit tests using fixed dates (`of(...)`) or an injected `Clock`.

## Definition

**`java.time`** models date and time with immutable, type-safe classes:
- **`LocalDate`:** Year, month (`1`–`12`), and day (`LocalDate.of(2026, 12, 9)` -> `2026-12-09`) with no time or time zone.
- **`LocalTime`:** Hour and minute/second (`LocalTime.of(9, 30)` -> `09:30`) with no date or time zone.
- **`Period`:** Calendar span in years, months, and days (`Period.between(start, end)`).

## How it works

### 1. Fixed Values, 1-Based Months, and Immutability

- **1-based months:** December is `12` (passing `0` throws `DateTimeException`), eliminating `Calendar`'s `0`–`11` off-by-one bug.
- **Immutability:** `term.plusDays(1)` returns a **new** `LocalDate` (`2026-12-10`); `term` remains `2026-12-09`.
- **Deterministic tests:** Never call `LocalDate.now()` directly in tests or deterministic code—use `LocalDate.of(...)` or inject a `java.time.Clock` via `LocalDate.now(clock)`.

### 2. `Period` vs `Duration` (and `toTotalMonths()`)

`Period.between(start, end)` stores years, months, and days separately. From `2025-01-01` to `2026-03-01` (1 year, 2 months), `getMonths()` returns `2`, not `14`—call `toTotalMonths()` when you need years included.

### 3. `LocalDate` vs `LocalTime` vs `Period`

| | `LocalDate` | `LocalTime` | `Period` |
| --- | --- | --- | --- |
| What it is | Calendar date (no zone) | Time of day (no date) | Calendar gap (Y/M/D) |
| Syntax | `LocalDate.of(2026, 12, 9)` | `LocalTime.of(9, 30)` | `Period.between(start, end)` |
| When to use | Birthdays, billing dates, terms | Store hours, daily cutoffs | Months/years between dates |
| Common pitfall | Using 0-based months | Calling `now()` in tests | Using `getMonths()` across years |

Which one should you pick? Use `LocalDate` for dates, `LocalTime` for clock times, `ZonedDateTime`/`Instant` for time-zoned timestamps, `Period` for calendar spans, and `Duration` for exact seconds/nanoseconds.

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

- **Calling `now()` in tests:** Depends on the system clock and time zone; use `of(...)` or inject a fixed `Clock`.
- **0-based month confusion:** Passing `0` for January throws `DateTimeException`; `java.time` uses `1`–`12`.
- **`Period.getMonths()` across years:** Returns only the months component (`0`–`11`); use `toTotalMonths()` to include years.
- **Confusing `Period` and `Duration`:** `Period` is calendar-based (days/months/years); `Duration` is exact time (seconds/nanos).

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
