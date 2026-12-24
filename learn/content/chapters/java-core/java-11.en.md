---
title: "Java 11 strings"
slug: java-11
section: java-core
description: "In Java 11, isBlank treats spaces as empty of text. isEmpty is true only when the length is 0."
tags: ["java-11", "isBlank", "strip"]
code: java
template: concept
---

## Why it matters

Two spaces in a form look like filled text, and `isEmpty` treats them as non-empty because the string length is `2`. Even though the user typed no letters, `isBlank` returns `true` on that same string because every character is whitespace. Without understanding this difference, your validation can accidentally accept an empty name as valid. Interviewers often ask for the exact difference between these two methods. Where you'll see this in a real job: form validation on a name field uses `isBlank`, while `isEmpty` is used only when you strictly need to check whether the length is zero.

## Definition

Blank and empty do not ask the same question. Empty means the string has a length of `0`, whereas blank means the string is either empty or contains only whitespace characters. `isEmpty` is the older method, while `isBlank`, `strip`, and `lines` were added in Java 11 (the September 2018 LTS release). Tiny example: `"  ".isBlank()` is `true`, whereas `"  ".isEmpty()` is `false` because two spaces are blank, not empty.

## How it works

### Length and whitespace are different questions

`isEmpty` only checks the length of the string and returns `true` when the length is `0`. Even a single space makes `isEmpty` return `false` because the length becomes `1`, and two spaces give a length of `2`. This method existed before Java 11 and does not inspect individual characters, so spaces count as content.

`isBlank` returns `true` for an empty string and also for any string whose characters are all whitespace. Two spaces are blank, while `"hi"` is not blank because it contains letters. If a user types only spaces into a name field, they have not entered any real text even though the length is non-zero. `isEmpty` cannot catch that case, whereas `isBlank` is designed specifically for it. Both methods exist side by side because they answer different questions.

`isEmpty` simply reads the length and returns immediately. `isBlank` inspects the characters and stops as soon as it finds the first non-whitespace character. On a short string like two spaces, both are equally fast, so the choice is never about speed—it is about whether spaces should count as missing text.

### strip removes spaces, and lines splits

Java 11 also introduced `strip` and `lines`. `strip` removes whitespace from both the front and the back of a string, so `"  meera  ".strip()` returns `meera` without touching the characters in the middle. The older `trim` method only treats characters with code point `U+0020` or smaller as whitespace, while `strip` uses `Character.isWhitespace`. They behave identically on ordinary spaces, but an em space (`U+2003`) is left behind by `trim` and removed by `strip`, so new code prefers `strip` when all Unicode whitespace should go.

`lines` splits a string into a stream of lines on `\n`, `\r`, and `\r\n`, without keeping the line terminator in the result. `"a\nb"` has two lines (`a` and `b`), so `count` is `2`. By contrast, `"a\n"` has a `count` of `1` because a trailing newline does not create an extra empty line—unlike `split`, which can leave a trailing empty element. `lines` returns a stream, and `count` counts the lines in that stream.

`var`, records, text blocks, sealed classes, and switch expressions are covered in their own chapters, so this page focuses strictly on how Java 11 string methods distinguish blank from empty and handle whitespace and lines.

| | `isBlank` | `isEmpty` |
| --- | --- | --- |
| What it is | Empty, or only whitespace | Length `0` |
| Syntax | `"  ".isBlank()` | `"  ".isEmpty()` |
| When you use it | Spaces should count as an empty name | The question is only a zero length |
| Speed or memory | Can read characters, and can stop at the first real text | Reads the length and stops. Both are small on a small input |
| Common pitfall | Treating it as a new name for `isEmpty` | Treating two spaces as empty |

Which one should you pick? Pick `isBlank` when spaces should count as no text, because length `2` can still be blank. Pick `isEmpty` when you only want a zero length, because it does not ask about characters.

## Example

First, check a two-space string with both `isBlank` and `isEmpty`. Guess which one prints `true` and which prints `false`.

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

`"  ".isBlank()` returns `true` because every character is whitespace, whereas `"  ".isEmpty()` returns `false` because the string's length is `2`, not `0`.

Next, see how `strip` removes surrounding whitespace and `lines` splits a multi-line string into a stream. Guess the output.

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

