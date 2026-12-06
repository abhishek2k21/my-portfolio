---
title: Optional & Date-Time
slug: optional-datetime
section: java-core
description: Optional instead of null, and java.time dates that do not use now().
tags: [optional, date-time]
---

## Introduction

Abhishek, ek code `BLR` sheher Bengaluru hai. Code `XXX` kisi sheher pe nahi hai. Purana tarika `null` lautana hai. Bhool se us `null` pe method call ho to `NullPointerException` aata hai. `Optional` us missing ko type ka hissa bana deta hai. Box mein value hai, ya box khaali hai. Dono haalat method ke return mein dikhti hain.

Doosra hissa tareekh ka hai. Padhai 5 December 2026 se hai. Exam 5 January 2027 ko hai. Beech ka gap ek mahina hai, extra din nahi. `java.time` yeh gap seedha nikalta hai. Purani `java.util.Date` is kaam ke liye mat uthao. Woh mutable hai, aur usme month 0 se shuru hota tha. December wahan 11 tha. `LocalDate` mein December 12 hai.

Is chapter mein `now()` nahi hai. Aaj ki tareekh har din badalti hai, lesson ka output kal jhoot ho jaata. Dono tareekhein `of` se fixed hain. Optional wala program do lines deta hai: `Bengaluru` aur `unknown`. Date wala program teen lines: `1`, `0`, aur `2026-12-05`. Pehle socho, phir chalao.

Backend mein repository aksar kehti hai: is id ki row nahi mili. Wahan `Optional` return hota hai. Schedule, invoice ki date, exam ki date, yeh `LocalDate` pe rehti hain. Dono tools is chapter mein hain kyunki dono "missing ya galat value" se bachate hain. Ek null se, doosra purani date class se.

## 1. Optional

:::company
name: Swiggy
hi: Swiggy yeh khule mein karta hai: customer khana order karta hai, restaurant accept karta hai, aur delivery partner wahi order le jaata hai. Diagram yahi dikhata hai: station code se sheher dhoondhe aur missing code pe khaali Optional de.
en: Swiggy looks up a city from a station code and return an empty Optional when the code is missing. In public, a customer places a food order, the restaurant accepts it, and a delivery partner carries that order.
:::

:::steps
title: Station code lookup
subtitle: Jaise Swiggy ek code se sheher dhoondhe
nodes: Code | Optional | City
captions: BLR or XXX | box | name or unknown
pill: ok | found or unknown
step: 1. Code aata hai | BLR box mein Bengaluru rakhta hai | focus: 0
step: 2. Missing code | XXX khaali box pe unknown deta hai | focus: 1
step: 3. City | "Station code lookup" mein City aakhri stop hai, Optional ke baad. Neeche likha "name or unknown" batata hai ki is stop pe kya dekhna hai: City ka matlab yahan name or unknown hai. | focus: 2
:::

### 1.1 The null problem

:::steps
title: The null problem
subtitle: Jaise The null problem ko chhote example se trace karo
nodes: null | .length() | String | cityOf
captions: shuru | check | result | edge
pill: ok | trace
step: 1. null | ka matlab hai reference kisi object pe nahi hai. | focus: 0
step: 2. .length() | Empty string usse alag hai. | focus: 1
step: 3. String | Empty string ek object hai. | focus: 2
step: 4. cityOf | Yeh aap pehle padh chuke ho. | focus: 3
:::

`null` ka matlab hai reference kisi object pe nahi hai. Empty string usse alag hai. Empty string ek object hai. `null` pe `.length()` crash karta hai. Yeh aap pehle padh chuke ho. Problem yeh hai ki method ka return type `String` ho to caller ko yaad rakhna padta hai: yeh `null` ho sakta hai. Type us yaad ko nahi dikhata. Signature dono haalat mein `String` hi kehta hai.

