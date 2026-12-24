---
title: Date and time
slug: date-time
section: java-core
description: LocalDate and LocalTime are calendar values you build with of, and Period.between counts the months between two dates.
tags: [localdate, localtime, period]
template: concept
---

## Why it matters

The older `java.util.Date` mixed a calendar day with a millisecond instant and a time zone, and most of its methods are now deprecated. The `java.time` package separates those ideas cleanly: a term date is a `LocalDate`, a lab opening time is a `LocalTime`, and the gap between two dates is a `Period`. Interviewers look for `of(...)` in deterministic tests rather than `now()`. Where you'll see this in a real job: an attendance date of 9 December 2026 and a lab opening at 09:30 that produce the exact same output on every machine.

## Definition

`LocalDate` represents a year, month, and day with no clock time and no time zone. `LocalTime` represents an hour and minute with no date, while `Period` represents a calendar length in years, months, and days. You construct fixed values using `of` or `between`, avoiding the system clock whenever a sample or test must print the exact same text every run. Together, these are the core `java.time` types.

Tiny example: `LocalDate.of(2026, 12, 9)` prints `2026-12-09`, and its day of week is `WEDNESDAY`.

## How it works

### A fixed day

`LocalDate.of(2026, 12, 9)` represents 9 December 2026, where December is `12` rather than `11`. Unlike the old `Calendar` class that numbered months from `0` to `11`, `java.time` uses `1` to `12`, eliminating one of the most common off-by-one bugs. Calling `toString()` on a `LocalDate` outputs the stable ISO-8601 format (`YYYY-MM-DD`), which is safe to print directly.

`getDayOfWeek()` returns an enum constant from `java.time.DayOfWeek`, printing `WEDNESDAY` here. Note that this is Java's built-in enum, not the custom `Day` enum from the enums chapter—both are enums, but they are completely different types, so you cannot pass `Day.TUE` where a `DayOfWeek` is expected.

`LocalTime.of(9, 30)` represents 9:30 AM and formats as `09:30` with no date attached. If you needed both a date and time together, you would use `LocalDateTime`, and if you needed a time zone like `Asia/Kolkata`, you would use `ZonedDateTime`. Keeping tests on `LocalDate` and `LocalTime` ensures they never depend on the server's local time zone.

### A gap

`Period.between(start, end)` measures the calendar gap from the start date to the end date. Between 1 January 2026 and 1 March 2026, `getMonths()` returns `2` and the days field is `0` because both dates fall on the first of the month. Be careful when years are involved: from 1 January 2025 to 1 March 2026, the period is 1 year and 2 months, so `getMonths()` still returns `2`—you must call `toTotalMonths()` if you want years included. Since our example stays inside the same year, `getMonths()` gives the complete gap.

A `Period` is not a stopwatch; a stopwatch measurement in seconds and nanoseconds is a `Duration`. Two hours in a lab is a `Duration`, whereas two months of a term is a `Period`, and Java keeps them as separate types so you cannot mix them by accident.

Never call `LocalDate.now()`, `LocalTime.now()`, or `Instant.now()` inside a program whose exact output is checked, because the output would change every day. Build values with `of` in samples and tests; in production code, inject a `Clock` via `now(clock)` so tests can pass a fixed clock while production uses the real one.

| | LocalDate | LocalTime | Period |
| --- | --- | --- | --- |
| What it is | A calendar day | A time of day | A calendar gap |
| Syntax | `LocalDate.of(2026, 12, 9)` | `LocalTime.of(9, 30)` | `Period.between(start, end)` |
| When to use | Attendance, a term date | Mess opening, a lab slot | Months between two dates |
| Performance or memory | A small immutable value | A small immutable value | Years, months, and days stored apart |
| Common pitfall | Month 0, as in old Calendar | Calling now() in a test | getMonths() ignoring the years |

Pick `LocalDate` for a calendar day, `LocalTime` for a clock time with no date, and `Period.between` for a calendar span of months or years. Leave `Date` and `Calendar` for legacy code you are reading, not new code you are writing.

All of these `java.time` classes are immutable, meaning `plusDays` returns a brand-new `LocalDate` without modifying the original `term` object, which stays 9 December.

## Example

A fixed date, its day of the week, a time, and a two-month gap. Predict the four lines printed.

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

`LocalDate.of(2026, 12, 9)` takes year, month (`12` for December), and day, and prints in ISO-8601 format (`2026-12-09`). `getDayOfWeek()` returns `DayOfWeek.WEDNESDAY`, whose `toString()` prints `WEDNESDAY`. `LocalTime.of(9, 30)` pads the hour to `09:30`, and `Period.between` from January 1 to March 1 yields `2` months and `0` days, so `gap.getMonths()` returns `2`.

