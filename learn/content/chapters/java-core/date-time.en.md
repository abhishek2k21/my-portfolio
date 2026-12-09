---
title: Date and time
slug: date-time
section: java-core
description: LocalDate and LocalTime are calendar values you build with of. Period.between counts months. A test never calls now.
tags: [localdate, localtime, period]
template: concept
---

## Why it matters

`java.util.Date` mixed a calendar day with a millisecond instant and a time zone, and most of its methods are deprecated. `java.time` splits the ideas. A term date is a `LocalDate`. A mess opening is a `LocalTime`. The gap between two dates is a `Period`. Interviewers want `of`, not `now`, in a test. Where you'll see this in a real job: the attendance date is 9 December 2026, and the lab opens at 09:30, on every machine, with the same printed lines.

## Definition

`LocalDate` is a year, a month, and a day, with no clock and no zone. `LocalTime` is an hour and a minute, with no date. `Period` is a length in years, months, and days. You build them with `of` or `between`. You do not read the computer's clock inside a sample that must print the same text every run.

Think of a printed timetable on the hostel notice board. The date and the opening time are written on the paper. They do not change because the reader looked at a watch. `LocalDate.now()` would be the watch. This chapter does not call it.

Tiny example: `LocalDate.of(2026, 12, 9)` prints `2026-12-09`. Its day of week is `WEDNESDAY`.

## How it works

### A fixed day

`LocalDate.of(2026, 12, 9)` is 9 December 2026. The month is 12, not 11. `java.time` months are 1 to 12. The old `Calendar` months were 0 to 11, and that off-by-one is a reason to leave `Calendar` alone. `toString` on a `LocalDate` is ISO-8601: year, month, day, with dashes. That string is stable. You can print it.

`getDayOfWeek()` returns an enum from `java.time.DayOfWeek`. Printing it prints `WEDNESDAY`. That enum is the platform's, not the `Day` enum you wrote in the enums chapter. Both are enums. The names are different types. Do not pass your `Day.TUE` where a `DayOfWeek` is required.

`LocalTime.of(9, 30)` is half past nine. `toString` is `09:30`. There is no date attached. Adding a date would be `LocalDateTime`, which this sample does not need. A zone, such as Asia/Kolkata, would be `ZonedDateTime`. A test that must not depend on the server's zone stays on `LocalDate` and `LocalTime`.

### A gap

`Period.between(start, end)` counts the calendar gap from the start date to the end date. From 1 January 2026 to 1 March 2026, `getMonths()` is 2. The days field is 0, because both dates are the first of the month. `getMonths()` is not the total months if years are involved. From 1 January 2025 to 1 March 2026 the period is 1 year and 2 months, and `getMonths()` is still 2. `toTotalMonths()` is the number you want when years should count. This sample stays inside one year, so `getMonths()` is 2 and that is the whole gap.

`Period` does not mean a stopwatch. A stopwatch is a `Duration` of seconds and nanos. Two hours in the lab is a `Duration`. Two months of term is a `Period`. Mixing them is a type error, which is the point of having two types.

Do not call `LocalDate.now()`, `LocalTime.now()`, or `Instant.now()` in a program this site runs. The output would change every day, and the build compares exact text. Build the value with `of`. In production, `now(clock)` with a clock you can set in a test is the grown-up version of the same idea. This chapter only shows `of`.

| | LocalDate | LocalTime | Period |
| --- | --- | --- | --- |
| What it is | A calendar day | A time of day | A calendar gap |
| Syntax | `LocalDate.of(2026, 12, 9)` | `LocalTime.of(9, 30)` | `Period.between(start, end)` |
| When to use | Attendance, a term date | Mess opening, a lab slot | Months between two dates |
| Performance or memory | A small immutable value | A small immutable value | Years, months, and days stored apart |
| Common pitfall | Month 0, as in old Calendar | Calling now() in a test | getMonths() ignoring the years |

Which one should you pick? A day on a calendar is `LocalDate`. A clock time with no day is `LocalTime`. A count of months is `Period.between`. Leave `Date` and `Calendar` for code you are reading, not code you are writing.

These classes are immutable. `plusDays` returns a new date. It does not change the old one. The sample does not need `plusDays`. The date you built stays 9 December.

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

`of` takes the year, then the month, then the day. December is 12. The printed date is ISO text. 9 December 2026 is a Wednesday, and the enum's `toString` is the uppercase name. `LocalTime.of(9, 30)` pads the hour. January to March is two months, and both days are the first, so the day part of the period is zero and `getMonths()` is 2.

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
