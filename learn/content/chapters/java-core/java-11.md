---
title: "Java 11 strings"
slug: java-11
section: java-core
description: "Java 11 ne whitespace-only input, Unicode trimming, aur line streams ko saaf handle karne ke liye isBlank, strip, aur lines jode."
tags: ["java-11", "isBlank", "strip"]
code: java
template: concept
---

## Why it matters

Socho ek signup form mein user ne do baar spacebar dabaa kar `"  "` submit kar diya. Agar aapka backend `!name.isEmpty()` check karta hai, to Java dekhta hai length `2` hai, bolta hai "Sab sahi hai!" aur database mein ek invisible blank name save ho jaata hai. Java 11 se pehle log har jagah `name.trim().isEmpty()` likhte the—aur `trim()` bhi `U+2003` jaise Unicode spaces ko chhod deta tha.

Java 11 ne in roz ki dikkato ko seedha `String` par `isBlank()`, `strip()`, aur `lines()` dekar solve kar diya.

## Definition

Java 11 (September 2018 LTS release) ne `String` par teen kaam ke helper methods jode:

`isBlank()` tab `true` deta hai jab string ki length `0` ho ya usmein **sirf whitespace** ho. `strip()` `Character.isWhitespace` use karke aage-peeche ka Unicode whitespace (jaise `U+2003`) hatata hai (`trim()` ke ulta); par non-breaking spaces `U+00A0`, `U+2007`, aur `U+202F` is rule mein whitespace nahi maane jaate, isliye woh bache rehte hain. Aur `lines()` multi-line string ko `\n`, `\r`, ya `\r\n` par tod kar bina line terminators ke ek lazy `Stream<String>` deta hai.

## How it works

### `isBlank()` woh kaise pakadta hai jo `isEmpty()` chhod deta hai

`isEmpty()` sirf ek sawaal poochta hai: kya `length() == 0` hai? Isliye `"  ".isEmpty()` `false` return karta hai kyunki do spaces ki length `2` hoti hai. Wahin `isBlank()` characters check karta hai aur pehle non-whitespace character par ruk jaata hai—isliye `"  ".isBlank()` `true` aur `"hi".isBlank()` `false` hota hai:

```java
"  ".isEmpty();   // false (length 2 hai)
"  ".isBlank();   // true  (sab whitespace hai)
"a\n".lines().count(); // 1 (trailing newline extra empty line nahi banati)
```

### `strip()` vs `trim()`, aur `lines()` ki counting

| | `isBlank()` | `isEmpty()` | `strip()` | `trim()` |
| --- | --- | --- | --- | --- |
| Kya karta hai | Empty ya whitespace check | `length() == 0` check | Unicode whitespace hatata hai | `<= U+0020` hatata hai |
| `"  "` par | `true` | `false` | `""` | `""` |
| `U+2003` em space par | `true` | `false` | Hatt jata hai | Bacha rehta hai |
| `U+00A0` no-break space par | `false` | `false` | Bacha rehta hai | Bacha rehta hai |
| Common pitfall | `isEmpty` ke barabar samajhna | Forms mein `"  "` accept karna | Unicode par `trim()` lagana | `trim()` se `U+2003` hatne ki ummeed |

`trim()` aur `strip()` ka farak samjho: `trim()` Java 1.0 se hai aur sirf `<= U+0020` wale characters (ASCII space aur control chars) hatata hai, isliye `U+2003` jaisa Unicode space bach jaata hai. `strip()` `Character.isWhitespace` use karta hai, jo `U+2003` jaise Unicode space separators ko pehchanta hai par non-breaking spaces `U+00A0`, `U+2007`, aur `U+202F` ko jaan-boojh kar bahar rakhta hai—isliye `strip()` bhi in teeno ko chhod deta hai. Wahin `lines()` ek lazy `Stream<String>` return karta hai aur single trailing newline ko aakhri line ka end maanta hai, nayi empty line nahi—isliye `"a\n".lines().count()` `1` hota hai, jabki `"a\nb".lines().count()` `2` hota hai.

## Example

Pehle do-space string par `isBlank()` aur `isEmpty()` compare karo.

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

Agla, `strip()` se aas-paas ki spaces hatao aur `lines().count()` se lines gino.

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

### Khud try karo

`"hi".isBlank()` kya return karta hai, aur `"a\n".lines().count()` `2` ke bajaye `1` kyun hota hai?

:::answer
`"hi".isBlank()` `false` return karta hai kyunki ismein letters hain. `"a\n".lines().count()` `1` hota hai kyunki trailing newline bina extra empty line banaye `"a"` ko terminate karti hai.
:::

Saath hi Java 11 ke `String.repeat(int)` aur `Files.writeString` / `Files.readString` ka quick demo, aur proof ki `strip()` non-breaking space ko nahi hatata:

