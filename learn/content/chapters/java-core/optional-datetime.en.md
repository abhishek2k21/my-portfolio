---
title: Optional and Date-Time
slug: optional-datetime
section: java-core
description: Optional instead of null, and java.time dates that do not call now().
tags: [optional, date-time]
---

## Introduction

A station code such as `BLR` means the city Bengaluru. A code such as `XXX` does not name any city. The old habit is to return `null`. If a later line calls a method on that `null`, the program throws `NullPointerException`. `Optional` makes the missing value part of the type. The box holds a value, or the box is empty. Both states are visible in the method's return type, so the caller does not have to remember a secret rule that lives only in a comment.

The second half of this chapter is about dates. Suppose study starts on 5 December 2026 and the exam is on 5 January 2027. The gap is one calendar month, with no extra day. `java.time` computes that gap directly. Do not pick up the old `java.util.Date` for this job. That class is mutable, and its month numbers started at 0, so December was 11. In `LocalDate`, December is 12.

This chapter never calls `now()`. Today's date changes every day, so a lesson's expected output would become false tomorrow. Both dates are fixed with `of`. The Optional program prints two lines: `Bengaluru` and `unknown`. The date program prints three lines: `1`, `0`, and `2026-12-05`. Read the code first, then run it and match those lines.

In a backend service, a repository often has to say that no row was found for an id. Returning `Optional` is a clear way to say that. A schedule, an invoice date, and an exam date belong on `LocalDate`. Both tools are in this chapter because both protect you from a missing or wrong value. One protects you from null. The other protects you from the old date class.

IRCTC uses the same pair of ideas. A journey needs a date, and a city or station code might be missing. The samples below are lessons about `Optional` and `java.time`. They are not a claim about IRCTC's private code, private numbers, or internal design.

## 1. Optional

:::company
name: Swiggy
hi: Swiggy yeh khule mein karta hai: customer khana order karta hai, restaurant accept karta hai, aur delivery partner wahi order le jaata hai. Diagram yahi dikhata hai: station code se sheher dhoondhe aur missing code pe khaali Optional de.
en: Swiggy looks up a city from a station code and return an empty Optional when the code is missing. In public, a customer places a food order, the restaurant accepts it, and a delivery partner carries that order.
:::

:::steps
title: Station code lookup
subtitle: Like Swiggy looking up a city from a code
nodes: Code | Optional | City
captions: BLR or XXX | box | name or unknown
pill: ok | found or unknown
step: 1. A code arrives | BLR keeps Bengaluru inside the box | focus: 0
step: 2. A missing code | XXX yields unknown from an empty box | focus: 1
step: 3. City | In "Station code lookup", City is the last stop, after Optional. The note "name or unknown" is what you check on this stop: City means name or unknown at this moment. | focus: 2
:::

### 1.1 The null problem

:::steps
title: The null problem
subtitle: Like a worked trace of The null problem
nodes: null | .length() | String | cityOf
captions: start | check | result | edge
pill: ok | trace
step: 1. null | means the reference does not point at an object. | focus: 0
step: 2. .length() | An empty string is a different thing. | focus: 1
step: 3. String | An empty string is an object. | focus: 2
step: 4. cityOf | You have already met that crash. | focus: 3
:::

`null` means the reference does not point at an object. An empty string is a different thing. An empty string is an object. Calling `.length()` on `null` crashes. You have already met that crash. The deeper problem is the return type. If a method's return type is `String`, the caller has to remember that the result might be `null`. The type does not show that memory. The signature says `String` in both cases.

`cityOf` should give the city name when the code is known. `XXX` is not known. If the method returned `null`, `main` would need a check on every call. Forget the check in one place and the program breaks. Returning `Optional<String>` says the result might be present and might be absent. The caller uses a method such as `orElse`. A mistake is still possible if someone calls `get`, but the straight path is `orElse`, which supplies a default when the box is empty.

`"BLR".equals(code)` keeps the constant on the left. If `code` itself is `null`, this `equals` returns false and does not crash. `code.equals("BLR")` breaks when the code is null. The sample `main` does not pass null. Keep this form anyway when you compare a string and the other side comes from outside. An unknown code returns an empty optional. A known code keeps `"Bengaluru"` inside the box.

