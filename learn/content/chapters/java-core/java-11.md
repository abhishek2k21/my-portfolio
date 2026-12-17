---
title: "Java 11 strings"
slug: java-11
section: java-core
description: "Java 11 mein isBlank spaces ko khaali maanta hai. isEmpty sirf length 0 pe true hota hai."
tags: ["java-11", "isBlank", "strip"]
code: java
template: concept
---

## Why it matters

Form mein do spaces dikhte hain, aur `isEmpty` unhe bhara hua maanta hai kyunki length `2` hai. User ne koi letter nahi likha. `isBlank` wahi string pe true hai, kyunki har character whitespace hai. Bina is farak ke aap khaali naam ko valid maan lete ho. Interview mein dono methods ka farak poochte hain. Asli job mein naam ki field pe `isBlank` chalta hai, aur `isEmpty` sirf tab chalta hai jab length ka sawal ho.

## Definition

Blank aur empty ek sawal nahi hain. English mein empty ka matlab length `0` hai, aur blank ka matlab hai string khaali ho ya usme sirf whitespace ho. `isEmpty` purana method hai. `isBlank` Java 11, September 2018, ka method hai, aur Java 11 LTS hai. `strip` aur `lines` usi release ke string tools hain. Chhota example: `"  ".isBlank()` true hai aur `"  ".isEmpty()` false hai. Do spaces blank hain aur empty nahi.

## How it works

### Length aur whitespace alag sawal hain

`isEmpty` sirf length dekhta hai. Length `0` ho to true hai. Ek space bhi ho to false hai, kyunki length `1` hai. Do spaces ki length `2` hai, isliye `isEmpty` false hai. Yeh method Java 11 se pehle ka hai. Woh characters padhta hi nahi. Isliye spaces uske liye bhi content hain.

`isBlank` empty string pe true hai, aur us string pe bhi true hai jiske saare characters whitespace hon. Do spaces blank hain. `"hi"` blank nahi hai, kyunki letters hain. Form ka naam agar sirf spaces ho to user ne kuch nahi likha, chahe length zero na ho. `isEmpty` woh sawal poochta hi nahi. `isBlank` poochta hai. Dono methods isliye ek saath rehte hain. Ek ko doosre ka naam mat do.

Naam ki field pe `isEmpty` true tabhi hai jab user ne kuch type hi na kiya ho. Spaces type ho chuki hoti hain, isliye length badal chuki hoti hai. Validation ko letter chahiye, length nahi. Isliye blank alag method hai aur empty ka naya spelling nahi. `isEmpty` length field padh kar ruk jaata hai. `isBlank` characters dekh sakta hai aur pehla non-whitespace milte hi ruk sakta hai. Do spaces pe dono chhote hain. Tez wala chunav yahan nahi hai. Sawal yeh hai ki spaces ko khaali maanna hai ya nahi.

### strip spaces hatata hai, lines todti hai

Java 11 ne `strip` aur `lines` bhi diye. `strip` aage aur peeche ka whitespace hatata hai. `"  meera  "` ka result `meera` hai. Beech ka letter nahi hatta. Purana `trim` sirf un characters ko space maanta hai jinka code point `U+0020` ya usse chhota ho. `strip` `Character.isWhitespace` use karta hai. Ordinary space pe dono ek jaise hain. Em space, `U+2003`, `trim` ke baad reh jaata hai aur `strip` use hata deta hai. Isliye naya code `strip` likhta hai jab saari whitespace hatani ho.

`lines` string ko lines mein todta hai. Split `\n`, `\r`, aur `\r\n` pe hota hai. Line ka terminator result mein nahi aata. `"a\nb"` ki do lines hain, `a` aur `b`, isliye `count` `2` hai. `"a\n"` ki count `1` hai. Aakhri newline khaali extra line nahi banati. Yeh `split` se alag hai, kyunki `split` aakhri khaali tukda chhod sakta hai. `lines` stream deti hai aur `count` us stream ki lines ginta hai. Yahan print `2` hai.

var, records, text blocks, sealed classes, aur switch expressions pehle ke chapters mein hain, isliye yeh page unhe dobara nahi sikhata. Is page ka sawal sirf itna hai ki blank empty nahi hota, aur Java 11 ke string tools woh farak dikhate hain.

| | `isBlank` | `isEmpty` |
| --- | --- | --- |
| Kya hai | Khaali, ya sirf whitespace | Length `0` |
| Syntax | `"  ".isBlank()` | `"  ".isEmpty()` |
| Kab use karo | Spaces ko khaali naam maanna ho | Sirf zero length ka sawal ho |
| Speed ya memory | Characters dekh sakta hai, pehle text pe ruk sakta hai | Length padh kar rukta hai. Dono chhote input pe chhote hain |
| Common pitfall | Ise `isEmpty` ka naya naam samajhna | Do spaces ko khaali maan lena |

Kaun sa chunoon? Spaces ko khaali maanna ho to `isBlank` chuno, kyunki length `2` phir bhi blank hai. Sirf zero length chahiye to `isEmpty` chuno, kyunki woh characters nahi poochta.

## Example

Do spaces hain. Output se pehle guess karo: `isBlank` true hoga ya `isEmpty`?

```java BlankCheck.java run
public class BlankCheck {
    public static void main(String[] args) {
        // two spaces are blank and are not empty
        System.out.println("  ".isBlank());
        System.out.println("  ".isEmpty());
    }
}
```

**Expected output**

```output
true
false
```