`strip()` removes both the leading and trailing spaces around `meera`, leaving `"meera"`. `"a\nb"` contains two lines (`"a"` and `"b"`), so `lines().count()` returns `2` without including the line terminator.

Try it yourself: what does `"hi".isBlank()` return, and why is `"a\n".lines().count()` not `2`?

:::answer
`"hi".isBlank()` returns `false` because letters are not whitespace. `"a\n".lines().count()` returns `1` because a trailing newline does not create an extra empty line, and `lines()` does not keep terminators as part of the lines. (On `"  "`, `isEmpty()` stays `false` because the length is `2`.)
:::

## Common mistakes

- Treating `isBlank` and `isEmpty` as interchangeable—two spaces are blank (`true`) but not empty (`false`).
- Assuming `strip` and `trim` behave identically on all whitespace—an em space (`U+2003`) survives `trim` but is removed by `strip`.
- Expecting `"a\n".lines().count()` to return `2`—a trailing newline does not add an extra line.
- Looking for `var`, records, or sealed classes on this page instead of their dedicated chapters.
- Choosing `isBlank` for performance rather than semantics—pick it when whitespace should count as missing text.

## Summary

- **Different questions:** `isBlank` treats whitespace-only strings as empty of text, whereas `isEmpty` checks only whether length is `0`.
- **Two spaces:** `"  ".isBlank()` is `true`, while `"  ".isEmpty()` is `false`.
- **strip:** `"  meera  ".strip()` returns `"meera"`, and unlike `trim`, `strip` removes all Unicode whitespace such as an em space.
- **lines:** `"a\nb".lines().count()` is `2`, and a trailing newline in `"a\n"` does not add a second line.
- **Java 11 LTS:** `isBlank`, `strip`, and `lines` arrived in Java 11 (September 2018), while `isEmpty` existed earlier.

Next, pattern-matching `instanceof` (`instanceof String name`) lets you test a type and bind the variable in one step.

## Practice

1. What are the two lines printed by `BlankCheck`, and why do they differ?

:::answer
`true` and `false`. On `"  "`, `isBlank()` returns `true` because all characters are whitespace, whereas `isEmpty()` returns `false` because the length is `2`. `isBlank` was added in Java 11 to answer the whitespace question that `isEmpty` does not check.
:::

2. What does `StripLines` print, and why is the line count of `"a\n"` equal to `1`?

:::answer
`meera` and `2`. `strip()` removes the spaces around `meera`, and `"a\nb"` has two lines. In `"a\n"`, the trailing newline terminates `"a"` without creating an extra empty line, so `lines().count()` is `1`. (`trim` also returns `meera` on ordinary spaces, but fails to remove Unicode whitespace like an em space.)
:::

## Interview Q&A

:::qa
What is the difference between isBlank and isEmpty?
---
`isEmpty()` returns `true` only when the string length is `0`, whereas `isBlank()` (added in Java 11, September 2018 LTS) returns `true` for an empty string or any string containing only whitespace. On `"  "`, `isBlank()` is `true` and `isEmpty()` is `false`, making `isBlank()` the right check for form name validation.
:::

:::qa
When does strip differ from trim?
---
`strip()` removes leading and trailing whitespace using `Character.isWhitespace`, whereas `trim()` only strips characters with code points `U+0020` or smaller. Both turn `"  meera  "` into `"meera"`, but `strip()` also removes Unicode whitespace such as an em space (`U+2003`) that `trim()` leaves behind.
:::

:::qa
Why does "a\nb".lines().count() return 2 while "a\n".lines().count() returns 1?
---
`lines()` splits on `\n`, `\r`, and `\r\n` without keeping the line terminators. `"a\nb"` has two lines (`"a"` and `"b"`), giving `2`, whereas a trailing terminator like `"a\n"` ends the first line without creating a trailing empty line (unlike `split`), giving `1`.
:::

:::qa
Why are var and records not covered on this Java 11 page?
---
`var`, records, text blocks, sealed classes, and switch expressions each have their own dedicated chapters in this section. This page focuses specifically on the Java 11 (September 2018 LTS) string utilities—`isBlank`, `strip`, and `lines`—and how they compare with `isEmpty` and `trim`.
:::
