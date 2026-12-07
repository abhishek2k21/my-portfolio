---
title: Optional and Date-Time
slug: optional-datetime
section: java-core
description: Optional instead of null, and java.time dates that do not call now().
tags: [optional, date-time]
---

## Why it matters

A station code such as `BLR` means the city Bengaluru. A code such as `XXX` does not name any city. The old habit is to return `null`. If a later line calls a method on that `null`, the program throws `NullPointerException`. `Optional` makes the missing value part of the type. The box holds a value, or the box is empty. Both states are visible in the method's return type, so the caller does not have to remember a secret rule that lives only in a comment.

The second half of this chapter is about dates. Suppose study starts on 5 December 2026 and the exam is on 5 January 2027. The gap is one calendar month, with no extra day. `java.time` computes that gap directly. Do not pick up the old `java.util.Date` for this job. That class is mutable, and its month numbers started at 0, so December was 11. In `LocalDate`, December is 12.

This chapter never calls `now()`. Today's date changes every day, so a lesson's expected output would become false tomorrow. Both dates are fixed with `of`. The Optional program prints two lines: `Bengaluru` and `unknown`. The date program prints three lines: `1`, `0`, and `2026-12-05`. Read the code first, then run it and match those lines.

## Definition

Optional<T> is a box that either holds a value or is empty. It makes a missing value visible in the type. get without a check throws if the box is empty. orElse supplies a fallback. LocalDate is a calendar date with no time and no zone. plusDays returns a new date. The old java.util.Date is not this API.

## Example

Brute force returns null and hopes every caller checks. The better return, when absence is normal, is Optional. The optimal use is a small return value, not a field on an entity and not a parameter. orElse is optimal when you have a real fallback. get is the brute unwrap. For dates, the optimal type is LocalDate or LocalDateTime, not a long of milliseconds you format by hand.

#### 1.2 of, empty, orElse

`Optional.of("Bengaluru")` puts a value in the box. The value must not be `null`. `Optional.of(null)` throws `NullPointerException` immediately. When you have a real name, use `of`. It catches the mistake if the name is accidentally null.

```java OptionalDemo.java run
import java.util.Optional;

public class OptionalDemo {
    static Optional<String> cityOf(String code) {
        if ("BLR".equals(code)) {
            // Known code, box the city name
            return Optional.of("Bengaluru");
        }
        return Optional.empty();
    }

    public static void main(String[] args) {
        System.out.println(cityOf("BLR").orElse("unknown"));
        System.out.println(cityOf("XXX").orElse("unknown"));
    }
}
```

**Expected output**

```output
Bengaluru
unknown
```

```bash
javac OptionalDemo.java
java OptionalDemo
```

After `orElse`, the result is an ordinary `String`. You can take its length. Before you take a length from an empty optional, you must open it with `orElse` or another method. The box has no `.length()`. The string inside does.

#### 2.1 Not for fields

`Optional` was made for return types. That is the JDK guidance. Do not store it in a field. If a class holds `Optional<String> city`, absence appears in two ways. The field itself can be `null`, and the optional inside the field can be empty. A reader has to check both. Two states for one kind of missing value is a mistake.

Keep `Optional` rare as a parameter too. The caller has to build a box just to pass an ordinary value. Take a plain `String code`, the way `cityOf` does. Put the box on the return. That split keeps the call short, and the missing value shows up only in the result.

IRCTC returns `Optional` from a method that looks up a city code, and still keep the city on a ticket as a plain field once the ticket exists. That split is the lesson. It is not a claim about how IRCTC stores tickets.

#### 2.2 orElse versus orElseGet

> Remember: Optional is for a return, not for a field. Give a cheap default with orElse. Build an expensive backup with orElseGet only when the box is empty.

#### 3.1 LocalDate

Do not mix `java.util.Date` into code while thinking of it as `LocalDate`. If an old API arrives from a library, convert it at the border. Do not pass `Date` around inside. New programs in this course use `java.time`.