Pehli line true hai, kyunki dono characters whitespace hain. Doosri line false hai, kyunki length `2` hai, `0` nahi. `isBlank` Java 11 ka hai. `isEmpty` usse purana hai. Dono lines ek saath isliye hain taaki farak ek hi string pe dikhe.

Doosra program `strip` aur `lines` dikhata hai. Output se pehle guess karo: pehli line `meera` hogi, aur count `2` hoga ya `1`?

```java StripLines.java run
public class StripLines {
    public static void main(String[] args) {
        // strip removes the spaces around meera; lines counts two lines
        System.out.println("  meera  ".strip());
        System.out.println("a\nb".lines().count());
    }
}
```

**Expected output**

```output
meera
2
```

`strip` aage ke do spaces aur peeche ke do spaces hatata hai. Beech mein `meera` rehta hai, isliye pehli line `meera` hai. `"a\nb"` mein `a`, phir newline, phir `b` hai. `lines` do lines deti hai aur `count` `2` hai. Terminator print mein nahi aata.

Khud try karo. `"hi".isBlank()` kya dega, aur `"a\n".lines().count()` `2` kyun nahi hai?

:::answer
`"hi".isBlank()` false hai, kyunki letters whitespace nahi hain. `"a\n".lines().count()` `1` hai. Aakhri newline khaali extra line nahi banati. `lines` terminator ko line ka hissa nahi maanti. Do spaces pe `isEmpty` false rehta hai, kyunki length `2` hai.
:::

## Common mistakes

- `isBlank` aur `isEmpty` ko ek hi method samajhna. Do spaces blank hain aur empty nahi.
- `strip` aur `trim` ko har whitespace pe ek samaan maan lena. Em space `trim` ke baad reh jaata hai.
- `"a\n"` ki count `2` maan lena. Aakhri newline extra line nahi banati.
- Java 11 ke string tools ke beech var, records, ya sealed class dobara padhna. Unke chapters pehle hain.
- `isBlank` ko isliye chunna kyunki woh tez lage. Sawal whitespace ka hai, speed ka nahi.

## Summary

- **Do sawal.** Blank ka matlab sirf whitespace bhi hai. Empty ka matlab length `0` hai.
- **Do spaces.** `"  ".isBlank()` true hai aur `"  ".isEmpty()` false hai.
- **strip.** `"  meera  ".strip()` `meera` deta hai. Em space `trim` chhod deta hai aur `strip` hata deta hai.
- **lines.** `"a\nb".lines().count()` `2` hai. Aakhri newline extra line nahi banati.
- **Java 11.** Yeh methods September 2018 ke LTS mein aaye. `isEmpty` usse purana hai.

Agla chapter Pattern instanceof hai, jahan `instanceof String name` naam bind karta hai aur Meera print hota hai.

## Practice

1. `BlankCheck` ki do lines kya hain, aur pehli doosri se alag kyun hai?

:::answer
Lines `true` aur `false` hain. Do spaces pe `isBlank` true hai, kyunki har character whitespace hai. `isEmpty` false hai, kyunki length `2` hai. `isBlank` Java 11 mein aaya. `isEmpty` usse pehle se length dekhta hai. Dono ek sawal nahi hain.
:::

2. `StripLines` kya print karta hai, aur `"a\n"` ki count `1` kyun rehti hai?

:::answer
Lines `meera` aur `2` hain. `strip` `meera` ke aas paas ki spaces hatata hai. `"a\nb"` ki do lines hain, isliye count `2` hai. `"a\n"` mein aakhri newline extra khaali line nahi banati, isliye count `1` hai. `trim` ordinary space pe yahi `meera` deta, par em space pe `strip` alag hai.
:::

## Interview Q&A

:::qa
isBlank aur isEmpty mein farak kya hai?
---
isEmpty sirf tab true hai jab length 0 ho. isBlank empty string pe bhi true hai aur us string pe bhi jiske saare characters whitespace hon. Do spaces blank hain aur empty nahi. isBlank Java 11, September 2018, ka hai, aur woh LTS hai. isEmpty usse purana hai aur characters nahi padhta. Form ka naam spaces ho to isBlank chahiye.
:::

:::qa
strip trim se alag kab hai, aur meera pe kya hota hai?
---
strip aage aur peeche ka whitespace hatata hai, Character.isWhitespace se. trim sirf un characters ko space maanta hai jinka code point U+0020 ya usse chhota ho. Ordinary spaces pe  meera  ka result meera hai, dono mein. Em space, U+2003, trim ke baad reh jaata hai aur strip use hata deta hai. Naya code strip likhta hai jab saari whitespace hatani ho.
:::

:::qa
lines count 2 kyun hai, aur aakhri newline extra line kyun nahi banati?
---
a, newline, aur b do lines hain. lines unhe \n, \r, ya \r\n pe todti hai aur terminator ko result mein nahi rakhti. count 2 hai. a ke baad sirf ek newline ho to count 1 rehti hai, kyunki aakhri terminator khaali extra line nahi banata. Yeh split se alag hai, jo aakhri khaali tukda chhod sakta hai.
:::

:::qa
Java 11 ke is page pe var aur records kyun nahi hain?
---
var, records, text blocks, sealed classes, aur switch expressions pehle ke chapters mein hain. Yeh page unhe dobara nahi sikhata. Is page ka ek sawal hai: blank empty nahi hota. Programs isBlank, isEmpty, strip, aur lines dikhate hain. Java 11 September 2018 ka LTS hai, aur yeh string tools usi release ke hain.
:::
