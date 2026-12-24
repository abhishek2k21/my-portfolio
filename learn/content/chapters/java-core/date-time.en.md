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

One date, its weekday, one time, and a two-month gap. Guess four lines.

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

`of` takes the year, then the month, then the day. December is 12. The printed date is ISO text. 9 December 2026 is a Wednesday. The enum's `toString` is the uppercase name. `LocalTime.of(9, 30)` pads the hour. January to March is two months. Both days are the first. So the day part of the period is zero. `getMonths()` is 2.

`plusDays` returns a new date. The old value stays.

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

Adding one day produces 10 December, on a new object. `term` is still 9 December. `LocalDate` is immutable. `now()` is not in this program either.

Try it yourself. `LocalDate.of(2026, 1, 1)` to `LocalDate.of(2026, 3, 1)`. What does `getMonths()` return?

:::answer
2. The start is included as the beginning and the end is the first of March, two months later. The day fields match, so the period is two months and zero days. getMonths() returns that month field, which is 2. It is not a count of days.
:::

## Common mistakes

- Calling `LocalDate.now()` in a sample and expecting yesterday's output tomorrow.
- Treating month 1 as February, which was the old `Calendar` rule.
- Using `getMonths()` across a year boundary and forgetting the year field.
- Storing a time zone inside `LocalDate`. It has none.
- Using `java.util.Date` for a new attendance field.
- Printing a `Duration` where the question asked for calendar months.

## Summary

- **LocalDate.** `of(2026, 12, 9)` is 9 December. The print is `2026-12-09`.
- **Weekday.** `getDayOfWeek()` prints `WEDNESDAY` for that date.
- **LocalTime.** `of(9, 30)` prints `09:30`. No date is attached.
- **Period.** January to March is 2 months. `getMonths()` reads that field.
- **Clock.** A test builds the value. It does not call `now()`.

Next, those dates can sit in a file. `Path` and `Files` read and write the text.

## Practice

1. What does `LocalDate.of(2026, 12, 9)` print, and what does `getDayOfWeek()` print?

:::answer
2026-12-09, then WEDNESDAY. of takes year, month, day, and month 12 is December. toString is the ISO form with dashes. The weekday enum prints its uppercase name. The month is not zero-based. Month 1 would be January, not February.
:::

2. `Period.between` from 1 January 2026 to 1 March 2026. What is `getMonths()`, and why is a test forbidden from calling `now()`?

:::answer
getMonths() is 2. The dates are two months apart and the day of month matches, so the period's month field is 2. now() reads the machine clock, so the printed date would change every day and the expected output would not match. Build the date with of.
:::

## Interview Q&A

:::qa
Why not java.util.Date for a new field?
---
Date is an instant in milliseconds, and its calendar methods are deprecated and confusing. A term date does not need a time zone or a time of day. LocalDate stores year, month, and day. LocalTime stores the clock time. Period stores a calendar gap. The types stop you from adding a time zone by accident. New attendance code uses java.time.
:::

:::qa
Why is month 12 December here, when Calendar used 11?
---
java.time months are 1 through 12, the same numbers people write on a form. Calendar.DECEMBER was 11 because that API counted from zero. LocalDate.of(2026, 12, 9) is 9 December 2026, and the printed form is 2026-12-09. Passing 0 throws a DateTimeException. The off-by-one is the bug you leave behind when you stop using Calendar.
:::

:::qa
What does getMonths miss?
---
A Period stores years, months, and days separately. getMonths() is only the months field. From 1 January 2025 to 1 March 2026 the years field is 1 and the months field is 2, so getMonths() is still 2. toTotalMonths() folds the years in. This sample stays inside 2026, from January to March, so the months field is the whole answer and it is 2.
:::

:::qa
Why is now() banned in the sample?
---
The build compares exact output. LocalDate.now() depends on the day the program runs, and on the zone of the machine. Tomorrow the line would differ and the chapter would fail. of(2026, 12, 9) is the same value in every run. Production code that needs the real day should take a Clock so a test can pass a fixed clock. This chapter only shows the fixed value.
:::

:::qa
What is the difference between Period and Duration?
---
Period is calendar fields: years, months, and days. Duration is a length of seconds and nanoseconds. Two months of term is a Period, and getMonths() is 2 for January to March. Two hours of lab is a Duration. You cannot add them as if they were the same unit, because a month does not have a fixed number of seconds. Pick the type that matches the question.
:::
