---
title: Strings
slug: strings
section: java-core
description: String is an immutable object for text—stored in a shared String pool and compared by characters with equals(), never ==.
tags: [string, equals, immutability]
template: concept
---

## Why it matters

If a login check compares emails with `==`, it passes for two literals in a unit test and silently fails in production when one string is built dynamically. Similarly, calling `raw.trim()` without saving the return value leaves leading/trailing spaces untouched.

Where you'll see this in a real job: sanitizing user input, null-safe equality checks (`"PAID".equals(status)`), and avoiding O(n²) allocations when joining strings in loops.

## Definition

A **`String`** is an **immutable** object holding a sequence of characters.
- Methods like `trim()`, `toUpperCase()`, `replace()`, and `substring()` never edit the original—they return a **new** `String`.
- `length()` is a method (with parentheses), and indexing is 0-based.

## How it works

### 1. Immutability & Why It Matters

Java makes `String` immutable for three reasons:
1. **String pool sharing:** Multiple variables can safely share `"UPI"` without mutating it for each other.
2. **Hash caching:** `String` caches its `hashCode()` (essential for `HashMap` lookups).
3. **Security:** File paths, URLs, and credentials cannot be altered after validation.

### 2. The String Pool & `==` vs `equals()`

String literals (`"UPI"`) live in the **String pool**, so two `"UPI"` literals share one object (`==` is `true`). However, `new String("UPI")` or runtime concatenation (`left + "I"`) creates a separate heap object (`==` is `false`, `equals` is `true`). Calling `.intern()` returns the pooled reference.

| | `==` | `equals()` |
| --- | --- | --- |
| What it checks | Same object reference in memory | Same sequence of characters |
| Syntax | `a == b` | `"UPI".equals(input)` |
| Common pitfall | Passes on literals, fails on dynamic strings | Calling `input.equals(...)` when `input` is `null` |

Which one should you pick? Always use `equals()` (or `equalsIgnoreCase()`) for text—put the non-null literal first (`"UPI".equals(input)`) to avoid `NullPointerException`.

### 3. Essential Methods

- **`isEmpty()` vs `isBlank()`:** `isEmpty()` is `true` only when `length() == 0`; `isBlank()` is also `true` for whitespace-only strings (`"  ".isBlank()` is `true`).
- **`trim()` vs `strip()`:** Both remove leading/trailing whitespace and return a new `String` (`strip()` in Java 11+ also handles all Unicode spaces).
- **`substring(start, end)`:** Includes `start` up to `end - 1` (end is exclusive).
- **`compareTo()`:** Returns `0` when equal, negative if smaller, positive if larger—don't treat it as a boolean.

## Example

First, compare pooled literals, `new String`, `intern()`, and runtime `+`.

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

- `a == b` and `a == c.intern()` are `true`, while `a == c` and `a == built` are `false`—only `equals` is reliably `true` for all of them.

Next, sanitize and inspect text with `trim`, `toUpperCase`, `replace`, `isEmpty`, `isBlank`, and `compareTo`.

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

- `raw` stayed unchanged (`length() == 9`), while `clean` holds `"meera"` (`length() == 5`).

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

- `substring(3, 7)` extracts indexes `3, 4, 5, 6` (`"2024"`).

### Try it yourself

`String id = "  UPI  ".trim().toLowerCase();` — what is `id`, and what does `"upi".equals(id)` return?

:::answer
`id` is `"upi"`, and `"upi".equals(id)` returns `true` (and is null-safe if `id` were ever `null`).
:::

## Common mistakes

- **Ignoring return values:** Calling `city.trim();` without `city = city.trim();` discards the trimmed string.
- **Comparing text with `==`:** Fails on `new String(...)` and runtime-concatenated strings.
- **Calling `input.equals("upi")` on nullable input:** Put the literal first (`"upi".equals(input)`).
- **Concatenating with `+` inside a loop:** Allocates a new `String` on every pass; use `StringBuilder` instead.

## Summary

- `String` is immutable: methods like `trim()`, `replace()`, and `toUpperCase()` return new `String` objects.
- String literals share one object in the **String pool**, whereas `new String` and runtime `+` create new objects.
- Always compare string contents with `equals()` (null-safe: `"literal".equals(var)`), never `==`.
- `length()` is a method, `substring(start, end)` excludes `end`, and `isBlank()` catches whitespace-only strings.
- Use `StringBuilder` instead of `+` when building strings inside loops.

Next, you will learn **`StringBuilder`** to build and edit text in place without creating garbage copies in loops.

## Practice

1. `String a = new String("upi");` and `String b = "upi";`. What do `a == b` and `a.equals(b)` print?

:::answer
`a == b` prints `false` (different objects), while `a.equals(b)` prints `true` (matching characters).
:::

## Interview Q&A

:::qa
Why is String immutable in Java?
---
Immutability enables safe **String pool** sharing, allows `String` to cache its `hashCode()` for fast `HashMap` lookups, and protects sensitive values (URLs, file paths, credentials) from modification after validation.
:::

:::qa
What is the difference between == and equals() on Strings?
---
`==` compares object references (memory identity), which only matches for pooled literals or `intern()`. `equals()` compares the actual characters and should always be used for text equality.
:::

:::qa
How do isEmpty() and isBlank() differ?
---
`isEmpty()` returns `true` only when `length() == 0`. `isBlank()` returns `true` for `""` and also for strings containing only whitespace (e.g., `"   "`).
:::

:::qa
Why is + inside a loop bad for Strings?
---
Because `String` is immutable, `s = s + item` inside a loop allocates a new `String` and copies all prior characters on every iteration. Use `StringBuilder` to mutate one buffer instead.
:::