```java Java11Extras.java run
import java.nio.file.Files;
import java.nio.file.Path;

public class Java11Extras {
    public static void main(String[] args) throws Exception {
        // repeat() duplicates a string; Files.readString/writeString handle UTF-8 text
        System.out.println("go!".repeat(3));
        String nbsp = "\u00A0hi\u00A0";
        System.out.println(nbsp.strip().length());
        Path tmp = Files.createTempFile("j11-", ".txt");
        Files.writeString(tmp, "hello java 11");
        System.out.println(Files.readString(tmp));
        Files.deleteIfExists(tmp);
    }
}
```

**Expected output**

```output
go!go!go!
4
hello java 11
```

`4` dikhata hai ki dono `U+00A0` characters `strip()` ke baad bhi bache, kyunki `Character.isWhitespace('\u00A0')` `false` hai.

## Common mistakes

- DTO validation mein `s != null && !s.isEmpty()` likh kar yeh maan lena ki blank input ruk gaya—`"  "` is check ko aaraam se paar kar jaata hai, isliye `!s.isBlank()` lagao.
- `isBlank()` ko `isEmpty()` ke barabar samajhna: `"  "` blank (`true`) hai kyunki usmein sirf whitespace hai, par empty (`false`) nahi kyunki uski length `2` hai.
- Aadat se Unicode input par `trim()` laga dena, jo `U+2003` jaise spaces ko chhod deta hai jahan `strip()` saaf hata deta hai.
- `"a\n".lines().count()` se `2` ki ummeed karna—kuch `split()` calls ke ulta, `lines()` aakhri trailing newline ke baad extra empty line nahi banata, isliye result `1` aata hai.

## Summary

- `isBlank()` empty ya whitespace-only strings ke liye `true` return karta hai; `isEmpty()` sirf `length() == 0` check karta hai.
- `"  "` par `isBlank()` `true` hota hai jabki `isEmpty()` `false` hota hai.
- `strip()` `Character.isWhitespace` use karta hai (`trim()` ke `<= U+0020` se zyada Unicode spaces hatata hai, par non-breaking spaces `U+00A0`, `U+2007`, aur `U+202F` survive karte hain).
- `lines()` `\n`, `\r`, aur `\r\n` par split karke `Stream<String>` deta hai, aur trailing newline ke liye extra line nahi jodta.
- `isBlank`, `strip`, aur `lines` Java 11 (September 2018 LTS) mein introduce hue the.

## Practice

1. `BlankCheck` se kaun si do lines print hoti hain, aur woh alag kyun hain?

:::answer
`true` aur `false`. `"  "` poora whitespace hai (`isBlank()` `true` hai), par iski length `2` hai (`isEmpty()` `false` hai).
:::

2. `StripLines` kya print karta hai, aur `"a\n".lines().count()` `1` kyun hota hai?

:::answer
`meera` aur `2`. `"a\n"` mein trailing newline doosri empty line banaye bina pehli line ko khatam karti hai, isliye `lines().count()` `1` return karta hai.
:::

## Interview Q&A

:::qa
isBlank aur isEmpty mein kya farak hai?
---
`isEmpty()` sirf tab `true` deta hai jab `length() == 0` ho. `isBlank()` (Java 11+) tab `true` deta hai jab string empty ho ya sirf whitespace characters rakhti ho, jo input validation ke liye ideal hai.
:::

:::qa
strip trim se kab alag hota hai?
---
`strip()` `Character.isWhitespace` use karta hai aur Unicode whitespace (jaise em space `U+2003`) hatata hai—par non-breaking spaces `U+00A0`, `U+2007`, `U+202F` bache rehte hain kyunki `Character.isWhitespace` unhe exclude karta hai—jabki `trim()` sirf `U+0020` ya usse neeche ke code points hatata hai.
:::

:::qa
"a\nb".lines().count() 2 aur "a\n".lines().count() 1 kyun deta hai?
---
`lines()` trailing line terminator ko aakhri line ka end maanta hai, na ki kisi extra empty line se pehle ka separator.
:::

:::qa
lines() kya return karta hai?
---
Yeh line terminators hata kar `\n`, `\r`, aur `\r\n` par split ki gayi lines ki `Stream<String>` return karta hai, jo `filter`, `map`, ya `count` ke liye ready hoti hai.
:::

### Interview me ye bolo:

- "`isEmpty()` sirf `0` length dekhta hai, jabki `isBlank()` spaces/tabs wali string par bhi `true` deta hai."
- "`strip()` Unicode whitespace pehchanta hai (`trim()` sirf `<= U+0020` hatata hai), halanki non-breaking spaces `U+00A0`, `U+2007`, `U+202F` ko `strip()` bhi nahi hatata."
- "Java 11 mein `repeat(n)`, `lines()`, `Files.readString`/`writeString`, aur built-in `HttpClient` daily backend code ko bahut concise banate hain."