`cityOf` ka kaam sheher ka naam dena hai jab code pata ho. `XXX` pata nahi hai. `null` lauta dete to `main` ko har call pe check likhna padta. Ek jagah check bhool gaye, program fat jaata hai. `Optional<String>` lautaane se method yeh bolti hai: result mil bhi sakta hai aur nahi bhi. Caller `orElse` jaisa method use karta hai. Bhool ab bhi ho sakti hai, `get` se, lekin seedha raasta `orElse` hai jo khaali box pe default de deta hai.

`"BLR".equals(code)` constant ko left pe rakhta hai. Agar `code` khud `null` ho, to yeh `equals` false dega, crash nahi karega. `code.equals("BLR")` null code pe fat jaata. Sample `main` null nahi bhejta. Phir bhi yahi form rakho jab string compare karo aur doosri side bahar se aaye. Unknown code `empty` optional deta hai. Known code box ke andar `"Bengaluru"` rakhta hai.

Optional har null ki jagah nahi hai. Local variable jo aapne abhi `new` se banaya, uspe optional ka kagaz extra hai. Optional tab hai jab value gayab ho sakti hai aur woh gayab hona aap caller ko batana chahte ho. Sheher ka code isi category mein hai.

### 1.2 of, empty, orElse

`Optional.of("Bengaluru")` box mein value rakhta hai. Value `null` nahi honi chahiye. `Optional.of(null)` turant `NullPointerException` deta hai. Jab aapke paas asli naam ho, `of` use karo. Woh galti pakadta hai agar naam galti se null ho.

`Optional.empty()` khaali box hai. `XXX` ke liye yahi return hota hai. Khaali box aur `of(null)` ek cheez nahi hain. Doosra crash hai. Pehla sahi "nahi mila" hai. `Optional.ofNullable(name)` beech ka form hai: name null ho to empty, warna box. Sample use nahi karta, kyunki dono raaste saaf hain. `of` jab value pakki ho. `empty` jab na ho. `ofNullable` tab jab aapke haath mein ek variable ho jo null ho sakta hai aur aap use box mein daalna chahte ho.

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

Dono lines `orElse` ke baad ki value hain. Optional khud print nahi hota. `Optional[Bengaluru]` jaisa debug text is program mein nahi hai, kyunki humne box ko `orElse` se khol liya. `main` do codes bhejta hai. Teesra code bhi `XXX` ki tarah unknown hoga, jab tak aap `if` mein use na jodo. Method ek sheher jaanti hai. Baaki codes khaali box hain.

```bash
javac OptionalDemo.java
java OptionalDemo
```

`orElse` ke baad result ordinary `String` hai. Uspe aap length le sakte ho. Khaali optional pe length lene se pehle `orElse` ya koi aur kholna zaroori hai. Box pe `.length()` nahi hota. Andar ki string pe hota hai.

## 2. Do not overuse Optional

:::company
name: Netflix
hi: Netflix yeh khule mein karta hai: viewer play dabata hai aur woh title stream hona shuru hota hai. Diagram yahi dikhata hai: optional ko sirf method ke return pe rakhe, ticket ke field pe nahi.
en: Netflix keeps Optional on a method return and keep a ticket field as a plain value. In public, a viewer presses play and that title starts streaming.
:::

:::steps
title: Box on the result
subtitle: Jaise Netflix missing city sirf result mein dikhaye
nodes: Call | Return | Field
captions: city code | Optional | plain text
pill: warn | field pe box nahi
step: 2. Return pe box | Caller ko pata chale sheher mila ya nahi | focus: 1
step: 3. Field seedha | Ticket ka sheher Optional mein mat daalo | focus: 2
step: 1. Call | "Box on the result" mein Call pehla stop hai, Return se pehle. Neeche likha "city code" batata hai ki is stop pe kya dekhna hai: Call ka matlab yahan city code hai. | focus: 0
:::

### 2.1 Not for fields

