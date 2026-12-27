---
title: Strings
slug: strings
section: java-core
description: String text ke liye ek immutable object hai—literals aur interned strings String pool mein rehte hain aur text equals() se compare hota hai, == se nahi.
tags: [string, equals, immutability]
template: concept
---

## Why it matters

Socho aapne ek login check mein do emails ko `==` se compare kiya. Unit test mein jab dono literals the tab code pass ho gaya, lekin production mein jab ek email user input ya database se aaya to check silently fail ho gaya! Aur isi tarah agar aap `raw.trim()` likh kar return value save na karo, to original spaces wahin ke wahin reh jaati hain.

Yeh dono surprises Java ke do core design rules ki wajah se hote hain: `String` objects **immutable** hote hain, aur string literals heap memory ke ek special **String pool** mein rehte hain. Ek baar yeh dono concepts dimaag mein baith gaye, to `==` vs `equals()` aur method return values bilkul crystal clear ho jayenge.

## Definition

**`String`** Java mein ek **immutable** object hai jo characters ka sequence store karta hai. Immutable hone ka matlab hai ki ek baar memory mein `String` ban gaya, to uske characters kabhi badal nahi sakte—`trim()`, `toUpperCase()`, `replace()`, aur `substring()` jaise methods original `String` ko chhoote bhi nahi, balki ek naya `String` (ya koi badlav na hone par kabhi-kabhi wahi `this`) return karte hain.

Yeh bhi yaad rakho ki `String` par `length()` ek **method** hai (parentheses ke saath, array ke `arr.length` ki tarah nahi), aur indexing `0` se shuru hoti hai.

## How it works

### Java ne `String` ko immutable kyun banaya

Java ke designers `String` ko mutable bhi rakh sakte the, phir immutable kyun rakha? Iske peeche teen bade kaaran hain:

- **Safe String pool sharing:** Agar do variables `a` aur `b` pool mein ek hi `"UPI"` object ko point kar rahe hain, to agar `String` mutable hota to `a` ko badalne par `b` bhi kharab ho jaata. Immutability sharing ko 100% safe banati hai.
- **Cached hash code:** Kyunki `String` kabhi badalta nahi, Java uska `hashCode()` ek baar nikal kar cache kar leta hai. Isi wajah se `HashMap` aur `HashSet` mein `String` keys bahut fast chalti hain.
- **Security:** File paths, database URLs, aur passwords validation ke baad peeche se badle nahi ja sakte.

### String Pool aur `==` kyun dhokha deta hai

Jab aap literal likhte ho jaise `String a = "UPI";`, to JVM heap ke andar **String pool** check karta hai. Agar `"UPI"` pehle se wahan hai, to Java wahi purana address de deta hai; nahi hai, to pool mein `"UPI"` bana deta hai. Isliye do literals par `a == b` `true` aata hai—kyunki dono ke paas ek hi memory address hai. Yahi baat compile-time constant expressions par bhi laagu hoti hai: `"UP" + "I"` ko `javac` compile time par hi `"UPI"` mein fold kar deta hai, isliye `"UP" + "I" == "UPI"` bhi `true` hota hai.

Lekin jaise hi aap `new String("UPI")` likhte ho ya runtime par kisi non-constant variable ke saath `left + "I"` jodte ho, Java regular heap mein ek **bilkul naya object** banata hai. Characters same hain, isliye `a.equals(c)` `true` hai, lekin memory address alag hone se `a == c` `false` ho jaata hai. `c.intern()` call karne par pool wala reference wapas milta hai.

| | `==` | `equals()` |
| --- | --- | --- |
| Kya check karta hai | Memory mein same object reference | Same characters ka sequence |
| Syntax | `a == b` | `"UPI".equals(input)` |
| Common pitfall | Literals par pass, dynamic strings par fail | `input` `null` hone par `input.equals(...)` crash hona |

Text compare karne ke liye `==` par kabhi bharosa mat karo—hamesha `equals()` ya `equalsIgnoreCase()` use karo. Aur ek pro tip: non-null literal ko hamesha left side par rakho (`"UPI".equals(input)`). Agar `input` `null` hua bhi, to `"UPI".equals(null)` crash karne ke bajaye safely `false` dega.

### Text check, clean, aur slice karne ke zaroori methods

Kuch rozmarra ke methods par aksar log galti kar dete hain:
- `isEmpty()` sirf tab `true` deta hai jab `length() == 0` ho, jabki `isBlank()` (Java 11+) `"  "` jaise sirf spaces wale strings par bhi `true` deta hai.
- `trim()` aur `strip()` dono aage-peeche ke spaces hata kar `String` dete hain—spaces hatne par naya `String`, aur agar kuch strip karne ko na ho to wahi `this` return hota hai (`strip()` sabhi Unicode spaces bhi saaf karta hai).
- `substring(start, end)` `start` ko shamil karta hai aur `end` se ek pehle ruk jaata hai (`end` exclusive hai).
- `compareTo()` `int` return karta hai (equal par `0`, chhota hone par negative, bada hone par positive)—ise `boolean` mat samjho.

## Example

Pehle memory mein pooled literals, `new String`, `intern()`, aur runtime `+` ko trace karo.

```java PoolCheck.java run
public class PoolCheck {
    public static void main(String[] args) {
        // literals and compile-time constants share the pool; new and runtime + do not
        String a = "UPI";
        String b = "UPI";
        String folded = "UP" + "I";
        String c = new String("UPI");
        String left = "UP";
        String built = left + "I";
        System.out.println(a == b);
        System.out.println(a == folded);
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
true
false
true
true
false
true
```

