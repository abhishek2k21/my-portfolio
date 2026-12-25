---
title: Strings
slug: strings
section: java-core
description: String text ke liye ek immutable object hai—shared String pool mein rehta hai aur equals() se compare hota hai, == se nahi.
tags: [string, equals, immutability]
template: concept
---

## Why it matters

Agar login check emails ko `==` se compare kare, to unit test mein do literals par pass ho jayega par production mein dynamically bane string par silently fail ho jayega. Isi tarah `raw.trim()` ka return value save na karne par spaces wahin reh jaati hain.

Asli job mein yeh yahan dikhega: user input sanitize karna, null-safe equality checks (`"PAID".equals(status)`), aur loops mein string jodte waqt O(n²) allocations se bachna.

## Definition

**`String`** characters ke sequence ko hold karne wala ek **immutable** object hai.
- `trim()`, `toUpperCase()`, `replace()`, aur `substring()` jaise methods original ko nahi badalte—woh ek **naya** `String` return karte hain.
- `length()` ek method hai (parentheses ke saath), aur indexing 0-based hoti hai.

## How it works

### 1. Immutability aur Iska Fayda

Java `String` ko teen bade reasons se immutable rakhta hai:
1. **String pool sharing:** Kai variables safely ek hi `"UPI"` object share kar sakte hain.
2. **Hash caching:** `String` apna `hashCode()` cache karta hai (`HashMap` lookups ke liye zaroori).
3. **Security:** File paths, URLs, aur credentials validation ke baad badle nahi ja sakte.

### 2. String Pool aur `==` vs `equals()`

String literals (`"UPI"`) **String pool** mein rehte hain, isliye do `"UPI"` literals ek hi object share karte hain (`==` `true` hota hai). Lekin `new String("UPI")` ya runtime concatenation (`left + "I"`) alag heap object banata hai (`==` `false`, `equals` `true`). `.intern()` pooled reference lautaata hai.

| | `==` | `equals()` |
| --- | --- | --- |
| Kya check karta hai | Memory mein same object reference | Same characters ka sequence |
| Syntax | `a == b` | `"UPI".equals(input)` |
| Common pitfall | Literals par pass, dynamic strings par fail | `input` `null` hone par `input.equals(...)` crash hona |

Kaun sa chunein? Text ke liye hamesha `equals()` (ya `equalsIgnoreCase()`) use karo—`NullPointerException` se bachne ke liye non-null literal pehle rakho (`"UPI".equals(input)`).

### 3. Zaroori Methods

- **`isEmpty()` vs `isBlank()`:** `isEmpty()` sirf `length() == 0` par `true` hai; `isBlank()` whitespace-only strings (`"  ".isBlank()` `true`) par bhi `true` deta hai.
- **`trim()` vs `strip()`:** Dono leading/trailing spaces hata kar naya `String` dete hain (`strip()` Java 11+ mein sabhi Unicode spaces bhi hatata hai).
- **`substring(start, end)`:** `start` se `end - 1` tak deta hai (`end` exclusive hai).
- **`compareTo()`:** Equal par `0`, chhota hone par negative, bada hone par positive deta hai—ise boolean mat samjho.

## Example

Pehle pooled literals, `new String`, `intern()`, aur runtime `+` compare karo.

```java PoolCheck.java run
public class PoolCheck {
    public static void main(String[] args) {
        // literals share one pooled object; new and + do not
        String a = "UPI";
        String b = "UPI";
        String c = new String("UPI");
        String left = "UP";
        String built = left + "I";
        System.out.println(a == b);
        System.out.println(a == c);
        System.out.println(a.equals(c));
        System.out.println(a == c.intern());
        System.out.println(a == built);
        System.out.println(a.equals(built));
    }
}
```

**Expected output**

```output
true
false
true
true
false
true
```

- `a == b` aur `a == c.intern()` `true` hain, jabki `a == c` aur `a == built` `false` hain—sirf `equals` sabke liye reliably `true` hai.

Ab `trim`, `toUpperCase`, `replace`, `isEmpty`, `isBlank`, aur `compareTo` se text clean aur inspect karo.

