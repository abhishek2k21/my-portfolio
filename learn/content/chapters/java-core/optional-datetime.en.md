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

A system like IRCTC could use the same pair of ideas. A journey needs a date, and a city or station code might be missing. The samples below are lessons about `Optional` and `java.time`. They are not a claim about IRCTC's private code, private numbers, or internal design.

## 1. Optional

:::company
name: IRCTC
hi: Ek system jaise IRCTC station code se sheher dhoondhe aur missing code pe khaali Optional de. Yeh IRCTC ka private code nahi hai.
en: A system like IRCTC could look up a city from a station code and return an empty Optional when the code is missing. This is not a claim about IRCTC's private code.
:::

:::steps
title: Station code lookup
subtitle: Like IRCTC looking up a city from a code
nodes: Code | Optional | City
captions: BLR or XXX | box | name or unknown
pill: ok | found or unknown
step: 1. A code arrives | BLR keeps Bengaluru inside the box | focus: 0
step: 2. A missing code | XXX yields unknown from an empty box | focus: 1
step: 3. City | This node is City. Its role in the picture is name or unknown. | focus: 2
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

Optional is not a replacement for every null. A local variable you just created with `new` does not need the extra paper of an optional. Use Optional when a value can be absent and you want to tell the caller about that absence. A city code is in that category. A system like IRCTC could return `Optional` from a lookup of a station code, and return an empty box when the code is not in the table. That is the same idea as `cityOf`. It is a lesson, not a description of a private IRCTC table.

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
name: IRCTC
hi: Ek system jaise IRCTC Optional ko sirf method ke return pe rakhe, ticket ke field pe nahi. Yeh IRCTC ka internal design nahi hai.
en: A system like IRCTC could keep Optional on a method return and keep a ticket field as a plain value. This is not IRCTC's private design.
:::

:::steps
title: Box on the result
subtitle: Like IRCTC showing a missing city only in the result
nodes: Call | Return | Field
captions: city code | Optional | plain text
pill: warn | no box on a field
step: 1. Box the return | The caller can see whether a city was found | focus: 0
step: 2. Keep the field plain | A ticket city stays a String, not an Optional | focus: 1
step: 3. Field | This node is Field. Its role in the picture is plain text. | focus: 2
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
step: 4. String | If a class holds , absence appears in two ways. | focus: 3
:::

`Optional` was made for return types. That is the JDK guidance. Do not store it in a field. If a class holds `Optional<String> city`, absence appears in two ways. The field itself can be `null`, and the optional inside the field can be empty. A reader has to check both. Two states for one kind of missing value is a mistake.

`Optional` is not meant to be serialized. Objects that get saved become awkward when a field is this box. Every object also allocates an extra box, even when the value is always present. When a value must always be there, keep a plain `String`. When a field can be absent, handle `null` with your own rules, or write down what an empty string means, whichever the domain says is right. Bring `Optional` back on the method return when you need to show the caller "not found".

Keep `Optional` rare as a parameter too. The caller has to build a box just to pass an ordinary value. Take a plain `String code`, the way `cityOf` does. Put the box on the return. That split keeps the call short, and the missing value shows up only in the result.

Do not learn `get` without a check. In interviews people write `isPresent` and then `get`. That works, but `orElse`, `orElseGet`, or `ifPresent` are often shorter. Use `ifPresent` when there is nothing to do if the box is empty. The sample needs a default, so it uses `orElse`. Do not call a field-level optional a "safe null". It is safe when it is a return type and the caller opens it.

A system like IRCTC could return `Optional` from a method that looks up a city code, and still keep the city on a ticket as a plain field once the ticket exists. That split is the lesson. It is not a claim about how IRCTC stores tickets.

### 2.2 orElse versus orElseGet

Both methods give a backup when the box is empty. The difference is when the backup is built. The argument to `orElse` is prepared before the method runs. Java evaluates arguments before the call. If you write `orElse(slowLookup())`, `slowLookup` still runs even when the box already holds Bengaluru. Expensive work happens every time. The result may be thrown away, because a value was already present.

