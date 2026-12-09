---
title: Date aur time
slug: date-time
section: java-core
description: LocalDate aur LocalTime calendar values hain jo of se banti hain. Period.between mahine ginta hai. Test kabhi now call nahi karta.
tags: [localdate, localtime, period]
template: concept
---

## Why it matters

`java.util.Date` calendar day ko millisecond instant aur time zone se milata tha, aur uske zyada tar methods deprecated hain. `java.time` ideas ko alag karta hai. Term ki tareekh `LocalDate` hai. Mess khulne ka waqt `LocalTime` hai. Do tareekhon ke beech ka gap `Period` hai. Interviewer test mein `of` chahta hai, `now` nahi. Asli job mein: attendance ki tareekh 9 December 2026 hai, aur lab 09:30 pe khulta hai, har machine pe, wahi printed lines.

## Definition

`LocalDate` saal, mahina, aur din hai, bina ghadi aur bina zone ke. `LocalTime` ghanta aur minute hai, bina tareekh ke. `Period` saal, mahine, aur dino mein lambai hai. Aap inhe `of` ya `between` se banate ho. Aap us computer ki ghadi nahi padhte sample ke andar jise har run pe wahi text print karna hai.

Hostel ke notice board pe chhapi timetable socho. Tareekh aur khulne ka waqt kagaz pe likha hai. Woh isliye nahi badalte ki padhne wale ne ghadi dekhi. `LocalDate.now()` woh ghadi hoti. Yeh chapter use call nahi karta.

Chhota example: `LocalDate.of(2026, 12, 9)` `2026-12-09` print karta hai. Uska day of week `WEDNESDAY` hai.

## How it works

### Ek fixed din

`LocalDate.of(2026, 12, 9)` 9 December 2026 hai. Mahina 12 hai, 11 nahi. `java.time` ke mahine 1 se 12 hain. Purane `Calendar` ke mahine 0 se 11 the, aur woh off-by-one `Calendar` ko chhodne ki wajah hai. `LocalDate` ka `toString` ISO-8601 hai: saal, mahina, din, dashes ke saath. Woh string stable hai. Aap use print kar sakte ho.

`getDayOfWeek()` `java.time.DayOfWeek` ka enum return karta hai. Print `WEDNESDAY` deta hai. Woh enum platform ka hai, enums chapter ka `Day` nahi. Dono enums hain. Naam alag types hain. Jahan `DayOfWeek` chahiye wahan apna `Day.TUE` mat bhejo.

`LocalTime.of(9, 30)` saade nau hai. `toString` `09:30` hai. Koi tareekh judi nahi. Tareekh jodna `LocalDateTime` hota, jo is sample ko nahi chahiye. Zone, jaise Asia/Kolkata, `ZonedDateTime` hota. Jo test server ke zone pe na tike, woh `LocalDate` aur `LocalTime` pe rehta hai.

### Ek gap

`Period.between(start, end)` start tareekh se end tareekh tak calendar gap ginta hai. 1 January 2026 se 1 March 2026 tak `getMonths()` 2 hai. Days field 0 hai, kyunki dono tareekhein mahine ki pehli hain. `getMonths()` total months nahi hai agar saal beech mein hon. 1 January 2025 se 1 March 2026 tak period 1 saal aur 2 mahine hai, aur `getMonths()` phir bhi 2 hai. `toTotalMonths()` woh number hai jab saal ginen. Yeh sample ek saal ke andar rehta hai, isliye `getMonths()` 2 hai aur wahi poora gap hai.

`Period` stopwatch nahi hai. Stopwatch seconds aur nanos ka `Duration` hai. Lab ke do ghante `Duration` hain. Term ke do mahine `Period` hain. Inhe milana type error hai, aur do types hone ka yahi matlab hai.

Is site ke program mein `LocalDate.now()`, `LocalTime.now()`, ya `Instant.now()` call mat karo. Output har din badlega, aur build exact text compare karti hai. Value `of` se banao. Production mein `now(clock)` ek clock ke saath, jise test mein set kar sako, wahi idea ka bada roop hai. Yeh chapter sirf `of` dikhata hai.

| | LocalDate | LocalTime | Period |
| --- | --- | --- | --- |
| Kya hai | Calendar din | Din ka waqt | Calendar gap |
| Syntax | `LocalDate.of(2026, 12, 9)` | `LocalTime.of(9, 30)` | `Period.between(start, end)` |
| Kab use karo | Attendance, term ki tareekh | Mess khulna, lab slot | Do tareekhon ke beech mahine |
| Speed ya memory | Chhoti immutable value | Chhoti immutable value | Saal, mahine, aur din alag store |
| Common pitfall | Month 0, jaise purana Calendar | Test mein now() call karna | getMonths() saal ko chhod dena |

Kaun sa chunoon? Calendar ka din `LocalDate` hai. Bina din ki ghadi `LocalTime` hai. Mahino ki ginti `Period.between` hai. `Date` aur `Calendar` us code ke liye chhodo jo aap padh rahe ho, jo aap likh rahe ho uske liye nahi.

Yeh classes immutable hain. `plusDays` nayi tareekh return karta hai. Purani ko nahi badalta. Sample ko `plusDays` nahi chahiye. Jo tareekh aapne banayi woh 9 December rehti hai.

## Example

Ek tareekh, uska weekday, ek waqt, aur do mahine ka gap. Chaar lines guess karo.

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