Optional is not a replacement for every null. A local variable you just created with `new` does not need the extra paper of an optional. Use Optional when a value can be absent and you want to tell the caller about that absence. A city code is in that category. IRCTC returns `Optional` from a lookup of a station code, and return an empty box when the code is not in the table. That is the same idea as `cityOf`. It is a lesson, not a description of a private IRCTC table.

### 1.2 of, empty, orElse

`Optional.of("Bengaluru")` puts a value in the box. The value must not be `null`. `Optional.of(null)` throws `NullPointerException` immediately. When you have a real name, use `of`. It catches the mistake if the name is accidentally null.

`Optional.empty()` is an empty box. That is the return for `XXX`. An empty box and `of(null)` are not the same thing. The second one crashes. The first one is a correct "not found". `Optional.ofNullable(name)` is the middle form: if the name is null the result is empty, otherwise it is a box. The sample does not use it, because the two paths are already clear. Use `of` when the value is certain. Use `empty` when it is not there. Use `ofNullable` when you already hold a variable that might be null and you want to put it in a box.

`orElse("unknown")` opens the box. If a value is present, it returns that value. If the box is empty, it returns `"unknown"`. `cityOf("BLR")` has a value, so the first line is Bengaluru. `cityOf("XXX")` is empty, so the second line is unknown. `get()` throws `NoSuchElementException` on an empty box. The sample never calls `get`. When the default is known, `orElse` is the direct call.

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

Both lines are the value after `orElse`. The Optional itself is not printed. Debug text such as `Optional[Bengaluru]` is not in this program, because the box was opened with `orElse`. `main` sends two codes. A third code would also print unknown, the same way `XXX` does, until you add it to the `if`. The method knows one city. Every other code is an empty box.

```bash
javac OptionalDemo.java
java OptionalDemo
```

After `orElse`, the result is an ordinary `String`. You can take its length. Before you take a length from an empty optional, you must open it with `orElse` or another method. The box has no `.length()`. The string inside does.

## 2. Do not overuse Optional

:::company
name: Netflix
hi: Netflix yeh khule mein karta hai: viewer play dabata hai aur woh title stream hona shuru hota hai. Diagram yahi dikhata hai: optional ko sirf method ke return pe rakhe, ticket ke field pe nahi.
en: Netflix keeps Optional on a method return and keep a ticket field as a plain value. In public, a viewer presses play and that title starts streaming.
:::

:::steps
title: Box on the result
subtitle: Like Netflix showing a missing city only in the result
nodes: Call | Return | Field
captions: city code | Optional | plain text
pill: warn | no box on a field
step: 1. Box the return | The caller can see whether a city was found | focus: 0
step: 2. Keep the field plain | A ticket city stays a String, not an Optional | focus: 1
step: 3. Field | In "Box on the result", Field is the last stop, after Return. The note "plain text" is what you check on this stop: Field means plain text at this moment. | focus: 2
:::

### 2.1 Not for fields

:::steps
title: Not for fields
subtitle: Like a worked trace of Not for fields
nodes: Optional | Optional<String> city | null | String
captions: start | check | result | edge
pill: ok | trace
step: 1. Optional | was made for return types. | focus: 0
step: 2. Optional<String> city | That is the JDK guidance. | focus: 1
step: 3. null | Do not store it in a field. | focus: 2
step: 4. String | If a class holds Optional<String> city, absence appears in two ways. | focus: 3
:::

`Optional` was made for return types. That is the JDK guidance. Do not store it in a field. If a class holds `Optional<String> city`, absence appears in two ways. The field itself can be `null`, and the optional inside the field can be empty. A reader has to check both. Two states for one kind of missing value is a mistake.

`Optional` is not meant to be serialized. Objects that get saved become awkward when a field is this box. Every object also allocates an extra box, even when the value is always present. When a value must always be there, keep a plain `String`. When a field can be absent, handle `null` with your own rules, or write down what an empty string means, whichever the domain says is right. Bring `Optional` back on the method return when you need to show the caller "not found".

Keep `Optional` rare as a parameter too. The caller has to build a box just to pass an ordinary value. Take a plain `String code`, the way `cityOf` does. Put the box on the return. That split keeps the call short, and the missing value shows up only in the result.

Do not learn `get` without a check. In interviews people write `isPresent` and then `get`. That works, but `orElse`, `orElseGet`, or `ifPresent` are often shorter. Use `ifPresent` when there is nothing to do if the box is empty. The sample needs a default, so it uses `orElse`. Do not call a field-level optional a "safe null". It is safe when it is a return type and the caller opens it.