Dekho `a`, `b`, aur compile-time constant `"UP" + "I"` (`folded`) ek hi pooled `"UPI"` ko point karte hain, isliye `a == b` aur `a == folded` `true` hain. Wahin `c` aur runtime `built` (`left + "I"`) alag heap addresses par bane hain (`a == c` aur `a == built` dono `false`), jabki `c.intern()` pool wala address deta hai (`true`) aur `equals()` har case mein `true` deta hai.

Ab `trim`, `toUpperCase`, `replace`, `isEmpty`, `isBlank`, aur `compareTo` ke saath immutability dekho.

```java NameClean.java run
public class NameClean {
    public static void main(String[] args) {
        // trim and case methods leave raw unchanged (returning a new String when changed)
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

Dhyan do `raw.trim()` ke baad bhi `raw.length()` `9` hi raha, kyunki `trim()` ne `raw` ko badla nahi balki ek naya `String` (`clean`, length `5`) banaya. Aur yeh bhi dekho ki `"  ".isEmpty()` `false` hai (length `2` hai), lekin `"  ".isBlank()` `true` hai.

Aakhir mein `substring` aur `split` se ek structured ID ko slice aur split karo.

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

`substring(3, 7)` index `3` (`'2'`) se shuru hokar index `7` (`'-'`) se ek pehle rukta hai, isliye `"2024"` milta hai.

### Khud try karo

Agar aap likho `String id = "  UPI  ".trim().toLowerCase();`, to `id` kya hoga aur `"upi".equals(id)` kya return karega?

:::answer
`id` `"upi"` banega, kyunki `trim()` spaces hata kar `"UPI"` deta hai aur `toLowerCase()` use `"upi"` bana deta hai. `"upi".equals(id)` `true` return karega—aur `"upi"` ko pehle rakhne se `id` `null` hone par bhi `NullPointerException` nahi aayega.
:::

## Common mistakes

- `city = city.trim();` likhne ke bajaye sirf `city.trim();` likh dena, jisse trimmed string kho jaati hai aur `city` purana hi rehta hai.
- Text ko `==` se compare karna, jo test mein literals par chal jaata hai aur `new String(...)` ya user input par fail ho jaata hai.
- Nullable input par `input.equals("upi")` likhna, jabki safe tareeka `"upi".equals(input)` hai.
- Loop ke andar `+` se strings jodna, jo har iteration par ek naya `String` allocate karke saare characters copy karta hai.

## Summary

- `String` immutable hai, isliye `trim()`, `replace()`, aur `toUpperCase()` jaise methods original ko nahi badalte balki naya `String` (ya koi badlav na hone par `this`, jaise bina outer spaces par `trim()` ya `substring(0)`) return karte hain.
- String literals aur compile-time constant expressions (`"UP" + "I"`) String pool mein ek hi object share karte hain, jabki `new String(...)` aur runtime concatenation (`left + "I"`) heap mein naye objects banate hain.
- Text compare karne ke liye hamesha `equals()` (behtar hai `"literal".equals(var)`) use karo, `==` kabhi nahi.
- `length()` ek method hai, `substring(start, end)` mein `end` exclusive hota hai, aur `isBlank()` whitespace-only strings ko bhi pakadta hai.
- Loops mein `+` se string jodne se bacho kyunki baar-baar naye objects bante hain; uske liye `StringBuilder` use karo.

## Practice

1. Agar `String a = new String("upi");` aur `String b = "upi";` hai, to `a == b` aur `a.equals(b)` kya print karenge?

:::answer
`a == b` `false` print karega kyunki `new String("upi")` pool se bahar ek alag heap object banata hai, jabki `a.equals(b)` `true` print karega kyunki dono ke characters `"upi"` hain.
:::

## Interview Q&A

:::qa
Java mein String immutable kyun hota hai?
---
Immutability ki wajah se String pool mein safe sharing ho paati hai, `String` apna `hashCode()` cache kar sakta hai (jo `HashMap` ke liye zaroori hai), aur file paths, URLs, ya credentials jaise sensitive values validation ke baad badle nahi ja sakte.
:::

:::qa
Strings par == aur equals() mein kya farak hai?
---
`==` memory mein object references (addresses) compare karta hai—yeh kisi bhi do variables par `true` dega jo same object ko point karein (jaise `String b = a;`, pooled literals, ya `.intern()`). `equals()` objects ke andar ke actual characters compare karta hai, isliye text comparison ke liye hamesha `equals()` use karna chahiye.
:::

:::qa
isEmpty() aur isBlank() mein kya farak hai?
---
`isEmpty()` sirf tab `true` deta hai jab `length() == 0` ho (`""`). `isBlank()` `""` ke saath-saath sirf whitespace wale strings (jaise `"   "` ya `"\t"`) par bhi `true` deta hai.
:::

:::qa
Loop ke andar + se String jodna performance ke liye bura kyun hai?
---
Kyunki `String` immutable hai, loop mein `s = s + item` har pass par ek naya `String` allocate karke pichhle saare characters copy karta hai, jisse O(n) loop O(n²) ban jaata hai. `StringBuilder` ek hi mutable buffer mein in-place edit karta hai.
:::

### Interview me ye bolo:

- "Java mein `String` immutable hoti hai; methods original text nahi badalte balki nayi `String` (ya unchanged hone par `this`) return karte hain."
- "Text compare karne ke liye hamesha `.equals()` lagana chahiye kyunki `==` content nahi, object reference check karta hai."
- "Immutable hone ki wajah se `String` thread-safe rehti hai aur `HashMap` ki key ke liye sabse reliable hoti hai."
