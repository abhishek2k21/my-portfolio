---
title: Optional & Date-Time
slug: optional-datetime
section: java-core
description: Optional instead of null, and java.time dates that do not use now().
tags: [optional, date-time]
---

## Why it matters

Abhishek, ek code `BLR` sheher Bengaluru hai. Code `XXX` kisi sheher pe nahi hai. Purana tarika `null` lautana hai. Bhool se us `null` pe method call ho to `NullPointerException` aata hai. `Optional` us missing ko type ka hissa bana deta hai. Box mein value hai, ya box khaali hai. Dono haalat method ke return mein dikhti hain.

Doosra hissa tareekh ka hai. Padhai 5 December 2026 se hai. Exam 5 January 2027 ko hai. Beech ka gap ek mahina hai, extra din nahi. `java.time` yeh gap seedha nikalta hai. Purani `java.util.Date` is kaam ke liye mat uthao. Woh mutable hai, aur usme month 0 se shuru hota tha. December wahan 11 tha. `LocalDate` mein December 12 hai.

Is chapter mein `now()` nahi hai. Aaj ki tareekh har din badalti hai, lesson ka output kal jhoot ho jaata. Dono tareekhein `of` se fixed hain. Optional wala program do lines deta hai: `Bengaluru` aur `unknown`. Date wala program teen lines: `1`, `0`, aur `2026-12-05`. Pehle socho, phir chalao.

## Definition

Optional<T> ek box hai jo ya to value rakhta hai ya khaali hai. Yeh missing value ko type mein dikhata hai. Bina check ke get khaali box pe throw karta hai. orElse fallback deta hai. LocalDate calendar date hai bina time aur bina zone ke. plusDays nayi date lautaata hai. Purana java.util.Date yeh API nahi hai.

## Example

Brute force null lautaata hai aur ummeed karta hai ki har caller check kare. Better return, jab absence normal ho, Optional hai. Optimal use chhoti return value hai, entity ka field nahi aur parameter nahi. orElse optimal hai jab asli fallback ho. get brute unwrap hai. Dates ke liye optimal type LocalDate ya LocalDateTime hai, milliseconds ka long nahi jise aap haath se format karo.

#### 1.1 The null problem

Optional har null ki jagah nahi hai. Local variable jo aapne abhi `new` se banaya, uspe optional ka kagaz extra hai. Optional tab hai jab value gayab ho sakti hai aur woh gayab hona aap caller ko batana chahte ho. Sheher ka code isi category mein hai.

#### 1.2 of, empty, orElse

`Optional.of("Bengaluru")` box mein value rakhta hai. Value `null` nahi honi chahiye. `Optional.of(null)` turant `NullPointerException` deta hai. Jab aapke paas asli naam ho, `of` use karo. Woh galti pakadta hai agar naam galti se null ho.

`orElse("unknown")` box kholo. Value ho to woh do. Khaali ho to `"unknown"` do. `cityOf("BLR")` value deta hai, isliye pehli line Bengaluru hai. `cityOf("XXX")` khaali hai, isliye doosri line unknown hai. `get()` khaali box pe `NoSuchElementException` deta hai. Sample `get` nahi bulata. Jab default pata ho, `orElse` seedha hai.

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

`orElse` ke baad result ordinary `String` hai. Uspe aap length le sakte ho. Khaali optional pe length lene se pehle `orElse` ya koi aur kholna zaroori hai. Box pe `.length()` nahi hota. Andar ki string pe hota hai.

#### 2.1 Not for fields

Parameter mein bhi `Optional` kam hi rakho. Caller ko box bana kar dena padta hai ek aam value ke liye. Seedha `String code` lo, jaise `cityOf` leti hai. Return pe box do. Is split se call chhoti rehti hai aur missing sirf result mein dikhti hai.

#### 2.2 orElse versus orElseGet

> Yaad rakho: Optional return ke liye hai, field ke liye nahi. Sasta default orElse se do. Mehanga backup orElseGet se tab banao jab box khaali ho.