IRCTC returns `Optional` from a method that looks up a city code, and still keep the city on a ticket as a plain field once the ticket exists. That split is the lesson. It is not a claim about how IRCTC stores tickets.

### 2.2 orElse versus orElseGet

Both methods give a backup when the box is empty. The difference is when the backup is built. The argument to `orElse` is prepared before the method runs. Java evaluates arguments before the call. If you write `orElse(slowLookup())`, `slowLookup` still runs even when the box already holds Bengaluru. Expensive work happens every time. The result may be thrown away, because a value was already present.

`orElseGet` asks for a supplier. That supplier is a small lambda that builds the value only when the box is empty. `orElseGet(() -> slowLookup())` does not touch `slowLookup` for a known code. It runs for an unknown code. When the backup is a cheap constant, such as `"unknown"`, `orElse` is direct and clear. The sample does that. A string literal is cheap. When the backup is a database call, a file read, or a heavy calculation, use `orElseGet` so it runs only when the value really was missing.

Both methods open the box. After either one you have a `String`, not an optional. Do not pass `null` to `orElse` to "get null back". That returns you to null, which is the problem this chapter is avoiding. The default should be a real value: `unknown`, an empty string if the domain accepts that, or some number. If the `orElseGet` lambda also returns `null`, the same problem comes back. Do not build a null backup.

> Remember: Optional is for a return, not for a field. Give a cheap default with orElse. Build an expensive backup with orElseGet only when the box is empty.

## 3. java.time

:::company
name: IRCTC
hi: IRCTC yeh khule mein karta hai: passenger train book karta hai aur site us booking ka PNR dikhati hai. Diagram yahi dikhata hai: journey date ko LocalDate pe rakhe aur do dinon ka gap Period se nikale.
en: IRCTC stores a journey date as a LocalDate and measure the gap with Period. In public, a passenger books a train and the site shows that booking's PNR.
:::

:::steps
title: Journey date gap
subtitle: Like IRCTC measuring the gap between two journey dates
nodes: Start | Period | Next
captions: fixed day | one month | later day
pill: ok | dates fixed
step: 1. Fix the days | Both dates come from LocalDate.of | focus: 0
step: 2. Measure the gap | The month part is 1 and the extra days are 0 | focus: 1
step: 3. Next | In "Journey date gap", Next is the last stop, after Period. The note "later day" is what you check on this stop: Next means later day at this moment. | focus: 2
:::

### 3.1 LocalDate

:::steps
title: LocalDate
subtitle: Like a worked trace of LocalDate
nodes: LocalDate | LocalDateTime | ZonedDateTime | LocalDate.of(2026, 12, 5)
captions: start | check | result | edge
pill: ok | trace
step: 1. LocalDate | That is enough for an exam date, and it is enough for a journey date that is only a day. | focus: 0
step: 2. LocalDateTime | When you need hours, use LocalDateTime. | focus: 1
step: 3. ZonedDateTime | When you need a zone, such as an evening slot in Bangalore, use ZonedDateTime. | focus: 2
step: 4. LocalDate.of(2026, 12, 5) | The program in this chapter stores only a day, so it uses LocalDate. | focus: 3
:::

`LocalDate` is a calendar date. Day, month, and year. It has no clock time. It has no time zone. That is enough for an exam date, and it is enough for a journey date that is only a day. When you need hours, use `LocalDateTime`. When you need a zone, such as an evening slot in Bangalore, use `ZonedDateTime`. The program in this chapter stores only a day, so it uses `LocalDate`.

`LocalDate.of(2026, 12, 5)` is 5 December 2026. The month runs from 1 to 12. 12 is December, not 11. That is the difference that gave people off-by-one bugs in the old `Date` and `Calendar`. Do not bring `java.util.Date` into new code. It is also hard to change safely, because the object is mutable: you can `set` a date variable and anyone else holding that same object sees the change. `LocalDate` does not change. `start.plusDays(1)` returns a new object. `start` stays 5 December. The sample never calls `plusDays`. Remember the rule for later, when you keep a real exam date after you have measured a gap.

`LocalDate.now()` takes the system's date for today. Do not write it in a lesson. Tomorrow the output would change and your expected output would look false. Bind both days with a fixed `of`. A test stays stable the same way. If a server needs "today", keep that in one place. Do not scatter `now()` across every line. This lesson has no such place.

