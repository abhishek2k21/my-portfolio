---
title: "Java 8 se 21"
slug: java-8-to-21
section: java-core
description: "Java release language tools ka dated set hai. Interview poochta hai kaun sa release kaun sa tool laya."
tags: ["java", "release", "lts"]
code: java
template: concept
---

## Why it matters

Java release language tools ka dated set hai, aur interview poochta hai kaun sa release kaun sa tool laya. Lambdas, `var`, records, switch expressions, text blocks, aur sealed classes pehle ke chapters mein mil chuke hain. Yeh chapter unka map hai, har tool ka doosra poora lesson nahi. Asli job mein service agar Java 11 pe ho to record wahan hai hi nahi, aur jo release ka naam sahi bole wahi sawal jeetta hai. Is page ke programs JDK 21 pe chalte hain, aur purane tools ko dubara nahi sikhate.

## Definition

Java release language tools ka ek dated set hai. English mein isko Java release kehte hain, aur log JDK version bhi kehte hain. March 2014 Java 8 hai. September 2023 Java 21 hai. Jo tools us release ke andar hain, wahi tab use ho sakte hain jab job us JDK pe chale. Preview badal sakta hai. Final ka matlab shape stable hai, isliye interview mein final wali date bolo.

Chhota example: `"  ".isBlank()` Java 11 ka tool hai. `"  ".isEmpty()` usse purana hai. Doosra program dono print karta hai, taaki release ki boundary dikhe. Pehla program record aur switch expression dikhata hai, jo is map pe apni final dates pe baithe hain.

## How it works

Lambdas, `var`, records, switch expressions, text blocks, aur sealed classes pehle likhe ja chuke hain. Yahan unki jagah timeline pe hai, doosra lesson nahi. Interview tool ka naam sun kar final release poochta hai. Preview badal sakta hai. Final ka matlab shape stable hai. Java 9, September 2017, Java 8 aur Java 10 ke beech hai, aur yeh map use nahi padhata.

### Java 8, March 2014

Java 8 ne lambdas, streams, `Optional`, `java.time`, aur interfaces pe default methods diye. Usse pehle interface method ke paas body nahi hoti thi. Bina body ka naya method har purani class tod deta tha, kyunki woh class nayi method likhe bina compile nahi hoti. Default method body ke saath aata hai, isliye purani class compile hoti rehti hai. `java.util.Date` moment aur calendar fields ek type mein rakhta tha. `java.time` ne un kaamon ko alag types mein rakha.

### Java 10 aur Java 11

Java 10, March 2018, ne local-variable `var` diya. Compiler type right-hand side se bharta hai. Type gayab nahi hota. Source naam tab chhodta hai jab right side type dikha de.

Java 11, September 2018, LTS hai. LTS ka matlab long-term support hai: updates lambi muddat milte hain. Java 8, Java 11, Java 17, aur Java 21 woh LTS naam hain. Java 11 ne `String` pe `isBlank`, `strip`, aur `lines` diye. `isEmpty` purana hai aur sirf length `0` pe true hai. `isBlank` tab bhi true hai jab har character whitespace ho, isliye do spaces blank hain aur empty nahi. `strip` `trim` se zyada tarah ke spaces hatata hai. `lines` string ko alag lines mein todta hai. `java Hello.java` ek file memory mein compile karke chalata hai. Yeh page `javac --release 21` se compile hota hai. `HttpClient` `java.net.http` mein aaya, isliye third-party jar zaroori nahi. Yeh page connection nahi kholta.

### Java 14 se Java 17

Java 14, March 2020, mein switch expressions final hue. Switch expression value deta hai, isliye har raasta ek result deta hai. Purana switch statement tha aur agle case mein gir sakta tha. Pehla program fee `86` pe `B` deta hai.

Java 15, September 2020, mein text blocks final hue. Text block woh string hai jo line breaks rakhta hai, teen quote marks se. Yahan naya block nahi khulta.

Java 16, March 2021, mein records final hue. Record woh class hai jiske fields hi poori state hain, aur compiler accessors likhta hai. `Card` pehle program ki record hai. `fee()` accessor hai. Naam store hota hai aur print nahi hota.

Java 17, September 2021, LTS hai, aur sealed classes isi mein final hue. Sealed class un types ki list hai jo use extend kar sakte hain. Yeh page sealed class declare nahi karti. Records Java 16 mein final hue the, Java 17 mein nahi.

### Java 21, September 2023, LTS

