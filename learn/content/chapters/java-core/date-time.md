---
title: Date aur time
slug: date-time
section: java-core
description: LocalDate aur LocalTime calendar values hain jo of se banti hain, aur Period.between mahine ginta hai.
tags: [localdate, localtime, period]
template: concept
---

## Why it matters

Purani `java.util.Date` class calendar ki tareekh, millisecond instant, aur time zone sab ko ek saath mila deti thi, isliye uske zyada tar methods ab deprecated hain. `java.time` package in sab ko alag-alag rakhta hai: term ki tareekh `LocalDate` hai, lab khulne ka waqt `LocalTime` hai, aur do tareekhon ke beech ka gap `Period` hai. Interview mein aapse test ke andar `now()` ke bajaye `of(...)` use karne ki ummeed ki jaati hai. Asli job mein attendance ki tareekh 9 December 2026 aur lab khulne ka waqt 09:30 har machine par bilkul same output deta hai.

## Definition

`LocalDate` saal, mahine, aur din ko rakhta hai—bina ghadi aur bina time zone ke. `LocalTime` sirf ghante aur minute rakhta hai, bina tareekh ke, jabki `Period` saal, mahino, aur dino ki calendar lambai dikhata hai. Fixed values aap `of` ya `between` se banate hain, aur aise sample mein kabhi computer ki ghadi nahi padhte jahan har run par wahi exact output chahiye ho. English mein inhe `java.time` types kehte hain.

Chhota example: `LocalDate.of(2026, 12, 9)` `2026-12-09` print karta hai, aur iska day of week `WEDNESDAY` hota hai.

## How it works

### Ek fixed din

`LocalDate.of(2026, 12, 9)` ka matlab 9 December 2026 hai—yahan December `12` hai, `11` nahi. Purane `Calendar` mein mahine `0` se `11` tak ginte the, jabki `java.time` mein `1` se `12` tak hote hain, jisse off-by-one galti khatam ho jaati hai. `LocalDate` par `toString()` chalane se ISO-8601 format (`YYYY-MM-DD`) milta hai, jo bilkul stable rehta hai aur seedha print kiya ja sakta hai.

`getDayOfWeek()` `java.time.DayOfWeek` enum ki value return karta hai, jo yahan `WEDNESDAY` print hoti hai. Dhyaan rahe ki yeh Java ka built-in enum hai, woh `Day` enum nahi jo aapne enums chapter mein banaya tha—dono enums hain, lekin unke types alag hain, isliye jahan `DayOfWeek` chahiye wahan apna `Day.TUE` pass nahi kar sakte.

`LocalTime.of(9, 30)` subah 9:30 dikhata hai aur `09:30` print hota hai, bina kisi tareekh ke. Agar aapko tareekh aur waqt dono saath chahiye toh `LocalDateTime` hota hai, aur agar `Asia/Kolkata` jaisa time zone bhi chahiye toh `ZonedDateTime` hota hai. Jo tests server ke time zone par depend nahi karne chahiye, woh `LocalDate` aur `LocalTime` par hi rehte hain.

### Ek gap

`Period.between(start, end)` start tareekh se end tareekh tak ka calendar gap ginta hai. 1 January 2026 se 1 March 2026 tak `getMonths()` `2` deta hai aur days field `0` rehta hai kyunki dono tareekhein mahine ki pehli tareekh hain. Agar beech mein saal badal jaaye toh savdhan rahein: 1 January 2025 se 1 March 2026 tak ka period 1 saal aur 2 mahine hota hai, jisme `getMonths()` phir bhi `2` hi dega—total mahine jaanne ke liye `toTotalMonths()` call karna hota hai. Yeh example ek hi saal ke andar hai, isliye `getMonths()` poora gap batata hai.

`Period` koi stopwatch nahi hai; seconds aur nanoseconds mein waqt naapne ke liye `Duration` hota hai. Lab ke do ghante `Duration` hain, jabki term ke do mahine `Period` hain, aur inhe aapas mein milana type error hai.

Is site par chalne wale kisi bhi program mein `LocalDate.now()`, `LocalTime.now()`, ya `Instant.now()` call mat karein, kyunki uska output har din badal jayega aur build exact text match nahi kar payega. Values hamesha `of` se banayein; production code mein `now(clock)` use kiya jata hai taaki tests mein ek fixed clock pass ki ja sake.

| | LocalDate | LocalTime | Period |
| --- | --- | --- | --- |
| Kya hai | Calendar din | Din ka waqt | Calendar gap |
| Syntax | `LocalDate.of(2026, 12, 9)` | `LocalTime.of(9, 30)` | `Period.between(start, end)` |
| Kab use karo | Attendance, term ki tareekh | Mess khulna, lab slot | Do tareekhon ke beech mahine |
| Speed ya memory | Chhoti immutable value | Chhoti immutable value | Saal, mahine, aur din alag store |
| Common pitfall | Month 0, jaise purana Calendar | Test mein now() call karna | getMonths() saal ko chhod dena |

Calendar ke din ke liye `LocalDate`, bina tareekh wale waqt ke liye `LocalTime`, aur mahino ka gap ginne ke liye `Period.between` chunein. `Date` aur `Calendar` ko sirf purane code ko samajhne ke liye chhod dein, naye code mein mat likhein.

Yeh saari `java.time` classes immutable hoti hain, yani `plusDays` ek naya `LocalDate` object return karta hai aur purane `term` object ko nahi badalta—woh 9 December hi rehta hai.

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

`of` pehle saal, phir mahina, phir din leta hai. December 12 hai. Printed date ISO text hai. 9 December 2026 Wednesday hai. Enum ka `toString` uppercase naam hai. `LocalTime.of(9, 30)` ghante ko pad karta hai. January se March do mahine hain. Dono din pehle hain. Isliye period ka day part zero hai. `getMonths()` 2 hai.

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
