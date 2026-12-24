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

Ek fixed tareekh, uska weekday, ek waqt, aur do mahine ka gap. Print hone wali chaaron lines guess karo.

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

`LocalDate.of(2026, 12, 9)` saal, mahina (`12` yani December), aur din leta hai, aur ISO-8601 format (`2026-12-09`) mein print hota hai. `getDayOfWeek()` `DayOfWeek.WEDNESDAY` return karta hai, jiska `toString()` `WEDNESDAY` print karta hai. `LocalTime.of(9, 30)` hour ko pad karke `09:30` print karta hai, aur 1 January se 1 March tak ka `Period.between` `2` mahine aur `0` din deta hai, isliye `gap.getMonths()` `2` return karta hai.

Agle example mein `plusDays(1)` ek naya `LocalDate` object return karta hai aur `term` ko bina badle chhod deta hai.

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

Ek din jodne se `2026-12-10` ek naye `LocalDate` object ke roop mein milta hai, jabki `term` `2026-12-09` hi rehta hai kyunki `java.time` classes immutable hoti hain.

Khud try karo. `Period.between(LocalDate.of(2026, 1, 1), LocalDate.of(2026, 3, 1))` ke liye `getMonths()` kya return karega?

:::answer
Yeh `2` return karega. 1 January se 1 March tak poora 2 mahine aur 0 din ka antar hai, isliye `getMonths()` months field (`2`) return karta hai—yeh calendar mahino ki ginti hai, dino ki nahi.
:::

## Common mistakes

- Test ya example mein `LocalDate.now()` call karna aur yeh ummeed rakhna ki output har din ek jaisa rahega.
- Month `1` ko February samajh lena (purane `Calendar` ki zero-based aadat) jabki `java.time` mein `1` January hai.
- Kai saalon ke gap par `getMonths()` use karna aur saal field bhool jana (jab saal shamil karne hon toh `toTotalMonths()` use karein).
- Yeh ummeed rakhna ki `LocalDate` mein time zone hota hai—jab time zone chahiye ho toh `ZonedDateTime` use karein.
- Naye calendar fields ke liye `java.time` ke bajay purana `java.util.Date` use karna.
- `Period` (calendar saal, mahine, din) aur `Duration` (seconds aur nanoseconds) ko aapas mein mix karna.

## Summary

- **`LocalDate`:** `LocalDate.of(2026, 12, 9)` 9 December 2026 ko dikhata hai aur `2026-12-09` print hota hai.
- **Weekday:** `getDayOfWeek()` `WEDNESDAY` jaisa `DayOfWeek` enum constant return karta hai.
- **`LocalTime`:** `LocalTime.of(9, 30)` bina tareekh ya time zone ke `09:30` print karta hai.
- **`Period`:** `Period.between(start, end)` calendar saal, mahine, aur din ginta hai (January 1 se March 1 tak `2` mahine).
- **Deterministic tests:** `now()` ke bajay `of(...)` se fixed values banayein ya production mein `Clock` inject karein.

Agle chapter mein aap Generics (`<T>`) seekhenge, jisse classes aur collections compile time par hi element types ki suraksha tay kar sakti hain.

## Practice

1. `LocalDate.of(2026, 12, 9)` aur `getDayOfWeek()` kya print karenge?

:::answer
Yeh `2026-12-09` aur `WEDNESDAY` print karenge. `LocalDate.of` `(year, month, day)` leta hai jahan mahine 1-based hote hain (`12` yani December), ISO-8601 `YYYY-MM-DD` format mein print hota hai, aur `getDayOfWeek()` `DayOfWeek` enum constant `WEDNESDAY` deta hai.
:::

2. `Period.between(LocalDate.of(2026, 1, 1), LocalDate.of(2026, 3, 1))` ke liye `getMonths()` kya hoga, aur tests ko seedhe `now()` call kyun nahi karna chahiye?

:::answer
`getMonths()` `2` hoga kyunki dono tareekhein mahine ki pehli tareekh par hain aur 2 mahine door hain. Tests ko seedhe `now()` call nahi karna chahiye kyunki `now()` system clock aur time zone par depend karta hai, jisse output har din badal jayega; uski jagah `of(...)` ya fixed `Clock` use karein.
:::

## Interview Q&A

:::qa
Naye code mein `java.util.Date` se kyun bachna chahiye?
---
`java.util.Date` ek saaf calendar tareekh ke bajay milliseconds mein instant rakhta hai, aur uske zyada tar calendar methods deprecated aur confusing hain. `java.time` inhe saaf tareeke se `LocalDate`, `LocalTime`, `Period`, aur `Duration` mein baant-ta hai, aur saari classes immutable hoti hain.
:::

:::qa
`LocalDate` mein December `12` kyun hai jabki `Calendar` mein `11` hota tha?
---
`java.time` mein mahine `1` se `12` tak hote hain jo aam calendar se match karte hain, jabki purani `Calendar` API `0` se `11` ginti thi (`Calendar.DECEMBER == 11`). `LocalDate.of` mein `0` pass karne par `DateTimeException` aata hai, jisse classic off-by-one bugs khatam ho jate hain.
:::

:::qa
`Period.getMonths()` saal badalne par kya chhod sakta hai?
---
`Period` saal, mahine, aur din ko alag-alag fields mein rakhta hai. 1 January 2025 se 1 March 2026 tak ka period 1 saal aur 2 mahine hota hai, isliye `getMonths()` ab bhi `2` hi return karega—`14` nahi. Jab saalon ko mila kar total mahine chahiye hon, tab `toTotalMonths()` call karein.
:::

:::qa
Tests aur fixed examples mein `now()` se kyun bachna chahiye?
---
`LocalDate.now()` machine ki current ghadi aur time zone padhta hai, isliye exact output check karne wala koi bhi test agle din ya doosre region mein fail ho jayega. Examples mein `of(...)` se fixed values banayein, aur production code mein `LocalDate.now(clock)` ke zariye `Clock` inject karein taaki tests fixed clock de sakein.
:::

:::qa
`Period` aur `Duration` mein kya farak hai?
---
`Period` calendar-based lambai (saal, mahine, din) ko dikhata hai, jabki `Duration` exact time-based lambai (seconds aur nanoseconds) ko dikhata hai. Term ke do mahine `Period` hain aur lab ke do ghante `Duration`—Java inhe alag rakhta hai kyunki har mahine mein seconds ki ginti ek jaisi nahi hoti.
:::
