---
title: Strings
slug: strings
section: java-core
description: String is an immutable object for text—literals and interned strings live in the String pool, and text is compared with equals(), never ==.
tags: [string, equals, immutability]
template: concept
---

## Why it matters

Imagine writing a login check that compares two emails with `==`. It passes every unit test where you used string literals, then silently fails in production the moment an email comes from user input or a database! Even weirder, calling `raw.trim()` on a name leaves the original spaces completely untouched if you forget to save the return value.

Both of those surprises happen because of two core design choices in Java: `String` objects are **immutable**, and string literals live in a special **String pool** in heap memory. Once you see how those two pieces fit together, `==` vs `equals()` and method return values click immediately.

## Definition

A **`String`** is an **immutable** object that stores characters. Once created, its characters never change. Methods like `trim()`, `toUpperCase()`, `replace()`, and `substring()` leave the original intact and return a new `String` (or `this` when nothing changed).

Also remember: `length()` on a `String` is a **method** (so it needs parentheses, unlike `arr.length` on an array), and character positions are 0-indexed.

## How it works

### Why Java made `String` immutable

Why not let `String` mutate in place? Java's designers made `String` immutable for three fundamental reasons:

- **Safe String pool sharing:** If two variables `a` and `b` point to the same `"UPI"` object in the pool, changing `a` could silently corrupt `b` if strings were mutable. Immutability makes sharing 100% safe.
- **Cached hash codes:** Because a `String` never changes, Java computes its `hashCode()` once and caches it. That makes `String` fast and reliable as a key in `HashMap` and `HashSet`.
- **Security:** File paths, database URLs, and passwords passed into security checks cannot be mutated behind the scenes after validation.

### The String Pool and why `==` betrays you

When you write a string literal like `String a = "UPI";`, the JVM checks a special area in the heap called the **String pool**. If `"UPI"` is already there, Java reuses the exact same reference; if not, it puts `"UPI"` in the pool. That is why `a == b` is `true` for two literals—both variables hold the same memory address. The same happens for compile-time constant expressions like `"UP" + "I"`: `javac` folds them at compile time into `"UPI"`, so `"UP" + "I" == "UPI"` is also `true`.

Write `new String("UPI")` or join strings at runtime using a non-constant variable (`left + "I"`), and Java creates a **new object** on the regular heap. The text matches, so `a.equals(c)` is `true`. The addresses differ, so `a == c` is `false`. Calling `c.intern()` returns the pooled reference instead.

| | `==` | `equals()` |
| --- | --- | --- |
| What it checks | Same object reference in memory | Same sequence of characters |
| Syntax | `a == b` | `"UPI".equals(input)` |
| Common pitfall | Passes on literals, fails on dynamic strings | Calling `input.equals(...)` when `input` is `null` |

Never gamble with `==` for text—always compare characters with `equals()` or `equalsIgnoreCase()`. Even better, put the known non-null literal on the left (`"UPI".equals(input)`): if `input` happens to be `null`, `"UPI".equals(null)` safely returns `false` instead of throwing a `NullPointerException`.

### Checking, cleaning, and slicing text

A few everyday methods trip people up when they assume they work like arrays or booleans:
- `isEmpty()` returns `true` only when `length() == 0`, whereas `isBlank()` (Java 11+) also returns `true` for whitespace-only strings like `"  "`.
- `trim()` and `strip()` both return a `String` with leading and trailing whitespace removed—returning a new `String` when characters are removed, or `this` when nothing needed stripping (`strip()` handles more Unicode whitespace than `trim()`, though non-breaking space `U+00A0` survives).
- `substring(start, end)` includes `start` and stops right before `end` (`end` is exclusive).
- `compareTo()` returns an `int` (`0` if equal, negative if smaller alphabetically, positive if larger)—never treat it as a `boolean`.

## Example

First, trace pooled literals, `new String`, `intern()`, and runtime concatenation in memory.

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

Notice how `a`, `b`, and the compile-time constant `"UP" + "I"` (`folded`) all point to the same pooled `"UPI"`, so `a == b` and `a == folded` are `true`. Meanwhile, `c` and runtime `built` (`left + "I"`) live at separate heap addresses (`a == c` and `a == built` are both `false`), while `c.intern()` returns the pooled address (`true`) and `equals()` returns `true` every single time.