`orElseGet` asks for a supplier. That supplier is a small lambda that builds the value only when the box is empty. `orElseGet(() -> slowLookup())` does not touch `slowLookup` for a known code. It runs for an unknown code. When the backup is a cheap constant, such as `"unknown"`, `orElse` is direct and clear. The sample does that. A string literal is cheap. When the backup is a database call, a file read, or a heavy calculation, use `orElseGet` so it runs only when the value really was missing.

Both methods open the box. After either one you have a `String`, not an optional. Do not pass `null` to `orElse` to "get null back". That returns you to null, which is the problem this chapter is avoiding. The default should be a real value: `unknown`, an empty string if the domain accepts that, or some number. If the `orElseGet` lambda also returns `null`, the same problem comes back. Do not build a null backup.

> Remember: Optional is for a return, not for a field. Give a cheap default with orElse. Build an expensive backup with orElseGet only when the box is empty.

## 3. java.time

:::company
name: IRCTC
hi: Ek system jaise IRCTC journey date ko LocalDate pe rakhe aur do dinon ka gap Period se nikale. Yeh IRCTC ka private number nahi hai.
en: A system like IRCTC could store a journey date as a LocalDate and measure the gap with Period. This is not a private IRCTC figure.
:::

:::steps
title: Journey date gap
subtitle: Like IRCTC measuring the gap between two journey dates
nodes: Start | Period | Next
captions: fixed day | one month | later day
pill: ok | dates fixed
step: 1. Fix the days | Both dates come from LocalDate.of | focus: 0
step: 2. Measure the gap | The month part is 1 and the extra days are 0 | focus: 1
step: 3. Next | This node is Next. Its role in the picture is later day. | focus: 2
:::

### 3.1 LocalDate

:::steps
title: LocalDate
subtitle: Like a worked trace of LocalDate
nodes: LocalDate | LocalDateTime | ZonedDateTime | LocalDate.of(2026, 12, 5)
captions: start | check | result | edge
pill: ok | trace
step: 1. LocalDate | That is enough for an exam date, and it is enough for a journey date that is only a day. | focus: 0
step: 2. LocalDateTime | When you need hours, use . | focus: 1
step: 3. ZonedDateTime | When you need a zone, such as an evening slot in Bangalore, use . | focus: 2
step: 4. LocalDate.of(2026, 12, 5) | The program in this chapter stores only a day, so it uses . | focus: 3
:::

`LocalDate` is a calendar date. Day, month, and year. It has no clock time. It has no time zone. That is enough for an exam date, and it is enough for a journey date that is only a day. When you need hours, use `LocalDateTime`. When you need a zone, such as an evening slot in Bangalore, use `ZonedDateTime`. The program in this chapter stores only a day, so it uses `LocalDate`.

`LocalDate.of(2026, 12, 5)` is 5 December 2026. The month runs from 1 to 12. 12 is December, not 11. That is the difference that gave people off-by-one bugs in the old `Date` and `Calendar`. Do not bring `java.util.Date` into new code. It is also hard to change safely, because the object is mutable: you can `set` a date variable and anyone else holding that same object sees the change. `LocalDate` does not change. `start.plusDays(1)` returns a new object. `start` stays 5 December. The sample never calls `plusDays`. Remember the rule for later, when you keep a real exam date after you have measured a gap.

`LocalDate.now()` takes the system's date for today. Do not write it in a lesson. Tomorrow the output would change and your expected output would look false. Bind both days with a fixed `of`. A test stays stable the same way. If a server needs "today", keep that in one place. Do not scatter `now()` across every line. This lesson has no such place.

Do not mix `java.util.Date` into code while thinking of it as `LocalDate`. If an old API arrives from a library, convert it at the border. Do not pass `Date` around inside. New programs in this course use `java.time`.

A system like IRCTC could store a journey date as a `LocalDate` created with `of`, so the day does not drift when the clock changes. The dates in the sample are fixed lesson dates. They are not a published IRCTC timetable.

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

A system like IRCTC could measure the gap between a booking day and a journey day with `Period`, and print the journey day with `ISO_LOCAL_DATE`. The numbers in this program are the lesson's fixed dates. They are not a private IRCTC statistic.

## Summary