:::steps
title: Not for fields
subtitle: Jaise Not for fields ko chhote example se trace karo
nodes: Optional | Optional<String> city | null | String
captions: shuru | check | result | edge
pill: ok | trace
step: 1. Optional | return type ke liye bana hai. | focus: 0
step: 2. Optional<String> city | Class ke andar rakhoge to do tareeke se missing ban jaati hai. | focus: 1
step: 3. null | Field khud ho sakti hai, aur field ke andar ka optional khaali ho sakta hai. | focus: 2
step: 4. String | Padhne wala dono ko alag check karega. | focus: 3
:::

`Optional` return type ke liye bana hai. JDK ki salah yahi hai. Field mein mat rakho. Class ke andar `Optional<String> city` rakhoge to do tareeke se missing ban jaati hai. Field khud `null` ho sakti hai, aur field ke andar ka optional khaali ho sakta hai. Padhne wala dono ko alag check karega. Ek missing ke liye do haalat galti hai.

`Optional` serialize hone ki pehchan nahi rakhta. Jo objects save hote hain, unke fields mein yeh box uljhan banata hai. Har object ek extra box bhi banata hai, chahe value hamesha ho. Jab value hamesha honi chahiye, seedha `String` rakho. Jab value gayab ho sakti hai field pe, to `null` ko apne rules se handle karo, ya khaali string ka matlab likh kar rakho, jo bhi domain sahi ho. Method ke return mein `Optional` lao jab caller ko "nahi mila" dikhana ho.

Parameter mein bhi `Optional` kam hi rakho. Caller ko box bana kar dena padta hai ek aam value ke liye. Seedha `String code` lo, jaise `cityOf` leti hai. Return pe box do. Is split se call chhoti rehti hai aur missing sirf result mein dikhti hai.

`get` ko bina check ke mat sikho. Interview mein log `isPresent` phir `get` likhte hain. Woh chalega, lekin `orElse`, `orElseGet`, ya `ifPresent` aksar chhote hain. `ifPresent` tab jab khaali hone pe kuch karna hi na ho. Sample ko default chahiye, isliye `orElse` hai. Field wale optional ko "safe null" mat kehna. Woh safe tab hai jab return type ho aur caller use khole.

### 2.2 orElse versus orElseGet

Dono khaali box pe ek backup dete hain. Farak yeh hai ki backup kab banta hai. `orElse` ka argument pehle se taiyar hota hai, phir method call hoti hai. Java arguments ko call se pehle evaluate karti hai. Aap `orElse(slowLookup())` likho to `slowLookup` tab bhi chalti hai jab box mein Bengaluru pehle se ho. Mehanga kaam har baar hota hai. Result shayad phekaa jaaye, kyunki value maujood thi.

`orElseGet` ek supplier maangta hai. Woh chhota lambda hai jo value tab banata hai jab box khaali ho. `orElseGet(() -> slowLookup())` known code pe `slowLookup` ko chhedta hi nahi. Unknown code pe chalaata hai. Jab backup ek sasta constant ho, jaise `"unknown"`, `orElse` seedha aur saaf hai. Sample yahi karta hai. String literal sasti hai. Jab backup database call ho, file read ho, ya koi bhaari hisaab ho, `orElseGet` use karo taaki woh tabhi chale jab sach mein value na mili ho.

Dono methods box ko kholte hain. Dono ke baad `String` milta hai, optional nahi. `orElse` ko `null` dekar "null wapas" mat lo. Usse aap phir null pe aa jaate ho, jisse yeh chapter bach raha tha. Default asli value ho: `unknown`, khaali string agar domain use maane, ya koi number. `orElseGet` ka lambda bhi `null` return kare, to wahi problem wapas hai. Backup ko null mat banana.

> Yaad rakho: Optional return ke liye hai, field ke liye nahi. Sasta default orElse se do. Mehanga backup orElseGet se tab banao jab box khaali ho.

## 3. java.time

:::company
name: IRCTC
hi: IRCTC yeh khule mein karta hai: passenger train book karta hai aur site us booking ka PNR dikhati hai. Diagram yahi dikhata hai: journey date ko LocalDate pe rakhe aur do dinon ka gap Period se nikale.
en: IRCTC stores a journey date as a LocalDate and measure the gap with Period. In public, a passenger books a train and the site shows that booking's PNR.
:::