Next, watch immutability in action with `trim`, `toUpperCase`, `replace`, `isEmpty`, `isBlank`, and `compareTo`.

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

Look at `raw` after `raw.trim()`: `raw.length()` is still `9` because `trim()` created a new `String` (`clean`, length `5`) instead of modifying `raw`. Also notice `"  ".isEmpty()` is `false` (length is `2`), while `"  ".isBlank()` is `true`.

Finally, slice and split a structured ID using `substring` and `split`.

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

`substring(3, 7)` starts at index `3` (`'2'`) and stops before index `7` (`'-'`), giving `"2024"`.

### Try it yourself

Suppose you write `String id = "  UPI  ".trim().toLowerCase();`. What is `id`, and what does `"upi".equals(id)` return?

:::answer
`id` becomes `"upi"`, because `trim()` removes the spaces and returns `"UPI"`, and `toLowerCase()` returns `"upi"`. `"upi".equals(id)` returns `true`—and placing `"upi"` first keeps it safe from `NullPointerException` even if `id` were `null`.
:::

## Common mistakes

- Calling `city.trim();` without reassigning `city = city.trim();`, which throws away the new trimmed `String` and leaves `city` unchanged.
- Comparing strings with `==`, which accidentally works on literals in tests and breaks on `new String(...)` or user input.
- Writing `input.equals("upi")` when `input` might be `null`, instead of the null-safe `"upi".equals(input)`.
- Using `+` to concatenate strings inside a loop, which allocates and copies a brand-new `String` on every iteration.

## Summary

- A `String` is immutable, so methods like `trim()`, `replace()`, and `toUpperCase()` never edit the original—they return a new `String` (or `this` when nothing changed, such as `trim()` with no outer spaces or `substring(0)`).
- String literals and compile-time constant expressions (`"UP" + "I"`) share a single object in the String pool, whereas `new String(...)` and runtime concatenation (`left + "I"`) create separate objects in heap memory.
- Always compare string contents with `equals()` (ideally `"literal".equals(var)` to avoid `NullPointerException`), never `==`.
- `length()` is a method, `substring(start, end)` excludes `end`, and `isBlank()` catches whitespace-only text that `isEmpty()` misses.
- Avoid `+` on `String` inside loops because of repeated object copying; reach for `StringBuilder` instead.

## Practice

1. Given `String a = new String("upi");` and `String b = "upi";`, what do `a == b` and `a.equals(b)` print?

:::answer
`a == b` prints `false` because `new String("upi")` forces a separate heap object outside the String pool, while `a.equals(b)` prints `true` because both hold the characters `"upi"`.
:::

## Interview Q&A

:::qa
Why is String immutable in Java?
---
Immutability makes String pool sharing safe across variables, allows `String` to cache its `hashCode()` for fast `HashMap` lookups, and prevents security-sensitive values like file paths, URLs, and credentials from being altered after validation.
:::

:::qa
What is the difference between == and equals() on Strings?
---
`==` checks whether two variables point to the exact same object address in memory (reference equality)—it is `true` for ANY two references to the same object (such as `String b = a;`, pooled literals, or `.intern()`). `equals()` compares the character sequence inside the objects and should always be used for text comparison.
:::

:::qa
How do isEmpty() and isBlank() differ?
---
`isEmpty()` returns `true` only when `length() == 0` (i.e., `""`). `isBlank()` returns `true` for `""` as well as any string containing only whitespace characters like `"   "` or `"\t"`.
:::

:::qa
Why is concatenating with + inside a loop bad for performance?
---
Because `String` is immutable, `s = s + item` inside a loop allocates a new `String` and copies every previous character on every pass, turning an O(n) loop into O(n²) work. Using `StringBuilder` updates one mutable buffer in place.
:::

### Say this in the interview:

- "`String` is immutable in Java; transformation methods return a new `String` (or `this` when no change is needed) without altering the original."
- "String literals are shared in the String Pool, so always compare text content with `.equals()` rather than `==`."
- "Immutability makes `String` inherently thread-safe, safe for `HashMap` keys, and able to cache its `hashCode`."