#### 3.1 LocalDate

`LocalDate` ek calendar ki tareekh hai. Din, mahina, saal. Ghadi ka time isme nahi hai. Time zone isme nahi hai. Exam ki tareekh ke liye yahi kaafi hai. Jab ghante chahiye hon tab `LocalDateTime` hai. Jab zone chahiye, jaise Bangalore ka shaam ka slot, tab `ZonedDateTime` hai. Is chapter ka program sirf din rakhta hai, isliye `LocalDate` hai.

`java.util.Date` ko `LocalDate` samajh kar mix mat karna. Purani API kisi library se aa jaaye to use border pe convert karo, andar `Date` mat ghumao. Is course ke naye programs `java.time` use karte hain.

#### 3.2 Period and a formatter

Agar exam 6 January hota to din 1 hota. Agar exam agle saal 5 December hota to `getYears()` 1 hota aur `getMonths()` 0. `getMonths()` ko "kul mahine" mat padhna. Woh period ka mahina-field hai. Kul din chahiye hon to `ChronoUnit.DAYS.between` jaisa sawal hota hai. Sample woh nahi poochta. Woh period ke tukde poochta hai.

`Duration` ghante aur second ke liye hai. `Period` din, mahina, saal ke liye. Exam ki tareekh pe `Duration` mat lagana. Woh time ka gap hai, calendar ka nahi.

`start.format(DateTimeFormatter.ISO_LOCAL_DATE)` tareekh ko `2026-12-05` banata hai. Saal, mahina, din, dash ke saath. `LocalDate` ka `toString` isi form mein hota hai. Program `format` likhta hai taaki formatter aankhon ke saamne ho. India ki `05/12/2026` form alag pattern maangti hai. Sample pattern nahi badalta, taaki output fixed rahe. Pattern baad mein try karna. Abhi ISO line teesri line hai.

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

Pehli line mahina hai, ek. Doosri line extra din hai, zero. Teesri line start ki ISO form hai, exam ki nahi. `exam` 2027-01-05 hota, agar usse format karte. Program `start` ko format karta hai. `now` kahin nahi hai, isliye yeh teen lines kal bhi yahi rahengi.

## Dry run

OptionalDemo Bengaluru print karta hai. Box mein woh shehar tha, aur code ne use aise method se khola jo tab safe hai jab aap jaante ho value maujood hai, ya orElse se. Agar box khaali hota, andha get throw karta. ExamDate 1 print karta hai. Yeh din hai, mahina, ya dates ke hisaab se dinon ki count. LocalDate call padho aur 1 ko poori date maan ne se pehle unit ka naam lo.

## Common mistakes

- Khaali ho sakne wali value pe Optional.get().
- Har entity pe Optional field. Box shor ban jaata hai.
- Purane Date constructors se date parse karna. LocalDate.parse ya DateTimeFormatter use karo.
- orElse(expensive()) jab fallback mehnga ho. Argument tab bhi banta hai jab box bhara ho. orElseGet supplier leta hai.

## Summary

- **1. Optional.** `null` ka matlab hai reference kisi object pe nahi hai.
- **2. Do not overuse Optional.** Class ke andar `Optional<String> city` rakhoge to do tareeke se missing ban jaati hai.
- **3. java.time.** Jab ghante chahiye hon tab `LocalDateTime` hai.
- Optional return ke liye hai, field ke liye nahi. Sasta default orElse se do. Mehanga backup orElseGet se tab banao jab box khaali ho.
- Trace dubara padho, khali input aur ek item ka case bhi.

## Practice

1. `cityOf("XXX")` `null` kyun nahi lauti? Khaali optional aur `null` mein farak kya hai caller ke liye?

:::answer
**Jawab:** `cityOf("XXX")` `null` nahi lauti. Woh khaali `Optional` lauti hai. Caller us box pe `orElse` chala sakta hai. Seedha `null` milta to agla method call `NullPointerException` de deta, kyunki reference kisi object pe hota hi nahi. `Optional` ek chhota dabba hai.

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