Java 21 ne pattern matching for switch, record patterns, sequenced collections, aur virtual threads final kiye. Pattern matching for switch case ko type test karne deta hai aur naam bind karta hai. Record pattern record ko fields mein kholta hai. Sequenced collections lists aur deques ko pehla element, aakhri element, aur reverse order ka shared tarika dete hain. In teeno ka code yahan nahi hai.

Virtual thread woh thread hai jise JDK badi sankhya mein chala sakta hai, kyunki wait karta virtual thread poore time platform thread nahi pakadta. Woh tight CPU loop tez nahi karta. Wait ka kharcha ghatata hai. Yeh page virtual thread start nahi karta aur id print nahi karta, kyunki id har run badalti hai.

Compile JDK 21 pe hai. Baad ki release ho sakti hai. Job ka JDK 11 ho to record, sealed class, aur virtual thread usmein nahi hain.

| | Java 8 | Java 11 | Java 17 | Java 21 |
| --- | --- | --- | --- | --- |
| Kya hai | March 2014: lambda se default method | September 2018 LTS: `isBlank` aur `HttpClient` | September 2021 LTS: sealed final | September 2023 LTS: patterns aur virtual threads |
| Syntax | `->` aur interface pe default body | `isBlank`, `java Hello.java` | `sealed` aur `permits` | type wala `case`, `getFirst` |
| Kab use karo | Job ka JDK 8 ho | `isBlank` ya `HttpClient` chahiye, JDK 11 ya usse aage | Sealed class chahiye, JDK 17 ya usse aage | Is course ka naya code, kyunki JDK 21 hai |
| Speed ya memory | Stream pipeline allocate kar sakta hai. Chhota loop halka ho sakta hai | `isBlank` characters pe chalta hai. Virtual thread yahan hai hi nahi | Sealed check compile pe hai, loop tez nahi hota | Virtual thread wait ka kharcha ghatata hai, CPU loop tez nahi karta |
| Common pitfall | Default method ko aisi method samajhna jo har purani class khud likhe | `isBlank` aur `isEmpty` ko ek hi sawal samajhna | Records ko Java 17 ka final kehna. Woh Java 16 hai | Virtual thread se CPU loop tez maan lena, ya id print karna |

Kaun sa chunoon? Is course mein Java 21 wala column chuno, kyunki compile JDK 21 pe hai aur pehle wale final tools usi mein hain. Purana column tab chuno jab job ka JDK wahi purana release ho.

## Example

Fee `86` hai. Output se pehle guess karo: switch expression `B` print karega ya `other`?

```java FeeBand.java run
public class FeeBand {
    public static void main(String[] args) {
        // record Card holds a fee; the switch expression prints B for 86
        Card card = new Card("lab", 86);
        String band = switch (card.fee()) {
            case 86 -> "B";
            default -> "other";
        };
        System.out.println(band);
    }
}

record Card(String name, int fee) {}
```

**Expected output**

```output
B
```

`Card` record hai. Naam `lab` store hota hai aur print nahi hota. `fee()` accessor `86` deta hai. Switch expression us `int` pe hai. `case 86` value `B` deta hai, isliye print `B` hai. `default` tab chalta jab fee `86` na ho. Yeh switch expression Java 14 mein final hua tha. Record Java 16 mein final hua tha. Dono JDK 21 pe chalte hain. Yeh Java 21 ka pattern matching nahi hai, kyunki yahan type test nahi, seedha `int` hai.

Do spaces aur `hi` hain. Output se pehle guess karo: `isBlank`, `isEmpty`, aur `hi` pe `isBlank` kya denge?

```java BlankCheck.java run
public class BlankCheck {
    public static void main(String[] args) {
        // two spaces are blank and not empty; hi is not blank
        System.out.println("  ".isBlank());
        System.out.println("  ".isEmpty());
        System.out.println("hi".isBlank());
    }
}
```

**Expected output**

```output
true
false
false
```

`"  "` ki length `2` hai, isliye `isEmpty` false hai. Dono characters whitespace hain, isliye `isBlank` true hai. `"hi"` mein letters hain, isliye `isBlank` false hai. `isBlank` Java 11 ka hai. `isEmpty` usse purana hai. Dono lines ek saath isliye hain taaki farak release ke naam ke bina bhi dikhe.

Khud try karo. Fee `10` ho to switch expression kya print karega, aur `"  ".isEmpty()` kyun false hai?