IRCTC stores a journey date as a `LocalDate` created with `of`, so the day does not drift when the clock changes. The dates in the sample are fixed lesson dates. They are not a published IRCTC timetable.

#### 3.2 Period and a formatter

`Duration` is for hours and seconds. `Period` is for days, months, and years. Do not put `Duration` on an exam date. That is a gap in time, not a gap on the calendar.

```java ExamDate.java run
import java.time.LocalDate;
import java.time.Period;
import java.time.format.DateTimeFormatter;

public class ExamDate {
    public static void main(String[] args) {
        // Fixed dates, so the gap stays the same every run
        LocalDate start = LocalDate.of(2026, 12, 5);
        LocalDate exam = LocalDate.of(2027, 1, 5);
        Period gap = Period.between(start, exam);
        System.out.println(gap.getMonths());
        System.out.println(gap.getDays());
        System.out.println(start.format(DateTimeFormatter.ISO_LOCAL_DATE));
    }
}
```

**Expected output**

```output
1
0
2026-12-05
```

The first line is the month part, one. The second line is the extra days, zero. The third line is the ISO form of the start, not of the exam. `exam` would be `2027-01-05` if you formatted that one. The program formats `start`. There is no `now` anywhere, so these three lines stay the same tomorrow.

IRCTC measures the gap between a booking day and a journey day with `Period`, and print the journey day with `ISO_LOCAL_DATE`. The numbers in this program are the lesson's fixed dates. They are not a private IRCTC statistic.

## Dry run

OptionalDemo prints Bengaluru. The box held that city, and the code unwrapped it with a method that is safe when you already know it is present, or with orElse. If the box were empty, a blind get would throw. ExamDate prints 1. That is a day, a month, or a count of days the date math produced. Read the LocalDate call and name the unit before you treat 1 as a whole date.

## Common mistakes

- Optional.get() on a value that may be empty.
- An Optional field on every entity. The box becomes noise.
- Parsing a date with the old Date constructors. Use LocalDate.parse or a DateTimeFormatter.
- orElse(expensive()) when the fallback is costly. The argument is built even when the box is full. orElseGet takes a supplier.

## Summary

- **1. Optional.** `null` means the reference does not point at an object.
- **2. Do not overuse Optional.** If a class holds `Optional<String> city`, absence appears in two ways.
- **3. java.time.** That is enough for an exam date, and it is enough for a journey date that is only a day.
- Optional is for a return, not for a field. Give a cheap default with orElse. Build an expensive backup with orElseGet only when the box is empty.
- Read the trace again, including the empty input and the one-item case.

## Practice

1. Why does `cityOf("XXX")` not return `null`? What is the difference, for the caller, between an empty optional and `null`?

:::answer
**Answer:** `cityOf("XXX")` returns an empty `Optional`, not `null`. The caller can open that box with `orElse`. A `null` return points at no object, so the next method call throws `NullPointerException`. An `Optional` is a small container with two shapes: a value inside, or empty.

```java OptEmptyAnswer.java run
import java.util.Optional;

public class OptEmptyAnswer {
    static Optional<String> cityOf(String code) {
        if ("BLR".equals(code)) {
            return Optional.of("Bengaluru");
        }
        return Optional.empty();
    }

    public static void main(String[] args) {
        // XXX is unknown, so the box is empty rather than a null reference
        System.out.println(cityOf("XXX") == null);
        System.out.println(cityOf("XXX").orElse("unknown"));
        System.out.println(cityOf("BLR").orElse("unknown"));
        System.out.println(cityOf(null).orElse("unknown"));
        System.out.println(cityOf("").orElse("unknown"));
    }
}
```

```output
false
unknown
Bengaluru
unknown
unknown
```
:::

2. What does `Optional.of(null)` do? Why is `empty()` different? When is `ofNullable` the middle path?