:::steps
title: Journey date gap
subtitle: Jaise IRCTC do journey dates ka gap nikale
nodes: Start | Period | Next
captions: fixed day | one month | later day
pill: ok | dates fixed
step: 1. Din bandho | Dono dates LocalDate.of se fixed hain | focus: 0
step: 2. Gap niklo | Mahine ka tukda 1 hai aur extra din 0 hain | focus: 1
step: 3. Next | "Journey date gap" mein Next aakhri stop hai, Period ke baad. Neeche likha "later day" batata hai ki is stop pe kya dekhna hai: Next ka matlab yahan later day hai. | focus: 2
:::

### 3.1 LocalDate

:::steps
title: LocalDate
subtitle: Jaise LocalDate ko chhote example se trace karo
nodes: LocalDate | LocalDateTime | ZonedDateTime | LocalDate.of(2026, 12, 5)
captions: shuru | check | result | edge
pill: ok | trace
step: 1. LocalDate | ek calendar ki tareekh hai. | focus: 0
step: 2. LocalDateTime | Ghadi ka time isme nahi hai. | focus: 1
step: 3. ZonedDateTime | Exam ki tareekh ke liye yahi kaafi hai. | focus: 2
step: 4. LocalDate.of(2026, 12, 5) | Jab ghante chahiye hon tab hai. | focus: 3
:::

`LocalDate` ek calendar ki tareekh hai. Din, mahina, saal. Ghadi ka time isme nahi hai. Time zone isme nahi hai. Exam ki tareekh ke liye yahi kaafi hai. Jab ghante chahiye hon tab `LocalDateTime` hai. Jab zone chahiye, jaise Bangalore ka shaam ka slot, tab `ZonedDateTime` hai. Is chapter ka program sirf din rakhta hai, isliye `LocalDate` hai.

`LocalDate.of(2026, 12, 5)` 5 December 2026 hai. Mahina 1 se 12 hai. 12 December hai, 11 nahi. Yeh woh farak hai jo purani `Date` aur `Calendar` mein logon ko off-by-one deta tha. Naye code mein `java.util.Date` mat laao. Use badalna bhi mushkil hai, kyunki woh object mutable hai: ek tareekh variable ko aap set karke badal dete ho, aur jo doosra usi object ko pakde hue hai woh badlav dekh leta hai. `LocalDate` nahi badalti. `start.plusDays(1)` naya object deta hai. `start` 5 December hi rehti hai. Sample `plusDays` call nahi karta. Rule yaad rakho jab aap gap nikalne ke baad asli exam date sambhaloge.

`LocalDate.now()` system ki aaj ki tareekh leta hai. Lesson mein use mat likhna. Kal output badal jaayega aur aapka expected output jhoot lagega. Fixed `of` se dono din bandho. Test bhi isi tarah stable rehta hai. Server ki "aaj" chahiye ho to woh ek jagah ho, har line mein `now()` faila hua na ho. Yahan woh jagah hai hi nahi.

`java.util.Date` ko `LocalDate` samajh kar mix mat karna. Purani API kisi library se aa jaaye to use border pe convert karo, andar `Date` mat ghumao. Is course ke naye programs `java.time` use karte hain.

### 3.2 Period and a formatter

:::steps
title: Period and a formatter
subtitle: Jaise Period and a formatter ko chhote example se trace karo
nodes: Period.between(start, exam) | getMonths() | getYears() | getDays()
captions: shuru | check | result | edge
pill: ok | trace
step: 1. Period.between(start, exam) | start se exam tak ka calendar gap hai. | focus: 0
step: 2. getMonths() | Saal, mahina, aur din ke tukde. | focus: 1
step: 3. getYears() | 5 December 2026 se 5 January 2027 tak ek poora mahina hai. | focus: 2
step: 4. getDays() | Din wahi 5 hai, isliye extra din 0 hain. | focus: 3
:::

