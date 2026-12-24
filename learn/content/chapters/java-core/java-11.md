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

Form mein do spaces dikhne par lagta hai ki kuch likha hai, aur `isEmpty` unhe bhara hua maanta hai kyunki string ki length `2` hai. Lekin user ne ek bhi letter type nahi kiya hai. Wahi `isBlank` us string par `true` deta hai, kyunki uske saare characters whitespace hain. Is farak ko samjhe bina aap ek khaali naam ko bhi valid maan sakte ho. Interview mein aksar dono methods ka farak poochha jaata hai. Asli job mein naam wali field par `isBlank` lagaya jaata hai, aur `isEmpty` sirf tab use hota hai jab aapko sirf zero length check karni ho.

## Definition

Blank aur empty ek hi cheez nahi hain. Empty ka matlab hai ki string ki length `0` hai, jabki blank ka matlab hai ki string ya to khaali hai ya usme sirf whitespace characters hain. `isEmpty` purana method hai, jabki `isBlank`, `strip`, aur `lines` Java 11 (September 2018 LTS release) mein aaye the. Chhota example: `"  ".isBlank()` `true` deta hai aur `"  ".isEmpty()` `false` deta hai, kyunki do spaces blank hain, empty nahi.

## How it works

### Length aur whitespace alag sawal hain

`isEmpty` sirf string ki length check karta hai aur tabhi `true` deta hai jab length `0` ho. Agar string mein ek space bhi ho to length `1` ho jaati hai aur `isEmpty` `false` deta hai; do spaces par length `2` hone se bhi yeh `false` hi rahega. Yeh method Java 11 se pehle ka hai aur characters ko check nahi karta, isliye spaces bhi uske liye content hain.

`isBlank` empty string par `true` deta hai, aur us string par bhi `true` deta hai jiske saare characters whitespace hon. Do spaces blank hain, jabki `"hi"` blank nahi hai kyunki usme letters hain. Agar user form ke naam mein sirf spaces daal de, to usne koi asli text nahi likha hai, bhale hi length zero na ho. `isEmpty` is baat ko nahi pakad paata, jabki `isBlank` isi kaam ke liye bana hai. Dono methods alag-alag sawal poochhte hain, isliye dono saath mein maujood hain.

Naam wali field par `isEmpty` tabhi `true` hota hai jab user ne kuch bhi type na kiya ho. Spaces type karne se length badal jaati hai, jabki validation ko letters chahiye hote hain, sirf length nahi. `isEmpty` length dekh kar turant return kar deta hai, aur `isBlank` characters check karta hai aur pehla non-whitespace character milte hi ruk jaata hai. Do spaces jaise chhote input par dono hi kaafi fast hain, isliye yahan speed ka koi farak nahi hai—asli sawal yeh hai ki spaces ko khaali maanna hai ya nahi.

### strip spaces hatata hai, lines todti hai

Java 11 mein `strip` aur `lines` bhi aaye. `strip` string ke aage aur peeche ka saara whitespace hata deta hai, isliye `"  meera  ".strip()` ka result `meera` aata hai aur beech ke letters waise hi rehte hain. Purana `trim` sirf un characters ko space maanta hai jinka code point `U+0020` ya usse chhota ho, jabki `strip` `Character.isWhitespace` use karta hai. Ordinary space par dono ek jaisa kaam karte hain, lekin em space (`U+2003`) `trim` ke baad bhi reh jaata hai jabki `strip` use hata deta hai. Isliye naye code mein saari whitespace hatane ke liye `strip` likha jaata hai.

`lines` string ko `\n`, `\r`, aur `\r\n` par alag-alag lines mein tod deta hai, aur line terminator ko result mein nahi rakhta. `"a\nb"` mein do lines (`a` aur `b`) hain, isliye `count` `2` aata hai. Wahin `"a\n"` ka `count` `1` hi rehta hai, kyunki aakhri newline ek extra khaali line nahi banati—yeh `split` se alag hai, jo aakhri khaali string chhod sakta hai. `lines` ek stream deta hai aur `count` us stream ki lines ginta hai.

`var`, records, text blocks, sealed classes, aur switch expressions pehle ke chapters mein cover ho chuke hain, isliye yeh page unhe dobara nahi padhata. Is chapter mein hum sirf yeh samjhte hain ki blank aur empty mein kya farak hai, aur Java 11 ke string tools kaise kaam karte hain.

| | `isBlank` | `isEmpty` |
| --- | --- | --- |
| Kya hai | Khaali, ya sirf whitespace | Length `0` |
| Syntax | `"  ".isBlank()` | `"  ".isEmpty()` |
| Kab use karo | Spaces ko khaali naam maanna ho | Sirf zero length ka sawal ho |
| Speed ya memory | Characters dekh sakta hai, pehle text pe ruk sakta hai | Length padh kar rukta hai. Dono chhote input pe chhote hain |
| Common pitfall | Ise `isEmpty` ka naya naam samajhna | Do spaces ko khaali maan lena |

Kaun sa use karein? Spaces ko khaali maanna ho to `isBlank` chuno, kyunki length `2` hone ke baad bhi string blank ho sakti hai. Sirf zero length check karni ho to `isEmpty` chuno, kyunki woh characters inspect nahi karta.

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
