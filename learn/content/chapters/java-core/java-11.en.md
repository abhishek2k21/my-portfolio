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

Picture a signup form where a user hits the spacebar twice and submits `"  "`. If your backend checks `!name.isEmpty()`, Java sees a string of length `2`, says "Looks good!" and saves an invisible blank name to your database. Before Java 11, everyone had to write `name.trim().isEmpty()` everywhere—and even `trim()` missed Unicode spaces like an em space (`U+2003`).

Java 11 fixed these daily annoyances right on `String` with `isBlank()`, `strip()`, and `lines()`.

## Definition

Java 11 (the September 2018 LTS release) added three practical `String` methods:

`isBlank()` returns `true` if the string has length `0` or contains **only whitespace**. `strip()` removes leading and trailing whitespace using `Character.isWhitespace` (covering Unicode spaces such as `U+2003`, unlike `trim()`; the non-breaking spaces `U+00A0`, `U+2007`, and `U+202F` are not whitespace by that rule, so they stay). And `lines()` splits a multi-line string on `\n`, `\r`, or `\r\n` into a lazy `Stream<String>` with line terminators removed.

## How it works

### Why `isBlank()` catches what `isEmpty()` misses

`isEmpty()` only asks one question: `length() == 0`. So `"  ".isEmpty()` returns `false` because two spaces still have length `2`. `isBlank()`, on the other hand, scans the characters and stops at the first non-whitespace character—so `"  ".isBlank()` is `true`, while `"hi".isBlank()` is `false`:

```java
"  ".isEmpty();   // false (length is 2)
"  ".isBlank();   // true  (all whitespace)
"a\n".lines().count(); // 1 (trailing newline does not add an empty line)
```

### `strip()` vs `trim()`, and how `lines()` counts

| | `isBlank()` | `isEmpty()` | `strip()` | `trim()` |
| --- | --- | --- | --- | --- |
| What it does | Checks empty or whitespace | Checks `length() == 0` | Removes Unicode whitespace | Removes `<= U+0020` |
| On `"  "` | `true` | `false` | `""` | `""` |
| On `U+2003` em space | `true` | `false` | Removed | Left behind |
| On `U+00A0` no-break space | `false` | `false` | Left behind | Left behind |
| Common pitfall | Thinking it equals `isEmpty` | Accepting `"  "` in forms | Using `trim()` on Unicode | Expecting `trim()` to strip `U+2003` |

Notice the difference between `trim()` and `strip()`: `trim()` is from Java 1.0 and only strips characters with code point `<= U+0020` (ASCII space and control characters), so Unicode whitespace like `U+2003` slips right through. `strip()` uses `Character.isWhitespace`, which recognizes Unicode space separators like `U+2003` but deliberately excludes the non-breaking spaces `U+00A0`, `U+2007`, and `U+202F`—so `strip()` leaves those three behind too. Meanwhile, `lines()` returns a lazy `Stream<String>` and treats a single trailing newline as the end of the last line rather than starting an empty line—so `"a\n".lines().count()` is `1`, whereas `"a\nb".lines().count()` is `2`.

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

Also, a quick demo of Java 11's `String.repeat(int)` and `Files.writeString` / `Files.readString`, plus proof that `strip()` keeps a non-breaking space:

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

The `4` shows that both `U+00A0` characters survived `strip()`, because `Character.isWhitespace('\u00A0')` is `false`.

## Common mistakes

- Writing `s != null && !s.isEmpty()` in DTO validation and assuming blank inputs are blocked—`"  "` walks right past that check, so use `!s.isBlank()`.
- Confusing `isBlank()` with `isEmpty()`: `"  "` is blank (`true`) because it is all whitespace, but not empty (`false`) because its length is `2`.
- Reaching for `trim()` out of habit on Unicode input, which leaves spaces like `U+2003` behind where `strip()` removes them cleanly.
- Expecting `"a\n".lines().count()` to return `2`—unlike some `split()` calls, `lines()` does not emit an extra empty line after a trailing newline, so it returns `1`.

## Summary

- `isBlank()` returns `true` for empty or whitespace-only strings; `isEmpty()` checks only `length() == 0`.
- On `"  "`, `isBlank()` is `true` while `isEmpty()` is `false`.
- `strip()` uses `Character.isWhitespace` (removing more Unicode spaces than `trim()`'s `<= U+0020`, though the non-breaking spaces `U+00A0`, `U+2007`, and `U+202F` are intentionally kept).
- `lines()` returns a `Stream<String>` split on `\n`, `\r`, and `\r\n`, without adding an extra line for a trailing newline.
- `isBlank`, `strip`, and `lines` were introduced in Java 11 (September 2018 LTS).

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
`strip()` uses `Character.isWhitespace` (removing Unicode spaces such as em space `U+2003`, though the non-breaking spaces `U+00A0`, `U+2007`, and `U+202F` survive because `Character.isWhitespace` excludes them), whereas `trim()` only removes characters with code point `U+0020` or below.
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

### Say this in the interview:

- "`isEmpty()` checks `length() == 0`, whereas Java 11's `isBlank()` also treats whitespace-only strings as blank."
- "`strip()` uses `Character.isWhitespace()` (handling more Unicode spaces than ASCII `trim()`, though the non-breaking spaces `U+00A0`, `U+2007`, and `U+202F` are intentionally preserved)."
- "Java 11 also added `String.repeat(n)`, `String.lines()`, `Files.readString` / `writeString`, and the standard `java.net.http.HttpClient`."