:::answer
**Answer:** `Optional.of(null)` throws `NullPointerException` before any box exists. `empty()` is a real empty box and does not throw. `ofNullable` is the middle path: a `null` argument becomes empty, and any other reference is boxed the way `of` would box it.

```java OptOfNullAnswer.java run
import java.util.Optional;

public class OptOfNullAnswer {
    public static void main(String[] args) {
        try {
            Optional.of(null);
            System.out.println("of-null:ok");
        } catch (NullPointerException ex) {
            // of rejects null immediately
            System.out.println("of-null:NullPointerException");
        }
        System.out.println(Optional.empty().isPresent());
        System.out.println(Optional.ofNullable(null).isPresent());
        System.out.println(Optional.ofNullable("Bengaluru").orElse("unknown"));
    }
}
```

```output
of-null:NullPointerException
false
false
Bengaluru
```
:::

3. Why does `orElse("unknown")` return Bengaluru for BLR and unknown for XXX? What does `get()` do on an empty box?

:::answer
**Answer:** `orElse("unknown")` returns the inner value when the box is full and the default when the box is empty, so BLR prints `Bengaluru` and XXX prints `unknown`. `get()` on an empty box throws `NoSuchElementException` because it has no default to give back.

```java OptOrElseAnswer.java run
import java.util.NoSuchElementException;
import java.util.Optional;

public class OptOrElseAnswer {
    static Optional<String> cityOf(String code) {
        if ("BLR".equals(code)) {
            return Optional.of("Bengaluru");
        }
        return Optional.empty();
    }

    public static void main(String[] args) {
        System.out.println(cityOf("BLR").orElse("unknown"));
        System.out.println(cityOf("XXX").orElse("unknown"));
        try {
            // get on an empty box has no value to return
            cityOf("XXX").get();
            System.out.println("get:ok");
        } catch (NoSuchElementException ex) {
            System.out.println("get:NoSuchElementException");
        }
    }
}
```

```output
Bengaluru
unknown
get:NoSuchElementException
```
:::

## Interview Q&A

:::qa
What does Optional do in place of null?
---
`null` is an absent value, but a return type of `String` does not show it. The caller forgets the check and gets a `NullPointerException`. `Optional<String>` says the value might be there and might not. `cityOf` returns a name for a known code and an empty box for an unknown code.
:::

:::qa
What do of, empty, and orElse do?
---
`Optional.of` puts a real value in the box. Pass `null` and you get an exception at once. `Optional.empty` is an empty box, the unknown case such as `XXX`. `ofNullable` turns null into an empty box and keeps any other value the way `of` would. The sample does not need `ofNullable`, because the two paths are written separately.
:::

:::qa
Why should Optional not be a field?
---
A field can be `null`, and the optional inside it can also be empty. One kind of absence then has two shapes. `Optional` is intended for a return, where a method says "not found". It is also not a simple field that serializes cleanly. If a city on the class must always exist, keep a plain `String`.
:::

:::qa
What is the difference between orElse and orElseGet?
---
The argument to `orElse` is built before the call. `orElse(slowLookup())` still runs the lookup when the box already holds a city. A cheap literal, such as `unknown`, is fine there. Expensive work would run on every call, even if the result is thrown away.
:::

:::qa
Why LocalDate instead of java.util.Date?
---
`Date` is an old class. Its month ran from 0 to 11, so December was 11. The object is mutable, so if one part of the program changes it, another part holding the same object sees the change. In `LocalDate.of(2026, 12, 5)`, 12 is December. The object does not change. `plusDays` returns a new day.
:::

## Problems

Read these next. They are the official pages for this chapter.

1. [Optional](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Optional.html)
2. [Date time](https://docs.oracle.com/javase/tutorial/datetime/iso/index.html)
3. [LocalDate](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/time/LocalDate.html)
4. [LocalDateTime](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/time/LocalDateTime.html)
5. [Period and duration](https://docs.oracle.com/javase/tutorial/datetime/iso/period.html)
6. [The time package](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/time/package-summary.html)