`Period.between(start, exam)` start se exam tak ka calendar gap hai. Saal, mahina, aur din ke tukde. 5 December 2026 se 5 January 2027 tak ek poora mahina hai. Din wahi 5 hai, isliye extra din 0 hain. `getMonths()` mahine wala tukda deta hai, saal ko mahino mein jod kar nahi. `getYears()` alag hai. `getDays()` bache hue din hain, poore gap ko dinon mein badal kar nahi. Is sample mein saal 0 hai, mahina 1 hai, din 0 hain. Program mahina aur din print karta hai: 1 phir 0.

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

## Summary

- **1. Optional.** `null` ka matlab hai reference kisi object pe nahi hai.
- **2. Do not overuse Optional.** Class ke andar `Optional<String> city` rakhoge to do tareeke se missing ban jaati hai.
- **3. java.time.** Jab ghante chahiye hon tab `LocalDateTime` hai.
- Optional return ke liye hai, field ke liye nahi. Sasta default orElse se do. Mehanga backup orElseGet se tab banao jab box khaali ho.
- Trace dubara padho, khali input aur ek item ka case bhi.
## Practice Questions

1. `cityOf("XXX")` `null` kyun nahi lauti? Khaali optional aur `null` mein farak kya hai caller ke liye?

:::answer
**Jawab:** `cityOf("XXX")` `null` nahi lauti. Woh khaali `Optional` lauti hai. Caller us box pe `orElse` chala sakta hai. Seedha `null` milta to agla method call `NullPointerException` de deta, kyunki reference kisi object pe hota hi nahi.

`Optional` ek chhota dabba hai. Do shakal hain: andar value hai, ya dabba khaali hai. Khaali dabba bhi ek object hai. `null` ka matlab hai reference gayab hai.

`"BLR".equals("XXX")` false hai, isliye method `Optional.empty()` deti hai. Pehli line poochti hai kya result `null` hai, aur `false` aata hai kyunki dabba mila. Doosri line khaali dabba `orElse("unknown")` se kholti hai, isliye `unknown`. Teesri line `"BLR"` hai: dabbe mein `"Bengaluru"` hai, `orElse` use hi rakhta hai. Chauthi line code `null` hai. Constant `equals` ke left pe hai, comparison false, crash nahi, phir `unknown`. Paanchvi line khaali string hai. Woh `"BLR"` nahi, isliye `unknown`.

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

**Edges:** `null` code empty path pe rehta hai aur program nahi girta. Ek known code `"BLR"` hi bhara dabba hai. Khaali string bhi ek missing code hai, screen pe `"XXX"` jaisa hi `unknown`.
:::

2. `Optional.of(null)` kya karta hai? `empty()` usse alag kyun hai? `ofNullable` kab beech ka raasta hai?

:::answer
**Jawab:** `Optional.of(null)` turant `NullPointerException` deta hai. Box banta hi nahi. `empty()` alag hai: woh sahi khaali dabba hai, exception nahi. `ofNullable` beech ka raasta hai. Argument `null` ho to empty, warna `of` ki tarah box.

`of` ka matlab hai value pehle se asli hai. `empty` ka matlab hai result hi "nahi mila" hai. `ofNullable` tab use karo jab haath mein ek variable ho jo null ho sakta hai.

`try` `Optional.of(null)` bulata hai. Call wahin fail hoti hai, catch `of-null:NullPointerException` likhta hai. `Optional.empty().isPresent()` `false` hai: dabba hai, value nahi. `Optional.ofNullable(null).isPresent()` bhi `false` hai, lekin throw nahi hua. `Optional.ofNullable("Bengaluru").orElse("unknown")` value pakadta hai, isliye aakhri line `Bengaluru` hai, default nahi.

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

**Edges:** `of(null)` crash hai. `empty()` "nahi mila" ka sahi roop hai. Ek non-null naam bhara dabba banta hai. `ofNullable(null)` woh had hai jahan null variable empty ban jaata hai, exception nahi.
:::