Do not mix `java.util.Date` into code while thinking of it as `LocalDate`. If an old API arrives from a library, convert it at the border. Do not pass `Date` around inside. New programs in this course use `java.time`.

IRCTC stores a journey date as a `LocalDate` created with `of`, so the day does not drift when the clock changes. The dates in the sample are fixed lesson dates. They are not a published IRCTC timetable.

### 3.2 Period and a formatter

:::steps
title: Period and a formatter
subtitle: Like a worked trace of Period and a formatter
nodes: Period.between(start, exam) | getMonths() | getYears() | getDays()
captions: start | check | result | edge
pill: ok | trace
step: 1. Period.between(start, exam) | is the calendar gap from start to exam. | focus: 0
step: 2. getMonths() | It is split into years, months, and days. | focus: 1
step: 3. getYears() | From 5 December 2026 to 5 January 2027 is one full month. | focus: 2
step: 4. getDays() | The day number is 5 on both dates, so the extra days are 0. | focus: 3
:::

`Period.between(start, exam)` is the calendar gap from start to exam. It is split into years, months, and days. From 5 December 2026 to 5 January 2027 is one full month. The day number is 5 on both dates, so the extra days are 0. `getMonths()` returns the month part of the period. It does not add the years in as extra months. `getYears()` is separate. `getDays()` is the leftover days, not the whole gap converted into days. In this sample the years are 0, the months are 1, and the days are 0. The program prints the months and the days: 1, then 0.

If the exam were 6 January, the day part would be 1. If the exam were 5 December of the next year, `getYears()` would be 1 and `getMonths()` would be 0. Do not read `getMonths()` as "total months". It is the month field of the period. If you need a total number of days, that is a question for something like `ChronoUnit.DAYS.between`. The sample does not ask that. It asks for the parts of the period.

`Duration` is for hours and seconds. `Period` is for days, months, and years. Do not put `Duration` on an exam date. That is a gap in time, not a gap on the calendar.

`start.format(DateTimeFormatter.ISO_LOCAL_DATE)` turns the date into `2026-12-05`. Year, month, day, with dashes. `toString` on a `LocalDate` uses the same form. The program writes `format` so the formatter is visible. An Indian form such as `05/12/2026` needs a different pattern. The sample does not change the pattern, so the output stays fixed. Try a pattern later. For now the ISO line is the third line.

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

## Summary

- **1. Optional.** `null` means the reference does not point at an object.
- **2. Do not overuse Optional.** If a class holds `Optional<String> city`, absence appears in two ways.
- **3. java.time.** That is enough for an exam date, and it is enough for a journey date that is only a day.
- Optional is for a return, not for a field. Give a cheap default with orElse. Build an expensive backup with orElseGet only when the box is empty.
- Read the trace again, including the empty input and the one-item case.
## Practice Questions

1. Why does `cityOf("XXX")` not return `null`? What is the difference, for the caller, between an empty optional and `null`?

:::answer
**Answer:** `cityOf("XXX")` returns an empty `Optional`, not `null`. The caller can open that box with `orElse`. A `null` return points at no object, so the next method call throws `NullPointerException`.

An `Optional` is a small container with two shapes: a value inside, or empty. Empty is still an object. `null` means the reference itself is missing.

Walk the prints. `"BLR".equals("XXX")` is false, so the method takes `Optional.empty()`. The first line asks whether that result is `null`, and it prints `false` because a box came back. The second line opens the empty box with `orElse("unknown")` and prints `unknown`. The third line is the known code `"BLR"`: the box holds `"Bengaluru"`, so `orElse` keeps that city. The fourth line passes a `null` code. The constant sits on the left of `equals`, the comparison is false, and the method still returns empty, printed as `unknown`. The fifth line is the empty string, which is not `"BLR"`, so it is `unknown` too.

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

**Edges:** A `null` code stays on the empty path and does not crash. One known code, `"BLR"`, is the only full box in this method. An empty string is one more missing code, same screen as `"XXX"`.
:::

2. What does `Optional.of(null)` do? Why is `empty()` different? When is `ofNullable` the middle path?

:::answer
**Answer:** `Optional.of(null)` throws `NullPointerException` before any box exists. `empty()` is a real empty box and does not throw. `ofNullable` is the middle path: a `null` argument becomes empty, and any other reference is boxed the way `of` would box it.

