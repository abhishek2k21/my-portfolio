---
title: "Java 11 strings"
slug: java-11
section: java-core
description: "Java 11 added isBlank, strip, and lines to handle whitespace-only input, Unicode trimming, and line streams cleanly."
tags: ["java-11", "isBlank", "strip"]
code: java
template: concept
---

## Why it matters

Input validation often fails when users submit `"  "`—`isEmpty()` returns `false` because length is `2`, letting blank names slip into your database. Java 11 added `isBlank()`, `strip()`, and `lines()` to handle whitespace and multi-line strings accurately.

Where you'll see this in a real job: validating request DTO fields (`isBlank()`), sanitizing Unicode input (`strip()`), and parsing multi-line config or log payloads (`lines()`).

## Definition

Java 11 (September 2018 LTS) added three key `String` helper methods:
- **`isBlank()`** — `true` if the string is empty (`length == 0`) or contains **only whitespace**.
- **`strip()`** — removes leading and trailing whitespace using `Character.isWhitespace` (unlike `trim()`, which misses Unicode whitespace like `U+2003`).
- **`lines()`** — splits on `\n`, `\r`, `\r\n` into a `Stream<String>` without keeping terminators.

## How it works

### 1. `isBlank()` vs. `isEmpty()`

`isEmpty()` strictly checks `length() == 0`, so `"  ".isEmpty()` is `false`. `isBlank()` inspects characters and stops at the first non-whitespace character, so `"  ".isBlank()` is `true` while `"hi".isBlank()` is `false`.

```text
"  ".isEmpty();   // false (length is 2)
"  ".isBlank();   // true  (all whitespace)
"a\n".lines().count(); // 1 (trailing newline does not add an empty line)
```

### 2. `strip()` vs. `trim()` & `lines()`

| | `isBlank()` | `isEmpty()` | `strip()` | `trim()` |
| --- | --- | --- | --- | --- |
| What it does | Checks empty or whitespace | Checks `length() == 0` | Removes Unicode whitespace | Removes `<= U+0020` |
| On `"  "` | `true` | `false` | `""` | `""` |
| On `U+2003` em space | `true` | `false` | Removed | Left behind |
| Common pitfall | Thinking it equals `isEmpty` | Accepting `"  "` in forms | Using `trim()` on Unicode | Expecting `trim()` to strip `U+2003` |

`lines()` returns a lazy `Stream<String>` and ignores a single trailing newline (`"a\n".lines().count()` is `1`, whereas `"a\nb".lines().count()` is `2`).

## Example

First, compare `isBlank()` and `isEmpty()` on a two-space string.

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

Next, trim surrounding spaces with `strip()` and count lines with `lines().count()`.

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

### Try it yourself

What does `"hi".isBlank()` return, and why is `"a\n".lines().count()` equal to `1` instead of `2`?

:::answer
`"hi".isBlank()` returns `false` because it contains letters. `"a\n".lines().count()` is `1` because a trailing newline terminates `"a"` without creating an extra empty line.
:::

## Common mistakes

- **Confusing `isBlank()` with `isEmpty()`:** `"  "` is blank (`true`) but not empty (`false`).
- **Using `trim()` for Unicode input:** `trim()` only strips characters `<= U+0020`; use `strip()` for full Unicode whitespace.
- **Expecting `"a\n".lines().count()` to be `2`:** Unlike some `split()` calls, `lines()` does not emit a trailing empty line after a final newline.
- **Ignoring `isBlank()` in DTO validation:** Checking only `!= null && !s.isEmpty()` allows whitespace-only strings to pass.

## Summary

- `isBlank()` returns `true` for empty or whitespace-only strings; `isEmpty()` checks only `length() == 0`.
- On `"  "`, `isBlank()` is `true` while `isEmpty()` is `false`.
- `strip()` removes all Unicode whitespace (`Character.isWhitespace`), whereas `trim()` only strips `<= U+0020`.
- `lines()` returns a `Stream<String>` split on `\n`, `\r`, and `\r\n`, without adding an extra line for a trailing newline.
- `isBlank`, `strip`, and `lines` were introduced in Java 11 (September 2018 LTS).

Next, pattern-matching `instanceof` (`instanceof String name`) lets you test a type and bind its variable in one step.

## Practice

1. What are the two lines printed by `BlankCheck`, and why do they differ?

:::answer
`true` and `false`. `"  "` is all whitespace (`isBlank()` is `true`), but its length is `2` (`isEmpty()` is `false`).
:::

2. What does `StripLines` print, and why is `"a\n".lines().count()` equal to `1`?

:::answer
`meera` and `2`. In `"a\n"`, the trailing newline ends the first line without creating a second empty line, so `lines().count()` returns `1`.
:::

## Interview Q&A

:::qa
What is the difference between isBlank and isEmpty?
---
`isEmpty()` returns `true` only when `length() == 0`. `isBlank()` (Java 11+) returns `true` when the string is empty or contains only whitespace characters, making it ideal for input validation.
:::

:::qa
When does strip differ from trim?
---
`strip()` uses `Character.isWhitespace` and removes all Unicode whitespace (such as em space `U+2003`), whereas `trim()` only removes characters with code point `U+0020` or below.
:::

:::qa
Why does "a\nb".lines().count() return 2 while "a\n".lines().count() returns 1?
---
`lines()` treats a trailing line terminator as the end of the last line rather than a separator before an extra empty line.
:::

:::qa
What does lines() return?
---
It returns a `Stream<String>` of lines split on `\n`, `\r`, and `\r\n` with line terminators stripped, ready for `filter`, `map`, or `count`.
:::