`of` pehle saal, phir mahina, phir din leta hai. December 12 hai. Printed date ISO text hai. 9 December 2026 Wednesday hai, aur enum ka `toString` uppercase naam hai. `LocalTime.of(9, 30)` ghante ko pad karta hai. January se March do mahine hain, aur dono din pehle hain, isliye period ka day part zero hai aur `getMonths()` 2 hai.

`plusDays` nayi tareekh deta hai. Purani value wahi rehti hai.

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

Ek din jodne se 10 December banta hai, naye object pe. `term` ab bhi 9 December hai. `LocalDate` immutable hai. `now()` is program mein bhi nahi hai.

Khud try karo. `LocalDate.of(2026, 1, 1)` se `LocalDate.of(2026, 3, 1)`. `getMonths()` kya return karta hai?

:::answer
2. Start shuruat hai aur end March ki pehli hai, do mahine baad. Day fields milte hain, isliye period do mahine aur zero din hai. getMonths() woh month field return karta hai, jo 2 hai. Yeh dino ki ginti nahi hai.
:::

## Common mistakes

- Sample mein `LocalDate.now()` call karke kal ka output aaj expect karna.
- Month 1 ko February maan lena, jo purana `Calendar` rule tha.
- Saal ki boundary ke paar `getMonths()` use karke year field bhool jaana.
- `LocalDate` ke andar time zone store karna. Uske paas zone nahi hai.
- Naye attendance field ke liye `java.util.Date` use karna.
- Jahan sawal calendar months ka ho wahan `Duration` print karna.

## Summary

- **LocalDate.** `of(2026, 12, 9)` 9 December hai. Print `2026-12-09` hai.
- **Weekday.** Us tareekh pe `getDayOfWeek()` `WEDNESDAY` print karta hai.
- **LocalTime.** `of(9, 30)` `09:30` print karta hai. Koi tareekh judi nahi.
- **Period.** January se March 2 mahine hain. `getMonths()` woh field padhta hai.
- **Ghadi.** Test value banata hai. Woh `now()` call nahi karta.

Aage woh tareekhein file mein baith sakti hain. `Path` aur `Files` text padhte aur likhte hain.

## Practice

1. `LocalDate.of(2026, 12, 9)` kya print karta hai, aur `getDayOfWeek()` kya print karta hai?

:::answer
2026-12-09, phir WEDNESDAY. of saal, mahina, din leta hai, aur month 12 December hai. toString dashes wala ISO form hai. Weekday enum apna uppercase naam print karta hai. Mahina zero-based nahi hai. Month 1 January hota, February nahi.
:::

2. `Period.between` 1 January 2026 se 1 March 2026. `getMonths()` kya hai, aur test `now()` call kyun nahi kar sakta?

:::answer
getMonths() 2 hai. Tareekhein do mahine door hain aur mahine ka din milta hai, isliye period ka month field 2 hai. now() machine ki ghadi padhta hai, isliye printed date har din badlegi aur expected output nahi milega. Tareekh of se banao.
:::

## Interview Q&A

:::qa
Naye field ke liye java.util.Date kyun nahi?
---
Date milliseconds ka instant hai, aur uske calendar methods deprecated aur confusing hain. Term ki tareekh ko time zone ya time of day nahi chahiye. LocalDate saal, mahina, aur din store karta hai. LocalTime ghadi ka waqt store karta hai. Period calendar gap store karta hai. Types aapko galti se time zone jodne se rokte hain. Naya attendance code java.time use karta hai.
:::

:::qa
Yahan month 12 December kyun hai, jab Calendar 11 use karta tha?
---
java.time ke mahine 1 se 12 hain, wahi numbers jo log form pe likhte hain. Calendar.DECEMBER 11 tha kyunki woh API zero se ginta tha. LocalDate.of(2026, 12, 9) 9 December 2026 hai, aur printed form 2026-12-09 hai. 0 pass karna DateTimeException throw karta hai. Off-by-one woh bug hai jo aap Calendar chhodte waqt peeche chhodte ho.
:::

:::qa
getMonths kya chhod deta hai?
---
Period saal, mahine, aur din alag store karta hai. getMonths() sirf months field hai. 1 January 2025 se 1 March 2026 tak years field 1 hai aur months field 2 hai, isliye getMonths() phir bhi 2 hai. toTotalMonths() saal ko andar jodta hai. Yeh sample 2026 ke andar rehta hai, January se March, isliye months field poora jawab hai aur woh 2 hai.
:::

:::qa
Sample mein now() kyun mana hai?
---
Build exact output compare karti hai. LocalDate.now() us din pe depend karta hai jis din program chalta hai, aur machine ke zone pe. Kal line alag hogi aur chapter fail hoga. of(2026, 12, 9) har run mein wahi value hai. Production code jise asli din chahiye, Clock lena chahiye taaki test fixed clock de sake. Yeh chapter sirf fixed value dikhata hai.
:::

:::qa
Period aur Duration mein farak kya hai?
---
Period calendar fields hain: saal, mahine, aur din. Duration seconds aur nanoseconds ki lambai hai. Term ke do mahine Period hain, aur January se March ke liye getMonths() 2 hai. Lab ke do ghante Duration hain. Aap unhe ek hi unit ki tarah nahi jod sakte, kyunki mahine ke seconds fixed nahi hote. Jo type sawal se mile, woh lo.
:::
