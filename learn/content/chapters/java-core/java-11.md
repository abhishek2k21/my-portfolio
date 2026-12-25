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

Input validation aksar fail ho jaati hai jab users `"  "` submit karte hain—`isEmpty()` `false` return karta hai kyunki length `2` hai, jisse blank names database mein chale jaate hain. Java 11 ne whitespace aur multi-line strings ko accurately handle karne ke liye `isBlank()`, `strip()`, aur `lines()` add kiye.

Asli job mein yeh yahan dikhega: request DTO fields validate karna (`isBlank()`), Unicode input sanitize karna (`strip()`), aur multi-line config ya log payloads parse karna (`lines()`).

## Definition

Java 11 (September 2018 LTS) ne teen key `String` helper methods jode:
- **`isBlank()`** — `true` agar string empty (`length == 0`) ho ya **sirf whitespace** rakhti ho.
- **`strip()`** — `Character.isWhitespace` use karke leading aur trailing whitespace hatata hai (`trim()` ke ulta, jo `U+2003` jaisa Unicode whitespace chhod deta hai).
- **`lines()`** — terminators rakhe bina `\n`, `\r`, `\r\n` par `Stream<String>` mein split karta hai.

## How it works

### 1. `isBlank()` vs. `isEmpty()`

`isEmpty()` strictly `length() == 0` check karta hai, isliye `"  ".isEmpty()` `false` hota hai. `isBlank()` characters inspect karta hai aur pehle non-whitespace character par ruk jaata hai, isliye `"  ".isBlank()` `true` aur `"hi".isBlank()` `false` hota hai.

```text
"  ".isEmpty();   // false (length 2 hai)
"  ".isBlank();   // true  (sab whitespace hai)
"a\n".lines().count(); // 1 (trailing newline extra empty line nahi banati)
```

### 2. `strip()` vs. `trim()` aur `lines()`

| | `isBlank()` | `isEmpty()` | `strip()` | `trim()` |
| --- | --- | --- | --- | --- |
| Kya karta hai | Empty ya whitespace check | `length() == 0` check | Unicode whitespace hatata hai | `<= U+0020` hatata hai |
| `"  "` par | `true` | `false` | `""` | `""` |
| `U+2003` em space par | `true` | `false` | Hatt jata hai | Bacha rehta hai |
| Common pitfall | `isEmpty` ke barabar samajhna | Forms mein `"  "` accept karna | Unicode par `trim()` lagana | `trim()` se `U+2003` hatne ki ummeed |

`lines()` ek lazy `Stream<String>` return karta hai aur single trailing newline ko ignore karta hai (`"a\n".lines().count()` `1` hai, jabki `"a\nb".lines().count()` `2` hai).

## Example

Pehle do-space string par `isBlank()` aur `isEmpty()` compare karein.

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

Agla, `strip()` se aas-paas ki spaces hatayein aur `lines().count()` se lines ginein.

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

## Common mistakes

- **`isBlank()` ko `isEmpty()` se confuse karna:** `"  "` blank (`true`) hai par empty (`false`) nahi.
- **Unicode input ke liye `trim()` use karna:** `trim()` sirf `<= U+0020` characters hatata hai; poore Unicode whitespace ke liye `strip()` use karein.
- **`"a\n".lines().count()` se `2` ki ummeed:** Kuch `split()` calls ke ulta, `lines()` final newline ke baad trailing empty line nahi banata.
- **DTO validation mein `isBlank()` ignore karna:** Sirf `!= null && !s.isEmpty()` check karne se whitespace-only strings pass ho jaati hain.

## Summary

- `isBlank()` empty ya whitespace-only strings ke liye `true` return karta hai; `isEmpty()` sirf `length() == 0` check karta hai.
- `"  "` par `isBlank()` `true` hota hai jabki `isEmpty()` `false` hota hai.
- `strip()` saara Unicode whitespace (`Character.isWhitespace`) hatata hai, jabki `trim()` sirf `<= U+0020` hatata hai.
- `lines()` `\n`, `\r`, aur `\r\n` par split karke `Stream<String>` deta hai, aur trailing newline ke liye extra line nahi jodta.
- `isBlank`, `strip`, aur `lines` Java 11 (September 2018 LTS) mein introduce hue the.

Aage pattern-matching `instanceof` (`instanceof String name`) aapko ek hi step mein type test aur variable bind karne deta hai.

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
`strip()` `Character.isWhitespace` use karta hai aur saara Unicode whitespace (jaise em space `U+2003`) hatata hai, jabki `trim()` sirf `U+0020` ya usse neeche ke code points hatata hai.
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