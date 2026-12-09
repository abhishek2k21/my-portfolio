---
title: Strings
slug: strings
section: java-core
description: A String holds text and does not change. equals compares the letters, and == compares the object.
tags: [string, equals, immutability]
template: concept
---

## Why it matters

The attendance sheet has `meera`. The gate reads `  meera  ` and still rejects her. The spaces are characters. The trimmed result was never stored. A check that uses `==` on two emails can pass for two literals. The same letters can fail when they are built while the program is running. That moment is called runtime. There is no exception. The data that arrives holds names, cities, and UPI ids. A wrong compare lets the wrong person through. It can also lock the right person out. Interviewers expect immutability, the pool, `equals` versus `==`, and the methods that return a new `String`. Where you'll see this in a real job: a signup form that looks equal on screen and is not equal in the check.

## Definition

A string is one piece of text. Its letters do not change later. A method that looks like an edit hands back new text. The old text stays as it was. The English term for this object is `String`.

Tiny example: `"  meera  ".trim()` is the new text `meera`. The original, spaces included, is still there if a variable points at it.

## How it works

### Text is an object

`String` is a class. It is not a primitive slot like `int`. The variable holds a reference to the object. Double quotes build a `String`. Single quotes build a `char`. `"A"` and `'A'` are different types. When you cast `'A'` to `int`, you get 65. You already did that with characters. A `String` can be `null`. That means the variable points at no object. Calling a method on `null` throws. That crash is not in the programs below. The safe habit is to call `equals` on the text you already trust. `"meera".equals(typed)` is false when `typed` is `null`. It does not crash.

`length()` is a method, so it has parentheses. An array's `length` is a field and has none. The count includes spaces. Index `0` is the first character. That is the same rule as an array. `charAt` reads one character. It does not return a `String`.

### Why the characters stay put

Immutability means the object refuses edits. `trim`, `toUpperCase`, `substring`, and `replace` do not rewrite the old object. They allocate a new one. If you ignore the return value, the variable still points at the old text. The gate still sees the spaces. You store the new reference: `String clean = raw.trim();`.

The language keeps it that way for a reason. Many variables can share one `String`. The pool below can share it too. If one login could change the letters inside a shared object, every other login that shared it would change too. A `String` also caches its hash. A hash is a number built from the letters. Later maps rely on that number. A text that could change would have to throw that cache away on every edit. You will learn maps in a later chapter. The point here is that a fixed text is safe to share.

`substring` copies the characters it keeps. Old books say it shares the parent array and can pin a huge text in memory. That sharing ended in Java 7 update 6. On JDK 21 the copy is the rule. A short slice does not keep the whole parent alive. The end index is exclusive. `substring(3, 7)` takes indexes 3, 4, 5, and 6. An end past `length()`, or a `charAt` past the last index, throws `StringIndexOutOfBoundsException`. Those calls are explained here and are not run.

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