2. `Optional.of(null)` kya karta hai? `empty()` usse alag kyun hai? `ofNullable` kab beech ka raasta hai?

:::answer
**Jawab:** `Optional.of(null)` turant `NullPointerException` deta hai. Box banta hi nahi. `empty()` alag hai: woh sahi khaali dabba hai, exception nahi. `ofNullable` beech ka raasta hai. Argument `null` ho to empty, warna `of` ki tarah box. `of` ka matlab hai value pehle se asli hai.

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

3. `orElse("unknown")` BLR pe Bengaluru kyun deta hai aur XXX pe unknown kyun? `get()` khaali box pe kya karta hai?

:::answer
**Jawab:** `orElse("unknown")` bhare box pe andar ki value deta hai aur khaali box pe default. Isliye BLR pe `Bengaluru` aata hai aur XXX pe `unknown`. `get()` khaali box pe `NoSuchElementException` phenkta hai, kyunki uske paas default hai hi nahi. `orElse` dabbe ko ordinary `String` bana deta hai.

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
Optional null ki jagah kya karta hai?
---
`null` gayab value hai, lekin return type `String` use dikhata nahi. Caller check bhool jaata hai aur `NullPointerException` aa jaata hai. `Optional<String>` bolta hai ki value ho sakti hai aur nahi bhi. `cityOf` known code pe naam deti hai aur unknown pe khaali box. `"BLR".equals(code)` null code pe crash nahi karta.
:::

:::qa
of, empty, aur orElse ka kaam kya hai?
---
`Optional.of` box mein asli value rakhta hai. `null` doge to turant exception aayegi. `Optional.empty` khaali box hai, `XXX` jaisa unknown. `ofNullable` null ko khaali box bana deta hai aur baaki value ko `of` ki tarah rakhta hai. Sample ko `ofNullable` ki zaroorat nahi, kyunki dono raaste alag likhe hain.
:::

:::qa
Optional ko field kyun nahi banana chahiye?
---
Field `null` ho sakti hai aur andar ka optional khaali bhi ho sakta hai. Ek missing ke do roop ho jaate hain. `Optional` return ke liye socha gaya hai, jahan method "nahi mila" bolti hai. Woh serialize hone wala simple field bhi nahi hai. Class mein sheher hamesha ho to seedha `String` rakho.
:::

:::qa
orElse aur orElseGet mein farak kya hai?
---
`orElse` ka argument call se pehle ban jaata hai. `orElse(slowLookup())` tab bhi lookup karega jab box mein pehle se sheher ho. Sasta literal, jaise `unknown`, isme theek hai. Mehanga kaam har call pe jaayega, chahe result phekaa jaaye. `orElseGet` supplier leta hai, ek lambda jo tab chalta hai jab box khaali ho.
:::

:::qa
java.util.Date ki jagah LocalDate kyun hai?
---
`Date` purani class hai. Month 0 se 11 tak tha, December 11. Object mutable hai, isliye ek hissa badlega to doosra hissa wahi object pakad kar badlav dekh lega. `LocalDate.of(2026, 12, 5)` mein 12 December hai. Object badalta nahi. `plusDays` naya din deta hai, purana wahi rehta hai. Time chahiye to `LocalDateTime`. Zone chahiye to `ZonedDateTime`.
:::

## Problems

Ab yeh padho. Yeh is chapter ke official pages hain.

1. [Optional](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Optional.html)
2. [Date time](https://docs.oracle.com/javase/tutorial/datetime/iso/index.html)
3. [LocalDate](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/time/LocalDate.html)
4. [LocalDateTime](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/time/LocalDateTime.html)
5. [Period and duration](https://docs.oracle.com/javase/tutorial/datetime/iso/period.html)
6. [The time package](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/time/package-summary.html)