```java NameClean.java run
public class NameClean {
    public static void main(String[] args) {
        // trim and case methods return a new String
        String raw = "  meera  ";
        String clean = raw.trim();
        String loud = clean.toUpperCase();
        System.out.println(raw);
        System.out.println(clean);
        System.out.println(loud);
        System.out.println(raw.length());
        System.out.println(clean.length());
        System.out.println(clean.equals("meera"));
        System.out.println(clean.equalsIgnoreCase("MEERA"));
        System.out.println(clean.contains("ee"));
        System.out.println(clean.replace("ee", "i"));
        System.out.println(clean.isEmpty());
        System.out.println("  ".isEmpty());
        System.out.println("  ".isBlank());
        System.out.println(clean.compareTo("rahul"));
    }
}
```

**Expected output**

```output
  meera  
meera
MEERA
9
5
true
true
true
mira
false
false
true
-5
```

- `raw` unchanged raha (`length() == 9`), jabki `clean` mein `"meera"` (`length() == 5`) hai.

Aakhir mein `substring` aur `split` se ek structured ID slice aur split karo.

```java RollSlice.java run
public class RollSlice {
    public static void main(String[] args) {
        // end index is exclusive; split cuts on the hyphen
        String roll = "CS-2024-18";
        System.out.println(roll.length());
        System.out.println(roll.charAt(0));
        System.out.println(roll.substring(3, 7));
        System.out.println(roll.indexOf("2024"));
        String[] parts = roll.split("-");
        System.out.println(parts.length);
        System.out.println(parts[0]);
        System.out.println(parts[2]);
    }
}
```

**Expected output**

```output
10
C
2024
3
3
CS
18
```

- `substring(3, 7)` indexes `3, 4, 5, 6` (`"2024"`) nikaalta hai.

### Khud try karo

`String id = "  UPI  ".trim().toLowerCase();` — `id` kya hai, aur `"upi".equals(id)` kya return karega?

:::answer
`id` `"upi"` hai, aur `"upi".equals(id)` `true` return karega (aur `id` `null` hone par bhi safe hai).
:::

## Common mistakes

- **Return values ignore karna:** `city = city.trim();` ke bina sirf `city.trim();` likhne se trimmed string kho jaati hai.
- **`==` se text compare karna:** `new String(...)` aur runtime-concatenated strings par fail hota hai.
- **Nullable input par `input.equals("upi")` chalana:** Literal pehle rakho (`"upi".equals(input)`).
- **Loop mein `+` se concatenate karna:** Har pass par naya `String` banta hai; iski jagah `StringBuilder` use karo.

## Summary

- `String` immutable hai: `trim()`, `replace()`, aur `toUpperCase()` jaise methods naye `String` objects return karte hain.
- String literals **String pool** mein ek object share karte hain, jabki `new String` aur runtime `+` naye objects banate hain.
- Text contents hamesha `equals()` (null-safe: `"literal".equals(var)`) se compare karo, `==` se nahi.
- `length()` ek method hai, `substring(start, end)` `end` ko exclude karta hai, aur `isBlank()` whitespace-only strings pakadta hai.
- Loops mein strings jodne ke liye `+` ki jagah `StringBuilder` use karo.

Aage aap **`StringBuilder`** seekhoge jo loops mein garbage copies banaye bina text ko in-place edit karta hai.

## Practice

1. `String a = new String("upi");` aur `String b = "upi";`. `a == b` aur `a.equals(b)` kya print karenge?

:::answer
`a == b` `false` print karega (alag objects), jabki `a.equals(b)` `true` print karega (matching characters).
:::

## Interview Q&A

:::qa
Java mein String immutable kyun hota hai?
---
Immutability safe **String pool** sharing allow karti hai, `HashMap` ke liye `hashCode()` cache karne deti hai, aur sensitive values (URLs, file paths, credentials) ko validation ke baad badalne se bachati hai.
:::

:::qa
Strings par == aur equals() mein kya farak hai?
---
`==` object references (memory identity) compare karta hai, jo sirf pooled literals ya `intern()` par match hota hai. `equals()` actual characters compare karta hai aur text equality ke liye hamesha wahi use karna chahiye.
:::

:::qa
isEmpty() aur isBlank() mein kya farak hai?
---
`isEmpty()` sirf `length() == 0` par `true` deta hai. `isBlank()` `""` ke saath-saath sirf whitespace wali strings (jaise `"   "`) par bhi `true` deta hai.
:::

:::qa
Loop ke andar + use karna Strings ke liye bura kyun hai?
---
Kyunki `String` immutable hai, loop mein `s = s + item` har iteration par ek naya `String` allocate karke saare pichhle characters copy karta hai. Ek hi buffer mutate karne ke liye `StringBuilder` use karo.
:::