`of` means "this value is already real." `empty` means "absence is the result." `ofNullable` means "this variable might be null; box it only when it is not."

Walk the prints. The `try` calls `Optional.of(null)`. The call fails at once, and the catch prints `of-null:NullPointerException`. `Optional.empty().isPresent()` prints `false`: the box is there, the value is not. `Optional.ofNullable(null).isPresent()` also prints `false`, and it got there without throwing. `Optional.ofNullable("Bengaluru").orElse("unknown")` finds a value, so the last line is `Bengaluru` rather than the default.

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

**Edges:** `of(null)` is the crash. `empty()` is the supported way to say nothing was found. One non-null name becomes a full box. `ofNullable(null)` is the limit that accepts a nullable variable and turns it into empty instead of throwing.
:::

3. Why does `orElse("unknown")` return Bengaluru for BLR and unknown for XXX? What does `get()` do on an empty box?

:::answer
**Answer:** `orElse("unknown")` returns the inner value when the box is full and the default when the box is empty, so BLR prints `Bengaluru` and XXX prints `unknown`. `get()` on an empty box throws `NoSuchElementException` because it has no default to give back.

`orElse` unwraps the box into an ordinary `String`. `get` unwraps too, but an empty box is then a failure instead of a normal answer.

Walk the prints. `cityOf("BLR")` boxes `"Bengaluru"`, and `orElse` returns that string, so the first line is `Bengaluru`. `cityOf("XXX")` returns empty, so `orElse` supplies `"unknown"`. The `try` calls `get` on a fresh empty box from `cityOf("XXX")`. There is no element, the catch runs, and the third line is `get:NoSuchElementException`. The process still ends normally because the exception was caught.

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

**Edges:** One full box returns its city and ignores the default. An empty box with `orElse` prints `unknown`. `get` on empty is the limit that throws. Passing `null` as the default would hand `null` back to the caller, which this run does not do.
:::

4. Why is storing `Optional` in a field considered a poor fit? What do two missing states mean?

:::answer
**Answer:** Storing `Optional` in a field is a poor fit because one missing city then has two shapes. The field reference can be `null`, and the box inside the field can be empty. A reader has to test both, and one of the tests gets forgotten.

`Optional` is a return type: a method says the result might be absent. A field is storage. Storage can already be null, so a second empty shape adds a second check for the same fact.

Walk the prints. `blank.city` was never assigned, so the first line is `true`: the field itself is `null`. `emptyBox.city` is a real `Optional.empty()`, so `isPresent()` is legal and prints `false`. That is the second kind of missing. `filled.city` holds `"BLR"`, and `orElse` prints `BLR`. Calling `isPresent` on `blank.city` would throw, because there is no box yet, only a null field.

```java OptFieldAnswer.java run
import java.util.Optional;

public class OptFieldAnswer {
    static final class Ticket {
        Optional<String> city;
    }

    public static void main(String[] args) {
        Ticket blank = new Ticket();
        Ticket emptyBox = new Ticket();
        emptyBox.city = Optional.empty();
        Ticket filled = new Ticket();
        filled.city = Optional.of("BLR");
        // A null field and an empty box are two different absences
        System.out.println(blank.city == null);
        System.out.println(emptyBox.city.isPresent());
        System.out.println(filled.city.orElse("missing"));
    }
}
```

```output
true
false
BLR
```

**Edges:** A `null` field and an empty box are both "no city." One filled box prints `BLR`. An empty box is safe to open. The limit is a method call on the null field: that is a `NullPointerException`, which is the mess a return-type `Optional` was meant to keep at the boundary of the method.
:::

5. Why can `orElse(slowLookup())` run the lookup even when a value is already present? How does `orElseGet` avoid that?

:::answer
**Answer:** `orElse(slowLookup())` can run the lookup while a value is already present, because Java builds every argument before it enters the method. `orElseGet` takes a supplier and calls it only when the box is empty, so a full box never starts that work.

A supplier here is a lambda that builds the backup at the moment it is asked. `orElse` wants the backup value already built. A cheap literal such as `"unknown"` is fine in `orElse`. A database call is not.