- **1. Optional.** `null` means the reference does not point at an object.
- **2. Do not overuse Optional.** If a class holds `Optional<String> city`, absence appears in two ways.
- **3. java.time.** That is enough for an exam date, and it is enough for a journey date that is only a day.
- Optional is for a return, not for a field. Give a cheap default with orElse. Build an expensive backup with orElseGet only when the box is empty.
- Read the trace again, including the empty input and the one-item case.
## Practice Questions

1. Why does `cityOf("XXX")` not return `null`? What is the difference, for the caller, between an empty optional and `null`?

:::answer
Start from `cityOf("XXX")`, `null`, `null`. Optional is not a replacement for every null. A local variable you just created with `new` does not need the extra paper of an optional. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

2. What does `Optional.of(null)` do? Why is `empty()` different? When is `ofNullable` the middle path?

:::answer
Start from `Optional.of(null)`, `empty()`, `ofNullable`. An empty box and `of(null)` are not the same thing. `Optional.ofNullable(name)` is the middle form: if the name is null the result is empty, otherwise it is a box. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

3. Why does `orElse("unknown")` return Bengaluru for BLR and unknown for XXX? What does `get()` do on an empty box?

:::answer
Start from `orElse("unknown")`, `get()`. Debug text such as `Optional[Bengaluru]` is not in this program, because the box was opened with `orElse`. A third code would also print unknown, the same way `XXX` does, until you add it to the `if`. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

4. Why is storing `Optional` in a field considered a poor fit? What do two missing states mean?

:::answer
Start from `Optional`. If a class holds `Optional<String> city`, absence appears in two ways. The field itself can be `null`, and the optional inside the field can be empty. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

5. Why can `orElse(slowLookup())` run the lookup even when a value is already present? How does `orElseGet` avoid that?

:::answer
Start from `orElse(slowLookup())`, `orElseGet`. Both methods give a backup when the box is empty. The difference is when the backup is built. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

6. Why is month 12 December in `LocalDate.of`? Why are the `Period` lines 1 and 0? Why does new code avoid `java.util.Date`?

:::answer
Start from `LocalDate.of`, `Period`, `java.util.Date`. `LocalDate.of(2026, 12, 5)` is 5 December 2026. That is the difference that gave people off-by-one bugs in the old `Date` and `Calendar`. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

## Assignment

Write a method that takes a hostel code and returns `Optional<String>`. Choose one code, such as `H1`, and return its name with `of`. Return `empty` for every other code. In `main`, print one known code and one unknown code through `orElse`. The default should be a clear word, such as `unknown`. Do not call `get`. Do not call `now`. Keep the constant on the left of `equals`.

In a second file, keep two `LocalDate.of` dates. The start can be 5 December 2026 or another fixed day, and the exam should be a later fixed day. Print the month part and the day part from `Period.between`. Then print the start with `ISO_LOCAL_DATE`. `LocalDate.now` and `java.util.Date` must not appear in this file. Write the three numbers or strings on paper, then match the output. If you move the exam one day later, the day part changes. Try that once, then put the fixed day back so it matches the sample shape.

Bonus: in a comment, write one sentence about why `orElseGet` exists for an expensive backup, even if you do not call it. Do not store `Optional` in a field. If the class has a city, keep a plain `String` and let the method return `Optional`.

A system like IRCTC could do the same split: a method returns `Optional` for a missing city code, and a journey date stays a fixed `LocalDate`. Your assignment is that lesson on a hostel code and two dates. It is not an IRCTC integration.

## Q&A

:::qa
What does Optional do in place of null?
---
`null` is an absent value, but a return type of `String` does not show it. The caller forgets the check and gets a `NullPointerException`. `Optional<String>` says the value might be there and might not. `cityOf` returns a name for a known code and an empty box for an unknown code.

`"BLR".equals(code)` does not crash when the code is null. `orElse` supplies a default on an empty box. `get` throws on an empty box, so the sample does not use `get`. Do not wrap every variable. Use Optional where absence is part of the result. A system like IRCTC could return that box for a missing city code.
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

`Duration` is for seconds. A date gap uses `Period`. The third line is `2026-12-05` because the formatter is `ISO_LOCAL_DATE` and `format` is called on `start`, not on the exam. The same three lines will appear tomorrow, because `now` is not in the program. A system like IRCTC could measure a journey gap the same way, with fixed dates in a lesson and no private figure attached.
:::