In the next example, `plusDays(1)` returns a brand-new `LocalDate` while leaving `term` unchanged.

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

Adding one day produces `2026-12-10` as a new `LocalDate` object, while `term` stays `2026-12-09` because `java.time` types are immutable.

Try it yourself. For `Period.between(LocalDate.of(2026, 1, 1), LocalDate.of(2026, 3, 1))`, what does `getMonths()` return?

:::answer
It returns `2`. From January 1 to March 1 is exactly two months and zero days, so `getMonths()` returns the `months` component (`2`)—it is a calendar month count, not a number of days.
:::

## Common mistakes

- Calling `LocalDate.now()` in a test or sample and expecting the output to stay identical every day.
- Treating month `1` as February (the old `Calendar` zero-based convention) instead of January.
- Using `getMonths()` across a multi-year span and forgetting that years are stored separately (use `toTotalMonths()` when years matter).
- Expecting `LocalDate` to carry a time zone—use `ZonedDateTime` when a zone is required.
- Using legacy `java.util.Date` for new calendar fields instead of `java.time`.
- Confusing `Period` (calendar years, months, days) with `Duration` (seconds and nanoseconds).

## Summary

- **`LocalDate`:** `LocalDate.of(2026, 12, 9)` represents 9 December 2026 and prints as `2026-12-09`.
- **Day of week:** `getDayOfWeek()` returns a `DayOfWeek` enum such as `WEDNESDAY`.
- **`LocalTime`:** `LocalTime.of(9, 30)` represents 09:30 AM with no date or time zone.
- **`Period`:** `Period.between(start, end)` measures calendar years, months, and days (`2` months from January 1 to March 1).
- **Deterministic tests:** Construct fixed values with `of(...)` or inject a `Clock` instead of calling `now()` directly.

Next, you will learn Generics (`<T>`), which lets classes and collections enforce element types at compile time.

## Practice

1. What do `LocalDate.of(2026, 12, 9)` and `getDayOfWeek()` print?

:::answer
They print `2026-12-09` and `WEDNESDAY`. `LocalDate.of` takes `(year, month, day)` with 1-based months (`12` is December), formats as ISO-8601 `YYYY-MM-DD`, and `getDayOfWeek()` returns the `DayOfWeek` enum constant `WEDNESDAY`.
:::

2. For `Period.between(LocalDate.of(2026, 1, 1), LocalDate.of(2026, 3, 1))`, what is `getMonths()`, and why shouldn't tests call `now()` directly?

:::answer
`getMonths()` returns `2` because both dates are on the first of the month, two months apart. Tests shouldn't call `now()` directly because `now()` depends on the system clock and time zone, so the output changes every day; use `of(...)` or a fixed `Clock` instead.
:::

## Interview Q&A

:::qa
Why avoid `java.util.Date` in new code?
---
`java.util.Date` represents an instant in milliseconds rather than a clean calendar date, and most of its calendar methods are deprecated and error-prone. `java.time` separates concerns cleanly into `LocalDate`, `LocalTime`, `Period`, and `Duration`, making types explicit and immutable.
:::

:::qa
Why is December `12` in `LocalDate` when `Calendar` used `11`?
---
`java.time` numbers months `1` through `12`, matching standard human calendars, whereas the legacy `Calendar` API used `0` through `11` (`Calendar.DECEMBER == 11`). Passing `0` to `LocalDate.of` throws `DateTimeException`, eliminating classic off-by-one bugs.
:::

:::qa
What can `Period.getMonths()` miss across year boundaries?
---
`Period` stores years, months, and days in separate fields. From 1 January 2025 to 1 March 2026, the period is 1 year and 2 months, so `getMonths()` still returns `2`—not `14`. Call `toTotalMonths()` whenever you need the total months including years.
:::

:::qa
Why avoid `now()` in tests and deterministic examples?
---
`LocalDate.now()` reads the machine's current clock and time zone, so any test asserting exact output will break the next day or in another region. Construct fixed values with `of(...)` in examples, and inject a `Clock` via `LocalDate.now(clock)` in production code so tests can supply a fixed clock.
:::

:::qa
What is the difference between `Period` and `Duration`?
---
`Period` represents calendar-based amounts (years, months, days), while `Duration` represents exact time-based amounts (seconds and nanoseconds). Two months of a term is a `Period`, whereas two hours in a lab is a `Duration`; Java keeps them separate because months do not have a fixed number of seconds.
:::
