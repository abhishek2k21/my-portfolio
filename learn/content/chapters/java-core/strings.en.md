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

Two `"UPI"` literals, one `new String`, and one join through a variable. Guess each line before you read the output. The fourth line is `intern`. The fifth is the join.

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

`a` and `b` are the same pooled object, so the first line is true. `c` is a different object with the same letters, so `==` is false and `equals` is true. `intern` returns the pooled object, so the fourth line is true. `built` is made at runtime, which means while the program is running, so it is a new object. The letters still match, which is the last line. The fix for a login is `equals`. This program prints both answers so you can see which question you asked.

The form field has spaces. Guess the raw line, including the spaces, then the stored results.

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

`raw` is nine characters: two spaces, five letters, two spaces. `trim` returns `meera` and `raw` is unchanged, which is why the first line still shows the spaces. `loud` is a third object. `replace` returns `mira` and does not edit `clean`. `isEmpty` is false for both `meera` and two spaces. `isBlank` is true for the two spaces. `compareTo` is `-5`, not a pass or fail flag. If you had written `raw.trim();` and then printed `raw`, the spaces would still be there. The fix is the assignment to `clean`.

A roll number is one `String` with hyphens. Guess the year slice and the last piece.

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

Ten characters, index 0 is `C`, and `substring(3, 7)` is `2024` because index 7, the next hyphen, is not included. `indexOf` finds `2024` at index 3. `split` returns a three-slot array. Slot 0 is the course. Slot 2 is `18`. `parts[3]` would be out of range. That call is not run.

Try it yourself. `"  UPI  ".trim().toLowerCase()` is stored in `id`. What is `id`, and what does `"upi".equals(id)` print?

:::answer
`trim` returns `UPI` and `toLowerCase` returns `upi`, so `id` is `upi`. `"upi".equals(id)` prints `true`. The original spaced text is unchanged if another variable still points at it. Calling `equals` on the literal is safe even when the other side is null.
:::

## Common mistakes

- Ignoring the return of `trim` or `toUpperCase` and printing the old variable.
- Using `==` because it worked for two literals in a tiny test.
- Calling `length` with no parentheses, which does not compile. The array field is the one without parentheses.
- Using `substring` with the end index included. The end is exclusive.
- Calling `typed.equals("meera")` when `typed` may be null. Call `equals` on the literal you wrote.
- Reading `compareTo`'s `-5` as a boolean. Only `0` means the same letters.

## Summary

- **Fixed text.** A `String` does not change. Methods return a new object, and you must store that reference.
- **Pool.** Literals share one object. `new String` and a runtime `+` do not, until `intern`.
- **equals.** Use `equals` for letters. Use `==` only for the same object.
- **Indexes.** `length()` counts characters, `charAt` and `substring` use indexes, and the end index is exclusive.
- **Empty versus blank.** `isEmpty` is length 0. `isBlank` is also true when every character is whitespace.

The next chapter is `StringBuilder`. There you will join names in a loop without copying the whole text on every pass.

## Practice

1. The gate stores `id` as `new String("upi")` and the typed value is the literal `"upi"`. What do `==` and `equals` print?

:::answer
`==` prints `false` because `new String` is a different object from the pooled literal. `equals` prints `true` because the letters match. A login must use `equals`. `intern` on the stored id would make `==` true as well, and that is a pool trick, not the check you want in a form.
:::

2. `String city = "  Pune";` and the next line is `city.trim();` then `System.out.println(city)`. What is printed, and what is the fix?

:::answer
The print is `  Pune` with two leading spaces. `trim` returned a new `String` and the program dropped it, so `city` still points at the old object. The fix is `city = city.trim();` or a new variable that keeps the return value. After that assignment the print is `Pune`.
:::

## Interview Q&A

:::qa
Why is a String immutable?
---
The characters are fixed so many variables, including the pool, can share one object safely. If a method could edit those letters, every other reference would see the edit. A String can also cache its hash because the letters cannot change underneath it. A text that could change would have to throw that cache away on every edit. trim and toUpperCase return a new object, and the caller stores that reference when the new text is the one that should be kept.
:::

:::qa
When does == return true for two strings that look the same?
---
== is true when both variables point at one object. Two literals of the same letters share the pool, so == is true. new String and a join that uses a variable create a different object, so == is false while equals is true. intern returns the pooled object. A login should call equals, because the question is the letters, not the identity.
:::

:::qa
What does substring(3, 7) include, and does it keep the parent text alive?
---
It includes indexes 3, 4, 5, and 6. The end index is exclusive. On JDK 21 the slice copies those characters. It does not share the parent's array. That sharing was removed in Java 7 update 6. An end past length throws StringIndexOutOfBoundsException, and this chapter does not run that call.
:::

:::qa
How do isEmpty, isBlank, and trim differ?
---
isEmpty is true only when length is 0. isBlank is true for an empty string and for a string whose characters are all whitespace, so two spaces are blank and not empty. trim removes ends whose code points are at or below the ordinary space. strip also removes other Unicode spaces. For a normal form space, trim is the method to call, and you must store what it returns.
:::

:::qa
Why is a loop of plus a bad place to build a long line, if plus is legal?
---
Each plus returns a new String. In a loop the assignment plus = plus + name copies the text so far into that new object and drops the previous one. One greeting expression is cheap. A roll call of hundreds of names is not. The tool that keeps one buffer is StringBuilder, and that is the next chapter, so this chapter does not construct it.
:::
