---
title: Strings
slug: strings
section: java-core
description: A String holds text and does not change. equals compares the letters, and == compares the object.
tags: [string, equals, immutability]
template: concept
---

## Why it matters

Suppose an attendance sheet stores `meera`, while the login box reads `  meera  ` and rejects her because spaces are characters and the trimmed result was never saved back. Even worse, checking two emails with `==` can pass for string literals in tests and silently fail at runtime when one string is built dynamically—letting the wrong person in or locking the right person out.

In interviews, you are expected to explain `String` immutability, the String pool, `equals()` vs `==`, and why methods like `trim()` or `replace()` return a new `String`.

Where you'll see this in a real job: a signup form looks identical on screen, yet fails equality checks in the backend because of trailing spaces or `==`.

## Definition

A **`String`** is an immutable object that holds a sequence of characters. Once created, its characters never change—any method that looks like an edit actually returns a brand-new `String` while leaving the original untouched.

Tiny example: `"  meera  ".trim()` returns a new `String` `"meera"`, while the original `"  meera  "` remains unchanged if a variable still points to it.

## How it works

### Text is an object

`String` is a class, not a primitive like `int`, so a `String` variable holds a reference to an object. Double quotes (`"A"`) create a `String`, while single quotes (`'A'`) create a `char`—they are completely different types.

Because a `String` variable can be `null` (pointing to no object), calling `typed.equals("meera")` crashes with a `NullPointerException` if `typed` is `null`. A clean, safe habit is to call `equals` on the trusted non-null literal first: `"meera".equals(typed)` safely returns `false` when `typed` is `null`.

Note that `length()` on a `String` is a method (with parentheses), unlike an array's `length` field. Indexing still starts at `0`, and `charAt(i)` reads one `char`.

### Why the characters stay put

**Immutability** means a `String` object cannot be modified after creation. Methods like `trim()`, `toUpperCase()`, `substring()`, and `replace()` all allocate and return a new `String`—if you don't assign the return value (`String clean = raw.trim();`), your variable still points to the old, unedited text.

Java makes `String` immutable for three big reasons:
1. **Safe sharing & String pool:** Multiple variables and the String pool can safely share the same `"UPI"` object without one caller mutating it under another's feet.
2. **Hash caching:** A `String` caches its hash code (used heavily by `HashMap` later); if the text could mutate, that cached hash would break.
3. **Security:** Strings hold file paths, URLs, and database credentials—immutability prevents them from being altered after validation.

(`substring(start, end)` takes indexes `start` up to `end - 1`, and since Java 7u6 it copies only the slice rather than pinning the whole parent array in memory.)

### The pool, intern, and ==

String literals are placed in a pool. A pool is one shared place. It keeps one object for the same letters. Two variables written as `"UPI"` in the source point at one object, so `==` is true. `new String("UPI")` copies the letters into a fresh object that is not the pooled one. `==` is false and `equals` is true. `intern()` asks the pool for the shared object of those letters. After `intern()`, `==` against the literal is true again.

A join of two literals, `"UP" + "I"`, is folded by the compiler into one literal, so it is pooled too. A join that uses a variable, `left + "I"`, runs when the program runs. That result is a new `String`. The letters match `"UPI"` and the object does not, so `==` is false. This is why a test that passed on two literals fails on text that was built later. `equals` asks about the letters. That is the question a gate actually has.

| | == | equals |
| --- | --- | --- |
| What it is | Same object, or not | Same characters, or not |
| Syntax | `a == b` | `a.equals(b)` |
| When to use | You truly mean one object | Names, emails, cities, ids |
| Performance or memory | One reference check | Walks the characters |
| Common pitfall | True for two literals, false for the same letters built later | Calling it on a null variable |

Which one should you pick? Pick `equals` for text. Pick `==` only when the question is whether two variables share one object. That is the pool lesson, not a login check.

`equalsIgnoreCase` folds case and then compares. `compareTo` returns `0` when the letters match. It returns a negative number when the first string sorts first. It returns a positive number otherwise. `"meera".compareTo("rahul")` is `-5` because `m` is five code units before `r`. Do not treat that `-5` as a boolean. Zero means equal. Anything else means not equal.

### The methods a fresher is asked to use

`trim` removes code points at or below space U+0020 from both ends. `strip`, since Java 11, also removes other Unicode spaces. For an ordinary space from a form, `trim` is the one to show. `isEmpty` is true only for `""`, length 0. `isBlank` is true for `""` and for a string of only whitespace. `"  ".isEmpty()` is false and `"  ".isBlank()` is true. `contains` looks for a sequence. `replace` replaces a literal sequence, not a pattern. `indexOf` returns the first index, or `-1` when the piece is missing. `split` cuts on a pattern. A hyphen is safe. A dot is a special pattern, so this chapter cuts on `-` and does not use a dot.

`toUpperCase` and `toLowerCase` return new strings. They do not edit. Joining with `+` also returns a new `String`. One expression such as a greeting is fine. A loop that does `plus = plus + name` builds a new `String` on every pass and throws the previous one away. The buffer that avoids those copies is the next chapter. You will learn `StringBuilder` there. This chapter does not construct one.

## Example

Here we compare two `"UPI"` literals, one `new String`, and one runtime concatenation using `+`. Guess each boolean line before reading the output.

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