3. `orElse("unknown")` BLR pe Bengaluru kyun deta hai aur XXX pe unknown kyun? `get()` khaali box pe kya karta hai?

:::answer
**Jawab:** `orElse("unknown")` bhare box pe andar ki value deta hai aur khaali box pe default. Isliye BLR pe `Bengaluru` aata hai aur XXX pe `unknown`. `get()` khaali box pe `NoSuchElementException` phenkta hai, kyunki uske paas default hai hi nahi.

`orElse` dabbe ko ordinary `String` bana deta hai. `get` bhi kholta hai, lekin khaali hone pe woh normal jawab nahi, failure hai.

`cityOf("BLR")` `"Bengaluru"` rakhta hai, `orElse` wahi string deta hai, pehli line `Bengaluru`. `cityOf("XXX")` empty hai, isliye `orElse` `"unknown"` deta hai. `try` dubara `cityOf("XXX").get()` bulata hai. Element nahi hai, catch chalta hai, teesri line `get:NoSuchElementException`. Exception pakdi gayi, isliye process phir bhi theek se khatam hota hai.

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

**Edges:** Ek bhara box apna sheher deta hai, default nahi. Khaali box `orElse` se `unknown` likhta hai. `get` khaali pe throw karta hai, yahi had hai. Default `null` doge to caller ke haath `null` wapas aa jaayega. Yeh run aisa nahi karta.
:::

4. `Optional` field mein rakhna kyun theek nahi maana jaata? Do missing haalat ka matlab kya hai?

:::answer
**Jawab:** Field mein `Optional` rakhna theek nahi maana jaata, kyunki ek missing sheher ki do shakal ban jaati hain. Field khud `null` ho sakti hai, aur field ke andar ka dabba khaali bhi ho sakta hai. Padhne wale ko dono check karne padte hain, aur ek check bhool jaata hai.

`Optional` return ke liye hai: method bolti hai result gayab ho sakta hai. Field storage hai. Storage pehle se null ho sakti hai. Doosri khaali shakal usi baat ke liye doosra check hai.

`blank.city` kabhi set nahi hua, pehli line `true` hai, field khud `null` hai. `emptyBox.city` asli `Optional.empty()` hai, `isPresent()` chal sakta hai aur `false` likhta hai. Yeh doosri tarah ki missing hai. `filled.city` mein `"BLR"` hai, `orElse` `BLR` likhta hai. `blank.city` pe `isPresent` bulaoge to throw hoga, kyunki box hai hi nahi, sirf null field hai.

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

**Edges:** `null` field aur khaali dabba dono "sheher nahi" hain. Ek bhara box `BLR` likhta hai. Khaali dabba kholna safe hai. Had yeh hai ki null field pe method call `NullPointerException` hai. Return wala `Optional` yahi gadbadi method ki boundary pe dikhane ke liye hai, field ke do roop banane ke liye nahi.
:::

5. `orElse(slowLookup())` value maujood hone pe bhi lookup kyun chala sakta hai? `orElseGet` usse kaise bachata hai?

:::answer
**Jawab:** `orElse(slowLookup())` value maujood hone pe bhi lookup chala sakta hai, kyunki Java method mein ghusne se pehle har argument bana leti hai. `orElseGet` supplier leta hai aur use tabhi bulata hai jab box khaali ho. Bhara box us kaam ko chhedta hi nahi.

Supplier yahan ek lambda hai jo backup usi waqt banata hai jab use poocha jaaye. `orElse` backup pehle se bana hua maangta hai. Sasta word `"unknown"` `orElse` mein theek hai. Database call theek nahi.

`calls` 0 se shuru hai, `full` mein `"Bengaluru"` hai. `full.orElse(lookup(calls))` pehle `lookup` chalata hai, `calls` 1 ho jaata hai, argument `"slow"` hai. Box bhara hai, `orElse` `"slow"` phenk deta hai, pehli line `Bengaluru`. `orElseGet` wala lambda nahi chalta. Doosri line phir `Bengaluru`, teesri line ab bhi `1`. Phir khaali box `orElseGet` use karta hai, lambda chalta hai, chauthi line `slow`, aur `calls` `2` dikhta hai.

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