Walk the prints. `calls` starts at 0 and `full` holds `"Bengaluru"`. `full.orElse(lookup(calls))` must evaluate `lookup` first, so `calls` becomes 1 and the argument is `"slow"`. The box is full, `orElse` drops `"slow"`, and the first line is `Bengaluru`. `orElseGet(() -> lookup(calls))` does not run the lambda. The second line is `Bengaluru` again, and the third line is still `1`. The empty box then uses `orElseGet`, the lambda runs, the fourth line is `slow`, and `calls` prints `2`.

```java OptOrElseGetAnswer.java run
import java.util.Optional;

public class OptOrElseGetAnswer {
    static String lookup(int[] calls) {
        calls[0] = calls[0] + 1;
        return "slow";
    }

    public static void main(String[] args) {
        int[] calls = {0};
        Optional<String> full = Optional.of("Bengaluru");
        // The argument of orElse is built before orElse runs
        String fromOrElse = full.orElse(lookup(calls));
        String fromGet = full.orElseGet(() -> lookup(calls));
        System.out.println(fromOrElse);
        System.out.println(fromGet);
        System.out.println(calls[0]);
        Optional<String> empty = Optional.empty();
        System.out.println(empty.orElseGet(() -> lookup(calls)));
        System.out.println(calls[0]);
    }
}
```

```output
Bengaluru
Bengaluru
1
slow
2
```

**Edges:** One full box still pays for an `orElse` argument and skips the `orElseGet` lambda. An empty box is the only time that lambda runs. A `null` backup would put `null` back in the caller's hands, so the supplier must return a real string. The limit is an expensive lookup: leave it in `orElse` and it runs on every call, including the calls that already have a city.
:::

6. Why is month 12 December in `LocalDate.of`? Why are the `Period` lines 1 and 0? Why does new code avoid `java.util.Date`?

:::answer
**Answer:** Month 12 in `LocalDate.of` is December because `java.time` numbers months from 1 to 12. The `Period` lines are 1 and 0 because 5 December 2026 to 5 January 2027 is one month field and zero leftover days. New code avoids `java.util.Date` because that object can be mutated in place and its months ran from 0 to 11, so December was 11.

A `Period` is a calendar gap stored as separate year, month, and day fields. `getMonths()` is only the month field. It does not add the years back in as extra months. `getDays()` is the leftover days, not the whole gap converted into a day count.

Walk the prints. `start` is `LocalDate.of(2026, 12, 5)`, so `getMonthValue()` prints `12`. `exam` is 5 January 2027. `Period.between(start, exam)` has month field 1 and day field 0, which are the next two lines. `ISO_LOCAL_DATE` formats `start` as `2026-12-05`. The same day measured against itself prints `0` and then `0`. `exam.plusDays(1)` is 6 January, and the day field of that gap prints `1`. This file never constructs `java.util.Date`. A setter on an old `Date` would change the object every other variable still holds. `LocalDate` has no such setter. `plusDays` returns a new date and leaves `start` where it was.

```java DatePeriodAnswer.java run
import java.time.LocalDate;
import java.time.Period;
import java.time.format.DateTimeFormatter;

public class DatePeriodAnswer {
    public static void main(String[] args) {
        LocalDate start = LocalDate.of(2026, 12, 5);
        LocalDate exam = LocalDate.of(2027, 1, 5);
        Period gap = Period.between(start, exam);
        // Month 12 is December. The period fields are months then leftover days.
        System.out.println(start.getMonthValue());
        System.out.println(gap.getMonths());
        System.out.println(gap.getDays());
        System.out.println(start.format(DateTimeFormatter.ISO_LOCAL_DATE));
        Period sameDay = Period.between(start, start);
        System.out.println(sameDay.getMonths());
        System.out.println(sameDay.getDays());
        Period oneDay = Period.between(start, exam.plusDays(1));
        System.out.println(oneDay.getDays());
    }
}
```

```output
12
1
0
2026-12-05
0
0
1
```

**Edges:** The same day is a zero period: months 0, days 0. One extra day moves the day field to 1. A `null` date cannot be passed to `between`. The limit of `getMonths()` is that a gap of one year plus one month still reports the month field as 1. A lesson that must print the same lines tomorrow should pass fixed dates to `of`, not call `now()`.
:::

## Assignment

Write a method that takes a hostel code and returns `Optional<String>`. Choose one code, such as `H1`, and return its name with `of`. Return `empty` for every other code. In `main`, print one known code and one unknown code through `orElse`. The default should be a clear word, such as `unknown`. Do not call `get`. Do not call `now`. Keep the constant on the left of `equals`.