:::answer
Fee `10` `case 86` nahi hai, isliye `default` chalta hai aur print `other` hai. `"  ".isEmpty()` false hai kyunki length `2` hai, `0` nahi. `isBlank` unhi do spaces pe true hai, kyunki har character whitespace hai. Record ka naam ab bhi print nahi hota.
:::

## Common mistakes

- Records ko Java 17 ka final kehna. Records Java 16 mein final hue. Java 17 ne sealed classes final ki.
- `isBlank` aur `isEmpty` ko ek hi method samajhna. Do spaces blank hain aur empty nahi.
- Virtual thread se tight CPU loop tez maan lena. Woh wait wale kaam ka kharcha ghatata hai.
- Preview wali release ko stable date kehna. Interview mein final wali release bolo.
- Is page pe virtual thread start karke uski id print karna. Id har run badalti hai, aur yahan thread start hota hi nahi.

## Summary

- **Dated set.** Java release tools ka dated set hai, aur interview tool ke saath release ka naam poochta hai.
- **Java 8.** March 2014 ne lambdas, streams, `Optional`, `java.time`, aur default methods diye.
- **Java 11.** September 2018, LTS, ne `isBlank`, `strip`, `lines`, single-file launch, aur `HttpClient` diye.
- **Final dates.** Switch expressions Java 14, text blocks Java 15, records Java 16, sealed classes Java 17.
- **Java 21.** September 2023, LTS, ne switch patterns, record patterns, sequenced collections, aur virtual threads final kiye.

Agla chapter Maven aur Gradle hai, jahan build file libraries laati hai aur aap jars haath se nahi chipkate.

## Practice

1. Records kis release mein final hue, aur sealed classes kis release mein final hue?

:::answer
Records Java 16, March 2021, mein final hue. Sealed classes Java 17, September 2021, mein final hue, aur Java 17 LTS hai. Java 17 ko records ki final date mat bolo. Dono tools JDK 21 mein maujood hain, kyunki 21 un releases ke baad hai. Job ka JDK agar 11 hai to dono mein se koi nahi hai.
:::

2. `BlankCheck` ki teen lines kya hain, aur pehli do alag kyun hain?

:::answer
Lines `true`, `false`, aur `false` hain. Do spaces pe `isBlank` true hai, kyunki har character whitespace hai. `isEmpty` false hai, kyunki length `2` hai. `"hi".isBlank()` false hai, kyunki letters hain. `isBlank` Java 11 mein aaya. `isEmpty` usse pehle se tha. Farak yahi release boundary hai.
:::

## Interview Q&A

:::qa
Java release kya hai, aur interview usse kya poochta hai?
---
Java release language tools ka dated set hai. March 2014 Java 8 hai, September 2018 Java 11 hai, September 2021 Java 17 hai, aur September 2023 Java 21 hai. Interview yeh poochta hai ki kaun sa release kaun sa tool laya. Preview badal sakta hai, isliye stable jawab final wali release hai.
:::

:::qa
Java 8 ne kya diya, aur default method kyun aaya?
---
Java 8, March 2014, ne lambdas, streams, Optional, java.time, aur interfaces pe default methods diye. Usse pehle interface method ke paas body nahi hoti thi. Bina body ka naya method har purani class tod deta, kyunki purani class nayi method likhe bina compile nahi hoti. Default method body rakhta hai, isliye purani class compile hoti rehti hai. In tools ka poora lesson pehle ke chapters mein hai.
:::

:::qa
isBlank aur isEmpty mein farak kya hai, aur isBlank kis release ka hai?
---
isEmpty sirf tab true hai jab length 0 ho. isBlank empty string pe bhi true hai aur us string pe bhi jiske saare characters whitespace hon. Do spaces blank hain aur empty nahi, aur hi blank nahi hai. isBlank, strip, aur lines Java 11, September 2018, mein aaye. isEmpty usse purana hai. Java 11 LTS hai, aur usi release ne single-file source launch aur HttpClient bhi diye.
:::

:::qa
Java 21 ne kya final kiya, aur virtual thread CPU loop ko tez karta hai?
---
Java 21, September 2023, LTS hai. Usne pattern matching for switch, record patterns, sequenced collections, aur virtual threads final kiye. Virtual thread wait ke dauran poora time platform thread nahi pakadta, isliye waiting kaam ka kharcha ghatata hai. Tight CPU loop tez nahi hota. Yeh page virtual thread start nahi karta aur thread id print nahi karta, kyunki id har run badalti hai.
:::