**Edges:** Ek bhara box `orElse` ka argument chukaata hai aur `orElseGet` ka lambda chhod deta hai. Khaali box hi woh lambda chalata hai. Backup `null` dega to caller ke paas phir `null` aa jaayega, isliye supplier asli string de. Had mehangi lookup hai: use `orElse` mein chhod doge to woh har call pe chalega, chahe sheher pehle se ho.
:::

6. `LocalDate.of` mein month 12 December kyun hai? `Period` ki lines 1 aur 0 kyun hain? `java.util.Date` naye code mein kyun nahi?

:::answer
**Jawab:** `LocalDate.of` mein month 12 December hai, kyunki `java.time` mahine 1 se 12 tak ginta hai. `Period` ki lines 1 aur 0 isliye hain kyunki 5 December 2026 se 5 January 2027 tak month field 1 hai aur bache hue din 0 hain. Naye code mein `java.util.Date` nahi, kyunki woh object setter se badal jaata hai aur uske mahine 0 se 11 the, December 11 hota tha.

`Period` calendar ka gap hai, saal, mahina, aur din alag fields mein. `getMonths()` sirf mahine wali field hai. Saal ko mahino mein jod kar nahi batati. `getDays()` bache hue din hain, poore gap ko dinon mein badla hua total nahi.

`start` `LocalDate.of(2026, 12, 5)` hai, `getMonthValue()` `12` likhta hai. `exam` 5 January 2027 hai. `Period.between(start, exam)` ki month field 1 aur day field 0 hai, agli do lines wahi hain. `ISO_LOCAL_DATE` `start` ko `2026-12-05` banata hai. Wahi din apne aap se naapo to `0` phir `0`. `exam.plusDays(1)` 6 January hai, us gap ki day field `1` likhti hai. Is file mein `java.util.Date` banta hi nahi. Purani `Date` pe setter us object ko badal deta hai jo doosra variable ab bhi pakde hai. `LocalDate` pe aisa setter nahi. `plusDays` naya din deta hai, `start` wahin rehta hai.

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

**Edges:** Wahi din zero period hai: mahine 0, din 0. Ek extra din day field ko 1 kar deta hai. `null` date `between` ko nahi de sakte. `getMonths()` ki had yeh hai ki ek saal aur ek mahina ka gap bhi month field 1 dikhata hai. Lesson kal bhi wahi lines chahe to `of` se fixed din do, `now()` mat bulao.
:::

## Assignment

Ek method likho jo hostel code le aur `Optional<String>` de. Ek code aap choose karo, jaise `H1`, aur uska naam `of` se do. Baaki codes pe `empty` do. `main` mein ek known code aur ek unknown code `orElse` se print karo. Default koi saaf word ho, jaise `unknown`. `get` mat bulana. `now` mat bulana. Constant ko `equals` ke left pe rakhna.

Doosri file mein do `LocalDate.of` tareekhein rakho. Start 5 December 2026 rakh sakte ho ya koi aur fixed din, exam uske baad ka fixed din. `Period.between` se mahine ka tukda aur din ka tukda print karo. Phir start ko `ISO_LOCAL_DATE` se print karo. `LocalDate.now` aur `java.util.Date` is file mein na hon. Paper pe teen numbers ya strings likho, phir output milao. Agar aap exam ko ek din aage badalte ho to din wala tukda badlega, yeh ek baar try karke wapas sample jaisa fixed din rakh sakte ho.

Bonus: ek sentence comment mein likho ki mehangi backup ke liye `orElseGet` kyun hai, chahe aap use call na karo. Field mein `Optional` mat rakhna. Class mein sheher ho to seedha `String` rakho aur method `Optional` lautaaye.

## Q&A

