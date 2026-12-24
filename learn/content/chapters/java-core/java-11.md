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

Pehle do spaces wali string ko `isBlank` aur `isEmpty` dono se check karte hain. Guess karein ki kaun `true` aur kaun `false` print karega.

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

`"  ".isBlank()` `true` return karta hai kyunki dono characters whitespace hain, jabki `"  ".isEmpty()` `false` return karta hai kyunki string ki length `2` hai, `0` nahi.

Agle example mein dekhein ki `strip` aage-peeche ki spaces kaise hatata hai aur `lines` multi-line string ko stream mein kaise todta hai. Output guess karein.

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

`strip()` `meera` ke aage aur peeche ki dono spaces hata deta hai, jisse `"meera"` milta hai. `"a\nb"` mein do lines (`"a"` aur `"b"`) hain, isliye `lines().count()` bina line terminator rakhe `2` return karta hai.

Khud try karo: `"hi".isBlank()` kya return karega, aur `"a\n".lines().count()` `2` kyun nahi hota?

:::answer
`"hi".isBlank()` `false` return karega kyunki letters whitespace nahi hote. `"a\n".lines().count()` `1` return karega kyunki aakhri newline ek extra khaali line nahi banati, aur `lines()` terminators ko line ka hissa nahi rakhta. (`"  "` par `isEmpty()` `false` hi rehta hai kyunki length `2` hai.)
:::

## Common mistakes

- `isBlank` aur `isEmpty` ko ek hi samajhna—do spaces blank (`true`) hain lekin empty (`false`) nahi.
- Yeh maan lena ki `strip` aur `trim` har tarah ke whitespace par ek jaisa kaam karte hain—em space (`U+2003`) `trim` ke baad bach jaata hai par `strip` use hata deta hai.
- `"a\n".lines().count()` se `2` ki ummeed karna—aakhri newline extra line nahi banati.
- Is page par `var`, records, ya sealed classes dhoondhna, jabki unke alag chapters pehle se hain.
- Semantics ke bajaye speed ke liye `isBlank` chunna—ise tab chunein jab spaces ko missing text maanna ho.

## Summary

- **Different questions:** `isBlank` sirf whitespace wali strings ko khaali maanta hai, jabki `isEmpty` sirf length `0` check karta hai.
- **Two spaces:** `"  ".isBlank()` `true` hai, jabki `"  ".isEmpty()` `false` hai.
- **strip:** `"  meera  ".strip()` `"meera"` return karta hai, aur `trim` ke ulta yeh em space jaise sabhi Unicode whitespace hata deta hai.
- **lines:** `"a\nb".lines().count()` `2` hai, aur `"a\n"` mein aakhri newline doosri line nahi jodti.
- **Java 11 LTS:** `isBlank`, `strip`, aur `lines` Java 11 (September 2018) mein aaye, jabki `isEmpty` pehle se maujood tha.

Aage pattern-matching `instanceof` (`instanceof String name`) aapko ek hi step mein type test aur variable bind karne deta hai.

## Practice

1. `BlankCheck` ki dono printed lines kya hain, aur woh alag kyun hain?

:::answer
`true` aur `false`. `"  "` par `isBlank()` `true` deta hai kyunki saare characters whitespace hain, jabki `isEmpty()` `false` deta hai kyunki length `2` hai. `isBlank` Java 11 mein whitespace check karne ke liye aaya tha jo `isEmpty` nahi karta.
:::

2. `StripLines` kya print karta hai, aur `"a\n"` ka line count `1` kyun rehta hai?

:::answer
`meera` aur `2`. `strip()` `meera` ke aas-paas ki spaces hatata hai, aur `"a\nb"` mein do lines hain. `"a\n"` mein aakhri newline `"a"` ko khatam karti hai bina nayi khaali line banaye, isliye `lines().count()` `1` rehta hai. (`trim` ordinary spaces par `"meera"` deta hai, par Unicode whitespace jaise em space ko nahi hata paata.)
:::

## Interview Q&A

:::qa
isBlank aur isEmpty mein kya farak hai?
---
`isEmpty()` sirf tab `true` deta hai jab string ki length `0` ho, jabki `isBlank()` (Java 11, September 2018 LTS mein aaya) empty string aur sirf whitespace wali string dono par `true` deta hai. `"  "` par `isBlank()` `true` aur `isEmpty()` `false` hota hai, isliye form name validation ke liye `isBlank()` sahi choice hai.
:::

:::qa
strip trim se kab alag hota hai?
---
`strip()` `Character.isWhitespace` ke hisaab se aage-peeche ka whitespace hatata hai, jabki `trim()` sirf `U+0020` ya usse chhote code points ko hatata hai. Dono `"  meera  "` ko `"meera"` bana dete hain, lekin `strip()` em space (`U+2003`) jaise Unicode whitespace ko bhi hata deta hai jo `trim()` chhod deta hai.
:::

:::qa
"a\nb".lines().count() 2 aur "a\n".lines().count() 1 kyun deta hai?
---
`lines()` `\n`, `\r`, aur `\r\n` par split karta hai bina line terminators ko rakhe. `"a\nb"` mein do lines (`"a"` aur `"b"`) hain isliye `2` milta hai, jabki `"a\n"` mein aakhri terminator pehli line ko band karta hai aur `split` ki tarah extra khaali line nahi banata, isliye `1` milta hai.
:::

:::qa
Java 11 ke is page par var aur records kyun nahi hain?
---
`var`, records, text blocks, sealed classes, aur switch expressions ke is section mein apne alag chapters hain. Yeh page khaas taur par Java 11 (September 2018 LTS) ke string utilities—`isBlank`, `strip`, aur `lines`—aur `isEmpty` tatha `trim` ke saath unke farak par focus karta hai.
:::