In a second file, keep two `LocalDate.of` dates. The start can be 5 December 2026 or another fixed day, and the exam should be a later fixed day. Print the month part and the day part from `Period.between`. Then print the start with `ISO_LOCAL_DATE`. `LocalDate.now` and `java.util.Date` must not appear in this file. Write the three numbers or strings on paper, then match the output. If you move the exam one day later, the day part changes. Try that once, then put the fixed day back so it matches the sample shape.

Bonus: in a comment, write one sentence about why `orElseGet` exists for an expensive backup, even if you do not call it. Do not store `Optional` in a field. If the class has a city, keep a plain `String` and let the method return `Optional`.

IRCTC does the same split: a method returns `Optional` for a missing city code, and a journey date stays a fixed `LocalDate`. Your assignment is that lesson on a hostel code and two dates. It is not an IRCTC integration.

## Q&A

:::qa
What does Optional do in place of null?
---
`null` is an absent value, but a return type of `String` does not show it. The caller forgets the check and gets a `NullPointerException`. `Optional<String>` says the value might be there and might not. `cityOf` returns a name for a known code and an empty box for an unknown code.

`"BLR".equals(code)` does not crash when the code is null. `orElse` supplies a default on an empty box. `get` throws on an empty box, so the sample does not use `get`. Do not wrap every variable. Use Optional where absence is part of the result. IRCTC returns that box for a missing city code.
:::

:::qa
What do of, empty, and orElse do?
---
`Optional.of` puts a real value in the box. Pass `null` and you get an exception at once. `Optional.empty` is an empty box, the unknown case such as `XXX`. `ofNullable` turns null into an empty box and keeps any other value the way `of` would. The sample does not need `ofNullable`, because the two paths are written separately.

`orElse` returns the value when it is present, and the default when the box is empty. BLR becomes Bengaluru. XXX becomes unknown. After that, the result is a `String`. The box is not printed. Do not pass `null` as the default, or you are back on null again.
:::

:::qa
Why should Optional not be a field?
---
A field can be `null`, and the optional inside it can also be empty. One kind of absence then has two shapes. `Optional` is intended for a return, where a method says "not found". It is also not a simple field that serializes cleanly.

If a city on the class must always exist, keep a plain `String`. If it can be absent, write the domain rule. Do not box every field. Keep the parameter a plain `String` too, the way `cityOf` does. Put the box on the return. When a default is known, `orElse` is a better habit than `isPresent` followed by `get`.
:::

:::qa
What is the difference between orElse and orElseGet?
---
The argument to `orElse` is built before the call. `orElse(slowLookup())` still runs the lookup when the box already holds a city. A cheap literal, such as `unknown`, is fine there. Expensive work would run on every call, even if the result is thrown away.

`orElseGet` takes a supplier, a lambda that runs only when the box is empty. On a known code that lambda stays idle. The backup must not return `null`. After either method, the optional is gone. What remains is the inner value or the default.
:::

:::qa
Why LocalDate instead of java.util.Date?
---
`Date` is an old class. Its month ran from 0 to 11, so December was 11. The object is mutable, so if one part of the program changes it, another part holding the same object sees the change. In `LocalDate.of(2026, 12, 5)`, 12 is December. The object does not change. `plusDays` returns a new day. The old one stays as it was.

When you need a time, use `LocalDateTime`. When you need a zone, use `ZonedDateTime`. When you only have an exam day or a journey day, `LocalDate` is enough. Do not write `now()` in a lesson. The output would change every day. Keep a fixed `of`. Do not start new code with `java.util.Date`.
:::

:::qa
Why does Period.between return 1 and 0 in this example?
---
From 5 December 2026 to 5 January 2027 is one calendar month. The day number is 5 on both dates, so the leftover days are 0. `getMonths()` is the month field of the period, not the total months after adding years. `getDays()` is that leftover day count. The program prints those two parts, then prints the start in ISO form.

`Duration` is for seconds. A date gap uses `Period`. The third line is `2026-12-05` because the formatter is `ISO_LOCAL_DATE` and `format` is called on `start`, not on the exam. The same three lines will appear tomorrow, because `now` is not in the program. IRCTC measures a journey gap the same way, with fixed dates in a lesson and no private figure attached.
:::