:::qa
Optional null ki jagah kya karta hai?
---
`null` gayab value hai, lekin return type `String` use dikhata nahi. Caller check bhool jaata hai aur `NullPointerException` aa jaata hai. `Optional<String>` bolta hai ki value ho sakti hai aur nahi bhi. `cityOf` known code pe naam deti hai aur unknown pe khaali box.

`"BLR".equals(code)` null code pe crash nahi karta. Khaali box pe `orElse` default de deta hai. `get` khaali box pe exception deta hai, isliye sample `get` nahi use karta. Optional har variable pe mat chadhao. Wahan lagao jahan missing result ka hissa ho.
:::

:::qa
of, empty, aur orElse ka kaam kya hai?
---
`Optional.of` box mein asli value rakhta hai. `null` doge to turant exception aayegi. `Optional.empty` khaali box hai, `XXX` jaisa unknown. `ofNullable` null ko khaali box bana deta hai aur baaki value ko `of` ki tarah rakhta hai. Sample ko `ofNullable` ki zaroorat nahi, kyunki dono raaste alag likhe hain.

`orElse` value ho to value deta hai, khaali ho to default. BLR pe Bengaluru, XXX pe unknown. Uske baad result `String` hai. Box print nahi hota. Default ko `null` mat dena, warna aap phir usi null pe aa jaate ho.
:::

:::qa
Optional ko field kyun nahi banana chahiye?
---
Field `null` ho sakti hai aur andar ka optional khaali bhi ho sakta hai. Ek missing ke do roop ho jaate hain. `Optional` return ke liye socha gaya hai, jahan method "nahi mila" bolti hai. Woh serialize hone wala simple field bhi nahi hai.

Class mein sheher hamesha ho to seedha `String` rakho. Gayab ho sakti hai to domain ka rule likho, har field ko box mat banao. Parameter bhi seedha `String` rakho, jaise `cityOf` karti hai. Box return pe do. `isPresent` ke baad `get` se better `orElse` hai jab default pata ho.
:::

:::qa
orElse aur orElseGet mein farak kya hai?
---
`orElse` ka argument call se pehle ban jaata hai. `orElse(slowLookup())` tab bhi lookup karega jab box mein pehle se sheher ho. Sasta literal, jaise `unknown`, isme theek hai. Mehanga kaam har call pe jaayega, chahe result phekaa jaaye.

`orElseGet` supplier leta hai, ek lambda jo tab chalta hai jab box khaali ho. Known code pe woh lambda rukha rehta hai. Backup `null` na de. Dono methods ke baad optional nahi rehta, andar ki value ya default rehti hai.
:::

:::qa
java.util.Date ki jagah LocalDate kyun hai?
---
`Date` purani class hai. Month 0 se 11 tak tha, December 11. Object mutable hai, isliye ek hissa badlega to doosra hissa wahi object pakad kar badlav dekh lega. `LocalDate.of(2026, 12, 5)` mein 12 December hai. Object badalta nahi. `plusDays` naya din deta hai, purana wahi rehta hai.

Time chahiye to `LocalDateTime`. Zone chahiye to `ZonedDateTime`. Sirf exam ka din ho to `LocalDate` kaafi hai. `now()` lesson mein mat likho, output har din badal jaayega. Fixed `of` rakho. Naye code mein `java.util.Date` shuru mat karo.
:::

:::qa
Period.between is example mein 1 aur 0 kyun deta hai?
---
5 December 2026 se 5 January 2027 ek calendar mahina hai. Din dono tareekhon pe 5 hai, isliye bacha hua din 0 hai. `getMonths()` period ka mahina-field hai, saal ko jod kar kul mahine nahi. `getDays()` wahi bacha hua din hai. Program yeh do tukde print karta hai, phir start ko ISO form mein.

`Duration` seconds ke liye hai. Date ke gap pe `Period` hai. Teesri line `2026-12-05` hai kyunki formatter `ISO_LOCAL_DATE` hai aur format `start` pe hai, exam pe nahi. Kal bhi yahi teen lines rahengi, kyunki `now` hai hi nahi.
:::