`a` and `b` point to the same pooled object, so `a == b` is `true`. `c` is a separate `new String` object with the same characters (`==` is `false`, `equals` is `true`), and `c.intern()` returns the pooled reference so `==` becomes `true`. `built` is concatenated at runtime from a variable, creating a new object (`==` is `false`), while `equals` is `true` because the characters match—which is why login checks must always use `equals`.

Next, a form field arrives with leading and trailing spaces. Guess the raw output and the cleaned results.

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

`raw` has 9 characters (two spaces, five letters, two spaces). `trim()` returns a new `"meera"` string without mutating `raw`, `toUpperCase()` returns `"MEERA"`, and `replace()` returns `"mira"` without mutating `clean`. Notice that `"  ".isEmpty()` is `false` (length is 2) while `"  ".isBlank()` is `true` (all whitespace), and `compareTo("rahul")` returns `-5` (not a boolean).

In this roll-number example, `substring(3, 7)` extracts the year and `split("-")` splits the parts around hyphens.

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

`roll` has 10 characters with `C` at index `0`. `substring(3, 7)` returns `"2024"` because index `7` (the second hyphen) is exclusive, `indexOf("2024")` returns `3`, and `split("-")` produces a 3-element array (`"CS"`, `"2024"`, `"18"`).

### Try it yourself

Suppose `"  UPI  ".trim().toLowerCase()` is stored in `id`. What is `id`, and what does `"upi".equals(id)` print?

:::answer
`trim()` returns `"UPI"` and `toLowerCase()` returns `"upi"`, so `id` is `"upi"` and `"upi".equals(id)` prints `true`. Calling `equals` on the literal `"upi"` is also null-safe if `id` were ever `null`.
:::

## Common mistakes

- Calling `raw.trim()` or `raw.toUpperCase()` without assigning the return value back to a variable.
- Comparing strings with `==` because it happened to pass for two literals in a quick test.
- Writing `.length` without parentheses on a `String` (`length` is a field on arrays, `length()` is a method on `String`).
- Assuming `substring(start, end)` includes `end`: the end index is always exclusive.
- Calling `typed.equals("meera")` when `typed` might be `null` instead of `"meera".equals(typed)`.
- Treating `compareTo`'s non-zero return (like `-5`) as a boolean—only `0` means equal.

## Summary

- **Immutable text:** A `String` never changes after creation; methods return a new `String` that you must store.
- **String pool:** Literals share one pooled object, whereas `new String(...)` and runtime `+` create distinct objects unless `intern()` is called.
- **`equals` vs `==`:** Use `equals()` to compare characters; use `==` only to check if two references point to the exact same object.
- **Indexes:** `length()` counts characters, `charAt` and `substring` use 0-based indexes, and `substring`'s end index is exclusive.
- **Empty vs blank:** `isEmpty()` is `true` only for length `0`, while `isBlank()` is also `true` for whitespace-only strings.

Next, you will learn **`StringBuilder`**, which lets you assemble text inside a loop without allocating a new `String` on every pass.

## Practice

1. A login check stores `id` as `new String("upi")` while the user input is the literal `"upi"`. What do `==` and `equals` print?

:::answer
`==` prints `false` because `new String("upi")` creates a separate object outside the pool, while `equals` prints `true` because the characters match. Always use `equals` for text checks.
:::

2. You write `String city = "  Pune";`, then `city.trim();`, and then `System.out.println(city);`. What prints, and how do you fix it?

:::answer
It prints `  Pune` with the two leading spaces intact, because `trim()` returned a new `String` that was never saved. Assign it back with `city = city.trim();` so `city` points to `"Pune"`.
:::

## Interview Q&A

:::qa
Why is a String immutable in Java?
---
Immutability lets multiple variables and the String pool safely share the same `"UPI"` object without one caller mutating it for others. It also allows `String` to cache its hash code (critical for `HashMap` performance) and protects sensitive strings like file paths, URLs, and credentials from being altered after validation.
:::

:::qa
When does == return true for two strings with the same text?
---
`==` returns `true` only when both variables point to the exact same object in memory—such as two identical string literals from the String pool, or after calling `intern()`. For `new String(...)` or runtime concatenation, `==` is `false` while `equals()` is `true`.
:::

:::qa
What does substring(3, 7) include, and does it retain the parent array?
---
It includes indexes `3`, `4`, `5`, and `6` (the end index `7` is exclusive). Since Java 7u6 (including JDK 21), `substring` copies just those characters into a new array rather than keeping the entire parent array alive in memory.
:::

:::qa
How do isEmpty, isBlank, and trim differ?
---
`isEmpty()` is `true` only when `length() == 0`, whereas `isBlank()` is `true` for `""` and any string containing only whitespace (so `"  ".isEmpty()` is `false`, while `"  ".isBlank()` is `true`). `trim()` removes leading and trailing characters at or below U+0020 (while `strip()` handles all Unicode whitespace) and returns a new `String`.
:::

:::qa
Why is concatenating with + inside a loop a bad idea?
---
Because `String` is immutable, `plus = plus + name` inside a loop allocates a brand-new `String` and copies all characters accumulated so far on every iteration. For a single expression `+` is fine, but for loops use `StringBuilder` to append into one mutable buffer.
:::
